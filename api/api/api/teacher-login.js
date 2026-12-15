const { sign } = require("./_common");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { code } = req.body || {};

    if (!process.env.TEACHER_ACCESS_CODE) {
      return res.status(500).json({
        error: "Teacher code is not configured"
      });
    }

    if (code !== process.env.TEACHER_ACCESS_CODE) {
      return res.status(401).json({
        error: "Mã giáo viên không chính xác"
      });
    }

    const token = sign({ role: "teacher" });

    return res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
