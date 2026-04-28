//squelete des routes avec express
const express = require("express");

const router = express.Router();
const { verifyToken } = require("../configuration/authentication/middleware");
//importer les fonctions du controller,creer les routes pour chaque fonction
const {
  create,
  list,
  byId,
  deleteClient,
  update,
} = require("../controllers/client");
const multer = require("multer");

//configurer multer pour le stockage des images,cette partie de code ne fonctionne que si l'image est deja envoyé par le client
let fileName = "";
const myStorage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, redirect) => {
    fileName = Date.now() + "." + file.mimetype.split("/")[1];
    redirect(null, fileName);
  },
});

const upload = multer({ storage: myStorage });

console.log("VerifyToken:", verifyToken);
console.log("Create:", create);
router.post("/create", verifyToken, upload.single("image"), (req, res) => {
  create(req, res, fileName);
  fileName = "";
});

router.get("/list", list);
router.get("/byid/:id", byId);
router.delete("/delete/:id", deleteClient);

router.put("/update/:id", upload.single("image"), (req, res) => {
  let currentFileName = req.file ? req.file.filename : "";
  update(req, res, currentFileName);
});

module.exports = router;
