import { GoogleGenAI, Modality, Type } from "@google/genai";
import { playAudio } from "../utils/audioUtils";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Constants for models
const TEXT_MODEL = 'gemini-3-flash-preview';
const VISION_MODEL = 'gemini-2.5-flash-image';
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';

/**
 * Interprets an image to generate a spoken phrase in Turkish.
 */
export const interpretImage = async (base64Image: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: VISION_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: "Sen konuşma yetisini kaybetmiş ama zihni tamamen açık, genç ve zeki bir erkeksin (25-30 yaşlarında). Bu görüntüye bak. O an söylemek isteyebileceğin en mantıklı, doğal ve modern bir Türkçe cümle kur. Asla çocuk gibi konuşma. Kısa ve net ol. Birinci şahıs ağzından (Ben...) yaz."
          },
        ],
      },
    });

    return response.text || "Bunu anlayamadım.";
  } catch (error) {
    console.error("Error interpreting image:", error);
    return "Göremiyorum.";
  }
};

/**
 * Predicts possible complete sentences based on input.
 */
export const predictSentences = async (input: string): Promise<string[]> => {
  if (!input || input.length < 2) return [];
  
  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: `Kullanıcı konuşamayan ama zihni açık, genç bir yetişkin erkek. Şunu yazdı: "${input}". Söylemek isteyebileceği 3 olası, mantıklı ve gündelik dile uygun Türkçe cümleyi tahmin et. Sadece string içeren bir JSON dizisi döndür.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });
    
    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return [];
  } catch (error) {
    console.error("Error predicting sentences:", error);
    return [];
  }
};

/**
 * Converts text to speech and plays it.
 */
export const speakText = async (text: string): Promise<void> => {
  if (!text) return;
  try {
    const response = await ai.models.generateContent({
      model: TTS_MODEL,
      contents: {
        parts: [{ text: text }]
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Puck' } // Young male voice
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      await playAudio(base64Audio);
    }
  } catch (error) {
    console.error("Error speaking text:", error);
  }
};