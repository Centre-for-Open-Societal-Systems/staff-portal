import "server-only";

// The portal's name, logos and footer links. Each is read from an environment
// variable when the server handles a request, so a deployment can rebrand the
// portal by changing its environment (no rebuild). The defaults below apply
// when a variable is unset or empty.
//
//   BRAND_NAME                OpenAgriNet
//   BRAND_LOGO_URL            /oan_logo.png     header logo (path under public/ or a full URL)
//   BRAND_FAVICON_URL         /oan_favicon.png  browser tab icon
//   BRAND_PRIVACY_POLICY_URL  footer "Privacy Policy" link
//   BRAND_WEBSITE_URL         footer "Contact Us" link
export interface Brand {
    name: string;
    logo: string;
    favicon: string;
    privacyPolicyUrl: string;
    websiteUrl: string;
}

function fromEnv(key: string, fallback: string): string {
    return process.env[key]?.trim() || fallback;
}

export function getBrand(): Brand {
    return {
        name: fromEnv('BRAND_NAME', 'OpenAgriNet'),
        logo: fromEnv('BRAND_LOGO_URL', '/oan_logo.png'),
        favicon: fromEnv('BRAND_FAVICON_URL', '/oan_favicon.png'),
        privacyPolicyUrl: fromEnv('BRAND_PRIVACY_POLICY_URL', 'https://www.openg2p.org/privacy-policy'),
        websiteUrl: fromEnv('BRAND_WEBSITE_URL', 'https://www.openg2p.org'),
    };
}
