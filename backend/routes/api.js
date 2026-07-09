const express = require("express");
const router = express.Router();

const converterController = require("../controller/converterController");


router.post("/convert", converterController.convertToMp3);
router.get("/download/:id", converterController.downloadFile);

module.exports = router;