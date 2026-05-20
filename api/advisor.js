export default async function handler(req, res) {

  const { financialData } = req.body;

  const prompt = `
Actúa como un asesor financiero personal.

Datos del usuario:
${financialData}

Ayúdalo a organizar:
- ingresos
- gastos
- deudas
- ahorros
`;

  const openaiResponse = await fetch(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      })
    }
  );

  const data = await openaiResponse.json();

  res.status(200).json({
    result:
      data.choices?.[0]?.message?.content ||
      "No hubo respuesta"
  });
}