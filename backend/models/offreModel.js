const mongoose = require('mongoose');

// 1. Définition du Schéma
const offreSchema = mongoose.Schema(
    {
        // Référence vers le modèle User pour lier l'offre au tuteur
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User', // Fait référence au modèle 'User'
        },
        matiere: {
            type: String,
            required: [true, 'Veuillez ajouter la matière concernée'],
        },
        description: {
            type: String,
            required: [true, 'Veuillez détailler l\'offre de tutorat'],
        },
        disponibilite: {
            type: String,
            // Pour la simplicité, on utilise un champ texte, mais une date serait possible
            required: [true, 'Veuillez indiquer vos disponibilités'],
        },
    },
    {
        timestamps: true,
    }
);

// 2. Exportation du Modèle
module.exports = mongoose.model('Offre', offreSchema);