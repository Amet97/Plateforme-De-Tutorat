// frontend/src/pages/Register.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/users/register'; // L'endpoint pour l'inscription

const Register = () => {
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        motDePasse: '', // Doit correspondre au schéma User
        niveau: 'L1' 
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); 

        try {
            [span_0](start_span)// POST /api/users/register[span_0](end_span)
            await axios.post(API_URL, formData);
            
            setMessage('Inscription réussie ! Redirection vers la connexion...');
            // Redirection après 2 secondes vers la page de connexion
            setTimeout(() => navigate('/login'), 2000); 

        } catch (error) {
            console.error('Erreur d\'inscription:', error.response.data);
            setMessage(`Erreur: ${error.response.data.message || 'Une erreur est survenue lors de l\'inscription.'}`);
        }
    };

    return (
        <div>
            <h2>Inscription (Simplifiée)</h2>
            {message && <p style={{ color: message.startsWith('Erreur') ? 'red' : 'green' }}>{message}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
                <input type="text" name="nom" placeholder="Nom" onChange={handleChange} required />
                <input type="text" name="prenom" placeholder="Prénom" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="password" name="motDePasse" placeholder="Mot de passe" onChange={handleChange} required />
                
                [span_1](start_span)<label>Niveau (L1/L2/L3)[span_1](end_span):</label>
                <select name="niveau" value={formData.niveau} onChange={handleChange} required>
                    <option value="L1">L1</option>
                    <option value="L2">L2</option>
                    <option value="L3">L3</option>
                </select>
                
                <button type="submit">S'inscrire</button>
            </form>
        </div>
    );
};

export default Register;