/*
  # Criar tabela de transações PIX com RLS adequado

  1. Nova Tabela
    - `pix_transactions`
      - `id` (text, primary key) - ID único da transação vindo da PushinPay
      - `value` (integer) - Valor em centavos (ex: 5000 = R$ 50,00)
      - `status` (text) - Status da transação: pending, paid, expired, cancelled
      - `qr_code` (text) - Código PIX Copia e Cola
      - `qr_code_base64` (text) - QR Code em formato Base64 para exibição
      - `customer_name` (text) - Nome completo do cliente
      - `customer_email` (text, nullable) - Email do cliente
      - `customer_phone` (text, nullable) - Telefone do cliente
      - `shipping_address` (jsonb, nullable) - Endereço completo de entrega em formato JSON
      - `shipping_option` (text, nullable) - Tipo de frete escolhido (pac, sedex, etc)
      - `webhook_received_at` (timestamptz, nullable) - Timestamp de quando o webhook foi recebido
      - `created_at` (timestamptz) - Data de criação do registro
      - `updated_at` (timestamptz) - Data da última atualização

  2. Segurança (RLS - Row Level Security)
    - Habilita RLS na tabela
    - Política para leitura pública (qualquer um pode consultar status de pagamento)
    - Política para inserção via service_role (apenas backend pode criar transações)
    - Política para atualização via service_role (apenas backend pode atualizar via webhook)

  3. Índices para Performance
    - Índice no campo `status` para buscas rápidas por status
    - Índice no campo `created_at` para ordenação por data

  4. Notas Importantes
    - Use a chave SUPABASE_SERVICE_ROLE_KEY no backend para inserir/atualizar
    - O webhook da PushinPay atualiza automaticamente o status
    - Dados de endereço são JSONB para flexibilidade
    - Todas as inserções/atualizações devem usar UPSERT para evitar duplicações
*/

-- Criar a tabela principal
CREATE TABLE IF NOT EXISTS pix_transactions (
  id text PRIMARY KEY,
  value integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  qr_code text NOT NULL,
  qr_code_base64 text NOT NULL,
  customer_name text NOT NULL DEFAULT '',
  customer_email text,
  customer_phone text,
  shipping_address jsonb,
  shipping_option text,
  webhook_received_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Habilitar Row Level Security
ALTER TABLE pix_transactions ENABLE ROW LEVEL SECURITY;

-- Remover políticas antigas se existirem
DROP POLICY IF EXISTS "Permitir leitura pública de transações" ON pix_transactions;
DROP POLICY IF EXISTS "Apenas sistema pode inserir transações" ON pix_transactions;
DROP POLICY IF EXISTS "Apenas sistema pode atualizar transações" ON pix_transactions;
DROP POLICY IF EXISTS "Users can read own profile" ON pix_transactions;

-- Política 1: Qualquer pessoa pode LER transações (para verificar pagamento)
CREATE POLICY "Leitura pública de transações"
  ON pix_transactions
  FOR SELECT
  TO public
  USING (true);

-- Política 2: Apenas service_role pode INSERIR
CREATE POLICY "Backend pode inserir transações"
  ON pix_transactions
  FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Política 3: Apenas service_role pode ATUALIZAR
CREATE POLICY "Backend pode atualizar transações"
  ON pix_transactions
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Criar índices para performance
CREATE INDEX IF NOT EXISTS idx_pix_transactions_status 
  ON pix_transactions(status);

CREATE INDEX IF NOT EXISTS idx_pix_transactions_created_at 
  ON pix_transactions(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_pix_transactions_updated_at 
  ON pix_transactions(updated_at DESC);
