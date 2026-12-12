# Fontes, histórico e decisões da conversa

Este documento sintetiza a conversa inteira de 16/11 a 11/12/2026. É um registro de decisões, não uma transcrição nem anúncio atual do produto. As confirmações da entrevista de 11/12/2026 completam o modelo. Alegações e datas antigas não se tornam verdade permanente por estarem aqui.

## Onde verificar fatos de uma peça nova

- Repositório conhecido: `C:/Users/bruno/Documents/HotmenuGo`, remote `Hotmobile-Atendchat/HotmenuGo`; redescobrir quando ausente.
- Migração: `docs/migration-guide.md`, `docs/legacy-menu-migration.md` e guia oficial `https://novidades.hotmenu.com.br/guia-de-migracao`.
- Oferta e módulos: `packages/core/src/signup-offer.ts`, `subscription-offer.ts`, cadastro/contratação atuais; confirmar cobrança e recorrência na fonte responsável.
- Recursos: `apps/admin/src/features/help-center/help-content.ts`, implementação específica, testes e implantação confirmada.
- Navegação: labels visíveis no produto/capturas atuais e `apps/admin/src/app/admin-sidebar.tsx`. Não confundir nome interno de rota com texto do menu.
- Novidades: `apps/updates/content/updates.json`, `releases.json`, documentação de implantação e verificação do produto em produção. Commit isolado comprova desenvolvimento, não acesso de toda a base.
- Logo: asset oficial da marca; referência portátil em `../assets/logo-hotmenu-oficial.png`.

Não buscar credenciais nem consultar dados reais de clientes para uma tarefa editorial que dispense isso. Quando fonte atual não estiver acessível, declarar a limitação e retirar ou confirmar a alegação.

## Auditoria cronológica: o que preservar e o que não repetir

| Tema da conversa | Decisão relevante | Regra futura |
|---|---|---|
| Principais dúvidas da migração | Começar por prazo, continuidade, cardápio, cobrança e links | Priorizar dúvidas que impedem ação; não listar todo recurso como urgente |
| FAQ completo no chat | 23 questões agrupadas cobriram cadastro, dados, cobrança, operação e ajuda | Adequar profundidade ao pedido; não exigir 23 perguntas em todo FAQ |
| Correções nas questões 1–8 | Novo cadastro sem recadastrar todo cardápio dentro do prazo; importação guiada, revisão e ajuste manual | Aplicar correção transversalmente e preservar trecho não alterado |
| Prazo histórico | Usuária confirmou cadastro/importação até 1º/12/2026 e desligamento antigo às 23h59 de Brasília | Revalidar em comunicações posteriores; não anunciar prazo passado como futuro |
| Fim do prazo | Usuária informou importação indisponível e necessidade de criar cardápio do zero | Não inventar exceção, recuperação ou reativação; confirmar política vigente |
| Importação | Histórico incluía fotos, preços, adicionais, tamanhos e sabores e confirmação pelo lojista | Não prometer migração universal nem transferência de dados internos sem fonte |
| Histórico/clientes | Importador descrito era do cardápio público | Não estender cobertura por inferência |
| Nome da oferta | Usuária corrigiu que não existe “escolher planos”; cardápio + módulos opcionais | Rever toda copy relacionada ao modelo comercial, não só uma FAQ |
| Valores históricos | R$39,90 cardápio; R$10 por módulo; R$99,90 IA | Contexto de 2026, exigir fonte atual antes de reutilizar |
| FAQ compacto | E-mail com dúvidas principais; card ampliado de 3 para 8 dúvidas a pedido | Formato e legibilidade definem densidade; quantidade pedida prevalece |
| E-mail HTML | Logo original, identidade, prazo destacado, FAQ e CTA ao guia | Receita reproduzível em referência própria; fatos variáveis |
| Laranjas corrigidos | #f57105 e #f89009 substituem os anteriores | Usar estes acentos no modelo aprovado |
| Assunto/prévia | Assunto com ação e prazo; prévia complementando sem repetir | Só usar urgência verificável e atualizar os três: HTML, EML e arquivos de texto |
| Git | Commit só da demanda; push inicialmente recusado, depois integração do remoto | Nunca sobrescrever remoto; preservar demais mudanças |
| Novidades | Código revelou vitrine, entrega, interface etc.; site público não pôde confirmar | Distinguir implementação de disponibilidade, sem vender mudança ainda não verificada |
| Vitrine no WhatsApp | Usuária pediu explicar experiência e convidar quem não conhece a assinar, sem valor | Benefício concreto ao consumidor: ver fotos, acessar detalhes, escolher e pedir |
| Mockup | Screenshot enviada substitui a tela ilustrativa dentro do celular | Preservar UI real, proporção e conteúdo; não gerar outra interface |
| Canva | Foram retornadas páginas extras/vazias e ocorreu cooldown | Inspecionar página real e contagem; não declarar êxito pelo link; não repetir quota bloqueada |
| Fallback de imagem | Foi entregue PNG sem atualizar Canva | Comunicar formato real e estado do arquivo editável |
| Modelo enviado pela usuária | Título forte upper-left, logo upper-right, espaço, creme/preto, ícones e rodapé laranja | É a autoridade visual confirmada em 11/12/2026 para esta skill |
| Usuário pediu texto do primeiro card | Recuperar copy correta da versão, sem nova criação arbitrária | Manter associação versão–texto–arquivo |
| Cliente reclamou que antigo caiu | Resposta acolhedora e direta explicando encerramento e próxima ação | Não culpar; não prometer retorno ou restauração inexistentes |
| Estoque pago/gratuito | Assistente confundiu disponibilidade manual com estoque básico; usuária rejeitou | Não há confirmação suficiente nesta conversa do escopo de “estoque básico” |
| Estoque quantitativo | Pergunta sobre 20 unidades foi hipótese, não confirmação do produto | Verificar saldo, baixa por venda e acesso incluído antes de orientar |
| Ficha técnica | Código consultado associava ingredientes à aceitação de pedidos | Confirmar fluxo/versão atual e elegibilidade; não generalizar para todo estoque |
| Retorno ao layout antigo | Usuária queria cordialidade, firmeza e linguagem carinhosa | Reconhecer adaptação e feedback já anotado; limite claro com ajuda concreta |
| Estado no pagamento | Brasil inteiro foi contexto fornecido; motivo técnico não foi comprovado | Não dizer que campo é tecnicamente obrigatório “porque atende o Brasil” sem fonte |
| Grupo sem respostas | Clientes não podem responder no grupo | CTA obrigatório ao privado quando houver dúvida; não “conte aqui”/“responda no grupo” |
| Conteúdo pós-mudança | Guia de primeiro acesso, navegação, conferência, pedido de teste e links | Sequência educativa sugerida, não calendário nem publicação confirmada |
| Labels do painel | Verificados Cardápio, Operação e Estabelecimento | Captura/label atual prevalece sobre caminho histórico ou nome interno |
| Carrossel | Usuária restringiu para exatamente 3 slides e pediu gerar imagens | Entregar 3 imagens reais coerentes, não só roteiro ou outra quantidade |
| Downloads | Usuária pediu cópia local das imagens e ZIP | Registrar destino confirmado sem tratar pasta como publicação |
| Atualização mobile | Fonte fornecida: dois prints; engrenagem abre menu após feedbacks | Mostrar antes/ação/depois usando os controles da imagem, sem inventar botão |
| Lupa | Pedido explícito de engrenagem ampliada | Ampliar controle real e apontar à sua posição, sem esconder a ação |
| Story único | Usuária substituiu duas peças por uma com todas as informações | Recompor em 9:16 com dois estados; retirar “próxima imagem” |
| Compartilhamento | Usuária disse que já foi compartilhado | Registrar declaração no canal referido; não executar novo envio |
| Próxima pauta | Pedido de teste foi sugerido após navegação | Continua sugestão; verificar etapa da audiência antes de recomendar |
| Criação desta skill | Usuária confirmou abrangência completa, estilo da conversa e especialistas sempre | Principal coordena; especialistas executam; sem mix de outra marca |
| Entrevista: especialista ausente | Usuária escolheu parar a etapa e consultar, em vez de substituir | Não usar outro agente como fallback sem nova autorização |
| Entrevista: destino | Projeto por padrão; Downloads só a pedido | Não copiar automaticamente todo material para Downloads |
| Entrevista: aprovação | Aprovar texto antes de gerar imagens | Não gerar antecipadamente; aprovação não é gate novo para HTML/FAQ/legenda sem imagens |

## Mapa de cobertura do FAQ original

Cadastro e caminho de migração; prazo; desligamento; atraso; mecanismo de importação; recadastro de produtos; fotos/preços/opções; dados faltantes; histórico/clientes; revisão/rascunho/publicação; custo/importação/IA; credenciais; confirmação por e-mail; mensalidade/módulos; cancelamento e dupla cobrança; irreversibilidade; continuidade de pedidos; links/QR; ajustes da operação; recursos opcionais; múltiplas unidades; conferência por pedido de teste; suporte. A seleção resumida vem do objetivo e da audiência, não de copiar perguntas antigas sem contexto.

## Perguntas de bloqueio para fatos sensíveis ao tempo

- Qual é a fonte atual e quem confirmou o prazo ou condição?
- O recurso está implementado, implantado ou efetivamente habilitado para este cliente?
- O valor é mensal, por estabelecimento, por módulo ou outra base?
- O fato da captura é da conta Master ou da conta de cliente comum?
- Uma ação de revisão, encaminhamento, publicação ou envio realmente aconteceu?

Se falta resposta, evitar a afirmação ou consultar a usuária. Nunca completar com justificativa técnica plausível.
