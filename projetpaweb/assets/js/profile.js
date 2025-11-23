/**
 * Profile.js - Gestion de la page profil
 */

let currentUser = null;

$(document).ready(function() {
    loadProfile();
    
    // Event listeners
    $('#profile-form').on('submit', function(e) {
        e.preventDefault();
        updateProfile();
    });
    
    $('#change-photo-btn').on('click', function() {
        const newPhotoUrl = prompt('Entrez l\'URL de votre nouvelle photo :');
        if (newPhotoUrl) {
            $('#edit-photo').val(newPhotoUrl);
            $('#profile-photo').attr('src', newPhotoUrl).effect('bounce', {times: 2}, 500);
        }
    });
    
    $('#delete-account-btn').on('click', function() {
        if (confirm('⚠️ Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
            showNotification('❌ Fonctionnalité de suppression désactivée pour cette démo', 'error');
        }
    });
});

/**
 * Charger le profil utilisateur
 */
function loadProfile() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'get_current_user' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.user) {
                currentUser = response.user;
                displayProfile(currentUser);
            } else {
                showNotification('❌ Erreur lors du chargement du profil', 'error');
            }
        },
        error: function() {
            showNotification('❌ Erreur de connexion', 'error');
        }
    });
}

/**
 * Afficher le profil
 */
function displayProfile(user) {
    // Animation d'entrée
    $('.profile-container').hide().fadeIn(800);
    
    // Informations de base
    $('#profile-name, #user-name').text(user.name);
    $('#profile-email').text(user.email);
    $('#profile-date').text(formatDate(user.created_at));
    
    // Photo de profil
    if (user.photo && user.photo !== 'default-avatar.png') {
        $('#profile-photo').attr('src', user.photo);
    } else {
        $('#profile-photo').attr('src', `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&size=200&background=random`);
    }
    
    // Pré-remplir le formulaire
    $('#edit-name').val(user.name);
    $('#edit-photo').val(user.photo);
    
    // Statistiques avec animation de compteur
    const gamesCount = user.installed_games ? user.installed_games.length : 0;
    const wishlistCount = user.wishlist ? user.wishlist.length : 0;
    const cartCount = user.cart ? user.cart.length : 0;
    
    animateCounter('#stat-games', 0, gamesCount, 1000);
    animateCounter('#stat-wishlist', 0, wishlistCount, 1000);
    animateCounter('#stat-cart', 0, cartCount, 1000);
    
    // Niveau basé sur le nombre de jeux
    const level = Math.floor(gamesCount / 5) + 1;
    animateCounter('#stat-level', 0, level, 1000);
    
    // Débloquer des achievements
    checkAchievements(user);
    
    // Charger les jeux récents
    loadRecentGames(user);
}

/**
 * Mettre à jour le profil
 */
function updateProfile() {
    const name = $('#edit-name').val().trim();
    const photo = $('#edit-photo').val().trim();
    
    if (!name) {
        showNotification('❌ Le nom est requis', 'error');
        shakeElement('#edit-name');
        return;
    }
    
    // Animation du bouton
    $('.btn-text').hide();
    $('.btn-loading').show();
    $('button[type="submit"]').prop('disabled', true);
    
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'update_profile',
            name: name,
            photo: photo
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                showNotification('✅ Profil mis à jour avec succès', 'success');
                
                // Mettre à jour l'affichage
                $('#profile-name, #user-name').text(name).effect('highlight', {color: '#1a9fff'}, 1000);
                if (photo) {
                    $('#profile-photo').attr('src', photo).effect('bounce', {times: 2}, 500);
                }
                
                // Réinitialiser le bouton
                $('.btn-text').show();
                $('.btn-loading').hide();
                $('button[type="submit"]').prop('disabled', false);
            } else {
                showNotification('❌ ' + response.error, 'error');
                resetButton();
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de la mise à jour', 'error');
            resetButton();
        }
    });
}

/**
 * Vérifier et débloquer les achievements
 */
function checkAchievements(user) {
    const gamesCount = user.installed_games ? user.installed_games.length : 0;
    const wishlistCount = user.wishlist ? user.wishlist.length : 0;
    
    // Premier jeu
    if (gamesCount >= 1) {
        $('#achievement-first-game').addClass('unlocked').effect('bounce', {times: 3}, 800);
    }
    
    // Collectionneur (5 jeux)
    if (gamesCount >= 5) {
        $('#achievement-collector').addClass('unlocked').effect('bounce', {times: 3}, 800);
    }
    
    // Wishlist (3 jeux dans la wishlist)
    if (wishlistCount >= 3) {
        $('#achievement-wishlist').addClass('unlocked').effect('bounce', {times: 3}, 800);
    }
}

/**
 * Charger les jeux récents
 */
function loadRecentGames(user) {
    if (!user.installed_games || user.installed_games.length === 0) {
        $('#recent-games').html('<p class="no-results">Aucun jeu installé</p>');
        return;
    }
    
    // Charger tous les jeux pour obtenir les détails
    $.ajax({
        url: 'php/api.php',
        method: 'GET',
        data: { action: 'get_games' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.games) {
                const allGames = response.games;
                const userGames = allGames.filter(game => user.installed_games.includes(game.id));
                
                // Afficher les 3 derniers jeux
                const recentGames = userGames.slice(-3).reverse();
                
                const container = $('#recent-games');
                container.empty();
                
                recentGames.forEach((game, index) => {
                    const gameItem = $(`
                        <div class="recent-game-item">
                            <img src="${game.image}" alt="${game.title}" width="60">
                            <div class="recent-game-info">
                                <h4>${game.title}</h4>
                                <p>${game.category}</p>
                            </div>
                            <button class="btn btn-primary btn-small play-game">▶️</button>
                        </div>
                    `);
                    
                    gameItem.hide().appendTo(container).delay(index * 150).fadeIn(400);
                });
            }
        }
    });
}

/**
 * Formater une date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
}

/**
 * Réinitialiser le bouton de soumission
 */
function resetButton() {
    $('.btn-text').show();
    $('.btn-loading').hide();
    $('button[type="submit"]').prop('disabled', false);
}
