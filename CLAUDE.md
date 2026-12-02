# Sites vitrines · méthode de travail

Ce dépôt contient un site par dossier, publié par GitHub Pages :
`https://philemonkuster.github.io/sites/<dossier>/`.
La page `index.html` à la racine liste tous les sites.

## Ce que l'utilisateur attend

L'utilisateur envoie un lien Google Maps (ou le nom d'un commerce). Il veut que tout soit fait
**de A à Z sans rien avoir à valider** : recherches, site, vérification, mise en ligne. Il parle
français, en langage simple et non technique. On ne lui pose pas de questions en cours de route :
on fait des choix raisonnables et on les liste à la fin.

## Étapes

1. **Rechercher partout** : recherche web (nom + ville), annuaires (Digibao, Unib-France,
   Alentoor, Bottin, Restaurant Guru, Le French Guide…), site de la mairie, office de tourisme,
   Facebook, Instagram, TikTok, Linktree, plateformes de réservation (Planity, Treatwell,
   Resaclick…). Relever : activité, adresse, téléphone, e-mail, horaires, prestations et prix,
   présentation, note Google, réseaux sociaux, vraies photos et logo.
   Quand les sources se contredisent (horaires…), retenir les plus concordantes et le signaler.
   Si un site bloque l'accès automatique, ne pas contourner : passer par d'autres sources.
2. **Photos** : d'abord les vraies photos du commerce (fiche tourisme, annuaires, Linktree,
   leur site). Compléter avec des photos libres (Openverse, licences CC BY, CC BY-SA, CC0 ou
   domaine public uniquement, jamais « ND » ni « NC »), puis les créditer dans `credits.html`.
   **Chaque photo doit montrer exactement ce qu'elle illustre** (ingrédients d'une pizza,
   prestation précise…). Vérifier chaque image en la regardant. Sans photo fidèle, mettre une
   icône plutôt qu'une image trompeuse. Retirer les filigranes par recadrage.
3. **Construire le site** dans un nouveau dossier, en partant du site le plus récent
   (`le-bailli/` comme modèle) : même structure (ouverture, bandeau, conseil, 4 étapes,
   incontournables, carte avec onglets et recherche, section foncée, histoire et chiffres,
   « bon à savoir », galerie, horaires/adresse/carte, pied de page, barre d'actions mobile,
   mode clair/sombre). Couleurs et polices reprises du logo ou de l'univers du commerce.
4. **Ne rien inventer** de vérifiable : pas de faux avis, pas de prix inventés, pas de citation
   attribuée au commerce, pas de nom de gérant deviné. Écrire « sur RDV », « à l'ardoise »…
   quand l'information manque. Pas de promesse de santé (CBD, bien-être). Mentions légales
   adaptées (loi Evin pour l'alcool, vente interdite aux mineurs…).
5. **Pièges connus** à vérifier :
   - quand on remplace `MENU` dans `assets/app.js`, garder `PHOTOS` et `ICONS` (définis
     juste après) ;
   - les chiffres animés (`.figures strong`) : seuls les nombres purs sont animés
     (« 6h30 » ne doit pas devenir « 6 ») ;
   - ajouter `?v=N` aux liens CSS/JS et l'augmenter à chaque mise à jour (cache navigateur).
6. **Vérifier** avec Playwright : ordinateur, mobile 390 px et mode sombre, aucune erreur
   JavaScript, aucun débordement horizontal, carte remplie, statut ouvert/fermé affiché,
   toutes les images chargées. Regarder les captures.
7. **Publier** : ajouter le site à la liste de `index.html`, commit, push sur `main`.
   Vérifier que `https://philemonkuster.github.io/sites/<dossier>/` répond 200.
8. **Compte rendu** à l'utilisateur : lien du site en ligne, ce qui a été trouvé (avec sources),
   choix faits sans lui, ce qui manque (photos, prix…).
