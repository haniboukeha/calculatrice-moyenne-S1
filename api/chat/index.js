// api/chat/index.js
export default function handler(req, res) {
  if (req.method === 'POST') {
    const { message } = req.body;
    res.status(200).json({ reply: `Tu as dit : ${message}` });
  } else {
    res.status(405).json({ error: 'Méthode non autorisée' });
  }
}
