// squelette des fonctions de base pour la gestion des projets (CRUD)
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// creer un compte admin
const createAdminAccount = async () => {
  // on cherche si l'admin existe déjà dans la base de données
  try {
    let existAdmin = await User.find({ role: "admin" });
    if (existAdmin.length == 0) {
      let data = {
        fullname: "ADMIN ADMIN",
        email: process.env.EMAIL,
        password: process.env.PASSWORD,
        image: "admin.png",
        tel: process.env.TEL,
        role: "admin",
        date: new Date(),
      };
      let admin = new User(data);
      //on crypte le mot de passe de l'admin avant de l'enregistrer dans la base de données
      admin.password = bcrypt.hashSync(admin.password, 10);
      await admin.save();
      console.log(
        "Admin created, you can use the application with the following credentials:"
      );
      console.log("Email: " + process.env.EMAIL);
      console.log("Password: " + process.env.PASSWORD);
    } else {
      console.log("Admin already exists");
    }
  } catch (error) {
    console.log(error);
  }
};
// creer un compte utilisateur
const createUserAccount = async (req, res, fileName) => {
  try {
    let { fullname, email, password, tel, tags } = req.body;
    tags = JSON.parse(tags);
    let user = new User({ fullname, email, password, tel, tags });
    user.password = bcrypt.hashSync(password, 10);
    user.image = fileName;
    user.role = "user";
    user.date = new Date();

    let result = await user.save();
    res.send(result);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};
// fonction pour se connecter (Log In)en tant qu'utilisateur ou admin
const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(401).send("Email or password is incorrect");
    }
    // on compare le mot de passe saisi par l'utilisateur avec le mot de passe stocké dans la base de données (qui est crypté)
    const valid = bcrypt.compareSync(password, user.password);

    if (!valid) {
      return res.status(401).send("Email or password is incorrect");
    }
    // si les informations de connexion sont correctes, on génère un token pour l'utilisateur
    let payload = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      tel: user.tel,
      image: user.image,
      role: user.role,
      tags: user.tags,
      date: user.date,
    };
    let token = jwt.sign(payload, process.env.SECRET_KEY);
    res.status(200).send({ myToken: token });
  } catch (error) {
    res.status(500).send(error);
  }
};
// récupérer tous les utilisateurs
const list = async (req, res) => {
  try {
    let users = await User.find({ role: "user" });
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send(error);
  }
};
// récupérer un utilisateur par son id
const byId = async (req, res) => {
  try {
    let user = await User.findById({ _id: req.params.id }, { password: 0 });

    res.status(200).send(user);
  } catch (error) {
    res.status(500).send(error);
  }
};
//supprimer un utilisateur
const deleteUser = async (req, res) => {
  try {
    let deletedUser = await User.findByIdAndDelete({ _id: req.params.id });
    res.status(200).send(deletedUser);
  } catch (error) {
    res.status(500).send(error);
  }
};
//modifier un utilisateur + upload files
const updateUser = async (req, res, fileName) => {
  try {
    let id = req.params.id;
    let data = req.body;
    data.tags = JSON.parse(data.tags);

    if (fileName.length > 0) {
      data.image = fileName;
    }
    // si le mot de passe est modifié, on le crypte avant de le stocker dans la base de données
    if (data.password) {
      data.password = bcrypt.hashSync(data.password, 10);
    }

    let updatedUser = await User.findByIdAndUpdate({ _id: id }, data);
    res.status(200).send(updatedUser);
  } catch (error) {
    res.status(500).send(error);
  }
};
module.exports = {
  createAdminAccount,
  createUserAccount,
  signIn,
  list,
  byId,
  deleteUser,
  updateUser,
};
