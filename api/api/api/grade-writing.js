
const { verify } = require("./_common");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { token, prompt, text } = req.body || {};
    const session = verify(token);

    if (session.role !== "student") {
      return res.status(403).json({
        error: "Chỉ học sinh mới được gửi bài"
      });
    }

    if (!text || text.trim().length < 10) {
      return res.status(400).json({
        error: "Bài viết cần ít nhất 10 ký tự"
      });
    }

    const key = process.env.GEMINI_API_KEY;

    if (!key) {
      throw new Error("Gemini API chưa được cấu hình");
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    const instruction = `
You are an English teacher grading a Vietnamese secondary-school student's writing.

Return ONLY valid JSON with these keys:
score (0-10),
strengths (array),
errors (array of objects containing original, correction, explanation_en, explanation_vi),
improved_version (string),
encouragement_vi (string).

Use simple English and Vietnamese explanations.

Writing prompt: ${prompt || "Assess the writing."}
Student writing: ${text}
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: instruction }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Gemini error");
    }

    const raw = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "").join("");

    if (!raw) throw new Error("AI không trả về kết quả");

    const result = JSON.parse(raw);

    return res.status(200).json({ result });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
