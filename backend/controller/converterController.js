const converterService = require("../services/converterService");
const path = require("path");
const fs = require("fs");

async function convertToMp3(req, res) {
    try {
        const { url } = req.body;
        if (!url) return res.status(400).json({ error: "La URL es obligatoria." });

        const result = await converterService.convertToMp3(url);
        res.json({ success: true, id: result.id, title: result.title });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

function downloadFile(req, res) {
    const { id } = req.params;
     const title = req.query.title || "audio";
    const filePath = path.join(__dirname, "../temp", `${id}.mp3`);

    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: "Archivo no encontrado o expirado." });
    }
    const fileName = title.replace(/[<>:"/\\|?*]+/g, "").trim() + ".mp3";

    res.download(filePath, fileName, (err) => {
        if (!err) {
            // Limpieza automática tras la descarga exitosa
            fs.unlink(filePath, (err) => {
                if (err) console.error("Error al borrar el archivo:", err);
            });
        }
    });
}

module.exports = { 
    convertToMp3, 
    downloadFile 
};