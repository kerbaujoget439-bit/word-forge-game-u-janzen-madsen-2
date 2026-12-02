// WORD FORGE word bank: hand-written compound words, each split into the parts the
// player welds, with a short clue written for this game. No word, clue or part is
// copied from any other game or word list.
/**
 * One forgeable word: `parts` weld in order to make `word`; `clue` is the only hint
 * the player gets, so it must name the meaning without naming the word itself.
 * `hint` is shown when the player picks a part that does not belong in this word.
 */
export const WORD_BANK = [
  { word: 'SUNFLOWER', parts: ['SUN', 'FLOWER'], clue: 'A tall yellow bloom that turns to face the sun.', hint: 'Think of a garden flower that follows the sun.' },
  { word: 'STARFISH', parts: ['STAR', 'FISH'], clue: 'A five-armed sea creature that is not really a fish.', hint: 'It lives on the sea floor and has five arms.' },
  { word: 'BUTTERFLY', parts: ['BUTTER', 'FLY'], clue: 'A winged insect that starts life as a caterpillar.', hint: 'It flutters from flower to flower.' },
  { word: 'RAINBOW', parts: ['RAIN', 'BOW'], clue: 'A curved band of colours that appears after the rain.', hint: 'It arcs across the sky when sun meets rain.' },
  { word: 'MOONLIGHT', parts: ['MOON', 'LIGHT'], clue: 'The pale glow the night sky borrows.', hint: 'It is what the moon lends to a dark night.' },
  { word: 'SNOWMAN', parts: ['SNOW', 'MAN'], clue: 'A frosty figure built from rolled snowballs.', hint: 'Children build it in winter with a carrot nose.' },
  { word: 'FIREFLY', parts: ['FIRE', 'FLY'], clue: 'A beetle that carries its own tiny lantern.', hint: 'It blinks in summer grass after dark.' },
  { word: 'SEAHORSE', parts: ['SEA', 'HORSE'], clue: 'A tiny upright swimmer with a curled tail.', hint: 'It swims standing up in warm shallow water.' },
  { word: 'LADYBUG', parts: ['LADY', 'BUG'], clue: 'A red-spotted beetle that gardeners love.', hint: 'It eats the pests on rose leaves.' },
  { word: 'HONEYMOON', parts: ['HONEY', 'MOON'], clue: 'A newlywed couple\u2019s first trip together.', hint: 'It follows the wedding, sweet as honey.' },
  { word: 'POPCORN', parts: ['POP', 'CORN'], clue: 'Kernels that burst white at the movies.', hint: 'It comes in a big tub with a film.' },
  { word: 'CUPCAKE', parts: ['CUP', 'CAKE'], clue: 'A tiny cake baked in a paper cup.', hint: 'One small cake, frosted on top.' },
  { word: 'BOOKWORM', parts: ['BOOK', 'WORM'], clue: 'Someone who is always buried in a book.', hint: 'They would rather read than go outside.' },
  { word: 'FINGERPRINT', parts: ['FINGER', 'PRINT'], clue: 'The one-of-a-kind swirl on your fingertip.', hint: 'No two people share this mark.' },
  { word: 'KEYBOARD', parts: ['KEY', 'BOARD'], clue: 'Where your fingers type out words.', hint: 'It sits in front of your screen.' },
  { word: 'SUNSHINE', parts: ['SUN', 'SHINE'], clue: 'Warm light on a clear day.', hint: 'It makes shadows short at noon.' },
  { word: 'WATERFALL', parts: ['WATER', 'FALL'], clue: 'A river tumbling off a cliff.', hint: 'It crashes into a pool far below.' },
  { word: 'EARTHQUAKE', parts: ['EARTH', 'QUAKE'], clue: 'When the ground itself shudders.', hint: 'Buildings shake when this strikes.' },
  { word: 'SKYSCRAPER', parts: ['SKY', 'SCRAPER'], clue: 'A tower that seems to scratch the clouds.', hint: 'It has more floors than you can count.' },
  { word: 'PLAYGROUND', parts: ['PLAY', 'GROUND'], clue: 'Where swings, slides and games of tag live.', hint: 'Children run wild here at break time.' },
  { word: 'GRASSHOPPER', parts: ['GRASS', 'HOPPER'], clue: 'A long-legged jumper in the meadow.', hint: 'It sings by rubbing its legs together.' },
  { word: 'DRAGONFLY', parts: ['DRAGON', 'FLY'], clue: 'A jewel-winged hunter over ponds.', hint: 'It hovers like a tiny helicopter.' },
  { word: 'JELLYFISH', parts: ['JELLY', 'FISH'], clue: 'A drifting bell with stinging ribbons.', hint: 'It pulses through the sea with no brain.' },
  { word: 'STARLIGHT', parts: ['STAR', 'LIGHT'], clue: 'The faint sparkle of distant suns.', hint: 'It is the night sky\u2019s own glitter.' },
  { word: 'THUNDERSTORM', parts: ['THUNDER', 'STORM'], clue: 'Booming skies and flashing light.', hint: 'It rolls in with rain and lightning.' },
  { word: 'HONEYCOMB', parts: ['HONEY', 'COMB'], clue: 'Waxy hexagons where bees keep honey.', hint: 'Bees build it cell by cell.' },
  { word: 'FOOTBALL', parts: ['FOOT', 'BALL'], clue: 'The game kicked around the world.', hint: 'Eleven players chase one ball.' },
  { word: 'BASKETBALL', parts: ['BASKET', 'BALL'], clue: 'Hoops, dribbles and three-pointers.', hint: 'You shoot it through a ring ten feet up.' },
  { word: 'SUNSET', parts: ['SUN', 'SET'], clue: 'The day\u2019s last colours on the horizon.', hint: 'It paints the sky orange and pink.' },
  { word: 'SUNRISE', parts: ['SUN', 'RISE'], clue: 'Morning\u2019s first light over the edge of the world.', hint: 'It ends the night with gold.' },
  { word: 'BLACKBERRY', parts: ['BLACK', 'BERRY'], clue: 'A dark bramble fruit, sweet when ripe.', hint: 'It stains your fingers purple.' },
  { word: 'STRAWBERRY', parts: ['STRAW', 'BERRY'], clue: 'A red heart-shaped fruit with its seeds outside.', hint: 'It grows low on runners in the garden.' },
  { word: 'BLUEBIRD', parts: ['BLUE', 'BIRD'], clue: 'A small songbird in a bright blue coat.', hint: 'It is said to bring happiness.' },
  { word: 'GREENHOUSE', parts: ['GREEN', 'HOUSE'], clue: 'A glass home where plants grow all year.', hint: 'It traps the sun to keep tomatoes warm.' },
  { word: 'LIGHTHOUSE', parts: ['LIGHT', 'HOUSE'], clue: 'A tower that guides ships home at night.', hint: 'Its beam sweeps the dark sea.' },
  { word: 'SEASHELL', parts: ['SEA', 'SHELL'], clue: 'A beach treasure you can hold to your ear.', hint: 'It whispers of the ocean, or so they say.' },
  { word: 'SANDCASTLE', parts: ['SAND', 'CASTLE'], clue: 'A beach fortress built before the tide.', hint: 'Buckets and spades build it, waves undo it.' },
  { word: 'SNOWFLAKE', parts: ['SNOW', 'FLAKE'], clue: 'No two of these winter crystals are alike.', hint: 'Six arms, cold and one of a kind.' },
  { word: 'RAINDROP', parts: ['RAIN', 'DROP'], clue: 'One bead of a shower on a leaf.', hint: 'It slides down the windowpane.' },
  { word: 'WINDMILL', parts: ['WIND', 'MILL'], clue: 'Blades that turn a breeze into flour.', hint: 'It stands on a hill with turning sails.' },
  { word: 'FIREWORKS', parts: ['FIRE', 'WORKS'], clue: 'Sky flowers that bloom with a bang.', hint: 'They light up the night on festival days.' },
  { word: 'MOONBEAM', parts: ['MOON', 'BEAM'], clue: 'A single ray of night light.', hint: 'It slips through the window after dark.' },
  { word: 'STARGAZER', parts: ['STAR', 'GAZER'], clue: 'One who watches the night sky for hours.', hint: 'They know every constellation by name.' },
  { word: 'NIGHTFALL', parts: ['NIGHT', 'FALL'], clue: 'The moment day gives way to dark.', hint: 'It is when the lamps come on.' },
  { word: 'DAYDREAM', parts: ['DAY', 'DREAM'], clue: 'A wish you think while wide awake.', hint: 'Your mind wanders in the middle of class.' },
  { word: 'FOOTPRINT', parts: ['FOOT', 'PRINT'], clue: 'The mark a step leaves behind.', hint: 'Trackers read it in soft mud.' },
  { word: 'HANDSHAKE', parts: ['HAND', 'SHAKE'], clue: 'A grip that seals a greeting.', hint: 'Two hands meet and pump once or twice.' },
  { word: 'HEADPHONES', parts: ['HEAD', 'PHONES'], clue: 'Music that sits on your ears.', hint: 'They keep your songs to yourself.' },
  { word: 'TOOTHBRUSH', parts: ['TOOTH', 'BRUSH'], clue: 'The morning tool for a bright smile.', hint: 'It scrubs away the night with paste.' },
  { word: 'SUNGLASSES', parts: ['SUN', 'GLASSES'], clue: 'Shade for your eyes on bright days.', hint: 'They turn glare into cool.' },
  { word: 'MAILBOX', parts: ['MAIL', 'BOX'], clue: 'Where letters wait to be picked up.', hint: 'It stands by the gate with a little flag.' },
  { word: 'BACKPACK', parts: ['BACK', 'PACK'], clue: 'A bag that rides on your shoulders.', hint: 'School books travel in it every day.' },
  { word: 'NOTEBOOK', parts: ['NOTE', 'BOOK'], clue: 'Blank pages waiting for your ideas.', hint: 'Scribbles and sketches fill it.' },
  { word: 'BUTTERCUP', parts: ['BUTTER', 'CUP'], clue: 'A small yellow wildflower.', hint: 'Hold it under your chin to test for butter.' },
  { word: 'FIREPLACE', parts: ['FIRE', 'PLACE'], clue: 'The warm heart of a winter home.', hint: 'Stockings hang above it in December.' },
  { word: 'TEACUP', parts: ['TEA', 'CUP'], clue: 'A small vessel for a hot brew.', hint: 'It sits on a saucer, steaming.' },
  { word: 'BEDTIME', parts: ['BED', 'TIME'], clue: 'When the lights go out and dreams begin.', hint: 'Stories are read just before it.' },
  { word: 'BIRTHDAY', parts: ['BIRTH', 'DAY'], clue: 'The one day a year that is all yours.', hint: 'Cake, candles and a wish come with it.' },
];

/** All distinct parts in the bank, for drawing decoy tiles. */
export function allParts() {
  const seen = new Set();
  for (const entry of WORD_BANK) for (const part of entry.parts) seen.add(part);
  return [...seen];
}
