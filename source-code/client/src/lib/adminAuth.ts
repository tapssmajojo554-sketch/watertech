// Admin credentials are stored ONLY as salted SHA-256 hashes.
// The plain username/password are never stored in this codebase.
// To change credentials: generate new salt+hash pairs and replace below.

const USER_SALT = "26b3a5e0c8858f86f02d454223027cbd";
const USER_HASH = "6fb8754b28e1b8fcd552720407b89bbf9bd3e9853269e2d6ff530b1258eda195";
const PASS_SALT = "7a4a8912424db5edee3da7f9e3bdde3e";
const PASS_HASH = "ac1b05388e956955e0b0e71ec3a45746a4b1ef7b3391952b9baca9aa555c9982";

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyAdmin(username: string, password: string): Promise<boolean> {
  const [u, p] = await Promise.all([sha256Hex(USER_SALT + username.trim()), sha256Hex(PASS_SALT + password)]);
  // constant-time-ish compare
  const eq = (a: string, b: string) => a.length === b.length && a.split("").reduce((acc, c, i) => acc & (c === b[i] ? 1 : 0), 1) === 1;
  return eq(u, USER_HASH) && eq(p, PASS_HASH);
}

const SESSION_KEY = "wt_admin_session";
export function isAdminSession(): boolean {
  try { return localStorage.getItem(SESSION_KEY) === "ok"; } catch { return false; }
}
export function setAdminSession(on: boolean) {
  try { on ? localStorage.setItem(SESSION_KEY, "ok") : localStorage.removeItem(SESSION_KEY); } catch {}
}
