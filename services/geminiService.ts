
import { GoogleGenAI } from "@google/genai";
import { PayrollState, PayrollCalculation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePayroll = async (state: PayrollState, calculation: PayrollCalculation) => {
  const prompt = `
    En tant qu'expert RH français, analyse ce bulletin de paie et donne des conseils brefs et pertinents à l'employé.
    
    Données du bulletin:
    - Salaire Brut: ${calculation.brut}€
    - Salaire Net à payer: ${calculation.netToPay}€
    - Cotisations Sociales: ${calculation.socialChargesEmployee}€
    - Prélèvement à la source: ${calculation.withholdingTaxAmount}€
    - Poste: ${state.employee.position}
    
    Format de réponse souhaité (en français):
    1. Résumé de la situation.
    2. Explication d'une ligne clé des cotisations.
    3. Un conseil d'optimisation ou de vigilance fiscale.
    4. Réponse concise en Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini analysis failed", error);
    return "L'analyse IA est momentanément indisponible.";
  }
};
