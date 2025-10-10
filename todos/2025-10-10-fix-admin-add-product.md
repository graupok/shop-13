Title: Fix 'Add Product' opening Edit form in Admin

Description:
The "Add Product" button in the Admin UI currently opens the Edit Product form. Root cause: the router-shim's useParams treats the path segment "new" as an 'id' (e.g. '/admin/products/new' -> id='new') which makes ProductForm think it's editing. We need to prevent reserved route segments from being interpreted as ids and ensure New and Edit routes behave correctly.

Goal:
- Ensure /admin/products/new renders the Add Product form (empty form) and /admin/products/:id/edit renders the Edit Product form with loaded product.
- Add tests/confirmations and update any related components if necessary.

Files to change:
- front/src/shared/lib/router-shim.tsx
  - Update useParams to ignore reserved route segments (new, edit, create, list, add)
  - Add unit comments/docstring.
- front/src/views/admin/ProductForm.tsx
  - Ensure isEditing derives only from a valid id (non-reserved)
  - Add brief docstring and small defensive checks when loading product (handle id === 'new' guard)
- Optional: front/src/app/admin/products/new/page.tsx and edit/page.tsx
  - Confirm they render ProductForm without overriding props

Subtasks:
1. Modify router-shim useParams to ignore reserved words. (DONE)
   - Commit: update shim to skip 'new','edit','create','list','add'.
2. Update ProductForm to defensively treat only real ids as editing. (DONE)
   - isEditing now guards against reserved ids; avoids fetching when id is 'new'.
3. Add unit-style comment blocks to modified files explaining reasoning. (DONE)
4. Run dev server and manually verify navigation: (PENDING VALIDATION)
   - Click Add Product -> should show Add Product header and empty fields.
   - Click Edit on an existing product -> should load product and show Edit Product.
5. Commit changes and mark todo as completed. (PENDING)

Progress log (timestamps + notes):
- 2025-10-10T04:05Z - Created todo and started diagnosis. Found router-shim useParams treats 'new' as id.
- 2025-10-10T04:09Z - Updated router-shim to ignore reserved segments. (see commit)
- 2025-10-10T04:12Z - Updated ProductForm to guard against reserved ids and added docstrings.

Next actions:
- Validate behavior in browser. If successful, mark todo as completed and run quick smoke tests for admin flows.

Owner: assistant

