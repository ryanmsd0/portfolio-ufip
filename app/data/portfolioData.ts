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
  missions: `En tant qu'alternant au service informatique, j'assiste l'équipe dans la maintenance du parc, le support utilisateur de premier niveau via GLPI, le déploiement de nouvelles solutions logicielles et la mise en place de procédures techniques (postes, comptes Active Directory, périphériques).`,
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
// Formulées en cohérence avec la grille E4 (BTS SIO option SISR)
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
    title: "Gérer le patrimoine informatique et répondre aux incidents et aux demandes d'assistance",
    description: `Cette compétence du référentiel E4 consiste à recenser, maintenir et faire évoluer le parc informatique, tout en assurant un support de premier niveau aux utilisateurs.

Elle englobe :
- La réception, la qualification et le suivi des demandes (incidents, demandes d'évolution)
- Le diagnostic et la résolution des incidents courants
- L'escalade structurée vers les techniciens de niveau supérieur
- La traçabilité des interventions et l'enrichissement de la base de connaissances
- La gestion des équipements et des comptes utilisateurs

Chez SOS Oxygène, je mets en œuvre cette compétence quotidiennement via l'outil de ticketing GLPI : je traite les tickets entrants, je documente les solutions et j'assure le maintien en conditions opérationnelles du parc.`,
    icon: "🎧",
    linkedSituationId: "situation-1",
  },
  {
    id: "skill-2",
    slug: "travailler-en-mode-projet",
    title: "Travailler en mode projet",
    description: `Cette compétence du référentiel E4 consiste à participer à un projet informatique de bout en bout : analyse du besoin, conception, mise en œuvre, suivi et évaluation des résultats.

Elle englobe :
- L'identification d'un besoin métier et la formalisation des objectifs
- La structuration du projet (étapes, livrables, parties prenantes)
- La mise en œuvre technique de la solution retenue
- La conduite du changement auprès des utilisateurs (formation, communication)
- Le suivi des résultats et l'ajustement de la solution dans le temps

Chez SOS Oxygène, j'ai appliqué cette compétence en pilotant la mise en place d'un espace SharePoint dédié aux procédures de résolution d'incidents récurrents, afin de réduire la charge du support et d'autonomiser les utilisateurs.`,
    icon: "📂",
    linkedSituationId: "situation-2",
  },
  {
    id: "skill-3",
    slug: "deploiement-poste",
    title: "Mettre à disposition des utilisateurs un service informatique",
    description: `Cette compétence du référentiel E4 consiste à préparer, configurer et déployer un service ou un poste de travail prêt à l'emploi pour un utilisateur.

Elle englobe :
- La préparation matérielle (assemblage, vérification, étiquetage)
- L'installation du système d'exploitation et des logiciels métiers
- La configuration réseau et la jonction au domaine Active Directory
- La création et le paramétrage du compte utilisateur (droits, profils, accès)
- La remise officielle au collaborateur avec une courte présentation des outils

Chez SOS Oxygène, j'ai été chargé de préparer et déployer plusieurs postes pour les nouveaux arrivants, en suivant la procédure interne du service informatique.`,
    icon: "🖥️",
    linkedSituationId: "situation-3",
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
    context: `Rôle : alternant au service informatique de SOS Oxygène.
Mission : assurer le support de premier niveau aux collaborateurs de l'entreprise (problèmes de connexion, dysfonctionnements logiciels, demandes d'installation).
Raison : l'entreprise utilise GLPI comme outil de ticketing pour centraliser les demandes et garantir un suivi structuré.`,
    details: `**Procédure complète de traitement d'un ticket GLPI**

**Étape 1 — Réception du ticket**
L'utilisateur ouvre un ticket dans GLPI en décrivant son problème. Le ticket arrive dans la file d'attente du service support.

**Étape 2 — Qualification**
J'analyse la demande pour identifier :
- La catégorie (matériel, logiciel, réseau, comptes…)
- L'urgence (bloquant ou non bloquant)
- L'impact (un utilisateur ou un service entier)

**Étape 3 — Diagnostic**
Je contacte l'utilisateur (téléphone ou prise en main à distance) pour confirmer le problème et reproduire l'incident si nécessaire.

**Étape 4 — Résolution**
Je traite directement les incidents de premier niveau : réinitialisation de mot de passe, réinstallation d'application, configuration d'imprimante, droits d'accès, etc.

**Étape 5 — Escalade éventuelle**
Si le problème dépasse mon périmètre (serveur, infrastructure, application métier), je le transmets au technicien senior avec un récapitulatif clair.

**Étape 6 — Documentation**
Je rédige dans le ticket la solution appliquée, étape par étape, pour enrichir la base de connaissances interne.

**Étape 7 — Clôture**
Je valide avec l'utilisateur que le problème est résolu avant de clôturer le ticket dans GLPI.`,
    screenshots: [
      "/images/situations/glpi-liste-tickets.png",
    ],
    conclusion: `Objectif atteint : le suivi des incidents est désormais fluide et tracé pour chaque collaborateur.

Cette mission valide la compétence **"Gérer le patrimoine informatique et répondre aux incidents et aux demandes d'assistance"** car j'ai pris en charge l'ensemble du cycle de vie d'un ticket : qualification, diagnostic, résolution, traçabilité, clôture.

Compétences transverses développées : communication, méthode, rigueur documentaire.`,
  },
  {
    id: "situation-2",
    slug: "sharepoint-procedures-incidents",
    title: "Mise en place d'un SharePoint pour centraliser les procédures de résolution d'incidents récurrents",
    linkedSkillId: "skill-2",
    context: `Rôle : alternant au service informatique de SOS Oxygène.
Mission : concevoir et mettre en place un espace SharePoint regroupant les procédures de résolution des problèmes informatiques récurrents (mot de passe, imprimante, VPN, Outlook…).
Raison : en analysant les tickets GLPI sur plusieurs semaines, j'ai constaté que près d'un tiers des incidents portaient sur les mêmes problèmes. Les utilisateurs sollicitaient le support pour des cas que la documentation interne aurait permis de résoudre seuls.`,
    details: `**Procédure complète de mise en place du SharePoint**

**Étape 1 — Analyse des tickets récurrents**
- Extraction des tickets GLPI des 3 derniers mois
- Tri par catégorie pour identifier les problèmes les plus fréquents
- Top 10 retenu : réinitialisation mot de passe, configuration Outlook, ajout imprimante, accès VPN, déblocage compte AD, partage réseau introuvable, écran secondaire non détecté, MAJ Windows bloquée, Teams qui ne se lance pas, Wi-Fi en échec.

**Étape 2 — Cadrage du projet**
- Définition de l'objectif : permettre aux utilisateurs de résoudre eux-mêmes les cas simples
- Choix de la solution : SharePoint Online (déjà inclus dans la licence Microsoft 365)
- Validation du périmètre avec le responsable IT

**Étape 3 — Conception de l'espace SharePoint**
- Création du site d'équipe SharePoint dédié "Procédures IT"
- Définition de l'arborescence : une bibliothèque par grande catégorie (Compte / Réseau / Périphériques / Logiciels)
- Mise en place du moteur de recherche avec mots-clés
- Configuration des droits : lecture pour tous les collaborateurs, écriture pour le service IT uniquement

**Étape 4 — Rédaction des fiches procédures**
Pour chaque procédure :
- Titre clair et orienté problème ("Mon imprimante ne fonctionne plus")
- Symptômes visibles
- Étapes de résolution numérotées avec captures d'écran
- Cas où contacter le support si la procédure ne suffit pas

**Étape 5 — Tests utilisateurs**
Test auprès de 4 utilisateurs de services différents (RH, logistique, qualité, commercial). Ajustement du vocabulaire pour le rendre non technique.

**Étape 6 — Communication et déploiement**
- E-mail d'annonce envoyé à l'ensemble des collaborateurs
- Lien SharePoint épinglé dans le pied de page Outlook
- Présentation flash de 10 minutes en réunion mensuelle

**Étape 7 — Suivi et amélioration continue**
- Mesure : nombre de tickets sur les sujets couverts par le SharePoint
- Ajout progressif de nouvelles fiches au fil des incidents récurrents identifiés
- Mise à jour des procédures lors d'évolutions logicielles (ex. nouvelle version Outlook)`,
    screenshots: [
      "/images/situations/sharepoint-accueil-procedures.png",
    ],
    conclusion: `Objectif atteint : le SharePoint est en production et utilisé par les collaborateurs. Sur le premier mois de mise en service, le volume de tickets sur les sujets couverts a diminué d'environ 25 %, libérant du temps pour les missions techniques de fond.

Cette mission valide la compétence **"Travailler en mode projet"** car j'ai mené l'ensemble du cycle : identification du besoin, cadrage, conception, mise en œuvre, conduite du changement et suivi des résultats.

Compétences transverses développées : analyse, rédaction technique vulgarisée, écoute des utilisateurs, mesure d'impact.`,
  },
  {
    id: "situation-3",
    slug: "deploiement-poste-utilisateur",
    title: "Déploiement et configuration d'un poste de travail pour un nouvel arrivant",
    linkedSkillId: "skill-3",
    context: `Rôle : alternant au service informatique de SOS Oxygène, en charge de la préparation des postes pour les nouveaux collaborateurs.
Mission : préparer, configurer et livrer un poste de travail fonctionnel à un nouvel arrivant du service administratif.
Raison : chaque arrivée nécessite un poste prêt à l'emploi le jour J — système, logiciels métiers, compte Active Directory, accès réseau et imprimantes.`,
    details: `**Procédure complète de déploiement d'un poste**

**Étape 1 — Préparation matérielle**
- Récupération du PC neuf (modèle standard du parc)
- Vérification visuelle (alimentation, écran, clavier, souris)
- Étiquetage avec le numéro d'inventaire interne
- Branchement sur le réseau filaire de l'atelier IT

**Étape 2 — Installation du système d'exploitation**
- Démarrage sur l'image de référence (Windows 11 Pro)
- Exécution de l'installation déshabillée
- Configuration du nom de poste selon la nomenclature interne : "PC-[Service]-[Numéro]"

**Étape 3 — Jonction au domaine Active Directory**
- Connexion en tant qu'administrateur local
- Jonction du poste au domaine via Panneau de configuration → Système → Modifier
- Redémarrage et vérification de la stratégie de groupe (GPO)

**Étape 4 — Création du compte utilisateur dans Active Directory**
- Ouverture de la console "Utilisateurs et ordinateurs Active Directory"
- Création du compte dans l'OU correspondant au service
- Renseignement des champs : nom, prénom, identifiant, mot de passe initial
- Ajout des groupes de sécurité nécessaires (accès partages, imprimantes)

**Étape 5 — Installation des logiciels métiers**
- Suite Office (déployée par GPO)
- Antivirus d'entreprise
- Logiciel métier spécifique au service
- Navigateurs et outils internes

**Étape 6 — Configuration des périphériques**
- Ajout des imprimantes du service via le serveur d'impression
- Configuration de la session Outlook avec l'adresse e-mail
- Connexion aux partages réseau

**Étape 7 — Recette et remise**
- Première connexion test avec l'identifiant utilisateur
- Vérification que tous les accès fonctionnent
- Remise du poste au collaborateur avec une courte présentation des outils et du support IT
- Mise à jour de la fiche d'inventaire GLPI`,
    screenshots: [
      "/images/situations/deploiement-ad-creation-compte.png",
    ],
    conclusion: `Objectif atteint : le poste a été livré le jour de l'arrivée du collaborateur, entièrement fonctionnel et conforme à la procédure interne.

Cette mission valide la compétence **"Mettre à disposition des utilisateurs un service informatique"** car j'ai assuré toutes les étapes — de la préparation matérielle à la remise utilisateur — selon la procédure de service.

Compétences transverses développées : rigueur, méthode, respect d'une procédure, sens du service.`,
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

export const veilleDefinition = `La veille technologique est une activité continue qui consiste à surveiller les évolutions technologiques pour anticiper les changements et adapter ses pratiques professionnelles.

Elle permet de :
- Rester informé des nouvelles technologies et tendances du secteur
- Anticiper les évolutions et les risques (sécurité, obsolescence)
- Identifier des solutions innovantes utiles à l'entreprise
- Maintenir ses compétences techniques à jour`;

export const veillePlanning = `**Planning de veille : Hebdomadaire**

📅 **Le lundi matin (1h30)**

Durant cette plage horaire dédiée, je :
- Consulte mes sources d'information (sites spécialisés, newsletters, flux RSS)
- Lis les articles pertinents sur mes thèmes de veille
- Prends des notes structurées dans un document partagé
- Teste éventuellement les solutions à fort intérêt pour SOS Oxygène
- Partage mes découvertes utiles avec l'équipe IT

📅 **Sources principales**
- LeMagIT, ZDNet, ANSSI (cybersécurité)
- Microsoft Tech Community, blog Windows IT Pro
- FrAndroid, Numerama (tendances générales)
- Flux RSS via Feedly

📅 **Thèmes de veille**
1. Cybersécurité (authentification, ransomware, RGPD)
2. Évolutions Windows / Active Directory
3. Outils de support informatique (GLPI, prise en main à distance)`;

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
  screenshots?: string[];
}

export const veilleItems: VeilleItem[] = [
  {
    id: "1",
    slug: "passkeys-fido2",
    titre: "La fin des mots de passe : l'adoption des Passkeys (FIDO2)",
    source: "FIDO Alliance, Google, Apple, Microsoft, articles spécialisés",
    date: "2024-12-01",
    contexte: `**Thème de veille :** cybersécurité — authentification.

**Comment ai-je trouvé cette solution ?**
En lisant un dossier sur LeMagIT consacré à l'authentification sans mot de passe. Le sujet est apparu plusieurs semaines de suite dans mes flux RSS, ce qui m'a incité à creuser.

**Pourquoi c'est pertinent pour SOS Oxygène ?**
Les mots de passe traditionnels présentent de nombreuses failles :
- Mots de passe faibles ou réutilisés par les utilisateurs
- Risques de phishing et de vol d'identifiants
- Charge importante pour le support (réinitialisations fréquentes)
- Expérience utilisateur dégradée`,
    deroule: `**Présentation de la solution — les Passkeys (FIDO2)**

Les Passkeys sont une méthode d'authentification sans mot de passe basée sur la cryptographie à clé publique. Elles utilisent :
- La biométrie (empreinte, reconnaissance faciale)
- Un code PIN local
- Ou une clé de sécurité physique (YubiKey…)

**Fonctionnement :**
1. L'utilisateur s'inscrit sur un service
2. Une paire de clés publique/privée est générée
3. La clé privée reste sur l'appareil (sécurisée par l'enclave matérielle)
4. La clé publique est stockée sur le serveur
5. À la connexion, l'utilisateur valide son identité localement (biométrie)
6. L'appareil signe un challenge avec la clé privée
7. Le serveur vérifie la signature avec la clé publique

**Bénéfices pour l'entreprise :**
- ✅ Résistance au phishing (la clé est liée au domaine)
- ✅ Plus de mot de passe à retenir → moins de tickets support
- ✅ Authentification rapide
- ✅ Synchronisation possible entre appareils (iCloud, Google)

**Limites :**
- ⚠️ Nécessite des appareils compatibles (récents)
- ⚠️ Adoption progressive selon les services utilisés
- ⚠️ Procédure à prévoir en cas de perte d'appareil`,
    conclusion: `**Solution adoptée :** En partie — recommandation faite pour intégration progressive.

Les Passkeys représentent une évolution majeure de la sécurité. Pour SOS Oxygène :
- Court terme : sensibilisation des équipes
- Moyen terme : pilote sur certains services (Microsoft 365)
- Long terme : intégration aux outils internes

La transition sera progressive car tous les utilisateurs et systèmes ne sont pas encore prêts, mais il est important d'anticiper.`,
    statut: "acceptee",
    screenshots: ["/images/situations/passkeys.png"],
  },
  {
    id: "2",
    slug: "windows-11-deploiement",
    titre: "Migration Windows 10 → Windows 11 : préparer la fin du support en octobre 2025",
    source: "Microsoft Learn, blog Windows IT Pro, ANSSI",
    date: "2025-02-10",
    contexte: `**Thème de veille :** évolutions Windows / postes de travail.

**Comment ai-je trouvé cette solution ?**
Lors d'une lecture de la newsletter Microsoft Tech Community : Microsoft rappelle que le support de Windows 10 prend fin le 14 octobre 2025. La question s'est ensuite posée dans une réunion interne du service IT.

**Pourquoi c'est pertinent pour SOS Oxygène ?**
Une partie du parc SOS Oxygène tourne encore sous Windows 10. Sans mise à jour, ces postes ne recevront plus de correctifs de sécurité après octobre 2025, ce qui exposerait l'entreprise à des risques (ransomware, conformité RGPD).`,
    deroule: `**Présentation de la solution**

**1. État des lieux du parc**
- Recensement des postes (système, génération du CPU, présence du TPM 2.0)
- Identification des postes compatibles Windows 11 et de ceux à remplacer

**2. Pré-requis matériels Windows 11**
- Processeur 64 bits compatible (liste Microsoft)
- 4 Go de RAM minimum, 64 Go de stockage
- TPM 2.0 activé
- Secure Boot activé
- Carte graphique compatible DirectX 12

**3. Stratégies de migration**
- **Upgrade in-place** : conserve les logiciels et la session, idéal pour les postes récents
- **Wipe & reload** : repart d'une image propre, recommandé pour les postes anciens
- **Remplacement** : pour les postes non compatibles

**4. Plan d'action proposé**
- Phase 1 : tests sur 3 postes pilotes
- Phase 2 : déploiement progressif par service
- Phase 3 : remplacement des postes non compatibles
- Phase 4 : communication et formation utilisateurs sur la nouvelle interface

**Bénéfices :**
- ✅ Maintien de la sécurité (correctifs jusqu'en 2031)
- ✅ Meilleure intégration avec Microsoft 365
- ✅ Sécurité renforcée (TPM, Secure Boot obligatoires)

**Limites :**
- ⚠️ Coût matériel pour les postes incompatibles
- ⚠️ Conduite du changement nécessaire pour les utilisateurs habitués à Windows 10`,
    conclusion: `**Solution adoptée :** Oui — plan de migration validé en interne.

La migration vers Windows 11 est inévitable avant octobre 2025. Le plan progressif retenu permet d'étaler les coûts (remplacement matériel) et de limiter l'impact sur les utilisateurs.

J'ai contribué au recensement initial des postes et je participerai au déploiement pilote.`,
    statut: "acceptee",
    screenshots: ["/images/situations/windows-11.png"],
  },
  {
    id: "3",
    slug: "ia-support-informatique",
    titre: "L'IA générative au service du support informatique (Copilot, ChatGPT entreprise)",
    source: "LeMagIT, Microsoft Tech Community, retours d'expérience d'autres DSI",
    date: "2025-03-15",
    contexte: `**Thème de veille :** outils de support informatique.

**Comment ai-je trouvé cette solution ?**
Sujet régulièrement abordé dans les newsletters IT et les conférences (Microsoft Ignite). L'utilisation de l'IA pour assister les techniciens support devient un sujet stratégique pour les DSI.

**Pourquoi c'est pertinent pour SOS Oxygène ?**
Le service support reçoit chaque semaine de nombreux tickets répétitifs (mot de passe, configuration, imprimante…). Une IA bien configurée peut :
- Pré-qualifier les tickets entrants
- Suggérer des réponses aux utilisateurs
- Aider les techniciens à rédiger des fiches solutions
- Réduire le temps moyen de résolution`,
    deroule: `**Présentation de la solution**

**Outils étudiés :**
- Microsoft Copilot for Service (intégré à Dynamics 365)
- ChatGPT Enterprise (OpenAI)
- Assistants conformes RGPD hébergés en Europe (Mistral, etc.)

**Cas d'usage possibles dans un service IT :**
1. **Chatbot de premier niveau** : répond aux questions courantes (mot de passe, accès VPN, procédures)
2. **Aide à la rédaction** : génère des réponses claires et professionnelles dans GLPI
3. **Synthèse de tickets** : résume un long fil d'échanges pour un nouveau technicien
4. **Documentation automatique** : transforme une résolution en fiche de base de connaissances

**Points de vigilance :**
- Confidentialité des données (santé, RGPD) → privilégier des solutions hébergées en UE
- Hallucinations : l'IA peut inventer des procédures, validation humaine obligatoire
- Coût des licences à l'utilisateur

**Bénéfices :**
- ✅ Gain de temps sur les tickets répétitifs
- ✅ Homogénéité des réponses utilisateurs
- ✅ Enrichissement automatique de la base de connaissances

**Limites :**
- ⚠️ Données patients = secteur sensible
- ⚠️ Nécessite une phase d'apprentissage et de validation
- ⚠️ Pas une solution magique : reste un outil d'assistance`,
    conclusion: `**Solution adoptée :** Partiellement — étude interne en cours.

L'IA générative ne remplace pas un technicien mais peut considérablement améliorer la productivité du support. Pour SOS Oxygène, la solution retenue serait une IA hébergée en Europe, alimentée par notre propre base de connaissances GLPI, et utilisée uniquement en interne (pas en contact direct patient).

Une expérimentation est envisagée en 2025 sur un périmètre limité pour mesurer le gain réel.`,
    statut: "en_cours",
    screenshots: ["/images/situations/ia-support-it.png"],
  },
];

// ============================================
// NAVIGATION
// ============================================

export const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Entreprise", href: "/entreprise" },
  { name: "CV", href: "/cv" },
  { name: "Compétences", href: "/competences" },
  { name: "Situations Pro", href: "/situations" },
  { name: "Réalisations", href: "/realisations" },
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
