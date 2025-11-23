<?php
/**
 * API pour gérer les requêtes AJAX
 */

header('Content-Type: application/json');
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/auth/auth.php';
require_once __DIR__ . '/functions/functions.php';

// Récupérer l'action demandée
$action = $_POST['action'] ?? $_GET['action'] ?? '';

try {
    switch ($action) {
        // ===== AUTHENTIFICATION =====
        case 'register':
            validatePostData(['name', 'email', 'password']);
            $result = registerUser(
                sanitizeInput($_POST['name']),
                sanitizeInput($_POST['email']),
                $_POST['password']
            );
            jsonResponse($result);
            break;
            
        case 'login':
            validatePostData(['email', 'password']);
            $rememberMe = isset($_POST['remember']) && $_POST['remember'] === 'true';
            $result = loginUser(
                sanitizeInput($_POST['email']),
                $_POST['password'],
                $rememberMe
            );
            jsonResponse($result);
            break;
            
        case 'logout':
            $result = logoutUser();
            jsonResponse($result);
            break;
            
        case 'check_auth':
            if (isLoggedIn()) {
                $result = getCurrentUser();
                jsonResponse($result);
            } else {
                jsonResponse([
                    'success' => false,
                    'logged_in' => false,
                    'message' => 'Non connecté'
                ]);
            }
            break;
            
        case 'get_current_user':
            $result = getCurrentUser();
            jsonResponse($result);
            break;
        
        // ===== JEUX =====
        case 'get_games':
            $category = $_GET['category'] ?? 'all';
            $search = $_GET['search'] ?? '';
            $sortBy = $_GET['sortBy'] ?? 'title';
            $order = $_GET['order'] ?? 'asc';
            
            // Charger les jeux
            if (!empty($search)) {
                $result = searchGames($search);
            } else if ($category !== 'all') {
                $result = filterGamesByCategory($category);
            } else {
                $result = loadGames();
            }
            
            // Trier si nécessaire
            if ($result['success'] && isset($result['games'])) {
                $sorted = sortGames($result['games'], $sortBy, $order);
                if ($sorted['success']) {
                    $result['games'] = $sorted['games'];
                }
            }
            
            jsonResponse($result);
            break;
            
        case 'get_game':
            $gameId = $_GET['id'] ?? null;
            if (!$gameId) {
                throw new GameStoreException('ID du jeu requis', 400, 'MISSING_ID');
            }
            $result = getGameById($gameId);
            jsonResponse($result);
            break;
            
        case 'get_categories':
            $result = getCategories();
            jsonResponse($result);
            break;
        
        // ===== PANIER / WISHLIST / JEUX INSTALLÉS =====
        case 'add_to_cart':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            validatePostData(['game_id']);
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $gameId = (int)$_POST['game_id'];
            $cart = $currentUser['user']['cart'] ?? [];
            
            if (!in_array($gameId, $cart)) {
                $cart[] = $gameId;
                $result = updateUserProfile($userId, ['cart' => $cart]);
                jsonResponse($result);
            } else {
                jsonResponse(['success' => true, 'message' => 'Jeu déjà dans le panier']);
            }
            break;
            
        case 'remove_from_cart':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            validatePostData(['game_id']);
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $gameId = (int)$_POST['game_id'];
            $cart = $currentUser['user']['cart'] ?? [];
            
            $cart = array_filter($cart, function($id) use ($gameId) {
                return $id !== $gameId;
            });
            
            $result = updateUserProfile($userId, ['cart' => array_values($cart)]);
            jsonResponse($result);
            break;
            
        case 'add_to_wishlist':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            validatePostData(['game_id']);
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $gameId = (int)$_POST['game_id'];
            $wishlist = $currentUser['user']['wishlist'] ?? [];
            
            if (!in_array($gameId, $wishlist)) {
                $wishlist[] = $gameId;
                $result = updateUserProfile($userId, ['wishlist' => $wishlist]);
                jsonResponse($result);
            } else {
                jsonResponse(['success' => true, 'message' => 'Jeu déjà dans la wishlist']);
            }
            break;
            
        case 'remove_from_wishlist':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            validatePostData(['game_id']);
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $gameId = (int)$_POST['game_id'];
            $wishlist = $currentUser['user']['wishlist'] ?? [];
            
            $wishlist = array_filter($wishlist, function($id) use ($gameId) {
                return $id !== $gameId;
            });
            
            $result = updateUserProfile($userId, ['wishlist' => array_values($wishlist)]);
            jsonResponse($result);
            break;
            
        case 'install_game':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            validatePostData(['game_id']);
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $gameId = (int)$_POST['game_id'];
            $installedGames = $currentUser['user']['installed_games'] ?? [];
            
            if (!in_array($gameId, $installedGames)) {
                $installedGames[] = $gameId;
                $result = updateUserProfile($userId, ['installed_games' => $installedGames]);
                jsonResponse($result);
            } else {
                jsonResponse(['success' => true, 'message' => 'Jeu déjà installé']);
            }
            break;
            
        case 'get_user_games':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $installedGameIds = $currentUser['user']['installed_games'] ?? [];
            $allGames = loadGames();
            
            if (!$allGames['success']) {
                jsonResponse($allGames);
            }
            
            $installedGames = array_filter($allGames['games'], function($game) use ($installedGameIds) {
                return in_array($game['id'], $installedGameIds);
            });
            
            jsonResponse([
                'success' => true,
                'games' => array_values($installedGames)
            ]);
            break;
            
        case 'update_profile':
            if (!isLoggedIn()) {
                jsonResponse(['success' => false, 'error' => 'Connexion requise'], 401);
            }
            
            $currentUser = getCurrentUser();
            if (!$currentUser['success']) {
                jsonResponse($currentUser, 401);
            }
            
            $userId = $currentUser['user']['id'];
            $updateData = [];
            
            if (isset($_POST['name'])) {
                $updateData['name'] = sanitizeInput($_POST['name']);
            }
            if (isset($_POST['photo'])) {
                $updateData['photo'] = sanitizeInput($_POST['photo']);
            }
            
            $result = updateUserProfile($userId, $updateData);
            jsonResponse($result);
            break;
        
        case 'update_game_image':
            require_once __DIR__ . '/config/database.php';
            
            $gameId = $_POST['game_id'] ?? null;
            $imageUrl = $_POST['image_url'] ?? null;
            
            if (!$gameId || !$imageUrl) {
                throw new GameStoreException('ID du jeu et URL de l\'image requis', 400, 'MISSING_DATA');
            }
            
            try {
                $pdo = getDbConnection();
                $stmt = $pdo->prepare("UPDATE games SET image = ? WHERE id = ?");
                $stmt->execute([$imageUrl, $gameId]);
                
                jsonResponse([
                    'success' => true,
                    'message' => 'Image mise à jour avec succès'
                ]);
            } catch (Exception $e) {
                throw new GameStoreException('Erreur lors de la mise à jour', 500, 'UPDATE_ERROR');
            }
            break;
            
        case 'update_game_image_by_name':
            $gameName = $_POST['game_name'] ?? null;
            $imageUrl = $_POST['image_url'] ?? null;
            
            if (!$gameName || !$imageUrl) {
                throw new GameStoreException('Nom du jeu et URL de l\'image requis', 400, 'MISSING_DATA');
            }
            
            try {
                $pdo = getDbConnection();
                $stmt = $pdo->prepare("UPDATE games SET image = ? WHERE title = ?");
                $result = $stmt->execute([$imageUrl, $gameName]);
                
                if ($stmt->rowCount() > 0) {
                    jsonResponse([
                        'success' => true,
                        'message' => 'Image mise à jour avec succès pour ' . $gameName
                    ]);
                } else {
                    jsonResponse([
                        'success' => false,
                        'error' => 'Jeu non trouvé: ' . $gameName
                    ]);
                }
            } catch (Exception $e) {
                jsonResponse([
                    'success' => false,
                    'error' => 'Erreur SQL: ' . $e->getMessage()
                ]);
            }
            break;
        
        default:
            throw new GameStoreException(
                "Action non reconnue: $action",
                400,
                'INVALID_ACTION'
            );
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

?>
