require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const routes = require("./routes/api");

const app = express();
app.use(cors());

app.use(express.json());

const PORT = process.env.PORT;
const frontendDistPath = path.join(__dirname, "../frontend/dist");

//Rutas de la API
app.use("/api", routes);

if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));

  app.use((req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    if (req.method !== "GET" && req.method !== "HEAD") return next();

    return res.sendFile(path.join(frontendDistPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});