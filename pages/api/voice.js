import fs from "fs";
import path from "path";
import formidable from "formidable";

const mp3Folder = path.join(process.cwd(), "public", "mp3");

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method === "GET") {
    // List all mp3 files
    const files = fs.readdirSync(mp3Folder).filter(f => f.endsWith(".mp3"));
    const data = files.map(f => ({
      name: f.replace(".mp3", ""),
      url: `/mp3/${f}`
    }));
    return res.status(200).json(data);
  }

  if (req.method === "POST") {
    const form = new formidable.IncomingForm();
    form.uploadDir = mp3Folder;
    form.keepExtensions = true;

    form.parse(req, (err, fields, files) => {
      if (err) return res.status(500).json({ error: err.message });
      const file = files.file;
      const oldPath = file.filepath;
      const newPath = path.join(mp3Folder, file.originalFilename);
      fs.renameSync(oldPath, newPath);
      return res.status(200).json({ message: "Uploaded!" });
    });
  }
}
