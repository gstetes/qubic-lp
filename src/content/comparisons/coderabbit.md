**Resposta curta:** entre as opções comparadas aqui, as mais próximas do CodeRabbit são Greptile, Qodo, Cursor Bugbot, GitHub Copilot e Graphite, focadas principalmente em ler o código da pull request. O Qubic QA combina duas coisas: além de comentar o diff (até 5 achados por PR, sem bloquear o merge), ele cria e roda testes no GitHub Actions do seu repositório e publica o resultado como check na PR. O CodeRabbit também tem um recurso de testes, o Verify (veja abaixo). A escolha depende de você querer mais comentários sobre o código, testes rodando no seu próprio CI ou as duas coisas.

> **Aviso de data.** Os preços e recursos foram lidos nas páginas oficiais em 29 de dezembro de 2026. Preços de IA mudam com frequência: confira a página de cada fornecedor antes de decidir. Os valores dos concorrentes estão em dólares, como publicados; os do Qubic estão em reais. Não fizemos conversão.

## Por que alguém procura uma alternativa ao CodeRabbit

Quem compara ferramentas de revisão costuma olhar três pontos: o volume de comentários no código, o modelo de cobrança e se a ferramenta só lê o código ou também roda testes.

Outro motivo é o modelo de cobrança. Segundo o [blog do CodeRabbit](https://www.coderabbit.ai/blog/v2-review-harness-usage-based-pricing-model), a cobrança por uso passou a valer para novos clientes em 7 de dezembro de 2026.

## Comparação rápida

| Ferramenta | Tipo | Como cobra (leitura em dez/2026) | Para quem tende a servir |
|---|---|---|---|
| **CodeRabbit** (referência) | Revisão de PR com IA; recurso Verify (gera testes a partir do diff e roda em sandbox, só web) | Por uso. O Verify é estimado em 4 a 6 Agent credits (US$ 1 cada) por teste de PR, sem preço fixo, segundo a [documentação](https://docs.coderabbit.ai/code/access-and-billing.md); grátis durante o trial da organização | Times que querem um revisor de IA consolidado no mercado |
| **Greptile** | Revisão de PR com IA | Pro: US$ 1 por crédito, devs ilimitados, sem assento; Core: US$ 100/mês para 1 dev, com revisões Lite ilimitadas. Revisão base = 1 crédito, plus = 3, apex = 10; Pro e Core começam com 100 créditos grátis por 2 semanas ([preços](https://www.greptile.com/pricing), lida em 29/12/2026) | Times que querem contexto de vários repositórios e preço sem assento |
| **Qodo** | Revisão de PR com IA | Pro Team "US$ 30/mês" por cerca de 19 revisões (2.000 créditos), US$ 0,015 por crédito, sem assento ([preços](https://www.qodo.ai/pricing/), lida em 29/12/2026). A página não explica os valores riscados | Times que querem regras próprias de revisão |
| **Cursor Bugbot** | Revisão de PR com IA | Por uso desde a renovação posterior a 8 de junho de 2026, segundo o [blog do Cursor](https://cursor.com/blog/may-2026-bugbot-changes) (maio de 2026). Segundo o próprio blog, a execução média custa de US$ 1,00 a US$ 1,50. A página de preços não foi lida nesta releitura | Times que já usam o Cursor |
| **GitHub Copilot** (revisão de código) | Já integrado ao GitHub | Planos por usuário/mês: Pro US$ 10, Pro+ US$ 39, Business US$ 19, Enterprise US$ 39; novo plano Max US$ 100 ([docs do GitHub](https://docs.github.com/en/copilot/get-started/plans), lida em 29/12/2026). Confirme se o seu plano inclui a revisão de código | Times que já pagam Copilot e querem menos ferramentas |
| **Graphite** | Revisão de PR com IA + PRs empilhados | Hobby US$ 0 (só repositórios pessoais); Starter US$ 20 e Team US$ 40 por usuário/mês, com 20% de desconto no anual ([preços](https://graphite.com/pricing), lida em 29/12/2026) | Times que querem trocar o fluxo de PR inteiro, com PRs empilhados e fila de merge |
| **Qubic QA** | Testes com IA em PR (execução) + comentários sobre o diff (até 5 achados) | Planos em reais: Starter R$ 149 (1.000 créditos, 1 projeto), Pro R$ 399 (3.500 créditos, 3 projetos), Scale R$ 999 (10.000 créditos, projetos ilimitados). Trial de 150 créditos sem cartão ([página inicial](/)) | Times com interface web no GitHub que querem prova de que o fluxo funciona |

## O que muda entre ler o código e rodar o fluxo

A maioria das opções acima trabalha lendo o diff da pull request e comentando. O CodeRabbit também tem o Verify, que gera cenários de teste a partir do diff e os roda contra o app em um ambiente isolado (sandbox), com capturas de tela e gravação; só web e serviços, sem mobile nativo. Segundo a documentação, o Verify "posts no check run and no commit status", então um Verify que falha ou não termina nunca bloqueia o merge e não pode ser usado como check obrigatório; o resultado vem num comentário "CodeRabbit Verify". Roda sob demanda (`@coderabbitai verify`) ou automático, por padrão em até 2 commits por PR, e exclui rascunhos, PRs de bots e repositórios públicos. A documentação não diz se ele roda a suíte de testes já existente no repositório, então não afirmamos nada sobre isso ([o que é o Verify](https://docs.coderabbit.ai/verify/index.md), [execução](https://docs.coderabbit.ai/verify/pull-requests.md), [resultados](https://docs.coderabbit.ai/verify/results.md); lidas em 29/12/2026).

Ler o diff pega erros de lógica, estilo e alguns riscos de segurança. O que a leitura não mostra é o comportamento em tela: um componente que guarda um valor antigo, um botão que some em tela pequena, um fluxo que quebra depois de duas ações. Esses erros só aparecem quando alguém, ou alguma coisa, executa o fluxo.

O Qubic QA faz as duas coisas, com ênfase em rodar o fluxo. Por padrão, em cada PR, ele:

- lê o diff e comenta: até 5 achados por PR (bugs, segurança, convenção), em comentários na linha, sem bloquear o merge. A leitura é mais enxuta que a de uma ferramenta dedicada e fica ligada por padrão (dá para desligar nas configurações do projeto);
- quando há mudança visível, cria cenários de teste para o que mudou na interface, reaproveitando cenários existentes que a mudança pode quebrar;
- roda os testes com Playwright no GitHub Actions do próprio repositório, por meio de um workflow que o Qubic propõe numa PR;
- publica um check na PR chamado "Qubic · nome-do-projeto", com resumo e um botão para rodar de novo. O check pode ser marcado como obrigatório nas regras de branch do GitHub;
- faz a triagem das falhas com IA e classifica a causa como bug do app, defeito do teste, ambiente ou inconclusivo. A triagem está incluída no preço da revisão de PR (a revisão reserva 20 créditos e a triagem roda dentro dela, sem nova cobrança), com limite de até 10 falhas triadas por revisão.

Não prometemos paridade com revisores dedicados: o limite de 5 achados é uma escolha de produto (precisão antes de quantidade) e não há benchmark. Em muitos times os dois se complementam: um revisor dedicado lê o código a fundo, o Qubic roda o fluxo e ainda comenta o diff.

## Quanto custa uma revisão no Qubic QA

Cada revisão de PR consome 20 créditos (na PR, a unidade é a revisão; o cenário de 5 créditos só é cobrado quando gerado à parte). Com os planos mensais, a conta é:

| Plano | Preço mensal | Créditos | Revisões de PR por mês (se usar tudo em revisões) | Custo por revisão |
|---|---|---|---|---|
| Starter | R$ 149 | 1.000 | 50 | R$ 2,98 |
| Pro | R$ 399 | 3.500 | 175 | R$ 2,28 |
| Scale | R$ 999 | 10.000 | 500 | R$ 2,00 |

Conta feita pelo preço do plano dividido pelas revisões possíveis, em reais, arredondada. Créditos do plano renovam e não acumulam. Pacotes avulsos custam R$ 8,90 por 50 créditos, o que dá R$ 3,56 por revisão. Se a revisão termina neutra ou cancelada, os créditos reservados voltam; a revisão que chega a um veredito é cobrada.

**Cuidado ao comparar com os preços em dólar:** "uma revisão" não é a mesma unidade em todas as ferramentas. O Qubic cobra uma revisão que executa testes e comenta o diff, com o diff incluso nos mesmos 20 créditos. As outras ferramentas cobram por unidades diferentes, e o Verify do CodeRabbit é cobrado à parte, por teste. Por isso não afirmamos que um é mais barato que o outro.

## Quando cada opção faz mais sentido

- **Você quer mais um revisor de código e já tem testes automatizados que rodam no CI:** olhe Greptile, Qodo ou o próprio CodeRabbit. Compare o volume de comentários em um repositório seu antes de assinar.
- **Você já paga GitHub Copilot:** vale testar a revisão que ele oferece antes de contratar outra ferramenta. Confirme se o seu plano inclui a revisão de código.
- **Você usa o Cursor:** o Bugbot tende a ser a escolha natural; observe o custo por execução, que hoje é por uso.
- **Seu time quer mudar o fluxo de PR por inteiro:** o Graphite (PRs empilhados e fila de merge) resolve esse problema.
- **Você não tem QA e muitas PRs mexem na interface:** o Qubic QA tenta cobrir esse buraco, rodando o fluxo e mostrando evidência (capturas de tela e traces).

## Limites do Qubic QA

Para você decidir com informação completa:

- **Testes só para mudanças que aparecem na interface.** Uma PR sem tela termina neutra quanto a testes, mas pode receber comentários sobre o código (até 5), quando a revisão do diff está ligada e acha algo.
- **Só GitHub e só web (Playwright).** Não atende GitLab, Bitbucket nem aplicativos móveis nativos.
- **Não publicamos benchmark de precisão.** Não temos número público de acerto de testes ou de revisão para mostrar. Quem diz o contrário sem metodologia aberta deve ser tratado com cautela, inclusive nós.
- **Resultado neutro não é aprovação.** Quando o runner falha, a PR é de fork, não há saldo de créditos ou não há nada para testar, o check termina neutro. Sem créditos, a revisão termina neutra, com o aviso "sem créditos", sem bloquear o merge e sem consumir créditos. Ao cancelar o plano, os créditos que você já tem continuam valendo até vencer.
- **Concorrentes brasileiros:** esta comparação não cobre fornecedores brasileiros.

*Última revisão: 29/12/2026. Próxima revisão: até 15/03/2027. Se você é de uma das ferramentas citadas e encontrou algo desatualizado, avise pelo e-mail de suporte indicado no rodapé.*
