Title: Replace mocked admin pages with live API calls (Dashboard: Orders/Users & ensure stats accuracy)

Description:
Replace mocked/placeholder data in Admin Dashboard and other admin pages with live API calls so the dashboard stats and lists reflect real backend data.

Goal:
- Dashboard: load totalOrders, totalUsers, totalRevenue from backend (/api/orders, /api/users)
- Dashboard: build recentActivity from AuditAPI or from orders/events if available
- Ensure admin pages (Products, Orders, Categories, Users) use live APIs (Products and Categories already mostly live)

Files to change:
- front/src/views/admin/Dashboard.tsx
  - Fetch live /api/orders and /api/users; compute totals and revenue; replace mocked recentActivity with audit logs where possible.
  - Add docstrings/comments.
- todos/2025-10-10-replace-admin-mocks.md will be updated with progress and verification steps.

Subtasks:
1. Create this todo file (DONE).
2. Update Dashboard.tsx to fetch live orders and users (IN PROGRESS).
3. Validate dashboard numbers in preview as admin. (PENDING)
4. If needed, update other admin pages that still use mock data. (FOLLOW-UP)

Progress log:
- 2025-10-10T05:00Z - Created todo and started implementing Dashboard updates.

Owner: assistant
