const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true },
  niveau: { type: String, enum: ['LI', 'L2', 'L3'], required: true }
});

module.exports = mongoose.model('User', userSchema);