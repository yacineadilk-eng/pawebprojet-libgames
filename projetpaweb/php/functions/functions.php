<?php
/**
 * Fonctions utilitaires pour la gestion des jeux
 */

require_once __DIR__ . '/../errors/error_handler.php';

define('GAMES_FILE', __DIR__ . '/../../data/games.json');

/**
 * Charger tous les jeux depuis le fichier JSON
 */
function loadGames() {
    return handleError(function() {
        if (!file_exists(GAMES_FILE)) {
            throw new GameStoreException(
                "Fichier des jeux introuvable",
                404,
                'GAMES_FILE_NOT_FOUND'
            );
        }
        
        $content = file_get_contents(GAMES_FILE);
        $data = json_decode($content, true);
        
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new GameStoreException(
                "Erreur de lecture du fichier JSON",
                500,
                'JSON_PARSE_ERROR'
            );
        }
        
        return [
            'success' => true,
            'games' => $data['games'] ?? []
        ];
    }, "Erreur lors du chargement des jeux");
}

/**
 * Obtenir un jeu par son ID
 */
function getGameById($gameId) {
    return handleError(function() use ($gameId) {
        $result = loadGames();
        
        if (!$result['success']) {
            throw new GameStoreException(
                "Impossible de charger les jeux",
                500,
                'LOAD_GAMES_ERROR'
            );
        }
        
        $games = $result['games'];
        
        foreach ($games as $game) {
            if ($game['id'] == $gameId) {
                return [
                    'success' => true,
                    'game' => $game
                ];
            }
        }
        
        throw new GameStoreException(
            "Jeu introuvable",
            404,
            'GAME_NOT_FOUND'
        );
    }, "Erreur lors de la récupération du jeu");
}

/**
 * Filtrer les jeux par catégorie
 */
function filterGamesByCategory($category) {
    return handleError(function() use ($category) {
        $result = loadGames();
        
        if (!$result['success']) {
            throw new GameStoreException(
                "Impossible de charger les jeux",
                500,
                'LOAD_GAMES_ERROR'
            );
        }
        
        $games = $result['games'];
        
        if ($category === 'all' || empty($category)) {
            return [
                'success' => true,
                'games' => $games
            ];
        }
        
        $filtered = array_filter($games, function($game) use ($category) {
            return strcasecmp($game['category'], $category) === 0;
        });
        
        return [
            'success' => true,
            'games' => array_values($filtered)
        ];
    }, "Erreur lors du filtrage des jeux");
}

/**
 * Rechercher des jeux par titre
 */
function searchGames($query) {
    return handleError(function() use ($query) {
        $result = loadGames();
        
        if (!$result['success']) {
            throw new GameStoreException(
                "Impossible de charger les jeux",
                500,
                'LOAD_GAMES_ERROR'
            );
        }
        
        $games = $result['games'];
        
        if (empty($query)) {
            return [
                'success' => true,
                'games' => $games
            ];
        }
        
        $query = strtolower($query);
        
        $filtered = array_filter($games, function($game) use ($query) {
            return stripos($game['title'], $query) !== false || 
                   stripos($game['description'], $query) !== false ||
                   stripos($game['category'], $query) !== false;
        });
        
        return [
            'success' => true,
            'games' => array_values($filtered)
        ];
    }, "Erreur lors de la recherche");
}

/**
 * Trier les jeux
 */
function sortGames($games, $sortBy = 'title', $order = 'asc') {
    try {
        usort($games, function($a, $b) use ($sortBy, $order) {
            $valueA = $a[$sortBy] ?? '';
            $valueB = $b[$sortBy] ?? '';
            
            if (is_numeric($valueA) && is_numeric($valueB)) {
                $comparison = $valueA <=> $valueB;
            } else {
                $comparison = strcasecmp($valueA, $valueB);
            }
            
            return $order === 'desc' ? -$comparison : $comparison;
        });
        
        return [
            'success' => true,
            'games' => $games
        ];
    } catch (Throwable $e) {
        return [
            'success' => false,
            'error' => "Erreur lors du tri: " . $e->getMessage()
        ];
    }
}

/**
 * Obtenir toutes les catégories uniques
 */
function getCategories() {
    return handleError(function() {
        $result = loadGames();
        
        if (!$result['success']) {
            throw new GameStoreException(
                "Impossible de charger les jeux",
                500,
                'LOAD_GAMES_ERROR'
            );
        }
        
        $games = $result['games'];
        $categories = array_unique(array_column($games, 'category'));
        sort($categories);
        
        return [
            'success' => true,
            'categories' => array_values($categories)
        ];
    }, "Erreur lors de la récupération des catégories");
}

/**
 * Formater le prix
 */
function formatPrice($price) {
    if ($price == 0) {
        return "Gratuit";
    }
    return number_format($price, 2, ',', ' ') . " €";
}

/**
 * Générer une réponse JSON
 */
function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

/**
 * Valider les données POST
 */
function validatePostData($required = []) {
    foreach ($required as $field) {
        if (!isset($_POST[$field]) || empty($_POST[$field])) {
            throw new GameStoreException(
                "Le champ '$field' est requis",
                400,
                'MISSING_FIELD'
            );
        }
    }
    return true;
}

/**
 * Nettoyer les données utilisateur
 */
function sanitizeInput($data) {
    if (is_array($data)) {
        return array_map('sanitizeInput', $data);
    }
    return htmlspecialchars(strip_tags(trim($data)));
}

?>
