"use server";

/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * Mock server actions used during the UI build-out. They no-op for now and
 * will be replaced by real Supabase mutations later. By living in a file with
 * a top-level `"use server"` directive, these can be safely passed as props
 * from Server Components to Client Components (e.g. `<ConfirmDialog onConfirm={...} />`).
 *
 * The `_id` parameters document the intended call signature for the real
 * implementations and are kept so call sites can already use `.bind(null, id)`.
 */

export async function noopAction(): Promise<void> {
  // no-op — the UI will close the dialog and we'll plug Supabase later
}

export async function suspendUserAction(_id: string): Promise<void> {
  // no-op
}

export async function banUserAction(_id: string): Promise<void> {
  // no-op
}

export async function deleteAdminAction(_id: string): Promise<void> {
  // no-op
}

export async function suspendListingAction(_id: string): Promise<void> {
  // no-op
}

export async function unpublishListingAction(_id: string): Promise<void> {
  // no-op
}

export async function toggleFeatureListingAction(_id: string): Promise<void> {
  // no-op
}

export async function deleteBannerAction(_id: string): Promise<void> {
  // no-op
}

export async function dismissReportAction(_id: string): Promise<void> {
  // no-op
}

export async function resolveReportAction(_id: string): Promise<void> {
  // no-op
}
