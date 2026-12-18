const TMDB_GENRES: Record<number, string> = {
  12: "Aventura",
  14: "Fantasía",
  16: "Animación",
  18: "Drama",
  27: "Terror",
  28: "Acción",
  35: "Comedia",
  36: "Historia",
  37: "Western",
  53: "Suspenso",
  80: "Crimen",
  99: "Documental",
  878: "Ciencia ficción",
  9648: "Misterio",
  10402: "Música",
  10749: "Romance",
  10751: "Familia",
  10752: "Bélica",
  10759: "Acción y aventura",
  10762: "Infantil",
  10763: "Noticias",
  10764: "Reality",
  10765: "Sci-Fi y fantasía",
  10766: "Telenovela",
  10767: "Talk show",
  10768: "Guerra y política",
  10770: "Película de TV",
};

function resolveGenreNames(genreIds: number[] = []): string[] {
  const names: string[] = [];
  for (const id of genreIds) {
    const label = TMDB_GENRES[id];
    if (label && !names.includes(label)) {
      names.push(label);
    }
    if (names.length >= 4) {
      break;
    }
  }
  return names;
}

export { TMDB_GENRES, resolveGenreNames };
