/**
 * Game Detail - Page de détails d'un jeu
 * Gestion de l'installation avec barre de progression animée
 */

let currentGame = null;
let currentUser = null;

$(document).ready(function() {
    const gameId = getUrlParameter('id');
    
    if (!gameId) {
        window.location.href = 'plateforme.html';
        return;
    }
    
    loadGame(gameId);
    loadCurrentUser();
    
    // Event listeners
    $('#install-btn').on('click', function() {
        installGame();
    });
    
    $('#add-to-cart-btn').on('click', function() {
        addToCart();
    });
    
    $('#add-to-wishlist-btn').on('click', function() {
        addToWishlist();
    });
});

/**
 * Charger les détails du jeu
 */
function loadGame(gameId) {
    $.ajax({
        url: 'php/api.php',
        method: 'GET',
        data: {
            action: 'get_game',
            id: gameId
        },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.game) {
                currentGame = response.game;
                displayGameDetails(currentGame);
            } else {
                showNotification('❌ Jeu introuvable', 'error');
                setTimeout(function() {
                    window.location.href = 'plateforme.html';
                }, 2000);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors du chargement du jeu', 'error');
        }
    });
}

/**
 * Charger l'utilisateur actuel
 */
function loadCurrentUser() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'get_current_user' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.user) {
                currentUser = response.user;
                checkGameStatus();
            }
        }
    });
}

/**
 * Afficher les détails du jeu
 */
function displayGameDetails(game) {
    // Animation d'entrée
    $('.game-hero, .game-content').hide().fadeIn(800);
    
    // Titre et métadonnées
    $('#game-title').text(game.title);
    $('#game-developer, #detail-developer').text(game.developer);
    $('#game-year, #detail-year').text(game.year);
    $('#game-category, #detail-category').text(game.category);
    
    // Image et vidéo (avec fallback pour image)
    const imageUrl = game.image || 'assets/images/games/default.jpg';
    $('#game-image').attr('src', imageUrl).on('error', function() {
        $(this).attr('src', 'assets/images/games/default.jpg');
    });
    $('#game-video').attr('src', game.video);
    
    // Bouton FitGirl si jeu gratuit
    if (game.price === 0 && game.fitgirl_link) {
        // Vérifier si le bouton existe déjà
        if ($('#fitgirl-download-btn').length === 0) {
            const fitgirlBtn = $(`
                <a href="${game.fitgirl_link}" target="_blank" id="fitgirl-download-btn" class="btn btn-success fitgirl-btn" style="margin-left: 10px;">
                    <span class="fitgirl-icon">🎮</span> Télécharger FitGirl Repack
                </a>
            `);
            $('#install-btn').after(fitgirlBtn);
        }
    } else {
        // Supprimer le bouton s'il existe et que le jeu n'est pas gratuit
        $('#fitgirl-download-btn').remove();
    }
    
    // Description
    $('#game-description').text(game.description);
    
    // Détails supplémentaires
    $('#detail-size, #req-size').text(game.size);
    $('#detail-rating').text(game.rating + '/5');
    $('#detail-popularity').text(game.popularity + '%');
    
    // Prix
    $('#game-price').text(formatPrice(game.price));
    
    // Note et étoiles
    const stars = generateStars(game.rating);
    $('#game-stars').html(stars);
    $('#rating-text').text(game.rating + '/5');
    
    // Vérifier le statut du jeu (installé, dans le panier, etc.)
    checkGameStatus();
}

/**
 * Vérifier le statut du jeu (installé, dans le panier, etc.)
 */
function checkGameStatus() {
    if (!currentUser || !currentGame) return;
    
    // Vérifier si déjà installé
    if (currentUser.installed_games && currentUser.installed_games.includes(currentGame.id)) {
        $('#install-btn')
            .text('✅ Déjà installé')
            .addClass('btn-success')
            .prop('disabled', true);
    }
    
    // Vérifier si dans le panier
    if (currentUser.cart && currentUser.cart.includes(currentGame.id)) {
        $('#add-to-cart-btn')
            .text('✓ Dans le panier')
            .addClass('btn-success');
    }
    
    // Vérifier si dans la wishlist
    if (currentUser.wishlist && currentUser.wishlist.includes(currentGame.id)) {
        $('#add-to-wishlist-btn')
            .text('💖 Dans la wishlist')
            .addClass('btn-danger');
    }
}

/**
 * Installer le jeu avec système de paiement ou animation FitGirl
 */
function installGame() {
    if (!currentGame) return;
    
    // Vérifier si le jeu est payant
    if (currentGame.price > 0) {
        // Rediriger vers la page de paiement
        window.location.href = `payment.html?game=${currentGame.id}`;
    } else {
        // Jeu gratuit : afficher la popup FitGirl + uTorrent
        showInstallPopup(currentGame);
    }
}

/**
 * Terminer l'installation
 */
function completeInstallation() {
    // Enregistrer l'installation dans la base de données
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'install_game',
            game_id: currentGame.id
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                // Animation de succès
                $('#install-btn')
                    .text('✅ Installation terminée !')
                    .removeClass('btn-primary')
                    .addClass('btn-success')
                    .effect('bounce', {times: 3}, 800);
                
                // Cacher la barre de progression avec animation
                $('#install-progress').delay(1000).slideUp(400);
                
                // Notification avec confetti
                showNotification('🎉 Installation réussie ! Le jeu est maintenant dans votre bibliothèque', 'success');
                createConfetti();
                
                // Redirection vers "Mes Jeux"
                setTimeout(function() {
                    window.location.href = 'mes-jeux.html';
                }, 3000);
            } else {
                showNotification('❌ ' + response.error, 'error');
                resetInstallButton();
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de l\'installation', 'error');
            resetInstallButton();
        }
    });
}

/**
 * Réinitialiser le bouton d'installation en cas d'erreur
 */
function resetInstallButton() {
    $('#install-btn')
        .prop('disabled', false)
        .text('📥 Réessayer')
        .removeClass('btn-success')
        .addClass('btn-primary');
    
    $('#install-progress').slideUp(400);
    $('#progress-fill').css('width', '0%');
    $('#progress-percent').text('0%');
}

/**
 * Ajouter au panier
 */
function addToCart() {
    if (!currentGame) return;
    
    const button = $('#add-to-cart-btn');
    button.prop('disabled', true);
    
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'add_to_cart',
            game_id: currentGame.id
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                button.text('✓ Ajouté au panier')
                      .removeClass('btn-secondary')
                      .addClass('btn-success')
                      .effect('bounce', {times: 3}, 500);
                
                showNotification('✅ Jeu ajouté au panier', 'success');
            } else {
                showNotification('❌ ' + response.error, 'error');
                button.prop('disabled', false);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de l\'ajout au panier', 'error');
            button.prop('disabled', false);
        }
    });
}

/**
 * Ajouter à la wishlist
 */
function addToWishlist() {
    if (!currentGame) return;
    
    const button = $('#add-to-wishlist-btn');
    button.prop('disabled', true);
    
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'add_to_wishlist',
            game_id: currentGame.id
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                button.text('💖 Ajouté à la wishlist')
                      .removeClass('btn-secondary')
                      .addClass('btn-danger')
                      .effect('bounce', {times: 3}, 500);
                
                showNotification('✅ Jeu ajouté à la wishlist', 'success');
            } else {
                showNotification('❌ ' + response.error, 'error');
                button.prop('disabled', false);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de l\'ajout à la wishlist', 'error');
            button.prop('disabled', false);
        }
    });
}
