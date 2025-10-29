// frontend/src/pages/DemandeDetails.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const DemandeDetails = () => {
    const { id } = useParams(); // Récupère l'ID depuis l'URL (ex: /demandes/456)
    const [demande, setDemande] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDemande = async () => {
            try {
                [span_3](start_span)// GET /api/demandes/:id (Voir les détails d'une demande)[span_3](end_span)
                const response = await axios.get(`http://localhost:5000/api/demandes/${id}`); 
                setDemande(response.data);
            } catch (error) {
                console.error("Erreur lors de la récupération de la demande:", error);
                setDemande(null); 
            } finally {
                setLoading(false);
            }
        };
        fetchDemande();
    }, [id]);

    if (loading) return <div>Chargement des détails de la demande...</div>;
    if (!demande) return <div>Demande non trouvée.</div>;

    return (
        <div>
            <h2>Détails de la Demande : {demande.matiere}</h2>
            <p>Description: **{demande.description}**</p>
            {/* NOTE: Le nom du demandeur nécessite que le backend fasse un 'populate' */}
            <p>Publiée par: **{demande.demandeur ? demande.demandeur.prenom + ' ' + demande.demandeur.nom : 'Utilisateur Inconnu'}**</p>
            <p>Publiée le: {new Date(demande.dateCreation).toLocaleDateString()}</p>
        </div>
    );
};

export default DemandeDetails;