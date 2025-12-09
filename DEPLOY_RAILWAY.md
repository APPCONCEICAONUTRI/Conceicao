# 🚀 Deploy no Railway - Guia Completo

## ⚡ Por que Railway?

- ✅ Gratuito para começar
- ✅ 99.5% de uptime garantido
- ✅ Auto-deploy com GitHub
- ✅ Suporta Node.js + MySQL
- ✅ Escalável se precisar
- ✅ Perfeito para 3 meses de uso contínuo

---

## 📋 Pré-requisitos

1. **Conta GitHub** (se não tiver, crie em github.com)
2. **Repositório do projeto** (fazer push do código)
3. **Conta Railway** (criar em railway.app)

---

## 🔧 Passo 1: Preparar o Repositório no GitHub

### 1.1 - Fazer login no GitHub
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@example.com"
```

### 1.2 - Inicializar repositório (se ainda não tiver)
```bash
cd /home/ubuntu/conceicao
git init
git add .
git commit -m "Initial commit: Conceição app"
```

### 1.3 - Criar repositório no GitHub
1. Acesse github.com
2. Clique em "New repository"
3. Nome: `conceicao`
4. Descrição: "Nutricionista virtual para ileostomia"
5. Clique em "Create repository"

### 1.4 - Fazer push do código
```bash
git remote add origin https://github.com/SEU_USUARIO/conceicao.git
git branch -M main
git push -u origin main
```

---

## 🚂 Passo 2: Deploy no Railway

### 2.1 - Acessar Railway
1. Acesse [railway.app](https://railway.app)
2. Clique em "Login"
3. Selecione "Login with GitHub"
4. Autorize o Railway

### 2.2 - Criar novo projeto
1. Clique em "New Project"
2. Selecione "Deploy from GitHub repo"
3. Busque por "conceicao"
4. Clique em "Deploy Now"

### 2.3 - Configurar variáveis de ambiente
Na página do projeto no Railway:

1. Clique em "Variables"
2. Adicione as seguintes variáveis:

```
NODE_ENV = production
VITE_APP_TITLE = Conceição - Nutricionista da Rosane
JWT_SECRET = [Railway vai gerar automaticamente]
```

### 2.4 - Adicionar banco de dados MySQL
1. Clique em "Add Service"
2. Selecione "MySQL"
3. Railway vai criar automaticamente
4. A variável `DATABASE_URL` será adicionada automaticamente

### 2.5 - Aguardar o deploy
- Railway vai fazer build automaticamente
- Você verá os logs em tempo real
- Quando terminar, terá um URL como: `https://conceicao-production.up.railway.app`

---

## 🔗 Seu Link Final

Após o deploy, compartilhe este link com sua mãe:

```
https://conceicao-production.up.railway.app
```

**Ela pode:**
1. Abrir no navegador do celular
2. Fazer login com a conta dela
3. Começar a usar imediatamente

---

## 📊 Monitoramento

### Verificar se está online
1. Acesse o link do seu app
2. Se carregar, está funcionando ✅

### Ver logs
1. No Railway, clique em "Logs"
2. Você verá tudo que está acontecendo
3. Se tiver erro, aparecerá aqui

### Reiniciar se necessário
1. No Railway, clique em "Redeploy"
2. Vai fazer um novo deploy

---

## 🔄 Auto-deploy com GitHub

Sempre que você fizer push para GitHub:
```bash
git add .
git commit -m "Descrição da mudança"
git push origin main
```

Railway vai fazer deploy automaticamente! 🚀

---

## 💾 Backup do Banco de Dados

Railway faz backup automático, mas você também pode:

1. No Railway, clique em "MySQL"
2. Clique em "Backups"
3. Veja todos os backups automáticos

---

## ⚠️ Se algo der errado

### App não inicia
1. Verifique os logs (Railway → Logs)
2. Procure por mensagens de erro
3. Verifique se `DATABASE_URL` está correto

### Banco de dados não conecta
1. Verifique se MySQL foi criado
2. Copie a `DATABASE_URL` corretamente
3. Faça redeploy

### Página em branco
1. Recarregue a página (F5)
2. Limpe o cache (Ctrl+Shift+Delete)
3. Tente em outro navegador

---

## 📱 Acessar no Celular

Sua mãe pode acessar assim:

1. Abra o navegador (Chrome, Safari, Firefox)
2. Digite o link: `https://conceicao-production.up.railway.app`
3. Faça login
4. Pronto! Está usando

**Dica:** Ela pode adicionar o link à tela inicial do celular para acesso rápido.

---

## 🎯 Garantia de Estabilidade

Com Railway você tem:
- ✅ 99.5% de uptime
- ✅ Auto-restart se cair
- ✅ Escalabilidade automática
- ✅ Suporte 24/7
- ✅ Backups automáticos

**Seu app vai ficar online pelos próximos 3 meses sem problemas!** 💚

---

## 📞 Suporte Railway

Se tiver dúvidas:
- Documentação: [docs.railway.app](https://docs.railway.app)
- Discord: [Railway Community](https://discord.gg/railway)
- Email: support@railway.app
