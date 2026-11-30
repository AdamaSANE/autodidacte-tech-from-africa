# Autodidacte Tech From Africa

Une initiative gratuite pour apprendre Python ensemble grâce à un parcours
structuré, des exercices, des projets pratiques et des sessions de mentorat.

## Site en ligne

Lien du site : [À ajouter](#)

## Présentation

Le site présente la mission de la communauté, le parcours de formation Python
basé sur la [Python Certification de freeCodeCamp](https://www.freecodecamp.org/learn/python-v9/),
les modalités de mentorat et un formulaire de candidature.

Le cursus couvre les fondamentaux de Python, la gestion des erreurs, la
programmation orientée objet, les structures de données, la récursion et les
algorithmes. Cinq projets sont à réaliser avant de pouvoir passer l'examen de
certification :

1. Build a User Configuration Manager
2. Build a Budget App
3. Build a Polygon Area Calculator
4. Build a Hash Table
5. Implement the Tower of Hanoi Algorithm

## Démarrer le site en local

Le projet est un site statique : aucune installation de dépendances n'est
nécessaire. Depuis la racine du dépôt, lancez un serveur local avec Python :

```powershell
python -m http.server 8000
```

Ouvrez ensuite [http://localhost:8000](http://localhost:8000) dans votre
navigateur. Pour arrêter le serveur, utilisez `Ctrl+C` dans le terminal.

## Structure du projet

```text
.
├── assets/
│   └── images/       # Logo et portrait du fondateur
├── css/
│   └── style.css     # Styles et mise en page responsive
├── js/
│   └── script.js     # Navigation mobile, proverbes et interactions du formulaire
└── index.html        # Contenu du site
```

## Technologies

- HTML
- CSS
- JavaScript natif
- Font Awesome pour les icônes

## Formulaire de candidature

Le formulaire vérifie les champs dans le navigateur et affiche une confirmation.
Il n'est pas relié à un serveur et ne transmet ni ne stocke les candidatures.
