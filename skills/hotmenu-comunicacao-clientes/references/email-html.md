# E-mail HTML Hotmenu — receita reproduzível

## Escopo e responsáveis

Ler esta referência somente quando o pedido envolver e-mail, assunto/prévia ou HTML. Carla entrega a redação; Daniela define a composição e aplica a identidade aprovada; Henrique implementa o HTML; Vera revisa os fatos, o texto e o arquivo renderizado. O coordenador reúne fontes e entregáveis. Criar um e-mail não autoriza envio, cadastro em ferramenta de disparo ou publicação de imagens.

A referência é o e-mail de dúvidas de migração produzido nesta conversa. Reproduzir sua organização, acabamento e facilidade de leitura, adaptando tema e objetivo. **Não reutilizar seu prazo, oferta, instruções de cancelamento ou condição de importação como fatos atuais.**

## 1. Receber conteúdo antes de montar

Obter de Carla: público, objetivo, assunto, prévia, abertura, perguntas/respostas prioritárias, texto do botão e destino verificado. A prévia complementa o assunto; não o repete. Se houver prazo, registrar data completa, horário e fuso confirmados. Se houver valores, verificar oferta e elegibilidade atuais, inclusive a distinção entre assinatura do cardápio e módulos opcionais.

Se o pedido for “principais dúvidas”, selecionar as dúvidas que impedem a próxima ação do destinatário. Cinco a oito itens costumam caber em um e-mail explicativo; o exemplo teve seis. Isso é referência editorial, não limite obrigatório. FAQ completo e card curto têm densidades diferentes. Não encolher a fonte para encaixar respostas que precisam ser resumidas.

Separar todos os textos e destinos em variáveis ou um objeto de conteúdo. Definir o assunto e o preheader uma única vez e usá-los nos arquivos HTML, EML e TXT. Mudou uma data ou preço? Revisar título, bloco de destaque, respostas, assunto, prévia, versão texto e versões empacotadas.

## 2. Construir a estrutura visual

Usar a identidade específica confirmada pela usuária para esta skill, mesmo se uma referência genérica antiga indicar outros laranjas:

| Elemento | Receita |
|---|---|
| Fundo externo | Creme claro `#faf9f5` |
| Corpo do e-mail | Branco, largura fluida de 100%, máximo de 600 px |
| Texto principal | Preto próximo a `#242923` |
| Texto secundário | Escuro próximo a `#50564d`; verificar contraste no fundo real |
| Laranjas Hotmenu | `#f57105` e `#f89009` |
| Separadores | Linha clara próxima a `#e5e5dc` |
| Fonte | Manrope quando viável; `Arial, Helvetica, sans-serif` como fallback seguro |
| Margens laterais internas | 40 px em desktop, 24 px no celular |
| Corpo | 15–16 px; entrelinha de 25–26 px |
| Título | 38 px/43 px no desktop; 32 px/37 px no celular |
| Pergunta do FAQ | 18 px/26 px, peso 700 |
| Separação entre respostas | Cerca de 22 px de padding vertical e linha divisória |
| Botão | Texto clicável, padding aproximado de 16 × 24 px, cantos de 7 px, altura confortável ao toque |

O esqueleto aprovado é: preheader invisível → cabeçalho com logo → identificação curta do assunto → título → abertura → destaque operacional, se necessário → perguntas e respostas → CTA principal → apoio do suporte → rodapé. Um e-mail sem prazo não precisa de caixa de prazo.

O cabeçalho do exemplo tinha uma faixa superior laranja de 5 px, logo à esquerda e linha clara inferior. O bloco de prazo passou a usar `#f89009` após correção da usuária, com texto escuro. O CTA usa `#f57105` com texto escuro para preservar contraste. Os pequenos detalhes verdes de versões históricas não são obrigação deste modelo.

Usar o arquivo original da logo, nunca letras digitadas como substituição nem uma recriação por geração de imagem. A dimensão de referência é **166 × 31 px de área visível**, preservando a proporção original. Se o asset tiver margens transparentes grandes ou proporção diferente, enquadrar a área útil sem esticar o desenho; não forçar essas duas dimensões sobre qualquer PNG.

## 3. Implementar para e-mail, não como página de site

1. Usar `lang="pt-BR"`, UTF-8 e `meta viewport`.
2. Construir o layout com tabelas de apresentação (`role="presentation"`), sem JavaScript, grid ou flexbox como dependência estrutural.
3. Aplicar os estilos essenciais em `style` inline. Media query simples pode reduzir padding e título no celular, mas o e-mail continua legível sem ela.
4. Usar tabela externa com 100% de largura e tabela interna com `max-width:600px`. Para Outlook, aplicar um contêiner condicional MSO de 600 px quando apropriado.
5. Inserir o preheader antes do conteúdo visível, oculto com técnicas compatíveis: `display:none`, altura/largura máximas zero, `overflow:hidden`, `opacity:0` e `mso-hide:all`.
6. Usar texto selecionável para títulos, respostas e botão. O CTA deve continuar identificável com imagens bloqueadas.
7. Toda imagem importante tem `alt`, dimensões proporcionais e tratamento para fundo e bordas. Conferir a logo quando imagens estiverem bloqueadas e quando o cliente alterar cores no modo escuro.
8. Manter um CTA principal; links secundários não competem visualmente com ele. Não inventar endereço, telefone, e-mail, link de suporte ou destinatário.
9. Para marketing, integrar descadastro/preferências e identificação do remetente conforme a ferramenta realmente utilizada e sua configuração. Usar dados confirmados e tags nativas corretas; não transportar automaticamente tags de Mailchimp para outro provedor nem inventar endereço físico. Se faltarem dados indispensáveis ao disparo, entregar a composição como revisão pendente desses dados.

## 4. Resolver a logo de acordo com o destino

Há três artefatos diferentes; não descrevê-los como equivalentes:

- **HTML com imagem relativa**, como `src="hotmenu-logo.png"`: funciona ao abrir o HTML ao lado da imagem. Não é, sozinho, um e-mail pronto para disparo. Para importar no provedor, subir o asset no próprio sistema e atualizar o `src`, ou usar o mecanismo de imagens incorporadas suportado pelo remetente.
- **Prévia HTML autocontida**, com imagem `data:image/png;base64,...`: útil para visualizar o arquivo no navegador sem dependências externas. Não usar base64 no HTML de produção como solução universal; o suporte dos clientes de e-mail varia.
- **EML com CID**: inclui a imagem como parte MIME e usa `src="cid:hotmenu-logo"`. A imagem deve ter `Content-ID: <hotmenu-logo>` e disposição inline. Essa versão só é entregue como funcional após verificar a correspondência entre o CID e a parte de imagem. Importação e envio dependem do cliente/provedor escolhido.

Nunca mover um arquivo privado para hospedagem pública apenas para conseguir um URL de imagem. Preferir a biblioteca do provedor autorizado, URL público já existente e verificado ou CID.

## 5. Se o pedido incluir EML

Gerar um rascunho, sem destinatários ou remetente inventados. O envelope do exemplo usava:

1. `multipart/related` externo;
2. uma parte `multipart/alternative`, com `text/plain` e `text/html` em UTF-8;
3. a imagem PNG em base64, CID correspondente e `Content-Disposition: inline`;
4. delimitadores fechados e quebras de linha CRLF;
5. assunto Unicode com codificação apropriada;
6. opcionalmente `X-Unsent: 1`, sem tratar esse cabeçalho como prova de suporte em todos os clientes.

Validar a estrutura com um leitor MIME, conferir que o texto simples corresponde ao HTML e abrir o resultado em um cliente disponível quando isso fizer parte do escopo. Não declarar teste em Gmail, Outlook ou Apple Mail apenas porque o HTML foi renderizado no navegador.

## 6. Revisar o resultado real

Henrique entrega o arquivo a Vera para revisão após renderização. Conferir desktop e celular, com referência inicial de 760 px e 390 px de viewport; ajustar a altura da captura para incluir o e-mail inteiro. São dimensões de verificação, não a largura final do HTML.

- Abertura e conclusão visíveis, sem corte ou rolagem horizontal.
- Logo correta, carregada e proporcional.
- Título, perguntas e CTA legíveis, sem sobreposição.
- Cores corrigidas presentes em todas as versões.
- Links com destinos atuais e corretos; preheader não aparece no corpo.
- Fatos e nomes consistentes com a fonte e com a data de envio proposta.
- Com imagens bloqueadas, o conteúdo e a ação continuam compreensíveis.
- Descadastro/remetente integrados se o objetivo for um disparo de marketing.

Registrar exatamente a evidência: “prévia em navegador, desktop e celular” é diferente de teste em clientes de e-mail. Se houver um serviço de teste de clientes realmente disponível, relatar apenas os clientes e cenários que foram executados.

## 7. Entregar e atualizar

Pacote útil quando o pedido for um e-mail HTML completo:

```text
email-{tema}.html
hotmenu-logo.png
preview.html
assunto.txt
previa.txt
email-{tema}.eml       # somente se pedido/útil e validado
preview-desktop.png   # evidência de revisão
preview-mobile.png    # evidência de revisão
```

ZIP é conveniente para entregar HTML e logo juntos. Incluir as variantes pedidas, sem arquivos temporários de navegador. Mostrar o caminho para a prévia, o arquivo utilizável e, quando necessário, a observação de que a logo deve ser incorporada ao importar o HTML. Copiar para Downloads quando solicitado; não apenas apontar um arquivo que ficou em outra pasta.

Ao ajustar assunto ou prévia após a criação, regenerar também o HTML/EML/TXT e o ZIP afetados. Não deixar a frase nova apenas no chat. Ao receber autorização de commit/push/pull, seguir o fluxo de entrega e Git da skill; criação do e-mail não autoriza essas operações por si só.

## Referências retidas e sua limitação

- `../assets/email-gerador-exemplo.mjs`, se incluído no pacote: código **histórico** do e-mail de migração. Contém datas, valores, perguntas, caminhos relativos ao repositório, uma extração de asset por expressão regular e nomes de saída específicos. É referência estrutural, não gerador pronto para uma campanha nova. Não executar sem leitura e adaptação completa. Preferir dados de conteúdo separados e logo oficial local em uma nova implementação.
- `../assets/email-preview-desktop.png` e `../assets/email-preview-mobile.png`, se incluídos: mostram o acabamento e o comportamento observado no navegador naquela versão. Não comprovam fatos atuais nem compatibilidade universal de clientes de e-mail.
- `../assets/logo-hotmenu-oficial.png`: fonte de logo portátil. Conferir a versão atual do asset no projeto quando disponível, preservando o modelo visual específico aprovado para esta skill.

O original do projeto foi `output/email-migracao-hotmenu/gerar.mjs`, com HTML ao lado. A correção definitiva dos laranjas foi solicitada pela usuária como `#f57105` e `#f89009`. O assunto “Seu Hotmenu vai mudar: migre até 1º de dezembro” e a prévia sobre importação foram aprovados **para aquela campanha**, não como frases permanentes.
