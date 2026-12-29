**Resposta curta:** as alternativas ao QA Wolf dividem-se em três grupos: plataformas de teste por assinatura (mabl, Momentic, Autify, Testim, Reflect, testRigor), serviço gerenciado com engenheiro dedicado (Bug0) e o Qubic QA, que roda testes dentro das pull requests do seu GitHub e cobra em reais por créditos. O que mais pesa na escolha é como cada um cobra e quem mantém os testes.

> **Aviso de data.** Preços e recursos foram lidos nas páginas oficiais em 29 de dezembro de 2026. Confira antes de decidir. Os valores dos concorrentes estão em dólar, como publicados; os do Qubic, em reais. Não fizemos conversão.

## Preços do QA Wolf (referência)

Segundo a [página de preços](https://www.qawolf.com/pricing), lida em 29/12/2026: Pup a US$ 50 por mês (US$ 600 por ano, 250 créditos, só web) e Pack a US$ 150 por mês (US$ 1.800 por ano, 1.500 créditos, com mobile e desktop, até 10 execuções paralelas); no mensal, sem desconto anual, US$ 65 e US$ 200. Crédito extra: US$ 1. Um teste web consome 1 crédito por 5 minutos de execução; mobile e desktop, 3 créditos por 5 minutos. Os créditos não acumulam. O plano Enterprise é sob consulta. Os testes são exportáveis em Playwright e Appium.

## Comparação rápida

| Ferramenta | Como cobra (leitura em dez/2026) | Observações da fonte |
|---|---|---|
| **QA Wolf** (referência) | Pup US$ 50/mês, Pack US$ 150/mês no anual; crédito extra US$ 1; Enterprise sob consulta ([preços](https://www.qawolf.com/pricing), lida em 29/12/2026) | Créditos não acumulam; Pup só web |
| **mabl** | Sem preço de tabela: "Request a quote", pool anual de créditos; trial de 14 dias sem cartão ([preços](https://www.mabl.com/pricing), lida em 29/12/2026) | Web, mobile e API num pool, com acessibilidade e performance incluídas; mobile é adicional |
| **Momentic** | Free (US$ 50 de uso por mês); Scale US$ 500/mês. Uso: US$ 0,0125 por passo, US$ 0,025 por passo com IA ([preços](https://momentic.ai/pricing), atualizada em 21/12/2026, lida em 29/12/2026); dispositivos por minuto (navegador US$ 0,005; Android US$ 0,10; iOS US$ 0,1875); o pay-as-you-go de US$ 125 não é mais vendido | Execuções pausam com saldo zero; resultados guardados por 30 dias; SOC 2 Type 2 em todos os planos, segundo a página |
| **Autify** | Core US$ 99/mês no anual (US$ 120 mensal); Team US$ 450/mês no anual (US$ 550 mensal); Enterprise sob consulta ([preços](https://autify.com/pricing), lida em 29/12/2026) | Gera scripts Playwright, Selenium ou Cypress; consumo de créditos varia com o modelo de IA |
| **Bug0** | US$ 2.500/mês fixo, até 500 fluxos, mês a mês ([preços](https://www.bug0.com/pricing), lida em 29/12/2026) | Engenheiro dedicado com agentes de IA; execuções ilimitadas; SOC 2 |
| **Testim (Tricentis)** | Sem preço público ("Contact Us"); há plano gratuito Community ([preços](https://www.testim.io/pricing/), lida em 29/12/2026) | Gravador low-code e localizadores inteligentes |
| **Reflect (SmartBear)** | Planos com 5.000, 20.000 e 40.000 créditos/mês, sem valores em dólar na página; trial de 14 dias ([preços](https://smartbear.com/product/reflect/pricing/), lida em 29/12/2026) | Web, mobile e API; teste web = 1 crédito, mobile = 5, API = 0,1 |
| **testRigor** | Planos Free (testes ficam públicos), Pay As You Go e Enterprise; o Pay As You Go não tem valor publicado e o Enterprise é "Custom Pricing" ([cadastro](https://testrigor.com/sign-up/), lida em 29/12/2026) | Testes escritos em inglês simples |
| **Qubic QA** | Starter R$ 149, Pro R$ 399, Scale R$ 999 por mês; trial de 150 créditos sem cartão ([página inicial](/)) | Roda no GitHub Actions do seu repositório; foco em pull requests com mudança visível |

Ferramentas que ficaram de fora de propósito:

- **Octomind:** o repositório público foi arquivado no GitHub em 14 de julho de 2026 ([GitHub](https://github.com/OctoMind-dev/cli)), e não encontramos comunicado oficial de funcionamento. Por isso não a listamos como alternativa.
- **Meticulous e Applitools:** são de regressão automática por replay e de teste visual, respectivamente. O preço de entrada do Applitools é US$ 667 por mês no plano anual ([preços](https://applitools.com/platform-pricing/), lida em 15/12/2026) e o Meticulous vende por demonstração. Resolvem um problema mais específico do que um substituto geral do QA Wolf.

## Quatro perguntas para escolher

1. **Quem mantém os testes?** QA Wolf e Bug0 vendem serviço com pessoas por trás. Autify, Momentic, mabl e Reflect são plataformas que o seu time opera. O Qubic QA cria e atualiza cenários por IA a cada PR, mas o time precisa revisar os resultados.
2. **O que conta como uma unidade de cobrança?** Minutos de execução (QA Wolf), passos (Momentic), créditos por modelo de IA (Autify) ou por revisão de PR (Qubic: 20 créditos). Faça a conta com uma semana típica de PRs do seu time.
3. **Os testes ficam com você?** QA Wolf e Autify citam exportação em Playwright ou outros formatos; no Qubic, os specs ficam guardados no Qubic e são executados no GitHub Actions do seu repositório. Pergunte a cada fornecedor o que acontece com os testes se você cancelar.
4. **Qual o plano B quando o saldo acaba?** Momentic pausa as execuções. No Qubic, a revisão termina neutra e a mensagem no GitHub explica o motivo.

## Como o Qubic QA funciona e quanto custa

O Qubic QA se conecta ao repositório pelo app do GitHub. Por padrão, a cada PR, ele comenta o diff (até 5 achados, sem bloquear o merge) e, havendo mudança na interface, cria cenários de teste, roda com Playwright no GitHub Actions do próprio repositório e publica um check chamado "Qubic · nome-do-projeto" com o resultado. Faz a triagem das falhas (bug do app, defeito do teste, ambiente ou inconclusivo).

Consumo de créditos: análise de projeto 100, revisão de PR 20, cenário de teste 5. Com o plano Starter (1.000 créditos por mês), isso equivale a até 50 revisões de PR, se todo o saldo fosse usado em revisões. Os créditos do plano renovam e não acumulam; pacotes avulsos custam R$ 8,90 por 50 créditos e valem 12 meses.

Para efeito de ordem de grandeza: contratar um analista de testes pleno em CLT custa, segundo o [JobRise](https://jobrise.io/pt/blog/salario-qa-tester-brasil-2026/) (blog, 2026; fonte secundária), entre R$ 6.000 e R$ 10.000 por mês, fora encargos. Isso **não** significa que o Qubic QA substitui uma pessoa de QA: ele cobre o repetitivo das pull requests, e não exploração, julgamento de negócio ou testes que dependam de contexto humano.

## Limites do Qubic QA

- **Testes só para mudanças visíveis na interface.** PR sem tela termina neutra quanto a testes, mas o código ainda é lido.
- **Só GitHub e só web (Playwright).** Sem aplicativos móveis nativos, GitLab ou Bitbucket.
- **Não tem benchmark público de precisão.** Não temos número de acerto para publicar.
- **Não é serviço gerenciado.** Não há engenheiro dedicado escrevendo testes por você, como no QA Wolf ou no Bug0.
- **Certificações:** nos materiais públicos do produto que consultamos não há menção a SOC 2 ou SSO. Se isso é requisito do seu time, confirme diretamente antes de contratar.
- **Concorrentes brasileiros:** não foram levantados nesta comparação.

*Última revisão: 29/12/2026. Próxima revisão: até 15/03/2027. Se você é de uma das empresas citadas e encontrou algo desatualizado, avise pelo e-mail de suporte indicado no rodapé.*
