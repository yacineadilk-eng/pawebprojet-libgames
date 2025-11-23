<?php
/**
 * 🚀 SCRIPT D'INITIALISATION COMPLÈTE DE LA BASE DE DONNÉES
 * 
 * ⚠️ EXÉCUTE CE FICHIER UNE SEULE FOIS :
 * http://localhost/projetpaweb/php/config/init_db.php
 * 
 * Ce script va :
 * 1. Créer la base de données gamestore_db
 * 2. Créer toutes les tables nécessaires
 * 3. Créer le compte admin : kadaouititine73@gmail.com / yacine77
 */

require_once __DIR__ . '/database.php';

echo "<!DOCTYPE html>
<html lang='fr'>
<head>
    <meta charset='UTF-8'>
    <title>Installation GameStore</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #1b2838;
            color: #c7d5e0;
        }
        .success { color: #5c9e31; }
        .error { color: #d32f2f; }
        .info { color: #1a9fff; }
        h1 { color: #fff; }
        pre { background: #0e1621; padding: 15px; border-radius: 5px; overflow-x: auto; }
    </style>
</head>
<body>
    <h1>🎮 Installation de GameStore</h1>
";

try {
    // 1. Créer la base de données
    echo "<p class='info'>📦 Étape 1 : Création de la base de données...</p>";
    initDatabase();
    echo "<p class='success'>✅ Base de données 'gamestore_db' créée avec succès!</p>";
    
    // 2. Connexion à la base de données
    $pdo = getDbConnection();
    echo "<p class='success'>✅ Connexion MySQL établie!</p>";
    
    // 3. Créer les tables
    echo "<p class='info'>📦 Étape 2 : Création des tables...</p>";
    
    // Table users
    $pdo->exec("DROP TABLE IF EXISTS cart");
    $pdo->exec("DROP TABLE IF EXISTS wishlist");
    $pdo->exec("DROP TABLE IF EXISTS user_games");
    $pdo->exec("DROP TABLE IF EXISTS users");
    $pdo->exec("DROP TABLE IF EXISTS games");
    
    $pdo->exec("
        CREATE TABLE users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role ENUM('user', 'admin') DEFAULT 'user',
            photo VARCHAR(255) DEFAULT 'default-avatar.png',
            remember_token VARCHAR(255) NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_email (email),
            INDEX idx_remember_token (remember_token),
            INDEX idx_role (role)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "<p class='success'>✅ Table 'users' créée</p>";
    
    // Table games
    $pdo->exec("
        CREATE TABLE games (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            category VARCHAR(100),
            price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
            year INT,
            popularity INT DEFAULT 0,
            image VARCHAR(500),
            video VARCHAR(500),
            developer VARCHAR(255),
            size VARCHAR(50),
            rating DECIMAL(3, 2) DEFAULT 0.00,
            fitgirl_link VARCHAR(500),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_category (category),
            INDEX idx_rating (rating),
            INDEX idx_price (price)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "<p class='success'>✅ Table 'games' créée</p>";
    
    // Table user_games (jeux installés)
    $pdo->exec("
        CREATE TABLE user_games (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            installed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_user_game (user_id, game_id),
            INDEX idx_user_id (user_id),
            INDEX idx_game_id (game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "<p class='success'>✅ Table 'user_games' créée</p>";
    
    // Table wishlist
    $pdo->exec("
        CREATE TABLE wishlist (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_wishlist (user_id, game_id),
            INDEX idx_user_id (user_id),
            INDEX idx_game_id (game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "<p class='success'>✅ Table 'wishlist' créée</p>";
    
    // Table cart
    $pdo->exec("
        CREATE TABLE cart (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_cart (user_id, game_id),
            INDEX idx_user_id (user_id),
            INDEX idx_game_id (game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "<p class='success'>✅ Table 'cart' créée</p>";
    
    // 4. Créer le compte admin
    echo "<p class='info'>📦 Étape 3 : Création du compte administrateur...</p>";
    
    $adminEmail = 'kadaouititine73@gmail.com';
    $adminPassword = 'yacine77';
    $adminName = 'Yacine Admin';
    
    $hashedPassword = password_hash($adminPassword, PASSWORD_DEFAULT);
    
    $stmt = $pdo->prepare("
        INSERT INTO users (name, email, password, role, created_at) 
        VALUES (?, ?, ?, 'admin', NOW())
    ");
    
    $stmt->execute([$adminName, $adminEmail, $hashedPassword]);
    
    echo "<p class='success'>✅ Compte admin créé :</p>";
    echo "<pre>
📧 Email    : $adminEmail
🔐 Password : $adminPassword
👤 Rôle     : admin
    </pre>";
    
    // 5. Importer les jeux depuis games.json
    echo "<p class='info'>📦 Étape 4 : Import des jeux depuis games.json...</p>";
    
    $gamesFile = __DIR__ . '/../../data/games.json';
    if (file_exists($gamesFile)) {
        $gamesData = json_decode(file_get_contents($gamesFile), true);
        
        if (isset($gamesData['games']) && is_array($gamesData['games'])) {
            $stmt = $pdo->prepare("
                INSERT INTO games (id, title, description, category, price, year, popularity, image, video, developer, size, rating, fitgirl_link)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                    title = VALUES(title),
                    description = VALUES(description),
                    category = VALUES(category),
                    price = VALUES(price),
                    year = VALUES(year),
                    popularity = VALUES(popularity),
                    image = VALUES(image),
                    video = VALUES(video),
                    developer = VALUES(developer),
                    size = VALUES(size),
                    rating = VALUES(rating),
                    fitgirl_link = VALUES(fitgirl_link)
            ");
            
            $count = 0;
            foreach ($gamesData['games'] as $game) {
                $stmt->execute([
                    $game['id'] ?? null,
                    $game['title'] ?? '',
                    $game['description'] ?? '',
                    $game['category'] ?? '',
                    $game['price'] ?? 0,
                    $game['year'] ?? null,
                    $game['popularity'] ?? 0,
                    $game['image'] ?? '',
                    $game['video'] ?? '',
                    $game['developer'] ?? '',
                    $game['size'] ?? '',
                    $game['rating'] ?? 0,
                    $game['fitgirl_link'] ?? null
                ]);
                $count++;
            }
            
            echo "<p class='success'>✅ $count jeux importés avec succès!</p>";
        }
    } else {
        echo "<p class='error'>⚠️ Fichier games.json introuvable - jeux non importés</p>";
    }
    
    // 6. Résumé final
    echo "<hr>";
    echo "<h2 class='success'>🎉 Installation terminée avec succès!</h2>";
    echo "<h3>📋 Résumé :</h3>";
    echo "<ul>
        <li>✅ Base de données : gamestore_db</li>
        <li>✅ Port MySQL : 3307</li>
        <li>✅ Tables créées : 5 (users, games, user_games, wishlist, cart)</li>
        <li>✅ Compte admin créé</li>
        <li>✅ Jeux importés : $count</li>
    </ul>";
    
    echo "<h3>🔐 Identifiants Admin :</h3>";
    echo "<pre>
Email    : kadaouititine73@gmail.com
Password : yacine77
    </pre>";
    
    echo "<h3>🚀 Prochaines étapes :</h3>";
    echo "<ol>
        <li>Accède à la page de connexion : <a href='../../connexion.html' style='color:#1a9fff'>connexion.html</a></li>
        <li>Connecte-toi avec les identifiants admin</li>
        <li>Explore la plateforme !</li>
    </ol>";
    
    echo "<p class='info'>⚠️ IMPORTANT : Supprime ce fichier init_db.php après l'installation pour des raisons de sécurité.</p>";
    
} catch (Exception $e) {
    echo "<p class='error'>❌ ERREUR : " . htmlspecialchars($e->getMessage()) . "</p>";
    echo "<p class='error'>Trace : </p><pre>" . htmlspecialchars($e->getTraceAsString()) . "</pre>";
}

echo "</body></html>";
?>
