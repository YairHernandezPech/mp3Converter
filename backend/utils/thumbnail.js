const axios = require("axios");

async function downloadThumbnail(url) {

    const response = await axios.get(url, {
        responseType: "arraybuffer"
    });

    return Buffer.from(response.data, "binary");
}

module.exports = {
    downloadThumbnail
};