const express = require('express');
const Offre = require('../models/offre');
const User = require('../models/User');
const router = express.Router();

// GET /api/offres - Liste toutes les offres de tutorat
router.get('/', async (req, res) => {
  try {
    const offres = await Offre.find()
      .populate('idUser', 'nom prenom email niveau')
      .sort({ createdAt: -1 });
    
    res.json(offres);
  } catch (error) {
    console.error('Erreur lors de la récupération des offres:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des offres' });
  }
});

// POST /api/offres - Créer une nouvelle offre de tutorat
router.post('/', async (req, res) => {
  try {
    const { idUser, matiere, description, disponibilite } = req.body;

    // Validation des champs obligatoires
    if (!idUser || !matiere || !description || !disponibilite) {
      return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }

    // Vérification que l'utilisateur existe
    const user = await User.findById(idUser);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    // Création de la nouvelle offre
    const offre = new Offre({
      idUser,
      matiere,
      description,
      disponibilite
    });

    await offre.save();
    
    // Populer les données utilisateur pour la réponse
    await offre.populate('idUser', 'nom prenom email niveau');
    
    res.status(201).json({ 
      message: 'Offre créée avec succès', 
      offre 
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'offre:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la création de l\'offre' });
  }
});

// GET /api/offres/:id - Récupérer les détails d'une offre spécifique
router.get('/:id', async (req, res) => {
  try {
    const offre = await Offre.findById(req.params.id)
      .populate('idUser', 'nom prenom email niveau');
    
    if (!offre) {
      return res.status(404).json({ error: 'Offre non trouvée' });
    }
    
    res.json(offre);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'offre:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération de l\'offre' });
  }
});

// DELETE /api/offres/:id - Supprimer une offre (optionnel)
router.delete('/:id', async (req, res) => {
  try {
    const offre = await Offre.findByIdAndDelete(req.params.id);
    if (!offre) {
      return res.status(404).json({ error: 'Offre non trouvée' });
    }
    res.json({ message: 'Offre supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'offre:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la suppression de l\'offre' });
  }
});

module.exports = router;