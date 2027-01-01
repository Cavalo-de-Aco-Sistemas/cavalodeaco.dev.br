import sofer from '../../img/projects/sofer.webp';
import talanton from '../../img/projects/talanton.webp';
import tracoDesenhos from '../../img/projects/traco-aprende-desenhos.webp';
import tracoLetras from '../../img/projects/traco-aprende-letras.webp';
import tracoPalavras from '../../img/projects/traco-aprende-palavras.webp';
import yovel from '../../img/projects/yovel.webp';
import { PATHS } from '../../site';

export interface ProjectLogo {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  name: string;
  logo: ProjectLogo;
}

export interface FeaturedProject extends Project {
  description: string;
  status?: string;
  privacyPath: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'Traço & Aprende: Letras e Números',
    logo: { src: tracoLetras, width: 520, height: 285 },
    description:
      'Aplicativo para iPad em que a criança aprende a escrever traçando letras e números, com o dedo ou com o Apple Pencil. O app mostra por onde começar e para que lado ir, e comemora cada conquista. Funciona sem internet, não tem anúncios nem compras e não coleta dados.',
    privacyPath: PATHS.privacy,
  },
  {
    name: 'Traço & Aprende: Palavras',
    logo: { src: tracoPalavras, width: 524, height: 285 },
    description:
      'Aplicativo para iPad em que a criança aprende a escrever traçando palavras inteiras, com o dedo ou com o Apple Pencil. As palavras vêm em grupos, como animais, frutas, natureza e objetos, e cada uma tem a sua ilustração. Funciona sem internet, não tem anúncios nem compras e não coleta dados.',
    status: 'Em desenvolvimento',
    privacyPath: PATHS.wordsPrivacy,
  },
  {
    name: 'Traço & Aprende: Desenhos',
    logo: { src: tracoDesenhos, width: 539, height: 285 },
    description:
      'Aplicativo para iPad em que a criança pinta desenhos, com o dedo ou com o Apple Pencil. Os desenhos vêm em grupos, como animais, frutas, natureza e objetos, e há também cenas para pintar. Funciona sem internet, não tem anúncios nem compras e não coleta dados.',
    status: 'Em desenvolvimento',
    privacyPath: PATHS.drawingsPrivacy,
  },
];

export const OTHER_PROJECTS: Project[] = [
  { name: 'Sofer', logo: { src: sofer, width: 620, height: 544 } },
  { name: 'Talanton', logo: { src: talanton, width: 484, height: 620 } },
  { name: 'Yovel', logo: { src: yovel, width: 900, height: 491 } },
];
