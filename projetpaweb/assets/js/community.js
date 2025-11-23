/**
 * Community.js - Gestion de la page communauté
 * Publications, commentaires, likes, chat
 */

let currentUser = null;
let allPosts = [];
let selectedImage = null;

// Utilisateurs fictifs en ligne
const onlineUsers = [
    { id: 1, name: 'Alex Gamer', status: 'En jeu - Cyberpunk 2077', avatar: '🎮' },
    { id: 2, name: 'Sarah Pro', status: 'En ligne', avatar: '👾' },
    { id: 3, name: 'Mike Stream', status: 'En stream', avatar: '📹' },
    { id: 4, name: 'Luna Gaming', status: 'En ligne', avatar: '🌙' },
    { id: 5, name: 'Max Power', status: 'En jeu - Elden Ring', avatar: '⚔️' }
];

// Posts fictifs pour démo
const demoPosts = [
    {
        id: 1,
        author: 'Alex Gamer',
        avatar: '🎮',
        time: 'Il y a 2 heures',
        content: 'Je viens de finir Cyberpunk 2077 ! Quelle aventure incroyable ! Les graphismes sont époustouflants 🔥',
        likes: 24,
        comments: [
            { author: 'Sarah Pro', avatar: '👾', text: 'Trop bien ! Tu as pris quelle fin ?' },
            { author: 'Mike Stream', avatar: '📹', text: 'J\'y joue actuellement, c\'est fou !' }
        ]
    },
    {
        id: 2,
        author: 'Luna Gaming',
        avatar: '🌙',
        time: 'Il y a 5 heures',
        content: 'Qui veut jouer à Valorant ce soir ? On cherche un 5ème pour ranked 💪',
        likes: 15,
        comments: [
            { author: 'Max Power', avatar: '⚔️', text: 'Dispo ! Mon rang : Platine 2' }
        ]
    },
    {
        id: 3,
        author: 'Mike Stream',
        avatar: '📹',
        time: 'Il y a 1 jour',
        content: 'Stream ce soir à 20h sur Elden Ring ! Venez nombreux, on va affronter Malenia 🗡️',
        image: 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.png',
        likes: 42,
        comments: []
    }
];

$(document).ready(function() {
    loadCurrentUser();
    loadPosts();
    loadOnlineUsers();
    
    // Gestion de l'upload d'image
    $('#image-input').on('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                selectedImage = event.target.result;
                $('#image-preview').html(`
                    <img src="${selectedImage}" style="max-width: 200px; border-radius: 10px;">
                    <button onclick="removeImage()" style="margin-left: 10px;">❌</button>
                `);
            };
            reader.readAsDataURL(file);
        }
    });
});

function loadCurrentUser() {
    $.ajax({
        url: 'php/api.php',
        method: 'POST',
        data: { action: 'get_current_user' },
        dataType: 'json',
        success: function(response) {
            if (response.success && response.user) {
                currentUser = response.user;
                $('#user-name').text(currentUser.name);
            }
        }
    });
}

function loadPosts() {
    // Pour l'instant, afficher les posts de démo
    // En production, charger depuis la base de données
    allPosts = demoPosts;
    displayPosts();
}

function displayPosts() {
    const container = $('#posts-container');
    container.empty();
    
    allPosts.forEach(post => {
        const postHtml = `
            <div class="post-card" data-post-id="${post.id}">
                <div class="post-header">
                    <div class="post-avatar">${post.avatar}</div>
                    <div class="post-author-info">
                        <h3>${post.author}</h3>
                        <div class="post-time">${post.time}</div>
                    </div>
                </div>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<img src="${post.image}" class="post-image">` : ''}
                <div class="post-stats">
                    <button class="stat-btn like-btn" onclick="toggleLike(${post.id})">
                        <span>❤️</span>
                        <span class="like-count">${post.likes}</span>
                    </button>
                    <button class="stat-btn" onclick="toggleComments(${post.id})">
                        <span>💬</span>
                        <span>${post.comments.length}</span>
                    </button>
                    <button class="stat-btn">
                        <span>🔄</span>
                        <span>Partager</span>
                    </button>
                </div>
                <div class="comments-section" id="comments-${post.id}" style="display:none;">
                    ${post.comments.map(comment => `
                        <div class="comment">
                            <div class="comment-avatar">${comment.avatar}</div>
                            <div class="comment-content">
                                <div class="comment-author">${comment.author}</div>
                                <div class="comment-text">${comment.text}</div>
                            </div>
                        </div>
                    `).join('')}
                    <div class="comment-input">
                        <input type="text" placeholder="Écrire un commentaire..." id="comment-input-${post.id}">
                        <button class="btn-post" onclick="addComment(${post.id})">💬</button>
                    </div>
                </div>
            </div>
        `;
        container.append(postHtml);
    });
}

function createPost() {
    const content = $('#post-content').val().trim();
    
    if (!content) {
        showNotification('❌ Veuillez écrire quelque chose', 'error');
        return;
    }
    
    const newPost = {
        id: allPosts.length + 1,
        author: currentUser ? currentUser.name : 'Vous',
        avatar: '🎮',
        time: 'À l\'instant',
        content: content,
        image: selectedImage,
        likes: 0,
        comments: []
    };
    
    allPosts.unshift(newPost);
    displayPosts();
    
    // Réinitialiser
    $('#post-content').val('');
    selectedImage = null;
    $('#image-preview').empty();
    
    showNotification('✅ Publication créée !', 'success');
    
    // Animation d'apparition
    $('.post-card').first().hide().slideDown(400);
}

function removeImage() {
    selectedImage = null;
    $('#image-preview').empty();
}

function toggleLike(postId) {
    const post = allPosts.find(p => p.id === postId);
    if (post) {
        const likeBtn = $(`.post-card[data-post-id="${postId}"] .like-btn`);
        
        if (likeBtn.hasClass('liked')) {
            post.likes--;
            likeBtn.removeClass('liked');
        } else {
            post.likes++;
            likeBtn.addClass('liked');
            
            // Animation
            likeBtn.find('span:first').css('transform', 'scale(1.3)');
            setTimeout(() => {
                likeBtn.find('span:first').css('transform', 'scale(1)');
            }, 200);
        }
        
        likeBtn.find('.like-count').text(post.likes);
    }
}

function toggleComments(postId) {
    $(`#comments-${postId}`).slideToggle(300);
}

function addComment(postId) {
    const input = $(`#comment-input-${postId}`);
    const text = input.val().trim();
    
    if (!text) return;
    
    const post = allPosts.find(p => p.id === postId);
    if (post) {
        const newComment = {
            author: currentUser ? currentUser.name : 'Vous',
            avatar: '🎮',
            text: text
        };
        
        post.comments.push(newComment);
        
        const commentHtml = `
            <div class="comment" style="display:none;">
                <div class="comment-avatar">${newComment.avatar}</div>
                <div class="comment-content">
                    <div class="comment-author">${newComment.author}</div>
                    <div class="comment-text">${newComment.text}</div>
                </div>
            </div>
        `;
        
        $(`#comments-${postId} .comment-input`).before(commentHtml);
        $(`#comments-${postId} .comment`).last().slideDown(300);
        
        input.val('');
        
        // Mettre à jour le compteur
        $(`.post-card[data-post-id="${postId}"] .stat-btn`).eq(1).find('span:last').text(post.comments.length);
    }
}

function loadOnlineUsers() {
    const container = $('#online-users');
    
    onlineUsers.forEach(user => {
        const userHtml = `
            <div class="user-item" onclick="openChat('${user.name}', '${user.avatar}')">
                <div class="user-avatar-small">
                    ${user.avatar}
                    <div class="status-dot"></div>
                </div>
                <div class="user-info">
                    <h4>${user.name}</h4>
                    <div class="user-status">${user.status}</div>
                </div>
            </div>
        `;
        container.append(userHtml);
    });
}

let currentChatUser = null;

function openChat(userName, avatar) {
    currentChatUser = { name: userName, avatar: avatar };
    
    $('#chat-box').html(`
        <h4 style="color: var(--text-primary); margin-bottom: 15px;">💬 Chat avec ${userName}</h4>
        <div id="chat-messages"></div>
    `).slideDown(300);
    
    $('#chat-input').show();
    
    // Messages de démo
    $('#chat-messages').append(`
        <div class="chat-message">
            <strong>${userName}:</strong> Salut ! Tu veux jouer ?
        </div>
    `);
}

function sendMessage() {
    const input = $('#message-input');
    const text = input.val().trim();
    
    if (!text || !currentChatUser) return;
    
    const messageHtml = `
        <div class="chat-message own">
            <strong>Vous:</strong> ${text}
        </div>
    `;
    
    $('#chat-messages').append(messageHtml);
    $('#chat-box').scrollTop($('#chat-box')[0].scrollHeight);
    
    input.val('');
    
    // Réponse automatique après 1 seconde
    setTimeout(() => {
        const responses = [
            'Bien sûr ! On lance une partie ?',
            'Génial ! Je suis dispo maintenant',
            'Cool ! J\'arrive tout de suite',
            'OK ! On se retrouve dans le jeu'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        $('#chat-messages').append(`
            <div class="chat-message">
                <strong>${currentChatUser.name}:</strong> ${randomResponse}
            </div>
        `);
        $('#chat-box').scrollTop($('#chat-box')[0].scrollHeight);
    }, 1000);
}

function showNotification(message, type) {
    const notification = $('#notification');
    notification
        .removeClass('notification-success notification-error')
        .addClass('notification-' + type)
        .html(message)
        .fadeIn(300);
    
    setTimeout(() => notification.fadeOut(300), 3000);
}
