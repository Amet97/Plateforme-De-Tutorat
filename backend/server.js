const express = require('express');
const colors = require('colors');
const dotenv = require('dotenv').config(); // Pour charger MONGO_URI
const connectDB = require('./config/db'); // Fonction à créer pour la connexion
const userRoutes = require('./routes/userRoutes');
const offreRoutes = require('./routes/offreRoutes');
const demandeRoutes = require('./routes/demandeRoutes');

// --- Connexion à la base de données (Fonction connectDB à définir) ---
connectDB(); 

const app = express();
const port = process.env.PORT || 5000;

// Middlewares pour parser le JSON du corps de la requête
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// --- Définition des Routes API ---
// 6.1 Users
app.use('/api/users', userRoutes); 

// 6.2 Offres
app.use('/api/offres', offreRoutes); 

// 6.3 Demandes
app.use('/api/demandes', demandeRoutes);

// --- Démarrage du serveur ---
app.listen(port, () => console.log(`Serveur démarré sur le port ${port}`));