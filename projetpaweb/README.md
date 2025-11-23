# 🎮 GameStore - Plateforme de Jeux Vidéo

**Application web complète inspirée de Steam**  
Réalisée avec jQuery (front-end) et PHP (back-end)

![Steam-inspired](https://img.shields.io/badge/Steam-inspired-blue)
![jQuery](https://img.shields.io/badge/jQuery-3.6.0-blue)
![PHP](https://img.shields.io/badge/PHP-7.4+-purple)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table des Matières

- [À Propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Captures d'Écran](#captures-décran)
- [Technologies](#technologies)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Architecture](#architecture)
- [Documentation](#documentation)
- [Auteur](#auteur)

---

## 📖 À Propos

**GameStore** est une application web complète de gestion de bibliothèque de jeux vidéo, inspirée de la célèbre plateforme Steam. Elle permet aux utilisateurs de :

- 📚 Parcourir un catalogue de 20 jeux
- 🔍 Rechercher et filtrer les jeux par catégorie
- 🛒 Gérer un panier d'achat
- ⭐ Créer une liste de souhaits
- 📥 Installer des jeux avec barre de progression
- 🎮 Jouer à 5 mini-jeux intégrés
- 🌓 Basculer entre thème clair et sombre

### Objectifs Pédagogiques

Ce projet a été développé dans le cadre d'un cours universitaire pour démontrer :

- **Maîtrise de jQuery** : DOM manipulation, AJAX, animations
- **Compétences PHP** : Sessions, cookies, gestion des erreurs (try/catch/Throwable)
- **Architecture web** : Séparation front-end/back-end, API REST
- **Design moderne** : Interface inspirée de Steam, responsive

---

## ✨ Fonctionnalités

### 🔐 Authentification
- ✅ Inscription avec validation des champs
- ✅ Connexion avec sessions PHP
- ✅ Option "Se souvenir de moi" (cookies)
- ✅ Protection des pages authentifiées
- ✅ Déconnexion sécurisée

### 🎯 Catalogue de Jeux
- ✅ 20 jeux de 11 catégories différentes
- ✅ Recherche en temps réel (jQuery)
- ✅ Filtrage par catégorie
- ✅ Tri multiple (A-Z, année, popularité, prix)
- ✅ Cartes animées au survol

### 🛒 Panier et Wishlist
- ✅ Ajout/suppression via AJAX
- ✅ Compteurs dynamiques
- ✅ Modals avec animations jQuery
- ✅ Persistance en session

### 📥 Installation de Jeux
- ✅ Barre de progression 0-100% animée
- ✅ Utilisation de jQuery `.animate()`
- ✅ Durée réaliste (5 secondes)
- ✅ Transfert automatique vers "Mes Jeux"

### 🎮 Mini-Jeux (5)
1. **Tic-Tac-Toe** : Jeu classique 3x3 avec détection de victoire
2. **Snake** : Canvas-based avec high score localStorage
3. **Memory** : Jeu de mémoire avec cartes emoji
4. **Flappy Bird** : Clone simplifié avec physique
5. **Pierre-Feuille-Ciseaux** : Contre l'ordinateur

### 👤 Profil Utilisateur
- ✅ Photo de profil personnalisée
- ✅ Statistiques (jeux, wishlist, panier)
- ✅ Système d'achievements
- ✅ Édition du profil
- ✅ Historique de jeux récents

### 🎨 Interface
- ✅ Design Steam-like moderne
- ✅ Thème sombre/clair (toggle)
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Animations fluides (fadeIn, slideToggle, animate)
- ✅ Notifications toast

---

## 🖼️ Captures d'Écran

### Page d'Accueil
```
🏠 Hero section avec CTA
📊 Statistiques animées
🎯 Catégories de jeux
🌟 Fonctionnalités principales
```

### Plateforme (Boutique)
```
🔍 Barre de recherche en temps réel
📂 Filtres par catégorie (sidebar)
🃏 Grille de jeux responsive
🛒 Panier et wishlist modaux
```

### Page de Détails
```
🎬 Vidéo YouTube intégrée
📝 Description complète
⭐ Système de notation
💾 Bouton d'installation avec barre de progression
```

### Ma Bibliothèque
```
📚 Jeux installés
🎮 Mini-jeux jouables
🏆 Achievements
📊 Statistiques
```

---

## 🛠️ Technologies

### Front-End
- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes (Grid, Flexbox, Variables CSS)
- **jQuery 3.6.0** - Manipulation DOM, AJAX, Animations
- **JavaScript** - Mini-jeux (Canvas API)

### Back-End
- **PHP 7.4+** - Logique serveur
- **Sessions PHP** - Gestion de l'authentification
- **Cookies PHP** - Fonctionnalité "Se souvenir de moi"
- **JSON** - Stockage des données

### Bibliothèques
- **jQuery** (CDN) - https://code.jquery.com/jquery-3.6.0.min.js

---

## 📥 Installation

### Prérequis

- **PHP** >= 7.4
- **Serveur Web** (Apache, Nginx, ou serveur PHP intégré)
- **Navigateur moderne** (Chrome, Firefox, Safari, Edge)

### Étapes d'Installation

1. **Cloner le projet**
   ```bash
   git clone https://github.com/votre-utilisateur/gamestore.git
   cd gamestore
   ```

2. **Démarrer le serveur PHP**
   
   **Option 1 : Serveur intégré PHP (développement)**
   ```bash
   php -S localhost:8000
   ```
   
   **Option 2 : XAMPP/WAMP/MAMP**
   - Placer le dossier dans `htdocs` (XAMPP) ou `www` (WAMP)
   - Démarrer Apache
   - Accéder via `http://localhost/gamestore`

3. **Configurer les permissions** (Linux/Mac)
   ```bash
   chmod 755 data/
   chmod 644 data/*.json
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:8000/index.html
   ```

### Structure des Fichiers

```
gamestore/
├── index.html              # Page d'accueil
├── inscription.html        # Inscription
├── connexion.html          # Connexion
├── plateforme.html         # Boutique
├── mes-jeux.html          # Bibliothèque
├── profil.html            # Profil
├── jeu.html               # Détails d'un jeu
│
├── assets/
│   ├── css/
│   │   └── style.css      # Styles complets
│   ├── js/
│   │   ├── main.js        # Fonctions globales
│   │   ├── platform.js    # Logique boutique
│   │   ├── game-detail.js # Page détails
│   │   ├── library.js     # Bibliothèque
│   │   └── profile.js     # Profil
│   ├── images/            # Images
│   └── games/             # Mini-jeux HTML
│       ├── tictactoe.html
│       ├── snake.html
│       ├── memory.html
│       ├── flappy.html
│       └── rps.html
│
├── php/
│   ├── api.php            # API REST
│   ├── auth/
│   │   └── auth.php       # Authentification
│   ├── functions/
│   │   └── functions.php  # Utilitaires
│   └── errors/
│       └── error_handler.php  # Gestion erreurs
│
├── data/
│   ├── games.json         # Base de jeux
│   └── users.json         # Utilisateurs (auto-créé)
│
├── DOCUMENTATION.md       # Documentation complète
└── README.md             # Ce fichier
```

---

## 🚀 Utilisation

### 1. Créer un Compte

1. Aller sur `inscription.html`
2. Remplir le formulaire :
   - Nom complet
   - Adresse email
   - Mot de passe (6+ caractères)
3. Cliquer sur "S'inscrire"
4. Redirection automatique vers la connexion

### 2. Se Connecter

1. Aller sur `connexion.html`
2. Entrer email et mot de passe
3. Cocher "Se souvenir de moi" (optionnel)
4. Cliquer sur "Se connecter"

### 3. Explorer les Jeux

1. Page `plateforme.html` s'ouvre automatiquement
2. Utiliser la barre de recherche (recherche en temps réel)
3. Filtrer par catégorie (sidebar gauche)
4. Trier les résultats (A-Z, année, popularité, prix)

### 4. Ajouter au Panier / Wishlist

1. Survoler une carte de jeu
2. Cliquer sur "🛒 Panier" ou "⭐ Wishlist"
3. Le compteur s'anime (jQuery fadeIn)
4. Voir le contenu via l'icône en haut à droite

### 5. Installer un Jeu

1. Cliquer sur un jeu pour voir les détails
2. Cliquer sur "📥 Installer"
3. Observer la barre de progression (0-100%)
4. Animation réalisée avec jQuery `.animate()`
5. Le jeu apparaît dans "Mes Jeux"

### 6. Jouer aux Mini-Jeux

1. Aller dans "Ma Bibliothèque" (`mes-jeux.html`)
2. Cliquer sur l'onglet "Mini-Jeux"
3. Choisir un jeu et cliquer sur "Jouer"
4. Une modal s'ouvre avec le jeu en iframe

### 7. Changer le Thème

1. Cliquer sur l'icône 🌙/☀️ en haut à droite
2. Le thème bascule instantanément
3. Préférence sauvegardée dans localStorage

---

## 🏗️ Architecture

### Patterns Utilisés

- **Séparation des Préoccupations** : HTML/CSS/JS séparés
- **MVC-like** : PHP organisé en modules (auth, functions, errors)
- **API REST** : Communication AJAX entre front et back
- **Modularité** : Fichiers JS séparés par fonctionnalité

### Flux de Données

```
Client (jQuery)
    ↓ AJAX Request
API (api.php)
    ↓ switch/case
Fonctions PHP (auth.php, functions.php)
    ↓ read/write
Fichiers JSON (games.json, users.json)
    ↓ response
Client (jQuery) → Update DOM
```

### Gestion des Erreurs

```
Code PHP avec try/catch
    ↓
Exception levée
    ↓
Catch par try/catch local
    OU
Catch par globalExceptionHandler (Throwable)
    ↓
Réponse JSON avec error
    ↓
Client jQuery affiche notification
```

---

## 📚 Documentation

La documentation complète est disponible dans **DOCUMENTATION.md**.

Elle couvre :

### Partie jQuery
- Introduction et installation
- Syntaxe et sélecteurs
- Manipulation du DOM
- Gestion des événements
- Animations (fadeIn, fadeOut, animate, slideToggle)
- AJAX
- Avantages et inconvénients
- Code utilisé dans le projet

### Partie PHP
- Sessions PHP
- Cookies PHP
- Try/Catch en PHP 5
- Throwable en PHP 7+
- Exceptions personnalisées
- Gestionnaire global d'erreurs
- Logging
- Code utilisé dans le projet

### Exemples Concrets

Tous les exemples de code proviennent du projet GameStore, avec explications détaillées.

---

## 🔒 Sécurité

Mesures de sécurité implémentées :

- ✅ **Mots de passe hashés** : `password_hash()` et `password_verify()`
- ✅ **Protection XSS** : `htmlspecialchars()` sur toutes les entrées utilisateur
- ✅ **Validation email** : `filter_var($email, FILTER_VALIDATE_EMAIL)`
- ✅ **Sessions sécurisées** : Regénération des ID de session
- ✅ **Cookies HttpOnly** : Protection contre le vol de cookies JavaScript
- ✅ **Gestion des erreurs** : Pas d'exposition d'informations sensibles
- ✅ **Validation côté serveur** : Toutes les données sont validées en PHP

---

## 🧪 Tests

### Test Manuel

1. **Inscription** : Créer un compte avec données valides/invalides
2. **Connexion** : Se connecter avec bon/mauvais identifiants
3. **Recherche** : Taper dans la barre de recherche
4. **Filtrage** : Cliquer sur les catégories
5. **Panier** : Ajouter/retirer des jeux
6. **Installation** : Installer un jeu et vérifier la progression
7. **Mini-jeux** : Lancer chaque mini-jeu
8. **Thème** : Basculer entre clair/sombre
9. **Responsive** : Tester sur mobile/tablet/desktop

### Test des Erreurs

1. Soumettre formulaire vide
2. Email invalide
3. Mot de passe trop court
4. Connexion avec mauvais identifiants
5. Accéder à une page protégée sans authentification

---

## 🐛 Problèmes Connus

Aucun problème critique identifié. Le projet est stable et fonctionnel.

### Améliorations Futures

- [ ] Système de paiement (Stripe/PayPal)
- [ ] Base de données SQL (MySQL/PostgreSQL)
- [ ] Système de commentaires et notes
- [ ] Messagerie entre utilisateurs
- [ ] Multi-langues (i18n)
- [ ] Progressive Web App (PWA)
- [ ] Tests unitaires (PHPUnit, Jest)

---

## 📝 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

```
MIT License

Copyright (c) 2025 GameStore

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Auteur

**Votre Nom**  
Projet universitaire - Développement Web  
Date : Novembre 2025

### Contact
- 📧 Email : votre.email@example.com
- 🌐 GitHub : [votre-username](https://github.com/votre-username)
- 💼 LinkedIn : [votre-profil](https://linkedin.com/in/votre-profil)

---

## 🙏 Remerciements

- **jQuery** - Pour la bibliothèque fantastique
- **Steam** - Pour l'inspiration du design
- **Professeur** - Pour les enseignements en développement web
- **OpenAI** - Pour l'assistance au développement

---

## 📊 Statistiques du Projet

- **Lignes de code** : ~5000
- **Fichiers** : 23
- **Jeux** : 20 dans le catalogue + 5 mini-jeux
- **Technologies** : 4 (HTML, CSS, jQuery, PHP)
- **Durée de développement** : [à compléter]
- **Commits** : [à compléter]

---

<div align="center">

**⭐ Si vous aimez ce projet, donnez-lui une étoile ! ⭐**

Made with ❤️ and ☕ by [Votre Nom]

</div>
