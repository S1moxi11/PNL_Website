import { defineMiddleware } from 'astro:middleware';

const FINE = '\u202f';
const INSECABLE = '\u00a0';

/** Espaces insécables à la française, appliquées au texte seul (ni balises, ni scripts, ni styles). */
export const typographie = (texte: string): string =>
  texte
    .replace(/ ([;?!])/g, `${FINE}$1`)
    .replace(/ (:|»)/g, `${INSECABLE}$1`)
    .replace(/« /g, `«${INSECABLE}`)
    .replace(/(\d) (\d{3})(?!\d)/g, `$1${FINE}$2`)
    .replace(/(\d) (?=[a-zà-ÿ%])/g, `$1${INSECABLE}`);

export const onRequest = defineMiddleware(async (_, next) => {
  const reponse = await next();
  if (!reponse.headers.get('content-type')?.includes('text/html')) return reponse;
  const html = (await reponse.text()).replace(
    /(<(script|style)\b[\s\S]*?<\/\2>|<[^>]*>)|([^<]+)/g,
    (_m, balise: string | undefined, _n, texte: string) => balise ?? typographie(texte),
  );
  return new Response(html, { status: reponse.status, headers: reponse.headers });
});
