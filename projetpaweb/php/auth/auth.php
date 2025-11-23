<?php
/**
 * Système d'authentification avec sessions et cookies
 * UTILISE MYSQL - PAS DE FICHIER JSON
 */

require_once __DIR__ . '/../errors/error_handler.php';
require_once __DIR__ . '/../config/database.php';

// Configurer la durée de vie de la session (30 jours)
ini_set('session.gc_maxlifetime', 2592000); // 30 jours en secondes
ini_set('session.cookie_lifetime', 2592000); // 30 jours

// Démarrer la session si elle n'est pas déjà démarrée
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => 2592000, // 30 jours
        'path' => '/',
        'domain' => '',
        'secure' => false,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}

/**
 * Charger un utilisateur par email depuis MySQL
 */
function getUserByEmail($email) {
    try {
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);
        return $stmt->fetch();
    } catch (PDOException $e) {
        logError("Erreur getUserByEmail: " . $e->getMessage());
        return false;
    }
}

/**
 * Charger un utilisateur par ID depuis MySQL
 */
function getUserById($userId) {
    try {
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ? LIMIT 1");
        $stmt->execute([$userId]);
        return $stmt->fetch();
    } catch (PDOException $e) {
        logError("Erreur getUserById: " . $e->getMessage());
        return false;
    }
}

/**
 * Charger les jeux installés d'un utilisateur
 */
function getUserInstalledGames($userId) {
    try {
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("SELECT game_id FROM user_games WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    } catch (PDOException $e) {
        logError("Erreur getUserInstalledGames: " . $e->getMessage());
        return [];
    }
}

/**
 * Charger la wishlist d'un utilisateur
 */
function getUserWishlist($userId) {
    try {
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("SELECT game_id FROM wishlist WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    } catch (PDOException $e) {
        logError("Erreur getUserWishlist: " . $e->getMessage());
        return [];
    }
}

/**
 * Charger le panier d'un utilisateur
 */
function getUserCart($userId) {
    try {
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("SELECT game_id FROM cart WHERE user_id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    } catch (PDOException $e) {
        logError("Erreur getUserCart: " . $e->getMessage());
        return [];
    }
}

/**
 * Inscription d'un nouvel utilisateur dans MySQL
 */
function registerUser($name, $email, $password) {
    return handleError(function() use ($name, $email, $password) {
        // Validation des données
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
        
        if (strlen($password) < 6) {
            throw new GameStoreException(
                "Le mot de passe doit contenir au moins 6 caractères",
                400,
                'PASSWORD_TOO_SHORT'
            );
        }
        
        // Vérifier si l'email existe déjà dans MySQL
        if (getUserByEmail($email)) {
            throw new GameStoreException(
                "Cet email est déjà utilisé",
                409,
                'EMAIL_EXISTS'
            );
        }
        
        // Insérer le nouvel utilisateur dans MySQL
        $pdo = getDbConnection();
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        
        $stmt = $pdo->prepare("
            INSERT INTO users (name, email, password, photo, created_at) 
            VALUES (?, ?, ?, 'default-avatar.png', NOW())
        ");
        
        $stmt->execute([
            htmlspecialchars($name),
            $email,
            $hashedPassword
        ]);
        
        $userId = $pdo->lastInsertId();
        
        // Récupérer l'utilisateur créé
        $newUser = getUserById($userId);
        unset($newUser['password']);
        
        return [
            'success' => true,
            'message' => 'Inscription réussie',
            'user' => $newUser
        ];
    }, "Erreur lors de l'inscription");
}

/**
 * Connexion d'un utilisateur avec MySQL
 */
function loginUser($email, $password, $rememberMe = false) {
    return handleError(function() use ($email, $password, $rememberMe) {
        if (empty($email) || empty($password)) {
            throw new GameStoreException(
                "Email et mot de passe requis",
                400,
                'MISSING_CREDENTIALS'
            );
        }
        
        // Chercher l'utilisateur dans MySQL
        $user = getUserByEmail($email);
        
        if (!$user) {
            throw new GameStoreException(
                "Email ou mot de passe incorrect",
                401,
                'INVALID_CREDENTIALS'
            );
        }
        
        // Vérifier le mot de passe
        if (!password_verify($password, $user['password'])) {
            throw new GameStoreException(
                "Email ou mot de passe incorrect",
                401,
                'INVALID_CREDENTIALS'
            );
        }
        
        // Connexion réussie - Créer la session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['name'];
        $_SESSION['user_email'] = $user['email'];
        $_SESSION['logged_in'] = true;
        $_SESSION['last_activity'] = time();
        
        // Créer un token de connexion automatique (30 jours)
        $token = bin2hex(random_bytes(32));
        setcookie('remember_token', $token, time() + (30 * 24 * 60 * 60), '/', '', false, true);
        setcookie('user_id', $user['id'], time() + (30 * 24 * 60 * 60), '/', '', false, true);
        
        // Sauvegarder le token dans MySQL
        $pdo = getDbConnection();
        $stmt = $pdo->prepare("UPDATE users SET remember_token = ? WHERE id = ?");
        $stmt->execute([$token, $user['id']]);
        
        // Charger les données utilisateur complètes
        $user['installed_games'] = getUserInstalledGames($user['id']);
        $user['wishlist'] = getUserWishlist($user['id']);
        $user['cart'] = getUserCart($user['id']);
        
        unset($user['password']);
        unset($user['remember_token']);
        
        return [
            'success' => true,
            'message' => 'Connexion réussie',
            'user' => $user
        ];
    }, "Erreur lors de la connexion");
}

/**
 * Déconnexion
 */
function logoutUser() {
    return handleError(function() {
        // Supprimer les cookies
        setcookie('remember_token', '', time() - 3600, '/');
        setcookie('user_id', '', time() - 3600, '/');
        
        // Détruire la session
        session_unset();
        session_destroy();
        
        return [
            'success' => true,
            'message' => 'Déconnexion réussie'
        ];
    }, "Erreur lors de la déconnexion");
}

/**
 * Vérifier si l'utilisateur est connecté avec MySQL
 */
function isLoggedIn() {
    // Vérifier d'abord la session
    if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true && isset($_SESSION['user_id'])) {
        $_SESSION['last_activity'] = time();
        return true;
    }
    
    // Vérifier le cookie "Se souvenir de moi" - reconnexion automatique
    if (isset($_COOKIE['remember_token']) && isset($_COOKIE['user_id'])) {
        try {
            $user = getUserById($_COOKIE['user_id']);
            
            if ($user && isset($user['remember_token']) && $user['remember_token'] === $_COOKIE['remember_token']) {
                // Restaurer la session automatiquement
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['user_name'] = $user['name'];
                $_SESSION['user_email'] = $user['email'];
                $_SESSION['logged_in'] = true;
                $_SESSION['last_activity'] = time();
                
                return true;
            }
        } catch (Throwable $e) {
            logError("Erreur vérification cookie: " . $e->getMessage());
        }
    }
    
    return false;
}

/**
 * Obtenir l'utilisateur connecté depuis MySQL
 */
function getCurrentUser() {
    return handleError(function() {
        if (!isLoggedIn()) {
            throw new GameStoreException(
                "Utilisateur non connecté",
                401,
                'NOT_LOGGED_IN'
            );
        }
        
        $user = getUserById($_SESSION['user_id']);
        
        if (!$user) {
            throw new GameStoreException(
                "Utilisateur introuvable",
                404,
                'USER_NOT_FOUND'
            );
        }
        
        // Charger les données associées
        $user['installed_games'] = getUserInstalledGames($user['id']);
        $user['wishlist'] = getUserWishlist($user['id']);
        $user['cart'] = getUserCart($user['id']);
        
        unset($user['password']);
        unset($user['remember_token']);
        
        return [
            'success' => true,
            'user' => $user
        ];
    }, "Erreur lors de la récupération de l'utilisateur");
}

/**
 * Mettre à jour le profil utilisateur dans MySQL
 */
function updateUserProfile($userId, $data) {
    return handleError(function() use ($userId, $data) {
        $pdo = getDbConnection();
        $updates = [];
        $params = [];
        
        // Construire la requête UPDATE dynamiquement
        if (isset($data['name'])) {
            $updates[] = "name = ?";
            $params[] = htmlspecialchars($data['name']);
        }
        if (isset($data['photo'])) {
            $updates[] = "photo = ?";
            $params[] = htmlspecialchars($data['photo']);
        }
        
        if (empty($updates)) {
            throw new GameStoreException(
                "Aucune donnée à mettre à jour",
                400,
                'NO_DATA'
            );
        }
        
        $params[] = $userId;
        $sql = "UPDATE users SET " . implode(', ', $updates) . ", updated_at = NOW() WHERE id = ?";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        
        if ($stmt->rowCount() === 0) {
            throw new GameStoreException(
                "Utilisateur introuvable",
                404,
                'USER_NOT_FOUND'
            );
        }
        
        return [
            'success' => true,
            'message' => 'Profil mis à jour avec succès'
        ];
    }, "Erreur lors de la mise à jour du profil");
}

?>
