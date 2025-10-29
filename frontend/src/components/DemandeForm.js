// frontend/src/components/DemandeForm.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Pour vérifier l'utilisateur

const DemandeForm = () => {
    // Récupère l'utilisateur connecté
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        matiere: '',
        description: ''
    });
    const [message, setMessage] = useState('');

    // Vérifie si l'utilisateur est connecté.
    if (!user) {
        return <div style={{ color: 'red' }}>🛑 Erreur: Vous devez vous connecter pour publier une demande.</div>;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            [span_1](start_span)// POST /api/demandes (Publier une demande)[span_1](end_span)
            // On envoie l'ID de l'utilisateur stocké dans le context pour l'associer au demandeur
            await axios.post('http://localhost:5000/api/demandes', {
                ...formData,
                demandeurId: user._id // L'ID utilisateur doit être envoyé au backend
            }); 
            setMessage('Demande publiée avec succès ! Redirection...');
            setTimeout(() => navigate('/demandes'), 1500); // Redirection après succès
        } catch (error) {
            console.error("Erreur lors de la publication de la demande:", error.response?.data);
            setMessage(`Erreur: ${error.response?.data?.message || "Impossible de publier la demande. Vérifiez le backend."}`);
        }
    };

    return (
        <div>
            <h3>Publier une Demande d'Aide</h3>
            {message && <p style={{ color: message.startsWith('Erreur') ? 'red' : 'green' }}>{message}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '10px' }}>
                <input type="text" name="matiere" placeholder="Matière (Ex: Bases de données)" onChange={handleChange} required />
                <textarea name="description" placeholder="Description détaillée de l'aide demandée" onChange={handleChange} required></textarea>
                <button type="submit">Publier la Demande</button>
            </form>
        </div>
    );
};

export default DemandeForm;