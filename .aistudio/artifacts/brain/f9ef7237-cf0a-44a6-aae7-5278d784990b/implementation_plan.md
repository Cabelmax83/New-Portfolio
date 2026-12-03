# Refonte Éditoriale Orientée Clients — Portfolio Maxence Cabellan

Réécriture complète de l'ensemble des textes du portfolio (en-têtes, offres, projets, cas d'usage, simulateurs interactifs, CV exportable et métadonnées SEO) afin de transformer un contenu interne en vitrine professionnelle attractive pour des clients, tout en conservant strictement la mise en page, les composants et l'identité visuelle existants.

## User Review & Critical Decisions

> [!IMPORTANT] Toutes les orientations éditoriales ont été validées lors de l'étape de clarification et seront appliquées de manière uniforme sur l'ensemble du site, des simulateurs et des métadonnées.

- **Positionnement principal (confirmé)** : Présentation en tant que **Consultant et Développeur Automatisation IA**, orienté ROI, gain de temps et fiabilité technique.
- **Place du parcours académique (confirmée)** : Mentions scolaires et académiques (Première NSI, double diplôme, cap MPSI / Polytechnique) conservées uniquement de manière discrète dans la section CV / Formation, et retirées des accroches commerciales (Hero, Services, Projets, Cas clients).
- **Suppression du jargon interne (confirmée)** : Élimination totale de `NEXUS`, `NBMP`, des volumes horaires hebdomadaires (`10h15 / sem`, `calendrier MAIN`, `weekly review`), ainsi que des termes internes (`Phase 1-3`, `NSM`, `North Star Metric`, `MRR`, `retainer`, `valider avant de coder`), traduits en bénéfices clients concrets (suivi mensuel, automatisation sur mesure, gain de temps mesurable).
- **Affichage tarifaire (confirmé)** : Conservation de tarifs indicatifs clairs et accessibles (ex. `Dès 150 €` pour les prestations ponctuelles, `Dès 250 €/mois` pour la maintenance et l'évolution continue).

## 1. Overview & Core Concept

- **What It Does** : Remplace l'intégralité des copies par un discours commercial clair, structuré autour des problèmes clients (tâches manuelles répétitives, support communautaire chronophage, absence de vitrine performante) et des solutions livrées (workflows n8n + Python/OpenAI, bots Discord/Telegram, sites vitrines rapides).
- **Target Audience / Persona** : Dirigeants de petites structures, indépendants, coachs, associations et responsables de communautés en ligne recherchant un prestataire fiable pour automatiser leurs flux ou déployer un bot IA.
- **Key Value** : Chaque bloc de texte parle désormais directement au client de ses gains concrets (heures économisées, réactivité 24/7, déploiement rapide et maintenable) sans aucun sigle obscur ni métrique personnelle interne.

## 2. User Experience & Visual Design

- **Key User Flows** :
  1. **Hero & Preuve sociale** : Le visiteur découvre immédiatement l'offre de valeur (« Automatisez vos tâches répétitives et gagnez des heures chaque semaine »), le titre « Consultant et Développeur Automatisation IA » et quatre indicateurs orientés résultats clients (délai de livraison, disponibilité des bots 24/7, transparence tarifaire, accompagnement sur mesure).
  2. **À propos & CV** : Présentation axée sur la méthode de travail avec les clients (diagnostic du besoin, développement sur mesure en Python/n8n/OpenAI, documentation et suivi). Les éléments académiques restent regroupés sobrement dans la carte CV et les entrées Formation, ainsi que dans l'export texte du CV.
  3. **Services & Tarifs** : Trois formules lisibles avec tarifs indicatifs clairs (`Dès 150 €`, `Dès 200 €`, `Dès 250 €/mois`), libellées sans acronyme ni mention de « Phase ».
  4. **Projets, Cas d'usage & Simulateurs** : Les 3 projets phares, les 3 études de cas Avant → Après et les 3 simulateurs interactifs (tri automatisé de flux, console bot Discord/Telegram, calculateur d'heures économisées) utilisent exclusivement des scénarios et exemples compréhensibles par un prospect.
  5. **Contact & SEO** : Labels de formulaire, liens `mailto:`, balises HTML (`title`, OpenGraph, JSON-LD) et libellés du Studio Admin alignés sur le nouveau positionnement.
- **Visual Identity & Theme** :
  - *Contrainte stricte* : Aucune modification de la structure DOM, des styles Tailwind CSS, des espacements, de la palette (bleu `#2563eb` / ardoise / zinc), des polices (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`) ni de la scène 3D interactive. Seuls les contenus textuels changent.
- **Interactive Feedback & Motion** : Conservés à l'identique (transitions `motion/react`, modale de démonstration avec simulateurs, copie e-mail/Discord, validation du formulaire de contact et génération du fichier CV `.txt`).

## 3. Key Product Decisions & Trade-Offs

- **Remplacement complet des acronymes dans les simulateurs et l'admin** :
  - *Chosen Approach* : Nettoyer non seulement les données principales du portfolio, mais aussi les chaînes codées en dur dans les simulateurs interactifs (noms de dossiers simulés, commandes de quiz, libellés du calculateur), la génération du CV `.txt`, le sujet par défaut du lien `mailto:`, les options du Studio Admin et les balises SEO HTML.
  - *Why* : Un prospect qui ouvre une démo interactive ou partage le lien sur LinkedIn ne doit voir aucune trace de `NBMP` ou `NEXUS`.
  - *Alternatives Considered* : Ne modifier que le fichier de données principal aurait laissé des mentions `NBMP`/`NEXUS` visibles dans les simulateurs, l'export CV et l'onglet du navigateur.
- **Cohérence avec la persistance Firestore et les tests unitaires** :
  - *Chosen Approach* : Maintenir chaque texte strictement dans les limites de caractères imposées par les règles de sécurité Firestore et mettre à jour les assertions de tests unitaires pour refléter le nouveau positionnement client.
  - *Why* : Garantit la sauvegarde sans erreur depuis le Studio Admin et la validation continue par la suite de tests.
  - *Note sur Firestore* : Si des données ont déjà été enregistrées manuellement dans Firestore sous une ancienne version, elles prévaudront au chargement ; le bouton de réinitialisation du Studio Admin permettra le cas échéant de republier ces nouveaux textes par défaut.

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Data Flow Diagram** :

```
┌────────────────────────────────────────────────────────────────────┐
│                    Couche Données & Métadonnées                    │
│  • Données par défaut orientées clients (offres, projets, CV)      │
│  • Balises SEO HTML (title, description, OpenGraph, JSON-LD)       │
└───────────────┬───────────────────────────────────┬────────────────┘
                │                                   │
                ▼                                   ▼
┌───────────────────────────────┐   ┌────────────────────────────────┐
│   Contrôle & Persistance      │   │    Composants & Simulateurs    │
│  • Validation longueurs       │   │  • Hero, Services, Projets     │
│  • Règles Firestore & Admin   │   │  • À propos, Export CV (.txt)  │
│  • Suite de tests unitaires   │   │  • Sandboxes IA / Bot / ROI    │
└───────────────────────────────┘   └────────────────────────────────┘
```

- **Data Model & State** : L'interface `SiteContent` et le schéma Firestore restent inchangés (aucune nouvelle propriété, aucune migration de schéma requise). Seules les valeurs textuelles par défaut et les chaînes statiques associées sont réécrites.
- **Verification Strategy** : Contrôle global par recherche de mots-clés interdits (`NEXUS`, `NBMP`, `10h15`, `semaine`, `NSM`, `MRR`, `retainer`, `Phase 1/2/3`), exécution des tests unitaires, vérification TypeScript et compilation de production.
