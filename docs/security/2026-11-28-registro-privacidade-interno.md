# Royal Imports — registro interno de privacidade e operação

Versão 0.1, 28/11/2026. Documento de trabalho; **não publicar como política**. Os campos empresariais e jurídicos abaixo precisam ser confirmados pelo controlador. A auditoria técnica está em `docs/auditoria/2026-11-28-prontidao-producao.md`.

## Definições pendentes do controlador

- Razão social ou identificação do responsável, CNPJ quando aplicável, endereço e contato de privacidade.
- Quem administra a hospedagem, o Supabase e o atendimento pelo WhatsApp; contratos e operadores.
- Finalidade, base legal e prazo de retenção por fluxo; se haverá marketing posterior ao atendimento.
- Países e mecanismos de transferência internacional dos fornecedores, conforme os contratos reais.
- Canal para titulares, pessoa responsável e procedimento de verificação de identidade.
- Periodicidade, retenção, local, acesso e responsável por backups de banco e objetos.

## Registro preliminar de operações

| Operação | Dados mínimos | Finalidade | Destinatário | Base legal proposta, a validar | Prazo e descarte |
|---|---|---|---|---|---|
| Acesso à vitrine | IP, user-agent, horário e URL nos logs da hospedagem | Entrega e segurança do site | Hospedagem/CDN | Legítimo interesse ou hipótese aplicável, com avaliação de necessidade | Definir com o provedor e limitar acesso |
| Consulta por WhatsApp | Produto/linha no link; nome, telefone e mensagem apenas se a pessoa enviar | Responder pedido iniciado pelo visitante | Meta/WhatsApp e Royal | Procedimentos preliminares a pedido do titular ou outra base adequada | Definir regra para conversas e exportações; não copiar para o catálogo |
| Mapa, após clique | Endereço da loja e dados de conexão | Mostrar localização | Google Maps | Informar o carregamento externo e avaliar base aplicável | Conforme fornecedor; não armazenado no app |
| Gestão do catálogo | E-mail, sessão, fator MFA, autoria e histórico de mudanças | Controlar acesso e auditar alterações | Supabase/Royal | Execução da relação de trabalho/serviço, legítimo interesse ou outra base adequada | Definir prazo de conta e log; revogar ao desligar gestor |
| Analytics opcional | Página, seção e código de produto no evento | Medir uso e contatos | Vercel/Royal | Desligado até avaliação de base, expectativa do visitante e aviso | Definir com fornecedor antes da ativação |

Não há no código formulário público de cadastro, CPF, checkout, dados sensíveis ou decisão automatizada sobre clientes. Isso não cobre o atendimento real fora do site. Crianças e adolescentes não são público identificado do cadastro; reavaliar se a operação comercial mudar.

## Atendimento aos titulares

1. Receber solicitação pelo canal de privacidade definido; registrar data, pedido, pessoa responsável e prazo aplicável, sem copiar documentos pessoais para tickets abertos.
2. Verificar identidade de modo proporcional ao dado pedido. Não revelar conta, conversa ou registro antes de verificar a legitimidade.
3. Localizar dados em hospedagem, Supabase, WhatsApp e backups conforme o fluxo; separar dados controlados pela Royal daqueles controlados por terceiro.
4. Avaliar confirmação/acesso, correção, bloqueio, eliminação, portabilidade, informação sobre compartilhamento, oposição e revogação de consentimento conforme a hipótese e os limites legais. Não prometer exclusão de registro que precise ser conservado por obrigação legal.
5. Responder de forma clara, registrar o fundamento e executar a correção ou descarte nos sistemas pertinentes; acompanhar propagação a backups conforme a política definida.

## Incidentes e recuperação

Registrar o momento da ciência, sistema afetado, dados e pessoas possivelmente atingidos, evidências, ações de contenção e responsável. Revogar sessões e credenciais comprometidas, preservar logs com acesso restrito e restaurar apenas de cópia verificada. O controlador deve avaliar risco ou dano relevante e a necessidade de comunicação à ANPD e aos titulares. A [ANPD informa o prazo geral de três dias úteis](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis) para os casos sujeitos a comunicação, ressalvadas regras específicas; a análise jurídica e eventual regime de pequeno porte precisam ser verificados no caso concreto.

Antes de publicar, ensaiar restauração em ambiente isolado: banco, objetos, integridade, RLS, login MFA e páginas públicas. Não restaurar por cima de produção como teste.

## Política pública

Redigir a política em português claro **depois** de preencher e validar os dados acima. Ela deve identificar o controlador e contato, descrever cada finalidade e base, fornecedores, compartilhamentos e transferências, critérios de retenção, direitos e canal de atendimento. O rodapé deve apontar para a versão publicada. Não adicionar links para documentos incompletos ao site.
