# 🧪 Como Testar se o Webhook Está Funcionando

## ✅ Status Atual

- **Site**: https://www.paradisepag.shop/ - Funcionando ✅
- **Webhook**: https://www.paradisepag.shop/api/webhook - Funcionando ✅
- **Banco de Dados**: Tabela criada com sucesso ✅

---

## 📝 Como Fazer um Teste Completo

### Passo 1: Fazer um Pedido de Teste

1. Acesse: https://www.paradisepag.shop/
2. Clique em "RESGATAR MEU PRÊMIO"
3. Preencha o formulário com seus dados
4. Escolha o frete (Normal ou Expresso)
5. Clique em "Gerar Pagamento PIX"
6. Um QR Code vai aparecer

**✅ Neste momento:**
- A transação foi criada no banco de dados
- Status: `pending` (aguardando pagamento)

### Passo 2: Ver a Transação no Supabase

1. Acesse: https://supabase.com
2. Entre no seu projeto "paradise-pag"
3. Clique em "Table Editor" no menu lateral
4. Selecione a tabela "pix_transactions"
5. Você verá a transação com:
   - ID da transação
   - Valor
   - Status: **pending**
   - QR Code
   - Nome do cliente
   - Endereço

### Passo 3: Quando Alguém Pagar

**O que acontece automaticamente:**

1. A pessoa escaneia o QR Code
2. Faz o pagamento no banco dela
3. A PushinPay confirma o pagamento
4. A PushinPay envia um webhook para: `https://www.paradisepag.shop/api/webhook`
5. Seu sistema atualiza a transação no banco:
   - Status muda de `pending` para `paid`
   - Campo `webhook_received_at` é preenchido

### Passo 4: Verificar se o Webhook Funcionou

**No Supabase:**
1. Vá em "Table Editor" → "pix_transactions"
2. Atualize a página (F5)
3. Procure pela transação
4. Verifique se:
   - Status mudou para `paid`
   - Campo `webhook_received_at` tem uma data

**Na Vercel (para ver os logs):**
1. Acesse: https://vercel.com
2. Entre no projeto "paradise-pag"
3. Clique em "Deployments"
4. Clique no deployment ativo
5. Clique em "Functions"
6. Clique em "View Function Logs"
7. Você verá mensagens como:
   ```
   --- Webhook Recebido da PushinPay ---
   ✅ Transação abc123 atualizada para status: paid
   ✅ Pagamento confirmado para transação: abc123
   ```

---

## 🧪 Teste Manual do Webhook (Sem Pagar)

Se você quiser testar o webhook sem fazer um pagamento real:

### 1. Primeiro, crie uma transação de teste no banco

Vá no Supabase → SQL Editor e execute:

```sql
INSERT INTO pix_transactions (
  id,
  value,
  status,
  qr_code,
  qr_code_base64,
  customer_name
) VALUES (
  'test_manual_123',
  945,
  'pending',
  '00020126...',
  'data:image/png;base64,...',
  'Cliente Teste'
);
```

### 2. Simule o webhook da PushinPay

Abra o terminal e execute:

```bash
curl -X POST https://www.paradisepag.shop/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"id":"test_manual_123","status":"paid","value":945}'
```

### 3. Verifique no Supabase

Vá em "Table Editor" → "pix_transactions" e veja se:
- A transação `test_manual_123` mudou para status `paid`
- O campo `webhook_received_at` foi preenchido

---

## ✅ Configuração na PushinPay

**URL do Webhook para configurar:**
```
https://www.paradisepag.shop/api/webhook
```

**Onde configurar:**
1. Acesse o painel da PushinPay
2. Vá em "Configurações" ou "Integrações"
3. Procure por "Webhook" ou "URL de Callback"
4. Cole a URL acima
5. Salve

**Importante:**
- A URL deve ser exatamente essa (com HTTPS)
- Não pode ter espaços ou barras extras no final
- A PushinPay vai enviar um POST com os dados do pagamento

---

## 📊 O Que o Webhook Recebe

A PushinPay envia dados parecidos com isso:

```json
{
  "id": "abc123_transaction_id",
  "status": "paid",
  "value": 945,
  "payer_name": "João da Silva",
  "created_at": "2025-10-14T12:00:00Z"
}
```

Seu webhook usa:
- `id` - Para encontrar a transação no banco
- `status` - Para atualizar o status (paid, expired, etc)

---

## ❌ Problemas Comuns

### Webhook não atualiza o banco

**Possíveis causas:**
1. A transação não existe no banco (ID diferente)
2. Credenciais do Supabase erradas

**Solução:**
- Veja os logs na Vercel
- Verifique se o ID da transação é o mesmo

### Como ver os logs

1. Vercel → Seu Projeto → Deployments
2. Clique no deployment ativo
3. Functions → View Function Logs
4. Procure por erros em vermelho

---

## 📞 Tudo Funcionando?

Se você seguiu todos os passos e:
- ✅ Consegue gerar o QR Code
- ✅ A transação aparece no Supabase
- ✅ O webhook responde com sucesso
- ✅ O status atualiza quando recebe o webhook

**Parabéns! Está tudo funcionando perfeitamente!** 🎉

Agora é só configurar a URL do webhook na PushinPay e seu sistema estará 100% operacional!
