const mongoose = require("mongoose");

const Project = mongoose.model("Project", {
  name: {
    type: String,
  },
  description: {
    type: String,
  },
  address: {
    type: String,
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
  //fichier du projet (ex: cahier de charge, maquette, etc.)
  files: {
    type: Array,
    default: [],
  },
  //date de création du projet,pour stats
  date: {
    type: Date,
  },
  budget: {
    type: Number,
  },
  //le client qui a demandé le projet ,infos concernant le client (nom, email, etc.) pour stats
  client: {
    type: mongoose.Types.ObjectId,
    ref: "Client",
  },
  status: {
    type: String,
  },
  //les membres de l'équipe qui travaillent sur le projet ,infos concernant les membres de l'équipe (nom, email, etc.) pour stats
  team:{
    type : [{
      type: mongoose.Types.ObjectId,
      ref: 'User'
    }]
  }
});

module.exports = Project;
