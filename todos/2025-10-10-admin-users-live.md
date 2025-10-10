Title: Load live users in AdminUsers and protect /api/users with JwtGuard

Description:
Replace the mock users in front/src/views/admin/Users.tsx with a live fetch to GET /api/users and protect this backend endpoint so only authenticated admin users can access it.

Goal:
- Backend: protect GET /api/users with JwtGuard and PermissionsGuard (users.read permission).
- Frontend: AdminUsers should call the central http client to GET /users (so Authorization header is included automatically) and render real user data; remove mocked sample data.
- Update progress notes during implementation.

Files to change:
- server/src/modules/users/users.controller.ts
  - Add JwtGuard and PermissionsGuard; annotate with @Permissions('users.read').
- front/src/views/admin/Users.tsx
  - Replace mock data load with http.get('/users') and map response to UI shape.
  - Add brief docstrings and error handling.
- todos/2025-10-10-admin-users-live.md will be updated during the work.

Subtasks:
1. Add todo file (DONE).
2. Update backend controller to require JwtGuard + PermissionsGuard (IN PROGRESS).
3. Update frontend AdminUsers to use http.get('/users') and remove mock data (IN PROGRESS).
4. Restart backend and frontend and verify behavior by logging in as admin and opening Admin → Users. (PENDING)
5. Mark todo completed after verification.

Owner: assistant
