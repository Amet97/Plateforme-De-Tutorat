// frontend/src/pages/Demandes.js
import React, { useState, useEffect } => 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api/demandes';

const Demandes = () => {
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(); // Pour vérifier si l'utilisateur est connecté

    useEffect(() => {
        const fetchDemandes = async () => {
            try {
                [span_1](start_span)// GET /api/demandes (Consulter la liste des demandes)[span_1](end_span)
                const response = await axios.get(API_URL); 
                setDemandes(response.data);
            } catch (error) {
                console.error("Erreur lors de la récupération des demandes:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDemandes();
    }, []);

    if (loading) return <div>Chargement des demandes...</div>;

    return (
        <div>
            <h2>Liste des Demandes d'Aide 🆘</h2>

            {/* Le bouton 'Publier une demande' n'est visible que si l'utilisateur est connecté */}
            {user && (
                <Link to="/demandes/create" style={{ display: 'block', margin: '15px 0', padding: '10px', background: 'orange', color: 'white', textDecoration: 'none', textAlign: 'center' }}>
                    Publier une Demande d'Aide
                </Link>
            )}

            {demandes.length === 0 ? (
                <p>Aucune demande d'aide publiée pour le moment.</p>
            ) : (
                demandes.map(demande => (
                    <div key={demande._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                        <h3>{demande.matiere}</h3>
                        <p>{demande.description.substring(0, 100)}...</p>
                        <Link to={`/demandes/${demande._id}`}>Voir les détails</Link>
                    </div>
                ))
            )}
        </div>
    );
};

export default Demandes;