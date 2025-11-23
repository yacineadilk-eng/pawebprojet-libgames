# 🛠️ TECHNOLOGIES ET FONCTIONNALITÉS - GAMESTORE

## 📊 Vue d'Ensemble

Ce document récapitule **toutes les technologies et fonctionnalités** utilisées dans le projet GameStore.

---

## 🎨 FRONTEND

### HTML5

| Fonctionnalité | Utilisation | Fichiers |
|----------------|-------------|----------|
| Semantic HTML | Structure de pages | Tous les .html |
| Forms | Formulaires d'inscription/connexion | inscription.html, connexion.html |
| Video embed | Intégration YouTube | jeu.html |
| Data attributes | Stockage d'ID dans le DOM | plateforme.html, jeu.html |
| Meta tags | SEO et responsive | Toutes les pages |

**Balises principales utilisées** :
- `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` (sémantique)
- `<form>`, `<input>`, `<textarea>`, `<button>` (formulaires)
- `<div>`, `<span>` (layout)
- `<iframe>` (mini-jeux et vidéos)

---

### CSS3

| Fonctionnalité | Utilisation | Fichiers |
|----------------|-------------|----------|
| CSS Variables | Thème clair/sombre | style.css lignes 1-50 |
| Flexbox | Layout responsive | style.css |
| Grid | Grille de jeux | style.css (.games-grid) |
| Animations | Transitions fluides | style.css (@keyframes) |
| Media Queries | Responsive design | style.css (fin du fichier) |
| Gradients | Backgrounds modernes | style.css (body, cards) |
| Box-shadow | Profondeur et élévation | style.css (cards, buttons) |
| Transform | Hover effects | style.css (scale, translateY) |

**Variables CSS (Thème)** :
```css
:root {
    --bg-primary: #1b2838;
    --bg-secondary: #2a475e;
    --text-primary: #c7d5e0;
    --accent-primary: #1a9fff;
    /* ... */
}

.light-theme {
    --bg-primary: #f5f5f5;
    --bg-secondary: #ffffff;
    --text-primary: #1e1e1e;
    /* ... */
}
```

**Animations CSS** :
- `fadeIn` - Apparition progressive
- `slideInUp` - Slide depuis le bas
- `pulse` - Pulsation
- `bounce` - Rebond
- `rotate` - Rotation

**Responsive Breakpoints** :
- Desktop : > 1200px
- Laptop : 992px - 1199px
- Tablet : 768px - 991px
- Mobile : < 768px

---

### jQuery 3.6.0

#### A. Sélecteurs

| Type | Syntaxe | Exemple | Fichier |
|------|---------|---------|---------|
| ID | `$('#id')` | `$('#search-input')` | platform.js |
| Classe | `$('.class')` | `$('.game-card')` | platform.js |
| Balise | `$('tag')` | `$('body')` | main.js |
| Attribut | `$('[attr]')` | `$('[data-id]')` | platform.js |
| Combiné | `$('div.class')` | `$('input[type="text"]')` | Tous |

#### B. Manipulation du DOM

| Méthode | Usage | Fichier |
|---------|-------|---------|
| `.text()` | Lire/modifier le texte | main.js, platform.js |
| `.html()` | Lire/modifier le HTML | platform.js |
| `.val()` | Lire/modifier input value | Tous les formulaires |
| `.attr()` | Lire/modifier attributs | platform.js, game-detail.js |
| `.data()` | Lire/modifier data-* | platform.js |
| `.append()` | Ajouter du contenu | platform.js |
| `.empty()` | Vider le contenu | platform.js |
| `.remove()` | Supprimer l'élément | platform.js |

#### C. Événements

| Événement | Syntaxe | Usage | Fichier |
|-----------|---------|-------|---------|
| Click | `.on('click', fn)` | Boutons, liens | Tous |
| Submit | `.on('submit', fn)` | Formulaires | inscription.html, connexion.html |
| Keyup | `.on('keyup', fn)` | Recherche en temps réel | platform.js |
| Change | `.on('change', fn)` | Sélecteurs | platform.js |
| Hover | `.hover(fn1, fn2)` | Survol de cartes | platform.js |
| Ready | `$(document).ready(fn)` | Initialisation | Tous |

#### D. Animations ⭐

| Animation | Syntaxe | Durée | Usage | Fichier |
|-----------|---------|-------|-------|---------|
| FadeIn | `.fadeIn(300)` | 300ms | Apparition | main.js, platform.js |
| FadeOut | `.fadeOut(300)` | 300ms | Disparition | main.js |
| FadeToggle | `.fadeToggle(300)` | 300ms | Basculer | main.js |
| SlideDown | `.slideDown(300)` | 300ms | Dérouler | platform.js |
| SlideUp | `.slideUp(300)` | 300ms | Enrouler | platform.js |
| SlideToggle | `.slideToggle(300)` | 300ms | Basculer | platform.js |
| **Animate** ⭐ | `.animate({}, ms)` | 50ms | **Barre de progression** | **game-detail.js** |
| Delay | `.delay(50)` | 50ms | Retard | platform.js |

**Animation Clé (Barre de Progression)** :
```javascript
$('#progress-fill').animate({
    width: progress + '%'
}, intervalTime);
```

#### E. AJAX ⭐

| Action | Method | Endpoint | Fichier |
|--------|--------|----------|---------|
| Inscription | POST | php/api.php?action=register | inscription.html |
| Connexion | POST | php/api.php?action=login | connexion.html |
| Déconnexion | POST | php/api.php?action=logout | main.js |
| Get Games | GET | php/api.php?action=get_games | platform.js |
| Get Game | GET | php/api.php?action=get_game | game-detail.js |
| Add to Cart | POST | php/api.php?action=add_to_cart | platform.js |
| Add to Wishlist | POST | php/api.php?action=add_to_wishlist | platform.js |
| Install Game | POST | php/api.php?action=install_game | game-detail.js |
| Get Profile | GET | php/api.php?action=get_profile | profile.js |
| Update Profile | POST | php/api.php?action=update_profile | profile.js |

**Syntaxe AJAX** :
```javascript
$.ajax({
    url: 'php/api.php',
    method: 'POST',
    data: { action: 'login', email: '...', password: '...' },
    dataType: 'json',
    success: function(response) { },
    error: function(xhr) { }
});
```

#### F. Manipulation de Classes

| Méthode | Usage | Fichier |
|---------|-------|---------|
| `.addClass()` | Ajouter une classe | main.js, platform.js |
| `.removeClass()` | Retirer une classe | main.js, platform.js |
| `.toggleClass()` | Basculer une classe | main.js (thème) |
| `.hasClass()` | Vérifier une classe | main.js |

#### G. Utilitaires

| Fonction | Usage | Fichier |
|----------|-------|---------|
| `debounce()` | Limiter les appels (recherche) | main.js, platform.js |
| `$(this)` | Contexte de l'événement | Tous |
| `$.trim()` | Supprimer les espaces | Formulaires |

---

### JavaScript (Vanilla)

| Fonctionnalité | Usage | Fichiers |
|----------------|-------|----------|
| LocalStorage | Thème, high scores | main.js, mini-jeux |
| Canvas API | Jeux 2D (Snake, Flappy) | snake.html, flappy.html |
| setInterval | Game loop | Tous les mini-jeux |
| Math.random() | Génération aléatoire | Mini-jeux, rps.html |
| Array methods | map, filter, forEach | platform.js |
| ES6+ | Arrow functions, const/let | Tous les JS |

---

## 🔧 BACKEND

### PHP 7.4+

#### A. Sessions ⭐

| Fonction | Usage | Fichier |
|----------|-------|---------|
| `session_start()` | Démarrer session | auth.php (ligne 3) |
| `$_SESSION[]` | Stocker données | auth.php (loginUser) |
| `isset($_SESSION[])` | Vérifier session | auth.php (isLoggedIn) |
| `session_unset()` | Vider session | auth.php (logoutUser) |
| `session_destroy()` | Détruire session | auth.php (logoutUser) |
| `session_status()` | État de la session | auth.php (ligne 3) |

**Variables de session utilisées** :
```php
$_SESSION['user_id']      // ID utilisateur
$_SESSION['user_name']    // Nom utilisateur
$_SESSION['user_email']   // Email utilisateur
$_SESSION['logged_in']    // Booléen de connexion
$_SESSION['cart']         // Panier
$_SESSION['wishlist']     // Liste de souhaits
$_SESSION['installed']    // Jeux installés
```

#### B. Cookies ⭐

| Fonction | Usage | Fichier |
|----------|-------|---------|
| `setcookie()` | Créer cookie | auth.php (ligne 70) |
| `$_COOKIE[]` | Lire cookie | auth.php (ligne 10) |
| `time()` | Expiration | auth.php |
| `random_bytes()` | Token sécurisé | auth.php |

**Cookies utilisés** :
```php
// Création (30 jours)
setcookie('remember_token', $token, time() + (30 * 24 * 60 * 60), '/', '', false, true);
setcookie('user_id', $userId, time() + (30 * 24 * 60 * 60), '/', '', false, true);

// Lecture
$token = $_COOKIE['remember_token'];
$userId = $_COOKIE['user_id'];

// Suppression
setcookie('remember_token', '', time() - 3600, '/');
```

#### C. Try/Catch/Throwable ⭐

| Concept | Implémentation | Fichier |
|---------|----------------|---------|
| Exception class | `GameStoreException extends Exception` | error_handler.php |
| Try/Catch | Dans toutes les fonctions | auth.php, functions.php |
| Throwable | `catch (Throwable $t)` | error_handler.php |
| throw | `throw new GameStoreException()` | auth.php |
| set_exception_handler | Gestionnaire global | error_handler.php |

**Exception personnalisée** :
```php
class GameStoreException extends Exception {
    private $errorCode;
    
    public function __construct($message, $code = 0, $errorCode = 'GENERAL_ERROR', Throwable $previous = null) {
        parent::__construct($message, $code, $previous);
        $this->errorCode = $errorCode;
    }
    
    public function toArray() {
        return [
            'success' => false,
            'error' => $this->getMessage(),
            'errorCode' => $this->errorCode
        ];
    }
}
```

**Try/Catch** :
```php
try {
    // Code qui peut lever une exception
    if (!$valid) {
        throw new GameStoreException('Message', 400, 'ERROR_CODE');
    }
} catch (GameStoreException $e) {
    return $e->toArray();
} catch (Throwable $t) {
    return ['success' => false, 'error' => $t->getMessage()];
}
```

**Throwable (PHP 7+)** :
```php
// Capture TOUTES les exceptions ET erreurs
function globalExceptionHandler(Throwable $exception) {
    // Exception, Error, ParseError, TypeError, etc.
    error_log($exception->getMessage());
    echo json_encode(['success' => false, 'error' => $exception->getMessage()]);
}

set_exception_handler('globalExceptionHandler');
```

#### D. Sécurité

| Fonction | Usage | Fichier |
|----------|-------|---------|
| `password_hash()` | Hasher mot de passe | auth.php (register) |
| `password_verify()` | Vérifier mot de passe | auth.php (login) |
| `htmlspecialchars()` | Protection XSS | auth.php, functions.php |
| `filter_var()` | Valider email | auth.php |
| `bin2hex(random_bytes())` | Token sécurisé | auth.php |
| `uniqid()` | ID unique | auth.php, functions.php |

#### E. Gestion de Fichiers JSON

| Fonction | Usage | Fichier |
|----------|-------|---------|
| `file_get_contents()` | Lire JSON | functions.php |
| `json_decode()` | Parser JSON | functions.php |
| `json_encode()` | Encoder JSON | functions.php, api.php |
| `file_put_contents()` | Écrire JSON | functions.php |

#### F. API REST

**Endpoint** : `php/api.php`

**Actions disponibles** :
1. `register` - Inscription
2. `login` - Connexion
3. `logout` - Déconnexion
4. `get_games` - Liste des jeux
5. `get_game` - Détails d'un jeu
6. `add_to_cart` - Ajouter au panier
7. `remove_from_cart` - Retirer du panier
8. `get_cart` - Obtenir le panier
9. `add_to_wishlist` - Ajouter à la wishlist
10. `remove_from_wishlist` - Retirer de la wishlist
11. `get_wishlist` - Obtenir la wishlist
12. `install_game` - Installer un jeu
13. `get_installed_games` - Jeux installés
14. `get_profile` - Profil utilisateur
15. `update_profile` - Mettre à jour le profil

**Structure** :
```php
$action = $_POST['action'] ?? $_GET['action'] ?? '';

switch ($action) {
    case 'login':
        $result = loginUser($_POST['email'], $_POST['password'], $_POST['remember'] === 'true');
        jsonResponse($result);
        break;
    // ...
}
```

---

## 🎮 MINI-JEUX

### 1. Tic-Tac-Toe

| Technologie | Usage |
|-------------|-------|
| HTML/CSS | Grille 3x3 |
| JavaScript | Logique du jeu |
| DOM | Manipulation des cases |
| localStorage | Scores |

**Fonctionnalités** :
- Détection de victoire (8 combinaisons)
- Détection de match nul
- Reset du jeu
- Score persistent

### 2. Snake

| Technologie | Usage |
|-------------|-------|
| Canvas API | Rendu graphique |
| setInterval | Game loop |
| Keyboard events | Contrôles |
| localStorage | High score |

**Fonctionnalités** :
- Déplacement du serpent
- Génération de nourriture
- Collision avec les murs
- Collision avec soi-même
- Score et high score

### 3. Memory

| Technologie | Usage |
|-------------|-------|
| HTML/CSS | Grille de cartes |
| JavaScript | Logique de matching |
| Flexbox | Layout |
| setTimeout | Délai de flip |

**Fonctionnalités** :
- 16 cartes (8 paires d'emoji)
- Flip animation CSS
- Détection de match
- Timer
- Compteur de moves

### 4. Flappy Bird

| Technologie | Usage |
|-------------|-------|
| Canvas API | Rendu graphique |
| setInterval | Game loop |
| Click event | Saut |
| localStorage | High score |

**Fonctionnalités** :
- Gravité et physique
- Génération de tuyaux
- Détection de collision
- Score
- Game over

### 5. Rock-Paper-Scissors

| Technologie | Usage |
|-------------|-------|
| HTML/CSS | Interface |
| JavaScript | Logique |
| Math.random() | Choix ordinateur |
| Emoji | Visuels |

**Fonctionnalités** :
- 3 choix (Pierre, Feuille, Ciseaux)
- Adversaire ordinateur
- Logique de victoire
- Score persistant
- Animations CSS

---

## 📦 STRUCTURE DES DONNÉES

### games.json

**Structure** :
```json
{
  "id": 1,
  "title": "Cyberpunk 2077",
  "category": "RPG",
  "description": "...",
  "price": 59.99,
  "year": 2020,
  "popularity": 95,
  "image": "https://...",
  "video": "https://youtube.com/embed/...",
  "developer": "CD Projekt Red",
  "size": "70 GB",
  "rating": 4.5
}
```

**20 jeux dans 11 catégories** :
1. RPG (4 jeux)
2. Action (3 jeux)
3. FPS (2 jeux)
4. Aventure (3 jeux)
5. Stratégie (2 jeux)
6. Sport (1 jeu)
7. Simulation (2 jeux)
8. Horreur (1 jeu)
9. Course (1 jeu)
10. Plateforme (1 jeu)

### users.json

**Structure** :
```json
{
  "id": "user_...",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2y$10$...",
  "created_at": "2025-11-01 12:00:00",
  "remember_token": "abc123...",
  "profile": {
    "bio": "...",
    "avatar": "https://...",
    "achievements": []
  }
}
```

---

## 🎨 DESIGN PATTERNS

### 1. MVC-like Pattern

```
Model       : data/games.json, data/users.json
View        : *.html
Controller  : php/api.php, assets/js/*.js
```

### 2. Module Pattern (JavaScript)

Chaque fichier JS gère un domaine :
- `main.js` : Fonctions globales
- `platform.js` : Boutique
- `game-detail.js` : Détails + installation
- `library.js` : Bibliothèque
- `profile.js` : Profil

### 3. API REST Pattern

```
Client (jQuery AJAX) → API (api.php) → Controllers (auth.php, functions.php) → Data (JSON)
```

---

## 🔐 SÉCURITÉ

| Mesure | Implémentation |
|--------|----------------|
| **Hashage mots de passe** | `password_hash()` avec bcrypt |
| **Vérification sécurisée** | `password_verify()` |
| **Protection XSS** | `htmlspecialchars()` sur toutes les sorties |
| **Validation email** | `filter_var($email, FILTER_VALIDATE_EMAIL)` |
| **Cookies HttpOnly** | 7ème paramètre de `setcookie()` = true |
| **Tokens sécurisés** | `bin2hex(random_bytes(32))` |
| **Session regeneration** | `session_regenerate_id()` après login |
| **CSRF protection** | Vérification des sessions |

---

## 📊 MÉTRIQUES

| Métrique | Valeur |
|----------|--------|
| **Fichiers totaux** | 27 |
| **Lignes de code** | ~5 000 |
| **Lignes CSS** | 1 500+ |
| **Lignes JS** | 2 000+ |
| **Lignes PHP** | 1 500+ |
| **Fonctions jQuery** | 50+ |
| **Animations jQuery** | 15+ |
| **Requêtes AJAX** | 12 |
| **Exceptions PHP** | 10+ |
| **Mini-jeux** | 5 |
| **Jeux catalogue** | 20 |
| **Catégories** | 11 |

---

## 🚀 PERFORMANCE

| Optimisation | Implémentation |
|--------------|----------------|
| **Debouncing** | Recherche en temps réel (300ms) |
| **Lazy loading** | Images chargées progressivement |
| **Animations optimisées** | Durées courtes (300-500ms) |
| **Cache localStorage** | Thème, scores |
| **AJAX asynchrone** | Pas de blocage UI |
| **JSON minifié** | Réduction de la taille |

---

## 🌐 COMPATIBILITÉ

### Navigateurs Supportés

| Navigateur | Version | Support |
|------------|---------|---------|
| Chrome | 90+ | ✅ Complet |
| Firefox | 88+ | ✅ Complet |
| Safari | 14+ | ✅ Complet |
| Edge | 90+ | ✅ Complet |
| Opera | 76+ | ✅ Complet |

### Appareils

| Appareil | Breakpoint | Support |
|----------|------------|---------|
| Desktop | > 1200px | ✅ Complet |
| Laptop | 992-1199px | ✅ Complet |
| Tablet | 768-991px | ✅ Complet |
| Mobile | < 768px | ✅ Complet |

---

## 📚 RESSOURCES EXTERNES

| Ressource | Version | Usage |
|-----------|---------|-------|
| jQuery CDN | 3.6.0 | Library JavaScript |
| Google Fonts | - | Typographie (Roboto, Poppins) |
| Font Awesome | - | Icônes (si utilisé) |
| YouTube API | - | Embed de vidéos |
| Placeholder Images | - | Images de jeux |

---

## 🎓 COMPÉTENCES DÉMONTRÉES

### Frontend
✅ HTML5 sémantique  
✅ CSS3 avancé (Grid, Flexbox, Variables, Animations)  
✅ jQuery (DOM, Events, AJAX, Animations)  
✅ JavaScript ES6+ (Arrow functions, const/let, modules)  
✅ Canvas API (jeux 2D)  
✅ LocalStorage  
✅ Responsive Design  

### Backend
✅ PHP 7.4+ (Sessions, Cookies)  
✅ Try/Catch/Throwable  
✅ Exceptions personnalisées  
✅ API REST  
✅ JSON (parse, encode)  
✅ Sécurité (hash, validation, sanitization)  
✅ Gestion des erreurs  

### Architecture
✅ Séparation des préoccupations  
✅ MVC-like pattern  
✅ Module pattern  
✅ API REST architecture  

### Outils
✅ Git (versionning)  
✅ Serveur PHP intégré  
✅ JSON (base de données)  

---

<div align="center">

**🏆 Projet Complet et Professionnel 🏆**

</div>
