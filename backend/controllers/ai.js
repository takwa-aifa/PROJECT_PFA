const User = require("../models/user"); // Assurez-vous du nom du modèle
const ollamaService = require("../services/ollama.service");

exports.getEmployeeSuggestion = async (req, res) => {
  try {
    const { task } = req.body;

    // 1. Récupérer tous les employés de la base de données
    const employees = await User.find(); 

    if (!employees || employees.length === 0) {
      return res.status(404).json({ message: "Aucun employé trouvé" });
    }

    // 2. Envoyer la tâche et la liste d'employés à Llama3
    const suggestion = await ollamaService.suggestEmployee(task, employees);

    // 3. Renvoyer le nom (ou l'objet) suggéré
    res.status(200).json({ suggestion });
  } catch (error) {
    console.error("Erreur AI:", error);
    res.status(500).json({ error: "Erreur lors de la génération de la suggestion" });
  }
};