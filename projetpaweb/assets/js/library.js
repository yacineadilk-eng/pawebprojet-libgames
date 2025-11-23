/**
 * Library.js - Gestion de la page "Mes Jeux"
 * Affichage des jeux installés et mini-jeux
 */

let installedGames = [];

$(document).ready(function() {
    loadInstalledGames();
    
    // Event listeners pour les mini-jeux
    $('.btn-play').on('click', function() {
        const gameName = $(this).data('game');
        playMinigame(gameName);
    });
    
    // Animation des cartes mini-jeux au survol
    $('.minigame-card').hover(
        function() {
            $(this).stop().animate({
                transform: 'scale(1.05)'
            }, 200);
        },
        function() {
            $(this).stop().animate({
                transform: 'scale(1)'
            }, 200);
        }
    );
});

/**
 * Charger les jeux installés
 */
function loadInstalledGames() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'get_user_games' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.games) {
                installedGames = response.games;
                displayInstalledGames(installedGames);
            } else {
                $('#no-installed').fadeIn(400);
                $('#installed-count').text('0 jeu installé');
            }
        },
        error: function() {
            showNotification('❌ Erreur lors du chargement des jeux', 'error');
            $('#no-installed').fadeIn(400);
        }
    });
}

/**
 * Afficher les jeux installés
 */
function displayInstalledGames(games) {
    const container = $('#installed-games');
    container.empty();
    
    if (games.length === 0) {
        $('#no-installed').fadeIn(400);
        $('#installed-count').text('0 jeu installé');
        return;
    }
    
    $('#no-installed').hide();
    $('#installed-count').text(`${games.length} jeu(x) installé(s)`);
    
    games.forEach((game, index) => {
        // Gérer l'image avec fallback
        const imageUrl = game.image || 'assets/images/games/default.jpg';
        
        // Bouton FitGirl si jeu gratuit
        let fitgirlButton = '';
        if (game.price === 0 && game.fitgirl_link) {
            fitgirlButton = `
                <a href="${game.fitgirl_link}" target="_blank" class="btn btn-success fitgirl-btn" style="margin-top: 5px; font-size: 0.9em;">
                    🎮 FitGirl Repack
                </a>
            `;
        }
        
        const card = $(`
            <div class="game-card" data-game-id="${game.id}">
                <img src="${imageUrl}" alt="${game.title}" class="game-image" onerror="this.src='assets/images/games/default.jpg'">
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <span class="game-category">${game.category}</span>
                    <div class="game-actions">
                        <button class="btn btn-primary btn-block play-game" data-game-id="${game.id}">
                            ▶️ Jouer
                        </button>
                        ${fitgirlButton}
                    </div>
                </div>
            </div>
        `);
        
        // Animation d'apparition progressive
        card.hide().appendTo(container).delay(index * 100).fadeIn(400);
        
        // Event listener
        card.find('.play-game').on('click', function() {
            showNotification('🎮 Lancement du jeu ' + game.title + '...', 'success');
            // Ici vous pourriez ajouter une vraie logique de lancement
        });
    });
    
    setupGameCardHover();
}

/**
 * Ouvrir un mini-jeu dans une modal
 */
function playMinigame(gameName) {
    const gameUrls = {
        'tictactoe': 'assets/games/tictactoe.html',
        'snake': 'assets/games/snake.html',
        'memory': 'assets/games/memory.html',
        'flappy': 'assets/games/flappy.html',
        'rps': 'assets/games/rps.html'
    };
    
    const gameTitles = {
        'tictactoe': '⭕ Tic-Tac-Toe',
        'snake': '🐍 Snake',
        'memory': '🧠 Memory',
        'flappy': '🐦 Flappy Bird',
        'rps': '✊ Pierre-Feuille-Ciseaux'
    };
    
    if (gameUrls[gameName]) {
        $('#minigame-title').text(gameTitles[gameName]);
        $('#minigame-frame').attr('src', gameUrls[gameName]);
        $('#minigame-modal').fadeIn(300);
        
        // Animation de la modal
        $('.modal-content').css({
            transform: 'scale(0.7)',
            opacity: 0
        }).animate({
            opacity: 1
        }, 300).css({
            transform: 'scale(1)'
        });
    }
}
