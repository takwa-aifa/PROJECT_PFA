// squelette des fonctions de base pour la gestion des projets (CRUD)
const Board = require('../models/board');

// creer un board pour un projet donné,on recupere data du request
const createBoard = (id) => {
    let board=new Board();
    board.projet=id;
    board.date=new Date();
    board.save()
    .then(
        (result)=>{
            console.log('board created');
            
        }
    )
    .catch(
        (error)=>{
            console.log(error);
            
        }
    )



}
// récupérer un board par son id du projet
const byId = (req, res) => {
    let id =req.params.id;
    Board.findOne({projet:id})
    .then(
        (result)=>{
            res.send(result);
        }
    )
    .catch(
        (error)=>{
            res.send(error);
        }
    )

}
//supprimer un board
const deleteBoard = (req, res) => {
    Board.findByIdAndDelete({_id:req.params.id})
    .then(
        (result)=>{
            res.send(result);
        }
    )
    .catch(
        (error)=>{
            res.send(error);
        }
    )



}
//modifier un board,chaque modification doit etre enregistrer dans le backend
const update = (req, res) => {
    let data=req.body;
    let id=req.params.id;
    Board.findByIdAndUpdate({_id:req.params.id},data)
    .then(
        (result)=>{
            res.send(result);
        }
    )
    .catch(
        (error)=>{
            res.send(error);
        }
    )

}
//chaque board est associé à un projet ,il faut récupérer le board d'un projet donné pour afficher les tâches du projet
//exporter les fonctions pour les utiliser dans les routes
module.exports = {
    createBoard,
    byId,
    deleteBoard,
    update
}