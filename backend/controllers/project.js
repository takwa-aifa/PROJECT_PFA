// squelette des fonctions de base pour la gestion des projets (CRUD)
const Project = require('../models/project');
const createBoard=require('./board').createBoard;

// créer un projet
const create = async (req, res) => {
    try {
        let data = req.body;

        let fileNames = [];

        if (req.files && req.files.length > 0) {
            fileNames = req.files.map(file => file.filename);
        }

        if (data.budget) {
            data.budget = data.budget.toString().replace(/[^0-9]/g, '');
            data.budget = Number(data.budget);
        }


        if (data.startDate) {
            const parts = data.startDate.split('/');
            if (parts.length === 3) {
                data.startDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
            } else {
                data.startDate = new Date(data.startDate);
            }
        }

        if (data.endDate) {
            const parts = data.endDate.split('/');
            if (parts.length === 3) {
                data.endDate = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
            } else {
                data.endDate = new Date(data.endDate);
            }
        }
        let teamArray=[];
        if (data.team && data.team !== "undefined") {
            try{
                let parsed = JSON.parse(data.team);
                if (typeof parsed === 'string') {
                    parsed = JSON.parse(parsed);
                }
                teamArray = Array.isArray(parsed) ? parsed : [];


            }catch(e){
                console.error("Team parse error:", e);
                teamArray = []

            }
        } 
        let project = new Project(data);

        project.files = fileNames;
        project.date = new Date();
        project.team = teamArray;

        let result = await project.save();

        if (typeof createBoard === 'function') {
            await createBoard(result._id);
        }

        res.status(201).send(result);

    } catch (error) {
        console.error("CREATE PROJECT ERROR:", error);

        res.status(500).send({
            message: "Erreur serveur",
            details: error.message
        });
    }
};
// récupérer tous les projets
const list = async(req, res) => {
    try{
        let projects=await Project.find()
        .populate({
            path:'client',
            model:'Client'
        })
        .populate({
            path:'team',
            model:'User'//chercher utilisateur qui a l'id parmi les membres de l'équipe du projet
        })
        .exec()
        res.send(projects);

    }
    catch(error){
        res.send(error);
    }
}
// récupérer les details d'un projet dans une page separée,le frontend envoie l'id du projet pour récupérer les détails du projet 
//kima list ema 3la projet wehed+id, mais hna n'affichiw les details du projet (description, adresse, date de début et de fin, budget, etc.) et les fichiers associés au projet
const preview = async(req, res) => {
    try{
        let id=req.params.id;
        let project=await Project.findById({_id:id})
        .populate({
            path:'client',
            model:'Client'
        })
        .populate({
            path:'team',
            model:'User'
        })
        .exec()
        res.send(project);
    }
    catch(error){
        res.send(error);
    }
}

// get byid project,board qui a l'id projet du projet 
const byId = async(req, res) => {
    try{
        let id=req.params.id;
        let project=await Project.findById({_id:id})
        res.send(project);

    }
    catch(error){
        res.send(error);
    }

}

//supprimer un projet
const deleteProject =async (req, res) => {
    try{
        let id=req.params.id;
        let deletedProject=await Project.findByIdAndDelete({_id:id});
        res.send(deletedProject);//+delete board associated
    }
    catch(error){
        res.send(error);
    }


}
//modifier un projet,chaque modification doit etre enregistrer dans le backend
const update = async (req, res, fileNames) => {
    try {
        let data = req.body;
        let id = req.params.id;

        if (fileNames && fileNames.length > 0) {
            data.files = fileNames;
        }

        // Sécurisation du parse ici aussi
        if (data.team && data.team !== "undefined") {
            data.team = JSON.parse(data.team);
        }

        let updatedProject = await Project.findByIdAndUpdate({ _id: id }, data, { new: true });
        res.send(updatedProject);
    }
    catch (error) {
        res.status(500).send(error);
    }
}
//exporter les fonctions pour les utiliser dans les routes
module.exports = {
    create,
    list,
    byId,
    preview,
    deleteProject,
    update
}