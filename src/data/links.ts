import { reactive } from 'vue';
import { readUtm, withUtm } from '@/lib/utm';

if (!import.meta.env.VITE_APP_URL) {
    throw new Error('VITE_APP_URL não definida: configure a URL do app no ambiente de build (no Vercel: Settings > Environment Variables).');
}

export const APP_URL = import.meta.env.VITE_APP_URL.replace(/\/$/, '');

const appPaths = {
    login: `${APP_URL}/login`,
    register: `${APP_URL}/register`,
};

/** Canal de suporte e de privacidade (LGPD). */
export const SUPPORT_EMAIL = 'suporte@qubic.app.br';

/** Destinos fora do site: o app do Qubic. Reativo para receber os utm_* depois da hidratação. */
export const APP_LINKS = reactive({ ...appPaths });

/** Repassa os utm_* da URL da landing aos links do app. Chamar só no navegador, após montar a página. */
export function carryUtmToAppLinks(search: string) {
    const utm = readUtm(search);

    APP_LINKS.login = withUtm(appPaths.login, utm);
    APP_LINKS.register = withUtm(appPaths.register, utm);
}

/** Seções da página, navegadas por âncora. */
export const SECTIONS = {
    features: 'recursos',
    demo: 'como-funciona',
    plans: 'planos',
} as const;

/** Real a partir de centavos. */
export const formatCents = (cents: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);

export const formatNumber = (value: number) => new Intl.NumberFormat('pt-BR').format(value);

export const APP_NAME = 'Qubic';
