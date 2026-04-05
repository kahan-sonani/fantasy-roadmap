import type { Node, Edge } from "@xyflow/react";

// Swimlane zones - colored background regions grouping books by sub-genre
// Book nodes = 170w x ~55h, zones have 30px padding + 25px label height
const Z = "zoneNode";
const B = "bookNode";
const G = "genreNode";

// Zone colors by genre family
const C = {
  classic: "#a78bfa",  // violet
  epic: "#6366f1",     // indigo
  comedy: "#f59e0b",   // amber
  cozy: "#f97316",     // orange
  modern: "#3b82f6",   // blue
  hard: "#8b5cf6",     // purple
  dark: "#ef4444",     // red
  grimdark: "#991b1b", // dark red
  romantasy: "#ec4899",// pink
  ya: "#06b6d4",       // cyan
  fairy: "#d946ef",    // fuchsia
  strange: "#14b8a6",  // teal
  urban: "#22c55e",    // green
  weird: "#10b981",    // emerald
  academia: "#6366f1", // indigo
  horror: "#dc2626",   // red
  alt: "#a855f7",      // purple
  romance: "#f472b6",  // pink
  silk: "#f59e0b",     // amber
};

export const initialNodes: Node[] = [
  // ====== ZONE BACKGROUNDS ======
  { id: "z_start", type: Z, position: { x: -20, y: -35 }, data: { label: "Starting Point", color: C.classic, w: 210, h: 115 }, style: { zIndex: -1 } },

  // Left branch zones
  { id: "z_epic", type: Z, position: { x: -660, y: 115 }, data: { label: "Epic Fantasy", color: C.epic, w: 550, h: 115 }, style: { zIndex: -1 } },
  { id: "z_modern", type: Z, position: { x: -660, y: 235 }, data: { label: "Modern Epic", color: C.modern, w: 550, h: 235 }, style: { zIndex: -1 } },
  { id: "z_comedy", type: Z, position: { x: -1000, y: 235 }, data: { label: "Comedy Fantasy", color: C.comedy, w: 210, h: 115 }, style: { zIndex: -1 } },
  { id: "z_cozy", type: Z, position: { x: -1340, y: 355 }, data: { label: "Cozy Fantasy", color: C.cozy, w: 210, h: 475 }, style: { zIndex: -1 } },
  { id: "z_ya", type: Z, position: { x: -1000, y: 355 }, data: { label: "YA & Coming of Age", color: C.ya, w: 210, h: 595 }, style: { zIndex: -1 } },
  { id: "z_strange", type: Z, position: { x: -1680, y: 595 }, data: { label: "Strange Fantasy", color: C.strange, w: 210, h: 475 }, style: { zIndex: -1 } },
  { id: "z_fairy", type: Z, position: { x: -1340, y: 955 }, data: { label: "Fairy Tale", color: C.fairy, w: 210, h: 355 }, style: { zIndex: -1 } },
  { id: "z_dark", type: Z, position: { x: -660, y: 475 }, data: { label: "Dark Epic", color: C.dark, w: 210, h: 835 }, style: { zIndex: -1 } },
  { id: "z_hard", type: Z, position: { x: -320, y: 475 }, data: { label: "Hard Magic", color: C.hard, w: 210, h: 355 }, style: { zIndex: -1 } },
  { id: "z_romantasy", type: Z, position: { x: -320, y: 955 }, data: { label: "Romantasy", color: C.romantasy, w: 210, h: 355 }, style: { zIndex: -1 } },
  { id: "z_grimdark", type: Z, position: { x: -1000, y: 955 }, data: { label: "Grimdark", color: C.grimdark, w: 210, h: 475 }, style: { zIndex: -1 } },

  // Right branch zones
  { id: "z_altworld", type: Z, position: { x: 280, y: 115 }, data: { label: "Alt-World / Commentary", color: C.urban, w: 210, h: 115 }, style: { zIndex: -1 } },
  { id: "z_weird", type: Z, position: { x: 280, y: 235 }, data: { label: "New Weird", color: C.weird, w: 210, h: 355 }, style: { zIndex: -1 } },
  { id: "z_modern_alt", type: Z, position: { x: 280, y: 715 }, data: { label: "Modern Comedy", color: C.modern, w: 210, h: 235 }, style: { zIndex: -1 } },
  { id: "z_urbanepic", type: Z, position: { x: 620, y: 235 }, data: { label: "Urban Epic", color: C.urban, w: 210, h: 595 }, style: { zIndex: -1 } },
  { id: "z_alt_urban", type: Z, position: { x: 620, y: 955 }, data: { label: "Alt / Urban Romance", color: C.alt, w: 210, h: 355 }, style: { zIndex: -1 } },
  { id: "z_urban", type: Z, position: { x: 960, y: 115 }, data: { label: "Urban Fantasy", color: C.urban, w: 210, h: 475 }, style: { zIndex: -1 } },
  { id: "z_horror", type: Z, position: { x: 960, y: 715 }, data: { label: "Fantasy Horror", color: C.horror, w: 210, h: 475 }, style: { zIndex: -1 } },
  { id: "z_academia", type: Z, position: { x: 1300, y: 115 }, data: { label: "Dark Academia", color: C.academia, w: 210, h: 595 }, style: { zIndex: -1 } },


  // ====== BOOK NODES ======
  // Start
  { id: "hobbit", type: B, position: { x: 0, y: 0 }, data: { bookId: "hobbit" } },

  // Epic Fantasy
  { id: "earthsea", type: B, position: { x: -640, y: 150 }, data: { bookId: "earthsea" } },
  { id: "dragonbone", type: B, position: { x: -300, y: 150 }, data: { bookId: "dragonbone" } },

  // Comedy
  { id: "small_gods", type: B, position: { x: -980, y: 270 }, data: { bookId: "small_gods" } },

  // Modern Epic
  { id: "mistborn", type: B, position: { x: -640, y: 270 }, data: { bookId: "mistborn" } },
  { id: "eye_of_world", type: B, position: { x: -300, y: 270 }, data: { bookId: "eye_of_world" } },
  { id: "will_of_many", type: B, position: { x: -300, y: 390 }, data: { bookId: "will_of_many" } },

  // Cozy
  { id: "narnia", type: B, position: { x: -1320, y: 390 }, data: { bookId: "narnia" } },
  { id: "legends_lattes", type: B, position: { x: -1320, y: 510 }, data: { bookId: "legends_lattes" } },
  { id: "cerulean_sea", type: B, position: { x: -1320, y: 630 }, data: { bookId: "cerulean_sea" } },
  { id: "genre_cozy", type: G, position: { x: -1320, y: 750 }, data: { genreId: "cozy" } },

  // YA
  { id: "sabriel", type: B, position: { x: -980, y: 390 }, data: { bookId: "sabriel" } },
  { id: "six_of_crows", type: B, position: { x: -980, y: 510 }, data: { bookId: "six_of_crows" } },
  { id: "shadow_bone", type: B, position: { x: -980, y: 630 }, data: { bookId: "shadow_bone" } },
  { id: "eragon", type: B, position: { x: -980, y: 750 }, data: { bookId: "eragon" } },
  { id: "genre_ya", type: G, position: { x: -980, y: 870 }, data: { genreId: "ya" } },

  // Fairy Tale
  { id: "song_achilles", type: B, position: { x: -1320, y: 990 }, data: { bookId: "song_achilles" } },
  { id: "last_unicorn", type: B, position: { x: -1320, y: 1110 }, data: { bookId: "last_unicorn" } },
  { id: "genre_fairy_tale", type: G, position: { x: -1320, y: 1230 }, data: { genreId: "fairy_tale" } },

  // Strange
  { id: "alice_wonderland", type: B, position: { x: -1660, y: 630 }, data: { bookId: "alice_wonderland" } },
  { id: "little_prince", type: B, position: { x: -1660, y: 750 }, data: { bookId: "little_prince" } },
  { id: "piranesi", type: B, position: { x: -1660, y: 870 }, data: { bookId: "piranesi" } },
  { id: "genre_strange", type: G, position: { x: -1660, y: 990 }, data: { genreId: "strange" } },

  // Dark Epic
  { id: "game_of_thrones", type: B, position: { x: -640, y: 510 }, data: { bookId: "game_of_thrones" } },
  { id: "elric", type: B, position: { x: -640, y: 630 }, data: { bookId: "elric" } },
  { id: "malazan", type: B, position: { x: -640, y: 750 }, data: { bookId: "malazan" } },
  { id: "genre_dark_epic", type: G, position: { x: -640, y: 870 }, data: { genreId: "dark_epic" } },
  { id: "empire_vampire", type: B, position: { x: -640, y: 990 }, data: { bookId: "empire_vampire" } },
  { id: "dandelion_dynasty", type: B, position: { x: -640, y: 1110 }, data: { bookId: "dandelion_dynasty" } },
  { id: "witcher", type: B, position: { x: -640, y: 1230 }, data: { bookId: "witcher" } },

  // Hard Magic
  { id: "shadow_lost", type: B, position: { x: -300, y: 510 }, data: { bookId: "shadow_lost" } },
  { id: "black_prism", type: B, position: { x: -300, y: 630 }, data: { bookId: "black_prism" } },
  { id: "genre_hard_magic", type: G, position: { x: -300, y: 750 }, data: { genreId: "hard_magic" } },

  // Romantasy
  { id: "kushiels_dart", type: B, position: { x: -300, y: 990 }, data: { bookId: "kushiels_dart" } },
  { id: "acotar", type: B, position: { x: -300, y: 1110 }, data: { bookId: "acotar" } },
  { id: "genre_romantasy", type: G, position: { x: -300, y: 1230 }, data: { genreId: "romantasy" } },

  // Grimdark
  { id: "blade_itself", type: B, position: { x: -980, y: 990 }, data: { bookId: "blade_itself" } },
  { id: "black_company", type: B, position: { x: -980, y: 1110 }, data: { bookId: "black_company" } },
  { id: "berserk", type: B, position: { x: -980, y: 1230 }, data: { bookId: "berserk" } },
  { id: "genre_grimdark", type: G, position: { x: -980, y: 1350 }, data: { genreId: "grimdark" } },


  // === RIGHT BRANCH ===

  // Alt-World
  { id: "golden_compass", type: B, position: { x: 300, y: 150 }, data: { bookId: "golden_compass" } },

  // New Weird
  { id: "perdido_street", type: B, position: { x: 300, y: 270 }, data: { bookId: "perdido_street" } },
  { id: "genre_new_weird", type: G, position: { x: 300, y: 390 }, data: { genreId: "new_weird" } },
  { id: "genre_sci_fantasy", type: G, position: { x: 300, y: 510 }, data: { genreId: "sci_fantasy" } },

  // Modern Alt
  { id: "orconomics", type: B, position: { x: 300, y: 750 }, data: { bookId: "orconomics" } },
  { id: "genre_modern", type: G, position: { x: 300, y: 870 }, data: { genreId: "modern" } },

  // Urban Epic
  { id: "greenbone", type: B, position: { x: 640, y: 270 }, data: { bookId: "greenbone" } },
  { id: "genre_urban_epic", type: G, position: { x: 640, y: 390 }, data: { genreId: "urban_epic" } },
  { id: "fifth_season", type: B, position: { x: 640, y: 510 }, data: { bookId: "fifth_season" } },
  { id: "dark_tower", type: B, position: { x: 640, y: 630 }, data: { bookId: "dark_tower" } },
  { id: "divine_rivals", type: B, position: { x: 640, y: 750 }, data: { bookId: "divine_rivals" } },

  // Alt Fantasy / Urban Romance
  { id: "genre_urban_romance", type: G, position: { x: 640, y: 990 }, data: { genreId: "urban_romance" } },
  { id: "middlegame", type: B, position: { x: 640, y: 1110 }, data: { bookId: "middlegame" } },
  { id: "genre_alt_fantasy", type: G, position: { x: 640, y: 1230 }, data: { genreId: "alt_fantasy" } },

  // Urban Fantasy
  { id: "magicians", type: B, position: { x: 980, y: 150 }, data: { bookId: "magicians" } },
  { id: "dresden_files", type: B, position: { x: 980, y: 270 }, data: { bookId: "dresden_files" } },
  { id: "anita_blake", type: B, position: { x: 980, y: 390 }, data: { bookId: "anita_blake" } },
  { id: "genre_urban", type: G, position: { x: 980, y: 510 }, data: { genreId: "urban" } },

  // Horror
  { id: "pet_sematary", type: B, position: { x: 980, y: 750 }, data: { bookId: "pet_sematary" } },
  { id: "something_wicked", type: B, position: { x: 980, y: 870 }, data: { bookId: "something_wicked" } },
  { id: "gideon_ninth", type: B, position: { x: 980, y: 990 }, data: { bookId: "gideon_ninth" } },
  { id: "genre_horror", type: G, position: { x: 980, y: 1110 }, data: { genreId: "fantasy_horror" } },

  // Dark Academia
  { id: "ninth_house", type: B, position: { x: 1320, y: 150 }, data: { bookId: "ninth_house" } },
  { id: "deadly_education", type: B, position: { x: 1320, y: 270 }, data: { bookId: "deadly_education" } },
  { id: "blood_bright_haven", type: B, position: { x: 1320, y: 390 }, data: { bookId: "blood_bright_haven" } },
  { id: "magic_bites", type: B, position: { x: 1320, y: 510 }, data: { bookId: "magic_bites" } },
  { id: "genre_dark_academia", type: G, position: { x: 1320, y: 630 }, data: { genreId: "dark_academia" } },
];

export const initialEdges: Edge[] = [
  // Root
  { id: "e1", source: "hobbit", target: "earthsea", label: "Loved the magic & lore", type: "decisionEdge" },
  { id: "e2", source: "hobbit", target: "golden_compass", label: "Not hooked on dragons", type: "decisionEdge" },
  // Epic
  { id: "e3", source: "earthsea", target: "small_gods", label: "Lighter escapism", type: "decisionEdge" },
  { id: "e4", source: "earthsea", target: "dragonbone", sourceHandle: "source-right", targetHandle: "target-left", label: "Darker & grounded", type: "decisionEdge" },
  // Comedy → Cozy
  { id: "e5", source: "small_gods", target: "narnia", label: "Classic & light", type: "decisionEdge" },
  { id: "e6", source: "small_gods", target: "mistborn", sourceHandle: "source-right", targetHandle: "target-left", label: "Not the comedy", type: "decisionEdge" },
  { id: "e7", source: "narnia", target: "legends_lattes", label: "Cozier!", type: "decisionEdge" },
  { id: "e8", source: "narnia", target: "mistborn", label: "Less light", type: "decisionEdge" },
  { id: "e9", source: "narnia", target: "sabriel", label: "Liked YA maturity", type: "decisionEdge" },
  { id: "e10", source: "legends_lattes", target: "cerulean_sea", label: "Even cozier!", type: "decisionEdge" },
  { id: "e11", source: "cerulean_sea", target: "genre_cozy", type: "decisionEdge" },
  // YA
  { id: "e12", source: "sabriel", target: "song_achilles", label: "Pit stop", type: "decisionEdge" },
  { id: "e13", source: "sabriel", target: "last_unicorn", label: "Fairy tale vibes", type: "decisionEdge" },
  { id: "e14", source: "last_unicorn", target: "genre_fairy_tale", type: "decisionEdge" },
  { id: "e15", source: "sabriel", target: "six_of_crows", label: "More modern YA", type: "decisionEdge" },
  { id: "e16", source: "six_of_crows", target: "shadow_bone", type: "decisionEdge" },
  { id: "e17", source: "six_of_crows", target: "eragon", label: "High fantasy", type: "decisionEdge" },
  { id: "e18", source: "eragon", target: "genre_ya", type: "decisionEdge" },
  { id: "e19", source: "sabriel", target: "alice_wonderland", label: "Weirder elements", type: "decisionEdge" },
  { id: "e20", source: "alice_wonderland", target: "little_prince", type: "decisionEdge" },
  { id: "e21", source: "little_prince", target: "piranesi", type: "decisionEdge" },
  { id: "e22", source: "piranesi", target: "genre_strange", type: "decisionEdge" },
  // Mistborn nexus
  { id: "e23", source: "mistborn", target: "shadow_lost", label: "Love hard magic!", type: "decisionEdge" },
  { id: "e24", source: "shadow_lost", target: "black_prism", label: "Harder!", type: "decisionEdge" },
  { id: "e25", source: "black_prism", target: "genre_hard_magic", type: "decisionEdge" },
  { id: "e26", source: "mistborn", target: "eye_of_world", sourceHandle: "source-right", targetHandle: "target-left", label: "More epic", type: "decisionEdge" },
  { id: "e27", source: "mistborn", target: "elric", label: "Not challenging enough", type: "decisionEdge" },
  // Dragonbone
  { id: "e28", source: "dragonbone", target: "eye_of_world", label: "Classic-modern", type: "decisionEdge" },
  { id: "e29", source: "dragonbone", target: "game_of_thrones", label: "Darker still", type: "decisionEdge" },
  { id: "e30", source: "dragonbone", target: "mistborn", label: "Less epic", type: "decisionEdge" },
  { id: "e31", source: "eye_of_world", target: "will_of_many", label: "Modern epic", type: "decisionEdge" },
  // GoT branches
  { id: "e32", source: "game_of_thrones", target: "blade_itself", label: "Less magic, dark", type: "decisionEdge" },
  { id: "e33", source: "game_of_thrones", target: "kushiels_dart", label: "Sexier", type: "decisionEdge" },
  { id: "e34", source: "game_of_thrones", target: "elric", label: "Just right dark", type: "decisionEdge" },
  { id: "e35", source: "blade_itself", target: "black_company", label: "DARKER", type: "decisionEdge" },
  { id: "e36", source: "black_company", target: "berserk", label: "Go to therapy", type: "decisionEdge" },
  { id: "e37", source: "berserk", target: "genre_grimdark", type: "decisionEdge" },
  { id: "e38", source: "kushiels_dart", target: "acotar", label: "It's the law", type: "decisionEdge" },
  { id: "e39", source: "acotar", target: "genre_romantasy", type: "decisionEdge" },
  // Dark epic
  { id: "e40", source: "elric", target: "malazan", label: "Higher fantasy", type: "decisionEdge" },
  { id: "e41", source: "elric", target: "witcher", label: "Easy rec", type: "decisionEdge" },
  { id: "e42", source: "malazan", target: "genre_dark_epic", type: "decisionEdge" },
  { id: "e43", source: "genre_dark_epic", target: "empire_vampire", label: "More stylized", type: "decisionEdge" },
  { id: "e44", source: "genre_dark_epic", target: "dandelion_dynasty", label: "Silk punk", type: "decisionEdge" },
  // North branch
  { id: "e45", source: "golden_compass", target: "magicians", sourceHandle: "source-right", targetHandle: "target-left", label: "More real world", type: "decisionEdge" },
  { id: "e46", source: "golden_compass", target: "perdido_street", label: "Commentary, adult", type: "decisionEdge" },
  { id: "e47", source: "golden_compass", target: "ninth_house", sourceHandle: "source-right", targetHandle: "target-left", label: "Liked academia", type: "decisionEdge" },
  { id: "e48", source: "magicians", target: "dresden_files", label: "More real world", type: "decisionEdge" },
  { id: "e49", source: "dresden_files", target: "anita_blake", type: "decisionEdge" },
  { id: "e50", source: "anita_blake", target: "genre_urban", type: "decisionEdge" },
  { id: "e51", source: "perdido_street", target: "genre_new_weird", label: "Liked it!", type: "decisionEdge" },
  { id: "e52", source: "perdido_street", target: "genre_sci_fantasy", label: "Sci-fantasy", type: "decisionEdge" },
  { id: "e53", source: "perdido_street", target: "greenbone", sourceHandle: "source-right", targetHandle: "target-left", label: "Want different", type: "decisionEdge" },
  { id: "e54", source: "greenbone", target: "genre_urban_epic", label: "Perfect epic", type: "decisionEdge" },
  { id: "e55", source: "greenbone", target: "fifth_season", label: "Epic + commentary", type: "decisionEdge" },
  { id: "e56", source: "greenbone", target: "dark_tower", label: "Epic but darker", type: "decisionEdge" },
  { id: "e57", source: "greenbone", target: "divine_rivals", label: "Less epic urban", type: "decisionEdge" },
  { id: "e58", source: "dark_tower", target: "pet_sematary", label: "More horror", type: "decisionEdge" },
  { id: "e59", source: "dark_tower", target: "gideon_ninth", label: "Less horrific", type: "decisionEdge" },
  { id: "e60", source: "pet_sematary", target: "something_wicked", label: "Even more", type: "decisionEdge" },
  { id: "e61", source: "something_wicked", target: "genre_horror", type: "decisionEdge" },
  { id: "e62", source: "divine_rivals", target: "genre_urban_romance", label: "Romance angle", type: "decisionEdge" },
  { id: "e63", source: "divine_rivals", target: "middlegame", label: "Alt-setting", type: "decisionEdge" },
  { id: "e64", source: "middlegame", target: "genre_alt_fantasy", type: "decisionEdge" },
  { id: "e65", source: "ninth_house", target: "deadly_education", label: "More academia", type: "decisionEdge" },
  { id: "e66", source: "ninth_house", target: "dresden_files", label: "Male perspective", type: "decisionEdge" },
  { id: "e67", source: "deadly_education", target: "magic_bites", label: "Romance angle", type: "decisionEdge" },
  { id: "e68", source: "deadly_education", target: "blood_bright_haven", label: "Academia focus", type: "decisionEdge" },
  { id: "e69", source: "blood_bright_haven", target: "genre_dark_academia", type: "decisionEdge" },
  { id: "e70", source: "will_of_many", target: "orconomics", label: "Comedy check", type: "decisionEdge" },
  { id: "e71", source: "orconomics", target: "genre_modern", type: "decisionEdge" },
];
