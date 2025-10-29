const Offre = require('../models/offreModel');

// @desc    GET /api/offres
// @access  Public (Lecture de la liste ouverte à tous pour la simplicité)
const getOffres = async (req, res) => {
    // Récupère toutes les offres. On utilise .populate('user') pour inclure les infos du tuteur.
    const offres = await Offre.find().populate('user', 'nom prénom niveau');
    res.status(200).json(offres);
};

// @desc    POST /api/offres
// @access  Public (Pour cette version simplifiée, on ne vérifie pas la connexion)
const createOffre = async (req, res) => {
    const { matiere, description, disponibilite } = req.body;

    if (!matiere || !description || !disponibilite) {
        return res.status(400).json({ message: 'Veuillez remplir tous les champs (Matière, Description, Disponibilité).' });
    }
    
    // ATTENTION : Dans une vraie application, l'ID utilisateur (req.body.user ici)
    // devrait venir du token d'authentification (req.user.id), mais pour la 
    [span_0](start_span)// simplicité (pas de JWT requis[span_0](end_span)), nous allons simuler un user ID fixe 
    // ou demander à l'utilisateur de fournir le sien dans le corps de la requête.
    //
    // Pour les tests, mettez un ID existant dans la base de données.
    // Par exemple, on peut temporairement utiliser l'ID du premier utilisateur créé :
    const TUTEUR_ID_SIMULE = req.body.userId || '653e0d86f7b1c3d4e5a9b8c7'; // Remplacez par un vrai ID User pour tester

    try {
        const offre = await Offre.create({
            user: TUTEUR_ID_SIMULE, // Lier l'offre à l'utilisateur
            matiere,
            description,
            disponibilite,
        });

        res.status(201).json(offre);
    } catch (error) {
        // Gérer le cas où l'ID du tuteur n'existe pas
        res.status(400).json({ message: 'Erreur lors de la création de l\'offre. Vérifiez l\'ID utilisateur.' });
    }
};

// @desc    GET /api/offres/:id
// @access  Public
const getOffreDetails = async (req, res) => {
    const offre = await Offre.findById(req.params.id).populate('user', 'nom prénom email niveau');

    if (!offre) {
        return res.status(404).json({ message: 'Offre non trouvée' });
    }

    res.status(200).json(offre);
};

module.exports = {
    getOffres,
    createOffre,
    getOffreDetails,
};