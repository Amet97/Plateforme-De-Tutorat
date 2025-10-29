// frontend/src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// 1. Création du Context
const AuthContext = createContext();

// URL de base de votre backend (doit correspondre à votre port Express)
const API_URL = 'http://localhost:5000/api/users'; 

// 2. Création du Fournisseur (Provider)
export const AuthProvider = ({ children }) => {
    // État pour stocker l'utilisateur (null si déconnecté)
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Vérifie si un utilisateur est stocké localement au démarrage (persistance de session simple)
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // Fonction de Connexion
    const login = async (email, motDePasse) => {
        try {
            const response = await axios.post(`${API_URL}/login`, {
                email,
                motDePasse,
            });
            
            // Le backend doit retourner l'objet utilisateur (ex: nom, prénom, niveau)
            const userData = response.data.user; 
            
            setUser(userData);
            // Stockage local pour persister la connexion après un rafraîchissement
            localStorage.setItem('user', JSON.stringify(userData)); 
            
            return userData;
        } catch (error) {
            // Renvoyer l'erreur pour la gestion dans le composant
            throw error.response.data || { message: "Erreur de connexion inconnue." };
        }
    };

    // Fonction de Déconnexion
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        // Redirection vers la page de connexion ou d'accueil
    };

    const value = {
        user,
        loading,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {/* Afficher les enfants uniquement lorsque le chargement est terminé */}
            {!loading && children} 
        </AuthContext.Provider>
    );
};

// 3. Hook personnalisé pour l'utilisation du Context
export const useAuth = () => {
    return useContext(AuthContext);
};