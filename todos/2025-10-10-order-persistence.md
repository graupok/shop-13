Title: Persist orders on backend and show in Admin Orders

Description:
When a user completes checkout, the order must be saved on the backend and visible in the Admin Panel > Orders. The backend already creates a pending order when Stripe session is created, but we need a reliable flow that:
- Creates an order associated with the user before/when creating the Stripe session
- Associates the Stripe session ID with that order (no duplicate order creation)
- Stores totals consistently (dollars) so Admin UI shows correct amounts
- Ensures Admin Orders page fetches and displays orders correctly

Goal:
- Frontend: create an order on POST /api/orders before creating a checkout session, send orderId as metadata to payments endpoint.
- Backend: PaymentsController should, when metadata.orderId present, update the existing order with sessionId and status pending instead of inserting a duplicate pending order. Store totals in dollars.
- Admin: Orders view should display saved orders (already implemented, validate mapping).

Files to change:
- front/src/components/CheckoutButton.tsx
  - Create order by POST /api/orders, then call /api/payments/create-checkout-session with metadata.orderId
  - Add concise docstrings and error handling
- server/src/modules/payments/payments.controller.ts
  - If metadata.orderId provided: update that order with sessionId, status: 'pending', items and total (convert cents to dollars)
  - If no orderId: insert new pending order (store total in dollars)
  - Keep webhook handling as is
- Optional verification: front/src/views/admin/Orders.tsx
  - Ensure totals are displayed as currency (mapping already uses o.total)

Subtasks:
1. Add todo file and plan (DONE).
2. Update server payments controller to update existing order by metadata.orderId and store totals in dollars. (IN PROGRESS)
3. Update frontend CheckoutButton to create order first and pass orderId to create-checkout-session. (IN PROGRESS)
4. Restart servers and validate flow manually:
   - Add items to cart, Checkout -> login -> order created on backend and admin shows new pending order.
   - Complete test payment or trigger webhook simulation to mark order paid.
5. If any fields are missing in admin view, update mapping to use stored fields.
6. Mark todo as completed when validated.

Progress log:
- 2025-10-10T04:XXZ - Created todo file and started implementing server & frontend changes.

Owner: assistant
