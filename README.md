# qubic-lp

Site público do Qubic: landing page de página única, com navegação por âncoras entre as seções. Site estático feito com Vite, Vue 3 e Tailwind, com a mesma identidade visual do app.

## Rodando

```bash
cp .env.example .env.local   # ajuste VITE_APP_URL para o endereço do app
npm install
npm run dev
```

`npm run build` gera o site em `dist/`, pronto para qualquer hospedagem estática.

## Onde mexer

- Textos: `src/i18n/pt-BR.json`.
- Preços, créditos e custo de cada ação: `src/data/pricing.ts`. Espelha `config/billing.php` do Qubic, então atualize os dois juntos.
- Destino dos botões de entrar e criar conta: `VITE_APP_URL`.
- URL pública definitiva da landing: `VITE_SITE_URL` (sem barra final). Usada no canonical, em `og:url`, `og:image`, no sitemap, no `robots.txt` e no `llms.txt`. Enquanto não estiver definida, essas tags e os arquivos não são gerados.
- Identidade visual: `tailwind.config.ts` e `src/style.css` são cópias dos tokens do app.
