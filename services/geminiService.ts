
import { GoogleGenAI, Type } from "@google/genai";
import { BrapiResult, FiiAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFii = async (data: BrapiResult): Promise<FiiAnalysis> => {
  const prompt = `
    Analise o Fundo Imobiliário (FII) abaixo com base nos dados atuais de mercado:
    Ticker: ${data.symbol}
    Nome: ${data.longName}
    Preço Atual: R$ ${data.regularMarketPrice}
    Máxima do Dia: R$ ${data.regularMarketDayHigh}
    Mínima do Dia: R$ ${data.regularMarketDayLow}
    Variação: ${data.regularMarketChangePercent}%
    Volume: ${data.regularMarketVolume}

    Forneça um resumo curto sobre o que é este fundo (seu setor predominante se conhecido) e uma perspectiva sobre sua movimentação recente.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { 
            type: Type.STRING, 
            description: "Resumo do fundo e setor." 
          },
          sentiment: { 
            type: Type.STRING, 
            description: "Sentimento do mercado atual: positive, neutral, negative." 
          },
          valuationPerspective: { 
            type: Type.STRING, 
            description: "Perspectiva sobre o preço atual vs volatilidade do dia." 
          },
        },
        required: ["summary", "sentiment", "valuationPerspective"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};
