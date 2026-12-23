# AmongUs-3Player

Prototype web d'un jeu de déduction sociale multijoueur.

## État actuel
- Page d'accueil responsive en français.
- Interface de création et de rejoindre une salle.
- Validation du pseudo et du code de salle.
- Aucun faux serveur : les salles en ligne ne sont pas encore activées.

## Prochaine étape : vrai multijoueur
Le site sera hébergé avec **GitHub Pages**. GitHub Pages ne fournit pas de serveur temps réel : un backend séparé sera nécessaire. Firebase (Authentication + Cloud Firestore ou Realtime Database) peut gérer les joueurs, les salles et l'état des parties.

Le nouveau jeu doit utiliser son propre projet Firebase, distinct de celui de RecToom.

## Roadmap
1. Connecter Firebase et sécuriser les règles d'accès.
2. Créer et rejoindre des salles avec un code.
3. Synchroniser les joueurs en temps réel.
4. Attribuer automatiquement les rôles au lancement.
5. Ajouter les manches, tâches, réunions et votes.
6. Ajouter le rôle spécial du juge et ses pouvoirs.

## Lancer
Ouvre index.html dans un navigateur pour voir l'interface. Pour publier avec GitHub Pages : **Settings → Pages → Deploy from a branch → main → /(root)**.