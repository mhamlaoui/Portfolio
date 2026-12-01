// Language-neutral project records: everything that is the same in French and English.
// The per-language text (one-liner, case study…) lives in content.js under projects.items[id].
//
// This is the ONLY file that builds GitHub URLs. Keep it that way: tests/projects.test.cjs checks it.
//   name  = what the card displays
//   repo  = the real GitHub slug (pqc-harness lives in the repo "pcq-harness")
//   readme = false when the repo has no README (no dead "#readme" link)
//   evidence = files in the repo that back the case study, shown as links

const GH = 'https://github.com/mhamlaoui';

export const repoUrl = repo => `${GH}/${encodeURIComponent(repo)}`;
export const readmeUrl = repo => `${repoUrl(repo)}#readme`;
export const blobUrl = (repo, path) => `${repoUrl(repo)}/blob/HEAD/${path.split('/').map(encodeURIComponent).join('/')}`;

export const PROJECTS = [
  {
    id: 'pqc-harness', name: 'pqc-harness', repo: 'pcq-harness', featured: true,
    img: null, color: 'magenta',
    stack: ['Python', 'Docker', 'GitHub Actions', 'C', 'Go', 'Java', 'JavaScript', 'Rust'],
    readme: true,
    evidence: ['README.md', 'docs/HOW_IT_WORKS.md', '.github/workflows/ci.yml']
  },
  {
    id: 'virus', name: 'Virus', repo: 'virus-compagnon',
    img: { src: '/img/virus-cover.webp', w: 1200, h: 800 }, color: 'red',
    stack: ['C', 'GTK', 'POSIX'],
    readme: false,
    evidence: ['mediaplayer.c', 'chiffrement.c']
  },
  {
    id: 'cyber360', name: 'Cyber360', repo: 'CyberSecurity360',
    img: { src: '/img/cyber360.webp', w: 1200, h: 675 }, color: 'green',
    stack: ['Python', 'Flask', 'Pandas', 'scikit-learn', 'llama.cpp', 'Power BI'],
    readme: true,
    evidence: ['README.md', 'src/train_model.py', 'src/app.py']
  },
  {
    id: 'cocovoit', name: 'CoCoVoit', repo: 'CocoLaRochelle',
    img: { src: '/img/cocovoit.webp', w: 1076, h: 825 }, color: 'blue',
    stack: ['PHP', 'PostgreSQL', 'JavaScript', 'Leaflet', 'Composer'],
    readme: true,
    evidence: ['README.md', 'modèles/UtilisateurModel.php', 'controleurs/TrajetControleur.php']
  },
  {
    id: 'immersion', name: 'Immersion', repo: 'immersion',
    img: { src: '/img/immersion.webp', w: 927, h: 585 }, color: 'orange',
    stack: ['Unity', 'C#'],
    readme: true,
    evidence: ['README.md', 'Assets/Scripts/PlayerMovement.cs', 'Assets/Scripts/GameManager.cs']
  }
];

export const FEATURED = PROJECTS.find(p => p.featured);
