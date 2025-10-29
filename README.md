# 🎓 Plateforme de Tutorat - L3 GLSI

Application web de tutorat entre pairs pour le département de Génie Informatique de l'ESP/UCAD.

## 📋 Table des Matières
- [Description](#description)
- [Fonctionnalités](#fonctionnalités)
- [Stack Technique](#stack-technique)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [API](#api)
- [Structure du Projet](#structure-du-projet)
- [Auteurs](#auteurs)

## 🚀 Description

Cette plateforme permet aux étudiants du département de Génie Informatique de proposer ou demander du tutorat entre pairs. Développée avec la stack MERN, elle offre une solution simple et efficace pour faciliter l'entraide estudiantine.

## ⚙️ Fonctionnalités

### 🔐 Authentification
- **Inscription** : nom, prénom, email, mot de passe, niveau (LI/L2/L3)
- **Connexion** : authentification basique

### 📢 Gestion des Offres
- **Créer une offre** : matière, description, disponibilité
- **Lister les offres** : consultation de toutes les offres disponibles
- **Détails d'une offre** : informations complètes d'une offre spécifique

### 🆘 Demandes d'Aide
- **Publier une demande** : matière, description
- **Consulter les demandes** : liste de toutes les demandes d'aide
- **Détails d'une demande** : informations d'une demande spécifique

## 🛠 Stack Technique

### Backend
- **Node.js** - Environnement d'exécution
- **Express** - Framework web
- **MongoDB** - Base de données
- **Mongoose** - ODM pour MongoDB

### Frontend
- **React** - Interface utilisateur
- **JavaScript ES6+** - Langage de programmation

## 📥 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- MongoDB (local ou Atlas)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone https://github.com/votre-username/tutoring-platform.git
cd tutoring-platform