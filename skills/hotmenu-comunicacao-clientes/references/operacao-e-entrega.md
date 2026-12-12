# Coordenação, estado e entrega

## Especialistas e execução real

Fabrine confirmou encaminhamento obrigatório. O coordenador resolve contexto, fatos, dependências e arquivos; não substitui o especialista criativo silenciosamente. Se o responsável não estiver disponível, parar a etapa dependente e consultar Fabrine, sem usar outro agente ou assumir a execução por conta própria.

Pontos de descoberta no ambiente da criação:

- `C:/Projetos/Hotmobile-Marketing/agents/carla-copy.agent.md`
- `C:/Projetos/Hotmobile-Marketing/agents/daniela-design.agent.md`
- `C:/Projetos/Hotmobile-Marketing/agents/henrique-html.agent.md`
- `C:/Projetos/Hotmobile-Marketing/agents/vera-veredito.agent.md`
- `HotmenuGo/content/squad/agents/` contém perfis específicos de copy/design/quality e contratos do executor da squad.

Leia o perfil real antes de usar. Não transferir dados institucionais, teste grátis, logo nem paleta da Hotmobile/Atendchat ao Hotmenu. Nem todo arquivo de persona é um agente executável. Distinguir: identificado, briefing enviado, em execução e retorno recebido.

Um subagente especializado pode receber o perfil existente e o briefing em contexto. Quando usar o executor da squad, respeitar o contrato real, sem presumir acesso a imagem/publicação se só existir saída editorial. Não dizer “Daniela gerou” quando somente um prompt foi produzido. Não chamar API paga externa nem procurar credencial para contornar ferramenta indisponível.

### Briefing mínimo para cada função

`pedido original; versão; público; canal; objetivo; fatos confirmados com fontes/data; texto literal e limites; modelo visual; assets com papel e caminho; entregáveis e destino; critérios; dúvidas; estado anterior`.

- Carla: criar texto principal/legenda/FAQ com tom e CTA adequados. Retornar dependências factuais, não preenchê-las.
- Daniela: usar copy aprovada e receitas visuais; gerar/editar/exportar com as ferramentas efetivamente oferecidas à função e inspecionar resultado. Se só conseguir especificar, registrar dependência de produção.
- Henrique: receber copy e design; criar HTML e versões pedidas, informar tratamento do logo e verificações reais.
- Vera: comparar artefato real com briefing e evidências; distinguir revisão de especificação da revisão de mídia.

## Árvore de execução

1. Só texto? Carla → Vera → entrega.
2. Arte? Carla → Vera (texto) → aprovação explícita de Fabrine → Daniela → Vera (arte) → entrega.
3. E-mail HTML? Carla → direção visual quando necessária → Henrique → Vera → entrega. Se houver geração de imagem, aguardar aprovação explícita da copy antes dessa geração. Não exigir aprovação intermediária só para implementar HTML, revisar texto ou aplicar logo existente quando a tarefa já estiver autorizada.
4. Ajuste pontual sem alteração de sentido? Encaminhar ao dono da etapa e revisar só o que mudou e suas consequências.
5. Investigação factual? Pesquisa/produto primeiro; não gerar mídia que dependa de fato ainda não confirmado.
6. Publicação/agendamento? Só se solicitado; destino/conta ambíguos precisam de esclarecimento. Esta skill não concede autorização de envio.

## Ferramentas e falhas já observadas

- Descobrir schema e capacidades na sessão. Não fixar nomes antigos de ferramentas Canva nem reaproveitar IDs históricos.
- Respeitar retorno/prazo de polling. Crédito em cooldown ou quota excedida: não repetir a mesma geração.
- Resultado com ID/URL não garante peça válida: abrir conteúdo e thumbnail de todas as páginas; se vazio ou sem prévia representativa, não entregar como concluído.
- Canva não editável/elementos ausentes: não declarar troca exata. Registrar limite e avaliar outro caminho preservando o pedido. Mudança de formato de editável para PNG deve ficar explícita.
- Screenshot fornecido vai dentro da tela correta, com proporção preservada. Não desenhar uma UI “parecida” e chamá-la de original.
- Na geração raster, usar ferramenta de imagem disponível conforme suas instruções; inspeção/edição de imagem requer leitura prévia da referência. Não substituir a execução por texto do prompt.
- Logo oficial e textos críticos devem ser aplicados fielmente; se o método não preserva a identidade, corrigir pela via suportada antes de concluir.

## Estrutura de saída

No projeto: `output/hotmenu-{assunto}-{data}/` com nomes sem ambiguidades:

- `01-produtos.png`, `02-pedidos.png`, `03-configuracoes.png`, conforme a sequência real.
- `story-menu-celular.png` quando for peça única; sem capa/página extra não pedida.
- `legenda-whatsapp.txt` ou `legenda-instagram.txt`, se produzidas.
- Para e-mail: HTML, imagem do logo, prévia, assunto, preheader e `.eml` se solicitado/útil.
- Um ZIP apenas se útil para a entrega; excluir perfil do navegador, cache, arquivos temporários e credenciais.

Não sobrescrever versões antigas aprovadas sem intenção de substituição. Preferir `v2` em nova iteração e vincular texto à arte correspondente. Gerado não é revisado; revisado não é aprovado; aprovado não é publicado. Não criar relatório burocrático para cada resposta simples: estado pode constar na entrega curta ou no arquivo de campanha já existente.

## Downloads e arquivos portáteis

Preferência confirmada: entregar no projeto; copiar para Downloads só quando pedido. Nesse caso, localizar a pasta real do usuário, criar subpasta legível, copiar as versões finais e confirmar nomes/tamanhos. Um arquivo enviado em chat, um arquivo em Downloads e um upload em Canva são estados diferentes.

O PNG é a peça; a legenda deve aparecer pronta para copiar no chat quando pedida, não só em arquivo. Link final deve usar caminho absoluto clicável. Referências desta skill são snapshots: não dependem de Temp, de um chat anterior ou do diretório padrão de geração. A ausência do original deve ser declarada, sem chamar um derivado de original.

## Git — somente quando solicitado

1. Conferir status, branch, remoto e diferenças; preservar alterações externas à demanda.
2. Adicionar apenas arquivos conhecidos desta tarefa, inclusive legenda aprovada quando pertinente. Nunca `git add .` com trabalho misturado.
3. Verificar staged diff e ausência de segredos/caches/perfis. Commit com descrição concreta.
4. Buscar/obter atualizações do remoto e integrar preservando trabalho local. `pull --rebase --autostash` pode ser adequado quando riscos de colisão foram avaliados; confirmar que alterações foram restauradas.
5. Havendo conflito, resolver no escopo autorizado, sem apagar trabalho de terceiros. Cópia isolada é opção para preservar workspace, mas manter estado local explicado.
6. Push sem force. Conferir igualdade/divergência da branch com remoto e hash publicado.
7. Informar resultado, hash/link e o que permaneceu local. Não declarar sincronização se apenas push ocorreu em outra cópia e a branch local ficou divergente.

Um pedido antigo de commit/push/pull não é preferência automática para tarefas seguintes. Da mesma forma, autorização para criar legenda ou card não autoriza mensagem a clientes, comentário, agendamento nem publicação.
