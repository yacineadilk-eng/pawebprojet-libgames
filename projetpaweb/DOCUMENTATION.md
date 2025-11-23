# 📚 DOCUMENTATION COMPLÈTE - GAMESTORE
**Application Web de Bibliothèque de Jeux Vidéos inspirée de Steam**
**Réalisé avec jQuery et PHP**

---

## 📋 TABLE DES MATIÈRES

1. [Introduction](#introduction)
2. [Technologies Utilisées](#technologies-utilisées)
3. [Architecture du Projet](#architecture-du-projet)
4. [jQuery - Documentation Technique](#jquery-documentation-technique)
5. [PHP - Sessions, Cookies et Gestion des Erreurs](#php-documentation-technique)
6. [Fonctionnalités Implémentées](#fonctionnalités-implémentées)
7. [Installation et Configuration](#installation-et-configuration)
8. [Guide d'Utilisation](#guide-dutilisation)

---

## 🎯 INTRODUCTION

GameStore est une application web complète de gestion de bibliothèque de jeux vidéo, inspirée de la plateforme Steam. Elle permet aux utilisateurs de parcourir un catalogue de jeux, les ajouter à leur panier ou wishlist, et de les installer avec une barre de progression animée.

### Objectifs du Projet

- **Frontend Dynamique** : Utilisation intensive de jQuery pour créer une interface interactive
- **Backend Robuste** : Système PHP avec gestion des sessions, cookies et erreurs
- **Expérience Utilisateur** : Animations fluides, recherche en temps réel, thème clair/sombre
- **Mini-Jeux** : 5 jeux jouables directement dans le navigateur
- **Architecture Professionnelle** : Code structuré, modulaire et documenté

---

## 💻 TECHNOLOGIES UTILISÉES

### Frontend
- **HTML5** : Structure sémantique des pages
- **CSS3** : Styles modernes avec variables CSS, flexbox, grid
- **jQuery 3.6.0** : Manipulation du DOM, AJAX, animations

### Backend
- **PHP 7.4+** : Logique serveur, API REST
- **JSON** : Stockage des données (jeux, utilisateurs)
- **Sessions PHP** : Gestion de l'authentification
- **Cookies** : Fonctionnalité "Se souvenir de moi"

### Autres
- **Git** : Versionning du code
- **localStorage** : Préférences utilisateur (thème, scores)

---

## 📁 ARCHITECTURE DU PROJET

```
projetpaweb/
│
├── index.html              # Page d'accueil
├── inscription.html        # Page d'inscription
├── connexion.html          # Page de connexion
├── plateforme.html         # Boutique de jeux
├── mes-jeux.html          # Bibliothèque utilisateur
├── profil.html            # Profil utilisateur
├── jeu.html               # Détails d'un jeu
│
├── assets/
│   ├── css/
│   │   └── style.css      # Styles globaux + thèmes
│   │
│   ├── js/
│   │   ├── main.js        # Fonctions globales jQuery
│   │   ├── platform.js    # Logique de la boutique
│   │   ├── game-detail.js # Page détails + installation
│   │   ├── library.js     # Bibliothèque de jeux
│   │   └── profile.js     # Gestion du profil
│   │
│   ├── images/            # Images de l'application
│   │
│   └── games/             # Mini-jeux HTML
│       ├── tictactoe.html
│       ├── snake.html
│       ├── memory.html
│       ├── flappy.html
│       └── rps.html
│
├── php/
│   ├── api.php            # API REST pour toutes les requêtes
│   │
│   ├── auth/
│   │   └── auth.php       # Système d'authentification
│   │
│   ├── functions/
│   │   └── functions.php  # Fonctions utilitaires
│   │
│   └── errors/
│       └── error_handler.php  # Gestion des erreurs
│
└── data/
    ├── games.json         # Base de données des jeux
    └── users.json         # Base de données des utilisateurs
```

---

## 🎨 JQUERY - DOCUMENTATION TECHNIQUE

### 1. Introduction à jQuery

**jQuery** est une bibliothèque JavaScript rapide, légère et riche en fonctionnalités. Elle simplifie la manipulation du DOM, la gestion des événements, les animations et les requêtes AJAX.

**Slogan** : *"Write less, do more"* (Écrivez moins, faites plus)

### 2. Installation

jQuery est intégré via CDN dans toutes les pages HTML :

```html
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
```

**Avantages du CDN** :
- Pas besoin de télécharger le fichier
- Mise en cache par les navigateurs
- Chargement parallèle avec d'autres ressources

### 3. Syntaxe de Base

```javascript
$(document).ready(function() {
    // Code exécuté quand le DOM est prêt
});

// Équivalent court
$(function() {
    // Code...
});
```

### 4. Sélecteurs jQuery

jQuery utilise des sélecteurs CSS pour cibler les éléments :

```javascript
// Par ID
$('#monId')

// Par classe
$('.maClasse')

// Par balise
$('div')

// Sélecteurs avancés
$('div.classe')           // div avec la classe
$('input[type="text"]')   // input de type text
$('.parent > .enfant')    // enfant direct
$('.element:first')       // premier élément
```

### 5. Manipulation du DOM

#### 5.1 Lecture/Modification de Contenu

```javascript
// Lire le texte
const texte = $('#element').text();

// Modifier le texte
$('#element').text('Nouveau texte');

// Lire/modifier le HTML
$('#element').html('<p>Nouveau HTML</p>');

// Lire/modifier la valeur d'un input
const valeur = $('#input').val();
$('#input').val('Nouvelle valeur');
```

**Exemple dans GameStore** (main.js) :
```javascript
function updateCartCount(cart) {
    const count = cart.length;
    $('#cart-count, #cart-count-sidebar').text(count).fadeIn(300);
}
```

#### 5.2 Manipulation des Attributs

```javascript
// Lire un attribut
const src = $('#image').attr('src');

// Modifier un attribut
$('#image').attr('src', 'nouvelle-image.jpg');

// Supprimer un attribut
$('#element').removeAttr('disabled');

// Data attributes
$('#element').data('id', 123);
const id = $('#element').data('id');
```

**Exemple dans GameStore** (platform.js) :
```javascript
const gameId = $(this).data('game-id');
$('#game-image').attr('src', game.image);
```

#### 5.3 Manipulation des Classes CSS

```javascript
// Ajouter une classe
$('#element').addClass('active');

// Retirer une classe
$('#element').removeClass('active');

// Basculer une classe (toggle)
$('#element').toggleClass('active');

// Vérifier si une classe existe
if ($('#element').hasClass('active')) {
    // ...
}
```

**Exemple dans GameStore** (main.js) :
```javascript
function initTheme() {
    $('body').toggleClass('light-theme');
    
    if ($('body').hasClass('light-theme')) {
        localStorage.setItem('theme', 'light');
        $('#theme-toggle').text('☀️');
    }
}
```

### 6. Événements jQuery

jQuery simplifie la gestion des événements :

```javascript
// Click
$('#bouton').on('click', function() {
    alert('Bouton cliqué !');
});

// Hover (mouseenter + mouseleave)
$('#element').hover(
    function() {
        // Survol
        $(this).addClass('hover');
    },
    function() {
        // Sortie
        $(this).removeClass('hover');
    }
);

// Submit de formulaire
$('#form').on('submit', function(e) {
    e.preventDefault(); // Empêcher la soumission par défaut
    // Traitement...
});

// Keyup (saisie clavier)
$('#input').on('keyup', function() {
    const valeur = $(this).val();
    // Traitement...
});

// Change (changement de valeur)
$('#select').on('change', function() {
    const valeur = $(this).val();
    // Traitement...
});
```

**Exemple dans GameStore** (platform.js) :
```javascript
// Recherche en temps réel avec debounce
$('#search-input').on('keyup', debounce(function() {
    currentSearch = $(this).val().trim();
    filterAndDisplayGames();
}, 300));

// Filtrage par catégorie
$('.category-link').on('click', function(e) {
    e.preventDefault();
    $('.category-link').removeClass('active');
    $(this).addClass('active');
    currentCategory = $(this).data('category');
    filterAndDisplayGames();
});
```

### 7. Animations jQuery

jQuery offre des effets visuels prêts à l'emploi :

#### 7.1 Effets de Base

```javascript
// FadeIn / FadeOut
$('#element').fadeIn(500);      // Apparition en 500ms
$('#element').fadeOut(500);     // Disparition
$('#element').fadeToggle(500);  // Basculer

// Show / Hide
$('#element').show();
$('#element').hide();
$('#element').toggle();

// SlideDown / SlideUp
$('#element').slideDown(500);
$('#element').slideUp(500);
$('#element').slideToggle(500);
```

**Exemple dans GameStore** (inscription.html) :
```javascript
function showNotification(message, type) {
    const notification = $('#notification');
    notification
        .removeClass('notification-success notification-error')
        .addClass('notification-' + type)
        .html(message)
        .fadeIn(300);
    
    setTimeout(function() {
        notification.fadeOut(300);
    }, 5000);
}
```

#### 7.2 Animations Personnalisées

```javascript
// .animate() permet d'animer n'importe quelle propriété CSS numérique
$('#element').animate({
    width: '500px',
    height: '300px',
    opacity: 0.5,
    marginLeft: '50px'
}, 1000); // Durée en millisecondes
```

**Exemple dans GameStore** (game-detail.js) - Barre de progression :
```javascript
function installGame() {
    let progress = 0;
    const intervalTime = 50;
    const increment = (100 / (5000 / intervalTime));
    
    const progressInterval = setInterval(function() {
        progress += increment;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            completeInstallation();
        }
        
        // Animation de la barre avec jQuery .animate()
        $('#progress-fill').animate({
            width: progress + '%'
        }, intervalTime);
        
        $('#progress-percent').text(Math.floor(progress) + '%');
    }, intervalTime);
}
```

#### 7.3 Effets jQuery UI

Bien que non inclus dans le projet, jQuery UI offre des effets avancés :

```javascript
// Bounce, Shake, Highlight, etc.
$('#element').effect('bounce', {times: 3}, 500);
$('#element').effect('shake');
$('#element').effect('highlight', {color: '#ff0000'}, 1000);
```

### 8. AJAX avec jQuery

AJAX (Asynchronous JavaScript And XML) permet de communiquer avec le serveur sans recharger la page.

#### 8.1 Syntaxe de Base

```javascript
$.ajax({
    url: 'chemin/vers/api.php',
    method: 'POST',
    data: {
        action: 'login',
        email: 'user@example.com',
        password: '123456'
    },
    dataType: 'json',
    success: function(response) {
        console.log('Succès :', response);
    },
    error: function(xhr, status, error) {
        console.error('Erreur :', error);
    }
});
```

#### 8.2 Méthodes Raccourcies

```javascript
// GET
$.get('api.php', {action: 'get_games'}, function(response) {
    console.log(response);
});

// POST
$.post('api.php', {action: 'login', email: 'user@mail.com'}, function(response) {
    console.log(response);
});

// Charger du JSON
$.getJSON('data/games.json', function(data) {
    console.log(data);
});
```

**Exemple dans GameStore** (platform.js) - Charger les jeux :
```javascript
function loadGames() {
    showLoading();
    
    $.ajax({
        url: 'php/api.php',
        method: 'GET',
        data: { action: 'get_games' },
        dataType: 'json',
        success: function(response) {
            hideLoading();
            
            if (response.success && response.games) {
                allGames = response.games;
                displayGames(allGames);
            } else {
                showNotification('❌ Erreur lors du chargement des jeux', 'error');
            }
        },
        error: function() {
            hideLoading();
            showNotification('❌ Erreur de connexion au serveur', 'error');
        }
    });
}
```

**Exemple dans GameStore** (connexion.html) - Authentification :
```javascript
$('#loginForm').on('submit', function(e) {
    e.preventDefault();
    
    const email = $('#email').val().trim();
    const password = $('#password').val();
    const remember = $('#remember').is(':checked');

    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'login',
            email: email,
            password: password,
            remember: remember.toString()
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                showNotification('✅ Connexion réussie !', 'success');
                setTimeout(function() {
                    window.location.href = 'plateforme.html';
                }, 1000);
            } else {
                showNotification('❌ ' + response.error, 'error');
            }
        },
        error: function(xhr) {
            const response = xhr.responseJSON || {};
            showNotification('❌ ' + (response.error || 'Erreur'), 'error');
        }
    });
});
```

### 9. Parcours et Manipulation de Collections

```javascript
// Each - Itérer sur une collection
$('.items').each(function(index, element) {
    console.log(index, $(element).text());
});

// Map - Transformer une collection
const ids = $('.items').map(function() {
    return $(this).data('id');
}).get(); // .get() convertit en array JavaScript

// Filter - Filtrer une collection
const actifs = $('.items').filter('.active');
```

**Exemple dans GameStore** (platform.js) :
```javascript
function displayGames(games) {
    const gamesGrid = $('#games-grid');
    gamesGrid.empty();
    
    games.forEach((game, index) => {
        const card = createGameCard(game);
        card.hide();
        gamesGrid.append(card);
        // Animation progressive
        card.delay(index * 50).fadeIn(400);
    });
}
```

### 10. Fonctions Utilitaires jQuery

```javascript
// $.trim() - Supprimer les espaces
const texte = $.trim('  hello  '); // 'hello'

// $.isArray() - Vérifier si c'est un array
$.isArray([1, 2, 3]); // true

// $.extend() - Fusionner des objets
const obj1 = {a: 1};
const obj2 = {b: 2};
const merged = $.extend(obj1, obj2); // {a: 1, b: 2}

// $.param() - Convertir un objet en query string
const obj = {name: 'John', age: 30};
$.param(obj); // 'name=John&age=30'
```

### 11. Avantages de jQuery

✅ **Syntaxe Simplifiée** : Moins de code que JavaScript pur  
✅ **Compatibilité Cross-Browser** : Fonctionne sur tous les navigateurs  
✅ **Riche en Fonctionnalités** : DOM, événements, AJAX, animations  
✅ **Grande Communauté** : Documentation abondante, plugins nombreux  
✅ **Courbe d'Apprentissage Douce** : Facile pour les débutants  
✅ **Performance** : Optimisé pour les opérations courantes

### 12. Inconvénients de jQuery

❌ **Poids** : ~30 KB (minifié + gzippé), peut être lourd pour de petits projets  
❌ **Performance** : JavaScript moderne (vanilla JS) est plus rapide  
❌ **Moins Pertinent Aujourd'hui** : Les frameworks modernes (React, Vue, Angular) sont plus populaires  
❌ **Manipulation du DOM** : Approche impérative vs déclarative (frameworks)  
❌ **Pas de Structure** : Pas d'architecture imposée pour les grandes applications

### 13. Code jQuery Utilisé dans GameStore

Voici un récapitulatif des principales utilisations de jQuery dans l'application :

#### Sélecteurs
```javascript
$('#element')              // ID
$('.classe')               // Classe
$('div')                   // Balise
$('[data-id="123"]')       // Attribut
```

#### Manipulation DOM
```javascript
$('#title').text('Nouveau titre');
$('#content').html('<p>HTML</p>');
$('#input').val('Valeur');
$('#img').attr('src', 'image.jpg');
```

#### Événements
```javascript
$('#btn').on('click', function() { });
$('#form').on('submit', function(e) { e.preventDefault(); });
$('#input').on('keyup', function() { });
$('.card').hover(function() { }, function() { });
```

#### Animations
```javascript
$('#element').fadeIn(500);
$('#element').fadeOut(500);
$('#element').slideToggle(300);
$('#progress').animate({width: '100%'}, 1000);
```

#### AJAX
```javascript
$.ajax({
    url: 'api.php',
    method: 'POST',
    data: {action: 'get_data'},
    dataType: 'json',
    success: function(response) { },
    error: function() { }
});
```

#### Classes CSS
```javascript
$('#element').addClass('active');
$('#element').removeClass('active');
$('#element').toggleClass('active');
```

---

## 🔐 PHP - DOCUMENTATION TECHNIQUE

### 1. Introduction au PHP

**PHP** (Hypertext Preprocessor) est un langage de script côté serveur, principalement utilisé pour le développement web. Il permet de générer du contenu dynamique, gérer des bases de données, et créer des APIs.

**Version utilisée** : PHP 7.4+

### 2. Sessions PHP

Les sessions permettent de stocker des informations sur l'utilisateur entre différentes pages.

#### 2.1 Démarrer une Session

```php
<?php
session_start();
```

**Important** : `session_start()` doit être appelé avant tout envoi de contenu HTML.

#### 2.2 Stocker des Données en Session

```php
$_SESSION['user_id'] = 123;
$_SESSION['user_name'] = 'John Doe';
$_SESSION['logged_in'] = true;
```

#### 2.3 Lire des Données de Session

```php
if (isset($_SESSION['user_id'])) {
    $userId = $_SESSION['user_id'];
    echo "Utilisateur connecté : ID $userId";
}
```

#### 2.4 Vérifier si une Session Existe

```php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
```

#### 2.5 Détruire une Session

```php
// Supprimer toutes les variables de session
session_unset();

// Détruire la session
session_destroy();
```

**Exemple dans GameStore** (auth.php) :
```php
function loginUser($email, $password, $rememberMe = false) {
    // ... vérifications ...
    
    // Créer la session
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['logged_in'] = true;
    
    return ['success' => true, 'user' => $user];
}

function isLoggedIn() {
    return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
}
```

### 3. Cookies PHP

Les cookies sont des petits fichiers stockés sur l'ordinateur de l'utilisateur.

#### 3.1 Créer un Cookie

```php
setcookie(
    'nom_cookie',           // Nom
    'valeur',               // Valeur
    time() + (30 * 24 * 60 * 60),  // Expiration (30 jours)
    '/',                    // Chemin
    '',                     // Domaine
    false,                  // Secure (HTTPS uniquement)
    true                    // HttpOnly (protection XSS)
);
```

#### 3.2 Lire un Cookie

```php
if (isset($_COOKIE['nom_cookie'])) {
    $valeur = $_COOKIE['nom_cookie'];
}
```

#### 3.3 Supprimer un Cookie

```php
setcookie('nom_cookie', '', time() - 3600, '/');
```

**Exemple dans GameStore** (auth.php) - "Se souvenir de moi" :
```php
if ($rememberMe) {
    // Générer un token sécurisé
    $token = bin2hex(random_bytes(32));
    
    // Créer le cookie (30 jours)
    setcookie('remember_token', $token, time() + (30 * 24 * 60 * 60), '/', '', false, true);
    setcookie('user_id', $user['id'], time() + (30 * 24 * 60 * 60), '/', '', false, true);
    
    // Sauvegarder le token dans la base de données
    $user['remember_token'] = $token;
    saveUsers($users);
}

// Vérifier le cookie à chaque chargement de page
if (isset($_COOKIE['remember_token']) && isset($_COOKIE['user_id'])) {
    $users = loadUsers();
    foreach ($users as $user) {
        if ($user['id'] === $_COOKIE['user_id'] && 
            isset($user['remember_token']) && 
            $user['remember_token'] === $_COOKIE['remember_token']) {
            
            // Restaurer la session
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['logged_in'] = true;
        }
    }
}
```

### 4. Gestion des Erreurs en PHP

#### 4.1 Erreurs PHP 5 - Try/Catch avec Exception

```php
try {
    // Code qui peut lever une exception
    if (!file_exists('fichier.txt')) {
        throw new Exception('Fichier introuvable');
    }
    
    $content = file_get_contents('fichier.txt');
    
} catch (Exception $e) {
    echo 'Erreur : ' . $e->getMessage();
    echo 'Fichier : ' . $e->getFile();
    echo 'Ligne : ' . $e->getLine();
}
```

#### 4.2 PHP 7+ - Throwable

PHP 7 introduit `Throwable`, une interface de base pour `Exception` et `Error`.

```php
try {
    // Code...
    riskyFunction();
    
} catch (Throwable $t) {
    // Capture TOUTES les exceptions et erreurs
    echo 'Erreur : ' . $t->getMessage();
}
```

**Hiérarchie** :
```
Throwable
├── Exception
│   ├── RuntimeException
│   ├── LogicException
│   └── ...
└── Error
    ├── ParseError
    ├── TypeError
    └── ...
```

#### 4.3 Exceptions Personnalisées

```php
class GameStoreException extends Exception {
    private $errorCode;
    
    public function __construct($message, $code = 0, $errorCode = 'GENERAL_ERROR', Throwable $previous = null) {
        parent::__construct($message, $code, $previous);
        $this->errorCode = $errorCode;
    }
    
    public function getErrorCode() {
        return $this->errorCode;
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

**Exemple dans GameStore** (error_handler.php) :
```php
// Gestionnaire global d'exceptions
function globalExceptionHandler(Throwable $exception) {
    $response = [
        'success' => false,
        'error' => $exception->getMessage(),
        'type' => get_class($exception),
        'file' => $exception->getFile(),
        'line' => $exception->getLine()
    ];
    
    // Log de l'erreur
    error_log(sprintf(
        "[%s] %s: %s in %s:%d",
        date('Y-m-d H:i:s'),
        get_class($exception),
        $exception->getMessage(),
        $exception->getFile(),
        $exception->getLine()
    ));
    
    // Réponse JSON pour AJAX
    if (isset($_SERVER['HTTP_X_REQUESTED_WITH'])) {
        header('Content-Type: application/json');
        echo json_encode($response);
    }
    
    exit;
}

// Enregistrer le gestionnaire
set_exception_handler('globalExceptionHandler');
```

#### 4.4 Convertir les Erreurs en Exceptions

```php
function globalErrorHandler($errno, $errstr, $errfile, $errline) {
    // Convertir les erreurs PHP en exceptions
    throw new ErrorException($errstr, 0, $errno, $errfile, $errline);
}

set_error_handler('globalErrorHandler');
```

#### 4.5 Fonction Helper pour Try/Catch

```php
function handleError($callback, $errorMessage = "Une erreur est survenue") {
    try {
        return $callback();
    } catch (GameStoreException $e) {
        return [
            'success' => false,
            'error' => $e->getMessage(),
            'errorCode' => $e->getErrorCode()
        ];
    } catch (Throwable $e) {
        return [
            'success' => false,
            'error' => $errorMessage,
            'details' => $e->getMessage()
        ];
    }
}
```

**Utilisation dans GameStore** (auth.php) :
```php
function registerUser($name, $email, $password) {
    return handleError(function() use ($name, $email, $password) {
        // Validation
        if (empty($name) || empty($email) || empty($password)) {
            throw new GameStoreException(
                "Tous les champs sont requis",
                400,
                'MISSING_FIELDS'
            );
        }
        
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new GameStoreException(
                "Email invalide",
                400,
                'INVALID_EMAIL'
            );
        }
        
        // ... suite du code ...
        
        return [
            'success' => true,
            'user' => $newUser
        ];
    }, "Erreur lors de l'inscription");
}
```

### 5. Logging des Erreurs

```php
function logError($message, $context = []) {
    $logFile = __DIR__ . '/../../logs/error.log';
    $logDir = dirname($logFile);
    
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $contextStr = !empty($context) ? json_encode($context) : '';
    $logMessage = "[$timestamp] $message $contextStr" . PHP_EOL;
    
    file_put_contents($logFile, $logMessage, FILE_APPEND);
}

// Utilisation
logError("Erreur de connexion", ['user_id' => 123, 'ip' => $_SERVER['REMOTE_ADDR']]);
```

### 6. Avantages de la Gestion des Erreurs

✅ **Fiabilité** : L'application ne plante pas en cas d'erreur  
✅ **Debugging** : Messages d'erreur clairs pour les développeurs  
✅ **Sécurité** : Ne pas exposer d'informations sensibles aux utilisateurs  
✅ **Maintenance** : Logs pour identifier les problèmes  
✅ **Expérience Utilisateur** : Messages d'erreur conviviaux

### 7. Comparaison : PHP 5 vs PHP 7+

| Fonctionnalité | PHP 5 | PHP 7+ |
|----------------|-------|--------|
| Gestion des erreurs | `Exception` uniquement | `Throwable` (Exception + Error) |
| Typage | Faible | Fort (type hints) |
| Performance | Baseline | 2x plus rapide |
| Return type | Non | Oui |
| Null coalescing | Non | Oui (`??`) |
| Spaceship operator | Non | Oui (`<=>`) |

**Exemple PHP 7** :
```php
function getUser(int $id): ?array {
    $user = findUserById($id);
    return $user ?? null;
}
```

### 8. Code PHP Utilisé dans GameStore

#### Structure de l'API (api.php)
```php
<?php
header('Content-Type: application/json');
require_once __DIR__ . '/auth/auth.php';
require_once __DIR__ . '/functions/functions.php';

$action = $_POST['action'] ?? $_GET['action'] ?? '';

try {
    switch ($action) {
        case 'login':
            $result = loginUser($_POST['email'], $_POST['password'], $_POST['remember'] === 'true');
            jsonResponse($result);
            break;
            
        case 'register':
            $result = registerUser($_POST['name'], $_POST['email'], $_POST['password']);
            jsonResponse($result);
            break;
            
        // ... autres actions ...
            
        default:
            throw new GameStoreException("Action non reconnue", 400, 'INVALID_ACTION');
    }
    
} catch (GameStoreException $e) {
    jsonResponse($e->toArray(), 400);
} catch (Throwable $e) {
    jsonResponse([
        'success' => false,
        'error' => 'Erreur serveur',
        'message' => $e->getMessage()
    ], 500);
}
```

#### Système d'Authentification
```php
// Inscription
function registerUser($name, $email, $password) {
    // Hashage du mot de passe
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    $newUser = [
        'id' => uniqid('user_', true),
        'name' => htmlspecialchars($name),
        'email' => $email,
        'password' => $hashedPassword,
        'created_at' => date('Y-m-d H:i:s')
    ];
    
    // Sauvegarder
    saveUsers($users);
    
    return ['success' => true, 'user' => $newUser];
}

// Connexion
function loginUser($email, $password, $rememberMe) {
    foreach ($users as $user) {
        if ($user['email'] === $email) {
            // Vérifier le mot de passe
            if (password_verify($password, $user['password'])) {
                // Créer la session
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['logged_in'] = true;
                
                // Cookie si "se souvenir"
                if ($rememberMe) {
                    $token = bin2hex(random_bytes(32));
                    setcookie('remember_token', $token, time() + (30 * 86400), '/', '', false, true);
                }
                
                return ['success' => true, 'user' => $user];
            }
        }
    }
    
    throw new GameStoreException("Email ou mot de passe incorrect", 401, 'INVALID_CREDENTIALS');
}
```

---

## 🚀 FONCTIONNALITÉS IMPLÉMENTÉES

### 1. Authentification
- ✅ Inscription avec validation
- ✅ Connexion avec sessions
- ✅ "Se souvenir de moi" (cookies)
- ✅ Déconnexion
- ✅ Protection des pages

### 2. Catalogue de Jeux
- ✅ 20 jeux avec détails complets
- ✅ Recherche en temps réel
- ✅ Filtrage par catégorie (11 catégories)
- ✅ Tri (A-Z, année, popularité, prix)
- ✅ Cartes animées au survol

### 3. Panier et Wishlist
- ✅ Ajouter/retirer du panier
- ✅ Ajouter/retirer de la wishlist
- ✅ Compteurs animés
- ✅ Modals avec animations

### 4. Installation de Jeux
- ✅ Barre de progression 0-100%
- ✅ Animation jQuery .animate()
- ✅ Sauvegarde dans la session
- ✅ Transfert vers "Mes Jeux"

### 5. Page de Détails
- ✅ Informations complètes
- ✅ Vidéo intégrée (YouTube)
- ✅ Système de notation
- ✅ Configuration requise

### 6. Profil Utilisateur
- ✅ Photo de profil personnalisée
- ✅ Statistiques (jeux, wishlist, panier)
- ✅ Achievements débloquables
- ✅ Édition du profil
- ✅ Jeux récents

### 7. Mini-Jeux (5)
- ✅ Tic-Tac-Toe
- ✅ Snake avec scores
- ✅ Memory
- ✅ Flappy Bird
- ✅ Pierre-Feuille-Ciseaux

### 8. Interface Utilisateur
- ✅ Mode sombre / Mode clair
- ✅ Design inspiré de Steam
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Animations fluides
- ✅ Notifications toast

### 9. Backend PHP
- ✅ API REST complète
- ✅ Gestion des erreurs (try/catch/Throwable)
- ✅ Sessions et cookies
- ✅ Système de fichiers JSON
- ✅ Validation des données
- ✅ Sécurité (htmlspecialchars, password_hash)

---

## 📥 INSTALLATION ET CONFIGURATION

### Prérequis

- **Serveur Web** : Apache, Nginx, ou serveur PHP intégré
- **PHP** : Version 7.4 ou supérieure
- **Navigateur** : Chrome, Firefox, Safari, Edge (version récente)

### Installation

1. **Cloner ou télécharger le projet**
   ```bash
   git clone https://github.com/votre-repo/gamestore.git
   cd gamestore
   ```

2. **Configurer le serveur**

   **Option A : Serveur PHP intégré (développement)**
   ```bash
   php -S localhost:8000
   ```

   **Option B : XAMPP/WAMP/MAMP**
   - Placer le dossier dans `htdocs` (XAMPP) ou `www` (WAMP)
   - Accéder via `http://localhost/projetpaweb`

3. **Vérifier les permissions**
   ```bash
   chmod 755 data/
   chmod 644 data/*.json
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:8000/index.html
   ```

### Structure des Données

Les données sont stockées dans des fichiers JSON :

**data/games.json** : Liste des jeux
**data/users.json** : Base d'utilisateurs (créé automatiquement)

---

## 📖 GUIDE D'UTILISATION

### Pour l'Utilisateur

1. **Inscription**
   - Aller sur `inscription.html`
   - Remplir le formulaire (nom, email, mot de passe)
   - Cliquer sur "S'inscrire"

2. **Connexion**
   - Aller sur `connexion.html`
   - Entrer email et mot de passe
   - Cocher "Se souvenir de moi" (optionnel)

3. **Parcourir les Jeux**
   - Sur la page plateforme
   - Utiliser la recherche
   - Filtrer par catégorie
   - Trier les résultats

4. **Installer un Jeu**
   - Cliquer sur un jeu
   - Cliquer sur "Installer"
   - Observer la barre de progression
   - Le jeu apparaît dans "Mes Jeux"

5. **Jouer aux Mini-Jeux**
   - Aller dans "Ma Bibliothèque"
   - Onglet "Mini-Jeux"
   - Choisir un jeu et cliquer sur "Jouer"

### Pour le Développeur

#### Ajouter un Nouveau Jeu

Éditer `data/games.json` :
```json
{
  "id": 21,
  "title": "Nouveau Jeu",
  "category": "Action",
  "description": "Description...",
  "price": 49.99,
  "year": 2024,
  "popularity": 85,
  "image": "https://...",
  "video": "https://youtube.com/embed/...",
  "developer": "Studio",
  "size": "50 GB",
  "rating": 4.5
}
```

#### Personnaliser le Thème

Éditer `assets/css/style.css` - Variables CSS :
```css
:root {
    --bg-primary: #1b2838;
    --accent-primary: #1a9fff;
    /* ... */
}
```

#### Ajouter une Nouvelle Action API

Dans `php/api.php` :
```php
case 'nouvelle_action':
    // Traitement
    $result = maFonction($_POST['param']);
    jsonResponse($result);
    break;
```

---

## 🎓 CONCLUSION

Ce projet démontre une maîtrise complète des technologies web modernes :

### Compétences jQuery
- ✅ Manipulation du DOM
- ✅ Gestion des événements
- ✅ Animations et effets
- ✅ AJAX et communication serveur
- ✅ Parcours de collections

### Compétences PHP
- ✅ Sessions et cookies
- ✅ Gestion des erreurs (try/catch/Throwable)
- ✅ API REST
- ✅ Sécurité (validation, sanitization, hashing)
- ✅ Architecture modulaire

### Bonnes Pratiques
- ✅ Code structuré et commenté
- ✅ Séparation des préoccupations
- ✅ Gestion des erreurs robuste
- ✅ Interface utilisateur intuitive
- ✅ Responsive design

---

**Projet réalisé par :** [Votre Nom]  
**Date :** Novembre 2025  
**Technologies :** HTML5, CSS3, jQuery 3.6.0, PHP 7.4+

---

© 2025 GameStore - Tous droits réservés
