/** Parâmetros de origem aceitos. Mesma regra de saneamento do app (contrato de origem). */
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>>;

const VALID_VALUE = /^[a-z0-9._-]{1,100}$/;

/** Minúsculas, sem espaços nas pontas; valor fora da regra vira vazio. */
export function sanitizeUtm(value: string | null): string {
    const clean = (value ?? '').trim().toLowerCase();

    return VALID_VALUE.test(clean) ? clean : '';
}

/** Lê os utm_* válidos de uma query string. Ausentes e inválidos ficam de fora. */
export function readUtm(search: string): Utm {
    const params = new URLSearchParams(search);
    const utm: Utm = {};

    for (const key of UTM_KEYS) {
        const value = sanitizeUtm(params.get(key));

        if (value) {
            utm[key] = value;
        }
    }

    return utm;
}

/** Acrescenta os utm_* à URL. Sem nenhum, a URL volta exatamente igual. */
export function withUtm(url: string, utm: Utm): string {
    if (Object.keys(utm).length === 0) {
        return url;
    }

    const target = new URL(url);

    for (const key of UTM_KEYS) {
        const value = utm[key];

        if (value) {
            target.searchParams.set(key, value);
        }
    }

    return target.toString();
}
