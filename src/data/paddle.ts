// Paddle Billing — public client-side tokens used by the /checkout page
// (Paddle.js overlay). Paddle does not allow donations or tips, so the
// /support page links to Ko-fi and no sponsorship price lives here.
//
// PADDLE_CLIENT_TOKEN is a *client-side* token (safe to ship publicly), NOT the
// secret API key. Created in Paddle → Developer tools → Authentication →
// Client-side tokens. Checkout also requires the site's domain to be approved
// in Paddle → Checkout settings.

export const PADDLE_CLIENT_TOKEN = "live_a3a63d5d54f8af501effa61bbc9";

// Built into the same static artifact as the live token. Paddle client-side
// tokens are public credentials; /checkout selects this one only on the
// dedicated staging hostname and switches Paddle.js to its sandbox API.
export const PADDLE_SANDBOX_CLIENT_TOKEN =
  import.meta.env.PADDLE_SANDBOX_CLIENT_TOKEN || "";
