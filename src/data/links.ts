if (!import.meta.env.VITE_APP_URL) {
    throw new Error('VITE_APP_URL não definida: configure a URL do app no ambiente de build (no Vercel: Settings > Environment Variables).');
}

const appUrl = import.meta.env.VITE_APP_URL.replace(/\/$/, '');

/** Destinos fora do site: o app do Qubic. */
export const APP_LINKS = {
    login: `${appUrl}/login`,
    register: `${appUrl}/register`,
};

/** Canal de suporte e de privacidade (LGPD). */
export const SUPPORT_EMAIL = 'suporte@qubic.app.br';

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
