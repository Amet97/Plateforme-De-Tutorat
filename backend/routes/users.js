const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse, niveau } = req.body;
    const hashedPassword = await bcrypt.hash(motDePasse, 10);
    const user = new User({ nom, prenom, email, motDePasse: hashedPassword, niveau });
    await user.save();
    res.status(201).json({ message: 'Utilisateur créé', userId: user._id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(motDePasse, user.motDePasse))) {
      return res.status(401).json({ error: 'Identifiants incorrects' });
    }
    res.json({ message: 'Connexion réussie', userId: user._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;