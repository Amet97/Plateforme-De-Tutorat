// Continuité de backend/controllers/userController.js

const User = require('../models/userModel');
const bcrypt = require('bcryptjs'); // Assurez-vous que bcryptjs est installé : npm install bcryptjs

// ... (registerUser fonction déjà définie)

const loginUser = async (req, res) => {
    const { email, motDePasse } = req.body;

    // 1. Trouver l'utilisateur par email
    const user = await User.findOne({ email });

    // 2. Vérifier si l'utilisateur existe ET si le mot de passe est correct
    // (bcrypt.compare compare le mot de passe en clair avec le mot de passe haché)
    if (user && (await bcrypt.compare(motDePasse, user.motDePasse))) {
        // 3. Connexion réussie : Renvoyer les infos de base (sans le mot de passe)
        res.json({
            _id: user.id,
            nom: user.nom,
            prénom: user.prénom,
            email: user.email,
            niveau: user.niveau,
        });
    } else {
        // 4. Échec de la connexion
        res.status(400).json({ message: 'Identifiants invalides (email ou mot de passe)' });
    }
};

module.exports = {
    // Exportez les deux fonctions
    registerUser,
    loginUser,
};