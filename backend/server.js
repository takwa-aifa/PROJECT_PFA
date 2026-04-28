// 1. LES IMPORTS TOUJOURS EN PREMIER
const express = require("express");
const cors = require("cors");
const aiRoutes = require("./routes/ai.routes");

require("./configuration/connect");
require("dotenv").config();

const boardRoute = require("./routes/board");
const clientRoute = require("./routes/client");
const userRoute = require("./routes/user");
const projectRoute = require("./routes/project");
const { createAdminAccount } = require("./controllers/user");

const app = express();

// 2. CONFIGURATION DES MIDDLEWARES (Le bon ordre pour CORS)
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Pragma",
      "Expires",
    ],
  })
);

app.use(express.json());
app.use("/api/ai", aiRoutes);
app.use(express.urlencoded({ extended: true }));

// 3. LES ROUTES
app.use("/board", boardRoute);
app.use("/clients", clientRoute);
app.use("/user", userRoute);
app.get('/test-route', (req, res) => res.send('Le serveur répond bien !'));
app.use("/projects", projectRoute);
app.use("/files", express.static("./uploads"));

// 4. LANCEMENT DU SERVEUR
app.listen(3000, () => {
  console.log("The Server is running on port 3000");
  createAdminAccount();
});
