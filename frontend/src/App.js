// frontend/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext'; 

// Importez vos composants de pages
import Login from './pages/Login';
import Register from './pages/Register';
import Offres from './pages/Offres'; // Vous devez créer ce fichier (liste des offres)
import Demandes from './pages/Demandes'; // Vous devez créer ce fichier (liste des demandes)
// ... Ajoutez d'autres pages (OffreForm, OffreDetails, etc.)

// --- Composant de Navigation ---
const NavBar = () => {
    const { user, logout } = useAuth(); // Utilise le hook pour accéder à l'état

    return (
        <nav style={{ padding: '10px', background: '#f8f8f8', borderBottom: '1px solid #eee' }}>
            <Link to="/" style={{ margin: '0 15px', textDecoration: 'none' }}>Accueil</Link>
            <Link to="/offres" style={{ margin: '0 15px', textDecoration: 'none' }}>Offres de Tutorat</Link>
            <Link to="/demandes" style={{ margin: '0 15px', textDecoration: 'none' }}>Demandes d'Aide</Link>
            
            <span style={{ float: 'right' }}>
                {user ? (
                    <>
                        <span style={{ marginRight: '15px' }}>Bonjour, {user.prenom} ({user.niveau})</span>
                        <button onClick={logout} style={{ cursor: 'pointer' }}>Déconnexion</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ margin: '0 15px', textDecoration: 'none' }}>Connexion</Link>
                        <Link to="/register" style={{ margin: '0 15px', textDecoration: 'none' }}>Inscription</Link>
                    </>
                )}
            </span>
        </nav>
    );
};

// --- Composant Principal App ---
function App() {
  return (
    // 1. Enveloppez toute l'application avec le Router et l'AuthProvider
    <Router>
        <AuthProvider> 
            <div className="App">
                {/* La barre de navigation est maintenant un composant et utilise le Context */}
                <NavBar /> 
                
                <div style={{ padding: '20px' }}>
                    <Routes>
                        {/* Pages principales */}
                        <Route path="/" element={<h2>Bienvenue sur la Plateforme de Tutorat L3 GLSI!</h2>} /> 
                        
                        {/* Routes d'authentification */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        
                        {/* Routes de contenu (Liste des Offres et Demandes) */}
                        <Route path="/offres" element={<Offres />} />
                        <Route path="/demandes" element={<Demandes />} />
                        
                        {/* Routes pour Créer/Détails (à implémenter) */}
                        {/* <Route path="/offres/create" element={<OffreForm />} /> */}
                        {/* <Route path="/offres/:id" element={<OffreDetails />} /> */}
                        {/* <Route path="/demandes/:id" element={<DemandeDetails />} /> */}
                        
                    </Routes>
                </div>
            </div>
        </AuthProvider>
    </Router>
  );
}

export default App;