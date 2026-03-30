# GestionPOS - Système de Gestion Commerciale (ERP)

GestionPOS est une solution moderne de Point de Vente (POS) et de Gestion Commerciale (ERP) conçue pour les commerces de toute taille. Construite avec Next.js 16, Prisma et SQLite, elle offre une expérience fluide, réactive et visuellement premium.

## 🚀 Fonctionnalités Clés

### 1. Tableau de Bord (Business Intelligence)
- **Stats en Temps Réel** : Chiffre d'affaires du jour, nombre de ventes, nouveaux clients.
- **Alertes Stock** : Notification visuelle immédiate des produits en seuil critique.
- **Top Catégories** : Visualisation de la répartition du stock par catégorie.
- **Dernières Transactions** : Aperçu rapide des 5 ventes les plus récentes.

### 2. Gestion des Ventes (POS)
- **Interface de Caisse** : Panier dynamique, recherche de produits par nom/catégorie.
- **Multi-paiement** : Gestion des paiements en espèces, mobile money, etc.
- **Reçus/Tickets** : Génération et impression automatique de tickets de caisse professionnels via une interface optimisée pour le format ticket.
- **Transactions Atomiques** : Mise à jour sécurisée du stock lors de chaque vente via Prisma Transactions.

### 3. Gestion de Stock & Inventaire
- **Catalogue Produit** : Ajout, modification et listing complet.
- **Alertes Automatiques** : Paramétrage de seuils de stock minimum par produit.
- **Visibilité ERP** : Recherche filtrée et statut de disponibilité en temps réel.

### 4. Rapports & Analytics (CRM)
- **Historique Global** : Accès à toutes les ventes passées avec recherche multicritère.
- **Gestion Clients** : Base de données clients pour le suivi de la fidélité et de l'historique d'achat.
- **Exportation** : Interface prête pour l'exportation des données de vente.

### 5. Comptabilité & Finances
- **Suivi des Dépenses** : Journalisation des frais fixes (Loyer, Salaire, Électricité).
- **Trésorerie** : Calcul automatique du Bénéfice Net (Recettes - Dépenses).
- **Statistiques Financières** : Vue d'ensemble des flux monétaires.

---

## 🏗️ Architecture Technique

- **Framework** : Next.js 16 (App Router)
- **Base de Données** : SQLite (via Prisma ORM v6)
- **Styles** : Vanilla CSS & CSS Modules (Glassmorphism design)
- **Icônes** : Lucide React
- **Client de Base de Données** : Singleton Prisma optimisé pour Next.js (Dev & Prod)

## ⚙️ Déploiement & Configuration

### Pré-requis
- Node.js 20+
- NPM

### Installation rapide
```bash
# 1. Installer les dépendances
npm install

# 2. Configurer la base de données
npx prisma db push
npx prisma db seed

# 3. Lancer le mode développement (optimisé Webpack pour stabilité)
npm run dev
```

### Paramètres Magasin
Rendez-vous dans la section **Paramètres** pour configurer :
- Le nom de votre boutique
- L'adresse (apparaît sur les tickets)
- Le numéro de téléphone (apparaît sur les tickets)
- La devise locale (FCFA, €, $, etc.)

---

## 🎨 Design System
GestionPOS utilise un thème **Premium Glassmorphism** :
- **Glass-Cards** : Effet de transparence avec flou d'arrière-plan.
- **Micro-interactions** : Animations CSS lors du surchargement, du hover sur les icônes et de la navigation.
- **Dark Mode** : Support complet du thème sombre pour le confort visuel.
- **Sidebar Responsive** : Rétractable sur desktop et menu tiroir sur mobile.

---
© 2026 GestionPOS S.A. - Logiciel de gestion nouvelle génération.
