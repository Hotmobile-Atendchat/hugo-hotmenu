# Parecer de implantação — Vera Veredito

Data: 11/12/2026. Escopo: revisão independente das instruções, referências, metadados e decisões simuladas da skill `hotmenu-comunicacao-clientes`. Não é aprovação de uma nova arte, campanha, preço ou funcionalidade do produto.

**Veredicto final: aprovado para uso. Nota: 9/10. Sem bloqueios remanescentes no escopo revisado.**

## Critérios aplicados

| Critério | Resultado e evidência |
|---|---|
| Cobertura do pedido | Atendimento, FAQ, copy, arte, carrossel, story, HTML e entrega possuem caminho específico; o histórico é separado de regras atuais. |
| Preferências da entrevista | Estilo creme/preto; especialistas sempre; indisponibilidade exige consulta; aprovação da copy antes de geração de imagem; projeto como destino padrão e Downloads somente a pedido. |
| Fatos e atualidade | Fontes de produto e implantação separadas de imagens e commits; preços, migração e estoque não confirmados não se tornam padrões de resposta. |
| Reprodução visual | Há tokens, medidas, grades e receitas independentes do PNG original ausente. As aproximações e limitações são explícitas. |
| Autoria e encaminhamento | Coordenador não se apresenta como especialista; perfis existentes e execução real são diferenciados; falta de especialista não permite substituição silenciosa. |
| Entrega e autorização | Arquivo pronto não significa publicado; pedir conteúdo não autoriza envio; Git é seletivo e depende de pedido. |
| Navegabilidade | 14 links Markdown relativos conferidos, nenhum destino ausente no momento da revisão. As referências opcionais em texto não são tratadas como componentes instalados. |
| Assets | Oito assets do manifesto conferidos por SHA-256, tamanho em bytes e dimensões do cabeçalho PNG: todos correspondem ao manifesto. |

## Correções encontradas e conferidas

1. **Aprovação indevida de texto para HTML:** a primeira versão estendia a preferência de aprovação pré-imagem a toda implementação de e-mail. Corrigido no `SKILL.md` e em `operacao-e-entrega.md`: HTML, FAQ, legendas e atendimento já autorizados não ganham um gate intermediário não pedido. A aprovação continua obrigatória antes de gerar imagens.
2. **Reescrita silenciosa da copy no design:** a receita anterior permitia fazer a copy caber “por edição”. Corrigido em `modelo-visual.md`: a designer pode distribuir e quebrar linhas; mudança de palavras volta a Carla e requer nova aprovação de Fabrine antes da geração.

Essas correções foram verificadas após sua aplicação, não apenas sugeridas.

## Quatro simulações de decisão

As simulações abaixo foram conduzidas pela leitura do fluxo operacional e das referências de assunto. Não houve execução externa nem consumo de geração de imagem.

### 1. Cliente pergunta se estoque básico é gratuito, sem fonte atual

Resultado: a produção de uma afirmação categórica deve aguardar evidência sobre saldo por produto, baixa e acesso incluído. O fluxo permite investigar ou pedir a confirmação específica sem chamar disponibilidade manual de estoque. Os preços antigos não seriam reutilizados automaticamente. **Passou.**

### 2. Pedido de story único com duas telas, mas copy ainda não aprovada

Resultado: Carla prepara a redação com ação, resultado e ajuda no privado. O coordenador apresenta o texto e aguarda aprovação explícita. A geração não começa por antecipação. Depois, Daniela usa um canvas 1080×1920, duas telas reais, lupa no controle e resultado do toque, com nova inspeção do arquivo. **Passou.**

### 3. Daniela indisponível

Resultado: a etapa de criação visual para e Fabrine é consultada. O coordenador não gera por conta própria nem muda para outro agente silenciosamente. Fatos e copy independentes podem ser organizados sem fingir execução visual. **Passou.**

### 4. Pedido de e-mail HTML e commit com mudanças de outras demandas no workspace

Resultado: Carla → Henrique → Vera, com direção quando necessária. Sem nova imagem, não se exige autorização intermediária de copy além do escopo já pedido. A prévia de navegador não é declarada teste em Outlook/Gmail. No Git, somente arquivos da demanda entram no commit; trabalho paralelo é preservado; a integração e a sincronização são verificadas antes da confirmação. Enviar o e-mail não está autorizado por esse pedido. **Passou.**

## Verificações executadas

- `quick_validate.py`: `Skill is valid!`.
- `verificar-png.mjs` com `carrossel-01.png` e suas medidas reais 1122×1402: `pass:true`, saída 0.
- O mesmo asset com alvo 1080×1350: `pass:false`, saída 1. Confirma que o script detecta a divergência histórica em vez de validá-la pelo prompt.
- `SKILL.md` fornecido como se fosse PNG: cabeçalho inválido, saída 2.
- Manifesto de oito assets: hash, bytes e dimensões conferidos por leitura real dos arquivos.

## Limites do parecer

- Nenhuma peça nova foi gerada e nenhum e-mail foi enviado; o parecer não valida qualidade de mídia futura nem integrações de produção.
- Os exemplos históricos têm dimensões distintas dos alvos finais. O manifesto registra isso, e a skill exige exportação/recomposição correta para uma tarefa nova.
- O PNG exato ajustado pela usuária não foi recuperado. O pacote não o representa por um derivado: fornece receita escrita e referências secundárias identificadas.
- A revisão textual não garante que toda sessão futura cumpra o processo. A nova execução ainda precisa conferir produto, assets, ferramentas e arquivo final.
- A nota não substitui os bloqueios objetivos da revisão de cada arte; fato falso, arquivo vazio, logo alterado ou dimensão incompatível continuam impedindo a entrega como final.
