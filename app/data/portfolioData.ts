// ============================================
// DONNÉES DU PORTFOLIO - RYAN MESSAOUDI
// Modifiez ce fichier pour personnaliser votre portfolio
// ============================================

// ============================================
// INFORMATIONS PERSONNELLES
// ============================================

export const personalInfo = {
  nom: "Messaoudi",
  prenom: "Ryan",
  photo: "/images/photo-profil.png",
  titre: "Alternant au Support Informatique",
  statut: "En alternance",
  email: "ryan.messaoudi2005@gmail.com",
  telephone: "06 24 41 43 80",
  linkedIn: "",
  github: "",
};

// ============================================
// ÉCOLE - UFIP
// ============================================

export const ufip = {
  nom: "UFIP",
  logo: "/images/logo-ufip.png",
  description: "Union pour la Formation et l'Insertion Professionnelle",
};

// ============================================
// ENTREPRISE - SOS OXYGÈNE
// ============================================

export const entreprise = {
  nom: "SOS Oxygène",
  logo: "/images/logo-entreprise.png",
  description: `SOS Oxygène est un prestataire de santé à domicile spécialisé dans l'assistance respiratoire, l'insulinothérapie, la perfusion et la nutrition artificielle. L'entreprise accompagne les patients pour favoriser leur maintien à domicile dans les meilleures conditions.`,
  missions: `En tant qu'alternant, j'assiste l'équipe informatique dans la maintenance du parc, le support utilisateur et le déploiement de nouvelles solutions logicielles.`,
};

// ============================================
// CV
// ============================================

export const cv = {
  image: "/images/cv-preview.png",
  pdfUrl: "/documents/C.V Messaoudi Ryan.pdf (2).pdf",
};

// ============================================
// COMPÉTENCES (SKILLS)
// Relation : Chaque compétence est liée à une situation via linkedSituationId
// ============================================

export interface Skill {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  linkedSituationId: string; // ID de la situation professionnelle associée
}

export const skills: Skill[] = [
  {
    id: "skill-1",
    slug: "support-utilisateur",
    title: "Support Utilisateur",
    description: `Le support utilisateur consiste à accompagner les collaborateurs dans l'utilisation de leurs outils informatiques au quotidien.

Cette compétence inclut :
- La réception et qualification des demandes
- Le diagnostic des problèmes rencontrés
- La résolution des incidents de premier niveau
- L'escalade vers les équipes spécialisées si nécessaire
- La documentation des solutions apportées

Chez SOS Oxygène, j'assure le support aux employés via l'outil de ticketing GLPI, ce qui me permet de développer mes compétences en communication et en résolution de problèmes.`,
    icon: "🎧",
    linkedSituationId: "situation-1",
  },
  {
    id: "skill-2",
    slug: "developpement-web",
    title: "Développement Web",
    description: `Le développement web englobe la création et la maintenance d'applications et de sites web.

Cette compétence comprend :
- La conception d'interfaces utilisateur (HTML, CSS, JavaScript)
- Le développement côté serveur
- L'intégration de bases de données
- Le déploiement et la maintenance des applications
- La documentation technique

Dans le cadre de mon alternance, j'ai participé à la création d'un intranet pour améliorer la communication interne chez SOS Oxygène.`,
    icon: "💻",
    linkedSituationId: "situation-2",
  },
];

// ============================================
// SITUATIONS PROFESSIONNELLES
// Relation : Chaque situation est liée à une compétence via linkedSkillId
// ============================================

export interface Situation {
  id: string;
  slug: string;
  title: string;
  context: string;
  details: string;
  screenshots: string[];
  conclusion: string;
  linkedSkillId: string; // ID de la compétence validée
}

export const situations: Situation[] = [
  {
    id: "situation-1",
    slug: "gestion-tickets-glpi",
    title: "Gestion des tickets incidents avec GLPI",
    linkedSkillId: "skill-1",
    context: `Dans le cadre de mon alternance chez SOS Oxygène, j'assure le support quotidien aux employés de l'entreprise. Les collaborateurs rencontrent régulièrement des difficultés avec leurs outils informatiques : problèmes de connexion, dysfonctionnements logiciels, demandes d'installation, etc.

L'entreprise utilise GLPI (Gestionnaire Libre de Parc Informatique) comme outil de ticketing pour centraliser et suivre toutes les demandes d'assistance.`,
    details: `**Étapes de traitement d'un ticket :**

1. **Réception du ticket** : L'utilisateur crée un ticket dans GLPI en décrivant son problème

2. **Qualification** : J'analyse la demande pour identifier la nature et l'urgence du problème

3. **Diagnostic** : Je contacte l'utilisateur si besoin pour obtenir plus de détails

4. **Résolution** : Je traite le ticket si c'est dans mes compétences

5. **Escalade** : Si le problème est complexe, je le transmets à un technicien senior

6. **Documentation** : Je documente la solution dans GLPI pour enrichir la base de connaissances

7. **Clôture** : Je m'assure que l'utilisateur est satisfait avant de fermer le ticket`,
    screenshots: [
      "/images/situations/glpi-liste-tickets.png",
      "/images/situations/glpi-detail-ticket.png",
    ],
    conclusion: `Cette mission m'a permis de développer plusieurs compétences essentielles :

- **Communication** : Savoir écouter et reformuler les problèmes des utilisateurs
- **Analyse** : Diagnostiquer rapidement les causes des incidents
- **Organisation** : Gérer plusieurs tickets en parallèle avec des priorités différentes
- **Documentation** : Rédiger des fiches solutions claires et réutilisables

Grâce à cette expérience, j'ai contribué à améliorer la réactivité du service informatique et la satisfaction des utilisateurs.`,
  },
  {
    id: "situation-2",
    slug: "creation-intranet",
    title: "Création d'un Intranet d'entreprise",
    linkedSkillId: "skill-2",
    context: `SOS Oxygène souhaitait améliorer la communication interne et centraliser les informations utiles aux employés (actualités, documents, contacts, procédures).

J'ai été chargé de participer à la conception et au développement d'un intranet pour répondre à ce besoin.`,
    details: `**Étapes du projet :**

1. **Analyse des besoins** : Réunion avec les différents services pour identifier les attentes

2. **Conception** : Création de maquettes et validation avec l'équipe

3. **Développement** : Mise en place de l'architecture et développement des fonctionnalités

4. **Tests** : Validation des fonctionnalités avec un groupe d'utilisateurs pilotes

5. **Déploiement** : Mise en production et formation des utilisateurs

6. **Maintenance** : Corrections de bugs et ajout de nouvelles fonctionnalités`,
    screenshots: [
      "/images/situations/intranet-accueil.png",
      "/images/situations/intranet-documents.png",
    ],
    conclusion: `Ce projet m'a permis de mettre en pratique mes compétences en développement web dans un contexte professionnel réel.

J'ai appris à :
- Travailler en équipe sur un projet commun
- Respecter un cahier des charges et des délais
- Adapter l'interface aux besoins des utilisateurs
- Documenter mon travail pour faciliter la maintenance future

L'intranet est aujourd'hui utilisé quotidiennement par les employés de SOS Oxygène.`,
  },
];

// ============================================
// FONCTIONS UTILITAIRES
// Pour récupérer facilement les relations
// ============================================

/**
 * Récupère une compétence par son ID
 */
export function getSkillById(id: string): Skill | undefined {
  return skills.find((skill) => skill.id === id);
}

/**
 * Récupère une compétence par son slug
 */
export function getSkillBySlug(slug: string): Skill | undefined {
  return skills.find((skill) => skill.slug === slug);
}

/**
 * Récupère une situation par son ID
 */
export function getSituationById(id: string): Situation | undefined {
  return situations.find((situation) => situation.id === id);
}

/**
 * Récupère une situation par son slug
 */
export function getSituationBySlug(slug: string): Situation | undefined {
  return situations.find((situation) => situation.slug === slug);
}

/**
 * Récupère la situation liée à une compétence
 */
export function getLinkedSituation(skill: Skill): Situation | undefined {
  return getSituationById(skill.linkedSituationId);
}

/**
 * Récupère la compétence liée à une situation
 */
export function getLinkedSkill(situation: Situation): Skill | undefined {
  return getSkillById(situation.linkedSkillId);
}

// ============================================
// VEILLE TECHNOLOGIQUE
// ============================================

export const veilleDefinition = `La veille technologique est une activité continue visant à surveiller les évolutions technologiques pour anticiper les changements stratégiques.

Elle permet de :
- Rester informé des nouvelles technologies et tendances
- Anticiper les évolutions du secteur informatique
- Identifier des solutions innovantes pour l'entreprise
- Maintenir ses compétences à jour
- Prendre des décisions éclairées sur les choix technologiques`;

export const veillePlanning = `**Planning de veille : Hebdomadaire**

📅 **Le lundi matin (2h)**

Durant cette plage horaire dédiée, je :
- Consulte mes sources d'information (sites spécialisés, newsletters)
- Lis les articles pertinents sur mon sujet de veille
- Prends des notes et mets à jour ma documentation
- Teste éventuellement de nouvelles technologies
- Partage mes découvertes avec l'équipe si pertinent`;

export interface VeilleItem {
  id: string;
  slug: string;
  titre: string;
  source: string;
  date: string;
  contexte: string;
  deroule: string;
  conclusion: string;
  statut: "acceptee" | "refusee" | "en_cours";
}

export const veilleItems: VeilleItem[] = [
  {
    id: "1",
    slug: "passkeys-fido2",
    titre: "La fin des mots de passe : L'adoption des Passkeys (FIDO2)",
    source: "FIDO Alliance, Google, Apple, Microsoft, articles spécialisés",
    date: "2024-12-01",
    contexte: `**Problématique :** Comment sécuriser les accès aux systèmes informatiques chez SOS Oxygène ?

Les mots de passe traditionnels présentent de nombreuses failles de sécurité :
- Mots de passe faibles ou réutilisés par les utilisateurs
- Risques de phishing et de vol d'identifiants
- Charge de gestion importante pour le service informatique
- Expérience utilisateur dégradée (oublis, réinitialisations)

Dans ce contexte, j'ai choisi d'étudier les Passkeys, une nouvelle technologie d'authentification promue par les géants du numérique (Google, Apple, Microsoft) via l'alliance FIDO.`,
    deroule: `**Qu'est-ce que les Passkeys (FIDO2) ?**

Les Passkeys sont une méthode d'authentification sans mot de passe basée sur la cryptographie à clé publique. Elles utilisent :

- **La biométrie** (empreinte digitale, reconnaissance faciale)
- **Un code PIN local** sur l'appareil
- **Une clé de sécurité physique** (YubiKey, etc.)

**Fonctionnement :**
1. L'utilisateur s'inscrit sur un site/service
2. Une paire de clés (publique/privée) est générée
3. La clé privée reste sur l'appareil de l'utilisateur (sécurisée)
4. La clé publique est stockée sur le serveur
5. Pour se connecter, l'utilisateur valide son identité localement (biométrie)
6. L'appareil signe un challenge avec la clé privée
7. Le serveur vérifie la signature avec la clé publique

**Avantages :**
- ✅ Résistant au phishing (la clé est liée au domaine)
- ✅ Pas de mot de passe à retenir
- ✅ Authentification rapide et simple
- ✅ Synchronisation possible entre appareils (iCloud, Google)

**Inconvénients :**
- ⚠️ Nécessite des appareils compatibles
- ⚠️ Adoption progressive des sites et services
- ⚠️ Gestion de la perte d'appareil à prévoir`,
    conclusion: `**Conclusion :** Technologie prometteuse mais adoption progressive nécessaire.

Les Passkeys représentent une évolution majeure dans la sécurité informatique. Elles offrent un niveau de protection supérieur aux mots de passe tout en simplifiant l'expérience utilisateur.

**Pour SOS Oxygène :**
- À court terme : Sensibiliser les équipes à cette technologie
- À moyen terme : Envisager un déploiement pilote sur certains services
- À long terme : Intégrer les Passkeys dans la stratégie de sécurité globale

La transition sera progressive car tous les systèmes et utilisateurs ne sont pas encore prêts, mais il est important d'anticiper cette évolution.`,
    statut: "acceptee",
  },
];

// ============================================
// NAVIGATION
// ============================================

export const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Entreprise", href: "/entreprise" },
  { name: "CV", href: "/cv" },
  { name: "Réalisations", href: "/realisations" },
  { name: "Compétences", href: "/competences" },
  { name: "Situations Pro", href: "/situations" },
  { name: "Veille", href: "/veille" },
];

// ============================================
// EXPORTS LEGACY (pour compatibilité)
// ============================================

// Alias pour compatibilité avec l'ancien code
export const competences = skills.map((skill) => ({
  id: skill.id,
  slug: skill.slug,
  titre: skill.title,
  description: skill.description,
  situationSlug: situations.find((s) => s.id === skill.linkedSituationId)?.slug || "",
  icon: skill.icon,
}));
