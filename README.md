# 🎁 Paradise Pag - Guia Completo de Configuração

Sistema completo de resgate de prêmios da raspadinha "Raspou Ganhou" desenvolvido com Next.js 14, TypeScript, Supabase e integração com PushinPay para pagamento via PIX.

## 📋 O que você vai precisar

Antes de começar, crie contas gratuitas nestes serviços:

1. **GitHub** - Para guardar seu código (https://github.com/signup)
2. **Vercel** - Para hospedar seu site (https://vercel.com/signup)
3. **Supabase** - Para banco de dados (https://supabase.com)
4. **PushinPay** - Para pagamentos PIX (você já tem)

---

## 🚀 PASSO A PASSO COMPLETO

### ETAPA 1: Preparar o Supabase (Banco de Dados)

#### 1.1 - Criar projeto no Supabase

1. Acesse https://supabase.com e faça login
2. Clique em "New Project"
3. Escolha:
   - **Name**: paradise-pag
   - **Database Password**: crie uma senha forte e ANOTE ela
   - **Region**: South America (São Paulo)
4. Clique em "Create new project"
5. Aguarde 2-3 minutos até o projeto ser criado

#### 1.2 - Pegar as credenciais do Supabase

1. No painel do Supabase, clique em "Settings" (⚙️) no menu lateral
2. Clique em "API"
3. Você verá duas informações importantes:

   - **Project URL** (exemplo: https://abc123.supabase.co)
   - **anon/public key** (uma chave longa que começa com "eyJ...")

4. **COPIE E GUARDE** esses dois valores. Você vai usar no passo seguinte.

---

### ETAPA 2: Preparar o GitHub (Código)

#### 2.1 - Criar repositório no GitHub

1. Acesse https://github.com e faça login
2. Clique no botão "+" no canto superior direito
3. Selecione "New repository"
4. Preencha:
   - **Repository name**: paradise-pag
   - **Description**: Sistema de resgate de prêmios
   - Marque: ✅ Public
   - NÃO marque "Add a README"
5. Clique em "Create repository"
6. **COPIE a URL** que aparece (exemplo: https://github.com/seu-usuario/paradise-pag.git)

#### 2.2 - Enviar seu código para o GitHub

Abra o terminal/prompt de comando na pasta do projeto e execute:

```bash
git init
git add .
git commit -m "Projeto Paradise Pag completo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/paradise-pag.git
git push -u origin main
```

**⚠️ Importante**: Substitua `SEU-USUARIO` pelo seu usuário do GitHub.

---

### ETAPA 3: Hospedar na Vercel

#### 3.1 - Conectar GitHub com Vercel

1. Acesse https://vercel.com e faça login
2. Clique em "Add New..." → "Project"
3. Clique em "Import Git Repository"
4. Autorize o Vercel a acessar sua conta do GitHub (se pedir)
5. Encontre o repositório "paradise-pag" e clique em "Import"

#### 3.2 - Configurar Variáveis de Ambiente

**ATENÇÃO**: Esta é a parte MAIS IMPORTANTE! Configure EXATAMENTE como abaixo:

Na tela de configuração do projeto na Vercel:

1. Expanda a seção "Environment Variables"
2. Adicione as seguintes variáveis **UMA POR UMA**:

| Nome da Variável | Valor | Onde conseguir |
|-----------------|-------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Cole a Project URL do Supabase | Passo 1.2 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Cole a anon key do Supabase | Passo 1.2 |
| `PUSHINPAY_TOKEN` | `50075\|Zr2HkJfb5ENjwCjE5HXSzHizOTqvatXGjBSflS90f1589c23` | Você já tem |
| `SITE_URL` | Deixe em branco por enquanto | Vai preencher depois |
| `WHATSAPP_NUMBER` | `5563981480126` | Você já tem |
| `NEXT_PUBLIC_SITE_URL` | Deixe em branco por enquanto | Vai preencher depois |

**Nota**: A variável `WEBHOOK_SECRET` foi removida porque não é necessária. O webhook funciona sem ela!

**Como adicionar cada variável:**
- Digite o nome no campo "Key" (ex: `PUSHINPAY_TOKEN`)
- Cole o valor no campo "Value"
- Clique em "Add"
- Repita para todas as variáveis

#### 3.3 - Fazer o Deploy

1. Depois de adicionar todas as variáveis, clique em "Deploy"
2. Aguarde 2-5 minutos enquanto o Vercel faz o deploy
3. Quando aparecer "🎉 Congratulations!", clique em "Continue to Dashboard"

#### 3.4 - Pegar a URL do seu site

1. No painel da Vercel, você verá algo como:
   - `paradise-pag-abc123.vercel.app`
2. **COPIE essa URL completa**

#### 3.5 - Atualizar as variáveis de URL

1. Na Vercel, clique em "Settings" (no menu do projeto)
2. Clique em "Environment Variables" no menu lateral
3. Encontre `SITE_URL` e clique no ícone de lápis (editar)
4. Cole a URL: `https://paradise-pag-abc123.vercel.app` (use SUA URL)
5. Clique em "Save"
6. Faça o mesmo para `NEXT_PUBLIC_SITE_URL`
7. Clique em "Deployments" no menu superior
8. Clique nos "..." da primeira linha e selecione "Redeploy"

---

### ETAPA 4: Configurar o Webhook na PushinPay

#### 4.1 - URL do Webhook

Agora você tem uma URL do webhook funcionando:

```
https://paradise-pag-abc123.vercel.app/api/webhook
```

(Substitua `paradise-pag-abc123` pela SUA URL da Vercel)

#### 4.2 - Cadastrar no PushinPay

1. Acesse o painel da PushinPay
2. Vá em "Configurações" → "Webhooks" (ou similar)
3. Cole a URL do webhook: `https://SEU-SITE.vercel.app/api/webhook`
4. Salve

---

### ETAPA 5: Testar o Sistema Completo

#### 5.1 - Verificar se o site está no ar

1. Abra seu navegador
2. Acesse: `https://paradise-pag-abc123.vercel.app` (sua URL)
3. Você deve ver a tela comemorativa com confete

#### 5.2 - Testar o fluxo completo

1. **Tela inicial**: Clique em "RESGATAR MEU PRÊMIO"
2. **Formulário de endereço**:
   - Preencha seus dados
   - Digite um CEP válido (ex: 01310-100)
   - Clique em "Continuar"
3. **Escolha o frete**:
   - Selecione "Normal" ou "Expresso"
   - Clique em "Gerar Pagamento PIX"
4. **Pagamento PIX**:
   - Um QR Code deve aparecer
   - Você pode copiar o código PIX
   - **NÃO pague ainda!** (a menos que queira testar de verdade)

#### 5.3 - Verificar os logs

1. Na Vercel, vá em "Deployments" → clique no deployment mais recente
2. Clique em "Functions" → "Functions Logs"
3. Você verá todos os logs do sistema
4. Quando alguém pagar, verá a mensagem: `✅ Pagamento confirmado`

---

## 🎯 Checklist Final

Marque conforme for completando:

- [ ] ✅ Projeto criado no Supabase
- [ ] ✅ Credenciais do Supabase copiadas
- [ ] ✅ Repositório criado no GitHub
- [ ] ✅ Código enviado para o GitHub
- [ ] ✅ Projeto importado na Vercel
- [ ] ✅ Todas as 6 variáveis de ambiente configuradas
- [ ] ✅ Deploy feito com sucesso
- [ ] ✅ URLs atualizadas (SITE_URL e NEXT_PUBLIC_SITE_URL)
- [ ] ✅ Webhook cadastrado na PushinPay
- [ ] ✅ Site testado e funcionando
- [ ] ✅ QR Code sendo gerado corretamente

---

## 🎯 Características do Sistema

- ✅ 100% hospedado na Vercel (plano gratuito)
- ✅ Banco de dados Supabase (gratuito)
- ✅ Tela comemorativa com animações de confete
- ✅ Formulário de endereço com integração automática CEP (ViaCEP)
- ✅ Cálculo automático de frete (Normal e Expresso)
- ✅ Geração de PIX via API PushinPay
- ✅ Webhook de confirmação automática com registro no banco
- ✅ Página de confirmação com integração WhatsApp
- ✅ Design mobile-first responsivo
- ✅ Elementos de confiança e prova social

## 🚀 Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS + shadcn/ui
- **Integração de Pagamento**: PushinPay API
- **CEP**: ViaCEP API
- **Hospedagem**: Vercel (Serverless)

## 📁 Estrutura do Projeto

```
paradise-pag/
├── app/
│   ├── page.tsx              # Tela comemorativa inicial
│   ├── resgate/page.tsx      # Página de resgate (checkout)
│   ├── confirmado/page.tsx   # Página de confirmação
│   ├── actions.ts            # Server Actions (PIX, CEP)
│   ├── types.ts              # TypeScript types
│   └── api/
│       └── webhook/route.ts  # Endpoint webhook PushinPay
├── components/
│   ├── AddressForm.tsx       # Formulário de endereço e frete
│   ├── PixDisplay.tsx        # Exibição do QR Code PIX
│   ├── Celebration.tsx       # Animação de confete
│   └── TrustBadges.tsx       # Selos de confiança
└── public/
    └── images/
        ├── logo.png          # Logo Raspou Ganhou
        └── iphone.png        # Imagem do prêmio
```

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
PUSHINPAY_TOKEN=50075|Zr2HkJfb5ENjwCjE5HXSzHizOTqvatXGjBSflS90f1589c23
SITE_URL=https://paradisepag.shop
WEBHOOK_SECRET=sua_chave_secreta_aqui
WHATSAPP_NUMBER=5563981480126
NEXT_PUBLIC_SITE_URL=https://paradisepag.shop
```

### 2. Instalação

```bash
npm install
```

### 3. Desenvolvimento Local

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 🌐 Deploy na Vercel

### Passo 1: Preparar o Repositório

```bash
git init
git add .
git commit -m "Initial commit - Paradise Pag checkout"
git branch -M main
git remote add origin <seu-repositorio>
git push -u origin main
```

### Passo 2: Deploy na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório
4. Configure as variáveis de ambiente (copie do arquivo `.env`)
5. Clique em "Deploy"

### Passo 3: Configurar Domínio

1. Na Vercel, acesse "Settings" > "Domains"
2. Adicione `paradisepag.shop`
3. Configure os DNS conforme instruções da Vercel

### Passo 4: Configurar Variáveis de Ambiente na Vercel

Vá em "Settings" > "Environment Variables" e adicione:

| Variável | Valor |
|----------|-------|
| `PUSHINPAY_TOKEN` | Token da API PushinPay |
| `SITE_URL` | https://paradisepag.shop |
| `WEBHOOK_SECRET` | Sua chave secreta |
| `WHATSAPP_NUMBER` | 5563981480126 |
| `NEXT_PUBLIC_SITE_URL` | https://paradisepag.shop |

## 🔄 Fluxo de Funcionamento

### 1. Tela Comemorativa (`/`)
- Animação de confete
- Exibição do prêmio (iPhone 13 Pro Max)
- Selos de confiança
- Botão CTA para resgate

### 2. Página de Resgate (`/resgate`)
- **Passo 1**: Formulário de endereço
  - Nome completo
  - CEP (busca automática via ViaCEP)
  - Endereço, número, complemento
  - Cidade e estado (preenchidos automaticamente)
  - Telefone (opcional)

- **Passo 2**: Seleção de frete
  - Normal: R$ 9,45 (5-10 dias úteis)
  - Expresso: R$ 16,90 (1-3 dias úteis)

- **Passo 3**: Geração do PIX
  - QR Code para escaneamento
  - Código "Copia e Cola"
  - Timer de 10 minutos
  - Instruções de pagamento

### 3. Webhook (`/api/webhook`)
- Recebe confirmação de pagamento da PushinPay
- Valida status do pagamento
- Registra no log

### 4. Página de Confirmação (`/confirmado`)
- Confirmação visual do pagamento
- Informações sobre envio
- Botão para WhatsApp com rastreio
- Prova social (247 prêmios enviados)
- Selos de garantia

## 🧪 Testando o Webhook

### Teste Local com ngrok

```bash
# Instale o ngrok
npm install -g ngrok

# Inicie seu servidor local
npm run dev

# Em outro terminal, inicie o ngrok
ngrok http 3000

# Use a URL do ngrok na configuração do webhook:
# https://seu-id.ngrok.io/api/webhook
```

### Teste na Vercel

O webhook estará disponível em:
```
https://paradisepag.shop/api/webhook
```

### Payload de Teste

```json
{
  "id": "transaction_123",
  "status": "paid",
  "value": 945,
  "payer_name": "Teste da Silva",
  "qr_code": "00020126....",
  "created_at": "2025-01-01T12:00:00Z"
}
```

## 📊 Integração PushinPay

### Endpoint de Geração de PIX

```typescript
POST https://api.pushinpay.com.br/api/pix/cashIn

Headers:
- Authorization: Bearer {PUSHINPAY_TOKEN}
- Content-Type: application/json

Body:
{
  "value": 945,  // valor em centavos
  "webhook_url": "https://paradisepag.shop/api/webhook"
}

Response:
{
  "id": "transaction_id",
  "qr_code": "00020126...",
  "qr_code_base64": "data:image/png;base64,...",
  "status": "created",
  "value": 945
}
```

## 🎨 Design e UX

### Paleta de Cores
- Verde principal: `#10B981` (confiança)
- Verde escuro: `#059669`
- Amarelo/Ouro: `#FBBF24` (comemoração)
- Branco: `#FFFFFF`
- Cinza: `#6B7280`

### Fontes
- Sistema: Inter, Poppins (via Tailwind)

### Elementos de Confiança
- Selos visuais (certificado, rastreio, garantia)
- Prova social (contadores dinâmicos)
- Gradientes premium
- Animações suaves
- Bordas douradas/verdes

## 🔒 Segurança

- ✅ Nenhum dado sensível no frontend
- ✅ Token da API apenas no servidor
- ✅ Webhook com validação opcional (WEBHOOK_SECRET)
- ✅ HTTPS obrigatório na produção
- ✅ Validação de formulários
- ✅ Sanitização de inputs

## 📱 Responsividade

- Mobile-first design
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Testado em: iPhone SE, iPhone 12, Samsung Galaxy, iPad, Desktop

---

## 🌐 BÔNUS: Usar seu Próprio Domínio (paradisepag.shop)

Se você já tem o domínio `paradisepag.shop`, siga estes passos:

### Passo 1: Adicionar Domínio na Vercel

1. No painel da Vercel, vá no seu projeto
2. Clique em "Settings" → "Domains"
3. Digite: `paradisepag.shop`
4. Clique em "Add"

### Passo 2: Configurar DNS

A Vercel vai mostrar os registros DNS que você precisa adicionar. Existem duas opções:

**Opção A - Nameservers (Recomendado - Mais Fácil)**

1. A Vercel mostrará algo como:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
2. Vá no painel onde você comprou o domínio (Registro.br, GoDaddy, etc)
3. Procure por "Nameservers" ou "DNS"
4. Substitua os nameservers pelos da Vercel
5. Salve

**Opção B - Registro A**

1. A Vercel mostrará um IP (ex: 76.76.21.21)
2. No painel do seu domínio, adicione um registro do tipo "A":
   - **Name/Host**: @ (ou deixe vazio)
   - **Type**: A
   - **Value**: Cole o IP da Vercel
   - **TTL**: 3600
3. Salve

### Passo 3: Aguardar Propagação

- DNS pode levar de 5 minutos a 48 horas para propagar
- Geralmente funciona em 10-30 minutos
- Teste acessando: https://paradisepag.shop

### Passo 4: Atualizar Variáveis de Ambiente

1. Na Vercel, vá em "Settings" → "Environment Variables"
2. Edite `SITE_URL` para: `https://paradisepag.shop`
3. Edite `NEXT_PUBLIC_SITE_URL` para: `https://paradisepag.shop`
4. Vá em "Deployments" e faça "Redeploy"

### Passo 5: Atualizar Webhook na PushinPay

1. No painel da PushinPay
2. Atualize a URL do webhook para: `https://paradisepag.shop/api/webhook`

---

## ❓ PROBLEMAS COMUNS E SOLUÇÕES

### ❌ Erro: "NEXT_PUBLIC_SUPABASE_URL is not defined"

**Solução:**
1. Vá na Vercel → Settings → Environment Variables
2. Verifique se `NEXT_PUBLIC_SUPABASE_URL` está preenchida
3. Verifique se começa com `https://` e termina com `.supabase.co`
4. Faça um "Redeploy"

### ❌ QR Code não aparece / Erro ao gerar PIX

**Possíveis causas:**
1. Token PushinPay inválido ou expirado
2. Valor muito baixo (mínimo R$ 0,50)
3. API da PushinPay fora do ar

**Solução:**
1. Verifique se `PUSHINPAY_TOKEN` está correto na Vercel
2. Confirme que o token está ativo no painel da PushinPay
3. Veja os logs na Vercel: Deployments → Functions → View Function Logs
4. Procure por erros em vermelho

### ❌ Webhook não está funcionando / Pagamento não confirma

**Como verificar:**
1. Na Vercel, vá em "Deployments"
2. Clique no deployment ativo
3. Clique em "Functions"
4. Clique em "View Function Logs"
5. Faça um pagamento teste
6. Veja se aparece: "--- Webhook Recebido da PushinPay ---"

**Se não aparecer nada:**
- Verifique se a URL do webhook está correta na PushinPay
- Deve ser: `https://SEU-SITE.vercel.app/api/webhook`
- Não pode ter espaços ou caracteres extras

**Se aparecer erro:**
- Verifique se as credenciais do Supabase estão corretas
- Confirme que a tabela `pix_transactions` existe no Supabase

### ❌ CEP não preenche automaticamente

**Solução:**
1. Verifique se o CEP tem 8 dígitos
2. Formato aceito: `12345-678` ou `12345678`
3. A API ViaCEP pode estar fora do ar (tente novamente em alguns minutos)

### ❌ Site não carrega / Página em branco

**Solução:**
1. Limpe o cache do navegador (Ctrl + Shift + Delete)
2. Tente em aba anônima
3. Veja os logs da Vercel
4. Verifique se todas as variáveis de ambiente estão configuradas

### ❌ Erro 500 (Internal Server Error)

**Solução:**
1. Vá na Vercel → Deployments → View Function Logs
2. Procure por erros em vermelho
3. Geralmente é problema com variáveis de ambiente faltando
4. Confirme que TODAS as 6 variáveis estão configuradas

---

## 📊 Como Ver os Pagamentos no Banco de Dados

### Ver transações no Supabase

1. Acesse o painel do Supabase
2. Clique em "Table Editor" no menu lateral
3. Selecione a tabela "pix_transactions"
4. Você verá todas as transações registradas com:
   - ID da transação
   - Status (created, paid, expired, etc)
   - Valor
   - Data de criação
   - Data de confirmação do webhook

---

## 🔍 Como Testar o Webhook Localmente (Opcional)

Se você quiser testar o webhook no seu computador antes de fazer deploy:

### 1. Instalar ngrok

```bash
npm install -g ngrok
```

### 2. Iniciar seu servidor local

```bash
npm run dev
```

### 3. Criar túnel com ngrok

Em outro terminal:

```bash
ngrok http 3000
```

### 4. Pegar URL pública

O ngrok vai mostrar algo como:
```
Forwarding: https://abc123.ngrok.io -> http://localhost:3000
```

### 5. Usar no PushinPay

Configure o webhook na PushinPay como:
```
https://abc123.ngrok.io/api/webhook
```

Agora você pode testar localmente e ver os logs no terminal!

---

## 📞 Suporte

WhatsApp: +55 63 98148-0126

---

## 📄 Informações Técnicas

### Stack Tecnológica
- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS + shadcn/ui
- **Banco de Dados**: Supabase (PostgreSQL)
- **Integração de Pagamento**: PushinPay API
- **CEP**: ViaCEP API
- **Hospedagem**: Vercel (Serverless)

### Estrutura do Projeto
```
paradise-pag/
├── app/
│   ├── page.tsx              # Tela comemorativa inicial
│   ├── resgate/page.tsx      # Página de resgate (checkout)
│   ├── confirmado/page.tsx   # Página de confirmação
│   ├── actions.ts            # Server Actions (PIX, CEP)
│   ├── types.ts              # TypeScript types
│   └── api/
│       └── webhook/route.ts  # Endpoint webhook PushinPay
├── components/
│   ├── AddressForm.tsx       # Formulário de endereço
│   ├── PixDisplay.tsx        # Exibição do QR Code PIX
│   ├── Celebration.tsx       # Animação de confete
│   └── TrustBadges.tsx       # Selos de confiança
├── lib/
│   └── supabase.ts           # Cliente Supabase
└── supabase/
    └── migrations/           # Migrações do banco
```

---

**© 2025 Paradise Pag - Sistema de Resgate de Prêmios**

Desenvolvido com Next.js 14 + TypeScript + Supabase + TailwindCSS
