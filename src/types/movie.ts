export interface Character {
  id: string;
  name: string;
  actor: string;
}

export interface Quote {
  id: string;
  character: string;
  text: string;
}

export interface MovieLink {
  title: string;
  url: string;
}

export interface Movie {
  id: string;
  franchiseId: string;

  title: string;
  year: number;
  duration: number;
  rating: number;

  director: string;
  poster: string;
  description: string;

  trailer: string;

  characters: Character[];
  facts: string[];
  quotes: Quote[];
  links: MovieLink[];
}

export interface Franchise {
  id: string;
  name: string;
  description: string;
}
