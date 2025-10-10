import React from 'react';
import { loadStripe } from '@stripe/stripe-js';

export default function CheckoutButton({ items }: { items: { productId: string; quantity: number }[] }) {
  const handleCheckout = async () => {
    try {
      // Require authentication before starting checkout
      let token = localStorage.getItem('ecommerce_auth_token') || localStorage.getItem('auth_token') || localStorage.getItem('admin-token');
      if (!token) {
        const returnTo = (typeof window !== 'undefined') ? (window.location.pathname + (window.location.search || '')) : '/';
        try { localStorage.setItem('postLoginRedirect', returnTo); } catch {}
        window.location.href = `/login?returnTo=${encodeURIComponent(returnTo)}`;
        return;
      }

      // Create an order on the backend first so it can be tracked in the admin panel.
      // The payments endpoint will associate the Stripe session with this order via metadata.orderId.
      let orderId: string | undefined;
      try {
        const createOrderRes = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        });
        if (createOrderRes.ok) {
          const created = await createOrderRes.json();
          orderId = created?.id;
        } else {
          // Non-fatal: continue to create checkout session, backend will create a pending order if needed
          console.warn('Order creation before checkout returned non-ok status', createOrderRes.status);
        }
      } catch (err) {
        console.warn('Failed to create order before checkout, continuing:', err);
      }

      const res = await fetch('/api/payments/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, metadata: orderId ? { orderId } : undefined }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        console.error('Create checkout session failed', res.status, text);
        throw new Error(text || 'Failed to create checkout session');
      }
      const data = await res.json();
      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');
      // Prefer redirect via session id
      if (data.id) {
        try {
          if (stripe) {
            const res = await stripe.redirectToCheckout({ sessionId: data.id as string });
            if ((res as any)?.error) {
              console.error('Stripe redirectToCheckout error', res);
              // fallback to direct url
              if (data.url) window.location.href = data.url;
            }
          } else if (data.url) {
            window.location.href = data.url;
          } else {
            throw new Error('Stripe not available and no redirect URL');
          }
        } catch (err) {
          console.error('Error during stripe redirect:', err);
          if (data.url) window.location.href = data.url;
          else throw err;
        }
      } else if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No session id/url returned');
      }
    } catch (err: any) {
      // eslint-disable-next-line no-console
      console.error('Checkout error', err);
      alert(err?.message || 'Checkout failed');
    }
  };

  return (
    <button onClick={handleCheckout} className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
      Checkout
    </button>
  );
}
