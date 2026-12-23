export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Game {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  instructions: string;
  category: string;
  tags: string[];
  rating: number;
  ratingCount: number;
  plays: number;
  orientation: "portrait" | "landscape" | "both";
  supportsMobile: boolean;
  supportsDesktop: boolean;
  ageRating: string;
  featured?: boolean;
  isNew?: boolean;
  /** Path under /public when a playable HTML5 build ships with the site. */
  buildPath?: string;
  /** Hover preview (ad) video. Developer-uploaded MP4/WebM in production;
   *  seeded catalogue uses base64 WebM text files under /public/previews. */
  previewVideoUrl?: string;
  previewVideoPortraitUrl?: string;
  /** Gradient cover art generated in code (no external images). */
  gradient: [string, string];
  /** Simple SVG motif key drawn on the cover. */
  motif: "tiles" | "car" | "spool" | "candy" | "bubble" | "tube" | "snake" | "cards" | "target" | "bolt" | "blocks" | "fruit" | "grid" | "chess" | "dice" | "car2" | "brick" | "hop" | "merge" | "mine" | "word" | "slice" | "tower" | "ball";
  developer: string;
  /** Public profile slug (/developer/[username]) when the developer has one. */
  developerUsername?: string;
  publishedAt: string;
}

export const categories: Category[] = [
  { slug: "puzzle", name: "Puzzle", description: "Match, sort, stack and solve. Relaxing brain games you can play free in your browser, no download needed." },
  { slug: "arcade", name: "Arcade", description: "Fast, fun arcade games with instant action. Tap, dodge and score big, free on phone and desktop." },
  { slug: "racing", name: "Racing", description: "Parking, driving and racing games that run instantly in your browser. No install, just play." },
  { slug: "board", name: "Board & Cards", description: "Chess, Ludo, Sudoku and classic board games, free to play online against smart opponents." },
  { slug: "casual", name: "Casual", description: "Easy pick-up-and-play casual games for a quick break. Free, friendly and instant." }
];

export const games: Game[] = [
  {
    slug: "triple-tile", previewVideoUrl: "/previews/triple-tile.txt", title: "Triple Tile",
    shortDescription: "Tap free fruit tiles into the tray and match three to clear the pile.",
    description: "Triple Tile is a relaxing tile-matching puzzle. Fruit tiles are stacked in layered piles; tap a free tile to move it into your 7-slot tray, match three of the same fruit to clear them, and empty the board to win. With 30 handcrafted levels across 3 chapters, undo, shuffle, hint and an extra slot booster, every level is a calm little challenge. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap or click a free (uncovered) tile to send it to the tray. Match 3 identical tiles to clear them. If the tray fills with 7 tiles, you lose. Use Undo, Shuffle and Hint when stuck.",
    category: "puzzle", tags: ["match-3", "tiles", "relaxing", "fruit", "brain"],
    rating: 4.8, ratingCount: 1240, plays: 98200, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    featured: true, gradient: ["#6D28D9", "#D62598"], motif: "tiles",
    buildPath: "/games/triple-tile/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-14"
  },
  {
    slug: "parking-jam", previewVideoUrl: "/previews/parking-jam.txt", title: "Parking Jam",
    shortDescription: "Slide the cars, clear the path and drive out of the jam.",
    description: "Parking Jam is a sliding-block traffic puzzle. Cars are packed bumper to bumper and only your car needs to escape. Slide vehicles forward and back to open a path to the exit in as few moves as possible. 20 solver-verified levels from Easy to Expert, with undo, restart and hints. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag or tap a car to slide it along its lane. Clear the row in front of your car and drive it out of the exit. Fewer moves means more stars.",
    category: "racing", tags: ["cars", "parking", "logic", "sliding"],
    rating: 4.6, ratingCount: 860, plays: 64100, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    gradient: ["#F97316", "#EF4444"], motif: "car",
    buildPath: "/games/parking-jam/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-14"
  },
  {
    slug: "wool-connect", previewVideoUrl: "/previews/wool-connect.txt", title: "Wool Connect",
    shortDescription: "Unravel the knitted picture colour by colour onto the spools.",
    description: "Wool Connect is a cosy unravel puzzle. A finished knitted picture sits on the top board; tap a spool below and a solid yarn strand connects to the picture, unravelling that colour step by step onto the spool. The picture empties from the bottom up until the board is blank. No counts on the spools, so you judge the wool from the picture itself. 10 solver-verified levels, playable right now on KhelDuniya.",
    instructions: "Tap a spool below the picture. Its colour unravels from the bottom of the picture onto the spool. Choose the right order so every spool finishes exactly. Blank board wins.",
    category: "puzzle", tags: ["yarn", "relaxing", "colour", "cosy"],
    rating: 4.7, ratingCount: 540, plays: 38900, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, gradient: ["#EC4899", "#8B5CF6"], motif: "spool",
    buildPath: "/games/wool-connect/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-15"
  },
  {
    slug: "sweet-pop", previewVideoUrl: "/previews/sweet-pop.txt", title: "Sweet Pop",
    shortDescription: "Swap sweets, match three and pop your way through 10 levels.",
    description: "Sweet Pop is a cheerful match-3 puzzle. Swap neighbouring sweets to line up three or more, trigger cascades and combos, and hit each level target before your moves run out. 10 levels of sugary strategy, playable right now on KhelDuniya.",
    instructions: "Drag a sweet up, down, left or right to swap it. Match 3 or more of the same sweet to pop them. Reach the level target before moves run out.",
    category: "puzzle", tags: ["match-3", "candy", "sweet", "casual"],
    rating: 4.5, ratingCount: 720, plays: 51200, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    gradient: ["#F472B6", "#FB923C"], motif: "candy",
    buildPath: "/games/sweet-pop/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-10"
  },
  {
    slug: "bubble-shooter", previewVideoUrl: "/previews/bubble-shooter.txt", title: "Bubble Shooter",
    shortDescription: "Aim, shoot and pop matching bubbles before they reach the bottom.",
    description: "Bubble Shooter is the classic aim-and-pop game. Shoot coloured bubbles at the cluster above, match three or more of the same colour to pop them, and drop everything hanging below. Clear the board to win the level. 10 levels, playable right now on KhelDuniya.",
    instructions: "Move to aim, tap or click to shoot. Match 3+ bubbles of the same colour to pop them. Do not let the bubbles cross the bottom line.",
    category: "arcade", tags: ["bubbles", "aim", "classic", "pop"],
    rating: 4.6, ratingCount: 980, plays: 77500, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    gradient: ["#06B6D4", "#3B82F6"], motif: "bubble",
    buildPath: "/games/bubble-shooter/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-08"
  },
  {
    slug: "water-color-sort", previewVideoUrl: "/previews/water-color-sort.txt", title: "Water Color Sort",
    shortDescription: "Pour coloured water between tubes until each tube holds one colour.",
    description: "Water Color Sort is a satisfying sorting puzzle. Pour water between test tubes to separate the mixed colours until every tube contains a single colour. Simple rules, tricky later levels, deeply relaxing. 16 levels, playable right now on KhelDuniya.",
    instructions: "Tap a tube to pick it up, tap another tube to pour. You can only pour onto the same colour or into an empty tube. Sort every colour to win.",
    category: "puzzle", tags: ["sort", "water", "relaxing", "logic"],
    rating: 4.7, ratingCount: 610, plays: 44700, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, gradient: ["#14B8A6", "#06B6D4"], motif: "tube",
    buildPath: "/games/water-color-sort/index.html",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-12"
  },
  {
    slug: "neon-snake", previewVideoUrl: "/previews/neon-snake.txt", title: "Neon Snake",
    shortDescription: "The classic snake game with a neon glow. Eat, grow, survive.",
    description: "Neon Snake brings the timeless arcade classic to your browser. Guide the glowing snake to the food, grow longer with every bite, and do not crash into the walls or your own tail. Playable right now on KhelDuniya, free on phone and desktop, no download.",
    instructions: "Use arrow keys or WASD on desktop, swipe or tap the on-screen pad on mobile. Eat the gold food to grow. Avoid walls and your own tail.",
    category: "arcade", tags: ["snake", "classic", "arcade", "reflex"],
    rating: 4.4, ratingCount: 430, plays: 35600, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/neon-snake/index.html", gradient: ["#052e16", "#16A34A"], motif: "snake",
    developer: "Ali Raza", developerUsername: "ali-raza", publishedAt: "2026-12-21"
  },
  {
    slug: "memory-match", previewVideoUrl: "/previews/memory-match.txt", title: "Memory Match",
    shortDescription: "Flip the cards and find every matching pair in the fewest moves.",
    description: "Memory Match is a clean, friendly card-matching game. Flip two cards at a time and remember where each symbol hides. Clear the board in as few moves as you can to earn three stars. Playable right now, free in your browser.",
    instructions: "Tap a card to flip it, then tap a second card. Matching pairs stay open. Clear all pairs to win; fewer moves means a better score.",
    category: "board", tags: ["memory", "cards", "brain", "kids"],
    rating: 4.5, ratingCount: 380, plays: 28900, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/memory-match/index.html", gradient: ["#7C3AED", "#06B6D4"], motif: "cards",
    developer: "Ali Raza", developerUsername: "ali-raza", publishedAt: "2026-12-21"
  },
  {
    slug: "bubble-pop", previewVideoUrl: "/previews/bubble-pop.txt", title: "Bubble Pop",
    shortDescription: "Pop the rising bubbles before they float away. How many can you catch?",
    description: "Bubble Pop is a 60-second reflex game. Colourful bubbles float up the screen; tap them to pop for points, chain quick pops for combo bonuses, and do not let too many escape. Playable right now on KhelDuniya.",
    instructions: "Tap or click bubbles to pop them before they leave the top of the screen. Golden bubbles are worth bonus points. You have 60 seconds.",
    category: "casual", tags: ["bubbles", "reflex", "tap", "kids"],
    rating: 4.3, ratingCount: 290, plays: 21400, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/bubble-pop/index.html", gradient: ["#0EA5E9", "#A855F7"], motif: "bubble",
    developer: "Sara Khan", developerUsername: "sara-khan", publishedAt: "2026-12-21"
  },
  {
    slug: "reaction-tap", previewVideoUrl: "/previews/reaction-tap.txt", title: "Reaction Tap",
    shortDescription: "Wait for green, then tap as fast as you can. Beat your best time.",
    description: "Reaction Tap tests your reflexes. The screen turns red, then green at a random moment. Tap the instant it changes and see your reaction time in milliseconds. Too early and you must restart. Playable right now, free in your browser.",
    instructions: "Tap to start, wait for the screen to turn green, then tap as fast as possible. Your best time is saved on this device.",
    category: "arcade", tags: ["reaction", "reflex", "tap", "speed"],
    rating: 4.2, ratingCount: 210, plays: 17800, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/reaction-tap/index.html", gradient: ["#B45309", "#F59E0B"], motif: "bolt",
    developer: "Sara Khan", developerUsername: "sara-khan", publishedAt: "2026-12-21"
  },
  {
    slug: "brick-breaker", previewVideoUrl: "/previews/brick-breaker.txt", title: "Brick Breaker",
    shortDescription: "Bounce the ball off your paddle and smash every brick in the wall.",
    description: "Brick Breaker is the classic paddle-and-ball arcade game, rebuilt for the browser. Slide your paddle to keep the ball in play, angle your rebounds to reach tricky bricks, and clear the whole wall to win. Simple to learn, hard to put down. Playable right now on KhelDuniya, free on phone and desktop, no download.",
    instructions: "Move the paddle with your mouse, finger or the arrow keys. Bounce the ball into the bricks to break them all. Do not let the ball slip past your paddle.",
    category: "arcade", tags: ["bricks", "paddle", "classic", "reflex"],
    rating: 4.5, ratingCount: 165, plays: 12400, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/brick-breaker/index.html", gradient: ["#312E81", "#DB2777"], motif: "brick",
    developer: "Hamza Malik", developerUsername: "hamza-malik", publishedAt: "2026-12-21"
  },
  {
    slug: "sky-hop", previewVideoUrl: "/previews/sky-hop.txt", title: "Sky Hop",
    shortDescription: "Hop from platform to platform and climb as high into the sky as you can.",
    description: "Sky Hop is a cheerful climbing game. Hop between floating platforms, time each jump carefully, and climb higher and higher without falling. One mistimed hop ends the run, so every platform counts. Playable right now on KhelDuniya, free in your browser on phone and desktop.",
    instructions: "Tap, click or use the keyboard to hop from platform to platform. Time each jump, keep climbing, and do not fall. How high can you get?",
    category: "arcade", tags: ["jumping", "platform", "reflex", "casual"],
    rating: 4.4, ratingCount: 142, plays: 10800, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/sky-hop/index.html", gradient: ["#0284C7", "#65A30D"], motif: "hop",
    developer: "Hamza Malik", developerUsername: "hamza-malik", publishedAt: "2026-12-21"
  },
  {
    slug: "block-blast", previewVideoUrl: "/previews/block-blast.txt", title: "Block Blast",
    shortDescription: "Drag blocks onto the grid and clear full rows and columns.",
    description: "Block Blast is a block-placement puzzle. Drag the three given shapes onto the 8x8 grid, fill complete rows or columns to blast them away, and keep the board clear as long as you can. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag each block shape onto the grid. Complete a full row or column to clear it. The game ends when no shape fits.",
    category: "puzzle", tags: ["blocks", "grid", "brain", "classic"],
    rating: 4.6, ratingCount: 520, plays: 40100, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/block-blast/index.html", gradient: ["#2563EB", "#7C3AED"], motif: "blocks",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-16"
  },
  {
    slug: "fruit-merge", previewVideoUrl: "/previews/fruit-merge.txt", title: "Fruit Merge",
    shortDescription: "Drop fruits, merge matching pairs and grow the giant watermelon.",
    description: "Fruit Merge is a drop-and-merge physics puzzle. Drop fruits into the box; two of the same kind merge into the next bigger fruit. Keep merging up to the watermelon without overflowing the box. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Move to aim, tap to drop the fruit. Matching fruits merge into a bigger one. If the pile crosses the top line, the game ends.",
    category: "casual", tags: ["fruit", "merge", "physics", "relaxing"],
    rating: 4.7, ratingCount: 470, plays: 36800, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/fruit-merge/index.html", gradient: ["#DC2626", "#F97316"], motif: "fruit",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-17"
  },
  {
    slug: "sudoku-daily", previewVideoUrl: "/previews/sudoku-daily.txt", title: "Sudoku Daily",
    shortDescription: "A fresh Sudoku puzzle every day, from gentle to expert.",
    description: "Sudoku Daily gives you a new number puzzle every day. Fill the 9x9 grid so every row, column and 3x3 box contains the digits 1 to 9. Notes, hints and mistake checking included. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap a cell, then tap a number. Each row, column and box must contain 1-9 exactly once. Use notes and hints when stuck.",
    category: "board", tags: ["sudoku", "numbers", "brain", "daily"],
    rating: 4.5, ratingCount: 340, plays: 24300, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/sudoku-daily/index.html", gradient: ["#0F766E", "#22C3EE"], motif: "grid",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-18"
  },
  {
    slug: "chess-master", previewVideoUrl: "/previews/chess-master.txt", title: "Chess Master",
    shortDescription: "Play chess against a smart computer opponent at your level.",
    description: "Chess Master lets you play the royal game free in your browser against a computer opponent with adjustable strength. Legal-move hints, undo and game history make it friendly for beginners and serious for improvers. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap a piece to see its legal moves, tap a highlighted square to move. Checkmate the computer king to win.",
    category: "board", tags: ["chess", "strategy", "classic", "brain"],
    rating: 4.8, ratingCount: 690, plays: 47500, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/chess-master/index.html", gradient: ["#334155", "#0F172A"], motif: "chess",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-11"
  },
  {
    slug: "ludo-kingdom", previewVideoUrl: "/previews/ludo-kingdom.txt", title: "Ludo Kingdom",
    shortDescription: "The family favourite board game. Roll, race and send rivals home.",
    description: "Ludo Kingdom brings the beloved family board game to your browser. Roll the dice, race your four tokens around the board, capture rivals to send them back, and get all your tokens home first. Play against three computer rivals. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap the dice to roll, then tap a token to move it. Land on a rival to capture it. First to bring all four tokens home wins.",
    category: "board", tags: ["ludo", "dice", "family", "classic"],
    rating: 4.6, ratingCount: 810, plays: 58900, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    buildPath: "/games/ludo-kingdom/index.html", gradient: ["#B91C1C", "#7C3AED"], motif: "dice",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-13"
  },
  {
    slug: "city-parking-3d", previewVideoUrl: "/previews/city-parking-3d.txt", title: "City Parking 3D",
    shortDescription: "Park the car in tight city spots without a single scratch.",
    description: "City Parking 3D is a precision driving game. Steer through city streets and park perfectly inside the marked bay, avoiding cones, barriers and other cars. Short levels, satisfying parking. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Use the steering and pedals on mobile, or arrow keys on desktop. Park fully inside the marked bay to finish the level.",
    category: "racing", tags: ["parking", "driving", "3d", "cars"],
    rating: 4.4, ratingCount: 410, plays: 31200, orientation: "landscape",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/city-parking-3d/index.html", gradient: ["#0369A1", "#0F766E"], motif: "car2",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-19"
  },
  {
    slug: "number-merge", previewVideoUrl: "/previews/number-merge.txt", title: "Number Merge",
    shortDescription: "Slide tiles, merge matching numbers and chase the 2048 tile.",
    description: "Number Merge is the addictive sliding-tile puzzle. Swipe to slide every tile, merge two matching numbers into one bigger tile, and build your way up to 2048 without filling the board. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Swipe or use arrow keys to slide all tiles. Matching numbers merge into double. Reach 2048 to win, keep going for a bigger score.",
    category: "puzzle", tags: ["numbers", "merge", "brain", "classic"],
    rating: 4.7, ratingCount: 380, plays: 29400, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/number-merge/index.html", gradient: ["#F97316", "#7C3AED"], motif: "merge",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "mine-finder", previewVideoUrl: "/previews/mine-finder.txt", title: "Mine Finder",
    shortDescription: "Use number clues to flag every hidden mine without exploding.",
    description: "Mine Finder is the classic deduction puzzle. Reveal tiles, read the number clues, and flag every hidden mine. Three difficulties from gentle to expert. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap to reveal a tile. Numbers tell how many mines touch that tile. Long-press or flag mode to plant a flag. Clear every safe tile to win.",
    category: "puzzle", tags: ["mines", "logic", "brain", "classic"],
    rating: 4.5, ratingCount: 260, plays: 18700, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/mine-finder/index.html", gradient: ["#0F766E", "#65A30D"], motif: "mine",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "fruit-slice", previewVideoUrl: "/previews/fruit-slice.txt", title: "Fruit Slice",
    shortDescription: "Swipe your blade through flying fruit, dodge the bombs.",
    description: "Fruit Slice is fast arcade slicing action. Fruit flies across the screen; swipe to slice it into juicy halves, chain combos, and never touch a bomb. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag or swipe across fruit to slice it. Slice several in one swipe for combo bonus. Bombs and missed fruit cost lives.",
    category: "arcade", tags: ["fruit", "slice", "reflex", "action"],
    rating: 4.8, ratingCount: 540, plays: 41200, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/fruit-slice/index.html", gradient: ["#1E3A8A", "#DC2626"], motif: "slice",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "tower-stack", previewVideoUrl: "/previews/tower-stack.txt", title: "Tower Stack",
    shortDescription: "Drop each sliding block perfectly and build to the sky.",
    description: "Tower Stack is a one-tap timing game. Blocks slide back and forth; tap to drop each one on the tower. Overhang gets trimmed, perfect drops earn bonuses. How high can you build? Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap, click or press space to drop the moving block. Line it up perfectly for bonus. Miss completely and the tower falls.",
    category: "casual", tags: ["stack", "timing", "blocks", "relaxing"],
    rating: 4.6, ratingCount: 310, plays: 22800, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/tower-stack/index.html", gradient: ["#F59E0B", "#EC4899"], motif: "tower",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "word-search", previewVideoUrl: "/previews/word-search.txt", title: "Word Search",
    shortDescription: "Hunt hidden words in the letter grid against the clock.",
    description: "Word Search hides eight themed words in a grid of letters. Drag across letters in any direction to find them all, from animals to space. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag across letters horizontally, vertically or diagonally to select a word. Find all eight words to win. Use a hint when stuck.",
    category: "board", tags: ["words", "letters", "brain", "daily"],
    rating: 4.4, ratingCount: 190, plays: 13900, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/word-search/index.html", gradient: ["#7C3AED", "#2563EB"], motif: "word",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "penalty-kick", previewVideoUrl: "/previews/penalty-kick.txt", title: "Penalty Kick",
    shortDescription: "Beat the keeper from the spot in a five-kick shootout.",
    description: "Penalty Kick puts you on the spot under stadium lights. Aim your shot, pick your corner, and beat the diving goalkeeper across five kicks plus sudden death. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag to aim, release to shoot. Corners are harder for the keeper but risk missing. Score more than the keeper saves to win the shootout.",
    category: "arcade", tags: ["football", "soccer", "sports", "aim"],
    rating: 4.7, ratingCount: 460, plays: 35600, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/penalty-kick/index.html", gradient: ["#065F46", "#0EA5E9"], motif: "ball",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  }
,
  {
    slug: "checkers-king", previewVideoUrl: "/previews/checkers-king.txt", title: "Checkers King",
    shortDescription: "Outsmart the computer, chain captures and crown your kings.",
    description: "Checkers King is the classic board battle against a smart computer opponent. Forced captures, multi-jumps and kinging keep every game tense. Three difficulties, playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap a piece to see its moves, tap a highlighted square to move. Captures are forced; chain jumps when you can. Reach the far side to crown a king.",
    category: "board", tags: ["checkers", "strategy", "classic", "brain"],
    rating: 4.7, ratingCount: 210, plays: 15200, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/checkers-king/index.html", gradient: ["#B91C1C", "#1F2937"], motif: "chess",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "solitaire-classic", previewVideoUrl: "/previews/solitaire-classic.txt", title: "Solitaire Classic",
    shortDescription: "The timeless card game. Stack the suits from Ace to King.",
    description: "Solitaire Classic is Klondike patience in your browser. Build alternating red-black columns, free the Aces, and stack every suit to the King. Undo, timer and move counter included. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap a card, then tap where it should go. Double-tap to send a card to its foundation. Tap the stock for a new card.",
    category: "board", tags: ["cards", "solitaire", "classic", "relaxing"],
    rating: 4.6, ratingCount: 320, plays: 21400, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/solitaire-classic/index.html", gradient: ["#065F46", "#0EA5E9"], motif: "cards",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "mahjong-match", previewVideoUrl: "/previews/mahjong-match.txt", title: "Mahjong Match",
    shortDescription: "Match free ivory tiles and clear the layered board.",
    description: "Mahjong Match stacks beautiful ivory tiles in layers. Find matching pairs that are free on the left or right and clear the whole board. Hints, shuffle and three layouts. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap two identical free tiles to remove them. A tile is free when nothing sits on it and one side is open.",
    category: "puzzle", tags: ["mahjong", "tiles", "matching", "relaxing"],
    rating: 4.7, ratingCount: 280, plays: 19800, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/mahjong-match/index.html", gradient: ["#0F766E", "#EC4899"], motif: "tiles",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "pipe-connect", previewVideoUrl: "/previews/pipe-connect.txt", title: "Pipe Connect",
    shortDescription: "Rotate the pipes and guide the water home.",
    description: "Pipe Connect is a plumbing puzzle. Rotate each pipe piece to build one unbroken path from the tap to the drain, then watch the water flow. Ten levels of rising trickiness. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Tap a pipe to rotate it. Connect the source to the drain with no leaks to win the level.",
    category: "puzzle", tags: ["pipes", "logic", "brain", "water"],
    rating: 4.5, ratingCount: 170, plays: 12100, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/pipe-connect/index.html", gradient: ["#0369A1", "#F97316"], motif: "tube",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "neon-racer", previewVideoUrl: "/previews/neon-racer.txt", title: "Neon Racer",
    shortDescription: "Weave through neon traffic at full speed.",
    description: "Neon Racer is a high-speed lane racer under city lights. Dodge traffic, grab coins, earn near-miss bonuses and survive as the speed climbs. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Steer with arrow keys, swipe or on-screen buttons. Dodge cars, collect coins, do not crash.",
    category: "racing", tags: ["racing", "cars", "speed", "arcade"],
    rating: 4.8, ratingCount: 430, plays: 31700, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/neon-racer/index.html", gradient: ["#6D28D9", "#06B6D4"], motif: "car2",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "mountain-drive", previewVideoUrl: "/previews/mountain-drive.txt", title: "Mountain Drive",
    shortDescription: "Climb steep hills, mind your fuel and do not flip.",
    description: "Mountain Drive sends your jeep over rolling mountain tracks. Balance gas and brake on the climbs, collect coins and fuel, and see how far you can go. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Hold gas to climb, brake to slow and balance in the air. Grab fuel cans or the run ends. Landing on your roof ends it too.",
    category: "racing", tags: ["driving", "hills", "physics", "cars"],
    rating: 4.6, ratingCount: 260, plays: 18900, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/mountain-drive/index.html", gradient: ["#65A30D", "#F97316"], motif: "car",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "archery-master", previewVideoUrl: "/previews/archery-master.txt", title: "Archery Master",
    shortDescription: "Beat the wind and sway to hit the bullseye.",
    description: "Archery Master tests your aim over ten arrows. Your bow sways, the wind pushes every shot, and only perfect timing finds the gold. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Move to aim, hold to charge power, release to loose. Watch the wind flag and the ideal-power zone.",
    category: "arcade", tags: ["archery", "sports", "aim", "skill"],
    rating: 4.5, ratingCount: 190, plays: 13400, orientation: "both",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/archery-master/index.html", gradient: ["#B45309", "#65A30D"], motif: "target",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "basketball-hoops", previewVideoUrl: "/previews/basketball-hoops.txt", title: "Basketball Hoops",
    shortDescription: "Sixty seconds, one hoop. How many can you sink?",
    description: "Basketball Hoops is a 60-second shooting challenge. Swipe to launch the ball, swish for bonus points and build your streak. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Swipe or drag upward and release to shoot. Swishes score 3, normal baskets 2, streaks add bonus.",
    category: "arcade", tags: ["basketball", "sports", "aim", "reflex"],
    rating: 4.7, ratingCount: 350, plays: 24300, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/basketball-hoops/index.html", gradient: ["#F97316", "#1E3A8A"], motif: "ball",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "pool-8-ball", previewVideoUrl: "/previews/pool-8-ball.txt", title: "Pool 8 Ball",
    shortDescription: "Clear the table, then sink the 8-ball to win.",
    description: "Pool 8 Ball is pocket billiards in your browser. Aim with the guide line, judge your power, clear every coloured ball and finish with the black. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag back to set power, release to strike. Pocket all coloured balls first; the 8-ball early loses. Scratching is a foul.",
    category: "board", tags: ["pool", "billiards", "sports", "classic"],
    rating: 4.6, ratingCount: 300, plays: 20700, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/pool-8-ball/index.html", gradient: ["#065F46", "#111827"], motif: "ball",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "space-defender", previewVideoUrl: "/previews/space-defender.txt", title: "Space Defender",
    shortDescription: "Blast alien waves and guard the galaxy.",
    description: "Space Defender is a retro space shooter. Dodge and blast waves of aliens, grab power-ups and face the boss every five waves. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Move with arrows or drag, fire with space or tap. Collect power-ups, protect your lives.",
    category: "arcade", tags: ["space", "shooter", "aliens", "action"],
    rating: 4.7, ratingCount: 390, plays: 27800, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/space-defender/index.html", gradient: ["#312E81", "#DB2777"], motif: "bolt",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "frog-crossing", previewVideoUrl: "/previews/frog-crossing.txt", title: "Frog Crossing",
    shortDescription: "Hop the road, ride the logs, reach the lily pads.",
    description: "Frog Crossing is the beloved hop-across challenge. Dodge cars, ride logs over the river and fill all five lily pads before time runs out. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Hop with arrow keys, swipe or tap. Avoid traffic, stay on logs, land on every lily pad.",
    category: "arcade", tags: ["frog", "classic", "reflex", "jumping"],
    rating: 4.6, ratingCount: 240, plays: 17600, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, buildPath: "/games/frog-crossing/index.html", gradient: ["#16A34A", "#0EA5E9"], motif: "hop",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  },
  {
    slug: "gem-cascade", previewVideoUrl: "/previews/gem-cascade.txt", title: "Gem Cascade",
    shortDescription: "Swap gems, trigger cascades and smash the target.",
    description: "Gem Cascade is a sparkling match-3 puzzle. Swap neighbouring gems, chain cascades, forge line-clearing special gems and beat each level target. Playable right now on KhelDuniya, free in your browser.",
    instructions: "Drag a gem to swap it. Match 3 or more to clear. Match 4 or 5 for special gems. Hit the target before moves run out.",
    category: "puzzle", tags: ["match-3", "gems", "jewels", "casual"],
    rating: 4.8, ratingCount: 410, plays: 29600, orientation: "portrait",
    supportsMobile: true, supportsDesktop: true, ageRating: "PEGI 3",
    isNew: true, featured: true, buildPath: "/games/gem-cascade/index.html", gradient: ["#7C3AED", "#EC4899"], motif: "candy",
    developer: "KhelDuniya Studio", publishedAt: "2026-12-23"
  }
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/** Published catalogue games belonging to a developer profile. */
export function gamesByDeveloper(username: string): Game[] {
  return games.filter((g) => g.developerUsername === username);
}

export function gamesByCategory(slug: string): Game[] {
  return games.filter((g) => g.category === slug);
}

export function gamesByTag(tag: string): Game[] {
  return games.filter((g) => g.tags.includes(tag));
}

export function allTags(): string[] {
  return Array.from(new Set(games.flatMap((g) => g.tags))).sort();
}

export function relatedGames(game: Game, count = 8): Game[] {
  const sameCategory = games.filter((g) => g.slug !== game.slug && g.category === game.category);
  const sharedTags = games.filter(
    (g) => g.slug !== game.slug && g.category !== game.category && g.tags.some((t) => game.tags.includes(t))
  );
  const rest = games.filter((g) => g.slug !== game.slug && !sameCategory.includes(g) && !sharedTags.includes(g));
  return [...sameCategory, ...sharedTags, ...rest].slice(0, count);
}

export function formatPlays(plays: number): string {
  if (plays >= 1000) return `${(plays / 1000).toFixed(plays >= 10000 ? 0 : 1)}k`;
  return String(plays);
}
