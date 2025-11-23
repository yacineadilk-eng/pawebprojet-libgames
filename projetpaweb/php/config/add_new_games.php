<?php
/**
 * Script pour ajouter 15 nouveaux jeux avec vraies images et catégories
 */

require_once __DIR__ . '/database.php';

try {
    $pdo = getDbConnection();
    
    echo "<h1>🎮 Ajout de nouveaux jeux</h1>";
    echo "<style>body{font-family:Arial;max-width:900px;margin:50px auto;padding:20px;background:#f5f5f5;}</style>";
    
    $newGames = [
        // RPG
        ['Elden Ring', 'Un RPG épique par FromSoftware et George R.R. Martin', 'RPG', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.png', '2022-02-25', 4.9, 25000, '60 GB', 'FromSoftware'],
        ['Final Fantasy XVI', 'Une aventure RPG épique dans un monde de cristaux', 'RPG', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202212/0623/pFW1F6RYrrhk0N6x9JvIgPeg.png', '2023-06-22', 4.7, 18000, '90 GB', 'Square Enix'],
        ['Baldur\'s Gate 3', 'RPG tactique basé sur Donjons & Dragons', 'RPG', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/560395e5c1a1c5b3f8a87939bac04f1a08bb30b0f98668b2.png', '2023-08-03', 4.9, 30000, '150 GB', 'Larian Studios'],
        
        // FPS
        ['Call of Duty: Modern Warfare III', 'FPS multijoueur intense', 'FPS', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202310/0409/1d49071925e6eb4d45da939ca1178d20a1de5c5db92b4d10.png', '2023-11-10', 4.4, 40000, '149 GB', 'Activision'],
        ['Overwatch 2', 'FPS hero shooter en équipe', 'FPS', 0, 'https://blz-contentstack-images.akamaized.net/v3/assets/blt9c12f249ac15c7ec/blt8f016e5ff5f7e9f5/635e5366f0b6e61c5963f1ec/OW2_Season2_KeyArt_16x9_Horizontal.jpg', '2022-10-04', 4.3, 50000, '50 GB', 'Blizzard'],
        ['Battlefield 2042', 'FPS futuriste en grand monde', 'FPS', 39.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202106/0803/TbfNLpJxN0d4qovZiX68bU5z.png', '2021-11-19', 3.8, 28000, '100 GB', 'DICE'],
        
        // Action
        ['Spider-Man 2', 'Action-aventure dans New York', 'Action', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/1c7b75d8ed9271516546560d219ad0b22ee0a263b4537bd8.png', '2023-10-20', 4.9, 35000, '98 GB', 'Insomniac Games'],
        ['Hogwarts Legacy', 'Monde ouvert dans l\'univers Harry Potter', 'Action', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202208/1222/4JonEYq1MwpmHQdNl6hcJHup.png', '2023-02-10', 4.6, 32000, '85 GB', 'Avalanche Software'],
        ['Assassin\'s Creed Mirage', 'Retour aux sources de la série', 'Action', 49.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202305/2301/6af5d87c7b72f4cd3f33e96b47e4045a5e5b09c1c7e4ef9b.png', '2023-10-05', 4.5, 22000, '45 GB', 'Ubisoft'],
        
        // Aventure
        ['The Last of Us Part II', 'Aventure post-apocalyptique émotionnelle', 'Aventure', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202311/1717/3dd3c5e7b9ee1b2ab5e2dbaf25bfbbc5fbbba0df02560f1a.png', '2020-06-19', 4.8, 42000, '78 GB', 'Naughty Dog'],
        
        // Sport
        ['EA Sports FC 24', 'Simulation de football ultime', 'Sport', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202306/1308/60bbe67f7e5b693bd3f75fdbc1e3dc6e5bf32eb4fd1ce013.png', '2023-09-29', 4.2, 38000, '60 GB', 'EA Sports'],
        ['NBA 2K24', 'Simulation de basketball réaliste', 'Sport', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202305/3100/7e9eb77bb6ca3d7cecc95c27a6dbc39fb3ce537efab7c230.png', '2023-09-08', 4.3, 27000, '150 GB', '2K Sports'],
        
        // Course
        ['Gran Turismo 7', 'Simulation de course ultra-réaliste', 'Course', 69.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2818/4i3PL2oXtAGnD0L0a6xMQgGb.png', '2022-03-04', 4.4, 20000, '110 GB', 'Polyphony Digital'],
        
        // Horreur
        ['Resident Evil 4 Remake', 'Survival horror culte remasterisé', 'Horreur', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202210/0616/F6sjnFuJ93pJPJdck4a5RdPT.png', '2023-03-24', 4.8, 30000, '67 GB', 'Capcom'],
        ['Dead Space Remake', 'Horreur dans l\'espace profond', 'Horreur', 59.99, 'https://image.api.playstation.com/vulcan/ap/rnd/202208/0912/dSwSKppNMnht4DZZeIYbszFg.png', '2023-01-27', 4.6, 25000, '50 GB', 'Motive Studio']
    ];
    
    $stmt = $pdo->prepare("
        INSERT INTO games (title, description, category, price, image, release_date, rating, downloads, size, developer) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE title = title
    ");
    
    $added = 0;
    
    foreach ($newGames as $game) {
        try {
            $stmt->execute($game);
            if ($stmt->rowCount() > 0) {
                $added++;
                echo "<div style='padding:10px;margin:5px 0;background:#d4edda;color:#155724;border-radius:5px;'>✅ {$game[0]} ajouté ({$game[2]})</div>";
            }
        } catch (Exception $e) {
            echo "<div style='padding:10px;margin:5px 0;background:#f8d7da;color:#721c24;border-radius:5px;'>❌ {$game[0]} - Erreur</div>";
        }
    }
    
    echo "<hr>";
    echo "<h2 style='color:green;'>🎉 Terminé !</h2>";
    echo "<p><strong>$added</strong> nouveau(x) jeu(x) ajouté(s)</p>";
    echo "<p><a href='../../plateforme.html' style='display:inline-block;padding:10px 20px;background:#007bff;color:white;text-decoration:none;border-radius:5px;'>Voir la boutique →</a></p>";
    
} catch (Exception $e) {
    echo "<h2 style='color:red;'>❌ Erreur</h2>";
    echo "<p>" . $e->getMessage() . "</p>";
}
?>
