import { useState, useEffect } from "react";

export default function Home() {
  const [voices, setVoices] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    fetch("/api/voice")
      .then(res => res.json())
      .then(data => setVoices(data));
  }, []);

  const handleUpload = async () => {
    if (!selectedFile) return alert("Select a file first");
    const formData = new FormData();
    formData.append("file", selectedFile);
    await fetch("/api/voice", { method: "POST", body: formData });
    setSelectedFile(null);
    const updated = await fetch("/api/voice").then(res => res.json());
    setVoices(updated);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Voice Bot MP3 Manager</h1>
      <input type="file" accept=".mp3" onChange={(e) => setSelectedFile(e.target.files[0])}/>
      <button onClick={handleUpload}>Upload</button>

      <h2>Available Voices:</h2>
      <ul>
        {voices.map((v, i) => (
          <li key={i}>
            {i + 1}. {v.name} - <audio controls src={v.url}></audio>
          </li>
        ))}
      </ul>
    </div>
  );
}
