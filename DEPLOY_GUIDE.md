# Guia de Deploy - Conceição

## 🚀 Opção 1: Deploy no Railway (RECOMENDADO - Mais Estável)

### Passo 1: Criar conta no Railway
1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub ou crie uma conta
3. Crie um novo projeto

### Passo 2: Conectar o repositório
1. No Railway, clique em "New Project"
2. Selecione "Deploy from GitHub"
3. Autorize o Railway a acessar seu GitHub
4. Selecione o repositório `conceicao`

### Passo 3: Configurar variáveis de ambiente
No painel do Railway, adicione as seguintes variáveis:

```
NODE_ENV=production
JWT_SECRET=seu-secret-aleatorio-aqui
VITE_APP_TITLE=Conceição - Nutricionista da Rosane
DATABASE_URL=mysql://user:password@host:port/database
```

### Passo 4: Deploy automático
- O Railway fará deploy automaticamente quando você fizer push para a branch `main`
- O app ficará disponível em um URL como: `https://conceicao-production.up.railway.app`

---

## 🚀 Opção 2: Deploy no Render

### Passo 1: Criar conta no Render
1. Acesse [render.com](https://render.com)
2. Faça login com GitHub
3. Crie um novo Web Service

### Passo 2: Conectar repositório
1. Selecione "New Web Service"
2. Conecte seu repositório GitHub
3. Selecione a branch `main`

### Passo 3: Configurar
- **Build Command:** `pnpm install && pnpm build`
- **Start Command:** `pnpm start`
- **Plan:** Free (ou Pro para mais estabilidade)

### Passo 4: Adicionar banco de dados
1. No Render, crie um novo MySQL database
2. Copie a connection string
3. Adicione como variável `DATABASE_URL`

---

## 📋 Checklist Pré-Deploy

- [ ] Todos os testes passando (`pnpm test`)
- [ ] Sem erros de TypeScript (`pnpm check`)
- [ ] Arquivo `.env.production` configurado
- [ ] Banco de dados criado e migrado
- [ ] Variáveis de ambiente definidas no servidor
- [ ] Health check funcionando

---

## 🔄 Garantia de Estabilidade por 3 Meses

### Configurações Recomendadas:

**Railway (Melhor opção):**
- Plano: Hobby ou Pro
- Auto-deploy: Ativado
- Health checks: Ativados
- Restart policy: On failure
- Uptime esperado: 99.5%

**Render:**
- Plano: Free (com limitações) ou Starter
- Auto-deploy: Ativado
- Restart policy: On failure
- Uptime esperado: 99%

---

## 📱 Link de Acesso para Rosane

Após o deploy, compartilhe este link com sua mãe:

```
https://conceicao-production.up.railway.app
```

Ou, se usar Render:

```
https://conceicao.onrender.com
```

---

## 🛠️ Monitoramento e Manutenção

### Verificar Status:
- Railway: Dashboard em [railway.app](https://railway.app)
- Render: Dashboard em [render.com](https://render.com)

### Logs:
- Railway: Clique em "Logs" no serviço
- Render: Clique em "Logs" no serviço

### Reiniciar Aplicação:
- Railway: Clique em "Redeploy"
- Render: Clique em "Manual Deploy"

---

## ⚠️ Troubleshooting

### App não inicia
1. Verifique os logs
2. Confirme que todas as variáveis de ambiente estão definidas
3. Verifique se o banco de dados está acessível

### Banco de dados não conecta
1. Verifique a `DATABASE_URL`
2. Confirme que o banco está criado
3. Verifique as credenciais

### App cai frequentemente
1. Aumente o plano (Railway/Render)
2. Verifique os logs para erros
3. Otimize queries do banco de dados

---

## 📞 Suporte

Para problemas com o deploy:
- Railway: [Documentação](https://docs.railway.app)
- Render: [Documentação](https://render.com/docs)
- Conceição: Verifique os logs do servidor
