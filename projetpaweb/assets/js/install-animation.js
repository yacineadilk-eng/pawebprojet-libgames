/**
 * Installation popup avec animation FitGirl + uTorrent
 */

// Messages aléatoires pendant l'installation
const installMessages = [
    "🔍 Vérification de l'intégrité des fichiers...",
    "📦 Extraction des archives...",
    "🔧 Installation des dépendances...",
    "⚙️ Configuration du runtime...",
    "🎮 Installation de DirectX...",
    "📝 Création des raccourcis...",
    "🔐 Application des patchs...",
    "✨ Finalisation de l'installation...",
    "🎉 Repack terminé avec succès !"
];

function showInstallPopup(game) {
    const popup = $(`
        <div class="install-overlay" id="install-overlay">
            <div class="install-popup">
                <div class="install-header">
                    <img src="https://i.imgur.com/zQ6Q0Yp.png" alt="FitGirl" class="fitgirl-logo">
                    <h2>Installation en cours</h2>
                    <img src="https://i.imgur.com/KjVX0Yp.png" alt="uTorrent" class="utorrent-logo">
                </div>
                
                <div class="install-game-info">
                    <img src="${game.image}" alt="${game.title}" class="install-game-image">
                    <div class="install-game-details">
                        <h3>${game.title}</h3>
                        <p class="install-size">Taille : ${game.size}</p>
                        <p class="install-developer">${game.developer}</p>
                    </div>
                </div>

                <div class="torrent-info">
                    <div class="torrent-icon">🌐</div>
                    <div class="torrent-details">
                        <div class="torrent-name">${game.title.replace(/[^a-zA-Z0-9]/g, '_')}_FitGirl_Repack.torrent</div>
                        <div class="torrent-stats">
                            <span class="seeds">🌱 Seeds: <span id="seeds-count">1247</span></span>
                            <span class="peers">👥 Peers: <span id="peers-count">3821</span></span>
                            <span class="speed">⚡ <span id="download-speed">0 MB/s</span></span>
                        </div>
                    </div>
                </div>

                <div class="install-progress-container">
                    <div class="install-progress-bar">
                        <div class="install-progress-fill" id="progress-fill"></div>
                        <div class="install-progress-text" id="progress-text">0%</div>
                    </div>
                    <div class="install-status" id="install-status">Préparation de l'installation...</div>
                </div>

                <div class="install-console" id="install-console">
                    <div class="console-line">$ Initializing FitGirl Repack Installer v3.7.2</div>
                </div>

                <button class="btn-cancel" id="cancel-install">Annuler</button>
            </div>
        </div>
    `);

    $('body').append(popup);
    popup.hide().fadeIn(300);

    // Lancer l'animation d'installation
    startInstallAnimation(game);
}

function startInstallAnimation(game) {
    let progress = 0;
    let messageIndex = 0;
    let speed = 0;

    // Animation de la barre de progression
    const progressInterval = setInterval(function() {
        progress += Math.random() * 3 + 1;
        
        if (progress > 100) {
            progress = 100;
            clearInterval(progressInterval);
            setTimeout(() => completeInstallation(game), 1000);
        }

        // Mettre à jour la barre
        $('#progress-fill').css('width', progress + '%');
        $('#progress-text').text(Math.round(progress) + '%');

        // Vitesse de téléchargement aléatoire
        speed = (Math.random() * 15 + 5).toFixed(2);
        $('#download-speed').text(speed + ' MB/s');

        // Seeds et peers aléatoires
        $('#seeds-count').text(Math.floor(Math.random() * 500 + 1000));
        $('#peers-count').text(Math.floor(Math.random() * 2000 + 3000));

    }, 200);

    // Messages dans la console
    const consoleInterval = setInterval(function() {
        if (messageIndex < installMessages.length) {
            const message = installMessages[messageIndex];
            $('#install-status').text(message);
            
            const consoleLine = $('<div class="console-line"></div>').text('$ ' + message);
            $('#install-console').append(consoleLine);
            $('#install-console').scrollTop($('#install-console')[0].scrollHeight);
            
            messageIndex++;
        } else {
            clearInterval(consoleInterval);
        }
    }, 1500);

    // Bouton annuler
    $('#cancel-install').on('click', function() {
        clearInterval(progressInterval);
        clearInterval(consoleInterval);
        $('#install-overlay').fadeOut(300, function() {
            $(this).remove();
        });
    });
}

function completeInstallation(game) {
    // Appeler l'API pour ajouter le jeu à la bibliothèque
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'install_game',
            game_id: game.id
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                $('#install-status').html('✅ <strong>Installation terminée !</strong>');
                $('#progress-fill').css('background', 'linear-gradient(90deg, #28a745, #20c997)');
                
                setTimeout(function() {
                    $('#install-overlay').fadeOut(300, function() {
                        $(this).remove();
                    });
                    
                    showNotification('✅ ' + game.title + ' a été installé avec succès !', 'success');
                    
                    // Rafraîchir la page ou rediriger
                    setTimeout(() => {
                        window.location.href = 'mes-jeux.html';
                    }, 1500);
                }, 2000);
            } else {
                $('#install-status').html('❌ <strong>Erreur lors de l\'installation</strong>');
                $('#progress-fill').css('background', '#dc3545');
            }
        },
        error: function() {
            $('#install-status').html('❌ <strong>Erreur de connexion</strong>');
            $('#progress-fill').css('background', '#dc3545');
        }
    });
}

// Fonction utilitaire pour les notifications
function showNotification(message, type) {
    const notification = $('#notification');
    if (notification.length) {
        notification
            .removeClass('notification-success notification-error')
            .addClass('notification-' + type)
            .html(message)
            .fadeIn(300);
        
        setTimeout(() => notification.fadeOut(300), 5000);
    }
}
