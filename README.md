# TransportApp - Application de Gestion d'Obstacles

Application mobile React Native développée avec Expo GO pour la gestion d'obstacles de transport exceptionnel. L'application permet d'enregistrer, localiser et visualiser les obstacles rencontrés lors des transports.

## Fonctionnalités Principales

- Enregistrement d'obstacles avec description détaillée
- Géolocalisation automatique ou saisie manuelle des coordonnées
- Visualisation des obstacles sur une carte interactive
- Liste des contacts utiles avec appels directs
- Stockage local des données (fonctionne hors ligne)
- Interface en mode sombre moderne et stylée

## Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- Expo CLI installé globalement
- Application Expo Go sur votre téléphone

## Installation et Lancement

1. Cloner le projet et installer les dépendances :
```bash
cd transportApp
npm install
```

2. Lancer l'application en mode développement :
```bash
npx expo start
```

3. Scanner le QR code avec Expo Go sur votre téléphone

## Structure du Projet

- `app/` : Pages principales (obstacles, carte)
- `components/` : Composants réutilisables
- `contexts/` : Gestion du thème sombre
- `services/` : Stockage local avec AsyncStorage
- `types/` : Définitions TypeScript
- `data/` : Contacts fixes prédéfinis

## Technologies Utilisées

React Native, Expo, TypeScript, AsyncStorage, react-native-maps, expo-location
