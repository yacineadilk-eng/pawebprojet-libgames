/**
 * Main JavaScript file avec jQuery
 * Gestion globale de l'application GameStore
 */

$(document).ready(function() {
    // ===== GESTION DU THÈME (CLAIR/SOMBRE) =====
    initTheme();
    
    // ===== VÉRIFICATION DE L'AUTHENTIFICATION =====
    checkAuth();
    
    // ===== DÉCONNEXION =====
    $('#logout-btn').on('click', function(e) {
        e.preventDefault();
        logout();
    });
});

/**
 * Initialiser le thème (clair/sombre)
 * Utilise localStorage pour mémoriser la préférence
 */
function initTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    if (currentTheme === 'light') {
        $('body').addClass('light-theme');
        $('#theme-toggle').text('☀️');
    } else {
        $('body').removeClass('light-theme');
        $('#theme-toggle').text('🌙');
    }
    
    // Toggle theme avec animation
    $('#theme-toggle').on('click', function() {
        $('body').toggleClass('light-theme');
        
        // Animation de transition
        $('body').fadeOut(200, function() {
            $(this).fadeIn(200);
        });
        
        if ($('body').hasClass('light-theme')) {
            localStorage.setItem('theme', 'light');
            $(this).text('☀️');
        } else {
            localStorage.setItem('theme', 'dark');
            $(this).text('🌙');
        }
    });
}

/**
 * Vérifier si l'utilisateur est connecté
 */
function checkAuth() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'check_auth' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.user) {
                // Utilisateur connecté
                $('#user-name').text(response.user.name);
                
                // Mettre à jour les compteurs
                updateCartCount(response.user.cart || []);
                updateWishlistCount(response.user.wishlist || []);
            } else {
                // Utilisateur non connecté - rediriger vers connexion si nécessaire
                const protectedPages = ['plateforme.html', 'mes-jeux.html', 'profil.html', 'jeu.html'];
                const currentPage = window.location.pathname.split('/').pop();
                
                if (protectedPages.includes(currentPage)) {
                    window.location.href = 'connexion.html';
                }
            }
        },
        error: function() {
            console.log('Erreur lors de la vérification de l\'authentification');
        }
    });
}

/**
 * Déconnexion
 */
function logout() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'logout' },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                showNotification('✅ Déconnexion réussie', 'success');
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 1000);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de la déconnexion', 'error');
        }
    });
}

/**
 * Afficher une notification avec effet fadeIn/fadeOut
 */
function showNotification(message, type) {
    let notification = $('#notification');
    
    // Si la notification n'existe pas, la créer
    if (notification.length === 0) {
        notification = $('<div id="notification" class="notification-toast"></div>');
        $('body').append(notification);
    }
    
    notification
        .removeClass('notification-success notification-error')
        .addClass('notification-' + type)
        .html(message)
        .fadeIn(300);
    
    // Auto-hide après 5 secondes avec fadeOut
    setTimeout(function() {
        notification.fadeOut(300);
    }, 5000);
}

/**
 * Mettre à jour le compteur du panier
 */
function updateCartCount(cart) {
    const count = cart.length;
    $('#cart-count, #cart-count-sidebar').text(count).fadeIn(300);
    
    if (count > 0) {
        $('#cart-count').addClass('badge');
    } else {
        $('#cart-count').removeClass('badge');
    }
}

/**
 * Mettre à jour le compteur de la wishlist
 */
function updateWishlistCount(wishlist) {
    const count = wishlist.length;
    $('#wishlist-count').text(count).fadeIn(300);
}

/**
 * Formater le prix
 */
function formatPrice(price) {
    if (price === 0 || price === '0') {
        return 'Gratuit';
    }
    return parseFloat(price).toFixed(2).replace('.', ',') + ' €';
}

/**
 * Générer les étoiles de notation
 */
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    
    if (halfStar) {
        stars += '⭐';
    }
    
    return stars;
}

/**
 * Animation de la carte de jeu au survol
 */
function setupGameCardHover() {
    $('.game-card').hover(
        function() {
            $(this).stop().animate({
                marginTop: '-10px'
            }, 200);
        },
        function() {
            $(this).stop().animate({
                marginTop: '0px'
            }, 200);
        }
    );
}

/**
 * Fermer les modals au clic sur le bouton de fermeture ou en dehors
 */
function setupModalClose() {
    $('.modal-close').on('click', function() {
        $(this).closest('.modal').fadeOut(300);
    });
    
    $('.modal').on('click', function(e) {
        if ($(e.target).hasClass('modal')) {
            $(this).fadeOut(300);
        }
    });
}

/**
 * Gestion des tabs
 */
function setupTabs() {
    $('.tab-btn').on('click', function() {
        const targetTab = $(this).data('tab');
        
        // Animer le changement d'onglet
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        
        $('.tab-content').fadeOut(200, function() {
            $('#' + targetTab + '-tab').fadeIn(300).addClass('active');
        }).removeClass('active');
    });
}

/**
 * Effet parallax sur le scroll
 */
function setupParallax() {
    $(window).on('scroll', function() {
        const scrolled = $(window).scrollTop();
        $('.hero-content').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });
}

/**
 * Animation au scroll - éléments apparaissent progressivement
 */
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible').fadeIn(800);
            }
        });
    }, { threshold: 0.1 });
    
    $('.feature-card, .category-card, .game-card').each(function() {
        observer.observe(this);
    });
}

/**
 * Debounce function pour optimiser les recherches
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Valider un email
 */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Animation de chargement
 */
function showLoading() {
    $('#loading').fadeIn(300);
    $('#games-grid').fadeOut(200);
}

function hideLoading() {
    $('#loading').fadeOut(300);
    $('#games-grid').fadeIn(300);
}

/**
 * Copier du texte dans le presse-papier
 */
function copyToClipboard(text) {
    const tempInput = $('<input>');
    $('body').append(tempInput);
    tempInput.val(text).select();
    document.execCommand('copy');
    tempInput.remove();
    showNotification('✅ Copié dans le presse-papier', 'success');
}

/**
 * Obtenir un paramètre de l'URL
 */
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

/**
 * Sauvegarder dans le localStorage
 */
function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.error('Erreur lors de la sauvegarde:', e);
        return false;
    }
}

/**
 * Récupérer depuis le localStorage
 */
function getFromLocalStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        console.error('Erreur lors de la récupération:', e);
        return defaultValue;
    }
}

/**
 * Animation de compteur (compte de 0 à X)
 */
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(function() {
        current += increment;
        $(element).text(Math.floor(current));
        
        if (current >= end) {
            $(element).text(end);
            clearInterval(timer);
        }
    }, 16);
}

/**
 * Effet de shake sur un élément (pour les erreurs)
 */
function shakeElement(element) {
    $(element).animate({ marginLeft: '-10px' }, 100)
              .animate({ marginLeft: '10px' }, 100)
              .animate({ marginLeft: '-10px' }, 100)
              .animate({ marginLeft: '10px' }, 100)
              .animate({ marginLeft: '0px' }, 100);
}

/**
 * Créer un effet confetti (pour les succès)
 */
function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = $('<div class="confetti"></div>');
        confetti.css({
            position: 'fixed',
            width: '10px',
            height: '10px',
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: Math.random() * window.innerWidth + 'px',
            top: '-20px',
            opacity: 1,
            borderRadius: '50%'
        });
        
        $('body').append(confetti);
        
        confetti.animate({
            top: window.innerHeight + 'px',
            left: '+=' + (Math.random() * 200 - 100) + 'px',
            opacity: 0
        }, 3000 + Math.random() * 2000, function() {
            $(this).remove();
        });
    }
}

/**
 * Initialiser les tooltips
 */
function initTooltips() {
    $('[data-tooltip]').hover(
        function() {
            const tooltipText = $(this).data('tooltip');
            const tooltip = $('<div class="tooltip"></div>').text(tooltipText);
            $('body').append(tooltip);
            
            const offset = $(this).offset();
            tooltip.css({
                top: offset.top - tooltip.outerHeight() - 10,
                left: offset.left + ($(this).outerWidth() / 2) - (tooltip.outerWidth() / 2)
            }).fadeIn(200);
        },
        function() {
            $('.tooltip').fadeOut(200, function() {
                $(this).remove();
            });
        }
    );
}

// Initialiser les fonctions au chargement
$(document).ready(function() {
    setupModalClose();
    setupTabs();
    initTooltips();
});
