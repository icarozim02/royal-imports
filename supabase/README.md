# Banco local preparado

Nenhum projeto remoto foi criado. A migração em migrations/ é executada em PostgreSQL WASM pelos testes locais:

```powershell
cd site
npm test
```

O teste cria roles anon/authenticated e helpers Auth de teste; aplica a migração e tenta ler rascunhos, custos, auditoria e administradores, alterar catálogo e promover usuário comum. Também verifica MFA, revisão/autoria e revogação imediata da autorização. Não simula Storage, Data API, entrega de e-mail, recuperação ou sessão real do Supabase.

Depois do OK para o projeto: usar CLI/documentação da versão instalada, revisar grants/policies, aplicar em ambiente de teste e repetir tentativas via API com chaves reais de teste. A tabela private.admins é provisionada pelo operador autorizado, nunca por cadastro público ou user_metadata. Não usar service_role no navegador. Painel administrativo, uploads e restauração seguem pendentes; requisitos em docs/security/2026-11-23-controles-e-operacao.md.
