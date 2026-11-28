# Minuta interna — Política de Privacidade da Royal Imports

**Não publicar.** Versão de trabalho 0.1, 28/11/2026. Os itens marcados **[CONFIRMAR]** precisam de dados do responsável pela Royal e revisão jurídica. Esta minuta fica fora de `site/public` e não possui rota no site.

## Quem é responsável

A Royal Imports, **[CONFIRMAR nome/razão social, CNPJ quando aplicável e endereço]**, é a responsável por definir como os dados pessoais são tratados neste site e no atendimento comercial. Contato para assuntos de privacidade: **[CONFIRMAR canal e responsável]**.

## O que acontece ao visitar o site

O site apresenta perfumes e informações sobre mobilidade elétrica. O visitante pode consultar produtos sem criar conta. A infraestrutura de hospedagem pode processar endereço IP, dados técnicos do navegador, horário e endereço da página para entregar o conteúdo, proteger o serviço e investigar falhas. **[CONFIRMAR provedor, finalidade específica, base legal, período de retenção e localização dos logs]**.

## Atendimento pelo WhatsApp

Ao escolher um botão de contato, o site abre o WhatsApp com uma mensagem que pode conter o nome e o preço do produto consultado. O envio da mensagem depende da ação do visitante. A Royal e a Meta/WhatsApp tratarão os dados que a pessoa decidir enviar, como nome, número de telefone e conteúdo da conversa, para responder à consulta e acompanhar o atendimento. **[CONFIRMAR base legal, retenção das conversas, responsáveis e eventual uso posterior para marketing]**. O catálogo do site não armazena a conversa.

## Mapa e outros destinos externos

Se houver endereço cadastrado, o mapa do Google só é solicitado depois que o visitante clicar em “Carregar mapa”. O link “Como chegar” também abre o Google Maps. Links para Instagram e WhatsApp levam a serviços externos, sujeitos às práticas dos respectivos fornecedores. **[CONFIRMAR contratos, países envolvidos e mecanismo aplicável a transferências internacionais]**.

## Analytics

O Vercel Web Analytics está **desligado por padrão** neste projeto. Se a Royal decidir ativá-lo, esta política precisará informar os dados efetivamente enviados, finalidade, base legal, retenção, fornecedor e forma de exercício dos direitos antes da ativação. Eventos de clique previstos no código contêm seção da página e código do produto, sem conteúdo da conversa. **[CONFIRMAR decisão do controlador e teste do deploy real]**.

## Administração da loja

O painel é destinado a pessoas autorizadas. O serviço de autenticação pode tratar e-mail, dados de sessão e fatores de autenticação; o banco registra a autoria e o conteúdo anterior e posterior de alterações no catálogo. Esses dados servem ao controle de acesso, à integridade comercial e à investigação de incidentes. **[CONFIRMAR relação com os administradores, base legal, retenção, acesso ao histórico e política de desligamento]**.

## Cookies e armazenamento no navegador

Na prévia pública local testada em 28/11/2026, não foram observados cookies, localStorage ou sessionStorage da home. Isso não descreve necessariamente o ambiente de produção ou os serviços externos depois de um clique. O login administrativo usa cookies de sessão do Supabase; seus atributos e duração devem ser inventariados em um teste com conta real antes da publicação. **[CONFIRMAR inventário final]**.

## Segurança, compartilhamento e conservação

O projeto usa controles de acesso no servidor e no banco, autenticação multifator para alterações administrativas, política de conteúdo e validação de imagens. Nenhum controle elimina todos os riscos. Dados podem ser compartilhados com os fornecedores necessários para hospedagem, autenticação, mapa e atendimento, conforme os fluxos descritos acima. **[CONFIRMAR operadores, contratos, países, critérios de retenção, backups e descarte por finalidade]**.

## Direitos dos titulares

O titular pode solicitar confirmação, acesso, correção e outros direitos previstos na LGPD pelo canal **[CONFIRMAR]**. A Royal verificará a identidade de modo proporcional antes de fornecer informações protegidas e responderá segundo a hipótese legal aplicável. Pedidos de eliminação serão avaliados considerando eventual obrigação de conservação. **[CONFIRMAR procedimento interno e responsáveis]**.

## Alterações desta política

A versão e a data de atualização aparecerão nesta página quando aprovada. Mudanças relevantes no tratamento serão comunicadas por meio adequado. **[CONFIRMAR aprovação e data de vigência]**.

## Integração visual planejada

Após aprovação, criar rota pública com o mesmo cabeçalho, rodapé, fonte e cores da Royal; texto em coluna de leitura de no máximo 72 caracteres, títulos semânticos, foco visível e links acessíveis. Adicionar link persistente no rodapé. Não criar a rota enquanto esta minuta tiver campos pendentes.

## Informações que faltam para aprovar

1. Identificação e contato do controlador.
2. Provedor e plano de hospedagem, domínio, CDN e região.
3. Operadores e contratos de Vercel, Supabase, Meta/WhatsApp e Google.
4. Bases legais por finalidade, análise de legítimo interesse quando usada e avaliação de transferências internacionais.
5. Retenção e descarte de logs, conversas, contas administrativas, auditoria e backups.
6. Canal e responsável pelo atendimento aos titulares; regras para recuperação de conta e incidentes.
7. Decisão documentada sobre analytics e eventual marketing posterior.
8. Teste real de cookies, sessão e rede no deploy aprovado.
