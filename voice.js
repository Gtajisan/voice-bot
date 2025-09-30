const axios = require("axios");
const fs = require("fs");
const path = require("path");

const API_URL = "https://your-vercel-app.vercel.app/api/voice";

async function listVoices() {
  const res = await axios.get(API_URL);
  return res.data; // [{name, url}, ...]
}

async function sendVoiceByNumber(number, messengerAPI, chatId) {
  const voices = await listVoices();
  const voice = voices[number - 1];
  if (!voice) return;

  const mp3Path = path.join(__dirname, "downloaded.mp3");
  const response = await axios.get(`https://your-vercel-app.vercel.app${voice.url}`, {
    responseType: "stream"
  });

  const writer = fs.createWriteStream(mp3Path);
  response.data.pipe(writer);
  writer.on("finish", async () => {
    // Send via messenger API (pseudo code)
    await messengerAPI.sendAudio(chatId, mp3Path);
  });
}

module.exports = { listVoices, sendVoiceByNumber };
