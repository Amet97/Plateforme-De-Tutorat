const express = require('express');
const router = express.Router();
const { 
    getOffres, 
    createOffre, 
    getOffreDetails 
} = require('../controllers/offreController');

[span_1](start_span)// 6.2 Offres (API REST Minimale)[span_1](end_span)
// GET /api/offres (liste)
router.get('/', getOffres); 

// POST /api/offres (créer)
router.post('/', createOffre);

// GET /api/offres/:id (détails)
router.get('/:id', getOffreDetails);

module.exports = router;