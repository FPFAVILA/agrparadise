import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface GeneratePixRequest {
  value: number;
  addressData?: {
    name: string;
    phone?: string;
    cep: string;
    address: string;
    number: string;
    complement?: string;
    city: string;
    state: string;
  };
  shippingOption?: {
    id: string;
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const API_BASE_URL = "https://api.pushinpay.com.br";
    const API_TOKEN = Deno.env.get("PUSHINPAY_TOKEN") || "";
    const SITE_URL = Deno.env.get("SITE_URL") || "https://paradisepag.shop";
    
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    if (!API_TOKEN) {
      throw new Error("PUSHINPAY_TOKEN não configurado");
    }

    const requestData: GeneratePixRequest = await req.json();
    const { value, addressData, shippingOption } = requestData;

    if (!value || value < 50) {
      return new Response(
        JSON.stringify({ error: "O valor mínimo é de R$ 0,50" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const body = {
      value,
      webhook_url: `${SITE_URL}/api/webhook`,
      split_rules: [],
    };

    const response = await fetch(`${API_BASE_URL}/api/pix/cashIn`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro na API PushinPay:", data);
      return new Response(
        JSON.stringify({ error: data.message || "Falha ao gerar o PIX" }),
        {
          status: response.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { error: dbError } = await supabase
      .from("pix_transactions")
      .upsert(
        {
          id: data.id,
          value: value,
          status: "pending",
          qr_code: data.qr_code,
          qr_code_base64: data.qr_code_base64,
          customer_name: addressData?.name || "",
          customer_phone: addressData?.phone,
          shipping_address: addressData
            ? {
                cep: addressData.cep,
                address: addressData.address,
                number: addressData.number,
                complement: addressData.complement,
                city: addressData.city,
                state: addressData.state,
              }
            : null,
          shipping_option: shippingOption?.id,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "id",
        }
      );

    if (dbError) {
      console.error("Erro ao salvar transação no Supabase:", dbError);
    }

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Erro ao gerar PIX:", error);
    return new Response(
      JSON.stringify({ error: "Ocorreu um erro inesperado ao gerar o PIX" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
