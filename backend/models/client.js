const mongoose = require('mongoose');

const Client= mongoose.model('Client', {
    fullname: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    address: {
        type: String
    },
    tel: {
        type: String
    },    
    image: {
        type: String
    },
    //date de création du client dans la base de données ,va etre enregistrée dans le backend
    date: {
        type: String
    }
})

module.exports = Client;