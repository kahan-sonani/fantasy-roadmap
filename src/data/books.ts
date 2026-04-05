export interface Book {
  id: string;
  title: string;
  author: string;
  subGenre: string;
  description: string;
  color: string; // gradient color for the card
}

export const books: Record<string, Book> = {
  hobbit: {
    id: "hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    subGenre: "Classic Fantasy",
    description:
      "A perfect book. Follow Bilbo Baggins on his unexpected journey through Middle-Earth with dwarves and a wizard.",
    color: "#4a7c59",
  },
  earthsea: {
    id: "earthsea",
    title: "A Wizard of Earthsea",
    author: "Ursula K. Le Guin",
    subGenre: "Epic Fantasy",
    description:
      "A transitional story from classic to modern fantasy. Covers massive swathes of time in just a few pages, with beautiful prose and troublesome dragons.",
    color: "#2d6a8f",
  },
  small_gods: {
    id: "small_gods",
    title: "Small Gods",
    author: "Terry Pratchett",
    subGenre: "Comedy Fantasy",
    description:
      "Terry Pratchett takes the piss out of religion — respectfully. Follow Brother Brutha, who is a bit simple but can hear the voice of God. Shenanigans ensue.",
    color: "#c4a35a",
  },
  narnia: {
    id: "narnia",
    title: "The Lion, the Witch and the Wardrobe",
    author: "C.S. Lewis",
    subGenre: "Classic / Cozy",
    description:
      "A gateway into the cozy territory. Verging into warmth and wonder through a magical wardrobe into the land of Narnia.",
    color: "#8b6914",
  },
  legends_lattes: {
    id: "legends_lattes",
    title: "Legends & Lattes",
    author: "Travis Baldree",
    subGenre: "Cozy Fantasy",
    description:
      "The flagship of cozy fantasy. Follow an orc opening a coffee shop, struggling with the day-to-day business of small city life. Sip tea and wrap yourself in a blanket.",
    color: "#a0522d",
  },
  cerulean_sea: {
    id: "cerulean_sea",
    title: "The House in the Cerulean Sea",
    author: "TJ Klune",
    subGenre: "Cozy Fantasy",
    description:
      "A LGBTQ+ protagonist explores a magical orphanage with a mysterious man in charge. Pure warmth and acceptance.",
    color: "#5f9ea0",
  },
  mistborn: {
    id: "mistborn",
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    subGenre: "Modern Epic Fantasy",
    description:
      "What if Sauron won? A Mistborn uses metal magics to overthrow the Lord Ruler. Hard magic system, orphan protagonist, and a very stabby mentor named Kelsier.",
    color: "#708090",
  },
  shadow_lost: {
    id: "shadow_lost",
    title: "The Shadow of What Was Lost",
    author: "James Islington",
    subGenre: "Hard Magic",
    description:
      "A slow burn hard magic system that creeps up throughout the pages. Eventually you'll go 'damn, this is hard.'",
    color: "#4b0082",
  },
  black_prism: {
    id: "black_prism",
    title: "The Black Prism",
    author: "Brent Weeks",
    subGenre: "Hard Magic",
    description:
      "Epic fantasy with a hard magic system based on color drafting. Different colors provide different projections. Use too much and you'll lose yourself to the crazies.",
    color: "#9400d3",
  },
  dragonbone: {
    id: "dragonbone",
    title: "The Dragonbone Chair",
    author: "Tad Williams",
    subGenre: "Modern Epic Fantasy",
    description:
      "An absolute sleeper slow burn staple. Epic scale fantasy that is darker in tone without being just boiling death. Follow a lowly kitchen boy as the realm descends into chaos.",
    color: "#556b2f",
  },
  eye_of_world: {
    id: "eye_of_world",
    title: "The Eye of the World",
    author: "Robert Jordan",
    subGenre: "Epic Fantasy",
    description:
      "The Wheel of Time begins. Higher, nicer writing of classic fantasy with more relatable human characters of modern. Will leave a hollowness you can never fill.",
    color: "#b8860b",
  },
  game_of_thrones: {
    id: "game_of_thrones",
    title: "A Game of Thrones",
    author: "George R.R. Martin",
    subGenre: "Dark Epic Fantasy",
    description:
      "The classic. You know the story of Westeros. Dark, political, and brutal. Maybe humanity shouldn't be saved.",
    color: "#8b0000",
  },
  blade_itself: {
    id: "blade_itself",
    title: "The Blade Itself",
    author: "Joe Abercrombie",
    subGenre: "Grimdark",
    description:
      "Grimdark fantasy with less magic. Political intrigue with a slight fantasy backdrop. What if we twisted the tropes? One protagonist is a torturer, and you'll love him.",
    color: "#2f2f2f",
  },
  black_company: {
    id: "black_company",
    title: "The Black Company",
    author: "Glen Cook",
    subGenre: "Grimdark",
    description:
      "The darkest fantasy book. Following a mercenary band hired by evil people. A realistic walkthrough of what mercenaries would get up to. That's too far for me, dog.",
    color: "#1a1a2e",
  },
  berserk: {
    id: "berserk",
    title: "Berserk",
    author: "Kentaro Miura",
    subGenre: "Grimdark (Manga)",
    description:
      "The story of Guts — deeply traumatized, spends a long time trying to realize that joy can still be felt maybe kind of for a day. Go to therapy.",
    color: "#0d0d0d",
  },
  kushiels_dart: {
    id: "kushiels_dart",
    title: "Kushiel's Dart",
    author: "Jacqueline Carey",
    subGenre: "Romantasy",
    description:
      "The grand papa mama of romantasy. Treats sex like a magic system. A well worth reading fantasy epic on its own.",
    color: "#c71585",
  },
  acotar: {
    id: "acotar",
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    subGenre: "Romantasy",
    description:
      "If you like Kushiel's Dart, it's the law — you must read ACOTAR. A cornerstone of the romantasy genre.",
    color: "#db7093",
  },
  elric: {
    id: "elric",
    title: "Elric of Melniboné",
    author: "Michael Moorcock",
    subGenre: "Dark Epic Fantasy",
    description:
      "A beautiful mix of high epic fantasy with a more human perspective. Curses, dark destiny, and a sword that soul-steals. Wonderful.",
    color: "#6a0dad",
  },
  malazan: {
    id: "malazan",
    title: "Gardens of the Moon",
    author: "Steven Erikson",
    subGenre: "High Epic Fantasy",
    description:
      "One of the biggest steps a fantasy fan can take. Don't worry, you will be confused. Eventually you'll love it. The story of everything.",
    color: "#3d0066",
  },
  empire_vampire: {
    id: "empire_vampire",
    title: "Empire of the Vampire",
    author: "Jay Kristoff",
    subGenre: "Dark Epic (Stylized)",
    description:
      "A defeated silver saint recounts his life to a vampire captor. More stylized, more punk tone. Not everyone's cup of tea — intentionally.",
    color: "#660033",
  },
  dandelion_dynasty: {
    id: "dandelion_dynasty",
    title: "The Dandelion Dynasty",
    author: "Ken Liu",
    subGenre: "Silk Punk",
    description:
      "You thought following a kingdom was epic? This is the story of a continent. Rise and fall of kingdoms, interesting magics, culture. Truly special and different.",
    color: "#cc5500",
  },
  witcher: {
    id: "witcher",
    title: "The Witcher",
    author: "Andrzej Sapkowski",
    subGenre: "Dark Epic Fantasy",
    description:
      "An easy recommendation if you enjoy Elric. Keep it in mind as a companion dark epic read.",
    color: "#5c5c5c",
  },
  sabriel: {
    id: "sabriel",
    title: "Sabriel",
    author: "Garth Nix",
    subGenre: "YA Fantasy",
    description:
      "One of the best YA epics ever. Two lands divided by a wall — one tech, one magic. Sabriel's magic deals in death. Themes of mortality, duty, and losing someone.",
    color: "#1c3d5a",
  },
  song_achilles: {
    id: "song_achilles",
    title: "The Song of Achilles",
    author: "Madeline Miller",
    subGenre: "Mythic Reimagining",
    description:
      "A reimagining of the story of Achilles. Fantastic. An absolute pit stop for any fantasy reader.",
    color: "#daa520",
  },
  last_unicorn: {
    id: "last_unicorn",
    title: "The Last Unicorn",
    author: "Peter S. Beagle",
    subGenre: "Fairy Tale Fantasy",
    description:
      "If the fairy tale angles tickled you — the weird, surreal elements and animal companions — then this is your gateway to fairy tale fantasy.",
    color: "#e0b0ff",
  },
  six_of_crows: {
    id: "six_of_crows",
    title: "Six of Crows",
    author: "Leigh Bardugo",
    subGenre: "YA Fantasy",
    description:
      "Really interesting world building based in Russian lore and mythos. A banging series that is super popular among fantasy readers.",
    color: "#2c3e50",
  },
  shadow_bone: {
    id: "shadow_bone",
    title: "Shadow and Bone",
    author: "Leigh Bardugo",
    subGenre: "YA Fantasy",
    description:
      "A banging series that has been adapted. Super popular among readers with different tastes. Part of the Grishaverse.",
    color: "#34495e",
  },
  eragon: {
    id: "eragon",
    title: "Eragon",
    author: "Christopher Paolini",
    subGenre: "YA Fantasy",
    description:
      "If you're over 25, let's be honest, you've read that. More high fantasy YA with dragons, destiny, and coming of age.",
    color: "#2980b9",
  },
  alice_wonderland: {
    id: "alice_wonderland",
    title: "Alice in Wonderland",
    author: "Lewis Carroll",
    subGenre: "Strange Fantasy",
    description:
      "A classic aimed at younger audiences but without question some of the best literature of its time. Weird and wonderful.",
    color: "#8e44ad",
  },
  little_prince: {
    id: "little_prince",
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    subGenre: "Strange Fantasy",
    description:
      "Still some of the best literature of its time. A beautiful, philosophical journey through strange worlds.",
    color: "#f39c12",
  },
  piranesi: {
    id: "piranesi",
    title: "Piranesi",
    author: "Susanna Clarke",
    subGenre: "Strange Fantasy",
    description:
      "A surreal fantasy story. Go in knowing nothing. The narrator is unreliable. The setting is unreliable. Everybody's a suspect. It's so good.",
    color: "#16a085",
  },
  golden_compass: {
    id: "golden_compass",
    title: "The Golden Compass",
    author: "Philip Pullman",
    subGenre: "Alt-World Fantasy",
    description:
      "Full of commentary in an alternative close world setting. Follow Lyra and her daemon as she investigates mysteries, dust, and other worlds.",
    color: "#d4af37",
  },
  magicians: {
    id: "magicians",
    title: "The Magicians",
    author: "Lev Grossman",
    subGenre: "Urban/Academic Fantasy",
    description:
      "An academic setting with a boy learning magic in a school in the real world. 'I'm a special boy' done well vibes.",
    color: "#7f8c8d",
  },
  dresden_files: {
    id: "dresden_files",
    title: "The Dresden Files",
    author: "Jim Butcher",
    subGenre: "Urban Fantasy",
    description:
      "Even more real world fantasy of the epic variety. Fair warning, it's hornier. If you enjoy this, congratulations — you just like urban fantasy.",
    color: "#e74c3c",
  },
  anita_blake: {
    id: "anita_blake",
    title: "Anita Blake",
    author: "Laurell K. Hamilton",
    subGenre: "Urban Fantasy",
    description:
      "Get past book six, love it, then be disappointed. It's important to learn that fantasy authors will eventually disappoint you.",
    color: "#c0392b",
  },
  perdido_street: {
    id: "perdido_street",
    title: "Perdido Street Station",
    author: "China Miéville",
    subGenre: "New Weird",
    description:
      "A wonderful filter. Energy crises, crime organizations, prejudice — set in a world where people have relationships with bug people. Bizarre. If you like it, get your freak on.",
    color: "#1abc9c",
  },
  will_of_many: {
    id: "will_of_many",
    title: "The Will of the Many",
    author: "James Islington",
    subGenre: "Modern Fantasy",
    description:
      "Based off classical culture with a much more epic scale. Non-medieval fantasy with the feeling that you can trust nobody.",
    color: "#e67e22",
  },
  orconomics: {
    id: "orconomics",
    title: "Orconomics",
    author: "J. Zachary Pike",
    subGenre: "Comedy / Modern Fantasy",
    description:
      "Your best friend is a drunken frat bro that you didn't like at first, but then realize he's really smart and charismatic about economics.",
    color: "#27ae60",
  },
  ninth_house: {
    id: "ninth_house",
    title: "Ninth House",
    author: "Leigh Bardugo",
    subGenre: "Dark Academia",
    description:
      "A dark academia mystery. A young investigative woman looks into dark underground societies within an academic setting. Surprisingly dark.",
    color: "#2c3e50",
  },
  deadly_education: {
    id: "deadly_education",
    title: "A Deadly Education",
    author: "Naomi Novik",
    subGenre: "Dark Academia",
    description:
      "A really popular dark academia that's also a gateway to see if you like romance. Tests your dark academic tastes even more.",
    color: "#8e44ad",
  },
  magic_bites: {
    id: "magic_bites",
    title: "Magic Bites",
    author: "Ilona Andrews",
    subGenre: "Urban Romance Fantasy",
    description:
      "If this gets your wand a-throbbin', congratulations — you're an urban romance fan.",
    color: "#e91e63",
  },
  blood_bright_haven: {
    id: "blood_bright_haven",
    title: "Blood Over Bright Haven",
    author: "M.L. Wang",
    subGenre: "Dark Academia",
    description:
      "An alternative dark academia recommendation. Those who enjoy the space have been raving about this book.",
    color: "#6c3483",
  },
  greenbone: {
    id: "greenbone",
    title: "Jade City (Greenbone Saga)",
    author: "Fonda Lee",
    subGenre: "Urban Epic Fantasy",
    description:
      "The best urban fantasy epic ever. Reservoir Dogs meets Godfather meets Kill Bill. Corruption arcs, syndicate warfare, generational change. A masterpiece. ★",
    color: "#00897b",
  },
  divine_rivals: {
    id: "divine_rivals",
    title: "Divine Rivals",
    author: "Rebecca Ross",
    subGenre: "Urban Romance",
    description:
      "Two people communicating through magical typewriters in a WWI-ish setting. Romance with gods and mythos.",
    color: "#f06292",
  },
  middlegame: {
    id: "middlegame",
    title: "Middlegame",
    author: "Seanan McGuire",
    subGenre: "Alt-Fantasy",
    description:
      "If Divine Rivals' alternative setting appeals to you, Middlegame confirms you're an alt-fantasy fan.",
    color: "#7b1fa2",
  },
  fifth_season: {
    id: "fifth_season",
    title: "The Fifth Season",
    author: "N.K. Jemisin",
    subGenre: "Epic Commentary",
    description:
      "Widely considered one of the best modern fantasy epics. Interesting play with narrative and perspective, commenting on familial and societal topics.",
    color: "#ff6f00",
  },
  dark_tower: {
    id: "dark_tower",
    title: "The Dark Tower",
    author: "Stephen King",
    subGenre: "Dark Urban Epic",
    description:
      "One of the best opening lines ever. Follow the gunslinger through worlds hunting the man in black. Dark, epic, urban fantasy.",
    color: "#263238",
  },
  pet_sematary: {
    id: "pet_sematary",
    title: "Pet Sematary",
    author: "Stephen King",
    subGenre: "Fantasy Horror",
    description:
      "The author's a horror writer after all. If you want something horrific, here you go.",
    color: "#1b5e20",
  },
  something_wicked: {
    id: "something_wicked",
    title: "Something Wicked This Way Comes",
    author: "Ray Bradbury",
    subGenre: "Fantasy Horror",
    description:
      "Not nearly as scary as Pet Sematary, but if you like spooky vibes, there's really not much better than this. Classic horror fantasy.",
    color: "#4e342e",
  },
  gideon_ninth: {
    id: "gideon_ninth",
    title: "Gideon the Ninth",
    author: "Tamsyn Muir",
    subGenre: "Alt-Fantasy / Dark",
    description:
      "A good recommendation for alt-fantasy fans and Empire of the Vampire fans. If you don't like this, you might not be a fantasy fan. Sorry.",
    color: "#880e4f",
  },
};

export type SubGenre = {
  id: string;
  name: string;
  color: string;
  description: string;
};

export const subGenres: Record<string, SubGenre> = {
  cozy: {
    id: "cozy",
    name: "Cozy Fantasy",
    color: "#a0522d",
    description:
      "Warm, low-conflict stories about finding peace. Tea, blankets, and gentle adventures.",
  },
  hard_magic: {
    id: "hard_magic",
    name: "Hard Magic Fan",
    color: "#9400d3",
    description:
      "You love detailed, systematic magic systems. The harder the rules, the more excited you get.",
  },
  grimdark: {
    id: "grimdark",
    name: "Grimdark",
    color: "#1a1a2e",
    description:
      "The darkest depths of fantasy. Morally grey characters in brutal worlds. Go to therapy.",
  },
  romantasy: {
    id: "romantasy",
    name: "Romantasy",
    color: "#c71585",
    description:
      "Fantasy with romance at its core. Sex, love, and magic intertwined.",
  },
  dark_epic: {
    id: "dark_epic",
    name: "Dark Epic Fantasy",
    color: "#3d0066",
    description:
      "Epic scope with dark themes. The story of everything, told through blood and fire.",
  },
  ya: {
    id: "ya",
    name: "YA Fantasy",
    color: "#2980b9",
    description:
      "You have the curse of endless choices. More books published here than any other genre.",
  },
  fairy_tale: {
    id: "fairy_tale",
    name: "Fairy Tale Fantasy",
    color: "#e0b0ff",
    description:
      "Surreal, whimsical stories with animal companions and unexplained magic.",
  },
  strange: {
    id: "strange",
    name: "Strange Fantasy",
    color: "#16a085",
    description:
      "Surreal, unreliable, and bizarre. Everyone's a suspect. Read Piranesi or I'll show up at your house.",
  },
  urban: {
    id: "urban",
    name: "Urban Fantasy",
    color: "#e74c3c",
    description:
      "Magic in the real world. Schools, cities, and modern life with a fantastical twist.",
  },
  new_weird: {
    id: "new_weird",
    name: "New Weird",
    color: "#1abc9c",
    description:
      "Bug people, energy crises, and political commentary. You're my favorite type of freak.",
  },
  modern: {
    id: "modern",
    name: "Modern Fantasy",
    color: "#e67e22",
    description:
      "Non-medieval fantasy with modern stylization. Trust nobody.",
  },
  dark_academia: {
    id: "dark_academia",
    name: "Dark Academia",
    color: "#2c3e50",
    description:
      "Underground societies, magical schools, and dark mysteries in academic settings.",
  },
  urban_epic: {
    id: "urban_epic",
    name: "Urban Epic Fantasy",
    color: "#00897b",
    description:
      "Epic scope in urban settings. Syndicate warfare, generational change, and corruption arcs.",
  },
  urban_romance: {
    id: "urban_romance",
    name: "Urban Romance Fantasy",
    color: "#f06292",
    description:
      "Romance with urban fantasy vibes. Magical typewriters and throbbing wands.",
  },
  alt_fantasy: {
    id: "alt_fantasy",
    name: "Alt-Fantasy",
    color: "#7b1fa2",
    description:
      "Alternative settings and perspectives. Fantasy that defies traditional categories.",
  },
  fantasy_horror: {
    id: "fantasy_horror",
    name: "Fantasy Horror",
    color: "#4e342e",
    description:
      "Spooky vibes and true terror. Where fantasy meets the horrific.",
  },
  sci_fantasy: {
    id: "sci_fantasy",
    name: "Sci-Fantasy",
    color: "#00acc1",
    description:
      "Where science fiction meets fantasy. A video for another day.",
  },
};
