# 🌱 FloraDesk — Gestion de Pépinière & Météo Agricole

Application web **100 % Vanilla JavaScript** (sans framework) permettant à une pépinière de digitaliser la gestion de son inventaire et de consulter la météo locale pour anticiper l'arrosage.

> Projet individuel — Brief du 30/11/2026 au 04/12/2026 — Soutenance le 07/12/2026.

🔗 **Démo en ligne** : _à compléter (lien GitHub Pages / Netlify / Vercel)_

---

## 📋 Fonctionnalités

### Tableau de bord (KPIs)
Indicateurs calculés dynamiquement avec `filter` et `reduce` :
- **Références** : nombre de catégories représentées dans le stock.
- **Quantité totale** : nombre global d'unités en stock.
- **Valeur du stock** : somme `quantité × prix`, en DH.

### Météo de la pépinière
- Choix d'une ville dans la liste (Rabat, Youssoufia, Nador, Safi, Casablanca, Agadir, Marrakech, Meknès…) ou saisie libre.
- Données : température, vent, cumul journalier des précipitations et **conseil d'entretien** (gel, forte chaleur, vent fort, pluie, conditions normales).
- États gérés : **loader**, message d'erreur clair (réseau coupé, service indisponible, ville introuvable) via `try / catch`.
- API utilisée : [Open-Meteo](https://open-meteo.com/) (gratuite, sans clé API) — géocodage + prévisions.

### Gestion de l'inventaire (CRUD)
- Chargement initial depuis `data/plants.json` avec `fetch` (`async / await`).
- Affichage en **grille responsive de cartes**, sans rechargement de page.
- **Ajout** et **modification** via une modale accessible (`<dialog>`) avec formulaire pré-rempli.
- **Suppression** avec confirmation préalable.
- Badge rouge **« Stock critique »** dès que la quantité est ≤ 5.
- Validation du formulaire par **expressions régulières** (nom, nom scientifique, catégorie, exposition, quantité, prix, URL de l'image optionnelle), avec messages d'erreur et `aria-invalid`.

### Recherche, filtre et tri
- Recherche dynamique par nom commun ou nom scientifique.
- Filtre par catégorie : Plante d'intérieur, Aromatique, Arbre fruitier, Succulente, Plante ornementale.
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) et quantité (croissant / décroissant).
- **Empty state** adapté : inventaire vide ou aucun résultat.

### Bonus : persistance
- L'inventaire et la dernière ville consultée sont sauvegardés dans le `localStorage` et conservés après rechargement.

---

## 🛠️ Technologies

| Technologie | Usage |
|---|---|
| HTML5 sémantique | Structure et accessibilité |
| [Tailwind CSS 4](https://tailwindcss.com/) (CDN) | Mise en forme et responsive |
| JavaScript ES Modules | Logique, DOM, API |
| Open-Meteo API | Météo en temps réel |
| localStorage | Persistance des données |
| Git / GitHub Projects | Versioning et suivi Agile |

---

## 📁 Structure du projet

```
FloraDesk/
├── index.html
├── README.md
├── data/
│   └── plants.json        # Données initiales (120 plantes)
└── js/
    ├── main.js            # Point d'entrée, événements, orchestration
    ├── plants.js          # Chargement des données (localStorage puis JSON)
    ├── crud.js            # État en mémoire : ajout, modification, suppression
    ├── filters.js         # Recherche, filtre par catégorie, tri
    ├── validation.js      # Règles de validation par regex
    ├── render.js          # Rendu DOM : KPIs, cartes, états météo
    ├── weather.js         # Appels API Open-Meteo et conseils
    └── storage.js         # Accès au localStorage
```

**Principe d'architecture** : séparation entre données (`plants.js`, `crud.js`, `storage.js`), API (`weather.js`), logique métier (`filters.js`, `validation.js`) et affichage (`render.js`).

---

## 🚀 Installation et lancement

Les modules ES et `fetch` ne fonctionnent pas en ouvrant `index.html` par double-clic (erreur CORS). Il faut un serveur local.

```bash
# 1. Cloner le dépôt
git clone https://github.com/souladah/<nom-du-depot>.git
cd <nom-du-depot>

# 2. Lancer un serveur local (au choix)
npx serve .
# ou : extension « Live Server » de VS Code (clic droit sur index.html → Open with Live Server)
# ou : python -m http.server 8000
```

Puis ouvrir l'adresse affichée (par exemple `http://localhost:3000`).

> Une connexion Internet est nécessaire pour la météo et pour Tailwind (CDN).

---

## ✅ Règles de validation

| Champ | Règle |
|---|---|
| Nom | 2 à 60 caractères : lettres (accents inclus), espaces, apostrophe, tiret |
| Nom scientifique | Optionnel ; 3 à 60 lettres, espaces et tirets |
| Catégorie | Une des 5 catégories proposées |
| Exposition | Plein soleil, Mi-ombre, Ombre ou Lumière indirecte |
| Quantité | Entier positif ou nul |
| Prix | Nombre positif avec 2 décimales maximum |
| Image | Optionnelle ; URL commençant par `http://` ou `https://` |

---

## 🧪 Scénario de test rapide

1. Au chargement, la météo de la dernière ville (ou Rabat) s'affiche et les KPIs sont calculés.
2. Saisir une ville inexistante : un message d'erreur clair apparaît.
3. Couper le réseau puis recharger la météo : message d'erreur réseau.
4. Ajouter une plante avec une quantité de 3 : le badge « Stock critique » apparaît.
5. Soumettre un formulaire invalide : les erreurs s'affichent et le focus va sur le premier champ fautif.
6. Modifier puis supprimer une plante (avec confirmation) : les KPIs se mettent à jour.
7. Rechercher un terme sans résultat : l'empty state « Aucun résultat » s'affiche.
8. Recharger la page : l'inventaire et la ville sont conservés.

---

## 🌿 Workflow Git

- Commits **conventionnels** et atomiques (`feat`, `fix`, `docs`, `refactor`, `style`).
- Suivi Agile avec **GitHub Projects** (15 User Stories réparties sur 3 sprints).

Exemples :
```
feat(crud): ajouter la modale d'ajout et de modification
fix(weather): importer les fonctions météo et storage manquantes dans main.js
docs: ajouter le README
```

---

## 🔮 Améliorations possibles

- Suivi d'arrosage par dates.
- Module de vente rapide avec chiffre d'affaires.
- Export CSV de l'inventaire.

---

## 👤 Auteur

**Soulaimane Dahmani** — Projet de formation Front-End.