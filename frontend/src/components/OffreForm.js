// frontend/src/components/OffreForm.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Pour vérifier l'utilisateur

const OffreForm = () => {
    // Récupère l'utilisateur connecté
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        matiere: '',
        description: '',
        disponibilite: ''
    });
    const [message, setMessage] = useState('');

    // Vérifie si l'utilisateur est connecté. Si non, affiche un message d'erreur simple.
    if (!user) {
        return <div style={{ color: 'red' }}>🛑 Erreur: Vous devez vous connecter pour créer une offre.</div>; 
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            [span_0](start_span)// POST /api/offres (Créer une offre de tutorat)[span_0](end_span)
            // On envoie l'ID de l'utilisateur stocké dans le context pour l'associer au tuteur
            await axios.post('http://localhost:5000/api/offres', {
                ...formData,
                tuteurId: user._id // L'ID utilisateur doit être envoyé au backend
            }); 
            setMessage('Offre créée avec succès ! Redirection...');
            setTimeout(() => navigate('/offres'), 1500); // Redirection après succès
        } catch (error) {
            console.error("Erreur lors de la création de l'offre:", error.response?.data);
            setMessage(`Erreur: ${error.response?.data?.message || "Impossible de publier l'offre. Vérifiez le backend."}`);
        }
    };

    return (
        <div>
            <h3>Créer une nouvelle Offre de Tutorat</h3>
            {message && <p style={{ color: message.startsWith('Erreur') ? 'red' : 'green' }}>{message}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '10px' }}>
                <input type="text" name="matiere" placeholder="Matière (Ex: Analyse Numérique)" onChange={handleChange} required />
                <textarea name="description" placeholder="Description de l'aide proposée" onChange={handleChange} required></textarea>
                <input type="text" name="disponibilite" placeholder="Disponibilité (Ex: Mardi 10h-12h)" onChange={handleChange} required />
                <button type="submit">Publier l'Offre</button>
            </form>
        </div>
    );
};

export default OffreForm;