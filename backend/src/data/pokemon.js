/**
 * Les 151 premiers Pokémon avec leurs types (typages modernes de la PokéAPI).
 * Chaque entrée : { id, name (EN), nameFr, types: [] }
 */
const POKEMON = [
  { id: 1,   name: 'bulbasaur',   nameFr: 'Bulbizarre',    types: ['grass', 'poison'] },
  { id: 2,   name: 'ivysaur',     nameFr: 'Herbizarre',    types: ['grass', 'poison'] },
  { id: 3,   name: 'venusaur',    nameFr: 'Florizarre',    types: ['grass', 'poison'] },
  { id: 4,   name: 'charmander',  nameFr: 'Salamèche',     types: ['fire'] },
  { id: 5,   name: 'charmeleon',  nameFr: 'Reptincel',     types: ['fire'] },
  { id: 6,   name: 'charizard',   nameFr: 'Dracaufeu',     types: ['fire', 'flying'] },
  { id: 7,   name: 'squirtle',    nameFr: 'Carapuce',      types: ['water'] },
  { id: 8,   name: 'wartortle',   nameFr: 'Carabaffe',     types: ['water'] },
  { id: 9,   name: 'blastoise',   nameFr: 'Tortank',       types: ['water'] },
  { id: 10,  name: 'caterpie',    nameFr: 'Chenipan',      types: ['bug'] },
  { id: 11,  name: 'metapod',     nameFr: 'Chrysacier',    types: ['bug'] },
  { id: 12,  name: 'butterfree',  nameFr: 'Papilusion',    types: ['bug', 'flying'] },
  { id: 13,  name: 'weedle',      nameFr: 'Aspicot',       types: ['bug', 'poison'] },
  { id: 14,  name: 'kakuna',      nameFr: 'Coconfort',     types: ['bug', 'poison'] },
  { id: 15,  name: 'beedrill',    nameFr: 'Dardargnan',    types: ['bug', 'poison'] },
  { id: 16,  name: 'pidgey',      nameFr: 'Roucool',       types: ['normal', 'flying'] },
  { id: 17,  name: 'pidgeotto',   nameFr: 'Roucoups',      types: ['normal', 'flying'] },
  { id: 18,  name: 'pidgeot',     nameFr: 'Roucarnage',    types: ['normal', 'flying'] },
  { id: 19,  name: 'rattata',     nameFr: 'Rattata',       types: ['normal'] },
  { id: 20,  name: 'raticate',    nameFr: 'Rattatac',      types: ['normal'] },
  { id: 21,  name: 'spearow',     nameFr: 'Piafabec',      types: ['normal', 'flying'] },
  { id: 22,  name: 'fearow',      nameFr: 'Rapasdepic',    types: ['normal', 'flying'] },
  { id: 23,  name: 'ekans',       nameFr: 'Abo',           types: ['poison'] },
  { id: 24,  name: 'arbok',       nameFr: 'Arbok',         types: ['poison'] },
  { id: 25,  name: 'pikachu',     nameFr: 'Pikachu',       types: ['electric'] },
  { id: 26,  name: 'raichu',      nameFr: 'Raichu',        types: ['electric'] },
  { id: 27,  name: 'sandshrew',   nameFr: 'Sabelette',     types: ['ground'] },
  { id: 28,  name: 'sandslash',   nameFr: 'Sablaireau',    types: ['ground'] },
  { id: 29,  name: 'nidoran-f',   nameFr: 'Nidoran♀',      types: ['poison'] },
  { id: 30,  name: 'nidorina',    nameFr: 'Nidorina',      types: ['poison'] },
  { id: 31,  name: 'nidoqueen',   nameFr: 'Nidoqueen',     types: ['poison', 'ground'] },
  { id: 32,  name: 'nidoran-m',   nameFr: 'Nidoran♂',      types: ['poison'] },
  { id: 33,  name: 'nidorino',    nameFr: 'Nidorino',      types: ['poison'] },
  { id: 34,  name: 'nidoking',    nameFr: 'Nidoking',      types: ['poison', 'ground'] },
  { id: 35,  name: 'clefairy',    nameFr: 'Mélofée',       types: ['fairy'] },
  { id: 36,  name: 'clefable',    nameFr: 'Mélodelfe',     types: ['fairy'] },
  { id: 37,  name: 'vulpix',      nameFr: 'Goupix',        types: ['fire'] },
  { id: 38,  name: 'ninetales',   nameFr: 'Feunard',       types: ['fire'] },
  { id: 39,  name: 'jigglypuff',  nameFr: 'Rondoudou',     types: ['normal', 'fairy'] },
  { id: 40,  name: 'wigglytuff',  nameFr: 'Grodoudou',     types: ['normal', 'fairy'] },
  { id: 41,  name: 'zubat',       nameFr: 'Nosferapti',    types: ['poison', 'flying'] },
  { id: 42,  name: 'golbat',      nameFr: 'Nosferalto',    types: ['poison', 'flying'] },
  { id: 43,  name: 'oddish',      nameFr: 'Mystherbe',     types: ['grass', 'poison'] },
  { id: 44,  name: 'gloom',       nameFr: 'Ortide',        types: ['grass', 'poison'] },
  { id: 45,  name: 'vileplume',   nameFr: 'Rafflesia',     types: ['grass', 'poison'] },
  { id: 46,  name: 'paras',       nameFr: 'Paras',         types: ['bug', 'grass'] },
  { id: 47,  name: 'parasect',    nameFr: 'Parasect',      types: ['bug', 'grass'] },
  { id: 48,  name: 'venonat',     nameFr: 'Mimitoss',      types: ['bug', 'poison'] },
  { id: 49,  name: 'venomoth',    nameFr: 'Aéromite',      types: ['bug', 'poison'] },
  { id: 50,  name: 'diglett',     nameFr: 'Taupiqueur',    types: ['ground'] },
  { id: 51,  name: 'dugtrio',     nameFr: 'Triopikeur',    types: ['ground'] },
  { id: 52,  name: 'meowth',      nameFr: 'Miaouss',       types: ['normal'] },
  { id: 53,  name: 'persian',     nameFr: 'Persian',       types: ['normal'] },
  { id: 54,  name: 'psyduck',     nameFr: 'Psykokwak',     types: ['water'] },
  { id: 55,  name: 'golduck',     nameFr: 'Akwakwak',      types: ['water'] },
  { id: 56,  name: 'mankey',      nameFr: 'Férosinge',     types: ['fighting'] },
  { id: 57,  name: 'primeape',    nameFr: 'Colossinge',    types: ['fighting'] },
  { id: 58,  name: 'growlithe',   nameFr: 'Caninos',       types: ['fire'] },
  { id: 59,  name: 'arcanine',    nameFr: 'Arcanin',       types: ['fire'] },
  { id: 60,  name: 'poliwag',     nameFr: 'Ptitard',       types: ['water'] },
  { id: 61,  name: 'poliwhirl',   nameFr: 'Têtarte',       types: ['water'] },
  { id: 62,  name: 'poliwrath',   nameFr: 'Tartard',       types: ['water', 'fighting'] },
  { id: 63,  name: 'abra',        nameFr: 'Abra',          types: ['psychic'] },
  { id: 64,  name: 'kadabra',     nameFr: 'Kadabra',       types: ['psychic'] },
  { id: 65,  name: 'alakazam',    nameFr: 'Alakazam',      types: ['psychic'] },
  { id: 66,  name: 'machop',      nameFr: 'Machoc',        types: ['fighting'] },
  { id: 67,  name: 'machoke',     nameFr: 'Machopeur',     types: ['fighting'] },
  { id: 68,  name: 'machamp',     nameFr: 'Mackogneur',    types: ['fighting'] },
  { id: 69,  name: 'bellsprout',  nameFr: 'Chétiflor',     types: ['grass', 'poison'] },
  { id: 70,  name: 'weepinbell',  nameFr: 'Boustiflor',    types: ['grass', 'poison'] },
  { id: 71,  name: 'victreebel',  nameFr: 'Empiflor',      types: ['grass', 'poison'] },
  { id: 72,  name: 'tentacool',   nameFr: 'Tentacool',     types: ['water', 'poison'] },
  { id: 73,  name: 'tentacruel',  nameFr: 'Tentacruel',    types: ['water', 'poison'] },
  { id: 74,  name: 'geodude',     nameFr: 'Racaillou',     types: ['rock', 'ground'] },
  { id: 75,  name: 'graveler',    nameFr: 'Gravalanch',    types: ['rock', 'ground'] },
  { id: 76,  name: 'golem',       nameFr: 'Grolem',        types: ['rock', 'ground'] },
  { id: 77,  name: 'ponyta',      nameFr: 'Ponyta',        types: ['fire'] },
  { id: 78,  name: 'rapidash',    nameFr: 'Galopa',        types: ['fire'] },
  { id: 79,  name: 'slowpoke',    nameFr: 'Ramoloss',      types: ['water', 'psychic'] },
  { id: 80,  name: 'slowbro',     nameFr: 'Flagadoss',     types: ['water', 'psychic'] },
  { id: 81,  name: 'magnemite',   nameFr: 'Magnéti',       types: ['electric', 'steel'] },
  { id: 82,  name: 'magneton',    nameFr: 'Magnéton',      types: ['electric', 'steel'] },
  { id: 83,  name: 'farfetchd',   nameFr: 'Canarticho',    types: ['normal', 'flying'] },
  { id: 84,  name: 'doduo',       nameFr: 'Doduo',         types: ['normal', 'flying'] },
  { id: 85,  name: 'dodrio',      nameFr: 'Dodrio',        types: ['normal', 'flying'] },
  { id: 86,  name: 'seel',        nameFr: 'Otaria',        types: ['water'] },
  { id: 87,  name: 'dewgong',     nameFr: 'Lamantine',     types: ['water', 'ice'] },
  { id: 88,  name: 'grimer',      nameFr: 'Tadmorv',       types: ['poison'] },
  { id: 89,  name: 'muk',         nameFr: 'Grotadmorv',    types: ['poison'] },
  { id: 90,  name: 'shellder',    nameFr: 'Kokiyas',       types: ['water'] },
  { id: 91,  name: 'cloyster',    nameFr: 'Crustabri',     types: ['water', 'ice'] },
  { id: 92,  name: 'gastly',      nameFr: 'Fantominus',    types: ['ghost', 'poison'] },
  { id: 93,  name: 'haunter',     nameFr: 'Spectrum',      types: ['ghost', 'poison'] },
  { id: 94,  name: 'gengar',      nameFr: 'Ectoplasma',    types: ['ghost', 'poison'] },
  { id: 95,  name: 'onix',        nameFr: 'Onix',          types: ['rock', 'ground'] },
  { id: 96,  name: 'drowzee',     nameFr: 'Soporifik',     types: ['psychic'] },
  { id: 97,  name: 'hypno',       nameFr: 'Hypnomade',     types: ['psychic'] },
  { id: 98,  name: 'krabby',      nameFr: 'Krabby',        types: ['water'] },
  { id: 99,  name: 'kingler',     nameFr: 'Krabboss',      types: ['water'] },
  { id: 100, name: 'voltorb',     nameFr: 'Voltorbe',      types: ['electric'] },
  { id: 101, name: 'electrode',   nameFr: 'Électrode',     types: ['electric'] },
  { id: 102, name: 'exeggcute',   nameFr: 'Nœunœuf',       types: ['grass', 'psychic'] },
  { id: 103, name: 'exeggutor',   nameFr: 'Noadkoko',      types: ['grass', 'psychic'] },
  { id: 104, name: 'cubone',      nameFr: 'Osselait',      types: ['ground'] },
  { id: 105, name: 'marowak',     nameFr: 'Ossatueur',     types: ['ground'] },
  { id: 106, name: 'hitmonlee',   nameFr: 'Kicklee',       types: ['fighting'] },
  { id: 107, name: 'hitmonchan',  nameFr: 'Tygnon',        types: ['fighting'] },
  { id: 108, name: 'lickitung',   nameFr: 'Excelangue',    types: ['normal'] },
  { id: 109, name: 'koffing',     nameFr: 'Smogo',         types: ['poison'] },
  { id: 110, name: 'weezing',     nameFr: 'Smogogo',       types: ['poison'] },
  { id: 111, name: 'rhyhorn',     nameFr: 'Rhinocorne',    types: ['ground', 'rock'] },
  { id: 112, name: 'rhydon',      nameFr: 'Rhinoféros',    types: ['ground', 'rock'] },
  { id: 113, name: 'chansey',     nameFr: 'Leveinard',     types: ['normal'] },
  { id: 114, name: 'tangela',     nameFr: 'Saquedeneu',    types: ['grass'] },
  { id: 115, name: 'kangaskhan',  nameFr: 'Kangourex',     types: ['normal'] },
  { id: 116, name: 'horsea',      nameFr: 'Hypotrempe',    types: ['water'] },
  { id: 117, name: 'seadra',      nameFr: 'Hypocéan',      types: ['water'] },
  { id: 118, name: 'goldeen',     nameFr: 'Poissirène',    types: ['water'] },
  { id: 119, name: 'seaking',     nameFr: 'Poissoroy',     types: ['water'] },
  { id: 120, name: 'staryu',      nameFr: 'Stari',         types: ['water'] },
  { id: 121, name: 'starmie',     nameFr: 'Staross',       types: ['water', 'psychic'] },
  { id: 122, name: 'mr-mime',     nameFr: 'M. Mime',       types: ['psychic', 'fairy'] },
  { id: 123, name: 'scyther',     nameFr: 'Insécateur',    types: ['bug', 'flying'] },
  { id: 124, name: 'jynx',        nameFr: 'Lippoutou',     types: ['ice', 'psychic'] },
  { id: 125, name: 'electabuzz',  nameFr: 'Élektek',       types: ['electric'] },
  { id: 126, name: 'magmar',      nameFr: 'Magmar',        types: ['fire'] },
  { id: 127, name: 'pinsir',      nameFr: 'Scarabrute',    types: ['bug'] },
  { id: 128, name: 'tauros',      nameFr: 'Tauros',        types: ['normal'] },
  { id: 129, name: 'magikarp',    nameFr: 'Magicarpe',     types: ['water'] },
  { id: 130, name: 'gyarados',    nameFr: 'Léviator',      types: ['water', 'flying'] },
  { id: 131, name: 'lapras',      nameFr: 'Lokhlass',      types: ['water', 'ice'] },
  { id: 132, name: 'ditto',       nameFr: 'Métamorph',     types: ['normal'] },
  { id: 133, name: 'eevee',       nameFr: 'Évoli',         types: ['normal'] },
  { id: 134, name: 'vaporeon',    nameFr: 'Aquali',        types: ['water'] },
  { id: 135, name: 'jolteon',     nameFr: 'Voltali',       types: ['electric'] },
  { id: 136, name: 'flareon',     nameFr: 'Pyroli',        types: ['fire'] },
  { id: 137, name: 'porygon',     nameFr: 'Porygon',       types: ['normal'] },
  { id: 138, name: 'omanyte',     nameFr: 'Amonita',       types: ['rock', 'water'] },
  { id: 139, name: 'omastar',     nameFr: 'Amonistar',     types: ['rock', 'water'] },
  { id: 140, name: 'kabuto',      nameFr: 'Kabuto',        types: ['rock', 'water'] },
  { id: 141, name: 'kabutops',    nameFr: 'Kabutops',      types: ['rock', 'water'] },
  { id: 142, name: 'aerodactyl',  nameFr: 'Ptéra',         types: ['rock', 'flying'] },
  { id: 143, name: 'snorlax',     nameFr: 'Ronflex',       types: ['normal'] },
  { id: 144, name: 'articuno',    nameFr: 'Artikodin',     types: ['ice', 'flying'] },
  { id: 145, name: 'zapdos',      nameFr: 'Électhor',      types: ['electric', 'flying'] },
  { id: 146, name: 'moltres',     nameFr: 'Sulfura',       types: ['fire', 'flying'] },
  { id: 147, name: 'dratini',     nameFr: 'Minidraco',     types: ['dragon'] },
  { id: 148, name: 'dragonair',   nameFr: 'Draco',         types: ['dragon'] },
  { id: 149, name: 'dragonite',   nameFr: 'Dracolosse',    types: ['dragon', 'flying'] },
  { id: 150, name: 'mewtwo',      nameFr: 'Mewtwo',        types: ['psychic'] },
  { id: 151, name: 'mew',         nameFr: 'Mew',           types: ['psychic'] },
];

/**
 * Sélectionne un Pokémon déterministement à partir des scores de types
 * et des indices de réponses de l'utilisateur.
 *
 * Garantit au minimum 151 chemins différents :
 * - Le type primaire détermine le pool principal
 * - Le type secondaire affine le sous-pool
 * - Le hash des réponses sélectionne le Pokémon exact dans ce pool
 */
function selectPokemon(typeScores, answerIndices) {
  // Trier les types par score décroissant
  const sorted = Object.entries(typeScores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);

  // Fallback vers normal si aucun score
  const primaryType   = sorted[0]?.[0] || 'normal';
  const secondaryType = sorted[1]?.[0] || primaryType;

  // 1. Pool avec le type primaire
  let pool = POKEMON.filter(p => p.types.includes(primaryType));

  // 2. Sous-pool avec le type secondaire (si différent et disponible)
  if (secondaryType !== primaryType) {
    const sub = pool.filter(p => p.types.includes(secondaryType));
    if (sub.length > 0) pool = sub;
  }

  // 3. Hash déterministe basé sur les réponses exactes
  const hash = answerIndices.reduce(
    (acc, val, idx) => acc + val * Math.pow(4, idx), 0
  );

  return pool[Math.abs(Math.floor(hash)) % pool.length];
}

module.exports = { POKEMON, selectPokemon };
