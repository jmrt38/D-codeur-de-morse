# 🔠 Traducteur de Morse

## 📌 Présentation

Ce projet est un traducteur de Morse développé en **HTML, CSS et JavaScript vanilla** dans le cadre du Kata JS 6.

L'application permet de convertir un texte classique en code Morse et inversement, directement depuis une interface web simple et intuitive.

L'objectif de cet exercice est de mettre en pratique les fondamentaux de JavaScript, notamment la manipulation des tableaux, des objets, des fonctions, des méthodes de chaînes de caractères et la manipulation du DOM.

## ✨ Fonctionnalités

L'application propose deux fonctionnalités principales :

### 1. Texte vers Morse (Encodage)

- Saisir un texte dans le champ prévu à cet effet.
- Convertir automatiquement chaque lettre en son équivalent Morse.
- Utiliser `/` pour représenter les espaces entre les mots.
- Afficher le résultat dans une zone de texte dédiée.

**Exemple :**

```text
HELLO WORLD
```

Résultat :

```text
.... . .-.. .-.. --- / .-- --- .-. .-.. -..
```

### 2. Morse vers texte (Décodage)

- Saisir une séquence de code Morse.
- Séparer les lettres à l'aide d'espaces.
- Utiliser `/` pour séparer les mots.
- Convertir chaque code Morse en caractère latin.
- Afficher le texte traduit dans une zone dédiée.

**Exemple :**

```text
.... . .-.. .-.. --- / .-- --- .-. .-.. -..
```

Résultat :

```text
HELLO WORLD
```

## 🛠️ Technologies utilisées

- **HTML5** : structure de la page et organisation des éléments.
- **CSS3** : mise en forme, présentation et personnalisation de l'interface.
- **JavaScript (Vanilla JS)** : logique de traduction et interactions avec l'utilisateur.
- **Google Fonts** : utilisation des polices Barlow et Barlow Condensed.

Aucune bibliothèque ou framework JavaScript n'est nécessaire.

## 📂 Structure du projet

```text
traducteur-morse/
│
├── index.html      # Structure HTML de l'application
├── style.css       # Mise en forme et design
├── script.js       # Logique d'encodage et de décodage
└── README.md       # Documentation du projet
```

## 🚀 Installation et lancement

Aucune installation particulière n'est nécessaire.

1. Cloner le dépôt GitHub :

```bash
git clone URL_DU_DEPOT
```

2. Accéder au dossier du projet :

```bash
cd traducteur-morse
```

3. Ouvrir le fichier `index.html` dans un navigateur web.

Il est également possible d'utiliser l'extension **Live Server** de Visual Studio Code pour lancer le projet localement.

## ⚙️ Fonctionnement du JavaScript

Le fonctionnement du traducteur repose sur plusieurs fonctions :

### Encodage : texte vers Morse

| Fonction | Rôle |
|---|---|
| `getLatinCharacterList()` | Transforme une chaîne de caractères en tableau de lettres. |
| `translateLatinCharacter()` | Recherche l'équivalent Morse d'un caractère dans le dictionnaire `latinToMorse`. |
| `encode()` | Parcourt le tableau de caractères et convertit chaque lettre en Morse. |

### Décodage : Morse vers texte

| Fonction | Rôle |
|---|---|
| `getMorseCharacterList()` | Sépare les différents codes Morse dans un tableau. |
| `translateMorseCharacter()` | Recherche le caractère latin correspondant dans le dictionnaire `morseToLatin`. |
| `decode()` | Parcourt le tableau de codes Morse et convertit chaque code en caractère latin. |

### Manipulation du DOM

Deux fonctions supplémentaires gèrent les interactions avec l'utilisateur :

- `actionTradLvM()` : écoute le clic sur le bouton d'encodage et affiche le résultat.
- `actionTradMvL()` : écoute le clic sur le bouton de décodage et affiche le résultat.

Deux dictionnaires JavaScript permettent d'effectuer les conversions :

- `latinToMorse` : associe chaque lettre latine à son code Morse.
- `morseToLatin` : associe chaque code Morse à sa lettre latine.

## 📋 Limites actuelles

Le projet possède actuellement les limitations suivantes :

- Seules les lettres de A à Z sont prises en charge.
- Les espaces entre les mots sont représentés par `/`.
- Les accents, la ponctuation et les caractères spéciaux ne sont pas pris en charge.
- Les chiffres ne sont pas encore intégrés.
- Les caractères inconnus ne bénéficient pas encore d'une gestion spécifique.

## 🎯 Objectifs pédagogiques

Ce projet m'a permis de travailler plusieurs notions fondamentales de JavaScript :

- Déclaration et manipulation d'objets.
- Création et utilisation de fonctions.
- Conversion de chaînes de caractères en tableaux avec `split()` et l'opérateur spread (`...`).
- Parcours et transformation de tableaux avec `map()`.
- Manipulation des chaînes avec `toUpperCase()`.
- Manipulation du DOM avec `querySelector()`.
- Gestion des événements avec `addEventListener()`.
- Récupération des valeurs des champs avec `.value`.
- Affichage dynamique des résultats avec `textContent`.

---

**Projet réalisé dans le cadre de ma formation en développement web à Ada Tech School.**