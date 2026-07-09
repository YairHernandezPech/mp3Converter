const ytdlp = require("yt-dlp-exec");
const path = require("path");
const { v4: uuid } = require("uuid");
const metadata = require("../utils/metadata");
const thumbnail = require("../utils/thumbnail");

async function convertToMp3(url) {
    const id = uuid();
    const output = path.join(__dirname, "../temp", `${id}.mp3`);

    // 1. Obtener info
    const info = await ytdlp(url, { dumpSingleJson: true, noWarnings: true });

    // 2. Descargar audio directamente al path con el ID
    await ytdlp(url, {
        extractAudio: true,
        audioFormat: "mp3",
        audioQuality: 0,
        output: output,
        noWarnings: true
    });

    // 3. Procesar metadatos y portada
    const coverBuffer = await thumbnail.downloadThumbnail(info.thumbnail);
    await metadata.writeMetadata(output, info, coverBuffer);

    return { id, title: info.title };
}

module.exports = { convertToMp3 };