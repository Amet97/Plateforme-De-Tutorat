// frontend/src/pages/Offres.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api/offres';

const Offres = () => {
    const [offres, setOffres] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(); // Pour vérifier si l'utilisateur est connecté

    useEffect(() => {
        const fetchOffres = async () => {
            try {
                [span_0](start_span)// GET /api/offres (Lister toutes les offres disponibles)[span_0](end_span)
                const response = await axios.get(API_URL); 
                setOffres(response.data);
            } catch (error) {
                console.error("Erreur lors de la récupération des offres:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOffres();
    }, []);

    if (loading) return <div>Chargement des offres...</div>;

    return (
        <div>
            <h2>Liste des Offres de Tutorat 🧑‍🏫</h2>
            
            {/* Le bouton 'Créer une offre' n'est visible que si l'utilisateur est connecté */}
            {user && (
                <Link to="/offres/create" style={{ display: 'block', margin: '15px 0', padding: '10px', background: 'green', color: 'white', textDecoration: 'none', textAlign: 'center' }}>
                    Créer une Offre de Tutorat
                </Link>
            )}

            {offres.length === 0 ? (
                <p>Aucune offre disponible pour le moment.</p>
            ) : (
                offres.map(offre => (
                    <div key={offre._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                        <h3>{offre.matiere}</h3>
                        <p>{offre.description.substring(0, 100)}...</p>
                        <p>Disponible: **{offre.disponibilite}**</p>
                        <Link to={`/offres/${offre._id}`}>Voir les détails</Link>
                    </div>
                ))
            )}
        </div>
    );
};

export default Offres;