Title: Display Stripe payment status in Admin → Orders

Description:
The Admin Orders view should show the real Stripe payment status stored in each order's `payment` object (created/updated by Stripe webhook). Currently the UI derives payment status from order.status, which doesn't always reflect Stripe's `payment.payment_status`.

Goal:
- Update Admin Orders mapping to prefer `order.payment.payment_status` when present.
- Display payment intent ID (payment.payment_intent) as reference in the Orders table or detail view.
- Improve badge labeling to match Stripe statuses (paid, pending, failed, refunded, unknown).

Files to change:
- front/src/views/admin/Orders.tsx
  - Map `paymentStatus` from `o.payment?.payment_status` first
  - Include `paymentIntent` in the mapped order shape
  - Update getPaymentBadge to handle Stripe-specific statuses and show readable label
  - Show payment intent under Payment column as small muted text when available

Subtasks:
1. Create this todo file. (DONE)
2. Update mapping in Orders.tsx to read stripe payment status. (IN PROGRESS)
3. Update badge display helper to map Stripe statuses to UI variants. (IN PROGRESS)
4. Manual verification: create a paid order via Stripe test (or simulate webhook) and confirm Admin shows payment_status and intent. (PENDING)
5. Mark todo completed after validation and commit.

Progress log:
- 2025-10-10T04:XXZ - Todo created and UI updates started.

Owner: assistant
