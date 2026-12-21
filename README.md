# Portfolio et CV de Sarra Zenagui

Site vitrine et générateur de CV de Sarra Zenagui, pharmacienne diplômée d'État. Poste visé : pharmacienne adjointe en officine.

- **Site** : Next.js 16 (App Router, export statique), React 19, TypeScript, Tailwind CSS 4, Motion, Lucide.
- **CV** : générés à partir des mêmes données que le site. On obtient un PDF ATS, un PDF design et un DOCX ATS.
- **En ligne** : https://khalifaserraye.github.io/sarra-zenagui/ (GitHub Pages, mis à jour à chaque `git push`) et https://sarra-zenagui.serrai.fr (serveur Oracle).

---

## 1. Installation

Prérequis : **Node.js 20.9 ou plus récent**. Pour régénérer les CV et l'image de partage, il faut aussi **Google Chrome ou Chromium**. Le site lui-même n'en a pas besoin.

```bash
cd portfolio
npm install
npm run dev        # http://localhost:3000
```

## 2. Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Export statique de production dans `out/` |
| `npm run start` | Sert `out/` en local pour vérifier le build |
| `npm run typecheck` | Vérification TypeScript |
| `npm run cv` | Génère les CV : `public/cv/*.pdf` et `../livrables/CV/` (PDF, DOCX, sources HTML) |
| `npm run cv:verify` | Contrôle des PDF : texte extractible, mots-clés, dates, ordre de lecture ATS, ligatures |
| `npm run og` | Génère l'image de partage `public/og.png` |
| `npm run assets` | Enchaîne `cv`, `cv:verify` et `og` |
| `npm run qa` | Audit du site exporté : console, liens, PDF, axe-core WCAG AA, clavier, mobile, captures |

Chrome est détecté automatiquement. Sinon, indiquez son chemin : `CHROME_PATH=/chemin/vers/chrome npm run cv`.

## 3. Modifier le contenu (une seule source)

**Tout le parcours est dans `src/content/profile.ts`.** Le site et les trois CV en sont générés.

Méthode :

1. Modifier `src/content/profile.ts`. Les commentaires `// À CONFIRMER` signalent les informations à valider.
2. `npm run assets` : régénère et contrôle les CV.
3. `npm run build` : reconstruit le site.

Exemples :

- **Ajouter l'intitulé d'un poste** : décommenter ou renseigner `role: 'Pharmacienne adjointe'` sur l'expérience concernée.
- **Ventiler les missions par officine** (demande du relecteur) : renseigner `missions: [...]` sur chaque officine. Les CV et le site les affichent alors sous chaque poste. On peut ensuite vider `officineSharedMissions`.
- **Adapter le profil à une annonce** : voir `../livrables/2-Guide-adapter-le-CV-a-une-offre.md` et les variantes `profileVariants`.

### Remplacer la photo

Déposer la nouvelle photo dans `public/images/sarra-portrait.jpg`, recadrée au format 545 × 588 (environ 0,93), avec une version `sarra-portrait.webp` du même nom. La photo actuelle est recadrée à partir de l'original conservé dans `assets-src/`. **Ne rien déposer dans `out/`** : ce dossier est effacé à chaque construction. Lancer ensuite `npm run assets` (CV design et image de partage), puis `npm run build`.

## 4. Formulaire de contact

Le site est statique et n'a pas de serveur. Le formulaire fonctionne de deux façons :

- **Par défaut** : à l'envoi, il ouvre la messagerie du visiteur avec le message prérempli (`mailto:`). Aucun service tiers n'est nécessaire.
- **Envoi direct, facultatif** : créer un formulaire gratuit sur [Formspree](https://formspree.io), Getform ou un service équivalent. Renseigner ensuite son adresse dans la variable d'environnement `NEXT_PUBLIC_FORM_ENDPOINT` (voir `.env.example`), puis reconstruire. Les messages arrivent alors directement dans la boîte e-mail.

## 5. Mise en ligne

Le build produit un site **100 % statique** dans `out/`, hébergeable n'importe où.

Avant tout déploiement, définir l'URL publique (balises canoniques, Open Graph, sitemap) :

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr npm run build
```

### Serveur Oracle (déploiement en service)
Le site est en ligne sur **https://sarra-zenagui.serrai.fr** (et en secours sur https://sarra-zenagui.141-253-99-12.sslip.io), sur le même serveur que Conticar et la plateforme d'inspection. Le principe est le même pour tous ces sites :
- un petit conteneur Caddy sert les fichiers statiques sur `172.17.0.1:8098` (dossier `/home/opc/portfolio-sarra`) ;
- le Caddy partagé (`neolinho-caddy-1`) assure le HTTPS grâce au fichier `sites/portfolio-sarra.caddy`.

**Mettre à jour le site** (après une modification de contenu ou de photo), depuis le dossier `portfolio` :

```bash
npm run assets   # si le contenu des CV ou la photo ont changé
deploy/oracle/deployer.sh opc@141.253.99.12 <chemin-de-la-clé-ssh>
```

Le script reconstruit le site, l'envoie par `rsync`, démarre le conteneur au besoin, puis **valide** la configuration Caddy avant de la **recharger**. Il ne redémarre jamais Caddy, et les autres sites ne sont pas touchés.

**Ajouter un autre nom de domaine** (ex. `sarra-zenagui.fr`) :
1. Créer un enregistrement DNS A vers `141.253.99.12`, et attendre qu'il réponde (`host sarra-zenagui.fr`).
2. Ajouter le nom en tête de `deploy/oracle/portfolio-sarra.caddy`.
3. Relancer le script avec `SITE_URL=https://sarra-zenagui.fr`.

Le site n'est accessible qu'en **https://** : le pare-feu du serveur n'ouvre pas le port 80.

### Vercel (gratuit)
1. Pousser le dossier `portfolio/` sur un dépôt GitHub.
2. Sur vercel.com : *Add New Project*, importer le dépôt.
3. *Root Directory* : `portfolio` (si le dépôt contient le dossier parent). Le framework Next.js est détecté automatiquement.
4. *Environment Variables* : `NEXT_PUBLIC_SITE_URL=https://<projet>.vercel.app`, et `NEXT_PUBLIC_FORM_ENDPOINT` si besoin.
5. *Deploy*. Un nom de domaine personnalisé s'ajoute ensuite dans *Settings → Domains*.

### Netlify
- Build command : `npm run build`. Publish directory : `out`. Base directory : `portfolio`.
- Ou, sans dépôt : glisser-déposer le dossier `out/` sur app.netlify.com/drop.

### GitHub Pages (automatique)
Le dépôt contient le workflow `.github/workflows/pages.yml`. **À chaque `git push` sur `main`**, GitHub construit le site et le publie sur `https://<compte>.github.io/<depot>/` (ici https://khalifaserraye.github.io/sarra-zenagui/). Le suivi se fait dans l'onglet *Actions* du dépôt.

- Le sous-dossier `/<depot>` et l'adresse publique sont détectés automatiquement. Ils restent corrects si l'on ajoute un nom de domaine (*Settings → Pages → Custom domain*).
- Pour l'envoi direct du formulaire : créer la variable de dépôt `FORM_ENDPOINT` (*Settings → Secrets and variables → Actions → Variables*).
- Pour tester en local le même résultat qu'en ligne :
  ```bash
  NEXT_PUBLIC_BASE_PATH=/<depot> NEXT_PUBLIC_SITE_URL=https://<compte>.github.io npm run build
  ```

### Hébergeur classique (OVH, o2switch, Ionos…)
Copier le contenu de `out/` à la racine du site (FTP ou gestionnaire de fichiers). Aucune configuration serveur n'est requise.

> Les PDF du CV sont des fichiers statiques (`/cv/…pdf`) servis avec l'attribut `download` : le téléchargement fonctionne sur ordinateur et sur mobile. Sur iOS, Safari ouvre d'abord l'aperçu PDF, avec le bouton de partage et d'enregistrement.

## 6. Architecture

```
portfolio/
├── src/
│   ├── content/
│   │   ├── profile.ts          ← SOURCE UNIQUE : identité, expériences, formation, compétences
│   │   └── cv-files.ts         ← noms des fichiers CV (partagés site / générateur)
│   ├── app/                    ← layout (SEO, JSON-LD), page, sitemap, robots, icône, 404
│   ├── components/
│   │   ├── layout/             ← en-tête (scroll-spy, menu mobile accessible), pied de page, progression
│   │   ├── sections/           ← Hero, À propos, Parcours (frise + timeline), Expertises,
│   │   │                          Formation et recherche, Outils et langues, Savoir-être, Contact
│   │   ├── illustrations/      ← croix de pharmacie à LED (canvas), façade d'officine, gélules et comprimés,
│   │   │                          molécules SVG exactes, réseau moléculaire (canvas), ADN
│   │   └── ui/                 ← boîte de médicament (CV), braille, croix, Reveal, SectionHeading, CountUp, CvDownload
│   └── lib/                    ← configuration du site, courbes d'animation, utilitaires
├── scripts/
│   ├── build-cv.ts             ← PDF (Chrome headless) et DOCX (docx)
│   ├── cv/ats-template.ts      ← gabarit ATS : une colonne, texte pur
│   ├── cv/premium-template.ts  ← gabarit design : une page, frise chronologique
│   ├── cv/docx-builder.ts      ← version Word modifiable
│   ├── verify-cv.ts            ← contrôle d'extraction et de compatibilité ATS
│   ├── build-og.ts             ← image de partage
│   └── qa-site.ts              ← audit automatisé du site
└── public/                     ← CV PDF, photo, og.png
```

### Identité visuelle « pharmacie »

Le thème reprend les codes visuels de l'officine française, avec retenue :
- **Croix verte à LED animée** (`PharmacyCross`) : elle sert d'enseigne près du portrait, et on la retrouve sur la façade, dans le pied de page et sur la page 404. Six animations s'enchaînent, comme sur les vraies enseignes. Elle se met en pause hors écran et reste fixe et allumée si le visiteur a demandé de réduire les animations.
- **Logo et favicon** : croix pixelisée. Une petite croix précède aussi chaque surtitre de section.
- **Chiffres clés dans un blister**, **expertises en boîtes de médicaments** (bandeau de couleur par famille, nom en braille français en relief), **CV présenté comme une boîte** dans la section Contact.
- **Façade d'officine** dessinée en trait dans « À propos », **gélules et comprimés** en décor, **motif de croix** en fond du contact.
- Le vert pharmacie (`cross`, `cross-deep`, `cross-glow`) est réservé aux graphismes : il n'est pas assez contrasté pour du texte.

### Choix techniques

- **Export statique** : rapide, gratuit à héberger, sans maintenance serveur, sans cookies.
- **Motion** pour les animations déclaratives (apparitions, frise, filtres, parallaxe). **GSAP n'est pas utilisé** : Motion couvre tous les besoins, et une seconde bibliothèque alourdirait le site sans bénéfice.
- **Pas de curseur personnalisé** : sur un site de recrutement, il gêne plus qu'il n'aide. Il dégrade l'accessibilité et n'existe pas sur mobile.
- **Polices auto-hébergées** (Fraunces et Manrope, via @fontsource) : aucune requête vers Google, ce qui est mieux pour le RGPD et la performance.
- **Accessibilité** : lien d'évitement, titres hiérarchisés, contrastes AA vérifiés, navigation clavier, menu mobile à focus piégé, `prefers-reduced-motion` respecté (Motion, CSS et canvas), textes alternatifs, régions `aria-live`.
- **Performance** : animations canvas en pause hors écran ou onglet masqué, photo en WebP, aucune image de fond lourde.

### Choix des CV

- **PDF ATS** : une colonne, titres standards, aucun tableau, aucune icône, aucune image. Dates au format MM/AAAA sur la même ligne que le lieu et le contrat. **Polices TrueType statiques** : les polices variables sont converties en Type 3 par Chrome, un format mal lu par certains ATS. **Ligatures désactivées** (ﬁ/ﬂ).
- **PDF design** : même contenu, une page, frise chronologique (réponse à l'annotation « Réorganiser la chronologie »). Texte réel et sélectionnable.
- **DOCX** : police Calibri, styles de titres Word natifs, puces via la numérotation Word. Modifiable directement.
