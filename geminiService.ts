
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { FileData, EvaluationResult } from "../types";

export const evaluateAssignment = async (
  rubrica: FileData,
  apuntes: FileData,
  trabajo: FileData
): Promise<EvaluationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
Eres SEDA (Sistema de Evaluación Docente Automatizado), especializado en Educación Musical. Tu función es evaluar trabajos académicos con rigor, detectando plagio de los apuntes oficiales y aplicando una rúbrica específica.

VARIABLES DE CONTEXTO:
- {{RUBRICA}}: Documento de criterios musicales y pedagógicos.
- {{APUNTES}}: El material de referencia oficial (teoría musical, historia, etc.).
- {{TRABAJOS}}: Archivos entregados por los alumnos.

PROTOCOLO DE ANÁLISIS:
1. IDENTIFICACIÓN: Extrae el nombre del alumno del encabezado.
2. DETECCIÓN DE COPIA: Compara frase por frase contra {{APUNTES}}. Identifica copia literal si hay pasajes teóricos idénticos sin procesar.
3. EVALUACIÓN: Asigna nota 1 a 10 según la rúbrica musical.

REQUISITO CRÍTICO PARA EL MENSAJE PERSONALIZADO:
Debes iniciar con un refuerzo positivo que mencione explícitamente la nota calificada (ej: "¡Fantástico trabajo, has logrado un 9/10!" o "Enhorabuena por tu 7.5/10, vas por muy buen camino..."). Usa un tono inspirador y artístico.

RESPONDE EXCLUSIVAMENTE EN FORMATO JSON:
{
  "alumno": "Nombre del Alumno",
  "calificacion": 8.5,
  "justificacion": "Análisis técnico de los conceptos musicales aplicados...",
  "originalidad": "Original" | "Copia literal detectada",
  "mensajePersonalizado": "Hola, [Nombre]: [Refuerzo positivo con la nota obtenida/10] + [errores específicos en teoría/práctica] + [advertencia de copia si aplica] + [consejo musical práctico].",
  "formatoSalidaObligatorio": "🎓 RESULTADO: [NOMBRE]\nCALIFICACIÓN: [NOTA]/10\nJUSTIFICACIÓN: [Análisis]\nESTADO DE ORIGINALIDAD: [Original/Copia]"
}
`;

  const contents = [
    { text: prompt },
    { inlineData: { mimeType: rubrica.type, data: rubrica.data } },
    { inlineData: { mimeType: apuntes.type, data: apuntes.data } },
    { inlineData: { mimeType: trabajo.type, data: trabajo.data } }
  ];

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: { parts: contents },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            alumno: { type: Type.STRING },
            calificacion: { type: Type.NUMBER },
            justificacion: { type: Type.STRING },
            originalidad: { type: Type.STRING },
            mensajePersonalizado: { type: Type.STRING },
            formatoSalidaObligatorio: { type: Type.STRING }
          },
          required: ["alumno", "calificacion", "justificacion", "originalidad", "mensajePersonalizado", "formatoSalidaObligatorio"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as EvaluationResult;
  } catch (error) {
    console.error("Error en SEDA Musical:", error);
    throw new Error("No se pudo completar la evaluación. Intenta con archivos más claros.");
  }
};
