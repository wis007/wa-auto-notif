# Auto whatsapp notif bot v1

Dans cette version le bot est deja capable d'envoyer des notifications.

## Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- npm (Node Package Manager)

### Étapes d'installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/wis007/wa-auto-notif.git
   cd w-auto-notification
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Mettre à jour les modules à la dernière version**
   ```bash
   npm update
   ```

4. **Vérifier les dépendances obsolètes**
   ```bash
   npm audit fix
   ```

## Connexion d'un téléphone Android

1. **Lancer le bot**
   ```bash
   npm start
   ```

2. **Scannez le code QR**
   - Un code QR s'affichera dans le terminal
   - Ouvrez WhatsApp sur votre téléphone Android
   - Allez dans **Paramètres** → **Appareils liés**
   - Appuyez sur **Lier un appareil**
   - Scannez le code QR avec votre téléphone

3. **Authentification**
   - Les données de session seront sauvegardées dans le dossier session
   - Votre téléphone restera connecté même après le redémarrage du bot

## TODO

- [ ] Interface web pour gérer les notifications
- [ ] Système de planification des messages
- [ ] Support des groupes WhatsApp
- [ ] Intégration avec des webhooks externes
- [ ] Base de données pour historiser les messages
- [ ] Authentification et gestion des utilisateurs
- [ ] Tests unitaires
- [ ] Documentation API
- [ ] Support du multilingue
- [ ] Gestion des médias (images, vidéos, documents)