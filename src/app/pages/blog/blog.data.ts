export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Del espectador al espectactor digital',
    slug: 'espectactor-digital',
    excerpt: 'Una reflexión sobre la agencia del jugador en sistemas interactivos.',
    date: '2026-01-30',
    content: `
      <p>El concepto de espectactor propuesto por Augusto Boal...</p>
      <p>En los videojuegos, esta agencia se manifiesta...</p>
    `
  },
  {
    title: 'Agentes cognitivos y sistemas reflexivos',
    slug: 'agentes-cognitivos-reflexivos',
    excerpt: 'Modelos deliberativos, reactivos y su impacto en el diseño.',
    date: '2026-02-02',
    content: `
      <p>Los agentes cognitivos pueden clasificarse...</p>
    `
  }
];
