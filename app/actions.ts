"use server";

import { z } from "zod";
import { PixResponse, AddressData, ShippingOption } from "./types";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

const generatePixSchema = z.object({
  value: z.coerce.number().int().min(50, "O valor mínimo é de R$ 0,50."),
});

export type GeneratePixState = {
  errors?: { value?: string[] };
  message?: string;
  data?: PixResponse;
};

export async function generatePix(
  prevState: GeneratePixState,
  formData: FormData,
  addressData?: AddressData,
  shippingOption?: ShippingOption
): Promise<GeneratePixState> {
  const validatedFields = generatePixSchema.safeParse({
    value: formData.get("value"),
  });

  if (!validatedFields.success) {
    return {
      message: "Dados do formulário inválidos.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { value } = validatedFields.data;

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/generate-pix`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        value,
        addressData,
        shippingOption,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro na Edge Function:", data);
      return { message: data.error || "Falha ao gerar o PIX." };
    }

    const pixResponse = data as PixResponse;
    return { data: pixResponse };
  } catch (error) {
    console.error("Erro ao gerar PIX:", error);
    return { message: "Ocorreu um erro inesperado ao gerar o PIX." };
  }
}

export async function fetchAddressByCep(cep: string) {
  try {
    const cleanCep = cep.replace(/\D/g, "");
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);

    if (!response.ok) {
      return { error: "Erro ao buscar CEP" };
    }

    const data = await response.json();

    if (data.erro) {
      return { error: "CEP não encontrado" };
    }

    return {
      address: data.logradouro,
      city: data.localidade,
      state: data.uf,
      neighborhood: data.bairro,
    };
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    return { error: "Erro ao buscar CEP" };
  }
}
