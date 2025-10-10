import { Injectable, Inject } from '@nestjs/common';
import { DATA_STORE, DataStore } from '../../persistence/data-store.js';

interface Order { id: string; userId: string; items: any[]; total: number; status: string; createdAt: string }

@Injectable()
export class OrdersService {
  private readonly collection = 'orders';
  constructor(@Inject(DATA_STORE) private readonly db: DataStore) {}

  async create(userId: string, payload: any) {
    const order: Partial<Order> = { userId, items: payload.items||[], total: payload.total||0, status: 'created', createdAt: new Date().toISOString() };
    return this.db.insert<Order>(this.collection, order as any);
  }

  async list(userId?: string) {
    const all = await this.db.all<Order>(this.collection);
    if (!userId) return all;
    return all.filter(o => o.userId === userId);
  }

  async findBySession(sessionId: string) {
    const all = await this.db.all<any>(this.collection);
    return all.find((o) => o.sessionId === sessionId);
  }

  async findById(id: string) {
    return this.db.findById<any>(this.collection, id);
  }

  async update(id: string, patch: Partial<any>) {
    return this.db.update<any>(this.collection, id, patch as any);
  }

  /**
   * Compute top-selling products by aggregating orders.
   * Returns array of { productId, title, image, unitsSold, revenue }
   */
  async topProducts(limit: number = 5) {
    const orders = await this.db.all<any>(this.collection);
    const productsMap: Record<string, { units: number; revenueCents: number }> = {};

    for (const o of orders) {
      const items = o.items || [];
      for (const it of items) {
        const pid = it.productId;
        const qty = Number(it.quantity || 1);
        // price may be stored on order items or product record; check both
        const price = Number((it.price != null ? it.price : 0));
        const rev = Math.round((price || 0) * qty * 100); // cents
        if (!productsMap[pid]) productsMap[pid] = { units: 0, revenueCents: 0 };
        productsMap[pid].units += qty;
        productsMap[pid].revenueCents += rev;
      }
    }

    const entries = Object.entries(productsMap);
    // Get product metadata
    const enriched: any[] = [];
    for (const [productId, stats] of entries) {
      const prod = await this.db.findById<any>('products', productId);
      enriched.push({
        productId,
        title: prod?.title || productId,
        image: prod?.images?.[0] || prod?.image || null,
        unitsSold: stats.units,
        revenue: Math.round(stats.revenueCents) / 100,
      });
    }

    enriched.sort((a, b) => b.unitsSold - a.unitsSold || b.revenue - a.revenue);
    return enriched.slice(0, limit);
  }

  /**
   * Recent activity derived from orders and users.
   * Returns array of { id, type, message, timestamp }
   */
  async recentActivity(limit: number = 10) {
    const orders = await this.db.all<any>(this.collection);
    const users = await this.db.all<any>('users');

    const items: any[] = [];
    // Recent orders
    const recentOrders = orders.slice().sort((a,b)=> new Date(b.dateCreated || b.createdAt || 0).getTime() - new Date(a.dateCreated || a.createdAt || 0).getTime()).slice(0, limit);
    for (const o of recentOrders) {
      items.push({ id: o.id, type: 'order', message: `Order ${o.id} ${o.status || ''}`.trim(), timestamp: o.dateCreated || o.createdAt || new Date().toISOString() });
    }

    // Recent users
    const recentUsers = users.slice().sort((a,b)=> new Date(b.dateCreated || b.dateAdded || 0).getTime() - new Date(a.dateCreated || a.dateAdded || 0).getTime()).slice(0, limit);
    for (const u of recentUsers) {
      items.push({ id: u.id || u.email, type: 'user', message: `User ${u.email} registered`, timestamp: u.dateCreated || u.createdAt || new Date().toISOString() });
    }

    // Combine and sort
    items.sort((a,b)=> new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return items.slice(0, limit);
  }
}
