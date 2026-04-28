// squelette des fonctions de base pour la gestion des projets (CRUD)
const Client = require("../models/client");

const create = (req, res, fileName) => {
  let data = req.body;
  let client = new Client(data);
  client.image = fileName;
  client.date = new Date();
  client
    .save()
    .then((result) => {
      res.send(result);
    })
    .catch((error) => {
      res.send(error);
    });
};

const list = (req, res) => {
  Client.find()
    .then((result) => {
      res.send(result);
    })
    .catch((error) => {
      res.send(error);
    });
};

const byId = (req, res) => {
  Client.findById({ _id: req.params.id })
    .then((result) => {
      res.send(result);
    })
    .catch((error) => {
      res.send(error);
    });
};
//supprimer un client
const deleteClient = (req, res) => {
  Client.findByIdAndDelete({ _id: req.params.id })
    .then((result) => {
      res.send(result);
    })
    .catch((error) => {
      res.send(error);
    });
};
//modifier un client,test sur le fileName pour savoir si l'utilisateur a envoyé une nouvelle image ou pas ,si oui on met à jour le champ image avec le nouveau nom de l'image sinon on garde l'ancien nom de l'image
const update = (req, res, fileName) => {
  let data = req.body;
  let id = req.params.id;
  if (fileName && fileName.length > 0) {
    data.image = fileName;
  }
  Client.findByIdAndUpdate({ _id: id }, data, { new: true })
    .then((result) => {
      res.send(result);
    })
    .catch((error) => {
      res.status(500).send(error);
    });
};
//exporter les fonctions pour les utiliser dans les routes
module.exports = {
  create,
  list,
  byId,
  deleteClient,
  update,
};
