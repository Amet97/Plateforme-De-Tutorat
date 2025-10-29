const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        // Affiche l'hôte pour confirmation (utile pour le débogage)
        console.log(`✅ MongoDB connecté : ${conn.connection.host}`.cyan.underline.bold);
    } catch (error) {
        // En cas d'échec de la connexion
        console.error(`❌ Erreur de connexion MongoDB : ${error.message}`.red.underline.bold);
        process.exit(1); // Arrête le processus en cas d'erreur fatale
    }
};

module.exports = connectDB;

// Note : Pour utiliser la coloration des logs (comme .cyan.underline.bold), 
// vous devez installer le package 'colors' : npm install colorss