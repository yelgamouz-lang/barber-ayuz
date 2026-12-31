# Barber Ayuz — maquette front V3

Ouvrir : `index.html` servi par un petit serveur local (ex. `python -m http.server 5173`), puis http://localhost:5173.
Ajouter `?debug` à l'adresse pour afficher le compteur de fluidité (fps, ms/image, pire image).

## Fichiers
- `index.html` — la page complète (HTML, CSS, JS vanilla + GSAP/ScrollTrigger/Lenis en CDN).
- `tailwind.css` — Tailwind **compilé en statique** (plus de runtime CDN : c'était la première cause des saccades).
- `build/` — la config Tailwind et `npm run build` pour recompiler `tailwind.css` si on change des classes Tailwind.
- `fonts/` — y déposer `KinzelPremium.woff2` (ou .woff/.otf/.ttf). Sans le fichier, la page retombe sur Permanent Marker.

## V3 (30/12/2026) — fluidité, boutons, blanc neige, animations
- Fluidité : suppression du flou animé plein écran, du grain animé et du runtime Tailwind ; fond en nappes fixes composées GPU ; `isolation` sur le hero ; mesuré 60 fps / 16,6 ms par image, pire image 17–22 ms.
- Boutons : noir luxe (dégradé #1a1715 → #0b0a09), écriture blanc neige #fffafa, flèche or, filet or au survol. Libellés variés : Voir les prestations, Prendre rendez-vous, Choisir Ayuz…, Prochain fauteuil libre, Nous trouver, Confirmer le rendez-vous, Écrire sur WhatsApp, Appeler le salon.
- Section « Le salon » en blanc neige, encre noir luxe, or profond ; étiquettes inversées (noir sur or / or sur noir).
- Contrastes : plus de gris sur noir (encre #fffafa / #efe9df sur les fonds sombres), plus de noir sur gris.
- Animations : lettres « cinéma » (arrivent de dessous, tournées, floues → nettes), écriture manuscrite qui s'écrit de gauche à droite (`.ecrit`), soulignements dessinés, mots qui s'allument, chiffres qui roulent, fil d'or, comète or autour des boutons principaux, photos révélées colonne par colonne, lumière qui passe, inclinaison des cartes à la souris, lettres géantes du footer qui montent.
- Accessibilité : `prefers-reduced-motion` → page entière sans animation ; `aria-label` sur les titres découpés ; focus visible or.
- SEO : balises Open Graph, JSON-LD BarberShop, préchargement de l'image du hero.

## À remplacer avant mise en ligne
- Photos Unsplash de démonstration → photos du salon.
- Adresse, téléphone, WhatsApp (`wa.me/33600000000`), liens Instagram/TikTok, coordonnées de la carte (`bbox` de l'iframe OpenStreetMap).
- Le formulaire ne fait qu'une validation côté client : brancher l'envoi (SMS, e-mail, agenda) côté serveur.


## Page rendez-vous (`rendez-vous.html`)

- Tous les boutons « Prendre rendez-vous » de l'accueil y mènent (avec le choix pré-rempli : `?p=coupe|barbe|coupe-barbe|degrade&b=Ayuz`).
- Calendrier mois par mois (lundi fermé, 10 h – 20 h, vendredi jusqu'à 22 h), créneaux de 30 min, « Coupe + Barbe » prend 1 h.
- Les créneaux déjà pris s'affichent « réservé » : agenda de démonstration tiré au sort de façon stable, plus les réservations faites dans ce navigateur (`localStorage`, clé `ayuz-rdv`).
- Quatre prestations, quatre barbiers ou « n'importe » (premier fauteuil libre), prénom + téléphone, ticket blanc neige, export `.ics` et lien Google Agenda.
- Front-end seul : pour un vrai agenda partagé entre clients, il faut un back-end (ou Google Calendar / Cal.com / Zenchef) branché sur ce formulaire.
- Le style commun est dans `site.css` ; les classes Tailwind sont compilées dans `tailwind.css` (`cd build && npm run build`).
