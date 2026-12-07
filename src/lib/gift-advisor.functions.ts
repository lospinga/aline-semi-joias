import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  occasion: z.string().trim().min(1).max(80),
  budget: z.number().positive().max(100000),
  preferences: z.string().trim().max(600),
});

export type GiftAdvice = {
  intro: string;
  picks: { id: string; reason: string }[];
  error?: string;
};

export const recommendGifts = createServerFn({ method: "POST" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }): Promise<GiftAdvice> => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const { fetchProducts } = await import("@/components/shop/store");
    const products = await fetchProducts();
    const catalog = products.map((p) => ({
      id: p.id,
      nome: p.label,
      categoria: p.category,
      preco_exemplo: p.samplePrice,
    }));
    const ids = catalog.map((p) => p.id);
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "Você é a consultora de presentes da Aline Reimer Semijoias. Recomende de 1 a 3 peças SOMENTE do catálogo fornecido, respeitando o orçamento (preço de exemplo). Escreva em português do Brasil, tom acolhedor e elegante, frases curtas. Nunca invente materiais, banho, garantia, estoque, promoções ou detalhes que não estejam no catálogo; justifique pela ocasião, estilo e preferências informadas. Se nada couber no orçamento, retorne picks vazio e explique com gentileza na intro.",
        input: [
          {
            role: "user",
            content: `Catálogo: ${JSON.stringify(catalog)}\nOcasião: ${data.occasion}\nOrçamento: R$ ${data.budget}\nPreferências de quem recebe: ${data.preferences || "não informadas"}`,
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "gift_advice",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["intro", "picks"],
              properties: {
                intro: { type: "string" },
                picks: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "reason"],
                    properties: { id: { type: "string", enum: ids }, reason: { type: "string" } },
                  },
                },
              },
            },
          },
        },
      });
      let text = "";
      for await (const ev of stream) {
        if (ev.type === "response.output_text.delta") text += ev.delta;
      }
      const parsed = JSON.parse(text) as GiftAdvice;
      return {
        intro: String(parsed.intro ?? ""),
        picks: (parsed.picks ?? []).filter((p) => ids.includes(p.id)).slice(0, 3),
      };
    } catch (e) {
      console.error("gift advisor failed", e instanceof GatewayError ? e.code : e);
      return { intro: "", picks: [], error: "Não foi possível gerar sugestões agora. Tente novamente em instantes." };
    }
  });
