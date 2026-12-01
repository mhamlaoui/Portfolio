// All page text lives here, in both languages.
// Components read it through useLang().t — React escapes every string,
// so nothing in this file can inject HTML into the page.

export const LINKS = {
  github: 'https://github.com/mhamlaoui',
  linkedin: 'https://www.linkedin.com/in/ilias-hamlaoui-15932b3a4',
  cv: '/docs/Profile-Ilias-Hamlaoui.pdf',
  email: 'im.hamlaoui@gmail.com',
  phone: '+33780427784',
  phoneLabel: '+33 7 80 42 77 84'
};

export const content = {
  fr: {
    skip: 'Aller au contenu',
    tabs: { terminal: 'Terminal', profile: 'Profil', projects: 'Projets', contact: 'Contact' },
    term: {
      subtitle: 'Portfolio interactif · terminal v4.0.0',
      rows: [
        ['User', 'Ilias Hamlaoui (Limoges, France)'],
        ['Role', 'Étudiant en sécurité de l’information & cryptologie', 'M1 CRYPTIS'],
        ['Master', 'Université de Limoges · 2026 — 2028'],
        ['Focus', 'Crypto appliquée · post-quantique (ML-KEM) · sécurité applicative'],
        ['Stack', 'Python · C · Docker · Linux · Git · React'],
        ['Status', 'Recherche une alternance à partir de septembre 2027', null, 'open']
      ],
      ready: ['Terminal prêt. Tape ', '/', ' pour voir les commandes, lance ', '/help', ', ou pose une question.'],
      hint: ['tape ', '/', ' pour lister les commandes ou lance ', '/help'],
      placeholder: '/ pour les commandes, /help, ou une question…',
      label: 'Commande'
    },
    back: 'RETOUR AU TERMINAL',
    profile: {
      role: 'M1 CRYPTIS · Université de Limoges · ex-La Rochelle Université',
      typed: 'je teste des implémentations crypto jusqu’à ce qu’elles divergent.',
      pdf: './PROFIL_PDF ->',
      stats: [
        ['10', 'implémentations ML-KEM testées', 'pqc-harness'],
        ['183 100', 'échanges de clés croisés', '0 mismatch'],
        ['3', 'failles de validation re-détectées', 'PQClean · Bouncy Castle']
      ],
      aboutTitle: 'PARCOURS',
      about: [
        'Je suis en Master 1 Sécurité de l’information et cryptologie (parcours CRYPTIS) à l’Université de Limoges, après trois ans d’informatique à La Rochelle Université et une expérience de développeur full stack.',
        'Je m’oriente vers la cryptographie appliquée et la sécurité applicative : tester des implémentations, comprendre où elles divergent de la norme, et sécuriser ce que je livre. Mon projet actuel, pqc-harness, confronte dix implémentations de ML-KEM (FIPS 203) aux vecteurs officiels du NIST.'
      ],
      langs: [['fr', 'courant'], ['ar', 'langue maternelle'], ['en', 'C2'], ['es', 'A2']],
      expertiseTitle: 'DOMAINES',
      expertise: [
        ['Crypto/PQC', 'magenta', 'Cryptographie appliquée', 'ML-KEM · FIPS 203 · NIST ACVP · tests d’interopérabilité'],
        ['Systems', 'red', 'Systèmes & C', 'C · POSIX · GTK · Linux · Bash'],
        ['Web/API', 'blue', 'Full-Stack', 'React · React Native · JavaScript · PHP · SQL'],
        ['Data', 'green', 'Data & visualisation', 'Python · Pandas · Matplotlib · Power BI'],
        ['DevOps', 'orange', 'Outils & infra', 'Docker · Git · CI · Wireshark']
      ],
      expTitle: 'EXPÉRIENCE',
      experience: [{
        title: 'Ingénieur Full Stack', org: 'Doumassi — Paris', date: 'Avril — juin 2026',
        points: [
          'Développement de fonctionnalités pour une application web mobile.',
          'Intégration de composants React Native avec des équipes pluridisciplinaires.',
          'Travail sur les performances et la réactivité de l’application.'
        ]
      }],
      eduTitle: 'FORMATION',
      education: [
        { title: 'Master Sécurité de l’information et cryptologie', org: 'Université de Limoges · parcours CRYPTIS', date: '2026 — 2028 (prévu)' },
        { title: 'Informatique', org: 'La Rochelle Université', date: '2023 — 2026' }
      ]
    },
    projects: {
      "title": "PROJETS SÉLECTIONNÉS",
      "toggle": "cat case-study.md",
      "labels": {
        "problem": "problème:",
        "built": "réalisé:",
        "role": "rôle:",
        "outcome": "résultat:",
        "limits": "limites:"
      },
      "evidence": "preuves:",
      "readme": "README complet sur GitHub",
      "newTab": "(nouvel onglet)",
      "caseOf": "Étude de cas :",
      "items": {
        "pqc-harness": {
          "cat": "POST-QUANTIQUE · CRYPTO",
          "metric": "183 100 / 183 100 ✓",
          "desc": "Teste dix implémentations de ML-KEM face aux vecteurs NIST : 183 100 échanges de clés croisés concordants, trois failles connues re-détectées.",
          "study": {
            "problem": "Les bibliothèques ML-KEM respectent-elles les vecteurs officiels du NIST, s'accordent-elles entre elles, et rejettent-elles les mêmes entrées malformées ?",
            "built": "Un banc de test qui pilote dix implémentations en ML-KEM-512, 768 et 1024 via des adaptateurs, sur trois suites : conformité NIST, interopérabilité et validation des entrées. Il tourne hors réseau dans Docker, et la CI rejette toute modification des résultats versionnés.",
            "role": "Projet solo : j'ai conçu les contrôles et vérifié les résultats.",
            "outcome": [
              "Secrets partagés identiques dans les 183 100 essais d'interopérabilité.",
              "Trois failles de validation connues re-détectées (PQClean, Bouncy Castle 1.85) ; aucun nouvel écart."
            ],
            "limits": [
              "Couvre seulement les versions épinglées et les entrées testées ; résistance temporelle, usage en production et validation formelle sont hors périmètre."
            ]
          },
          "suites": [
            [
              "A · Conformité NIST",
              "30 échecs PQClean sur deux contrôles de clé",
              ""
            ],
            [
              "B · Interopérabilité",
              "secrets partagés identiques dans 183 100 essais",
              "green"
            ],
            [
              "C · Validation des entrées",
              "3 failles déjà documentées re-détectées",
              ""
            ]
          ]
        },
        "virus": {
          "cat": "SYSTÈMES · C",
          "metric": "solo · prototype",
          "desc": "Visionneuse d'images C/GTK qui liste les exécutables d'un répertoire et signale les marqueurs de virus compagnon ; plus un chiffrement par décalage.",
          "alt": "Illustration du projet Virus",
          "study": {
            "problem": "Exercice scolaire sur la technique du virus compagnon : comment un programme peut-il repérer des exécutables associés à un jumeau caché ?",
            "built": "Une visionneuse d'images GTK qui parcourt le répertoire courant, liste ses exécutables et signale ceux qui ont un jumeau .old, le marqueur du virus compagnon. Outils C séparés : chiffrement par décalage avec interface GTK, division euclidienne et calcul de moyenne.",
            "role": "Projet scolaire réalisé seul.",
            "outcome": [
              "Prototype de détection fonctionnel, exécuté en local."
            ],
            "limits": [
              "Détection uniquement : le dépôt ne contient aucun code de propagation ni d'infection."
            ]
          }
        },
        "cyber360": {
          "cat": "DATA · SÉCURITÉ",
          "metric": "équipe de 5 · exécution locale",
          "desc": "Projet d'équipe : tableau de bord Flask des cyberattaques mondiales, avec un chatbot Llama local et un modèle d'estimation des pertes.",
          "alt": "Tableau de bord Cyber360",
          "study": {
            "problem": "Donner aux organisations une vision claire des tendances mondiales des cyberattaques pour prioriser les points faibles.",
            "built": "Une application web Flask : carte interactive des attaques, graphiques filtrables, chatbot Llama 3.2 1B local, et modèle estimant la perte financière par utilisateur touché à partir d'un jeu de données Kaggle public.",
            "role": "Équipe de cinq. Ma part : préparation des données et modèle d'estimation des pertes (RandomForest, scikit-learn).",
            "outcome": [
              "Application fonctionnelle en local, sources de données documentées."
            ],
            "limits": [
              "Des moyennes par catégorie ont été calculées sur tout le jeu de données avant la séparation entraînement/test (fuite de la cible) : aucun score cité."
            ]
          }
        },
        "cocovoit": {
          "cat": "APPLICATION WEB",
          "metric": "équipe · full-stack",
          "desc": "Projet universitaire en équipe : covoiturage PHP/PostgreSQL pour La Rochelle, avec recherche de trajets, réservations et mots de passe hachés.",
          "alt": "CoCoVoit, recherche de trajet",
          "study": {
            "problem": "Les habitants de La Rochelle n'avaient pas de moyen local simple de partager leurs trajets en voiture.",
            "built": "Une application PHP rendue côté serveur sur PostgreSQL, en modèles, contrôleurs et vues : recherche et publication de trajets, réservations, profils, changement de mot de passe. Mots de passe stockés avec password_hash, connexion par sessions, cartes Leaflet sur les trajets.",
            "role": "Projet de L2 en équipe (2024). J'ai travaillé en full-stack : back end PHP et pages front end.",
            "outcome": [
              "Application fonctionnelle exécutée en local, avec une installation documentée."
            ]
          }
        },
        "immersion": {
          "cat": "JEU VIDÉO",
          "metric": "équipe · jouable",
          "desc": "Plateforme 2D Unity/C# en équipe : projectiles, trois modes de difficulté, santé, game over, menus, audio. Lead developer et Scrum Master.",
          "alt": "Immersion, jeu de plateforme 2D",
          "study": {
            "problem": "Projet d'équipe : un jeu de plateforme 2D complet sous Unity, avec gameplay, difficulté, menus et son.",
            "built": "Déplacements et escalade, projectiles à tir automatique, trois modes de difficulté ajustant vitesse et dégâts des projectiles, santé, points de contrôle et game over, menus d'accueil, pause et paramètres avec musiques et bruitages, le tout en C#.",
            "role": "Lead developer et Scrum Master dans un projet d'équipe.",
            "outcome": [
              "Jeu jouable, trois modes de difficulté."
            ],
            "limits": [
              "L'essentiel des graphismes vient de packs d'assets tiers ; le travail montré ici est le code et la logique de jeu."
            ]
          }
        }
      }
    },
    contact: {
      title: 'ON SE CONNECTE ?',
      lead: 'Alternance, stage, projet ou simple question : écrivez-moi.',
      endpoints: { email: 'Ouvre votre messagerie avec un brouillon', linkedin: 'Profil professionnel', phone: 'Appel ou SMS', phoneName: 'Téléphone', cv: 'Télécharger le profil complet' },
      fields: { name: 'NOM (facultatif)', email: 'EMAIL *', subject: 'SUJET (facultatif)', message: 'MESSAGE *' },
      privacy: 'Votre email et votre message servent uniquement à vous répondre. Conservation : 6 mois après le dernier échange.',
      rights: 'Vos droits',
      send: 'ENVOYER', sending: 'ENVOI…',
      mailSubject: 'Contact depuis votre portfolio',
      mailBody: 'Bonjour Ilias,\n\nJe vous contacte depuis votre portfolio.\n\n',
      status: {
        accepted: 'Votre message a été pris en charge pour envoi. Merci.',
        unavailable: 'Le formulaire est momentanément indisponible. Utilisez le lien email ; votre message reste ici.',
        limited: 'Trop de tentatives. Réessayez plus tard ou utilisez le lien email.',
        invalid: 'Vérifiez les champs : une adresse email valide et un message de 10 à 5 000 caractères sont requis.',
        uncertain: 'L’envoi n’a pas pu être confirmé. Votre texte est conservé. Évitez de renvoyer immédiatement le même message.'
      }
    },
    footer: { note: 'aucun traceur, aucune police externe', privacy: 'Confidentialité', legal: 'Mentions légales' }
  },

  en: {
    skip: 'Skip to content',
    tabs: { terminal: 'Terminal', profile: 'About', projects: 'Projects', contact: 'Contact' },
    term: {
      subtitle: 'Interactive portfolio · terminal v4.0.0',
      rows: [
        ['User', 'Ilias Hamlaoui (Limoges, France)'],
        ['Role', 'Information security & cryptology student', 'M1 CRYPTIS'],
        ['Master', 'University of Limoges · 2026 — 2028'],
        ['Focus', 'Applied crypto · post-quantum (ML-KEM) · application security'],
        ['Stack', 'Python · C · Docker · Linux · Git · React'],
        ['Status', 'Looking for a work-study (alternance) from September 2027', null, 'open']
      ],
      ready: ['Terminal ready. Type ', '/', ' to browse commands, run ', '/help', ', or ask a question.'],
      hint: ['type ', '/', ' to list all commands or run ', '/help'],
      placeholder: '/ for commands, /help, or ask a question…',
      label: 'Command'
    },
    back: 'BACK TO TERMINAL',
    profile: {
      role: 'M1 CRYPTIS · University of Limoges · previously La Rochelle University',
      typed: 'I test crypto implementations until they disagree.',
      pdf: './PROFILE_PDF ->',
      stats: [
        ['10', 'ML-KEM implementations tested', 'pqc-harness'],
        ['183,100', 'cross-library key exchanges', '0 mismatch'],
        ['3', 'validation gaps re-detected', 'PQClean · Bouncy Castle']
      ],
      aboutTitle: 'BACKGROUND',
      about: [
        'I’m in the first year of the Information Security & Cryptology master (CRYPTIS track) at the University of Limoges, after three years of computer science at La Rochelle University and a full-stack developer role.',
        'I’m heading toward applied cryptography and application security: testing implementations, finding where they drift from the standard, and securing what I ship. My current project, pqc-harness, checks ten ML-KEM (FIPS 203) implementations against NIST’s official vectors.'
      ],
      langs: [['fr', 'fluent'], ['ar', 'native'], ['en', 'C2'], ['es', 'A2']],
      expertiseTitle: 'CORE SYSTEMS',
      expertise: [
        ['Crypto/PQC', 'magenta', 'Applied cryptography', 'ML-KEM · FIPS 203 · NIST ACVP · interop testing'],
        ['Systems', 'red', 'Systems & C', 'C · POSIX · GTK · Linux · Bash'],
        ['Web/API', 'blue', 'Full-Stack', 'React · React Native · JavaScript · PHP · SQL'],
        ['Data', 'green', 'Data & visualisation', 'Python · Pandas · Matplotlib · Power BI'],
        ['DevOps', 'orange', 'Tooling & infra', 'Docker · Git · CI · Wireshark']
      ],
      expTitle: 'PROFESSIONAL EXPERIENCE',
      experience: [{
        title: 'Full-Stack Engineer', org: 'Doumassi — Paris', date: 'April — June 2026',
        points: [
          'Built features for a mobile web application.',
          'Integrated React Native components alongside cross-functional teams.',
          'Worked on the app’s performance and responsiveness.'
        ]
      }],
      eduTitle: 'EDUCATION',
      education: [
        { title: 'Master in Information Security & Cryptology', org: 'University of Limoges · CRYPTIS track', date: '2026 — 2028 (expected)' },
        { title: 'Computer Science', org: 'La Rochelle University', date: '2023 — 2026' }
      ]
    },
    projects: {
      "title": "SELECTED PROJECTS",
      "toggle": "cat case-study.md",
      "labels": {
        "problem": "problem:",
        "built": "built:",
        "role": "role:",
        "outcome": "outcome:",
        "limits": "limits:"
      },
      "evidence": "evidence:",
      "readme": "Full README on GitHub",
      "newTab": "(new tab)",
      "caseOf": "Case study:",
      "items": {
        "pqc-harness": {
          "cat": "POST-QUANTUM · CRYPTO",
          "metric": "183,100 / 183,100 ✓",
          "desc": "Tests ten ML-KEM implementations against NIST vectors: 183,100 cross-library key exchanges matched, three known validation gaps re-detected.",
          "study": {
            "problem": "Do ML-KEM libraries agree with NIST's official test vectors, with each other, and on which malformed inputs to reject?",
            "built": "A harness that drives ten implementations at ML-KEM-512, 768 and 1024 through adapters in three suites: NIST conformance, interoperability and input validation. It runs offline in Docker, and CI rejects any change to the checked-in results.",
            "role": "Solo project: I designed the checks and verified the results.",
            "outcome": [
              "Shared secrets matched in all 183,100 interoperability trials.",
              "Three known validation gaps re-detected in PQClean and Bouncy Castle 1.85; no new deviations."
            ],
            "limits": [
              "Covers the pinned versions and tested inputs only; timing resistance, production suitability and formal validation are out of scope."
            ]
          },
          "suites": [
            [
              "A · NIST conformance",
              "30 PQClean failures across two key checks",
              ""
            ],
            [
              "B · Interoperability",
              "shared secrets matched in 183,100 trials",
              "green"
            ],
            [
              "C · Input validation",
              "3 known gaps independently re-detected",
              ""
            ]
          ]
        },
        "virus": {
          "cat": "SYSTEMS · C",
          "metric": "solo · prototype",
          "desc": "C/GTK image viewer that lists a directory's executables and flags companion-virus markers; plus small C tools, including a shift cipher.",
          "alt": "Virus project illustration",
          "study": {
            "problem": "School exercise on the companion-virus technique: how could a program spot executables that have been paired with a hidden twin?",
            "built": "A GTK image viewer that scans the current directory, lists its executables and flags any with a .old twin, the companion-virus marker. Separate C tools: a shift cipher with a GTK interface, Euclidean division and a grade average.",
            "role": "Solo school project.",
            "outcome": [
              "Working detection prototype that runs locally."
            ],
            "limits": [
              "Detection only: there is no propagation or infection code in the repository."
            ]
          }
        },
        "cyber360": {
          "cat": "DATA · SECURITY",
          "metric": "team of 5 · runs locally",
          "desc": "Team project: Flask dashboard mapping global cyber-attacks, with a local Llama chatbot and a financial-loss estimation model.",
          "alt": "Cyber360 dashboard",
          "study": {
            "problem": "Give organisations a clear view of global cyber-attack trends so they can prioritise the weak points to reinforce.",
            "built": "A Flask web app with an interactive attack map, filterable charts, a local Llama 3.2 1B chatbot, and a model estimating financial loss per affected user from a public Kaggle dataset.",
            "role": "Team of five. My part: data preparation and the loss-estimation model (RandomForest, scikit-learn).",
            "outcome": [
              "Working app that runs locally, data sources documented."
            ],
            "limits": [
              "Per-category averages were computed on the full dataset before the train/test split (target leakage), so no model score is quoted."
            ]
          }
        },
        "cocovoit": {
          "cat": "WEB APP",
          "metric": "team · full-stack",
          "desc": "Team university project: a PHP/PostgreSQL carpooling web app for La Rochelle with trip search, bookings and hashed-password accounts.",
          "alt": "CoCoVoit ride search",
          "study": {
            "problem": "La Rochelle residents had no simple local way to share car trips.",
            "built": "A server-rendered PHP app on PostgreSQL, split into models, controllers and views: trip search and publishing, bookings, profiles, password changes. Passwords stored with password_hash, login via sessions, Leaflet maps on trip pages.",
            "role": "Team L2 project (2024). I worked full-stack: PHP back end and front-end pages.",
            "outcome": [
              "Working app that runs locally, with a documented setup."
            ]
          }
        },
        "immersion": {
          "cat": "GAME",
          "metric": "team · playable",
          "desc": "Team Unity/C# 2D platformer: projectile combat, three difficulty modes, health and game over, menus, audio. Lead developer and Scrum Master.",
          "alt": "Immersion 2D platformer",
          "study": {
            "problem": "Team project: a complete 2D platformer in Unity with gameplay, difficulty settings, menus and sound.",
            "built": "Player movement and climbing, auto-firing projectiles, three difficulty modes that scale projectile speed and damage, health, checkpoints and game over, plus main, pause and settings menus with music and sound effects, all in C#.",
            "role": "Lead developer and Scrum Master in a team project.",
            "outcome": [
              "Playable game with three difficulty modes."
            ],
            "limits": [
              "Most of the art comes from third-party asset packs; the work shown here is the code and game logic."
            ]
          }
        }
      }
    },
    contact: {
      title: 'LET’S CONNECT',
      lead: 'Work-study, internship, project or just a question: get in touch.',
      endpoints: { email: 'Opens your mail app with a draft', linkedin: 'Professional profile', phone: 'Call or text', phoneName: 'Phone', cv: 'Download the full profile' },
      fields: { name: 'NAME (optional)', email: 'EMAIL *', subject: 'SUBJECT (optional)', message: 'MESSAGE *' },
      privacy: 'Your email and message are used only to reply. Retention: 6 months after our last exchange.',
      rights: 'Your rights',
      send: 'SEND MESSAGE', sending: 'SENDING…',
      mailSubject: 'Contact from your portfolio',
      mailBody: 'Hello Ilias,\n\nI am contacting you from your portfolio.\n\n',
      status: {
        accepted: 'Your message has been accepted for sending. Thank you.',
        unavailable: 'The form is temporarily unavailable. Use the email link; your message stays here.',
        limited: 'Too many attempts. Try again later or use the email link.',
        invalid: 'Check the fields: a valid email and a message of 10 to 5,000 characters are required.',
        uncertain: 'Sending could not be confirmed. Your text is preserved. Please avoid immediately resending the same message.'
      }
    },
    footer: { note: 'no trackers, no external fonts', privacy: 'Privacy', legal: 'Legal notice' }
  }
};

export const FORMULAS = ['q = 3329', 't = A·s + e', 'u = Aᵀr + e₁', 'v = tᵀr + e₂ + ⌈q/2⌋·m', 'K̄ = J(z ‖ c)',
  'ML-KEM-768 · k = 3', 'c ≡ mᵉ mod n', 'H : {0,1}* → {0,1}²⁵⁶', 'ClientHello → ServerHello → Finished', 'X25519MLKEM768'];
