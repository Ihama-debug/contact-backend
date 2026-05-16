const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const BOT_TOKEN = "8717622800:AAHcoGx-hQ8YqQbkghUMqMQph9opJiKoLgI";
const CHAT_ID = "5070283271";

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

      await axios.post(
     `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
 {
    chat_id: CHAT_ID,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
  }
);

    res.json({ success: true });

  } catch (error) {
    console.log("Error:", error.response?.data || error.message);

    res.status(500).json({ success: false });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running");
});