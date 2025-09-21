export function get_model_data(textPrompt: string, textInstruction: string) {
  const model = "gemini-2.5-flash-lite";
  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          {
            text: textPrompt,
          },
        ],
      },
    ],
    systemInstruction: {
      role: "user",
      parts: [
        {
          text: textInstruction,
        },
      ],
    },
    generationConfig: {
      temperature: 1,
      topK: 64,
      topP: 0.95,
      maxOutputTokens: 8192,
      responseMimeType: "text/plain",
    },
  };

  // Check for API Key
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("No Key");

  // Construction URL
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  return { payload, apiKey, url };
}
