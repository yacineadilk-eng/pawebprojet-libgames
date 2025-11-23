/**
 * Platform.js - Gestion de la page plateforme (boutique)
 * Utilise jQuery pour AJAX, animations, recherche, filtres
 */

let allGames = [];
let currentUser = null;
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'title-asc';

$(document).ready(function() {
    // Charger les jeux et l'utilisateur
    loadGames();
    loadCurrentUser();
    
    // ===== RECHERCHE EN TEMPS RÉEL =====
    $('#search-input').on('keyup', debounce(function() {
        currentSearch = $(this).val().trim();
        filterAndDisplayGames();
    }, 300));
    
    // ===== FILTRAGE PAR CATÉGORIE =====
    $('.category-link').on('click', function(e) {
        e.preventDefault();
        
        // Animation de sélection
        $('.category-link').removeClass('active');
        $(this).addClass('active');
        
        currentCategory = $(this).data('category');
        console.log('Catégorie sélectionnée:', currentCategory);
        $('#section-title').text(currentCategory === 'all' ? 'Tous les jeux' : currentCategory);
        
        filterAndDisplayGames();
    });
    
    // ===== TRI =====
    $('#sort-select').on('change', function() {
        currentSort = $(this).val();
        filterAndDisplayGames();
    });
    
    // ===== MODALS PANIER / WISHLIST =====
    $('#view-cart, .cart-icon').on('click', function() {
        loadCart();
        $('#cart-modal').fadeIn(300);
    });
    
    $('#view-wishlist').on('click', function() {
        loadWishlist();
        $('#wishlist-modal').fadeIn(300);
    });
});

/**
 * Charger tous les jeux depuis l'API
 */
function loadGames() {
    showLoading();
    
    $.ajax({
        url: 'php/api.php',
        method: 'GET',
        data: { action: 'get_games' },
        dataType: 'json',
        success: function(response) {
            hideLoading();
            
            if (response.success && response.games) {
                allGames = response.games;
                displayGames(allGames);
            } else {
                showNotification('❌ Erreur lors du chargement des jeux', 'error');
            }
        },
        error: function() {
            hideLoading();
            showNotification('❌ Erreur de connexion au serveur', 'error');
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
                updateCartCount(currentUser.cart || []);
                updateWishlistCount(currentUser.wishlist || []);
            }
        }
    });
}

/**
 * Filtrer et afficher les jeux
 */
function filterAndDisplayGames() {
    showLoading();
    
    let filteredGames = [...allGames]; // Créer une copie
    
    console.log('Total jeux:', filteredGames.length);
    console.log('Filtre catégorie:', currentCategory);
    console.log('Filtre recherche:', currentSearch);
    
    // Filtrer par catégorie
    if (currentCategory !== 'all') {
        filteredGames = filteredGames.filter(game => {
            const gameCategory = (game.category || '').trim();
            const filterCategory = (currentCategory || '').trim();
            const match = gameCategory.toLowerCase() === filterCategory.toLowerCase();
            if (!match) {
                console.log(`Jeu "${game.title}" ignoré - catégorie: "${gameCategory}" vs "${filterCategory}"`);
            }
            return match;
        });
        console.log('Après filtre catégorie:', filteredGames.length);
    }
    
    // Filtrer par recherche
    if (currentSearch) {
        filteredGames = filteredGames.filter(game =>
            game.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            game.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            game.category.toLowerCase().includes(currentSearch.toLowerCase())
        );
        console.log('Après filtre recherche:', filteredGames.length);
    }
    
    // Trier
    filteredGames = sortGames(filteredGames, currentSort);
    
    setTimeout(function() {
        hideLoading();
        displayGames(filteredGames);
    }, 300);
}

/**
 * Trier les jeux
 */
function sortGames(games, sortType) {
    const [field, order] = sortType.split('-');
    
    return games.sort((a, b) => {
        let valA = a[field];
        let valB = b[field];
        
        if (typeof valA === 'string') {
            valA = valA.toLowerCase();
            valB = valB.toLowerCase();
        }
        
        if (order === 'asc') {
            return valA > valB ? 1 : -1;
        } else {
            return valA < valB ? 1 : -1;
        }
    });
}

/**
 * Afficher les jeux dans la grille
 */
function displayGames(games) {
    const gamesGrid = $('#games-grid');
    gamesGrid.empty();
    
    if (games.length === 0) {
        $('#no-results').fadeIn(300);
        $('#games-count').text('Aucun jeu trouvé');
        return;
    }
    
    $('#no-results').hide();
    $('#games-count').text(`${games.length} jeu(x) disponible(s)`);
    
    // Créer les cartes de jeux avec animation
    games.forEach((game, index) => {
        const card = createGameCard(game);
        card.hide();
        gamesGrid.append(card);
        card.delay(index * 50).fadeIn(400);
    });
    
    setupGameCardHover();
}

/**
 * Créer une carte de jeu
 */
function createGameCard(game) {
    const isInCart = currentUser && currentUser.cart.includes(game.id);
    const isInWishlist = currentUser && currentUser.wishlist.includes(game.id);
    
    // Gérer l'image avec fallback
    const imageUrl = game.image || 'assets/images/games/default.jpg';
    
    // Bouton FitGirl si jeu gratuit
    let fitgirlButton = '';
    if (game.price === 0 && game.fitgirl_link) {
        fitgirlButton = `
            <a href="${game.fitgirl_link}" target="_blank" class="fitgirl-btn" title="Télécharger version FitGirl Repack">
                <span class="fitgirl-icon">🎮</span> FitGirl Repack
            </a>
        `;
    }
    
    const card = $(`
        <div class="game-card" data-game-id="${game.id}">
            <img src="${imageUrl}" alt="${game.title}" class="game-image" onerror="this.src='assets/images/games/default.jpg'">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <span class="game-category">${game.category}</span>
                <p class="game-price">${formatPrice(game.price)}</p>
                ${fitgirlButton}
                <div class="game-actions">
                    <button class="icon-btn btn-primary view-game" title="Voir les détails">
                        👁️
                    </button>
                    <button class="icon-btn ${isInCart ? 'btn-success' : 'btn-secondary'} add-to-cart" title="Ajouter au panier">
                        ${isInCart ? '✓' : '🛒'}
                    </button>
                    <button class="icon-btn ${isInWishlist ? 'btn-danger' : 'btn-secondary'} add-to-wishlist" title="Ajouter à la wishlist">
                        ${isInWishlist ? '💖' : '❤️'}
                    </button>
                </div>
            </div>
        </div>
    `);
    
    // Event listeners
    card.find('.view-game, .game-title, .game-image').on('click', function() {
        window.location.href = `jeu.html?id=${game.id}`;
    });
    
    card.find('.add-to-cart').on('click', function(e) {
        e.stopPropagation();
        addToCart(game.id, $(this));
    });
    
    card.find('.add-to-wishlist').on('click', function(e) {
        e.stopPropagation();
        addToWishlist(game.id, $(this));
    });
    
    return card;
}

/**
 * Ajouter un jeu au panier
 */
function addToCart(gameId, button) {
    // Animation du bouton
    button.addClass('loading').prop('disabled', true);
    
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'add_to_cart',
            game_id: gameId
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                // Animation de succès
                button.removeClass('loading btn-secondary')
                      .addClass('btn-success')
                      .html('✓')
                      .effect('bounce', {times: 3}, 500);
                
                showNotification('✅ Jeu ajouté au panier', 'success');
                
                // Mettre à jour le compteur avec animation
                if (currentUser) {
                    currentUser.cart.push(gameId);
                    updateCartCount(currentUser.cart);
                }
            } else {
                showNotification('❌ ' + response.error, 'error');
                button.removeClass('loading').prop('disabled', false);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de l\'ajout au panier', 'error');
            button.removeClass('loading').prop('disabled', false);
        }
    });
}

/**
 * Ajouter un jeu à la wishlist
 */
function addToWishlist(gameId, button) {
    button.addClass('loading').prop('disabled', true);
    
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'add_to_wishlist',
            game_id: gameId
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                button.removeClass('loading btn-secondary')
                      .addClass('btn-danger')
                      .html('💖')
                      .effect('bounce', {times: 3}, 500);
                
                showNotification('✅ Jeu ajouté à la wishlist', 'success');
                
                if (currentUser) {
                    currentUser.wishlist.push(gameId);
                    updateWishlistCount(currentUser.wishlist);
                }
            } else {
                showNotification('❌ ' + response.error, 'error');
                button.removeClass('loading').prop('disabled', false);
            }
        },
        error: function() {
            showNotification('❌ Erreur lors de l\'ajout à la wishlist', 'error');
            button.removeClass('loading').prop('disabled', false);
        }
    });
}

/**
 * Charger le panier
 */
function loadCart() {
    const cartItems = $('#cart-items');
    cartItems.html('<p>Chargement...</p>');
    
    if (!currentUser || !currentUser.cart || currentUser.cart.length === 0) {
        cartItems.html('<p class="no-results">Votre panier est vide 🛒</p>');
        $('#cart-total').text('0.00 €');
        return;
    }
    
    const cartGames = allGames.filter(game => currentUser.cart.includes(game.id));
    let total = 0;
    
    cartItems.empty();
    
    cartGames.forEach(game => {
        total += parseFloat(game.price);
        
        const item = $(`
            <div class="cart-item">
                <img src="${game.image}" alt="${game.title}" width="80">
                <div class="cart-item-info">
                    <h4>${game.title}</h4>
                    <p>${formatPrice(game.price)}</p>
                </div>
                <button class="btn btn-danger btn-small remove-from-cart" data-game-id="${game.id}">
                    🗑️ Retirer
                </button>
            </div>
        `);
        
        item.hide().appendTo(cartItems).slideDown(300);
    });
    
    $('#cart-total').text(formatPrice(total));
    
    // Event listener pour retirer du panier
    $('.remove-from-cart').on('click', function() {
        const gameId = parseInt($(this).data('game-id'));
        removeFromCart(gameId, $(this).closest('.cart-item'));
    });
    
    // Bouton checkout
    $('#checkout-btn').off('click').on('click', function() {
        showNotification('🎉 Fonctionnalité de paiement à venir !', 'success');
    });
}

/**
 * Retirer du panier
 */
function removeFromCart(gameId, itemElement) {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'remove_from_cart',
            game_id: gameId
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                // Animation de suppression
                itemElement.slideUp(300, function() {
                    $(this).remove();
                    
                    if (currentUser) {
                        currentUser.cart = currentUser.cart.filter(id => id !== gameId);
                        updateCartCount(currentUser.cart);
                        
                        // Recharger le panier
                        if (currentUser.cart.length === 0) {
                            loadCart();
                        }
                    }
                });
                
                showNotification('✅ Jeu retiré du panier', 'success');
                
                // Recharger l'affichage pour mettre à jour les boutons
                filterAndDisplayGames();
            }
        }
    });
}

/**
 * Charger la wishlist
 */
function loadWishlist() {
    const wishlistItems = $('#wishlist-items');
    wishlistItems.html('<p>Chargement...</p>');
    
    if (!currentUser || !currentUser.wishlist || currentUser.wishlist.length === 0) {
        wishlistItems.html('<p class="no-results">Votre wishlist est vide ❤️</p>');
        return;
    }
    
    const wishlistGames = allGames.filter(game => currentUser.wishlist.includes(game.id));
    
    wishlistItems.empty();
    
    wishlistGames.forEach(game => {
        const item = $(`
            <div class="cart-item">
                <img src="${game.image}" alt="${game.title}" width="80">
                <div class="cart-item-info">
                    <h4>${game.title}</h4>
                    <p>${formatPrice(game.price)}</p>
                </div>
                <button class="btn btn-danger btn-small remove-from-wishlist" data-game-id="${game.id}">
                    🗑️ Retirer
                </button>
            </div>
        `);
        
        item.hide().appendTo(wishlistItems).slideDown(300);
    });
    
    // Event listener pour retirer de la wishlist
    $('.remove-from-wishlist').on('click', function() {
        const gameId = parseInt($(this).data('game-id'));
        removeFromWishlist(gameId, $(this).closest('.cart-item'));
    });
}

/**
 * Retirer de la wishlist
 */
function removeFromWishlist(gameId, itemElement) {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: {
            action: 'remove_from_wishlist',
            game_id: gameId
        },
        dataType: 'json',
        success: function(response) {
            if (response.success) {
                itemElement.slideUp(300, function() {
                    $(this).remove();
                    
                    if (currentUser) {
                        currentUser.wishlist = currentUser.wishlist.filter(id => id !== gameId);
                        updateWishlistCount(currentUser.wishlist);
                        
                        if (currentUser.wishlist.length === 0) {
                            loadWishlist();
                        }
                    }
                });
                
                showNotification('✅ Jeu retiré de la wishlist', 'success');
                filterAndDisplayGames();
            }
        }
    });
}
