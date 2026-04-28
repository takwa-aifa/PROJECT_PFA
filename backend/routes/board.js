//squelete des routes avec express
const express = require("express");

const router = express.Router();
const { verifyToken } = require("../configuration/authentication/middleware");

//importer les fonctions du controller,creer les routes pour chaque fonction
const { byId, deleteBoard, update } = require("../controllers/board");
router.get("/byid/:id", byId);
router.delete("/delete/:id", deleteBoard);
router.put("/update/:id", update);

module.exports = router;
