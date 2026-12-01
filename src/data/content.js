// All page text lives here, in both languages.
// Components read it through useLang().t — React escapes every string,
// so nothing in this file can inject HTML into the page.

export const LINKS = {
  github: 'https://github.com/mhamlaoui',
  linkedin: 'https://www.linkedin.com/in/ilias-hamlaoui-15932b3a4',
  pqc: 'https://github.com/mhamlaoui/pcq-harness',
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
      title: 'PROJETS SÉLECTIONNÉS',
      pqc: {
        cat: 'POST-QUANTIQUE · CRYPTO',
        desc: 'Banc de test qui vérifie si dix implémentations de ML-KEM (512, 768, 1024) respectent les vecteurs NIST ACVP, échangent des clés entre elles et valident correctement leurs entrées. Exécution reproductible dans Docker, hors réseau, résultats vérifiés en CI.',
        suites: [
          ['A · Conformité NIST', '30 échecs PQClean sur deux contrôles de clé', ''],
          ['B · Interopérabilité', 'secrets partagés identiques dans 183 100 essais', 'green'],
          ['C · Validation des entrées', '3 failles déjà documentées re-détectées', '']
        ]
      },
      list: [
        { name: 'Virus', repo: 'virus-compagnon', img: '/img/virus-cover.webp', w: 1200, h: 800, cat: 'SYSTÈMES · C', color: 'red', metric: 'prototype',
          desc: 'Prototype en C/GTK associant une visionneuse d’images à l’exploration des exécutables d’un répertoire. Inclut des utilitaires de chiffrement de Vigenère, de conversion de bases et de statistiques de texte.',
          tags: ['C', 'GTK', 'POSIX'], alt: 'Virus — illustration du projet' },
        { name: 'Cyber360', repo: 'CyberSecurity360', img: '/img/cyber360.webp', w: 1200, h: 675, cat: 'DATA · SECURITY', color: 'green', metric: 'dashboard',
          desc: 'Visualisation de cyberattaques et modèle d’IA pour estimer les pertes financières associées.',
          tags: ['Python', 'Flask', 'Pandas', 'Power BI'], alt: 'Cyber360 — tableau de bord' },
        { name: 'CoCoVoit', repo: 'CocoLaRochelle', img: '/img/cocovoit.webp', w: 1076, h: 825, cat: 'WEB APP', color: 'blue', metric: 'full-stack',
          desc: 'Plateforme de covoiturage pour La Rochelle : API backend, gestion des trajets et authentification.',
          tags: ['PHP', 'SQL', 'JavaScript', 'Git'], alt: 'CoCoVoit — recherche de trajet' },
        { name: 'Immersion', repo: 'immersion', img: '/img/immersion.webp', w: 927, h: 585, cat: 'JEU VIDÉO', color: 'orange', metric: 'lead dev · scrum',
          desc: 'Jeu de plateforme 2D développé en équipe. Rôle de lead developer et de Scrum Master.',
          tags: ['Unity', 'C#', 'Trello'], alt: 'Immersion — jeu de plateforme 2D' }
      ]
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
      title: 'SELECTED PROJECTS',
      pqc: {
        cat: 'POST-QUANTUM · CRYPTO',
        desc: 'Test harness that checks whether ten ML-KEM implementations (512, 768, 1024) match NIST ACVP vectors, exchange keys with each other, and validate their inputs correctly. Reproducible offline Docker run, results checked in CI.',
        suites: [
          ['A · NIST conformance', '30 PQClean failures across two key checks', ''],
          ['B · Interoperability', 'shared secrets matched in 183,100 trials', 'green'],
          ['C · Input validation', '3 known gaps independently re-detected', '']
        ]
      },
      list: [
        { name: 'Virus', repo: 'virus-compagnon', img: '/img/virus-cover.webp', w: 1200, h: 800, cat: 'SYSTEMS · C', color: 'red', metric: 'prototype',
          desc: 'C/GTK prototype pairing an image viewer with exploration of a directory’s executables. Also ships Vigenère cipher, base-conversion and text-statistics utilities.',
          tags: ['C', 'GTK', 'POSIX'], alt: 'Virus — project illustration' },
        { name: 'Cyber360', repo: 'CyberSecurity360', img: '/img/cyber360.webp', w: 1200, h: 675, cat: 'DATA · SECURITY', color: 'green', metric: 'dashboard',
          desc: 'Cyber-attack visualisation with an AI model estimating the associated financial losses.',
          tags: ['Python', 'Flask', 'Pandas', 'Power BI'], alt: 'Cyber360 — dashboard' },
        { name: 'CoCoVoit', repo: 'CocoLaRochelle', img: '/img/cocovoit.webp', w: 1076, h: 825, cat: 'WEB APP', color: 'blue', metric: 'full-stack',
          desc: 'Carpooling platform for La Rochelle: backend API, ride management and authentication.',
          tags: ['PHP', 'SQL', 'JavaScript', 'Git'], alt: 'CoCoVoit — ride search' },
        { name: 'Immersion', repo: 'immersion', img: '/img/immersion.webp', w: 927, h: 585, cat: 'GAME', color: 'orange', metric: 'lead dev · scrum',
          desc: '2D platformer built as a team. Lead developer and Scrum Master.',
          tags: ['Unity', 'C#', 'Trello'], alt: 'Immersion — 2D platformer' }
      ]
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
