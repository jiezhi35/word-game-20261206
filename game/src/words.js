// Wordbrew's recipe book: every level's tiles and the compound words they brew.
// A compound is two tiles joined in either order; only the compounds listed here
// count — the recipe book is the authority, so a real word outside it fizzles.
// Each compound carries a short definition, shown when it is brewed.

export const LEVELS = [
  {
    name: 'Sprout',
    seconds: 60,
    blurb: 'Warm up the cauldron: three easy brews.',
    tiles: ['SUN', 'FLOWER', 'RAIN', 'BOW', 'BUTTER', 'FLY'],
    compounds: [
      { parts: ['SUN', 'FLOWER'], word: 'SUNFLOWER', clue: 'A tall flower that turns to follow the sun.' },
      { parts: ['RAIN', 'BOW'], word: 'RAINBOW', clue: 'Colours in the sky after the rain.' },
      { parts: ['BUTTER', 'FLY'], word: 'BUTTERFLY', clue: 'A flying insect with painted wings.' },
    ],
  },
  {
    name: 'Bloom',
    seconds: 80,
    blurb: 'STAR and LIGHT are both shared — one star shines in two brews.',
    tiles: ['FIRE', 'FLY', 'STAR', 'STAR', 'FISH', 'SEA', 'HORSE', 'MOON', 'LIGHT', 'LIGHT'],
    compounds: [
      { parts: ['FIRE', 'FLY'], word: 'FIREFLY', clue: 'A beetle that glows at night.' },
      { parts: ['STAR', 'FISH'], word: 'STARFISH', clue: 'A five-armed creature of the sea.' },
      { parts: ['SEA', 'HORSE'], word: 'SEAHORSE', clue: 'A tiny fish that swims upright.' },
      { parts: ['MOON', 'LIGHT'], word: 'MOONLIGHT', clue: 'The pale light of the moon.' },
      { parts: ['STAR', 'LIGHT'], word: 'STARLIGHT', clue: 'The faint light of distant stars.' },
    ],
  },
  {
    name: 'Harvest',
    seconds: 95,
    blurb: 'SNOW is shared by two brews — and three brews all want the same BALL.',
    tiles: ['SNOW', 'SNOW', 'MAN', 'POP', 'CORN', 'CUP', 'CAKE', 'FOOT', 'BALL', 'BALL', 'BALL', 'BASKET'],
    compounds: [
      { parts: ['SNOW', 'MAN'], word: 'SNOWMAN', clue: 'A frosty figure built from snowballs.' },
      { parts: ['SNOW', 'BALL'], word: 'SNOWBALL', clue: 'Packed snow, made for throwing.' },
      { parts: ['POP', 'CORN'], word: 'POPCORN', clue: 'Corn that pops when heated.' },
      { parts: ['CUP', 'CAKE'], word: 'CUPCAKE', clue: 'A tiny cake in a cup.' },
      { parts: ['FOOT', 'BALL'], word: 'FOOTBALL', clue: 'A game played by kicking a ball.' },
      { parts: ['BASKET', 'BALL'], word: 'BASKETBALL', clue: 'A game played by shooting a ball through a hoop.' },
    ],
  },
  {
    name: 'Orchard',
    seconds: 105,
    blurb: 'Four berries, one basket — pick the right pair.',
    tiles: ['BLACK', 'STRAW', 'BLUE', 'RASP', 'BERRY', 'BERRY', 'BERRY', 'BERRY', 'PINE', 'APPLE', 'WATER', 'MELON'],
    compounds: [
      { parts: ['BLACK', 'BERRY'], word: 'BLACKBERRY', clue: 'A dark, sweet bramble berry.' },
      { parts: ['STRAW', 'BERRY'], word: 'STRAWBERRY', clue: 'A red, heart-shaped berry.' },
      { parts: ['BLUE', 'BERRY'], word: 'BLUEBERRY', clue: 'A small blue berry.' },
      { parts: ['RASP', 'BERRY'], word: 'RASPBERRY', clue: 'A tart red berry.' },
      { parts: ['PINE', 'APPLE'], word: 'PINEAPPLE', clue: 'A spiky tropical fruit.' },
      { parts: ['WATER', 'MELON'], word: 'WATERMELON', clue: 'A giant green fruit with juicy red flesh.' },
    ],
  },
  {
    name: 'Master Brew',
    seconds: 120,
    blurb: 'Seven brews, fourteen tiles, one sun split in two.',
    tiles: ['SUN', 'SUN', 'SET', 'RISE', 'DAY', 'DREAM', 'NIGHT', 'MARE', 'FIRE', 'WORK', 'WATER', 'FALL', 'PLAY', 'GROUND'],
    compounds: [
      { parts: ['SUN', 'SET'], word: 'SUNSET', clue: 'The sun sinking below the horizon.' },
      { parts: ['SUN', 'RISE'], word: 'SUNRISE', clue: 'The sun climbing over the horizon.' },
      { parts: ['DAY', 'DREAM'], word: 'DAYDREAM', clue: 'A pleasant dream while awake.' },
      { parts: ['NIGHT', 'MARE'], word: 'NIGHTMARE', clue: 'A frightening dream.' },
      { parts: ['FIRE', 'WORK'], word: 'FIREWORK', clue: 'A rocket that bursts into coloured sparks.' },
      { parts: ['WATER', 'FALL'], word: 'WATERFALL', clue: 'Water tumbling down a cliff.' },
      { parts: ['PLAY', 'GROUND'], word: 'PLAYGROUND', clue: 'A place where children play.' },
    ],
  },
];

// Total compounds across the whole game, for the final tally.
export const TOTAL_COMPOUNDS = LEVELS.reduce((sum, level) => sum + level.compounds.length, 0);
