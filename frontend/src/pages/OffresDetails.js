// frontend/src/pages/OffreDetails.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const OffreDetails = () => {
    const { id } = useParams(); // Récupère l'ID depuis l'URL (ex: /offres/123)
    const [offre, setOffre] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOffre = async () => {
            try {
                [span_2](start_span)// GET /api/offres/:id (Voir les détails d'une offre)[span_2](end_span)
                const response = await axios.get(`http://localhost:5000/api/offres/${id}`); 
                setOffre(response.data);
            } catch (error) {
                console.error("Erreur lors de la récupération de l'offre:", error);
                setOffre(null); 
            } finally {
                setLoading(false);
            }
        };
        fetchOffre();
    }, [id]);

    if (loading) return <div>Chargement des détails de l'offre...</div>;
    if (!offre) return <div>Offre non trouvée.</div>;

    return (
        <div>
            <h2>Détails de l'Offre : {offre.matiere}</h2>
            <p>Description: **{offre.description}**</p>
            <p>Disponibilité: **{offre.disponibilite}**</p>
            {/* NOTE: Le nom du tuteur nécessite que le backend fasse un 'populate' de l'objet 'tuteur' */}
            <p>Publié par: **{offre.tuteur ? offre.tuteur.prenom + ' ' + offre.tuteur.nom : 'Utilisateur Inconnu'}**</p> 
            <p>Publié le: {new Date(offre.dateCreation).toLocaleDateString()}</p>
        </div>
    );
};

export default OffreDetails;