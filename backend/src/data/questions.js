/**
 * Quiz de personnalité - 10 questions qui orientent vers un type Pokémon.
 * Chaque option possède un objet `weights` qui attribue des points aux types.
 * Types disponibles : fire, water, grass, electric, psychic, normal, rock,
 *                     ground, flying, poison, ice, fighting, bug, ghost, dragon
 */
const questions = [
  {
    id: 1,
    text: "Quelle ambiance te correspond le mieux ?",
    options: [
      { text: "🏖️ La plage et l'océan",         weights: { water: 3, ice: 1 } },
      { text: "🌲 Une forêt luxuriante",          weights: { grass: 3, bug: 1 } },
      { text: "🌋 Un volcan en activité",          weights: { fire: 3, rock: 1 } },
      { text: "🌄 Une prairie ensoleillée",        weights: { normal: 2, flying: 1 } },
    ],
  },
  {
    id: 2,
    text: "Comment réagis-tu face à un défi ?",
    options: [
      { text: "💪 J'attaque de front !",           weights: { fighting: 3, fire: 1 } },
      { text: "🧠 J'analyse calmement",            weights: { psychic: 3, water: 1 } },
      { text: "🎭 Je cherche une ruse",             weights: { ghost: 2, poison: 2 } },
      { text: "🌿 Je fais confiance à l'instinct", weights: { normal: 2, ground: 1 } },
    ],
  },
  {
    id: 3,
    text: "Quelle couleur te représente le mieux ?",
    options: [
      { text: "💙 Bleu profond",                   weights: { water: 3, ice: 1 } },
      { text: "❤️ Rouge ardent",                   weights: { fire: 3, dragon: 1 } },
      { text: "💚 Vert naturel",                   weights: { grass: 3, poison: 1 } },
      { text: "💛 Jaune électrique",               weights: { electric: 3, psychic: 1 } },
    ],
  },
  {
    id: 4,
    text: "Tu aimes la chaleur ?",
    options: [
      { text: "🔥 J'adore, plus c'est chaud mieux c'est !",    weights: { fire: 3, ground: 1 } },
      { text: "❄️ Non, je préfère le froid polaire",           weights: { ice: 3, water: 1 } },
      { text: "🌸 J'aime les températures douces",             weights: { normal: 2, grass: 1 } },
      { text: "🏔️ Je m'adapte à tout",                        weights: { rock: 2, ground: 1 } },
    ],
  },
  {
    id: 5,
    text: "Dans un groupe, quel est ton rôle ?",
    options: [
      { text: "👑 Le chef qui montre la voie",          weights: { fighting: 2, fire: 2 } },
      { text: "🕵️ Le stratège dans l'ombre",           weights: { psychic: 2, ghost: 2 } },
      { text: "⚡ L'animateur qui met de l'ambiance",   weights: { electric: 2, normal: 1 } },
      { text: "🛡️ Le protecteur du groupe",             weights: { rock: 2, ground: 2 } },
    ],
  },
  {
    id: 6,
    text: "Quel paysage préfères-tu ?",
    options: [
      { text: "☁️ Le ciel et les nuages",              weights: { flying: 3, dragon: 1 } },
      { text: "🕳️ Les grottes souterraines",           weights: { rock: 2, ground: 2 } },
      { text: "🌿 Les marécages mystérieux",           weights: { poison: 2, water: 2 } },
      { text: "🌾 Les plaines infinies",               weights: { normal: 2, ground: 1 } },
    ],
  },
  {
    id: 7,
    text: "Quel super-pouvoir rêves-tu d'avoir ?",
    options: [
      { text: "🔮 Lire dans les pensées",              weights: { psychic: 4 } },
      { text: "🔥 Contrôler le feu",                   weights: { fire: 4 } },
      { text: "🕊️ Voler librement",                   weights: { flying: 3, normal: 1 } },
      { text: "👻 Être invisible",                      weights: { ghost: 4 } },
    ],
  },
  {
    id: 8,
    text: "Comment passes-tu ton temps libre ?",
    options: [
      { text: "🥊 Sport et activité physique",         weights: { fighting: 3, ground: 1 } },
      { text: "📚 Lecture et réflexion",               weights: { psychic: 2, normal: 2 } },
      { text: "🧗 Exploration et aventure",            weights: { rock: 2, flying: 1 } },
      { text: "🌱 Jardinage ou nature",                weights: { grass: 3, bug: 1 } },
    ],
  },
  {
    id: 9,
    text: "Quelle est ta plus grande qualité ?",
    options: [
      { text: "💪 La force et la persévérance",        weights: { fighting: 2, rock: 2 } },
      { text: "💡 L'intelligence et la créativité",    weights: { psychic: 2, electric: 2 } },
      { text: "💖 La gentillesse et l'empathie",       weights: { normal: 2, water: 2 } },
      { text: "⚡ La vitesse et la réactivité",        weights: { electric: 2, flying: 2 } },
    ],
  },
  {
    id: 10,
    text: "Quelle saison préfères-tu ?",
    options: [
      { text: "☀️ L'été brûlant",                     weights: { fire: 2, ground: 1 } },
      { text: "❄️ L'hiver glacial",                   weights: { ice: 3, water: 1 } },
      { text: "🌸 Le printemps fleuri",                weights: { grass: 2, bug: 2 } },
      { text: "🍂 L'automne mystérieux",               weights: { ghost: 2, psychic: 1 } },
    ],
  },
];

module.exports = questions;
