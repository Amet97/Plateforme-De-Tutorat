// frontend/src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Utilisation du Context

const Login = () => {
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 

        try {
            [span_2](start_span)// Appelle la fonction login du Context qui communique avec le backend (POST /api/users/login[span_2](end_span))
            await login(email, motDePasse); 
            
            // Connexion réussie, rediriger vers la liste des offres
            navigate('/offres'); 
            
        } catch (err) {
            console.error("Erreur de connexion:", err);
            // Affiche le message d'erreur retourné par le backend via le Context
            setError(err.message || "Email ou mot de passe incorrect."); 
        }
    };

    return (
        <div>
            <h2>Connexion (Simplifiée)</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required
                />
                <input 
                    type="password" 
                    placeholder="Mot de passe" 
                    value={motDePasse} 
                    onChange={(e) => setMotDePasse(e.target.value)} 
                    required
                />
                <button type="submit">Se connecter</button>
            </form>
        </div>
    );
};

export default Login;