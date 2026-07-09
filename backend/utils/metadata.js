const NodeID3 = require("node-id3");

async function writeMetadata(filePath, info, coverBuffer = null) {

    const tags = {
        title: info.title,
        artist: info.uploader,
        album: "NovaAudio",
        comment: {
            language: "spa",
            text: "Convertido con NovaAudio"
        },

        userDefinedText: [
            {
                description: "NovaAudio",
                value: "true"
            },
            {
                description: "Version",
                value: "1.0"
            },
            {
                description: "GeneratedBy",
                value: "NovaAudio Converter"
            }
        ]
    };
    if (coverBuffer) {
        tags.image = {
            mime: "image/jpeg",
            type: {
                id: 3,
                name: "front cover"
            },
            imageBuffer: coverBuffer,
            description: "Cover"
        };
    }

    NodeID3.write(tags, filePath);

    return filePath;
}

module.exports = {
    writeMetadata
};