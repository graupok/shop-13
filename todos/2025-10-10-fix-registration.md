Title: Ensure user registration works end-to-end

Description:
Make sure user registration correctly creates users on the backend, returns auth token, stores it on the client, and signs the user in (redirect to home). Add validation and defensive checks, surface clear error messages for duplicate emails and validation errors.

Goal:
- Backend: verify /api/auth/register accepts payload and returns { user, token }.
- Frontend: ensure Register form dispatches register thunk, stores token+user, persists to localStorage, and navigates to '/' after success. Show validation and server errors.

Files to inspect/change:
- server/src/modules/auth/auth.service.ts (verify register behavior) - already implemented but ensure password hashing and uniqueness checks are solid.
- front/src/features/auth/authSlice.ts (register thunk) - ensure it handles server errors and persists response.
- front/src/views/auth/Register.tsx (form) - validate, dispatch, show notifications, and redirect on success.
- front/src/shared/lib/storage.ts (persistence) - ensure serialization consistency (already implemented).
- front/src/shared/api/http.ts - ensure it reads stored token from STORAGE_KEYS.AUTH_TOKEN (already implemented).

Subtasks:
1. Add this todo file (DONE).
2. Run a quick backend registration test (simulate user creation via curl) and verify response includes token and user. (DONE)
3. If backend returns expected result, test frontend registration flow manually in preview: fill form, submit, verify redirect and localStorage keys. (PENDING)
4. If issues found (duplicate handling, server error messages), update backend or frontend accordingly and document changes here. (PENDING)
5. Add unit tests or integration smoke-test (optional).

Progress log:
- 2025-10-10T04:XXZ - Created todo and started backend test.
- 2025-10-10T04:XXZ - Backend registration test succeeded (POST /api/auth/register returned 201 for a new email). Frontend register dispatch should handle this response and persist token.

Owner: assistant
