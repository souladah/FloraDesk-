# FloraDesk

FloraDesk est une application web de gestion d'inventaire pour pépinière. Elle permet de suivre le stock des plantes et de consulter la météo d'une ville pour adapter leur entretien.

**Application en ligne :** [souladah.github.io/FloraDesk-](https://souladah.github.io/FloraDesk-/)

**Dépôt GitHub public :** [souladah/FloraDesk-](https://github.com/souladah/FloraDesk-)

## Fonctionnalités

### Inventaire

- Affichage des plantes sous forme de cartes, avec catégorie, exposition, quantité et prix.
- Ajout, modification et suppression de plantes.
- Recherche par nom commun ou nom scientifique.
- Filtre par catégorie et tri par nom, prix ou quantité, dans les deux sens ; l'option « Tout » conserve l'ordre d'origine.
- Indicateurs du nombre de catégories représentées en stock, de la quantité totale et de la valeur du stock en DH.
- Badge « Stock critique » pour les plantes dont le stock est inférieur ou égal à 5.
- Messages adaptés lorsque l'inventaire est vide, qu'aucun résultat ne correspond ou que le chargement échoue.

Le formulaire vérifie les champs avant l'enregistrement : nom, nom scientifique optionnel, catégorie, exposition, quantité, prix et URL d'image optionnelle.

### Météo

- Recherche météo par ville, avec des suggestions de villes marocaines.
- Affichage de la température, de la vitesse du vent, des précipitations et de leur probabilité.
- Conseil d'entretien selon les conditions météo (gel, chaleur, vent, pluie ou conditions normales).
- États de chargement et messages d'erreur.

Les données météo proviennent des API de géocodage et de prévisions d'[Open-Meteo](https://open-meteo.com/), sans clé API.

### Persistance des données

Au premier chargement, l'inventaire est lu depuis `data/plants.json`. Les changements apportés à l'inventaire et la dernière ville consultée sont ensuite conservés dans le `localStorage` du navigateur.

## Captures d’écran

### Tableau de bord et météo

![Tableau de bord FloraDesk avec la météo et les indicateurs du stock](screenshots/dashboard-meteo.png)

### Inventaire avec des plantes

![Inventaire FloraDesk avec recherche, filtres et cartes de plantes](screenshots/inventaire.png)

### Inventaire vide

![État vide de l’inventaire FloraDesk](screenshots/inventaire-vide.png)

## Technologies

- HTML5 et JavaScript natif avec modules ES
- Tailwind CSS via le CDN navigateur
- Open-Meteo pour le géocodage et les prévisions météo
- `localStorage` pour conserver les données dans le navigateur

## Structure du projet

```text
FloraDesk-/
├── index.html
├── README.md
├── data/
│   └── plants.json
└── js/
    ├── main.js       # Initialisation et événements de l'interface
    ├── plants.js     # Chargement initial des plantes
    ├── crud.js       # Gestion de l'inventaire en mémoire
    ├── filters.js    # Recherche, filtre et tri
    ├── validation.js # Validation des formulaires
    ├── render.js     # Affichage des plantes, indicateurs et météo
    ├── weather.js    # Appels aux API Open-Meteo et conseils
    └── storage.js    # Accès au localStorage
```

## Lancer le projet en local

Les modules JavaScript et le chargement du fichier JSON nécessitent un serveur HTTP local. Depuis le dossier du projet, lancez par exemple :

```bash
python -m http.server 8000
```

Puis ouvrez [http://localhost:8000](http://localhost:8000).

Une connexion Internet est nécessaire pour charger Tailwind CSS et récupérer les données météo.
