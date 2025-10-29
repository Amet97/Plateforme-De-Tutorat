const express = require('express');
const Demande = require('../models/Demande');
const User = require('../models/User');
const router = express.Router();

// GET /api/demandes - Liste toutes les demandes d'aide
router.get('/', async (req, res) => {
  try {
    const demandes = await Demande.find()
      .populate('idUser', 'nom prenom email niveau')
      .sort({ createdAt: -1 });
    
    res.json(demandes);
  } catch (error) {
    console.error('Erreur lors de la récupération des demandes:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des demandes' });
  }
});

// POST /api/demandes - Créer une nouvelle demande d'aide
router.post('/', async (req, res) => {
  try {
    const { idUser, matiere, description } = req.body;

    // Validation des champs obligatoires
    if (!idUser || !matiere || !description) {
      return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }

    // Vérification que l'utilisateur existe
    const user = await User.findById(idUser);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    // Création de la nouvelle demande
    const demande = new Demande({
      idUser,
      matiere,
      description
    });

    await demande.save();
    
    // Populer les données utilisateur pour la réponse
    await demande.populate('idUser', 'nom prenom email niveau');
    
    res.status(201).json({ 
      message: 'Demande créée avec succès', 
      demande 
    });
  } catch (error) {
    console.error('Erreur lors de la création de la demande:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la création de la demande' });
  }
});

// GET /api/demandes/:id - Récupérer les détails d'une demande spécifique
router.get('/:id', async (req, res) => {
  try {
    const demande = await Demande.findById(req.params.id)
      .populate('idUser', 'nom prenom email niveau');
    
    if (!demande) {
      return res.status(404).json({ error: 'Demande non trouvée' });
    }
    
    res.json(demande);
  } catch (error) {
    console.error('Erreur lors de la récupération de la demande:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération de la demande' });
  }
});

// DELETE /api/demandes/:id - Supprimer une demande (optionnel)
router.delete('/:id', async (req, res) => {
  try {
    const demande = await Demande.findByIdAndDelete(req.params.id);
    if (!demande) {
      return res.status(404).json({ error: 'Demande non trouvée' });
    }
    res.json({ message: 'Demande supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de la demande:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la suppression de la demande' });
  }
});

module.exports = router;