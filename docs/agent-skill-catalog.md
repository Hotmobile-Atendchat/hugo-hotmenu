# Catálogo de skills e especialistas do Hugo

Este catálogo registra as **12 funções da squad de conteúdo do HotmenuGo** encontradas em `content/squad/agents/` em 12/12/2026. As skills descrevem como Hugo prepara o handoff e verifica a entrega. Elas **não dão a Hugo a identidade, as ferramentas nem a autorização do especialista**. Antes de cada encaminhamento, verificar o perfil atual, a pessoa responsável e a forma real de acionamento. Os perfis copiados são snapshots portáteis; se o HotmenuGo estiver disponível, o original atualizado prevalece.

| Função da squad | Skill | Responsável inicial a verificar | Quando carregar |
|---|---|---|---|
| Calendário multicanal | [hotmenu-calendario](../skills/hotmenu-calendario/SKILL.md) | Camila Calendário | Cronograma, cadência, derivação de blog |
| Coordenação editorial Instagram | [hotmenu-coordenacao-editorial](../skills/hotmenu-coordenacao-editorial/SKILL.md) | Perfil `coordinator.md` da squad; não confundir com Hugo | Brief e dependências da pipeline Instagram |
| Informação e pesquisa | [hotmenu-pesquisa](../skills/hotmenu-pesquisa/SKILL.md) | Ivo Ideia para pesquisa; confirmar escopo | Claims, tendências, produto, concorrentes |
| Soluções e ideias | [hotmenu-solucoes-ideias](../skills/hotmenu-solucoes-ideias/SKILL.md) | Confirmar especialista da função | Dor → recurso → cena demonstrável |
| Marketing e publicidade | [hotmenu-marketing](../skills/hotmenu-marketing/SKILL.md) | Estela Estratégia para tráfego pago; confirmar orgânico | Público, posicionamento, CTA, campanha |
| Copy e redação | [hotmenu-copy](../skills/hotmenu-copy/SKILL.md) | Carla Copy | Textos, legendas, mensagens, assunto/prévia |
| UX/UI para conteúdo | [hotmenu-ux-ui](../skills/hotmenu-ux-ui/SKILL.md) | Confirmar especialista da função | Tutoriais, fluxo real, ordem de leitura |
| Design | [hotmenu-design](../skills/hotmenu-design/SKILL.md) | Daniela Design | Toda criação visual Hotmenu |
| Diagramação | [hotmenu-diagramacao](../skills/hotmenu-diagramacao/SKILL.md) | Confirmar especialista da função | Canvas, margens, escalas, exportação |
| Mídia e audiovisual | [hotmenu-audiovisual](../skills/hotmenu-audiovisual/SKILL.md) | Rute Roteirista para roteiro; confirmar editor para edição | Vídeo, áudio, motion, legendas |
| Redes sociais | [hotmenu-redes-sociais](../skills/hotmenu-redes-sociais/SKILL.md) | Confirmar especialista e acesso ao canal | Adaptação, pacote social, publicação |
| Qualidade | [hotmenu-qualidade](../skills/hotmenu-qualidade/SKILL.md) | Vera Veredito | Revisão factual, textual e visual |

## Skills transversais já existentes

- [hotmenu-content-operations](../skills/hotmenu-content-operations/SKILL.md): processo geral, estados, canais e decisões de marca.
- [hotmenu-comunicacao-clientes](../skills/hotmenu-comunicacao-clientes/SKILL.md): atendimento, FAQ e comunicação com clientes no modelo aprovado. Suas regras específicas prevalecem nesse escopo, respeitando o pedido atual.

## Roteamento

1. Hugo classifica o pedido. Carrega `hotmenu-content-operations` quando houver plano ou produção multicanal; `hotmenu-comunicacao-clientes` quando houver atendimento/comunicado/FAQ; depois, apenas as skills de função necessárias.
2. Hugo confere se o agente sugerido **existe e pode ser acionado agora**. O arquivo da squad descreve a função, mas não comprova disponibilidade de pessoa/ferramenta. Um especialista Hotmobile pode ter escopo menor do que a função da squad: Rute roteiriza, por exemplo, mas não deve ser apresentada como editora de vídeo sem confirmação.
3. Se um responsável não for confirmado, Hugo pergunta qual agente deve atuar e suspende apenas essa etapa. Ele não absorve a tarefa, não inventa agente e não apresenta handoff como execução.
4. Fatos passam por pesquisa antes da copy; design visual passa por Daniela; qualidade examina o arquivo final. Para cada demanda use o menor conjunto de funções suficiente, não uma chamada automática aos 12.
5. A pessoa usuária revisa o material antes de publicar, enviar ou ativar, conforme decisão registrada na skill geral. Ação externa solicitada deve ser verificada no canal.

## Manutenção

Ao alterar um perfil em HotmenuGo, comparar e atualizar a cópia `references/agent-profile.md` da skill correspondente, revisar o resumo da skill e registrar a versão. Ao mudar especialista, confirmar o novo arquivo de agente e atualizar a coluna de responsável; não apenas trocar nome no catálogo. Não copiar segredos, dados de clientes ou arquivos temporários para este repositório público.
