# Voice Bot Manager

A web-based MP3 manager and Messenger bot integration. Upload your voice files (MP3), list them, and send them via your bot using simple commands.

---

## **Features**

- Upload MP3 voice files via web interface.
- List all uploaded voices with names and numbers.
- Access MP3 files through API for your Messenger bot.
- Send voice files by typing the corresponding number.
- Auto-reply functionality (optional) for sending voice messages in chat.

---

## **Project Structure**

```

voice-bot/
│
├─ public/
│   └─ mp3/            # Store all MP3 files here
│
├─ pages/
│   ├─ api/
│   │   └─ voice.js    # API to list and upload voices
│   └─ index.js        # Web interface for MP3 management
│
├─ package.json
└─ README.md

````

---

## **Setup for Vercel**

1. Clone the repository:

```bash
git clone https://github.com/Gtajisan/voice-bot.git
cd voice-bot
````

2. Install dependencies:

```bash
npm install
```

3. Deploy to Vercel:

```bash
vercel
```

4. Access the web interface at `https://your-vercel-app.vercel.app`.

---

## **Using the API in Messenger Bot**

### **List Voices**

```javascript
const { listVoices } = require('./voice');

const voices = await listVoices();
console.log(voices); // [{ name: 'hello', url: '/mp3/hello.mp3' }, ...]
```

### **Send Voice by Number**

```javascript
const { sendVoiceByNumber } = require('./voice');

// Example: Send the first voice to a chat
await sendVoiceByNumber(1, messengerAPI, chatId);
```

* `messengerAPI` is your bot instance for sending messages.
* `chatId` is the ID of the chat to send the audio to.

---

## **Uploading New MP3 Files**

1. Open the web interface at `https://your-vercel-app.vercel.app`.
2. Select an MP3 file and click **Upload**.
3. The new voice will appear in the list automatically.

---

## **Notes**

* All MP3 files must be stored in the `public/mp3/` folder.
* API supports GET (list voices) and POST (upload new voice).
* For auto-reply integration, reply to a message with the number of the voice to send automatically.

---

## **License**

MIT License

---

## **Author**

Farhan
