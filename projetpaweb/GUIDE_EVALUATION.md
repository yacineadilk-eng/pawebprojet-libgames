# 👨‍🏫 GUIDE D'ÉVALUATION POUR LE PROFESSEUR

**Projet** : GameStore - Application Web inspirée de Steam  
**Étudiant** : [Votre Nom]  
**Date** : Novembre 2025  
**Technologies** : jQuery 3.6.0 + PHP 7.4+

---

## 📋 CHECKLIST D'ÉVALUATION RAPIDE

### ✅ Partie jQuery (40 points)

| Critère | Fichier(s) | Points | Validé |
|---------|-----------|--------|---------|
| **Sélecteurs jQuery** | `platform.js`, `main.js` | /5 | ☐ |
| **Manipulation DOM** | `platform.js`, `game-detail.js` | /5 | ☐ |
| **Événements** | Tous les fichiers JS | /5 | ☐ |
| **Animations** | `main.js`, `platform.js`, `game-detail.js` | /10 | ☐ |
| **AJAX** | `platform.js`, `connexion.html`, `inscription.html` | /10 | ☐ |
| **Documentation jQuery** | `DOCUMENTATION.md` section jQuery | /5 | ☐ |

### ✅ Partie PHP (40 points)

| Critère | Fichier(s) | Points | Validé |
|---------|-----------|--------|---------|
| **Sessions PHP** | `auth.php`, `api.php` | /10 | ☐ |
| **Cookies PHP** | `auth.php` (remember me) | /10 | ☐ |
| **Try/Catch** | `error_handler.php`, `auth.php` | /10 | ☐ |
| **Throwable PHP7+** | `error_handler.php` | /5 | ☐ |
| **Documentation PHP** | `DOCUMENTATION.md` section PHP | /5 | ☐ |

### ✅ Projet Global (20 points)

| Critère | Fichier(s) | Points | Validé |
|---------|-----------|--------|---------|
| **Architecture** | Structure des dossiers | /5 | ☐ |
| **Fonctionnalités** | Application complète | /5 | ☐ |
| **Code Quality** | Tous les fichiers | /5 | ☐ |
| **Documentation** | README, DOCUMENTATION, INSTALLATION | /5 | ☐ |

**Total** : /100 points

---

## 🎯 GRILLE D'ÉVALUATION DÉTAILLÉE

### 1. jQuery (40 points)

#### A. Sélecteurs jQuery (/5)

**À vérifier** : `assets/js/platform.js` lignes 50-100

```javascript
// Sélecteurs par ID
$('#search-input')
$('#games-grid')
$('#cart-count')

// Sélecteurs par classe
$('.category-link')
$('.game-card')
$('.notification')

// Sélecteurs d'attributs
$('[data-game-id]')
$('[data-category]')
```

**Critères** :
- ✅ Utilisation variée des sélecteurs (ID, classe, attribut)
- ✅ Sélection efficace des éléments
- ✅ Pas de duplication inutile

**Points** : /5

---

#### B. Manipulation du DOM (/5)

**À vérifier** : `assets/js/platform.js` fonction `displayGames()`

```javascript
// .text() - Modifier le texte
$('#cart-count').text(count);

// .html() - Modifier le HTML
gamesGrid.html('<p>Aucun jeu trouvé</p>');

// .val() - Lire/modifier la valeur
const search = $('#search-input').val();

// .attr() - Modifier les attributs
$('#game-image').attr('src', game.image);

// .append() - Ajouter du contenu
gamesGrid.append(card);
```

**Critères** :
- ✅ Utilisation de .text(), .html(), .val()
- ✅ Manipulation des attributs (.attr())
- ✅ Ajout/suppression d'éléments

**Points** : /5

---

#### C. Gestion des Événements (/5)

**À vérifier** : `assets/js/platform.js` lignes 200-300

```javascript
// Click
$('#btn').on('click', function() { });

// Submit
$('#form').on('submit', function(e) {
    e.preventDefault();
});

// Keyup (recherche)
$('#search-input').on('keyup', debounce(function() {
    // Recherche en temps réel
}, 300));

// Change
$('#sort-select').on('change', function() {
    // Tri des jeux
});

// Hover
$('.game-card').hover(function() { }, function() { });
```

**Critères** :
- ✅ Multiples types d'événements (click, submit, keyup)
- ✅ Utilisation de e.preventDefault()
- ✅ Gestion correcte du contexte (this)
- ✅ Debouncing pour la recherche

**Points** : /5

---

#### D. Animations jQuery (/10) ⭐ IMPORTANT

**À vérifier** : 
1. `assets/js/game-detail.js` fonction `installGame()` (animation de barre de progression)
2. `assets/js/main.js` fonction `showNotification()`
3. `assets/js/platform.js` fonction `displayGames()`

**Animations implémentées** :

```javascript
// 1. FadeIn / FadeOut
$('#notification').fadeIn(300);
setTimeout(() => {
    $('#notification').fadeOut(300);
}, 5000);

// 2. SlideToggle
$('#categories-section').slideToggle(300);

// 3. Animate (TRÈS IMPORTANT - barre de progression)
$('#progress-fill').animate({
    width: progress + '%'
}, intervalTime);

// 4. Delay + FadeIn (cartes de jeux)
card.delay(index * 50).fadeIn(400);

// 5. Effect (shake, bounce) - si utilisé
$('#element').effect('shake');
```

**Critères principaux** :
- ✅ `.animate()` utilisé pour la barre de progression (0-100%) ⭐
- ✅ FadeIn/FadeOut pour les notifications
- ✅ SlideToggle pour les menus
- ✅ Animations chaînées (delay + fadeIn)
- ✅ Durées appropriées (300-500ms)

**Points** : /10 (dont 5 points pour `.animate()` de la barre de progression)

---

#### E. AJAX avec jQuery (/10) ⭐ IMPORTANT

**À vérifier** :
1. `inscription.html` ligne 150 - Inscription
2. `connexion.html` ligne 120 - Connexion
3. `assets/js/platform.js` fonction `loadGames()` - Chargement des jeux

**Exemples d'utilisation** :

```javascript
// 1. Inscription (inscription.html)
$.ajax({
    url: 'php/api.php',
    method: 'POST',
    data: {
        action: 'register',
        name: name,
        email: email,
        password: password
    },
    dataType: 'json',
    success: function(response) {
        if (response.success) {
            showNotification('✅ Inscription réussie !', 'success');
            window.location.href = 'connexion.html';
        }
    },
    error: function(xhr) {
        showNotification('❌ Erreur', 'error');
    }
});

// 2. Connexion (connexion.html)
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
    success: function(response) { },
    error: function(xhr) { }
});

// 3. Chargement des jeux (platform.js)
$.ajax({
    url: 'php/api.php',
    method: 'GET',
    data: { action: 'get_games' },
    dataType: 'json',
    success: function(response) {
        allGames = response.games;
        displayGames(allGames);
    },
    error: function() {
        showNotification('❌ Erreur de connexion', 'error');
    }
});
```

**Critères** :
- ✅ Requêtes GET et POST
- ✅ Envoi de données (data)
- ✅ Traitement des réponses JSON (dataType: 'json')
- ✅ Gestion des erreurs (error callback)
- ✅ Utilisation dans plusieurs contextes (login, register, load data)

**Points** : /10

---

#### F. Documentation jQuery (/5)

**À vérifier** : `DOCUMENTATION.md` lignes 1-2000

**Sections à évaluer** :
- ✅ Introduction à jQuery
- ✅ Installation et syntaxe
- ✅ Sélecteurs expliqués
- ✅ Manipulation DOM expliquée
- ✅ Événements expliqués
- ✅ Animations expliquées avec exemples
- ✅ AJAX expliqué avec exemples
- ✅ Avantages et inconvénients
- ✅ Exemples de code tirés du projet

**Critères** :
- ✅ Exhaustivité (toutes les sections présentes)
- ✅ Clarté des explications
- ✅ Exemples concrets du projet
- ✅ Code commenté

**Points** : /5

---

### 2. PHP (40 points)

#### A. Sessions PHP (/10) ⭐ IMPORTANT

**À vérifier** : `php/auth/auth.php`

**Démarrage de session** :
```php
// Ligne 3-6
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
```

**Création de session (loginUser)** :
```php
// Ligne 50-60
$_SESSION['user_id'] = $user['id'];
$_SESSION['user_name'] = $user['name'];
$_SESSION['user_email'] = $user['email'];
$_SESSION['logged_in'] = true;
```

**Lecture de session (isLoggedIn)** :
```php
// Ligne 80-85
function isLoggedIn() {
    return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
}
```

**Destruction de session (logoutUser)** :
```php
// Ligne 90-100
function logoutUser() {
    session_unset();
    session_destroy();
    setcookie('remember_token', '', time() - 3600, '/');
}
```

**Critères** :
- ✅ session_start() correctement placé
- ✅ Création de variables de session ($_SESSION)
- ✅ Lecture des variables de session
- ✅ Vérification de l'existence (isset)
- ✅ Destruction de session (session_destroy)

**Points** : /10

---

#### B. Cookies PHP (/10) ⭐ IMPORTANT

**À vérifier** : `php/auth/auth.php` fonction `loginUser()` lignes 60-80

**Création de cookies ("Se souvenir de moi")** :
```php
if ($rememberMe) {
    // Générer un token sécurisé
    $token = bin2hex(random_bytes(32));
    
    // Créer les cookies (30 jours)
    setcookie(
        'remember_token',           // Nom
        $token,                     // Valeur
        time() + (30 * 24 * 60 * 60), // Expiration (30 jours)
        '/',                        // Chemin
        '',                         // Domaine
        false,                      // Secure (HTTPS)
        true                        // HttpOnly (protection XSS)
    );
    
    setcookie('user_id', $user['id'], time() + (30 * 24 * 60 * 60), '/', '', false, true);
    
    // Sauvegarder le token dans les données utilisateur
    $user['remember_token'] = $token;
    saveUsers($users);
}
```

**Lecture de cookies (vérification automatique)** :
```php
// Au chargement de auth.php
if (isset($_COOKIE['remember_token']) && isset($_COOKIE['user_id'])) {
    $users = loadUsers();
    foreach ($users as $user) {
        if ($user['id'] === $_COOKIE['user_id'] && 
            isset($user['remember_token']) && 
            $user['remember_token'] === $_COOKIE['remember_token']) {
            
            // Restaurer la session automatiquement
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['logged_in'] = true;
        }
    }
}
```

**Suppression de cookies** :
```php
// Dans logoutUser()
setcookie('remember_token', '', time() - 3600, '/');
setcookie('user_id', '', time() - 3600, '/');
```

**Critères** :
- ✅ setcookie() avec tous les paramètres corrects
- ✅ Durée d'expiration (30 jours)
- ✅ HttpOnly activé (sécurité)
- ✅ Lecture des cookies ($_COOKIE)
- ✅ Vérification de l'existence (isset)
- ✅ Token sécurisé (random_bytes)
- ✅ Suppression des cookies (time() - 3600)

**Points** : /10

---

#### C. Try/Catch en PHP (/10) ⭐ IMPORTANT

**À vérifier** : 
1. `php/errors/error_handler.php` - Classe GameStoreException
2. `php/auth/auth.php` - Utilisation dans les fonctions

**Classe d'exception personnalisée** :
```php
// error_handler.php lignes 10-30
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

**Utilisation de try/catch** :
```php
// auth.php fonction registerUser
try {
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
    
    // Code...
    
    return ['success' => true, 'user' => $newUser];
    
} catch (GameStoreException $e) {
    return $e->toArray();
} catch (Exception $e) {
    return [
        'success' => false,
        'error' => 'Erreur lors de l\'inscription'
    ];
}
```

**Fonction helper avec try/catch** :
```php
// error_handler.php fonction handleError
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

**Critères** :
- ✅ Classe d'exception personnalisée (extends Exception)
- ✅ Try/catch dans plusieurs fonctions
- ✅ Throw d'exceptions avec messages clairs
- ✅ Catch multiple (GameStoreException + Exception)
- ✅ Retour de réponses structurées
- ✅ Helper function pour try/catch réutilisable

**Points** : /10

---

#### D. Throwable PHP 7+ (/5) ⭐ IMPORTANT

**À vérifier** : `php/errors/error_handler.php` lignes 50-80

**Gestionnaire global avec Throwable** :
```php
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
    
    // Réponse JSON
    header('Content-Type: application/json');
    echo json_encode($response);
    exit;
}

// Enregistrer le gestionnaire
set_exception_handler('globalExceptionHandler');
```

**Différence avec Exception** :
```php
// PHP 5 : Seulement Exception
catch (Exception $e) { }

// PHP 7+ : Throwable (capture Exception ET Error)
catch (Throwable $t) { }

// Hiérarchie PHP 7+ :
// Throwable
//   ├── Exception
//   │   ├── RuntimeException
//   │   ├── LogicException
//   │   └── ...
//   └── Error
//       ├── ParseError
//       ├── TypeError
//       └── ...
```

**Utilisation dans handleError** :
```php
function handleError($callback, $errorMessage = "Une erreur est survenue") {
    try {
        return $callback();
    } catch (GameStoreException $e) {
        // Exception personnalisée
        return $e->toArray();
    } catch (Throwable $e) {  // ⭐ Capture TOUT
        return [
            'success' => false,
            'error' => $errorMessage,
            'details' => $e->getMessage()
        ];
    }
}
```

**Critères** :
- ✅ Type hint `Throwable` dans la signature
- ✅ Utilisation de `set_exception_handler()`
- ✅ Catch de Throwable (pas seulement Exception)
- ✅ Commentaire expliquant la différence PHP 5 vs 7
- ✅ Logging des erreurs

**Points** : /5

---

#### E. Documentation PHP (/5)

**À vérifier** : `DOCUMENTATION.md` lignes 2000-4000

**Sections à évaluer** :
- ✅ Introduction au PHP
- ✅ Sessions PHP expliquées
- ✅ Cookies PHP expliqués
- ✅ Try/Catch en PHP 5 expliqué
- ✅ Throwable en PHP 7+ expliqué
- ✅ Exceptions personnalisées expliquées
- ✅ Gestionnaire global d'erreurs expliqué
- ✅ Exemples de code tirés du projet
- ✅ Comparaison PHP 5 vs PHP 7+

**Critères** :
- ✅ Exhaustivité (toutes les sections présentes)
- ✅ Clarté des explications
- ✅ Exemples concrets du projet
- ✅ Tableau comparatif PHP 5/7

**Points** : /5

---

### 3. Projet Global (20 points)

#### A. Architecture (/5)

**À vérifier** : Structure des dossiers

```
projetpaweb/
├── assets/
│   ├── css/
│   ├── js/
│   └── games/
├── php/
│   ├── auth/
│   ├── functions/
│   └── errors/
└── data/
```

**Critères** :
- ✅ Séparation claire front/back
- ✅ Organisation logique des dossiers
- ✅ Fichiers nommés correctement
- ✅ Pas de fichiers inutiles

**Points** : /5

---

#### B. Fonctionnalités (/5)

**À tester** :
1. ✅ Inscription (validation)
2. ✅ Connexion (sessions)
3. ✅ "Se souvenir de moi" (cookies)
4. ✅ Recherche de jeux (AJAX + jQuery)
5. ✅ Filtrage par catégorie
6. ✅ Panier et wishlist
7. ✅ Installation d'un jeu (barre de progression avec .animate())
8. ✅ Mini-jeux (5)
9. ✅ Profil utilisateur
10. ✅ Thème clair/sombre

**Critères** :
- ✅ Toutes les fonctionnalités demandées présentes
- ✅ Fonctionnalités testées et fonctionnelles
- ✅ Pas de bugs critiques

**Points** : /5

---

#### C. Qualité du Code (/5)

**À vérifier** : Tous les fichiers

**Critères** :
- ✅ Code indenté correctement
- ✅ Noms de variables explicites
- ✅ Commentaires présents
- ✅ Pas de code dupliqué
- ✅ Fonctions courtes et ciblées
- ✅ Sécurité (htmlspecialchars, password_hash)

**Points** : /5

---

#### D. Documentation (/5)

**À vérifier** :
1. `DOCUMENTATION.md` (15 000+ mots)
2. `README.md` (5 000+ mots)
3. `INSTALLATION.md` (2 000+ mots)

**Critères** :
- ✅ Documentation complète et professionnelle
- ✅ Exemples de code présents
- ✅ Guide d'installation clair
- ✅ Explications pédagogiques

**Points** : /5

---

## 🚀 TEST RAPIDE (10 minutes)

### 1. Installation (2 minutes)

```bash
cd c:\Users\yacin\paweb\projetpaweb
php -S localhost:8000
```

Ouvrir `http://localhost:8000/index.html`

---

### 2. Test des Fonctionnalités (5 minutes)

#### Inscription ✅
1. Aller sur `inscription.html`
2. Remplir : John Doe / john@test.com / password123
3. Cliquer "S'inscrire"
4. ✅ Vérifier redirection vers connexion

#### Connexion ✅
1. Se connecter avec john@test.com / password123
2. Cocher "Se souvenir de moi"
3. ✅ Vérifier redirection vers plateforme

#### Recherche en Temps Réel ✅
1. Dans la barre de recherche, taper "cyber"
2. ✅ Vérifier que les résultats se filtrent en temps réel (jQuery keyup + AJAX)

#### Installation avec Barre de Progression ✅ ⭐
1. Cliquer sur un jeu
2. Cliquer "Installer"
3. ✅ Vérifier que la barre passe de 0% à 100% (jQuery .animate())
4. ✅ Vérifier les confetti à la fin

#### Mini-Jeux ✅
1. Aller dans "Ma Bibliothèque"
2. Onglet "Mini-Jeux"
3. Lancer "Tic-Tac-Toe"
4. ✅ Vérifier que le jeu fonctionne

---

### 3. Vérification du Code (3 minutes)

#### jQuery ⭐
- Ouvrir `assets/js/game-detail.js` ligne 100
- ✅ Vérifier `.animate()` pour la barre de progression

#### PHP ⭐
- Ouvrir `php/auth/auth.php` ligne 50
- ✅ Vérifier sessions ($_SESSION)
- Ouvrir `php/auth/auth.php` ligne 70
- ✅ Vérifier cookies (setcookie)
- Ouvrir `php/errors/error_handler.php` ligne 50
- ✅ Vérifier Throwable

---

## 📊 FICHE DE NOTATION

**Nom de l'étudiant** : [Votre Nom]  
**Date d'évaluation** : ___________

| Section | Points | Note |
|---------|--------|------|
| **jQuery** | /40 | ___ |
| - Sélecteurs | /5 | ___ |
| - Manipulation DOM | /5 | ___ |
| - Événements | /5 | ___ |
| - Animations | /10 | ___ |
| - AJAX | /10 | ___ |
| - Documentation | /5 | ___ |
| **PHP** | /40 | ___ |
| - Sessions | /10 | ___ |
| - Cookies | /10 | ___ |
| - Try/Catch | /10 | ___ |
| - Throwable | /5 | ___ |
| - Documentation | /5 | ___ |
| **Projet** | /20 | ___ |
| - Architecture | /5 | ___ |
| - Fonctionnalités | /5 | ___ |
| - Qualité code | /5 | ___ |
| - Documentation | /5 | ___ |
| **TOTAL** | **/100** | **___** |

---

## 💡 POINTS FORTS ATTENDUS

### jQuery
- ✅ Utilisation intensive et variée
- ✅ `.animate()` pour la barre de progression (TRÈS IMPORTANT)
- ✅ AJAX dans plusieurs contextes
- ✅ Animations fluides (fadeIn, slideToggle)

### PHP
- ✅ Sessions correctement implémentées
- ✅ Cookies sécurisés avec token
- ✅ Try/Catch bien structurés
- ✅ Throwable PHP 7+ utilisé

### Projet
- ✅ Application complète et fonctionnelle
- ✅ Code propre et commenté
- ✅ Documentation exhaustive (22 000+ mots)

---

## 📝 COMMENTAIRES DU PROFESSEUR

```
[Espace pour vos commentaires]








```

---

**Signature du professeur** : ___________  
**Date** : ___________

---

<div align="center">

**Merci d'avoir évalué ce projet !**

</div>
