const mongoose = require('mongoose');

const Board= mongoose.model('Board', {
    //chaque board est associé à un projet(id) ,il faut récupérer le board d'un projet donné pour afficher les tâches du projet
    projet: {
        type: mongoose.Types.ObjectId    
    },
    //backlog du projet (liste des tâches à faire)
    backlog: {
        type: Array,
        default: []
    },
    //tâches en cours
    inprogress: {
        type: Array,
        default: []
    
    },
    //tâches terminées
    completed : {
        type: Array,
        default: []
    
    }, 
    //tâches en attente
    inhold : {
        type: Array,
        default: []
    },
    endDate: {
        type: Date
    }, 
    //fichier du projet (ex: cahier de charge, maquette, etc.)  
    files: {
        type: Array,
        default: []
    },
    //date de création du projet,pour stats
    date: {
        type: Date
    },
    budget: {
        type: Number
    },
    //le client qui a demandé le projet ,infos concernant le client (nom, email, etc.) pour stats
    client:{
        type: mongoose.Types.ObjectId,
        ref: 'Client'

    },
    status : {
        type: String
    },
    //les membres de l'équipe qui travaillent sur le projet ,infos concernant les membres de l'équipe (nom, email, etc.) pour stats
    team : {
        type: [{
            type: mongoose.Types.ObjectId,
            ref: 'User'
        }]
    }

})

module.exports = Board;