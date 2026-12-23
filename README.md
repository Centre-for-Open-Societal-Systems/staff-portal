# openg2p-staff-portal-ui
Staff portal UI


## Branding

The portal's name, logos and footer links are set by environment variables, read
when the server handles a request, so changing them needs a restart but no rebuild.
Each has a default (see `src/shared/config/brand.ts`):

| Variable | Default | Used for |
| --- | --- | --- |
| `BRAND_NAME` | `OpenAgriNet` | Welcome text, footer, tab title, logo alt text |
| `BRAND_LOGO_URL` | `/oan_logo.png` | Header logo (a path under `public/` or a full URL) |
| `BRAND_FAVICON_URL` | `/oan_favicon.png` | Browser tab icon |
| `BRAND_PRIVACY_POLICY_URL` | `https://www.openg2p.org/privacy-policy` | Footer "Privacy Policy" link |
| `BRAND_WEBSITE_URL` | `https://www.openg2p.org` | Footer "Contact Us" link |

In the Helm chart they are under `envVars` in `values.yaml`.
