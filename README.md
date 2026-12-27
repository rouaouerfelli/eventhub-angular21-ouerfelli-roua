# EventHub- RouaOuerfelli

Application Angular 21 qui présente les événements d'une association étudiante.

## Rôle des composants

- **Header** : affiche le titre de l'application et le menu de navigation. Il est visible sur toutes les pages.
- **EventList** : contient la liste des événements et l'affiche. C'est le composant parent des cartes.
- **EventCard** : affiche un seul événement sous forme de carte. Il reçoit l'événement depuis EventList.
- **EventDetails** : affiche toutes les informations d'un événement, choisi grâce à l'identifiant dans l'URL.
- **NotFound** : affiche une page 404 quand l'adresse demandée n'existe pas.
