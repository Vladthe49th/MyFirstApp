import { Movie } from "../types/movie";

export const movies: Movie[] = [
  // =========================================================
  // THE LORD OF THE RINGS
  // =========================================================

  {
    id: "lotr-fellowship",
    franchiseId: "lotr",

    title: "The Fellowship of the Ring",
    year: 2001,
    duration: 178,
    rating: 8.9,

    director: "Peter Jackson",

    poster:
      "http://www.impawards.com/2001/posters/lord_of_the_rings_the_fellowship_of_the_ring_ver1.jpg",

    description:
      "Frodo Baggins inherits the One Ring and begins a dangerous journey to destroy it before the Dark Lord Sauron can reclaim it.",

    trailer: "https://www.youtube.com/watch?v=z_WZxJpHzEE",

    characters: [
      {
        id: "frodo",
        name: "Frodo Baggins",
        actor: "Elijah Wood",
      },
      {
        id: "sam",
        name: "Samwise Gamgee",
        actor: "Sean Astin",
      },
      {
        id: "gandalf",
        name: "Gandalf",
        actor: "Ian McKellen",
      },
      {
        id: "aragorn",
        name: "Aragorn",
        actor: "Viggo Mortensen",
      },
      {
        id: "legolas",
        name: "Legolas",
        actor: "Orlando Bloom",
      },
      {
        id: "gimli",
        name: "Gimli",
        actor: "John Rhys-Davies",
      },
      {
        id: "boromir",
        name: "Boromir",
        actor: "Sean Bean",
      },
    ],

    facts: [
      "The Fellowship of the Ring was filmed in New Zealand.",
      "The film was directed by Peter Jackson.",
      "The theatrical version runs for 178 minutes.",
      "The film won four Academy Awards.",
      "Christopher Lee was a major Tolkien fan and played Saruman.",
    ],

    quotes: [
      {
        id: "lotr-fellowship-quote-1",
        character: "Gandalf",
        text: "You shall not pass!",
      },
      {
        id: "lotr-fellowship-quote-2",
        character: "Frodo",
        text: "I wish the Ring had never come to me.",
      },
    ],

    links: [
      {
        title: "IMDb",
        url: "https://www.imdb.com/title/tt0120737/",
      },
      {
        title: "Apple TV Trailer",
        url: "https://tv.apple.com/ua/clip/the-lord-of-the-rings-the-fellowship-of-the-ring/umc.cmc.1vvthky6hnxmj7gulosihrp5c",
      },
    ],
  },

  {
    id: "lotr-two-towers",
    franchiseId: "lotr",

    title: "The Two Towers",
    year: 2002,
    duration: 179,
    rating: 8.8,

    director: "Peter Jackson",

    poster:
      "http://www.impawards.com/2002/posters/lord_of_the_rings_the_two_towers_ver1.jpg",

    description:
      "The Fellowship is divided as Frodo and Sam continue toward Mordor while Aragorn, Legolas and Gimli become involved in the growing war against Saruman.",

    trailer: "https://www.youtube.com/watch?v=cvCktPUwkWO",

    characters: [
      {
        id: "frodo",
        name: "Frodo Baggins",
        actor: "Elijah Wood",
      },
      {
        id: "sam",
        name: "Samwise Gamgee",
        actor: "Sean Astin",
      },
      {
        id: "aragorn",
        name: "Aragorn",
        actor: "Viggo Mortensen",
      },
      {
        id: "gollum",
        name: "Gollum",
        actor: "Andy Serkis",
      },
      {
        id: "theoden",
        name: "King Théoden",
        actor: "Bernard Hill",
      },
      {
        id: "saruman",
        name: "Saruman",
        actor: "Christopher Lee",
      },
      {
        id: "eowyn",
        name: "Éowyn",
        actor: "Miranda Otto",
      },
    ],

    facts: [
      "The theatrical version runs for 179 minutes.",
      "Andy Serkis performed Gollum through motion-capture techniques.",
      "The Battle of Helm's Deep became one of the trilogy's defining sequences.",
      "Peter Jackson directed the film.",
      "The film received two Academy Awards.",
    ],

    quotes: [
      {
        id: "lotr-two-towers-quote-1",
        character: "Sam",
        text: "There's some good in this world, Mr. Frodo.",
      },
      {
        id: "lotr-two-towers-quote-2",
        character: "Gollum",
        text: "We wants it, we needs it.",
      },
    ],

    links: [
      {
        title: "IMDb",
        url: "https://www.imdb.com/title/tt0167261/",
      },
      {
        title: "IMP Awards Poster Gallery",
        url: "https://www.impawards.com/2002/lord_of_the_rings_the_two_towers.html",
      },
    ],
  },

  {
    id: "lotr-return",
    franchiseId: "lotr",

    title: "The Return of the King",
    year: 2003,
    duration: 201,
    rating: 9.0,

    director: "Peter Jackson",

    poster:
      "http://www.impawards.com/2003/posters/lord_of_the_rings_the_return_of_the_king_ver1.jpg",

    description:
      "The final battle for Middle-earth begins while Frodo and Sam make their desperate journey toward Mount Doom.",

    trailer: "https://www.youtube.com/watch?v=5jWYWOFvO9o",

    characters: [
      {
        id: "frodo",
        name: "Frodo Baggins",
        actor: "Elijah Wood",
      },
      {
        id: "sam",
        name: "Samwise Gamgee",
        actor: "Sean Astin",
      },
      {
        id: "aragorn",
        name: "Aragorn",
        actor: "Viggo Mortensen",
      },
      {
        id: "gandalf",
        name: "Gandalf",
        actor: "Ian McKellen",
      },
      {
        id: "gollum",
        name: "Gollum",
        actor: "Andy Serkis",
      },
      {
        id: "denethor",
        name: "Denethor",
        actor: "John Noble",
      },
      {
        id: "eowyn",
        name: "Éowyn",
        actor: "Miranda Otto",
      },
    ],

    facts: [
      "The theatrical version runs for 201 minutes.",
      "The film won all 11 Academy Awards for which it was nominated.",
      "It completed Peter Jackson's Lord of the Rings trilogy.",
      "The film's final battle was filmed across multiple New Zealand locations.",
      "Andy Serkis provided both the performance and voice work for Gollum.",
    ],

    quotes: [
      {
        id: "lotr-return-quote-1",
        character: "Éowyn",
        text: "I am no man!",
      },
      {
        id: "lotr-return-quote-2",
        character: "Aragorn",
        text: "My friends, you bow to no one.",
      },
    ],

    links: [
      {
        title: "IMDb",
        url: "https://www.imdb.com/title/tt0167260/",
      },
      {
        title: "IMP Awards Poster Gallery",
        url: "https://www.impawards.com/2003/lord_of_the_rings_the_return_of_the_king.html",
      },
    ],
  },

  // =========================================================
  // MAD MAX
  // =========================================================

  {
    id: "mad-max",
    franchiseId: "mad-max",

    title: "Mad Max",
    year: 1979,
    duration: 93,
    rating: 6.8,

    director: "George Miller",

    poster: "http://www.impawards.com/1979/posters/mad_max_ver1.jpg",

    description:
      "In a collapsing Australian society, police officer Max Rockatansky faces a violent motorcycle gang and begins his transformation into the legendary Road Warrior.",

    trailer: "https://www.youtube.com/watch?v=awoGm8nTjE0",

    characters: [
      {
        id: "max",
        name: "Max Rockatansky",
        actor: "Mel Gibson",
      },
      {
        id: "jessie",
        name: "Jessie",
        actor: "Joanne Samuel",
      },
      {
        id: "toecutter",
        name: "Toecutter",
        actor: "Hugh Keays-Byrne",
      },
      {
        id: "goose",
        name: "Jim 'Goose' Rains",
        actor: "Steve Bisley",
      },
    ],

    facts: [
      "Mad Max was George Miller's feature-film directorial debut.",
      "The film was made in Australia.",
      "The story takes place in a society approaching total collapse.",
      "The film became the beginning of the Mad Max franchise.",
      "Many of the film's vehicles and stunts were practical.",
    ],

    quotes: [
      {
        id: "mad-max-quote-1",
        character: "Max",
        text: "The chain in those handcuffs is high-tensile steel.",
      },
    ],

    links: [
      {
        title: "IMDb",
        url: "https://www.imdb.com/title/tt0079501/",
      },
      {
        title: "IMP Awards Poster Gallery",
        url: "https://www.impawards.com/1979/mad_max_gallery.html",
      },
    ],
  },

  {
    id: "mad-max-2",
    franchiseId: "mad-max",

    title: "Mad Max 2",
    year: 1981,
    duration: 96,
    rating: 7.6,

    director: "George Miller",

    poster:
      "http://www.impawards.com/1981/posters/mad_max_two_the_road_warrior.jpg",

    description:
      "Max wanders through the wasteland and becomes involved in a desperate struggle between a small settlement and a violent gang fighting for control of its fuel supply.",

    trailer:
      "https://tv.apple.com/sa/clip/mad-max-2-the-road-warrior/umc.cmc.z1hn2wpecjpu89ay8een4z9e",

    characters: [
      {
        id: "max",
        name: "Max Rockatansky",
        actor: "Mel Gibson",
      },
      {
        id: "gyro",
        name: "The Gyro Captain",
        actor: "Bruce Spence",
      },
      {
        id: "pappagallo",
        name: "Pappagallo",
        actor: "Mike Preston",
      },
      {
        id: "wes",
        name: "Wez",
        actor: "Vernon Wells",
      },
    ],

    facts: [
      "The film was released as The Road Warrior in the United States.",
      "George Miller returned as director.",
      "Fuel is one of the most important resources in the film.",
      "The film was shot largely in the Australian outback.",
      "The theatrical runtime is approximately 96 minutes.",
    ],

    quotes: [
      {
        id: "mad-max-2-quote-1",
        character: "Max",
        text: "My name is Max. My world is fire and blood.",
      },
    ],

    links: [
      {
        title: "Warner Bros. Official Page",
        url: "https://www.warnerbros.co.jp/home_entertainment/fw874mjigb/",
      },
      {
        title: "IMP Awards Poster Gallery",
        url: "https://www.impawards.com/1981/mad_max_two_the_road_warrior_gallery.html",
      },
    ],
  },

  {
    id: "mad-max-fury-road",
    franchiseId: "mad-max",

    title: "Mad Max: Fury Road",
    year: 2015,
    duration: 120,
    rating: 8.1,

    director: "George Miller",

    poster:
      "http://www.impawards.com/intl/australia/2015/posters/mad_max_fury_road.jpg",

    description:
      "Max becomes caught up with Furiosa and a group of rebels fleeing across the Wasteland from the tyrant Immortan Joe.",

    trailer: "https://www.youtube.com/watch?v=hEJnMQG9ev8",

    characters: [
      {
        id: "max",
        name: "Max Rockatansky",
        actor: "Tom Hardy",
      },
      {
        id: "furiosa",
        name: "Imperator Furiosa",
        actor: "Charlize Theron",
      },
      {
        id: "nux",
        name: "Nux",
        actor: "Nicholas Hoult",
      },
      {
        id: "immortan-joe",
        name: "Immortan Joe",
        actor: "Hugh Keays-Byrne",
      },
      {
        id: "capable",
        name: "Capable",
        actor: "Riley Keough",
      },
      {
        id: "toast",
        name: "Toast the Knowing",
        actor: "Zoë Kravitz",
      },
    ],

    facts: [
      "George Miller returned to direct the fourth Mad Max film.",
      "The film was shot extensively in Namibia and Australia.",
      "A large amount of the action was created with practical stunts and vehicles.",
      "The film won six Academy Awards.",
      "The theatrical runtime is 120 minutes.",
    ],

    quotes: [
      {
        id: "fury-road-quote-1",
        character: "Nux",
        text: "What a lovely day!",
      },
      {
        id: "fury-road-quote-2",
        character: "Furiosa",
        text: "We are not things.",
      },
    ],

    links: [
      {
        title: "IMDb",
        url: "https://www.imdb.com/title/tt1392190/",
      },
      {
        title: "Cannes Film Festival",
        url: "https://www.festival-cannes.com/en/f/mad-max-fury-road/",
      },
      {
        title: "Official Warner Bros. Trailer",
        url: "https://www.youtube.com/watch?v=hEJnMQG9ev8",
      },
    ],
  },
];
