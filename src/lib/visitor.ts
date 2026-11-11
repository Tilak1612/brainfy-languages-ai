// What this browser knows about the visitor before auth has resolved.
//
// Used to pick the logged-out view without a flash: a brand-new visitor should
// see the landing page immediately (it is also prerendered into index.html), a
// returning learner should go to sign-in, and someone with a stored session
// should see the loading state rather than marketing they don't need.
//
// index.html has an inline copy of hasStoredSession/isReturning (it runs before
// any bundle loads) — keep the two in step.
//
// Storage can throw (private mode, blocked site data); every read defaults to
// "new visitor", which is the safe direction: worst case a member briefly sees
// the landing page.

const RETURNING_KEY = "brf_returning";

/** This browser has signed in before. */
export function isReturning(): boolean {
  try {
    return localStorage.getItem(RETURNING_KEY) === "1";
  } catch {
    return false;
  }
}

export function markReturning(): void {
  try {
    localStorage.setItem(RETURNING_KEY, "1");
  } catch {
    /* non-essential */
  }
}

/** supabase-js has a persisted session (key: `sb-<project-ref>-auth-token`). */
export function hasStoredSession(): boolean {
  try {
    return Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k));
  } catch {
    return false;
  }
}
