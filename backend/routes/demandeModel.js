const mongoose = require('mongoose');

// 1. Définition du Schéma
const demandeSchema = mongoose.Schema(
    {
        // Référence vers le modèle User pour lier la demande à l'étudiant demandeur
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User', // Fait référence au modèle 'User'
        },
        matiere: {
            type: String,
            required: [true, 'Veuillez ajouter la matière où vous avez besoin d\'aide'],
        },
        description: {
            type: String,
            required: [true, 'Veuillez décrire le type d\'aide recherché'],
        },
    },
    {
        timestamps: true,
    }
);

// 2. Exportation du Modèle
module.exports = mongoose.model('Demande', demandeSchema);