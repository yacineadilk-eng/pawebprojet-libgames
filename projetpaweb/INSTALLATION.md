# 🚀 Guide d'Installation Rapide - GameStore

## Installation en 3 minutes

### Option 1 : Serveur PHP Intégré (Recommandé pour le développement)

1. **Vérifier PHP**
   ```bash
   php -v
   ```
   ✅ Version requise : PHP 7.4 ou supérieur

2. **Naviguer dans le dossier**
   ```bash
   cd c:\Users\yacin\paweb\projetpaweb
   ```

3. **Démarrer le serveur**
   ```bash
   php -S localhost:8000
   ```

4. **Ouvrir le navigateur**
   ```
   http://localhost:8000/index.html
   ```

---

### Option 2 : XAMPP

1. **Installer XAMPP**
   - Télécharger : https://www.apachefriends.org/
   - Installer avec Apache + PHP

2. **Copier le projet**
   ```bash
   copier le dossier projetpaweb dans C:\xampp\htdocs\
   ```

3. **Démarrer Apache**
   - Ouvrir XAMPP Control Panel
   - Cliquer sur "Start" pour Apache

4. **Ouvrir le navigateur**
   ```
   http://localhost/projetpaweb/index.html
   ```

---

### Option 3 : WAMP

1. **Installer WAMP**
   - Télécharger : https://www.wampserver.com/
   - Installer avec configuration par défaut

2. **Copier le projet**
   ```bash
   copier le dossier projetpaweb dans C:\wamp64\www\
   ```

3. **Démarrer WAMP**
   - Cliquer sur l'icône WAMP
   - Attendre que l'icône devienne verte

4. **Ouvrir le navigateur**
   ```
   http://localhost/projetpaweb/index.html
   ```

---

## Compte de Test

Pour tester rapidement l'application :

### Créer un nouveau compte
1. Aller sur `inscription.html`
2. Remplir le formulaire :
   - **Nom** : John Doe
   - **Email** : john@example.com
   - **Mot de passe** : password123

### Ou utiliser un compte existant (si déjà créé)
- **Email** : john@example.com
- **Mot de passe** : password123

---

## Vérification de l'Installation

### ✅ Checklist

- [ ] La page d'accueil s'affiche correctement
- [ ] Le thème clair/sombre fonctionne (icône en haut à droite)
- [ ] Le formulaire d'inscription fonctionne
- [ ] La connexion fonctionne
- [ ] La page plateforme charge les 20 jeux
- [ ] La recherche en temps réel fonctionne
- [ ] Les filtres par catégorie fonctionnent
- [ ] L'ajout au panier fonctionne
- [ ] L'installation d'un jeu affiche la barre de progression
- [ ] Les mini-jeux se lancent dans "Ma Bibliothèque"

---

## Résolution des Problèmes Courants

### ❌ Erreur : "Call to undefined function session_start()"

**Solution** : Activer les sessions dans php.ini
```ini
session.save_path = "/tmp"
session.auto_start = 0
```

### ❌ Erreur : "Failed to open stream: Permission denied"

**Solution** : Donner les permissions au dossier data/
```bash
# Linux/Mac
chmod 755 data/
chmod 644 data/*.json

# Windows
Clic droit sur le dossier data > Propriétés > Sécurité > Modifier les permissions
```

### ❌ Les jeux ne s'affichent pas

**Solution** : Vérifier que `data/games.json` existe et contient des données

```bash
# Vérifier le fichier
cat data/games.json

# Ou sur Windows
type data\games.json
```

### ❌ AJAX ne fonctionne pas

**Solution** : Vérifier que le serveur PHP est bien démarré et que vous accédez via `http://localhost` et non `file://`

**Mauvais** : `file:///C:/Users/yacin/paweb/projetpaweb/index.html`  
**Bon** : `http://localhost:8000/index.html`

### ❌ Les styles ne s'appliquent pas

**Solution** : Vérifier que `assets/css/style.css` est accessible

1. Ouvrir la console du navigateur (F12)
2. Onglet "Network"
3. Recharger la page
4. Vérifier que `style.css` renvoie un code 200 (et non 404)

---

## Structure des Fichiers (Vérification)

Votre dossier doit contenir :

```
projetpaweb/
├── index.html              ✅
├── inscription.html        ✅
├── connexion.html          ✅
├── plateforme.html         ✅
├── mes-jeux.html          ✅
├── profil.html            ✅
├── jeu.html               ✅
├── assets/
│   ├── css/style.css      ✅
│   ├── js/
│   │   ├── main.js        ✅
│   │   ├── platform.js    ✅
│   │   ├── game-detail.js ✅
│   │   ├── library.js     ✅
│   │   └── profile.js     ✅
│   └── games/
│       ├── tictactoe.html ✅
│       ├── snake.html     ✅
│       ├── memory.html    ✅
│       ├── flappy.html    ✅
│       └── rps.html       ✅
├── php/
│   ├── api.php            ✅
│   ├── auth/auth.php      ✅
│   ├── functions/functions.php ✅
│   └── errors/error_handler.php ✅
├── data/
│   ├── games.json         ✅
│   └── users.json         ✅ (créé automatiquement)
├── DOCUMENTATION.md       ✅
├── README.md             ✅
└── INSTALLATION.md       ✅ (ce fichier)
```

---

## Commandes Utiles

### Vérifier la version PHP
```bash
php -v
```

### Vérifier les modules PHP
```bash
php -m
```

### Tester un fichier PHP
```bash
php -l fichier.php
```

### Afficher les erreurs PHP (développement)
Ajouter au début de `php/api.php` :
```php
error_reporting(E_ALL);
ini_set('display_errors', 1);
```

---

## Prochaines Étapes

1. ✅ Installation terminée
2. 📖 Lire la documentation complète : `DOCUMENTATION.md`
3. 🎮 Tester toutes les fonctionnalités
4. 💻 Explorer le code source
5. 🚀 Personnaliser l'application

---

## Support

Si vous rencontrez un problème :

1. **Vérifier la console du navigateur** (F12)
2. **Vérifier les logs PHP** (php_error.log)
3. **Relire ce guide d'installation**
4. **Consulter la documentation** (DOCUMENTATION.md)

---

## Contacts

- **Email** : votre.email@example.com
- **GitHub Issues** : [Créer un ticket](https://github.com/votre-username/gamestore/issues)

---

**Bonne découverte de GameStore ! 🎮**
