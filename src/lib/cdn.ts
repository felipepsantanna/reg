export interface ImageCdnBaseInfo {
    cdnBase: string;
    source: 'env:BUNNY_STORAGE_URL' | 'fallback';
    rawEnvValue: string | undefined;
}

export function getImageCdnBaseInfo(): ImageCdnBaseInfo {
    const rawEnvValue = process.env.BUNNY_STORAGE_URL;
    const hasEnv = Boolean(rawEnvValue && rawEnvValue.trim());
    const rawCdnBase = (hasEnv ? rawEnvValue! : 'https://cdn4.capitalsexy.com.br')
        .trim()
        .replace(/\/+$/, '');
    const cdnBase = /^https?:\/\//i.test(rawCdnBase) ? rawCdnBase : `https://${rawCdnBase}`;

    return {
        cdnBase,
        source: hasEnv ? 'env:BUNNY_STORAGE_URL' : 'fallback',
        rawEnvValue,
    };
}

export function getImageCdnBaseUrl(): string {
    return getImageCdnBaseInfo().cdnBase;
}

export function normalizeImageCdnUrl(rawUrl: string): string {
    if (!rawUrl) return rawUrl;
    const cdnBase = getImageCdnBaseUrl();
    try {
        const parsed = new URL(rawUrl);
        const host = parsed.hostname.toLowerCase();
        if (host === 'capitalsexy.b-cdn.net' || host.endsWith('.capitalsexy.com.br')) {
            const path = parsed.pathname.replace(/^\/+/, '');
            return `${cdnBase}/${path}`;
        }
        return rawUrl;
    } catch {
        return rawUrl;
    }
}
