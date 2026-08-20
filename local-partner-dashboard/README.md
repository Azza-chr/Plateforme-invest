# Tunisia Invest — Espace Partenaire Local (Dashboard)

Ce projet est le dashboard du Partenaire Local pour la plateforme **Tunisia Invest**. Il permet aux entreprises et agences tunisiennes de publier et gérer leurs opportunités (investissement, collaboration, tourisme), de suivre les leads reçus des investisseurs et d'analyser la visibilité de leurs publications.

## Stack Technique
- **Frontend** : Angular (v18+)
- **Composants** : Standalone, Router, HttpClient
- **Styles** : Vanilla CSS moderne (sans framework utilitaire comme Tailwind)
- **Icônes** : Bootstrap Icons

## Lancement du Projet

1. Assurez-vous que le backend Spring Boot et l'instance MySQL (ou conteneur Docker) fonctionnent.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Démarrez le serveur de développement :
   ```bash
   npm start
   ```
4. Accédez à l'application sur : http://localhost:4200

## Fonctionnalités
- **Dashboard Principal** : Cartes statistiques d'activité (annonces actives, en attente, leads, vues) et liste des annonces récentes.
- **Gestion des Annonces** : Formulaire complet adaptatif selon le type d'opportunité avec gestion des pièces jointes persistées.
- **Espace Leads** : Liste des investisseurs intéressés, suivi des états (Nouveau, Contacté, En négociation) et messagerie intégrée.
- **Statistiques** : Graphique de visibilité sur 30 jours et analyse par annonce.
- **Services de Visibilité** : Gestion des badges de certification et mise en avant des opportunités.
