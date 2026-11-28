# Royal Imports — matriz operacional de dados pessoais

Versão interna 0.1, 28/11/2026. **Não é aprovação jurídica.** “Observado” descreve o código ou a prévia local; “informado” descreve dados fornecidos pelo projeto; “proposto” exige validação do controlador. A minuta pública está em `2026-11-28-politica-privacidade-minuta.md`.

| Fluxo | Confirmado ou observado | Informação do controlador | Hipótese técnica / base proposta | Pendente para aprovação |
|---|---|---|---|---|
| Visita à vitrine | Página SSR sem cadastro de comprador; navegador comunica IP e user-agent à hospedagem | Loja em Planaltina-DF | Entrega do site; base de logs a avaliar | Provedor, país, prazo e aviso |
| Logs operacionais | Next/Vercel podem registrar erro, URL e tempo; nenhum operador remoto inspecionado | Nenhuma política de retenção informada | Segurança e diagnóstico, possivelmente legítimo interesse | Inventário de campos, acesso, retenção, descarte |
| Atendimento WhatsApp | Links `wa.me` incluem produto e mensagem; conversa só é enviada após ação do visitante | Número de atendimento no catálogo | Atendimento solicitado; hipótese pré-contratual a avaliar | Responsável, retenção, marketing posterior, contratos Meta |
| Google Maps | Iframe só após “Carregar mapa”; link de rotas abre o Google | Endereço completo ainda não confirmado | Consulta de localização a pedido do visitante | Política do fornecedor, país, base e aviso |
| Gestão administrativa | Painel usa e-mail/senha, sessão, `private.admins` e MFA | Conta do gestor ainda não criada/testada | Controle de acesso e integridade comercial | Relação jurídica, ciclo de conta, recuperação |
| Auth e MFA | Integração `@supabase/ssr`; cookies remotos ainda não inventariados | Supabase indicado como fornecedor | Autenticação necessária ao gestor | Configuração, atributos/duração de cookies, logs, país |
| Audit logs | Trigger guarda ator, momento, antes/depois de produto ou configuração | Nenhum prazo informado | Rastreabilidade de alterações; base a avaliar | Retenção, leitura, acesso em incidente, descarte |
| Hospedagem | Vercel prevista; nenhuma implantação final confirmada | Domínio/plano não informado | Entrega do serviço | DPA, região, logs, retenção, transferência |
| CDN | Cabeçalhos locais testados; CDN real não inspecionada | Nenhum contrato informado | Distribuição de conteúdo público | Países, cache, headers, logs |
| Analytics | `SITE_ANALYTICS_ENABLED=false` por padrão; teste local não carregou script | Nenhuma decisão de ativação informada | Medição agregada é opcional; base ainda não definida | Decisão, fornecedor, dados, retenção, aviso, eventual consentimento |
| Backups | Nenhum backup remoto/restauração comprovado; Storage exige cópia separada | Nenhum responsável ou prazo informado | Continuidade e integridade | Local, retenção, criptografia, descarte, ensaio |
| Monitoramento de erros | Nenhum serviço adicional instalado no código | Nenhuma decisão de fornecedor | Diagnóstico sem conteúdo de sessão | Campos, retenção, acesso, transferência |

O fluxo de atendimento fora do site pode conter nome, telefone, preferências e texto livre. A ausência de formulário público não elimina esse tratamento. Não há evidência de tratamento de dados sensíveis ou de crianças no código; a operação real deve confirmar. Uma eventual avaliação de legítimo interesse deve documentar finalidade, necessidade, expectativa do titular e salvaguardas. O enquadramento como agente de pequeno porte depende de avaliação da Royal e não elimina obrigações automaticamente.

## Decisões antes de publicar

1. Identificar controlador e contato de privacidade.
2. Confirmar operadores e contratos de Vercel, Supabase, Meta/WhatsApp e Google.
3. Aprovar finalidade/base e critérios de retenção por fluxo; decidir se haverá marketing.
4. Avaliar transferências internacionais conforme [Resolução CD/ANPD 19/2024](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados).
5. Aprovar canal e procedimento para direitos, incidentes e descarte.
6. Verificar cookies, rede e logs na implantação real e atualizar a minuta pública.
