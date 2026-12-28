# EventHub

EventHub est une application Angular qui présente les événements d'une association étudiante : ateliers, conférences et sport. On peut consulter les événements, voir leurs détails, les filtrer par catégorie et choisir ses favoris.

L'application fonctionne uniquement côté client : les données sont écrites dans le code TypeScript, sans API ni base de données.

Projet réalisé par **Roua Ouerfelli**.

## Versions utilisées

| Outil | Version |
| --- | --- |
| Angular | 21.2 |
| Angular CLI | 21.2.34 |
| TypeScript | 5.9 |
| Node.js | 22.23.4 |
| npm | 11 |
| Bootstrap | 4.6.2 |

## Installation et lancement

```bash
git clone https://github.com/rouaouerfelli/eventhub-angular21-ouerfelli-roua.git
cd eventhub-angular21-ouerfelli-roua
npm install
npm start
```

Ouvrir ensuite http://localhost:4200 dans le navigateur.

## Structure des composants

```
src/app
├── header          titre et menu de navigation
├── event-list      liste, filtre et favoris
│   └── events.ts   les 6 événements et le signal des favoris
├── event-card      carte d'un événement
├── event-details   page de détail
├── about           page À propos
├── not-found       page 404
├── app.routes.ts   les routes
└── app.config.ts   la configuration du routeur
```

- **Header** : affiche le titre de l'application et le menu. Il est visible sur toutes les pages.
- **EventList** : affiche la liste des événements, gère le filtre par catégorie et les favoris. C'est le composant parent des cartes.
- **EventCard** : affiche un événement sous forme de carte. Il reçoit l'événement avec `input()` et prévient le parent avec `output()` quand on clique sur le bouton des favoris.
- **EventDetails** : récupère l'identifiant dans l'URL et affiche toutes les informations de l'événement, ou un message si l'identifiant n'existe pas.
- **About** : présente l'application. Cette page est chargée en lazy loading.
- **NotFound** : s'affiche quand l'adresse demandée n'existe pas.

## Routes

| Adresse | Page |
| --- | --- |
| `/` | Redirection vers `/events` |
| `/events` | Liste des événements |
| `/events/:id` | Détail d'un événement |
| `/about` | À propos (lazy loading avec `loadComponent()`) |
| `**` | Page 404 |

## Fonctionnalités réalisées

- Affichage de 6 événements avec `@for`, et d'un message avec `@empty` si la liste est vide
- Ajout et retrait des favoris, avec un compteur mis à jour grâce aux Signals
- Filtre par catégorie
- Mise en forme des données avec les pipes `date`, `currency` et `uppercase`
- Page de détail avec une route paramétrée
- Menu qui distingue la page active avec `routerLinkActive`
- Affichage adapté à l'ordinateur et au téléphone

Les favoris sont gardés pendant la navigation, mais reviennent à zéro quand on recharge la page.

## Captures d'écran

### Liste des événements

![Liste des événements](captures/liste.png)

### Détail d'un événement

![Détail d'un événement](captures/detail.png)

### Affichage sur téléphone

![Affichage sur téléphone](captures/mobile.png)

### Lazy loading de la page À propos

![Chargement différé de la page À propos](captures/lazy-loading.png)
