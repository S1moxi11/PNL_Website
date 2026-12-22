const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Préfixe un chemin interne avec la base du site (GitHub Pages sert sous /PNL_Website/). */
export const lien = (chemin: string): string => `${base}${chemin}`;
