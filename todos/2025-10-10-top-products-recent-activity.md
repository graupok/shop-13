Title: Replace mock Top Products and Recent Activity with server-driven data

Description:
Provide server endpoints that compute top-selling products and recent admin activity (based on orders/users) and update the Admin Dashboard to fetch and display these live values instead of mocks.

Goal:
- Backend: implement
  - GET /api/orders/top-products?limit=5 -> returns top products by units sold and revenue
  - GET /api/orders/recent?limit=10 -> returns recent activity items (orders/users)
- Frontend: Admin Dashboard should fetch these endpoints and render Top Products and Recent Activity lists.

Files to change:
- server/src/modules/orders/orders.service.ts
  - add topProducts(limit) to aggregate orders and compute sales counts & revenue
  - add recentActivity(limit) to produce recent activity array
- server/src/modules/orders/orders.controller.ts
  - add routes GET 'top-products' and GET 'recent'
- front/src/views/admin/Dashboard.tsx
  - replace mock Top Products with a fetch to /api/orders/top-products
  - prefer server recent activity (/api/orders/recent) over client AuditAPI
- todos/2025-10-10-top-products-recent-activity.md will be updated with progress.

Subtasks:
1. Create this todo file (DONE).
2. Implement backend service methods (IN PROGRESS).
3. Add controller routes (IN PROGRESS).
4. Update frontend Dashboard to call endpoints and render results (IN PROGRESS).
5. Restart servers and verify in preview as admin.
6. Mark todo completed after verification.

Owner: assistant
