📚 Documentation Complète du Mini-Projet : Plateforme de Tutorat
1. Documentation API REST Minimale
Cette section documente les 7 endpoints requis par le cahier des charges.
Stack Technique
 * [cite_start]Backend : Node.js + Express + MongoDB (Mongoose)
 * Adresse de base (Locale) : http://localhost:5000/api
| Ressource | Méthode | Endpoint | Description | Accès |
|---|---|---|---|---|
| Users | POST | /api/users/register | [cite_start]Inscription : Créer un compte utilisateur. | Public |
| Users | POST | /api/users/login | [cite_start]Connexion : Authentification basique. | Public |
| Offres | GET | /api/offres | [cite_start]Lister toutes les offres disponibles. | Public |
| Offres | POST | /api/offres | [cite_start]Créer une offre de tutorat (matière, description, disponibilité). | Authentifié |
| Offres | GET | /api/offres/:id | [cite_start]Voir les détails d'une offre spécifique. | Public |
| Demandes | GET | /api/demandes | [cite_start]Consulter la liste de toutes les demandes d'aide. | Public |
| Demandes | POST | /api/demandes | [cite_start]Publier une demande d'aide (matière, description). | Authentifié |
| Demandes | GET | /api/demandes/:id | [cite_start]Voir les détails d'une demande spécifique. | Public |
Note : Les endpoints POST pour la création d'offres et de demandes sont considérés comme nécessitant une authentification.
2. Diagramme de Classes UML Détaillé (Livrable 2)
[cite_start]Ce diagramme modélise les 3 classes minimales requises (User, Offre, Demande).
Structure des Classes
| Classe | Attributs | Méthodes |
|---|---|---|
| User (Étudiant) | - id : ObjectId 
 - nom : String 
 - prénom : String 
 - email : String { unique } 
 - motDePasse : String 
 - niveau : String { L1, L2, L3 } 
 - createdAt : Date | + register() 
 + login() |
| Offre | - id : ObjectId 
 - user : ObjectId (FK) 
 - matiere : String 
 - description : String 
 - disponibilite : String 
 - createdAt : Date | + createOffre() 
 + getOffres() |
| Demande | - id : ObjectId 
 - user : ObjectId (FK) 
 - matiere : String 
 - description : String 
 - createdAt : Date | + createDemande() 
 + getDemandes() |
Relations
| Classe A | Multiplicité A | Association | Multiplicité B | Classe B | Rôle (Nom de la relation) |
|---|---|---|---|---|---|
| User | 1 | -------> | 0..* | Offre | propose (Un utilisateur peut créer zéro ou plusieurs offres.) |
| User | 1 | -------> | 0..* | Demande | sollicite (Un utilisateur peut créer zéro ou plusieurs demandes.) |
3. Diagramme de Cas d'Utilisation UML Détaillé (Livrable 2)
Ce diagramme inclut l'acteur principal et les relations dynamiques pour une modélisation complète.
Acteur
 * Étudiant : L'acteur principal de la plateforme.
Cas d'Utilisation et Relations
| Cas d'Utilisation | Description | Relations Dynamiques |
|---|---|---|
| S'inscrire | Création du compte utilisateur. | Aucune |
| Se Connecter | Authentification au système. | Inclus (<<include>>) dans les actions de création. |
| Créer une Offre | Publier une offre de tutorat. | <<include>> Se Connecter (L'action est obligatoire). |
| Publier une Demande | Publier une demande d'aide. | <<include>> Se Connecter (L'action est obligatoire). |
| Consulter la Liste des Offres | Afficher toutes les offres disponibles. | Cas de base pour l'extension. |
| Voir les Détails de l'Offre | Afficher les informations complètes d'une offre. | <<extend>> Consulter la Liste des Offres (L'action est optionnelle). |
| Consulter la Liste des Demandes | Afficher toutes les demandes d'aide. | Cas de base pour l'extension. |
| Voir les Détails de la Demande | Afficher les informations complètes d'une demande. | <<extend>> Consulter la Liste des Demandes (L'action est optionnelle). |