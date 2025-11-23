<?php
/**
 * Script d'initialisation de la base de données
 * Exécutez ce fichier une seule fois pour créer la base de données
 */

require_once __DIR__ . '/database.php';

// Définir le mot de passe admin
$adminPassword = 'yacine77';
$adminPasswordHash = password_hash($adminPassword, PASSWORD_DEFAULT);

try {
    // Créer la base de données
    echo "🔧 Création de la base de données...<br>";
    initDatabase();
    echo "✅ Base de données créée avec succès!<br><br>";
    
    // Connexion à la base de données
    $pdo = getDbConnection();
    
    // Créer les tables
    echo "🔧 Création des tables...<br>";
    
    // Table users
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS users (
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
            INDEX idx_role (role)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table 'users' créée<br>";
    
    // Table games
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS games (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            category VARCHAR(100),
            price DECIMAL(10, 2) NOT NULL,
            image VARCHAR(255),
            release_date DATE,
            rating DECIMAL(3, 2) DEFAULT 0.00,
            downloads INT DEFAULT 0,
            size VARCHAR(50),
            developer VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_category (category),
            INDEX idx_rating (rating)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table 'games' créée<br>";
    
    // Table user_games
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS user_games (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            installed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_user_game (user_id, game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table 'user_games' créée<br>";
    
    // Table wishlist
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS wishlist (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_wishlist (user_id, game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table 'wishlist' créée<br>";
    
    // Table cart
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS cart (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            game_id INT NOT NULL,
            added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
            UNIQUE KEY unique_cart (user_id, game_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table 'cart' créée<br><br>";
    
    // Insérer le compte admin
    echo "🔧 Création du compte administrateur...<br>";
    $stmt = $pdo->prepare("
        INSERT INTO users (name, email, password, role, created_at) 
        VALUES (?, ?, ?, 'admin', NOW())
        ON DUPLICATE KEY UPDATE name = name
    ");
    $stmt->execute(['Admin Yacine', 'kadaouititine73@gmail.com', $adminPasswordHash]);
    echo "✅ Compte admin créé : kadaouititine73@gmail.com<br>";
    echo "🔑 Mot de passe : yacine77<br><br>";
    
    // Insérer des jeux de test
    echo "🔧 Ajout de jeux de test...<br>";
    $games = [
        ['The Witcher 3', 'Un RPG épique dans un monde fantastique', 'RPG', 39.99, 'witcher3.jpg', '2015-05-19', 4.8, 15000, '50 GB', 'CD Projekt Red'],
        ['Cyberpunk 2077', 'Aventure futuriste dans Night City', 'Action', 59.99, 'cyberpunk.jpg', '2020-12-10', 4.5, 12000, '70 GB', 'CD Projekt Red'],
        ['Minecraft', 'Construisez et explorez des mondes infinis', 'Aventure', 26.95, 'minecraft.jpg', '2011-11-18', 4.9, 50000, '1 GB', 'Mojang'],
        ['GTA V', 'Action et aventure à Los Santos', 'Action', 29.99, 'gtav.jpg', '2013-09-17', 4.7, 35000, '94 GB', 'Rockstar Games'],
        ['Red Dead Redemption 2', 'Western épique en monde ouvert', 'Action', 59.99, 'rdr2.jpg', '2018-10-26', 4.8, 20000, '150 GB', 'Rockstar Games']
    ];
    
    $stmt = $pdo->prepare("
        INSERT INTO games (title, description, category, price, image, release_date, rating, downloads, size, developer) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE title = title
    ");
    
    foreach ($games as $game) {
        $stmt->execute($game);
    }
    echo "✅ " . count($games) . " jeux ajoutés<br><br>";
    
    echo "<hr>";
    echo "<h2 style='color: green;'>🎉 Installation terminée avec succès!</h2>";
    echo "<p>La base de données est prête à l'emploi.</p>";
    echo "<p><strong>Compte admin:</strong></p>";
    echo "<ul>";
    echo "<li>Email: kadaouititine73@gmail.com</li>";
    echo "<li>Mot de passe: yacine77</li>";
    echo "</ul>";
    echo "<p><a href='../connexion.html'>Aller à la page de connexion →</a></p>";
    echo "<p style='color: red;'><strong>⚠️ IMPORTANT:</strong> Supprimez ce fichier après l'installation pour des raisons de sécurité!</p>";
    
} catch (Exception $e) {
    echo "<h2 style='color: red;'>❌ Erreur lors de l'installation</h2>";
    echo "<p>" . $e->getMessage() . "</p>";
    echo "<p><strong>Vérifiez que:</strong></p>";
    echo "<ul>";
    echo "<li>XAMPP est démarré (Apache et MySQL)</li>";
    echo "<li>MySQL est accessible sur localhost</li>";
    echo "<li>L'utilisateur 'root' a les permissions nécessaires</li>";
    echo "</ul>";
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Installation GameStore</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        hr {
            margin: 30px 0;
            border: none;
            border-top: 2px solid #ddd;
        }
    </style>
</head>
<body>
</body>
</html>
