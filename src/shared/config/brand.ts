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
    // Current year, worked out on the server so the footer renders the same on the client.
    year: number;
}

function fromEnv(key: string, fallback: string): string {
    return process.env[key]?.trim() || fallback;
}

// A URL setting may only be an http(s) address or a path on this site (one leading
// slash, not '//host'). Anything else (javascript:, data:, a bare word) is ignored and
// the default is used, so a bad deployment value cannot become a script link.
export function isSafeUrl(value: string): boolean {
    if (value.startsWith('/')) {
        return !value.startsWith('//') && !value.startsWith('/\\');
    }
    try {
        const { protocol } = new URL(value);
        return protocol === 'https:' || protocol === 'http:';
    } catch {
        return false;
    }
}

function urlFromEnv(key: string, fallback: string): string {
    const value = fromEnv(key, fallback);
    if (isSafeUrl(value)) return value;
    console.warn(`${key} is not an http(s) URL or a path starting with '/'; using the default.`);
    return fallback;
}

export function getBrand(): Brand {
    return {
        name: fromEnv('BRAND_NAME', 'OpenAgriNet'),
        logo: urlFromEnv('BRAND_LOGO_URL', '/oan_logo.png'),
        favicon: urlFromEnv('BRAND_FAVICON_URL', '/oan_favicon.png'),
        privacyPolicyUrl: urlFromEnv('BRAND_PRIVACY_POLICY_URL', 'https://www.openg2p.org/privacy-policy'),
        websiteUrl: urlFromEnv('BRAND_WEBSITE_URL', 'https://www.openg2p.org'),
        year: new Date().getFullYear(),
    };
}
