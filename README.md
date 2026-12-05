# 2 Brother Kitchen Solution storefront

Customer storefront for the existing Cooktech Express API. Next.js App Router, JavaScript, Tailwind CSS, Outfit and Manrope. The site uses the supplied 2 Brother logo and an original commercial-kitchen hero. Product and category images, inventory and pricing come from the backend. Empty image slots use a neutral placeholder.

## Run locally

1. Start the existing Express backend, normally on port 4000. Use a replica-set database as documented in its README. Activate at least one product with stock and an approved price. Upload category photos in the admin dashboard.
2. Copy .env.example to .env.local. Set BACKEND_URL to the Express origin without /api. Set NEXT_PUBLIC_GOOGLE_CLIENT_ID to the same OAuth Web Client ID configured as GOOGLE_CLIENT_ID on the backend.
3. Run npm ci, then npm run dev. Open http://localhost:3000.
4. Run npm run build for production verification. Run npm start to serve the build. Use a host that supports a Next.js server. The storefront's API route needs a server runtime.
5. Add the storefront origin to that OAuth client's Authorized JavaScript origins. Rebuild when changing NEXT_PUBLIC_GOOGLE_CLIENT_ID. Guest checkout is available without Google configuration.

## Backend routes used

| Feature | Express endpoint |
| --- | --- |
| Categories and product filters | GET /api/categories, GET /api/products |
| Product details | GET /api/products/:idOrSlug |
| Guest and registered carts | GET /api/cart, POST /api/cart/add, PUT /api/cart/update, DELETE /api/cart/remove/:productId, DELETE /api/cart/clear |
| Google identity and cart merge | POST /api/auth/google, GET /api/auth/me, POST /api/cart/merge |
| Checkout, delivery and pickup | POST /api/orders/checkout |
| Payment verification | POST /api/payments/verify |
| Razorpay events | POST /api/payments/webhook (Express directly) |

The storefront calls its own /store-api route, which forwards only approved customer paths to Express. Admin access stays in the separate dashboard. Customer tokens are scoped to the current browser tab. The guest cart ID persists in the browser for the next visit. Serve the storefront over HTTPS in production.

## Delivery and payments

- Configure SHIPPING_CHARGE in the existing Express backend. This is a flat delivery fee in INR. Self-pickup is free. When SHIPPING_CHARGE is zero, delivery checkout displays courier charges as payable separately, and Razorpay collects only the equipment subtotal. Staff confirm courier costs before dispatch. A positive SHIPPING_CHARGE is collected online and shown at review.
- Delivery can be arranged with Porter or another local service by staff. Real-time quotes, serviceability checks and courier bookings need backend functionality beyond this API.
- Keep RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET in Express. The checkout API returns the public Razorpay key ID and the order amount in paise. The browser confirms payment only after Express verifies the callback, retrieves the captured payment, and marks the order paid.
- In Razorpay Test Mode, configure the signed webhook at the **public HTTPS address of Express** followed by /api/payments/webhook. Subscribe to payment.captured and payment.failed. The backend validates the raw webhook body. Set the same webhook secret on Razorpay and on Express. The storefront route does not receive Razorpay webhooks.
- Use Razorpay Test Mode and a test database before switching to live keys. Verify pickup and delivery, successful and failed payments, retrying payment verification without paying again, webhook processing and Google cart merge.
- Confirmation is available in the tab that completed payment. The existing backend has admin order history. It has no public customer order-history or tracking endpoint.

## Deployment

Set BACKEND_URL on the Next.js host and keep the Express service reachable from that host. The proxy serves the UI and customer API on the same browser origin. Configure the webhook against Express independently. Update storefront OAuth origins and the Express CORS allowlist for any browser clients that communicate with Express directly, such as the admin dashboard.

## Footer and information pages

Fill the NEXT_PUBLIC_SUPPORT_* and social URL fields in .env.example using the brand's verified details, then rebuild. The Contact page and footer show only the configured channels. The information pages cover About, Contact, FAQs, Delivery & pickup, and Privacy. Add the merchant's approved returns, warranty and terms before publishing those policies.

Set `NEXT_PUBLIC_SUPPORT_PHONE` (with country code) and `NEXT_PUBLIC_WHATSAPP_URL` to enable the floating Call and WhatsApp buttons. Rebuild after changing these values.
