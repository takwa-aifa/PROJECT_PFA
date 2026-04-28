const express = require("express");
const router = express.Router();

const { verifyToken } = require("../configuration/authentication/middleware");

const {
  create,
  list,
  byId,
  preview,
  deleteProject,
  update,
} = require("../controllers/project");

const multer = require("multer");

const myStorage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    const fl = Date.now() + "." + file.mimetype.split("/")[1];
    cb(null, fl);
  },
});

const upload = multer({ storage: myStorage });

router.post(
  "/create",
  verifyToken,
  upload.array("files"),
  create
);

router.put(
  "/update/:id",
  verifyToken,
  upload.array("files"),
  update
);

router.get("/list", list);
router.get("/byid/:id", byId);
router.get("/preview/:id", preview);
router.delete("/delete/:id", verifyToken, deleteProject);

module.exports = router;