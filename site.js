(function () {
  "use strict";
  // src/gen1Data.ts
  var GEN1_POKEMON = [
  {
    id: 1,
    name: "Bulbasaur",
    japaneseName: "\u30D5\u30B7\u30AE\u30C0\u30CD (Fushigidane)",
    types: ["Grass", "Poison"],
    genus: "Seed Pok\xE9mon",
    flavorText: "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pok\xE9mon.",
    generation: 1,
    height: 0.7,
    weight: 6.9,
    abilities: ["Overgrow", "Chlorophyll"],
    stats: { hp: 45, attack: 49, defense: 49, specialAttack: 65, specialDefense: 65, speed: 45 },
    baseStatTotal: 318
  },
  {
    id: 2,
    name: "Ivysaur",
    japaneseName: "\u30D5\u30B7\u30AE\u30BD\u30A6 (Fushigisou)",
    types: ["Grass", "Poison"],
    genus: "Seed Pok\xE9mon",
    flavorText: "When the bud on its back starts swelling, a sweet aroma wafts to indicate the flowers coming bloom.",
    generation: 1,
    height: 1,
    weight: 13,
    abilities: ["Overgrow", "Chlorophyll"],
    stats: { hp: 60, attack: 62, defense: 63, specialAttack: 80, specialDefense: 80, speed: 60 },
    baseStatTotal: 405
  },
  {
    id: 3,
    name: "Venusaur",
    japaneseName: "\u30D5\u30B7\u30AE\u30D0\u30CA (Fushigibana)",
    types: ["Grass", "Poison"],
    genus: "Seed Pok\xE9mon",
    flavorText: "Its plant blooms when it absorbs solar energy. It stays on the move to seek sunlight across lush valleys.",
    generation: 1,
    height: 2,
    weight: 100,
    abilities: ["Overgrow", "Chlorophyll"],
    stats: { hp: 80, attack: 82, defense: 83, specialAttack: 100, specialDefense: 100, speed: 80 },
    baseStatTotal: 525
  },
  {
    id: 4,
    name: "Charmander",
    japaneseName: "\u30D2\u30C8\u30AB\u30B2 (Hitokage)",
    types: ["Fire"],
    genus: "Lizard Pok\xE9mon",
    flavorText: "The flame on its tail indicates Charizards life force. If it is healthy, the flame burns brightly.",
    generation: 1,
    height: 0.6,
    weight: 8.5,
    abilities: ["Blaze", "Solar Power"],
    stats: { hp: 39, attack: 52, defense: 43, specialAttack: 60, specialDefense: 50, speed: 65 },
    baseStatTotal: 309
  },
  {
    id: 5,
    name: "Charmeleon",
    japaneseName: "\u30EA\u30B6\u30FC\u30C9 (Lizardo)",
    types: ["Fire"],
    genus: "Flame Pok\xE9mon",
    flavorText: "When it swings its burning tail, it elevates the temperature around it to unbearably high levels.",
    generation: 1,
    height: 1.1,
    weight: 19,
    abilities: ["Blaze", "Solar Power"],
    stats: { hp: 58, attack: 64, defense: 58, specialAttack: 80, specialDefense: 65, speed: 80 },
    baseStatTotal: 405
  },
  {
    id: 6,
    name: "Charizard",
    japaneseName: "\u30EA\u30B6\u30FC\u30C9\u30F3 (Lizardon)",
    types: ["Fire", "Flying"],
    genus: "Flame Pok\xE9mon",
    flavorText: "It spits fire that is hot enough to melt boulders. It is known to cause forest fires unintentionally.",
    generation: 1,
    height: 1.7,
    weight: 90.5,
    abilities: ["Blaze", "Solar Power"],
    stats: { hp: 78, attack: 84, defense: 78, specialAttack: 109, specialDefense: 85, speed: 100 },
    baseStatTotal: 534
  },
  {
    id: 7,
    name: "Squirtle",
    japaneseName: "\u30BC\u30CB\u30AC\u30E1 (Zenigame)",
    types: ["Water"],
    genus: "Tiny Turtle Pok\xE9mon",
    flavorText: "After birth, its back swells and hardens into a shell. Powerfully sprays foam from its mouth.",
    generation: 1,
    height: 0.5,
    weight: 9,
    abilities: ["Torrent", "Rain Dish"],
    stats: { hp: 44, attack: 48, defense: 65, specialAttack: 50, specialDefense: 64, speed: 43 },
    baseStatTotal: 314
  },
  {
    id: 8,
    name: "Wartortle",
    japaneseName: "\u30AB\u30E1\u30FC\u30EB (Kameil)",
    types: ["Water"],
    genus: "Turtle Pok\xE9mon",
    flavorText: "It is recognized by its large, furry tail. Its shell is tough and scratch-resistant.",
    generation: 1,
    height: 1,
    weight: 22.5,
    abilities: ["Torrent", "Rain Dish"],
    stats: { hp: 59, attack: 63, defense: 80, specialAttack: 65, specialDefense: 80, speed: 58 },
    baseStatTotal: 405
  },
  {
    id: 9,
    name: "Blastoise",
    japaneseName: "\u30AB\u30E1\u30C3\u30AF\u30B9 (Kamex)",
    types: ["Water"],
    genus: "Shellfish Pok\xE9mon",
    flavorText: "A brutal Pok\xE9mon with pressurized water jets on its shell. They are used for high speed tackles.",
    generation: 1,
    height: 1.6,
    weight: 85.5,
    abilities: ["Torrent", "Rain Dish"],
    stats: { hp: 79, attack: 83, defense: 100, specialAttack: 85, specialDefense: 105, speed: 78 },
    baseStatTotal: 530
  },
  {
    id: 10,
    name: "Caterpie",
    japaneseName: "\u30AD\u30E3\u30BF\u30D4\u30FC (Caterpie)",
    types: ["Bug"],
    genus: "Worm Pok\xE9mon",
    flavorText: "Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls.",
    generation: 1,
    height: 0.3,
    weight: 2.9,
    abilities: ["Shield Dust", "Run Away"],
    stats: { hp: 45, attack: 30, defense: 35, specialAttack: 20, specialDefense: 20, speed: 45 },
    baseStatTotal: 195
  },
  {
    id: 11,
    name: "Metapod",
    japaneseName: "\u30C8\u30E9\u30F3\u30BB\u30EB (Trancell)",
    types: ["Bug"],
    genus: "Cocoon Pok\xE9mon",
    flavorText: "This Pok\xE9mon is vulnerable to attack while its shell is soft, exposing its weak and tender body.",
    generation: 1,
    height: 0.7,
    weight: 9.9,
    abilities: ["Shed Skin"],
    stats: { hp: 50, attack: 20, defense: 55, specialAttack: 25, specialDefense: 25, speed: 30 },
    baseStatTotal: 205
  },
  {
    id: 12,
    name: "Butterfree",
    japaneseName: "\u30D0\u30BF\u30D5\u30EA\u30FC (Butterfree)",
    types: ["Bug", "Flying"],
    genus: "Butterfly Pok\xE9mon",
    flavorText: "In battle, it flaps its wings at high speed to release highly toxic dust into the air.",
    generation: 1,
    height: 1.1,
    weight: 32,
    abilities: ["Compound Eyes", "Tinted Lens"],
    stats: { hp: 60, attack: 45, defense: 50, specialAttack: 90, specialDefense: 80, speed: 70 },
    baseStatTotal: 395
  },
  {
    id: 13,
    name: "Weedle",
    japaneseName: "\u30D3\u30FC\u30C9\u30EB (Beedle)",
    types: ["Bug", "Poison"],
    genus: "Hairy Bug Pok\xE9mon",
    flavorText: "Often found in forests, eating leaves. It has a sharp venomous stinger on its head.",
    generation: 1,
    height: 0.3,
    weight: 3.2,
    abilities: ["Shield Dust", "Run Away"],
    stats: { hp: 40, attack: 35, defense: 30, specialAttack: 20, specialDefense: 20, speed: 50 },
    baseStatTotal: 195
  },
  {
    id: 14,
    name: "Kakuna",
    japaneseName: "\u30B3\u30AF\u30FC\u30F3 (Cocoon)",
    types: ["Bug", "Poison"],
    genus: "Cocoon Pok\xE9mon",
    flavorText: "Almost incapable of moving, this Pok\xE9mon can only harden its shell to protect itself from predators.",
    generation: 1,
    height: 0.6,
    weight: 10,
    abilities: ["Shed Skin"],
    stats: { hp: 45, attack: 25, defense: 50, specialAttack: 25, specialDefense: 25, speed: 35 },
    baseStatTotal: 205
  },
  {
    id: 15,
    name: "Beedrill",
    japaneseName: "\u30B9\u30D4\u30A2\u30FC (Spear)",
    types: ["Bug", "Poison"],
    genus: "Poison Bee Pok\xE9mon",
    flavorText: "It flies at high speed and attacks using large, venomous stingers on its forelegs and tail.",
    generation: 1,
    height: 1,
    weight: 29.5,
    abilities: ["Swarm", "Sniper"],
    stats: { hp: 65, attack: 90, defense: 40, specialAttack: 45, specialDefense: 80, speed: 75 },
    baseStatTotal: 395
  },
  {
    id: 16,
    name: "Pidgey",
    japaneseName: "\u30DD\u30C3\u30DD (Poppo)",
    types: ["Normal", "Flying"],
    genus: "Tiny Bird Pok\xE9mon",
    flavorText: "A common sight in forests and woods. It flaps its wings at ground level to kick up blinding sand.",
    generation: 1,
    height: 0.3,
    weight: 1.8,
    abilities: ["Keen Eye", "Tangled Feet"],
    stats: { hp: 40, attack: 45, defense: 40, specialAttack: 35, specialDefense: 35, speed: 56 },
    baseStatTotal: 251
  },
  {
    id: 17,
    name: "Pidgeotto",
    japaneseName: "\u30D4\u30B8\u30E7\u30F3 (Pigeon)",
    types: ["Normal", "Flying"],
    genus: "Bird Pok\xE9mon",
    flavorText: "Very protective of its sprawling territorial area, this Pok\xE9mon will fiercely peck at any intruder.",
    generation: 1,
    height: 1.1,
    weight: 30,
    abilities: ["Keen Eye", "Tangled Feet"],
    stats: { hp: 63, attack: 60, defense: 55, specialAttack: 50, specialDefense: 50, speed: 71 },
    baseStatTotal: 349
  },
  {
    id: 18,
    name: "Pidgeot",
    japaneseName: "\u30D4\u30B8\u30E7\u30C3\u30C8 (Pigeot)",
    types: ["Normal", "Flying"],
    genus: "Bird Pok\xE9mon",
    flavorText: "When hunting, it skims the surface of water at high speed to pick off unwitting prey such as Magikarp.",
    generation: 1,
    height: 1.5,
    weight: 39.5,
    abilities: ["Keen Eye", "Tangled Feet"],
    stats: { hp: 83, attack: 80, defense: 75, specialAttack: 70, specialDefense: 70, speed: 101 },
    baseStatTotal: 479
  },
  {
    id: 19,
    name: "Rattata",
    japaneseName: "\u30B3\u30E9\u30C3\u30BF (Koratta)",
    types: ["Normal"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "Bites anything when it attacks. Small and very quick, it is a common sight in many places.",
    generation: 1,
    height: 0.3,
    weight: 3.5,
    abilities: ["Run Away", "Guts"],
    stats: { hp: 30, attack: 56, defense: 35, specialAttack: 25, specialDefense: 35, speed: 72 },
    baseStatTotal: 253
  },
  {
    id: 20,
    name: "Raticate",
    japaneseName: "\u30E9\u30C3\u30BF (Ratta)",
    types: ["Normal"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "It uses its whisker to maintain its balance. It apparently slows down if they are cut off.",
    generation: 1,
    height: 0.7,
    weight: 18.5,
    abilities: ["Run Away", "Guts"],
    stats: { hp: 55, attack: 81, defense: 60, specialAttack: 50, specialDefense: 70, speed: 97 },
    baseStatTotal: 413
  },
  {
    id: 21,
    name: "Spearow",
    japaneseName: "\u30AA\u30CB\u30B9\u30BA\u30E1 (Onisuzume)",
    types: ["Normal", "Flying"],
    genus: "Tiny Bird Pok\xE9mon",
    flavorText: "Eats bugs in grassy areas. It has to flap its short wings at high speed to stay airborne.",
    generation: 1,
    height: 0.3,
    weight: 2,
    abilities: ["Keen Eye", "Sniper"],
    stats: { hp: 40, attack: 60, defense: 30, specialAttack: 31, specialDefense: 31, speed: 70 },
    baseStatTotal: 262
  },
  {
    id: 22,
    name: "Fearow",
    japaneseName: "\u30AA\u30CB\u30C9\u30EA\u30EB (Onidrill)",
    types: ["Normal", "Flying"],
    genus: "Beak Pok\xE9mon",
    flavorText: "With its huge and magnificent wings, it can keep aloft without ever having to land for rest.",
    generation: 1,
    height: 1.2,
    weight: 38,
    abilities: ["Keen Eye", "Sniper"],
    stats: { hp: 65, attack: 90, defense: 65, specialAttack: 61, specialDefense: 61, speed: 100 },
    baseStatTotal: 442
  },
  {
    id: 23,
    name: "Ekans",
    japaneseName: "\u30A2\u30FC\u30DC (Arbo)",
    types: ["Poison"],
    genus: "Snake Pok\xE9mon",
    flavorText: "Moves silently and stealthily. Eats the eggs of birds, such as Pidgey and Spearow, whole.",
    generation: 1,
    height: 2,
    weight: 6.9,
    abilities: ["Intimidate", "Shed Skin"],
    stats: { hp: 35, attack: 60, defense: 44, specialAttack: 40, specialDefense: 54, speed: 55 },
    baseStatTotal: 288
  },
  {
    id: 24,
    name: "Arbok",
    japaneseName: "\u30A2\u30FC\u30DC\u30C3\u30AF (Arbok)",
    types: ["Poison"],
    genus: "Cobra Pok\xE9mon",
    flavorText: "It is rumored that the ferocious warning markings on its belly differ from region to region.",
    generation: 1,
    height: 3.5,
    weight: 65,
    abilities: ["Intimidate", "Shed Skin"],
    stats: { hp: 60, attack: 95, defense: 69, specialAttack: 65, specialDefense: 79, speed: 80 },
    baseStatTotal: 448
  },
  {
    id: 25,
    name: "Pikachu",
    japaneseName: "\u30D4\u30AB\u30C1\u30E5\u30A6 (Pikachu)",
    types: ["Electric"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "When several of these Pok\xE9mon gather, their electricity could build and cause lightning storms.",
    generation: 1,
    height: 0.4,
    weight: 6,
    abilities: ["Static", "Lightning Rod"],
    stats: { hp: 35, attack: 55, defense: 40, specialAttack: 50, specialDefense: 50, speed: 90 },
    baseStatTotal: 320
  },
  {
    id: 26,
    name: "Raichu",
    japaneseName: "\u30E9\u30A4\u30C1\u30E5\u30A6 (Raichu)",
    types: ["Electric"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "Its long tail serves as a ground to protect itself from its own high voltage power.",
    generation: 1,
    height: 0.8,
    weight: 30,
    abilities: ["Static", "Lightning Rod"],
    stats: { hp: 60, attack: 90, defense: 55, specialAttack: 90, specialDefense: 80, speed: 110 },
    baseStatTotal: 485
  },
  {
    id: 27,
    name: "Sandshrew",
    japaneseName: "\u30B5\u30F3\u30C9 (Sand)",
    types: ["Ground"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "Burrows deep underground in arid locations far from water. It only emerges to hunt for food.",
    generation: 1,
    height: 0.6,
    weight: 12,
    abilities: ["Sand Veil", "Sand Rush"],
    stats: { hp: 50, attack: 75, defense: 85, specialAttack: 20, specialDefense: 30, speed: 40 },
    baseStatTotal: 300
  },
  {
    id: 28,
    name: "Sandslash",
    japaneseName: "\u30B5\u30F3\u30C9\u30D1\u30F3 (Sandpan)",
    types: ["Ground"],
    genus: "Mouse Pok\xE9mon",
    flavorText: "Curls up into a spiny ball when threatened. It can roll while curled up to attack or escape.",
    generation: 1,
    height: 1,
    weight: 29.5,
    abilities: ["Sand Veil", "Sand Rush"],
    stats: { hp: 75, attack: 100, defense: 110, specialAttack: 45, specialDefense: 55, speed: 65 },
    baseStatTotal: 450
  },
  {
    id: 29,
    name: "Nidoran\u2640",
    japaneseName: "\u30CB\u30C9\u30E9\u30F3\u2640 (Nidoran Female)",
    types: ["Poison"],
    genus: "Poison Pin Pok\xE9mon",
    flavorText: "Although small, its venomous barbs render this Pok\xE9mon dangerous. The female has smaller horns.",
    generation: 1,
    height: 0.4,
    weight: 7,
    abilities: ["Poison Point", "Rivalry"],
    stats: { hp: 55, attack: 47, defense: 52, specialAttack: 40, specialDefense: 40, speed: 41 },
    baseStatTotal: 275
  },
  {
    id: 30,
    name: "Nidorina",
    japaneseName: "\u30CB\u30C9\u30EA\u30FC\u30CA (Nidorina)",
    types: ["Poison"],
    genus: "Poison Pin Pok\xE9mon",
    flavorText: "The female\u2019s horn develops slowly. Prefers physical attacks such as clawing and biting.",
    generation: 1,
    height: 0.8,
    weight: 20,
    abilities: ["Poison Point", "Rivalry"],
    stats: { hp: 70, attack: 62, defense: 67, specialAttack: 55, specialDefense: 55, speed: 56 },
    baseStatTotal: 365
  },
  {
    id: 31,
    name: "Nidoqueen",
    japaneseName: "\u30CB\u30C9\u30AF\u30A4\u30F3 (Nidoqueen)",
    types: ["Poison", "Ground"],
    genus: "Drill Pok\xE9mon",
    flavorText: "Its hard scales provide strong protection. It uses its hefty bulk to execute powerful moves.",
    generation: 1,
    height: 1.3,
    weight: 60,
    abilities: ["Poison Point", "Sheer Force"],
    stats: { hp: 90, attack: 92, defense: 87, specialAttack: 75, specialDefense: 85, speed: 76 },
    baseStatTotal: 505
  },
  {
    id: 32,
    name: "Nidoran\u2642",
    japaneseName: "\u30CB\u30C9\u30E9\u30F3\u2642 (Nidoran Male)",
    types: ["Poison"],
    genus: "Poison Pin Pok\xE9mon",
    flavorText: "Stiffens its ears to rove for danger. The larger its horns, the more powerful its secreted venom.",
    generation: 1,
    height: 0.5,
    weight: 9,
    abilities: ["Poison Point", "Rivalry"],
    stats: { hp: 46, attack: 57, defense: 40, specialAttack: 40, specialDefense: 40, speed: 50 },
    baseStatTotal: 273
  },
  {
    id: 33,
    name: "Nidorino",
    japaneseName: "\u30CB\u30C9\u30EA\u30FC\u30CE (Nidorino)",
    types: ["Poison"],
    genus: "Poison Pin Pok\xE9mon",
    flavorText: "An aggressive Pok\xE9mon that is quick to attack. The horn on its head secretes a powerful venom.",
    generation: 1,
    height: 0.9,
    weight: 19.5,
    abilities: ["Poison Point", "Rivalry"],
    stats: { hp: 61, attack: 72, defense: 57, specialAttack: 55, specialDefense: 55, speed: 65 },
    baseStatTotal: 365
  },
  {
    id: 34,
    name: "Nidoking",
    japaneseName: "\u30CB\u30C9\u30AD\u30F3\u30B0 (Nidoking)",
    types: ["Poison", "Ground"],
    genus: "Drill Pok\xE9mon",
    flavorText: "It uses its powerful tail in battle to smash, constrict, then break the prey\u2019s bones.",
    generation: 1,
    height: 1.4,
    weight: 62,
    abilities: ["Poison Point", "Sheer Force"],
    stats: { hp: 81, attack: 102, defense: 77, specialAttack: 85, specialDefense: 75, speed: 85 },
    baseStatTotal: 505
  },
  {
    id: 35,
    name: "Clefairy",
    japaneseName: "\u30D4\u30C3\u30D4 (Pippi)",
    types: ["Fairy"],
    genus: "Fairy Pok\xE9mon",
    flavorText: "Its magical and cute appeal has many admirers. It is considered rare and found in few areas.",
    generation: 1,
    height: 0.6,
    weight: 7.5,
    abilities: ["Cute Charm", "Magic Guard"],
    stats: { hp: 70, attack: 45, defense: 48, specialAttack: 60, specialDefense: 65, speed: 35 },
    baseStatTotal: 323
  },
  {
    id: 36,
    name: "Clefable",
    japaneseName: "\u30D4\u30AF\u30B7\u30FC (Pixy)",
    types: ["Fairy"],
    genus: "Fairy Pok\xE9mon",
    flavorText: "A timid fairy Pok\xE9mon that is rarely seen. It will run and hide the moment it senses people.",
    generation: 1,
    height: 1.3,
    weight: 40,
    abilities: ["Cute Charm", "Magic Guard", "Unaware"],
    stats: { hp: 95, attack: 70, defense: 73, specialAttack: 95, specialDefense: 90, speed: 60 },
    baseStatTotal: 483
  },
  {
    id: 37,
    name: "Vulpix",
    japaneseName: "\u30ED\u30B3\u30F3 (Rokon)",
    types: ["Fire"],
    genus: "Fox Pok\xE9mon",
    flavorText: "At the time of birth, it has just one tail. The tail separates from tips as it grows older.",
    generation: 1,
    height: 0.6,
    weight: 9.9,
    abilities: ["Flash Fire", "Drought"],
    stats: { hp: 38, attack: 41, defense: 40, specialAttack: 50, specialDefense: 65, speed: 65 },
    baseStatTotal: 299
  },
  {
    id: 38,
    name: "Ninetales",
    japaneseName: "\u30AD\u30E5\u30A6\u30B3\u30F3 (Kyukon)",
    types: ["Fire"],
    genus: "Fox Pok\xE9mon",
    flavorText: "Very smart and very vengeful. Grabbing one of its many tails could result in a 1000-year curse.",
    generation: 1,
    height: 1.1,
    weight: 19.9,
    abilities: ["Flash Fire", "Drought"],
    stats: { hp: 73, attack: 76, defense: 75, specialAttack: 81, specialDefense: 100, speed: 100 },
    baseStatTotal: 505
  },
  {
    id: 39,
    name: "Jigglypuff",
    japaneseName: "\u30D7\u30EA\u30F3 (Purin)",
    types: ["Normal", "Fairy"],
    genus: "Balloon Pok\xE9mon",
    flavorText: "When its huge eyes light up, it sings a mysteriously soothing melody that puts its enemies to sleep.",
    generation: 1,
    height: 0.5,
    weight: 5.5,
    abilities: ["Cute Charm", "Competitive"],
    stats: { hp: 115, attack: 45, defense: 20, specialAttack: 45, specialDefense: 25, speed: 20 },
    baseStatTotal: 270
  },
  {
    id: 40,
    name: "Wigglytuff",
    japaneseName: "\u30D7\u30AF\u30EA\u30F3 (Pukurin)",
    types: ["Normal", "Fairy"],
    genus: "Balloon Pok\xE9mon",
    flavorText: "The body is soft and rubbery. When angered, it will suck in air and inflate itself to an enormous size.",
    generation: 1,
    height: 1,
    weight: 12,
    abilities: ["Cute Charm", "Competitive"],
    stats: { hp: 140, attack: 70, defense: 45, specialAttack: 85, specialDefense: 50, speed: 45 },
    baseStatTotal: 435
  },
  {
    id: 41,
    name: "Zubat",
    japaneseName: "\u30BA\u30D0\u30C3\u30C8 (Zubat)",
    types: ["Poison", "Flying"],
    genus: "Bat Pok\xE9mon",
    flavorText: "Forms colonies in perpetually dark places. Uses ultrasonic waves to identify and approach targets.",
    generation: 1,
    height: 0.8,
    weight: 7.5,
    abilities: ["Inner Focus", "Infiltrator"],
    stats: { hp: 40, attack: 45, defense: 35, specialAttack: 30, specialDefense: 40, speed: 55 },
    baseStatTotal: 245
  },
  {
    id: 42,
    name: "Golbat",
    japaneseName: "\u30B4\u30EB\u30D0\u30C3\u30C8 (Golbat)",
    types: ["Poison", "Flying"],
    genus: "Bat Pok\xE9mon",
    flavorText: "Once it bites, it will not stop draining energy even if it gets too heavy to fly.",
    generation: 1,
    height: 1.6,
    weight: 55,
    abilities: ["Inner Focus", "Infiltrator"],
    stats: { hp: 75, attack: 80, defense: 70, specialAttack: 65, specialDefense: 75, speed: 90 },
    baseStatTotal: 455
  },
  {
    id: 43,
    name: "Oddish",
    japaneseName: "\u30CA\u30BE\u30CE\u30AF\u30B5 (Nazonokusa)",
    types: ["Grass", "Poison"],
    genus: "Weed Pok\xE9mon",
    flavorText: "During the day, it keeps its face buried in the ground. At night, it wanders around sowing its seeds.",
    generation: 1,
    height: 0.5,
    weight: 5.4,
    abilities: ["Chlorophyll", "Run Away"],
    stats: { hp: 45, attack: 50, defense: 55, specialAttack: 75, specialDefense: 65, speed: 30 },
    baseStatTotal: 320
  },
  {
    id: 44,
    name: "Gloom",
    japaneseName: "\u30AF\u30B5\u30A4\u30CF\u30CA (Kusaihana)",
    types: ["Grass", "Poison"],
    genus: "Weed Pok\xE9mon",
    flavorText: "The fluid that oozes from its mouth isn\u2019t drool. It is a nectar that is used to attract prey.",
    generation: 1,
    height: 0.8,
    weight: 8.6,
    abilities: ["Chlorophyll", "Stench"],
    stats: { hp: 60, attack: 65, defense: 70, specialAttack: 85, specialDefense: 75, speed: 40 },
    baseStatTotal: 395
  },
  {
    id: 45,
    name: "Vileplume",
    japaneseName: "\u30E9\u30D5\u30EC\u30B7\u30A2 (Ruffresia)",
    types: ["Grass", "Poison"],
    genus: "Flower Pok\xE9mon",
    flavorText: "It has the world\u2019s largest petals. With every step, the flower petals shake out heavy clouds of toxic pollen.",
    generation: 1,
    height: 1.2,
    weight: 18.6,
    abilities: ["Chlorophyll", "Effect Spore"],
    stats: { hp: 75, attack: 80, defense: 85, specialAttack: 110, specialDefense: 90, speed: 50 },
    baseStatTotal: 490
  },
  {
    id: 46,
    name: "Paras",
    japaneseName: "\u30D1\u30E9\u30B9 (Paras)",
    types: ["Bug", "Grass"],
    genus: "Mushroom Pok\xE9mon",
    flavorText: "Burrows to suck tree roots. The mushrooms on its back grow by drawing nutrients from the bug host.",
    generation: 1,
    height: 0.3,
    weight: 5.4,
    abilities: ["Effect Spore", "Dry Skin"],
    stats: { hp: 35, attack: 70, defense: 55, specialAttack: 45, specialDefense: 55, speed: 25 },
    baseStatTotal: 285
  },
  {
    id: 47,
    name: "Parasect",
    japaneseName: "\u30D1\u30E9\u30BB\u30AF\u30C8 (Parasect)",
    types: ["Bug", "Grass"],
    genus: "Mushroom Pok\xE9mon",
    flavorText: "A host-parasite pair in which the mushroom has taken over the bug host. Prefers damp places.",
    generation: 1,
    height: 1,
    weight: 29.5,
    abilities: ["Effect Spore", "Dry Skin"],
    stats: { hp: 60, attack: 95, defense: 80, specialAttack: 60, specialDefense: 80, speed: 30 },
    baseStatTotal: 405
  },
  {
    id: 48,
    name: "Venonat",
    japaneseName: "\u30B3\u30F3\u30D1\u30F3 (Kongpang)",
    types: ["Bug", "Poison"],
    genus: "Insect Pok\xE9mon",
    flavorText: "Lives in the shadows of tall trees where it eats insects. It is attracted by light at night.",
    generation: 1,
    height: 1,
    weight: 30,
    abilities: ["Compound Eyes", "Tinted Lens"],
    stats: { hp: 60, attack: 55, defense: 50, specialAttack: 40, specialDefense: 55, speed: 45 },
    baseStatTotal: 305
  },
  {
    id: 49,
    name: "Venomoth",
    japaneseName: "\u30E2\u30EB\u30D5\u30A9\u30F3 (Morphon)",
    types: ["Bug", "Poison"],
    genus: "Poison Moth Pok\xE9mon",
    flavorText: "The dust-like scales covering its wings are color-coded to indicate the kinds of poison it has.",
    generation: 1,
    height: 1.5,
    weight: 12.5,
    abilities: ["Shield Dust", "Tinted Lens", "Wonder Skin"],
    stats: { hp: 70, attack: 65, defense: 60, specialAttack: 90, specialDefense: 75, speed: 90 },
    baseStatTotal: 450
  },
  {
    id: 50,
    name: "Diglett",
    japaneseName: "\u30C7\u30A3\u30B0\u30C0 (Digda)",
    types: ["Ground"],
    genus: "Mole Pok\xE9mon",
    flavorText: "Lives about one yard underground where it feeds on plant roots. It sometimes appears above ground.",
    generation: 1,
    height: 0.2,
    weight: 0.8,
    abilities: ["Sand Veil", "Arena Trap"],
    stats: { hp: 10, attack: 55, defense: 25, specialAttack: 35, specialDefense: 45, speed: 95 },
    baseStatTotal: 265
  },
  {
    id: 51,
    name: "Dugtrio",
    japaneseName: "\u30C0\u30B0\u30C8\u30EA\u30AA (Dugtrio)",
    types: ["Ground"],
    genus: "Mole Pok\xE9mon",
    flavorText: "A team of Diglett triplets. It triggers huge earthquakes by burrowing 60 miles underground.",
    generation: 1,
    height: 0.7,
    weight: 33.3,
    abilities: ["Sand Veil", "Arena Trap"],
    stats: { hp: 35, attack: 100, defense: 50, specialAttack: 50, specialDefense: 70, speed: 120 },
    baseStatTotal: 425
  },
  {
    id: 52,
    name: "Meowth",
    japaneseName: "\u30CB\u30E3\u30FC\u30B9 (Nyarth)",
    types: ["Normal"],
    genus: "Scratch Cat Pok\xE9mon",
    flavorText: "Adores circular objects. It wanders the streets on a nightly basis to look for dropped loose change.",
    generation: 1,
    height: 0.4,
    weight: 4.2,
    abilities: ["Pickup", "Technician"],
    stats: { hp: 40, attack: 45, defense: 35, specialAttack: 40, specialDefense: 40, speed: 90 },
    baseStatTotal: 290
  },
  {
    id: 53,
    name: "Persian",
    japaneseName: "\u30DA\u30EB\u30B7\u30A2\u30F3 (Persian)",
    types: ["Normal"],
    genus: "Classy Cat Pok\xE9mon",
    flavorText: "Although its fur has many admirers, it is tough to raise as a pet because of its fickle meanness.",
    generation: 1,
    height: 1,
    weight: 32,
    abilities: ["Limber", "Technician"],
    stats: { hp: 65, attack: 70, defense: 60, specialAttack: 65, specialDefense: 65, speed: 115 },
    baseStatTotal: 440
  },
  {
    id: 54,
    name: "Psyduck",
    japaneseName: "\u30B3\u30C0\u30C3\u30AF (Koduck)",
    types: ["Water"],
    genus: "Duck Pok\xE9mon",
    flavorText: "While lulling its enemies with its vacant look, this wily Pok\xE9mon will use psychokinetic powers.",
    generation: 1,
    height: 0.8,
    weight: 19.6,
    abilities: ["Damp", "Cloud Nine"],
    stats: { hp: 50, attack: 52, defense: 48, specialAttack: 65, specialDefense: 50, speed: 55 },
    baseStatTotal: 320
  },
  {
    id: 55,
    name: "Golduck",
    japaneseName: "\u30B4\u30EB\u30C0\u30C3\u30AF (Golduck)",
    types: ["Water"],
    genus: "Duck Pok\xE9mon",
    flavorText: "Often seen swimming elegantly by lake shores. It is often mistaken for the Japanese monster, Kappa.",
    generation: 1,
    height: 1.7,
    weight: 76.6,
    abilities: ["Damp", "Cloud Nine"],
    stats: { hp: 80, attack: 82, defense: 78, specialAttack: 95, specialDefense: 80, speed: 85 },
    baseStatTotal: 500
  },
  {
    id: 56,
    name: "Mankey",
    japaneseName: "\u30DE\u30F3\u30AD\u30FC (Mankey)",
    types: ["Fighting"],
    genus: "Pig Monkey Pok\xE9mon",
    flavorText: "Extremely quick to anger. It could be docile one moment then thrashing away the next instant.",
    generation: 1,
    height: 0.5,
    weight: 28,
    abilities: ["Vital Spirit", "Anger Point"],
    stats: { hp: 40, attack: 80, defense: 35, specialAttack: 35, specialDefense: 45, speed: 70 },
    baseStatTotal: 305
  },
  {
    id: 57,
    name: "Primeape",
    japaneseName: "\u30AA\u30B3\u30EA\u30B6\u30EB (Okorizaru)",
    types: ["Fighting"],
    genus: "Pig Monkey Pok\xE9mon",
    flavorText: "Always furious and tenacious to boot. It will not abandon chasing its quarry until it is caught.",
    generation: 1,
    height: 1,
    weight: 32,
    abilities: ["Vital Spirit", "Anger Point"],
    stats: { hp: 65, attack: 105, defense: 60, specialAttack: 60, specialDefense: 70, speed: 95 },
    baseStatTotal: 455
  },
  {
    id: 58,
    name: "Growlithe",
    japaneseName: "\u30AC\u30FC\u30C7\u30A3 (Gardie)",
    types: ["Fire"],
    genus: "Puppy Pok\xE9mon",
    flavorText: "Very protective of its territory. It will bark and bite to repel intruders from its space.",
    generation: 1,
    height: 0.7,
    weight: 19,
    abilities: ["Intimidate", "Flash Fire"],
    stats: { hp: 55, attack: 70, defense: 45, specialAttack: 70, specialDefense: 50, speed: 60 },
    baseStatTotal: 350
  },
  {
    id: 59,
    name: "Arcanine",
    japaneseName: "\u30A6\u30A4\u30F3\u30C7\u30A3 (Windie)",
    types: ["Fire"],
    genus: "Legendary Pok\xE9mon",
    flavorText: "A Pok\xE9mon that has long been admired for its beauty. It runs gracefully as if on wings of flame.",
    generation: 1,
    height: 1.9,
    weight: 155,
    abilities: ["Intimidate", "Flash Fire"],
    stats: { hp: 90, attack: 110, defense: 80, specialAttack: 100, specialDefense: 80, speed: 95 },
    baseStatTotal: 555
  },
  {
    id: 60,
    name: "Poliwag",
    japaneseName: "\u30CB\u30E7\u30ED\u30E2 (Nyoromo)",
    types: ["Water"],
    genus: "Tadpole Pok\xE9mon",
    flavorText: "Its newly grown legs prevent it from running. It appears to prefer swimming than trying to stand.",
    generation: 1,
    height: 0.6,
    weight: 12.4,
    abilities: ["Water Absorb", "Damp"],
    stats: { hp: 40, attack: 50, defense: 40, specialAttack: 40, specialDefense: 40, speed: 90 },
    baseStatTotal: 300
  },
  {
    id: 61,
    name: "Poliwhirl",
    japaneseName: "\u30CB\u30E7\u30ED\u30BE (Nyorozo)",
    types: ["Water"],
    genus: "Tadpole Pok\xE9mon",
    flavorText: "Capable of living in or out of water. When out of water, it sweats to keep its body slimy.",
    generation: 1,
    height: 1,
    weight: 20,
    abilities: ["Water Absorb", "Damp"],
    stats: { hp: 65, attack: 65, defense: 65, specialAttack: 50, specialDefense: 50, speed: 90 },
    baseStatTotal: 385
  },
  {
    id: 62,
    name: "Poliwrath",
    japaneseName: "\u30CB\u30E7\u30ED\u30DC\u30F3 (Nyorobon)",
    types: ["Water", "Fighting"],
    genus: "Tadpole Pok\xE9mon",
    flavorText: "An adept swimmer at both the front crawl and breaststroke. Easily overtakes the best human swimmers.",
    generation: 1,
    height: 1.3,
    weight: 54,
    abilities: ["Water Absorb", "Damp"],
    stats: { hp: 90, attack: 95, defense: 95, specialAttack: 70, specialDefense: 90, speed: 70 },
    baseStatTotal: 510
  },
  {
    id: 63,
    name: "Abra",
    japaneseName: "\u30B1\u30FC\u30B7\u30A3 (Casey)",
    types: ["Psychic"],
    genus: "Psi Pok\xE9mon",
    flavorText: "Using its ability to read minds, it will identify impending danger and Teleport to safety.",
    generation: 1,
    height: 0.9,
    weight: 19.5,
    abilities: ["Synchronize", "Inner Focus"],
    stats: { hp: 25, attack: 20, defense: 15, specialAttack: 105, specialDefense: 55, speed: 90 },
    baseStatTotal: 310
  },
  {
    id: 64,
    name: "Kadabra",
    japaneseName: "\u30E6\u30F3\u30B2\u30E9\u30FC (Yungeller)",
    types: ["Psychic"],
    genus: "Psi Pok\xE9mon",
    flavorText: "It emits special alpha waves from its body that induce headaches just by being in its proximity.",
    generation: 1,
    height: 1.3,
    weight: 56.5,
    abilities: ["Synchronize", "Inner Focus"],
    stats: { hp: 40, attack: 35, defense: 30, specialAttack: 120, specialDefense: 70, speed: 105 },
    baseStatTotal: 400
  },
  {
    id: 65,
    name: "Alakazam",
    japaneseName: "\u30D5\u30FC\u30C7\u30A3\u30F3 (Foodin)",
    types: ["Psychic"],
    genus: "Psi Pok\xE9mon",
    flavorText: "Its brain cells multiply continually until it dies. As a result, it remembers everything that has ever happened.",
    generation: 1,
    height: 1.5,
    weight: 48,
    abilities: ["Synchronize", "Inner Focus", "Magic Guard"],
    stats: { hp: 55, attack: 50, defense: 45, specialAttack: 135, specialDefense: 95, speed: 120 },
    baseStatTotal: 500
  },
  {
    id: 66,
    name: "Machop",
    japaneseName: "\u30EF\u30F3\u30EA\u30AD\u30FC (Wanriky)",
    types: ["Fighting"],
    genus: "Superpower Pok\xE9mon",
    flavorText: "Loves to build its muscles. It trains in all styles of martial arts to become even stronger.",
    generation: 1,
    height: 0.8,
    weight: 19.5,
    abilities: ["Guts", "No Guard"],
    stats: { hp: 70, attack: 80, defense: 50, specialAttack: 35, specialDefense: 35, speed: 35 },
    baseStatTotal: 305
  },
  {
    id: 67,
    name: "Machoke",
    japaneseName: "\u30B4\u30FC\u30EA\u30AD\u30FC (Goriky)",
    types: ["Fighting"],
    genus: "Superpower Pok\xE9mon",
    flavorText: "Its muscular body is so powerful, it must wear a power save belt to be able to regulate its motions.",
    generation: 1,
    height: 1.5,
    weight: 70.5,
    abilities: ["Guts", "No Guard"],
    stats: { hp: 80, attack: 100, defense: 70, specialAttack: 50, specialDefense: 60, speed: 45 },
    baseStatTotal: 405
  },
  {
    id: 68,
    name: "Machamp",
    japaneseName: "\u30AB\u30A4\u30EA\u30AD\u30FC (Kairiky)",
    types: ["Fighting"],
    genus: "Superpower Pok\xE9mon",
    flavorText: "Using its heavy muscles, it throws powerful punches that can send the victim clear over the horizon.",
    generation: 1,
    height: 1.6,
    weight: 130,
    abilities: ["Guts", "No Guard"],
    stats: { hp: 90, attack: 130, defense: 80, specialAttack: 65, specialDefense: 85, speed: 55 },
    baseStatTotal: 505
  },
  {
    id: 69,
    name: "Bellsprout",
    japaneseName: "\u30DE\u30C0\u30C4\u30DC\u30DF (Madatsubomi)",
    types: ["Grass", "Poison"],
    genus: "Flower Pok\xE9mon",
    flavorText: "A carnivorous Pok\xE9mon that traps and eats bugs. It uses its root feet to soak up needed moisture.",
    generation: 1,
    height: 0.7,
    weight: 4,
    abilities: ["Chlorophyll", "Gluttony"],
    stats: { hp: 50, attack: 75, defense: 35, specialAttack: 70, specialDefense: 30, speed: 40 },
    baseStatTotal: 300
  },
  {
    id: 70,
    name: "Weepinbell",
    japaneseName: "\u30A6\u30C4\u30C9\u30F3 (Utsudon)",
    types: ["Grass", "Poison"],
    genus: "Flycatcher Pok\xE9mon",
    flavorText: "It spits out PoisonPowder to immobilize the enemy and then finishes it off with a spray of acid.",
    generation: 1,
    height: 1,
    weight: 6.4,
    abilities: ["Chlorophyll", "Gluttony"],
    stats: { hp: 65, attack: 90, defense: 50, specialAttack: 85, specialDefense: 45, speed: 55 },
    baseStatTotal: 390
  },
  {
    id: 71,
    name: "Victreebel",
    japaneseName: "\u30A6\u30C4\u30DC\u30C3\u30C8 (Utsubot)",
    types: ["Grass", "Poison"],
    genus: "Flycatcher Pok\xE9mon",
    flavorText: "Said to live in huge colonies deep in jungles, although no one has ever returned from there.",
    generation: 1,
    height: 1.7,
    weight: 15.5,
    abilities: ["Chlorophyll", "Gluttony"],
    stats: { hp: 80, attack: 105, defense: 65, specialAttack: 100, specialDefense: 70, speed: 70 },
    baseStatTotal: 490
  },
  {
    id: 72,
    name: "Tentacool",
    japaneseName: "\u30E1\u30CE\u30AF\u30E9\u30B2 (Menokurage)",
    types: ["Water", "Poison"],
    genus: "Jellyfish Pok\xE9mon",
    flavorText: "Drifts in shallow seas. Anglers who hook them by accident are often punished by its stinging acid.",
    generation: 1,
    height: 0.9,
    weight: 45.5,
    abilities: ["Clear Body", "Liquid Ooze"],
    stats: { hp: 40, attack: 40, defense: 35, specialAttack: 50, specialDefense: 100, speed: 70 },
    baseStatTotal: 335
  },
  {
    id: 73,
    name: "Tentacruel",
    japaneseName: "\u30C9\u30AF\u30AF\u30E9\u30B2 (Dokukurage)",
    types: ["Water", "Poison"],
    genus: "Jellyfish Pok\xE9mon",
    flavorText: "The tentacles are normally kept short. On hunts, they are extended to ensnare and immobilize prey.",
    generation: 1,
    height: 1.6,
    weight: 55,
    abilities: ["Clear Body", "Liquid Ooze"],
    stats: { hp: 80, attack: 70, defense: 65, specialAttack: 80, specialDefense: 120, speed: 100 },
    baseStatTotal: 515
  },
  {
    id: 74,
    name: "Geodude",
    japaneseName: "\u30A4\u30B7\u30C4\u30D6\u30C6 (Ishitsubute)",
    types: ["Rock", "Ground"],
    genus: "Rock Pok\xE9mon",
    flavorText: "Found in fields and mountains. Mistaking them for boulders, people often step or trip on them.",
    generation: 1,
    height: 0.4,
    weight: 20,
    abilities: ["Rock Head", "Sturdy"],
    stats: { hp: 40, attack: 80, defense: 100, specialAttack: 30, specialDefense: 30, speed: 20 },
    baseStatTotal: 300
  },
  {
    id: 75,
    name: "Graveler",
    japaneseName: "\u30B4\u30ED\u30FC\u30F3 (Golone)",
    types: ["Rock", "Ground"],
    genus: "Rock Pok\xE9mon",
    flavorText: "Rolls down slopes to move. It rolls over any obstacle without slowing or changing its direction.",
    generation: 1,
    height: 1,
    weight: 105,
    abilities: ["Rock Head", "Sturdy"],
    stats: { hp: 55, attack: 95, defense: 115, specialAttack: 45, specialDefense: 45, speed: 35 },
    baseStatTotal: 390
  },
  {
    id: 76,
    name: "Golem",
    japaneseName: "\u30B4\u30ED\u30FC\u30CB\u30E3 (Golonya)",
    types: ["Rock", "Ground"],
    genus: "Megaton Pok\xE9mon",
    flavorText: "It sheds its skin once a year. The discarded shell immediately hardens and crumbles away into soil.",
    generation: 1,
    height: 1.4,
    weight: 300,
    abilities: ["Rock Head", "Sturdy"],
    stats: { hp: 80, attack: 120, defense: 130, specialAttack: 55, specialDefense: 65, speed: 45 },
    baseStatTotal: 495
  },
  {
    id: 77,
    name: "Ponyta",
    japaneseName: "\u30DD\u30CB\u30FC\u30BF (Ponyta)",
    types: ["Fire"],
    genus: "Fire Horse Pok\xE9mon",
    flavorText: "Its hooves are 10 times harder than diamonds. It can trample anything flat in moments.",
    generation: 1,
    height: 1,
    weight: 30,
    abilities: ["Run Away", "Flash Fire"],
    stats: { hp: 50, attack: 85, defense: 55, specialAttack: 65, specialDefense: 65, speed: 90 },
    baseStatTotal: 410
  },
  {
    id: 78,
    name: "Rapidash",
    japaneseName: "\u30AE\u30E3\u30ED\u30C3\u30D7 (Gallop)",
    types: ["Fire"],
    genus: "Fire Horse Pok\xE9mon",
    flavorText: "Very competitive, this Pok\xE9mon will chase anything that moves fast in the hopes of racing it.",
    generation: 1,
    height: 1.7,
    weight: 95,
    abilities: ["Run Away", "Flash Fire"],
    stats: { hp: 65, attack: 100, defense: 70, specialAttack: 80, specialDefense: 80, speed: 105 },
    baseStatTotal: 500
  },
  {
    id: 79,
    name: "Slowpoke",
    japaneseName: "\u30E4\u30C9\u30F3 (Yadon)",
    types: ["Water", "Psychic"],
    genus: "Dopey Pok\xE9mon",
    flavorText: "Incredibly slow and dopey. It takes 5 seconds for it to feel pain when under attack.",
    generation: 1,
    height: 1.2,
    weight: 36,
    abilities: ["Oblivious", "Own Tempo"],
    stats: { hp: 90, attack: 65, defense: 65, specialAttack: 40, specialDefense: 40, speed: 15 },
    baseStatTotal: 315
  },
  {
    id: 80,
    name: "Slowbro",
    japaneseName: "\u30E4\u30C9\u30E9\u30F3 (Yadoran)",
    types: ["Water", "Psychic"],
    genus: "Hermit Crab Pok\xE9mon",
    flavorText: "The Shellder latched onto Slowpoke\u2019s tail is said to feed on the host\u2019s left over scraps.",
    generation: 1,
    height: 1.6,
    weight: 78.5,
    abilities: ["Oblivious", "Own Tempo", "Regenerator"],
    stats: { hp: 95, attack: 75, defense: 110, specialAttack: 100, specialDefense: 80, speed: 30 },
    baseStatTotal: 490
  },
  {
    id: 81,
    name: "Magnemite",
    japaneseName: "\u30B3\u30A4\u30EB (Coil)",
    types: ["Electric", "Steel"],
    genus: "Magnet Pok\xE9mon",
    flavorText: "Uses anti-gravity to stay suspended. Appears without warning and uses Thunder Wave and similar moves.",
    generation: 1,
    height: 0.3,
    weight: 6,
    abilities: ["Magnet Pull", "Sturdy"],
    stats: { hp: 25, attack: 35, defense: 70, specialAttack: 95, specialDefense: 55, speed: 45 },
    baseStatTotal: 325
  },
  {
    id: 82,
    name: "Magneton",
    japaneseName: "\u30EC\u30A2\u30B3\u30A4\u30EB (Rarecoil)",
    types: ["Electric", "Steel"],
    genus: "Magnet Pok\xE9mon",
    flavorText: "Formed by several Magnemites linked together. They frequently appear when sunspots flare up.",
    generation: 1,
    height: 1,
    weight: 60,
    abilities: ["Magnet Pull", "Sturdy"],
    stats: { hp: 50, attack: 60, defense: 95, specialAttack: 120, specialDefense: 70, speed: 70 },
    baseStatTotal: 465
  },
  {
    id: 83,
    name: "Farfetch'd",
    japaneseName: "\u30AB\u30E2\u30CD\u30AE (Kamonegi)",
    types: ["Normal", "Flying"],
    genus: "Wild Duck Pok\xE9mon",
    flavorText: "The sprig of green onions it holds is its weapon. It is used much like a metal sword.",
    generation: 1,
    height: 0.8,
    weight: 15,
    abilities: ["Keen Eye", "Inner Focus"],
    stats: { hp: 52, attack: 90, defense: 55, specialAttack: 58, specialDefense: 62, speed: 60 },
    baseStatTotal: 377
  },
  {
    id: 84,
    name: "Doduo",
    japaneseName: "\u30C9\u30FC\u30C9\u30FC (Dodo)",
    types: ["Normal", "Flying"],
    genus: "Twin Bird Pok\xE9mon",
    flavorText: "A bird that makes up for its poor flying with its fast foot speed. Leaves giant footprints.",
    generation: 1,
    height: 1.4,
    weight: 39.2,
    abilities: ["Run Away", "Early Bird"],
    stats: { hp: 35, attack: 85, defense: 45, specialAttack: 35, specialDefense: 35, speed: 75 },
    baseStatTotal: 310
  },
  {
    id: 85,
    name: "Dodrio",
    japaneseName: "\u30C9\u30FC\u30C9\u30EA\u30AA (Dodorio)",
    types: ["Normal", "Flying"],
    genus: "Triple Bird Pok\xE9mon",
    flavorText: "Uses its three brains to execute complex plans. While two heads sleep, one head stays awake.",
    generation: 1,
    height: 1.8,
    weight: 85.2,
    abilities: ["Run Away", "Early Bird"],
    stats: { hp: 60, attack: 110, defense: 70, specialAttack: 60, specialDefense: 60, speed: 110 },
    baseStatTotal: 470
  },
  {
    id: 86,
    name: "Seel",
    japaneseName: "\u30D1\u30A6\u30EF\u30A6 (Pawpow)",
    types: ["Water"],
    genus: "Sea Lion Pok\xE9mon",
    flavorText: "The protruding horn on its head is very hard. It is used for bashing through thick ice.",
    generation: 1,
    height: 1.1,
    weight: 90,
    abilities: ["Thick Fat", "Hydration"],
    stats: { hp: 65, attack: 45, defense: 55, specialAttack: 45, specialDefense: 70, speed: 45 },
    baseStatTotal: 325
  },
  {
    id: 87,
    name: "Dewgong",
    japaneseName: "\u30B8\u30E5\u30B4\u30F3 (Jugon)",
    types: ["Water", "Ice"],
    genus: "Sea Lion Pok\xE9mon",
    flavorText: "Stores thermal energy in its body. Swims at a steady 8 knots even in intensely cold waters.",
    generation: 1,
    height: 1.7,
    weight: 120,
    abilities: ["Thick Fat", "Hydration"],
    stats: { hp: 90, attack: 70, defense: 80, specialAttack: 70, specialDefense: 95, speed: 70 },
    baseStatTotal: 475
  },
  {
    id: 88,
    name: "Grimer",
    japaneseName: "\u30D9\u30C8\u30D9\u30BF\u30FC (Betbeter)",
    types: ["Poison"],
    genus: "Sludge Pok\xE9mon",
    flavorText: "Appears in filthy areas. Thrives by sucking up polluted sludge that is pumped out of factories.",
    generation: 1,
    height: 0.9,
    weight: 30,
    abilities: ["Stench", "Sticky Hold"],
    stats: { hp: 80, attack: 80, defense: 50, specialAttack: 40, specialDefense: 50, speed: 25 },
    baseStatTotal: 325
  },
  {
    id: 89,
    name: "Muk",
    japaneseName: "\u30D9\u30C8\u30D9\u30C8\u30F3 (Betbeton)",
    types: ["Poison"],
    genus: "Sludge Pok\xE9mon",
    flavorText: "Thickly covered with a filthy, vile sludge. It is so toxic, even its footprints contain poison.",
    generation: 1,
    height: 1.2,
    weight: 30,
    abilities: ["Stench", "Sticky Hold"],
    stats: { hp: 105, attack: 105, defense: 75, specialAttack: 65, specialDefense: 100, speed: 50 },
    baseStatTotal: 500
  },
  {
    id: 90,
    name: "Shellder",
    japaneseName: "\u30B7\u30A7\u30EB\u30C0\u30FC (Shellder)",
    types: ["Water"],
    genus: "Bivalve Pok\xE9mon",
    flavorText: "Its hard shell repels any kind of attack. It is vulnerable only when its shell opens.",
    generation: 1,
    height: 0.3,
    weight: 4,
    abilities: ["Shell Armor", "Skill Link"],
    stats: { hp: 30, attack: 65, defense: 100, specialAttack: 45, specialDefense: 25, speed: 40 },
    baseStatTotal: 305
  },
  {
    id: 91,
    name: "Cloyster",
    japaneseName: "\u30D1\u30EB\u30B7\u30A7\u30F3 (Parshen)",
    types: ["Water", "Ice"],
    genus: "Bivalve Pok\xE9mon",
    flavorText: "When attacked, it launches its horns in quick volleys. Its innards have never been seen.",
    generation: 1,
    height: 1.5,
    weight: 132.5,
    abilities: ["Shell Armor", "Skill Link"],
    stats: { hp: 50, attack: 95, defense: 180, specialAttack: 85, specialDefense: 45, speed: 70 },
    baseStatTotal: 525
  },
  {
    id: 92,
    name: "Gastly",
    japaneseName: "\u30B4\u30FC\u30B9 (Ghos)",
    types: ["Ghost", "Poison"],
    genus: "Gas Pok\xE9mon",
    flavorText: "Almost invisible, this gaseous Pok\xE9mon cloaks the target and puts it to sleep without warning.",
    generation: 1,
    height: 1.3,
    weight: 0.1,
    abilities: ["Levitate"],
    stats: { hp: 30, attack: 35, defense: 30, specialAttack: 100, specialDefense: 35, speed: 80 },
    baseStatTotal: 310
  },
  {
    id: 93,
    name: "Haunter",
    japaneseName: "\u30B4\u30FC\u30B9\u30C8 (Ghost)",
    types: ["Ghost", "Poison"],
    genus: "Gas Pok\xE9mon",
    flavorText: "Because of its ability to slip through block walls, it is said to be from another dimension.",
    generation: 1,
    height: 1.6,
    weight: 0.1,
    abilities: ["Levitate"],
    stats: { hp: 45, attack: 50, defense: 45, specialAttack: 115, specialDefense: 55, speed: 95 },
    baseStatTotal: 405
  },
  {
    id: 94,
    name: "Gengar",
    japaneseName: "\u30B2\u30F3\u30AC\u30FC (Gangar)",
    types: ["Ghost", "Poison"],
    genus: "Shadow Pok\xE9mon",
    flavorText: "Under a full moon, this Pok\xE9mon likes to mimic the shadows of people and laugh at their fright.",
    generation: 1,
    height: 1.5,
    weight: 40.5,
    abilities: ["Cursed Body"],
    stats: { hp: 60, attack: 65, defense: 60, specialAttack: 130, specialDefense: 75, speed: 110 },
    baseStatTotal: 500
  },
  {
    id: 95,
    name: "Onix",
    japaneseName: "\u30A4\u30EF\u30FC\u30AF (Iwark)",
    types: ["Rock", "Ground"],
    genus: "Rock Snake Pok\xE9mon",
    flavorText: "As it digs through the ground, it absorbs many hard objects. This is what makes its body so solidly armored.",
    generation: 1,
    height: 8.8,
    weight: 210,
    abilities: ["Rock Head", "Sturdy"],
    stats: { hp: 35, attack: 45, defense: 160, specialAttack: 30, specialDefense: 45, speed: 70 },
    baseStatTotal: 385
  },
  {
    id: 96,
    name: "Drowzee",
    japaneseName: "\u30B9\u30EA\u30FC\u30D7 (Sleep)",
    types: ["Psychic"],
    genus: "Hypnosis Pok\xE9mon",
    flavorText: "Puts enemies to sleep then eats their dreams. Occasionally gets sick from eating bad dreams.",
    generation: 1,
    height: 1,
    weight: 32.4,
    abilities: ["Insomnia", "Forewarn"],
    stats: { hp: 60, attack: 48, defense: 45, specialAttack: 43, specialDefense: 90, speed: 42 },
    baseStatTotal: 328
  },
  {
    id: 97,
    name: "Hypno",
    japaneseName: "\u30B9\u30EA\u30FC\u30D1\u30FC (Sleeper)",
    types: ["Psychic"],
    genus: "Hypnosis Pok\xE9mon",
    flavorText: "When it locks eyes with an enemy, it will use a mix of psi moves such as Hypnosis and Confusion.",
    generation: 1,
    height: 1.6,
    weight: 75.6,
    abilities: ["Insomnia", "Forewarn"],
    stats: { hp: 85, attack: 73, defense: 70, specialAttack: 73, specialDefense: 115, speed: 67 },
    baseStatTotal: 483
  },
  {
    id: 98,
    name: "Krabby",
    japaneseName: "\u30AF\u30E9\u30D6 (Crab)",
    types: ["Water"],
    genus: "River Crab Pok\xE9mon",
    flavorText: "Its pincers are not only powerful weapons, they are used for balance when walking sideways.",
    generation: 1,
    height: 0.4,
    weight: 6.5,
    abilities: ["Hyper Cutter", "Shell Armor"],
    stats: { hp: 30, attack: 105, defense: 90, specialAttack: 25, specialDefense: 25, speed: 50 },
    baseStatTotal: 325
  },
  {
    id: 99,
    name: "Kingler",
    japaneseName: "\u30AD\u30F3\u30B0\u30E9\u30FC (Kingler)",
    types: ["Water"],
    genus: "Pincer Pok\xE9mon",
    flavorText: "The large pincer has 10,000 hp of crushing power. However, its huge size makes it unwieldy to use.",
    generation: 1,
    height: 1.3,
    weight: 60,
    abilities: ["Hyper Cutter", "Shell Armor"],
    stats: { hp: 55, attack: 130, defense: 115, specialAttack: 50, specialDefense: 50, speed: 75 },
    baseStatTotal: 475
  },
  {
    id: 100,
    name: "Voltorb",
    japaneseName: "\u30D3\u30EA\u30EA\u30C0\u30DE (Biriridama)",
    types: ["Electric"],
    genus: "Ball Pok\xE9mon",
    flavorText: "Usually found in power plants. Easily mistaken for a Pok\xE9 Ball, they have zapped many people.",
    generation: 1,
    height: 0.5,
    weight: 10.4,
    abilities: ["Soundproof", "Static"],
    stats: { hp: 40, attack: 30, defense: 50, specialAttack: 55, specialDefense: 55, speed: 100 },
    baseStatTotal: 330
  },
  {
    id: 101,
    name: "Electrode",
    japaneseName: "\u30DE\u30EB\u30DE\u30A4\u30F3 (Marumine)",
    types: ["Electric"],
    genus: "Ball Pok\xE9mon",
    flavorText: "It stores electric energy under very high pressure. It often explodes with little or no provocation.",
    generation: 1,
    height: 1.2,
    weight: 66.6,
    abilities: ["Soundproof", "Static"],
    stats: { hp: 60, attack: 50, defense: 70, specialAttack: 80, specialDefense: 80, speed: 150 },
    baseStatTotal: 490
  },
  {
    id: 102,
    name: "Exeggcute",
    japaneseName: "\u30BF\u30DE\u30BF\u30DE (Tamatama)",
    types: ["Grass", "Psychic"],
    genus: "Egg Pok\xE9mon",
    flavorText: "Often mistaken for eggs. When disturbed, they quickly gather and attack in swarms.",
    generation: 1,
    height: 0.4,
    weight: 2.5,
    abilities: ["Chlorophyll", "Harvest"],
    stats: { hp: 54, attack: 40, defense: 80, specialAttack: 60, specialDefense: 45, speed: 40 },
    baseStatTotal: 325
  },
  {
    id: 103,
    name: "Exeggutor",
    japaneseName: "\u30CA\u30C3\u30B7\u30FC (Nassy)",
    types: ["Grass", "Psychic"],
    genus: "Coconut Pok\xE9mon",
    flavorText: "Legend has it that on rare occasions, one of its heads will drop off and continue on as an Exeggcute.",
    generation: 1,
    height: 2,
    weight: 120,
    abilities: ["Chlorophyll", "Harvest"],
    stats: { hp: 95, attack: 95, defense: 85, specialAttack: 125, specialDefense: 75, speed: 55 },
    baseStatTotal: 530
  },
  {
    id: 104,
    name: "Cubone",
    japaneseName: "\u30AB\u30E9\u30AB\u30E9 (Karakara)",
    types: ["Ground"],
    genus: "Lonely Pok\xE9mon",
    flavorText: "Because it never removes its skull helmet, no one has ever seen this Pok\xE9mon\u2019s real face.",
    generation: 1,
    height: 0.4,
    weight: 6.5,
    abilities: ["Rock Head", "Lightning Rod"],
    stats: { hp: 50, attack: 50, defense: 95, specialAttack: 40, specialDefense: 50, speed: 35 },
    baseStatTotal: 320
  },
  {
    id: 105,
    name: "Marowak",
    japaneseName: "\u30AC\u30E9\u30AC\u30E9 (Garagara)",
    types: ["Ground"],
    genus: "Bone Keeper Pok\xE9mon",
    flavorText: "The bone it holds is its key weapon. It throws the bone skillfully like a boomerang to KO targets.",
    generation: 1,
    height: 1,
    weight: 45,
    abilities: ["Rock Head", "Lightning Rod"],
    stats: { hp: 60, attack: 80, defense: 110, specialAttack: 50, specialDefense: 80, speed: 45 },
    baseStatTotal: 425
  },
  {
    id: 106,
    name: "Hitmonlee",
    japaneseName: "\u30B5\u30EF\u30E0\u30E9\u30FC (Sawamular)",
    types: ["Fighting"],
    genus: "Kicking Pok\xE9mon",
    flavorText: "When in a hurry, its legs lengthen progressively. It runs smoothly with extra long, easy strides.",
    generation: 1,
    height: 1.5,
    weight: 49.8,
    abilities: ["Limber", "Reckless"],
    stats: { hp: 50, attack: 120, defense: 53, specialAttack: 35, specialDefense: 110, speed: 87 },
    baseStatTotal: 455
  },
  {
    id: 107,
    name: "Hitmonchan",
    japaneseName: "\u30A8\u30D3\u30EF\u30E9\u30FC (Ebiwalar)",
    types: ["Fighting"],
    genus: "Punching Pok\xE9mon",
    flavorText: "While apparently doing nothing, it fires punches in lightning fast flurries that are impossible to see.",
    generation: 1,
    height: 1.4,
    weight: 50.2,
    abilities: ["Keen Eye", "Iron Fist"],
    stats: { hp: 50, attack: 105, defense: 79, specialAttack: 35, specialDefense: 110, speed: 76 },
    baseStatTotal: 455
  },
  {
    id: 108,
    name: "Lickitung",
    japaneseName: "\u30D9\u30ED\u30EA\u30F3\u30AC (Beroringa)",
    types: ["Normal"],
    genus: "Licking Pok\xE9mon",
    flavorText: "Its tongue can be extended like a chameleon\u2019s. It leaves a tingling sensation when it licks enemies.",
    generation: 1,
    height: 1.2,
    weight: 65.5,
    abilities: ["Own Tempo", "Oblivious"],
    stats: { hp: 90, attack: 55, defense: 75, specialAttack: 60, specialDefense: 75, speed: 30 },
    baseStatTotal: 385
  },
  {
    id: 109,
    name: "Koffing",
    japaneseName: "\u30C9\u30AC\u30FC\u30B9 (Dogars)",
    types: ["Poison"],
    genus: "Poison Gas Pok\xE9mon",
    flavorText: "Because it stores several kinds of toxic gases in its body, it is prone to exploding without warning.",
    generation: 1,
    height: 0.6,
    weight: 1,
    abilities: ["Levitate", "Neutralizing Gas"],
    stats: { hp: 40, attack: 65, defense: 95, specialAttack: 60, specialDefense: 45, speed: 35 },
    baseStatTotal: 340
  },
  {
    id: 110,
    name: "Weezing",
    japaneseName: "\u30DE\u30BF\u30C9\u30AC\u30B9 (Matadogas)",
    types: ["Poison"],
    genus: "Poison Gas Pok\xE9mon",
    flavorText: "Where two kinds of poison gases meet, two Koffings can fuse into a Weezing over many years.",
    generation: 1,
    height: 1.2,
    weight: 9.5,
    abilities: ["Levitate", "Neutralizing Gas"],
    stats: { hp: 65, attack: 90, defense: 120, specialAttack: 85, specialDefense: 70, speed: 60 },
    baseStatTotal: 490
  },
  {
    id: 111,
    name: "Rhyhorn",
    japaneseName: "\u30B5\u30A4\u30DB\u30FC\u30F3 (Sihorn)",
    types: ["Ground", "Rock"],
    genus: "Spikes Pok\xE9mon",
    flavorText: "Its massive bones are 1000 times harder than human bones. It can easily knock a trailer flying.",
    generation: 1,
    height: 1,
    weight: 115,
    abilities: ["Lightning Rod", "Rock Head"],
    stats: { hp: 80, attack: 85, defense: 95, specialAttack: 30, specialDefense: 30, speed: 25 },
    baseStatTotal: 345
  },
  {
    id: 112,
    name: "Rhydon",
    japaneseName: "\u30B5\u30A4\u30C9\u30F3 (Sidon)",
    types: ["Ground", "Rock"],
    genus: "Drill Pok\xE9mon",
    flavorText: "Protected by an armor-like hide, it is capable of living in molten lava of 3,600 degrees.",
    generation: 1,
    height: 1.9,
    weight: 120,
    abilities: ["Lightning Rod", "Rock Head"],
    stats: { hp: 105, attack: 130, defense: 120, specialAttack: 45, specialDefense: 45, speed: 40 },
    baseStatTotal: 485
  },
  {
    id: 113,
    name: "Chansey",
    japaneseName: "\u30E9\u30C3\u30AD\u30FC (Lucky)",
    types: ["Normal"],
    genus: "Egg Pok\xE9mon",
    flavorText: "A rare and elusive Pok\xE9mon that is said to bring happiness to those who manage to get it.",
    generation: 1,
    height: 1.1,
    weight: 34.6,
    abilities: ["Natural Cure", "Serene Grace"],
    stats: { hp: 250, attack: 5, defense: 5, specialAttack: 35, specialDefense: 105, speed: 50 },
    baseStatTotal: 450
  },
  {
    id: 114,
    name: "Tangela",
    japaneseName: "\u30E2\u30F3\u30B8\u30E3\u30E9 (Monjara)",
    types: ["Grass"],
    genus: "Vine Pok\xE9mon",
    flavorText: "The whole body is swathed with wide vines that are similar to seaweed. Its vines shake as it walks.",
    generation: 1,
    height: 1,
    weight: 35,
    abilities: ["Chlorophyll", "Leaf Guard", "Regenerator"],
    stats: { hp: 65, attack: 55, defense: 115, specialAttack: 100, specialDefense: 40, speed: 60 },
    baseStatTotal: 435
  },
  {
    id: 115,
    name: "Kangaskhan",
    japaneseName: "\u30AC\u30EB\u30FC\u30E9 (Garura)",
    types: ["Normal"],
    genus: "Parent Pok\xE9mon",
    flavorText: "The infant rarely ventures out of its mother\u2019s protective pouch until it is 3 years old.",
    generation: 1,
    height: 2.2,
    weight: 80,
    abilities: ["Early Bird", "Scrappy"],
    stats: { hp: 105, attack: 95, defense: 80, specialAttack: 40, specialDefense: 80, speed: 90 },
    baseStatTotal: 490
  },
  {
    id: 116,
    name: "Horsea",
    japaneseName: "\u30BF\u30C3\u30C4\u30FC (Tattu)",
    types: ["Water"],
    genus: "Dragon Pok\xE9mon",
    flavorText: "Known to shoot down flying bugs with precision blasts of ink from the surface of the water.",
    generation: 1,
    height: 0.4,
    weight: 8,
    abilities: ["Swift Swim", "Sniper"],
    stats: { hp: 30, attack: 40, defense: 70, specialAttack: 70, specialDefense: 25, speed: 60 },
    baseStatTotal: 295
  },
  {
    id: 117,
    name: "Seadra",
    japaneseName: "\u30B7\u30FC\u30C9\u30E9 (Seadra)",
    types: ["Water"],
    genus: "Dragon Pok\xE9mon",
    flavorText: "Capable of swimming backward by rapidly flapping its wing-like pectoral fins and stout tail.",
    generation: 1,
    height: 1.2,
    weight: 25,
    abilities: ["Poison Point", "Sniper"],
    stats: { hp: 55, attack: 65, defense: 95, specialAttack: 95, specialDefense: 45, speed: 85 },
    baseStatTotal: 440
  },
  {
    id: 118,
    name: "Goldeen",
    japaneseName: "\u30C8\u30B5\u30AD\u30F3\u30C8 (Tosakinto)",
    types: ["Water"],
    genus: "Goldfish Pok\xE9mon",
    flavorText: "Its tail fin billows like an elegant ballroom dress, giving it the nickname of the Water Queen.",
    generation: 1,
    height: 0.6,
    weight: 15,
    abilities: ["Swift Swim", "Water Veil"],
    stats: { hp: 45, attack: 67, defense: 60, specialAttack: 35, specialDefense: 50, speed: 63 },
    baseStatTotal: 320
  },
  {
    id: 119,
    name: "Seaking",
    japaneseName: "\u30A2\u30BA\u30DE\u30AA\u30A6 (Azumao)",
    types: ["Water"],
    genus: "Goldfish Pok\xE9mon",
    flavorText: "In the autumn spawning season, they can be seen swimming powerfully up rivers and creeks.",
    generation: 1,
    height: 1.3,
    weight: 39,
    abilities: ["Swift Swim", "Water Veil"],
    stats: { hp: 80, attack: 92, defense: 65, specialAttack: 65, specialDefense: 80, speed: 68 },
    baseStatTotal: 450
  },
  {
    id: 120,
    name: "Staryu",
    japaneseName: "\u30D2\u30C8\u30C7\u30DE\u30F3 (Hitodeman)",
    types: ["Water"],
    genus: "Starshape Pok\xE9mon",
    flavorText: "An enigmatic Pok\xE9mon that can effortlessly regenerate any appendage it loses in battle.",
    generation: 1,
    height: 0.8,
    weight: 34.5,
    abilities: ["Illuminate", "Natural Cure", "Analytic"],
    stats: { hp: 30, attack: 45, defense: 55, specialAttack: 70, specialDefense: 55, speed: 85 },
    baseStatTotal: 340
  },
  {
    id: 121,
    name: "Starmie",
    japaneseName: "\u30B9\u30BF\u30FC\u30DF\u30FC (Starmie)",
    types: ["Water", "Psychic"],
    genus: "Mysterious Pok\xE9mon",
    flavorText: "Its central core glows with the seven colors of the rainbow. Some people value the core as a gem.",
    generation: 1,
    height: 1.1,
    weight: 80,
    abilities: ["Illuminate", "Natural Cure", "Analytic"],
    stats: { hp: 60, attack: 75, defense: 85, specialAttack: 100, specialDefense: 85, speed: 115 },
    baseStatTotal: 520
  },
  {
    id: 122,
    name: "Mr. Mime",
    japaneseName: "\u30D0\u30EA\u30E4\u30FC\u30C9 (Barrierd)",
    types: ["Psychic", "Fairy"],
    genus: "Barrier Pok\xE9mon",
    flavorText: "If interrupted while it is miming, it will suddenly double slap the offender with its broad hands.",
    generation: 1,
    height: 1.3,
    weight: 54.5,
    abilities: ["Soundproof", "Filter", "Technician"],
    stats: { hp: 40, attack: 45, defense: 65, specialAttack: 100, specialDefense: 120, speed: 90 },
    baseStatTotal: 460
  },
  {
    id: 123,
    name: "Scyther",
    japaneseName: "\u30B9\u30C8\u30E9\u30A4\u30AF (Strike)",
    types: ["Bug", "Flying"],
    genus: "Mantis Pok\xE9mon",
    flavorText: "With ninja-like agility and speed, it can create the illusion that there is more than one.",
    generation: 1,
    height: 1.5,
    weight: 56,
    abilities: ["Swarm", "Technician", "Steadfast"],
    stats: { hp: 70, attack: 110, defense: 80, specialAttack: 55, specialDefense: 80, speed: 105 },
    baseStatTotal: 500
  },
  {
    id: 124,
    name: "Jynx",
    japaneseName: "\u30EB\u30FC\u30B8\u30E5\u30E9 (Rougela)",
    types: ["Ice", "Psychic"],
    genus: "Human Shape Pok\xE9mon",
    flavorText: "It seductively wiggles its hips as it walks. It can cause people to dance in unison with it.",
    generation: 1,
    height: 1.4,
    weight: 40.6,
    abilities: ["Oblivious", "Forewarn", "Dry Skin"],
    stats: { hp: 65, attack: 50, defense: 35, specialAttack: 115, specialDefense: 95, speed: 95 },
    baseStatTotal: 455
  },
  {
    id: 125,
    name: "Electabuzz",
    japaneseName: "\u30A8\u30EC\u30D6\u30FC (Eleboo)",
    types: ["Electric"],
    genus: "Electric Pok\xE9mon",
    flavorText: "Normally found near power plants, they can wander away and cause major blackouts in cities.",
    generation: 1,
    height: 1.1,
    weight: 30,
    abilities: ["Static", "Vital Spirit"],
    stats: { hp: 65, attack: 83, defense: 57, specialAttack: 95, specialDefense: 85, speed: 105 },
    baseStatTotal: 490
  },
  {
    id: 126,
    name: "Magmar",
    japaneseName: "\u30D6\u30FC\u30D0\u30FC (Boober)",
    types: ["Fire"],
    genus: "Spitfire Pok\xE9mon",
    flavorText: "Its body always burns with an orange glow that enables it to hide perfectly among flames.",
    generation: 1,
    height: 1.3,
    weight: 44.5,
    abilities: ["Flame Body", "Vital Spirit"],
    stats: { hp: 65, attack: 95, defense: 57, specialAttack: 100, specialDefense: 85, speed: 93 },
    baseStatTotal: 495
  },
  {
    id: 127,
    name: "Pinsir",
    japaneseName: "\u30AB\u30A4\u30ED\u30B9 (Kailios)",
    types: ["Bug"],
    genus: "Stag Beetle Pok\xE9mon",
    flavorText: "If it fails to crush the victim in its pincers, it will swing it around and toss it hard.",
    generation: 1,
    height: 1.5,
    weight: 55,
    abilities: ["Hyper Cutter", "Mold Breaker", "Moxie"],
    stats: { hp: 65, attack: 125, defense: 100, specialAttack: 55, specialDefense: 70, speed: 85 },
    baseStatTotal: 500
  },
  {
    id: 128,
    name: "Tauros",
    japaneseName: "\u30B1\u30F3\u30BF\u30ED\u30B9 (Kentauros)",
    types: ["Normal"],
    genus: "Wild Bull Pok\xE9mon",
    flavorText: "When targeting an enemy, it charges furiously while whipping its body with its long tails.",
    generation: 1,
    height: 1.4,
    weight: 88.4,
    abilities: ["Intimidate", "Anger Point", "Sheer Force"],
    stats: { hp: 75, attack: 100, defense: 95, specialAttack: 40, specialDefense: 70, speed: 110 },
    baseStatTotal: 490
  },
  {
    id: 129,
    name: "Magikarp",
    japaneseName: "\u30B3\u30A4\u30AD\u30F3\u30B0 (Koiking)",
    types: ["Water"],
    genus: "Fish Pok\xE9mon",
    flavorText: "In the distant past, it was somewhat stronger than the horribly weak descendants that exist today.",
    generation: 1,
    height: 0.9,
    weight: 10,
    abilities: ["Swift Swim", "Rattled"],
    stats: { hp: 20, attack: 10, defense: 55, specialAttack: 15, specialDefense: 20, speed: 80 },
    baseStatTotal: 200
  },
  {
    id: 130,
    name: "Gyarados",
    japaneseName: "\u30AE\u30E3\u30E9\u30C9\u30B9 (Gyarados)",
    types: ["Water", "Flying"],
    genus: "Atrocious Pok\xE9mon",
    flavorText: "Rarely seen in the wild. Huge and vicious, it is capable of destroying entire cities in a rage.",
    generation: 1,
    height: 6.5,
    weight: 235,
    abilities: ["Intimidate", "Moxie"],
    stats: { hp: 95, attack: 125, defense: 79, specialAttack: 60, specialDefense: 100, speed: 81 },
    baseStatTotal: 540
  },
  {
    id: 131,
    name: "Lapras",
    japaneseName: "\u30E9\u30D7\u30E9\u30B9 (Laplace)",
    types: ["Water", "Ice"],
    genus: "Transport Pok\xE9mon",
    flavorText: "A Pok\xE9mon that has been overhunted almost to extinction. It can ferry people across the water.",
    generation: 1,
    height: 2.5,
    weight: 220,
    abilities: ["Water Absorb", "Shell Armor", "Hydration"],
    stats: { hp: 130, attack: 85, defense: 80, specialAttack: 85, specialDefense: 95, speed: 60 },
    baseStatTotal: 535
  },
  {
    id: 132,
    name: "Ditto",
    japaneseName: "\u30E1\u30BF\u30E2\u30F3 (Metamon)",
    types: ["Normal"],
    genus: "Transform Pok\xE9mon",
    flavorText: "Capable of copying an enemy\u2019s genetic code to instantly transform itself into a duplicate of the enemy.",
    generation: 1,
    height: 0.3,
    weight: 4,
    abilities: ["Limber", "Imposter"],
    stats: { hp: 48, attack: 48, defense: 48, specialAttack: 48, specialDefense: 48, speed: 48 },
    baseStatTotal: 288
  },
  {
    id: 133,
    name: "Eevee",
    japaneseName: "\u30A4\u30FC\u30D6\u30A4 (Eievui)",
    types: ["Normal"],
    genus: "Evolution Pok\xE9mon",
    flavorText: "Its genetic code is irregular. It may mutate if it is exposed to radiation from element Stones.",
    generation: 1,
    height: 0.3,
    weight: 6.5,
    abilities: ["Run Away", "Adaptability", "Anticipation"],
    stats: { hp: 55, attack: 55, defense: 50, specialAttack: 45, specialDefense: 65, speed: 55 },
    baseStatTotal: 325
  },
  {
    id: 134,
    name: "Vaporeon",
    japaneseName: "\u30B7\u30E3\u30EF\u30FC\u30BA (Showers)",
    types: ["Water"],
    genus: "Bubble Jet Pok\xE9mon",
    flavorText: "Lives close to water. Its long tail is ridged with a fin which is often mistaken for a mermaid\u2019s.",
    generation: 1,
    height: 1,
    weight: 29,
    abilities: ["Water Absorb", "Hydration"],
    stats: { hp: 130, attack: 65, defense: 60, specialAttack: 110, specialDefense: 95, speed: 65 },
    baseStatTotal: 525
  },
  {
    id: 135,
    name: "Jolteon",
    japaneseName: "\u30B5\u30F3\u30C0\u30FC\u30B9 (Thunders)",
    types: ["Electric"],
    genus: "Lightning Pok\xE9mon",
    flavorText: "It accumulates negative ions in the atmosphere to blast out 10,000-volt lightning bolts.",
    generation: 1,
    height: 0.8,
    weight: 24.5,
    abilities: ["Volt Absorb", "Quick Feet"],
    stats: { hp: 65, attack: 65, defense: 60, specialAttack: 110, specialDefense: 95, speed: 130 },
    baseStatTotal: 525
  },
  {
    id: 136,
    name: "Flareon",
    japaneseName: "\u30D6\u30FC\u30B9\u30BF\u30FC (Booster)",
    types: ["Fire"],
    genus: "Flame Pok\xE9mon",
    flavorText: "When storing thermal energy in its body, its temperature could climb to over 1,600 degrees.",
    generation: 1,
    height: 0.9,
    weight: 25,
    abilities: ["Flash Fire", "Guts"],
    stats: { hp: 65, attack: 130, defense: 60, specialAttack: 95, specialDefense: 110, speed: 65 },
    baseStatTotal: 525
  },
  {
    id: 137,
    name: "Porygon",
    japaneseName: "\u30DD\u30EA\u30B4\u30F3 (Porygon)",
    types: ["Normal"],
    genus: "Virtual Pok\xE9mon",
    flavorText: "A Pok\xE9mon that consists entirely of programming code. Capable of moving freely in cyberspace.",
    generation: 1,
    height: 0.8,
    weight: 36.5,
    abilities: ["Trace", "Download", "Analytic"],
    stats: { hp: 65, attack: 60, defense: 70, specialAttack: 85, specialDefense: 75, speed: 40 },
    baseStatTotal: 395
  },
  {
    id: 138,
    name: "Omanyte",
    japaneseName: "\u30AA\u30E0\u30CA\u30A4\u30C8 (Omnite)",
    types: ["Rock", "Water"],
    genus: "Spiral Pok\xE9mon",
    flavorText: "Although long extinct, in rare cases, it can be genetically regenerated from fossils.",
    generation: 1,
    height: 0.4,
    weight: 7.5,
    abilities: ["Swift Swim", "Shell Armor", "Weak Armor"],
    stats: { hp: 35, attack: 40, defense: 100, specialAttack: 90, specialDefense: 55, speed: 35 },
    baseStatTotal: 355
  },
  {
    id: 139,
    name: "Omastar",
    japaneseName: "\u30AA\u30E0\u30B9\u30BF\u30FC (Omstar)",
    types: ["Rock", "Water"],
    genus: "Spiral Pok\xE9mon",
    flavorText: "A prehistoric Pok\xE9mon that died out when its heavy shell made it impossible to catch food.",
    generation: 1,
    height: 1,
    weight: 35,
    abilities: ["Swift Swim", "Shell Armor", "Weak Armor"],
    stats: { hp: 70, attack: 60, defense: 125, specialAttack: 115, specialDefense: 70, speed: 55 },
    baseStatTotal: 495
  },
  {
    id: 140,
    name: "Kabuto",
    japaneseName: "\u30AB\u30D6\u30C8 (Kabuto)",
    types: ["Rock", "Water"],
    genus: "Shellfish Pok\xE9mon",
    flavorText: "A Pok\xE9mon that was resurrected from a fossil found in what was once the ocean floor.",
    generation: 1,
    height: 0.5,
    weight: 11.5,
    abilities: ["Swift Swim", "Battle Armor", "Weak Armor"],
    stats: { hp: 30, attack: 80, defense: 90, specialAttack: 55, specialDefense: 45, speed: 55 },
    baseStatTotal: 355
  },
  {
    id: 141,
    name: "Kabutops",
    japaneseName: "\u30AB\u30D6\u30C8\u30D7\u30B9 (Kabutops)",
    types: ["Rock", "Water"],
    genus: "Shellfish Pok\xE9mon",
    flavorText: "Its sleek shape is perfect for swimming. It slashes prey with its claws and drains the body fluids.",
    generation: 1,
    height: 1.3,
    weight: 40.5,
    abilities: ["Swift Swim", "Battle Armor", "Weak Armor"],
    stats: { hp: 60, attack: 115, defense: 105, specialAttack: 65, specialDefense: 70, speed: 80 },
    baseStatTotal: 495
  },
  {
    id: 142,
    name: "Aerodactyl",
    japaneseName: "\u30D7\u30C6\u30E9 (Ptera)",
    types: ["Rock", "Flying"],
    genus: "Fossil Pok\xE9mon",
    flavorText: "A ferocious, prehistoric Pok\xE9mon that goes for the enemy\u2019s throat with its serrated saw-like teeth.",
    generation: 1,
    height: 1.8,
    weight: 59,
    abilities: ["Rock Head", "Pressure", "Unnerve"],
    stats: { hp: 80, attack: 105, defense: 65, specialAttack: 60, specialDefense: 75, speed: 130 },
    baseStatTotal: 515
  },
  {
    id: 143,
    name: "Snorlax",
    japaneseName: "\u30AB\u30D3\u30B4\u30F3 (Kabigon)",
    types: ["Normal"],
    genus: "Sleeping Pok\xE9mon",
    flavorText: "Very docile. While this Pok\xE9mon is eating, it is not uncommon for small children to play happily on its belly.",
    generation: 1,
    height: 2.1,
    weight: 460,
    abilities: ["Immunity", "Thick Fat", "Gluttony"],
    stats: { hp: 160, attack: 110, defense: 65, specialAttack: 65, specialDefense: 110, speed: 30 },
    baseStatTotal: 540
  },
  {
    id: 144,
    name: "Articuno",
    japaneseName: "\u30D5\u30EA\u30FC\u30B6\u30FC (Freezer)",
    types: ["Ice", "Flying"],
    genus: "Freeze Pok\xE9mon",
    flavorText: "A legendary bird Pok\xE9mon that is said to appear to doomed people who are lost in icy mountains.",
    generation: 1,
    height: 1.7,
    weight: 55.4,
    abilities: ["Pressure", "Snow Cloak"],
    stats: { hp: 90, attack: 85, defense: 100, specialAttack: 95, specialDefense: 125, speed: 85 },
    baseStatTotal: 580,
    isLegendary: true
  },
  {
    id: 145,
    name: "Zapdos",
    japaneseName: "\u30B5\u30F3\u30C0\u30FC (Thunder)",
    types: ["Electric", "Flying"],
    genus: "Electric Pok\xE9mon",
    flavorText: "A legendary bird Pok\xE9mon that is said to appear from clouds while dropping enormous lightning bolts.",
    generation: 1,
    height: 1.6,
    weight: 52.6,
    abilities: ["Pressure", "Static"],
    stats: { hp: 90, attack: 90, defense: 85, specialAttack: 125, specialDefense: 90, speed: 100 },
    baseStatTotal: 580,
    isLegendary: true
  },
  {
    id: 146,
    name: "Moltres",
    japaneseName: "\u30D5\u30A1\u30A4\u30E4\u30FC (Fire)",
    types: ["Fire", "Flying"],
    genus: "Flame Pok\xE9mon",
    flavorText: "Known as the legendary bird of fire. Every flap of its wings creates a dazzling flash of flames.",
    generation: 1,
    height: 2,
    weight: 60,
    abilities: ["Pressure", "Flame Body"],
    stats: { hp: 90, attack: 100, defense: 90, specialAttack: 125, specialDefense: 85, speed: 90 },
    baseStatTotal: 580,
    isLegendary: true
  },
  {
    id: 147,
    name: "Dratini",
    japaneseName: "\u30DF\u30CB\u30EA\u30E5\u30A6 (Miniryu)",
    types: ["Dragon"],
    genus: "Dragon Pok\xE9mon",
    flavorText: "Long considered a mythical Pok\xE9mon until recently when a small colony was found living underwater.",
    generation: 1,
    height: 1.8,
    weight: 3.3,
    abilities: ["Shed Skin", "Marvel Scale"],
    stats: { hp: 41, attack: 64, defense: 45, specialAttack: 50, specialDefense: 50, speed: 50 },
    baseStatTotal: 300
  },
  {
    id: 148,
    name: "Dragonair",
    japaneseName: "\u30CF\u30AF\u30EA\u30E5\u30FC (Hakuryu)",
    types: ["Dragon"],
    genus: "Dragon Pok\xE9mon",
    flavorText: "A mystical Pok\xE9mon that exudes a gentle aura. Has the ability to change climate conditions.",
    generation: 1,
    height: 4,
    weight: 16.5,
    abilities: ["Shed Skin", "Marvel Scale"],
    stats: { hp: 61, attack: 84, defense: 65, specialAttack: 70, specialDefense: 70, speed: 70 },
    baseStatTotal: 420
  },
  {
    id: 149,
    name: "Dragonite",
    japaneseName: "\u30AB\u30A4\u30EA\u30E5\u30FC (Kairyu)",
    types: ["Dragon", "Flying"],
    genus: "Dragon Pok\xE9mon",
    flavorText: "An extremely rarely seen marine Pok\xE9mon. Its intelligence is said to match that of humans.",
    generation: 1,
    height: 2.2,
    weight: 210,
    abilities: ["Inner Focus", "Multiscale"],
    stats: { hp: 91, attack: 134, defense: 95, specialAttack: 100, specialDefense: 100, speed: 80 },
    baseStatTotal: 600
  },
  {
    id: 150,
    name: "Mewtwo",
    japaneseName: "\u30DF\u30E5\u30A6\u30C4\u30FC (Mewtwo)",
    types: ["Psychic"],
    genus: "Genetic Pok\xE9mon",
    flavorText: "It was created by a scientist after years of horrific gene splicing and DNA engineering experiments.",
    generation: 1,
    height: 2,
    weight: 122,
    abilities: ["Pressure", "Unnerve"],
    stats: { hp: 106, attack: 110, defense: 90, specialAttack: 154, specialDefense: 90, speed: 130 },
    baseStatTotal: 680,
    isLegendary: true
  },
  {
    id: 151,
    name: "Mew",
    japaneseName: "\u30DF\u30E5\u30A6 (Mew)",
    types: ["Psychic"],
    genus: "New Species Pok\xE9mon",
    flavorText: "So rare that it is still said to be a mirage by many experts. Only a few people have seen it.",
    generation: 1,
    height: 0.4,
    weight: 4,
    abilities: ["Synchronize"],
    stats: { hp: 100, attack: 100, defense: 100, specialAttack: 100, specialDefense: 100, speed: 100 },
    baseStatTotal: 600,
    isLegendary: true
  }
];

// src/pokemonRegionsData.ts
function expandRegion(entries, generation) {
  return entries.map(([id, name, japaneseName, types, genus, height, weight, abilities, s, flavorText, isLegendary]) => ({
    id,
    name,
    japaneseName,
    types,
    genus,
    flavorText,
    generation,
    height,
    weight,
    abilities,
    stats: {
      hp: s[0],
      attack: s[1],
      defense: s[2],
      specialAttack: s[3],
      specialDefense: s[4],
      speed: s[5]
    },
    baseStatTotal: s[0] + s[1] + s[2] + s[3] + s[4] + s[5],
    ...isLegendary ? { isLegendary: true } : {}
  }));
}
var GEN2_RAW = [
  [152, "Chikorita", "\u30C1\u30B3\u30EA\u30FC\u30BF (Chicorita)", ["Grass"], "Leaf Pok\xE9mon", 0.9, 6.4, ["Overgrow", "Leaf Guard"], [45, 49, 65, 49, 65, 45], "A sweet aroma gently wafts from the leaf on its head. It is docile and loves to soak up sun rays."],
  [153, "Bayleef", "\u30D9\u30A4\u30EA\u30FC\u30D5 (Bayleef)", ["Grass"], "Leaf Pok\xE9mon", 1.2, 15.8, ["Overgrow", "Leaf Guard"], [60, 62, 80, 63, 80, 60], "The scent of spices comes from around its neck. Somehow, sniffing it makes you want to fight."],
  [154, "Meganium", "\u30E1\u30AC\u30CB\u30A6\u30E0 (Meganium)", ["Grass"], "Herb Pok\xE9mon", 1.8, 100.5, ["Overgrow", "Leaf Guard"], [80, 82, 100, 83, 100, 80], "The aroma that rises from its petals contains a substance that calms aggressive feelings."],
  [155, "Cyndaquil", "\u30D2\u30CE\u30A2\u30E9\u30B7 (Hinoarashi)", ["Fire"], "Fire Mouse Pok\xE9mon", 0.5, 7.9, ["Blaze", "Flash Fire"], [39, 52, 43, 60, 50, 65], "It is timid and always curls itself up in a ball. If attacked, it flares up its back for protection."],
  [156, "Quilava", "\u30DE\u30B0\u30DE\u30E9\u30B7 (Magmarashi)", ["Fire"], "Volcano Pok\xE9mon", 0.9, 19, ["Blaze", "Flash Fire"], [58, 64, 58, 80, 65, 80], "Be careful if it turns its back during battle. It means that it will attack with the fire on its back."],
  [157, "Typhlosion", "\u30D0\u30AF\u30D5\u30FC\u30F3 (Bakphoon)", ["Fire"], "Volcano Pok\xE9mon", 1.7, 79.5, ["Blaze", "Flash Fire"], [78, 84, 78, 109, 85, 100], "If its rage peaks, it becomes so hot that anything that touches it will instantly go up in flames."],
  [158, "Totodile", "\u30EF\u30CB\u30CE\u30B3 (Waninoko)", ["Water"], "Big Jaw Pok\xE9mon", 0.6, 9.5, ["Torrent", "Sheer Force"], [50, 65, 64, 44, 48, 43], "Its well-developed jaws are powerful and capable of crushing anything. Even its trainer must be careful."],
  [159, "Croconaw", "\u30A2\u30EA\u30B2\u30A4\u30C4 (Alligates)", ["Water"], "Big Jaw Pok\xE9mon", 1.1, 25, ["Torrent", "Sheer Force"], [65, 80, 80, 59, 63, 58], "If it loses a fang, a new one grows back in its place. There are always 48 fangs lining its mouth."],
  [160, "Feraligatr", "\u30AA\u30FC\u30C0\u30A4\u30EB (Ordile)", ["Water"], "Big Jaw Pok\xE9mon", 2.3, 88.8, ["Torrent", "Sheer Force"], [85, 105, 100, 79, 83, 78], "When it bites with its massive and powerful jaws, it shakes its head and savagely tears its victim up."],
  [161, "Sentret", "\u30AA\u30BF\u30C1 (Otachi)", ["Normal"], "Scout Pok\xE9mon", 0.8, 6, ["Run Away", "Keen Eye", "Frisk"], [35, 46, 34, 35, 45, 20], "A very cautious Pok\xE9mon, it raises itself up using its tail to get a better view of its surroundings."],
  [162, "Furret", "\u30AA\u30AA\u30BF\u30C1 (Ootachi)", ["Normal"], "Long Body Pok\xE9mon", 1.8, 32.5, ["Run Away", "Keen Eye", "Frisk"], [85, 76, 64, 45, 55, 90], "It makes a nest to suit its long and skinny body. The nest is impossible for other Pok\xE9mon to enter."],
  [163, "Hoothoot", "\u30DB\u30FC\u30DB\u30FC (Hoho)", ["Normal", "Flying"], "Owl Pok\xE9mon", 0.7, 21.2, ["Insomnia", "Keen Eye", "Tinted Lens"], [60, 30, 30, 36, 56, 50], "It always stands on one foot. It changes feet so fast, the movement can rarely be seen."],
  [164, "Noctowl", "\u30E8\u30EB\u30CE\u30BA\u30AF (Yorunozuku)", ["Normal", "Flying"], "Owl Pok\xE9mon", 1.6, 40.8, ["Insomnia", "Keen Eye", "Tinted Lens"], [100, 50, 50, 86, 96, 70], "Its eyes are specially adapted. They concentrate even faint light and enable it to see in the dark."],
  [165, "Ledyba", "\u30EC\u30C7\u30A3\u30D0 (Rediba)", ["Bug", "Flying"], "Five Star Pok\xE9mon", 1, 10.8, ["Swarm", "Early Bird", "Rattled"], [40, 20, 30, 40, 80, 55], "It is very timid. It will be afraid to move if it is alone. But it will be active if it is in a group."],
  [166, "Ledian", "\u30EC\u30C7\u30A3\u30A2\u30F3 (Redian)", ["Bug", "Flying"], "Five Star Pok\xE9mon", 1.4, 35.6, ["Swarm", "Early Bird", "Iron Fist"], [55, 35, 50, 55, 110, 85], "When the stars flicker in the night sky, it flutters about, scattering a glowing powder."],
  [167, "Spinarak", "\u30A4\u30C8\u30DE\u30EB (Itomaru)", ["Bug", "Poison"], "String Spit Pok\xE9mon", 0.5, 8.5, ["Swarm", "Insomnia", "Sniper"], [40, 60, 40, 40, 40, 30], "It lies still in the same pose for days in its web, waiting for its unsuspecting prey to wander close."],
  [168, "Ariados", "\u30A2\u30EA\u30A2\u30C9\u30B9 (Ariados)", ["Bug", "Poison"], "Long Leg Pok\xE9mon", 1.1, 33.5, ["Swarm", "Insomnia", "Sniper"], [70, 90, 70, 60, 70, 40], "It spins string not only from its rear but also from its mouth. It is hard to tell which end is which."],
  [169, "Crobat", "\u30AF\u30ED\u30D0\u30C3\u30C8 (Crobat)", ["Poison", "Flying"], "Bat Pok\xE9mon", 1.8, 75, ["Inner Focus", "Infiltrator"], [85, 90, 80, 70, 80, 130], "It flies so silently through the dark on its four wings that it may not be noticed even when nearby."],
  [170, "Chinchou", "\u30C1\u30E7\u30F3\u30C1\u30FC (Chonchie)", ["Water", "Electric"], "Angler Pok\xE9mon", 0.5, 12, ["Volt Absorb", "Illuminate", "Water Absorb"], [75, 38, 38, 56, 56, 67], "It shoots positive and negative electricity between the tips of its two antennae and zaps its enemies."],
  [171, "Lanturn", "\u30E9\u30F3\u30BF\u30FC\u30F3 (Lantern)", ["Water", "Electric"], "Light Pok\xE9mon", 1.2, 22.5, ["Volt Absorb", "Illuminate", "Water Absorb"], [125, 58, 58, 76, 76, 67], "The light it emits is so bright that it can illuminate the sea surface from a depth of over three miles."],
  [172, "Pichu", "\u30D4\u30C1\u30E5\u30FC (Pichu)", ["Electric"], "Tiny Mouse Pok\xE9mon", 0.3, 2, ["Static", "Lightning Rod"], [20, 40, 15, 35, 35, 60], "It is not yet skilled at storing electricity. It may send out a jolt if amused or startled."],
  [173, "Cleffa", "\u30D4\u30A3 (Py)", ["Fairy"], "Star Shape Pok\xE9mon", 0.3, 3, ["Cute Charm", "Magic Guard", "Friend Guard"], [50, 25, 28, 45, 55, 15], "Because of its unusual, star-like silhouette, people believe that it came here on a meteor."],
  [174, "Igglybuff", "\u30D7\u30D7\u30EA\u30F3 (Pupurin)", ["Normal", "Fairy"], "Balloon Pok\xE9mon", 0.3, 1, ["Cute Charm", "Competitive", "Friend Guard"], [90, 30, 15, 40, 20, 15], "It has a very soft body. If it starts to roll, it will bounce all over and be impossible to stop."],
  [175, "Togepi", "\u30C8\u30B2\u30D4\u30FC (Togepy)", ["Fairy"], "Spike Ball Pok\xE9mon", 0.3, 1.5, ["Hustle", "Serene Grace", "Super Luck"], [35, 20, 65, 40, 65, 20], "The shell seems to be filled with joy. It is said that it will share good luck when treated kindly."],
  [176, "Togetic", "\u30C8\u30B2\u30C1\u30C3\u30AF (Togechick)", ["Fairy", "Flying"], "Happiness Pok\xE9mon", 0.6, 3.2, ["Hustle", "Serene Grace", "Super Luck"], [55, 40, 85, 80, 105, 40], "They say that it will appear before kindhearted, caring people and shower them with happiness."],
  [177, "Natu", "\u30CD\u30A4\u30C6\u30A3 (Naty)", ["Psychic", "Flying"], "Tiny Bird Pok\xE9mon", 0.2, 2, ["Synchronize", "Early Bird", "Magic Bounce"], [40, 50, 45, 70, 45, 70], "Because its wings are not yet fully grown, it has to hop to get around. It is always staring at something."],
  [178, "Xatu", "\u30CD\u30A4\u30C6\u30A3\u30AA (Natio)", ["Psychic", "Flying"], "Mystic Pok\xE9mon", 1.5, 15, ["Synchronize", "Early Bird", "Magic Bounce"], [65, 75, 70, 95, 70, 95], "They say that it stays still and quiet because it is seeing both the past and future at the same time."],
  [179, "Mareep", "\u30E1\u30EA\u30FC\u30D7 (Merriep)", ["Electric"], "Wool Pok\xE9mon", 0.6, 7.8, ["Static", "Plus"], [55, 40, 40, 65, 45, 35], "If static electricity builds in its body, its fleece doubles in volume. Touching it will shock you."],
  [180, "Flaaffy", "\u30E2\u30B3\u30B3 (Mokoko)", ["Electric"], "Wool Pok\xE9mon", 0.8, 13.3, ["Static", "Plus"], [70, 55, 55, 80, 60, 45], "As a result of storing too much electricity, it developed patches where even downy wool will not grow."],
  [181, "Ampharos", "\u30C7\u30F3\u30EA\u30E5\u30A6 (Denryu)", ["Electric"], "Light Pok\xE9mon", 1.4, 61.5, ["Static", "Plus"], [90, 75, 85, 115, 90, 55], "The tail tip shines brightly and can be seen from far away. It acts as a beacon for lost people."],
  [182, "Bellossom", "\u30AD\u30EC\u30A4\u30CF\u30CA (Kireihana)", ["Grass"], "Flower Pok\xE9mon", 0.4, 5.8, ["Chlorophyll", "Healer"], [75, 80, 95, 90, 100, 50], "Bellossom gather at times and appear to dance. They say that the dance is a ritual to summon the sun."],
  [183, "Marill", "\u30DE\u30EA\u30EB (Maril)", ["Water", "Fairy"], "Aqua Mouse Pok\xE9mon", 0.4, 8.5, ["Thick Fat", "Huge Power", "Sap Sipper"], [70, 20, 50, 20, 50, 40], "The tip of its tail, which contains oil that is lighter than water, lets it swim without drowning."],
  [184, "Azumarill", "\u30DE\u30EA\u30EB\u30EA (Marilli)", ["Water", "Fairy"], "Aqua Rabbit Pok\xE9mon", 0.8, 28.5, ["Thick Fat", "Huge Power", "Sap Sipper"], [100, 50, 80, 60, 80, 50], "By keeping still and listening intently, it can tell what is in even wild, fast-moving rivers."],
  [185, "Sudowoodo", "\u30A6\u30BD\u30C3\u30AD\u30FC (Usokkie)", ["Rock"], "Imitation Pok\xE9mon", 1.2, 38, ["Sturdy", "Rock Head", "Rattled"], [70, 100, 115, 30, 65, 30], "Although it always pretends to be a tree, its composition appears to be closer to a rock than a plant."],
  [186, "Politoed", "\u30CB\u30E7\u30ED\u30C8\u30CE (Nyorotono)", ["Water"], "Frog Pok\xE9mon", 1.1, 33.9, ["Water Absorb", "Damp", "Drizzle"], [90, 75, 75, 90, 100, 70], "If Poliwag and Poliwhirl hear its echoing cry, they respond by gathering from far and wide."],
  [187, "Hoppip", "\u30CF\u30CD\u30C3\u30B3 (Hanecco)", ["Grass", "Flying"], "Cottonweed Pok\xE9mon", 0.4, 0.5, ["Chlorophyll", "Leaf Guard", "Infiltrator"], [35, 35, 40, 35, 55, 50], "To keep from being blown away by the wind, they gather in clusters. They do enjoy gentle breezes, though."],
  [188, "Skiploom", "\u30DD\u30DD\u30C3\u30B3 (Popocco)", ["Grass", "Flying"], "Cottonweed Pok\xE9mon", 0.6, 1, ["Chlorophyll", "Leaf Guard", "Infiltrator"], [55, 45, 50, 45, 65, 80], "The bloom on top of its head opens and closes as the temperature fluctuates up and down."],
  [189, "Jumpluff", "\u30EF\u30BF\u30C3\u30B3 (Watacco)", ["Grass", "Flying"], "Cottonweed Pok\xE9mon", 0.8, 3, ["Chlorophyll", "Leaf Guard", "Infiltrator"], [75, 55, 70, 55, 95, 110], "Once it catches the wind, it deftly controls its cotton-puff spores to float, even around the world."],
  [190, "Aipom", "\u30A8\u30A4\u30D1\u30E0 (Eipam)", ["Normal"], "Long Tail Pok\xE9mon", 0.8, 11.5, ["Run Away", "Pickup", "Skill Link"], [55, 70, 55, 40, 55, 85], "Its tail is so powerful that it can use it to grab a tree branch and hold itself up in the air."],
  [191, "Sunkern", "\u30D2\u30DE\u30CA\u30C3\u30C4 (Himanuts)", ["Grass"], "Seed Pok\xE9mon", 0.3, 1.8, ["Chlorophyll", "Solar Power", "Early Bird"], [30, 30, 30, 30, 30, 30], "It may drop out of the sky suddenly. If attacked by a Spearow, it will violently shake its leaves."],
  [192, "Sunflora", "\u30AD\u30DE\u30EF\u30EA (Kimawari)", ["Grass"], "Sun Pok\xE9mon", 0.8, 8.5, ["Chlorophyll", "Solar Power", "Early Bird"], [75, 75, 55, 105, 85, 30], "It converts sunlight into energy. In the darkness after sunset, it closes its petals and becomes still."],
  [193, "Yanma", "\u30E4\u30F3\u30E4\u30F3\u30DE (Yanyanma)", ["Bug", "Flying"], "Clear Wing Pok\xE9mon", 1.2, 38, ["Speed Boost", "Compound Eyes", "Frisk"], [65, 65, 45, 75, 45, 95], "If it flaps its wings really fast, it can generate shock waves that will shatter windows in the area."],
  [194, "Wooper", "\u30A6\u30D1\u30FC (Upah)", ["Water", "Ground"], "Water Fish Pok\xE9mon", 0.4, 8.5, ["Damp", "Water Absorb", "Unaware"], [55, 45, 45, 25, 25, 15], "This Pok\xE9mon lives in cold water. It will leave the water to search for food when it gets cold outside."],
  [195, "Quagsire", "\u30CC\u30AA\u30FC (Nuoh)", ["Water", "Ground"], "Water Fish Pok\xE9mon", 1.4, 75, ["Damp", "Water Absorb", "Unaware"], [95, 85, 85, 65, 65, 35], "This carefree Pok\xE9mon has an easygoing nature. While swimming, it always bumps into boat hulls."],
  [196, "Espeon", "\u30A8\u30FC\u30D5\u30A3 (Eifie)", ["Psychic"], "Sun Pok\xE9mon", 0.9, 26.5, ["Synchronize", "Magic Bounce"], [65, 65, 60, 130, 95, 110], "It uses the fine hair that covers its body to sense air currents and predict its enemy actions."],
  [197, "Umbreon", "\u30D6\u30E9\u30C3\u30AD\u30FC (Blacky)", ["Dark"], "Moonlight Pok\xE9mon", 1, 27, ["Synchronize", "Inner Focus"], [95, 65, 110, 60, 130, 65], "When agitated, this Pok\xE9mon protects itself by spraying poisonous sweat from its pores."],
  [198, "Murkrow", "\u30E4\u30DF\u30AB\u30E9\u30B9 (Yamikarasu)", ["Dark", "Flying"], "Darkness Pok\xE9mon", 0.5, 2.1, ["Insomnia", "Super Luck", "Prankster"], [60, 85, 42, 85, 42, 91], "Feared and loathed by many, it is believed to bring misfortune to all those who see it at night."],
  [199, "Slowking", "\u30E4\u30C9\u30AD\u30F3\u30B0 (Yadoking)", ["Water", "Psychic"], "Royal Pok\xE9mon", 2, 79.5, ["Oblivious", "Own Tempo", "Regenerator"], [95, 75, 80, 100, 110, 30], "It has incredible intellect and intuition. Whatever the situation, it remains calm and collected."],
  [200, "Misdreavus", "\u30E0\u30A6\u30DE (Muma)", ["Ghost"], "Screech Pok\xE9mon", 0.7, 1, ["Levitate"], [60, 60, 60, 85, 85, 85], "It likes playing tricks such as screaming and wailing to startle people at night."],
  [201, "Unown", "\u30A2\u30F3\u30CE\u30FC\u30F3 (Unknown)", ["Psychic"], "Symbol Pok\xE9mon", 0.5, 5, ["Levitate"], [48, 72, 48, 72, 48, 48], "Their shapes look like hieroglyphs on ancient tablets. It is said that the two are somehow related."],
  [202, "Wobbuffet", "\u30BD\u30FC\u30CA\u30F3\u30B9 (Sonans)", ["Psychic"], "Patient Pok\xE9mon", 1.3, 28.5, ["Shadow Tag", "Telepathy"], [190, 33, 58, 33, 58, 33], "It hates light and shock. If attacked, it inflates its body to pump up its counterstrike."],
  [203, "Girafarig", "\u30AD\u30EA\u30F3\u30EA\u30AD (Kirinriki)", ["Normal", "Psychic"], "Long Neck Pok\xE9mon", 1.5, 41.5, ["Inner Focus", "Early Bird", "Sap Sipper"], [70, 80, 65, 90, 65, 85], "Its tail has a small brain of its own. Beware! If you get close, it may react to your scent and bite."],
  [204, "Pineco", "\u30AF\u30CC\u30AE\u30C0\u30DE (Kunugidama)", ["Bug"], "Bagworm Pok\xE9mon", 0.6, 7.2, ["Sturdy", "Overcoat"], [50, 65, 90, 35, 35, 15], "It likes to make its shell thicker by adding layers of tree bark. The additional weight does not bother it."],
  [205, "Forretress", "\u30D5\u30A9\u30EC\u30C8\u30B9 (Foretos)", ["Bug", "Steel"], "Bagworm Pok\xE9mon", 1.2, 125.8, ["Sturdy", "Overcoat"], [75, 90, 140, 60, 60, 40], "Its entire body is shielded by a steel-hard shell. What lurks inside the armor is a total mystery."],
  [206, "Dunsparce", "\u30CE\u30B3\u30C3\u30C1 (Nokocchi)", ["Normal"], "Land Snake Pok\xE9mon", 1.5, 14, ["Serene Grace", "Run Away", "Rattled"], [100, 70, 70, 65, 65, 45], "When spotted, this Pok\xE9mon escapes backward by furiously boring into the ground with its tail."],
  [207, "Gligar", "\u30B0\u30E9\u30A4\u30AC\u30FC (Gliger)", ["Ground", "Flying"], "Fly Scorpion Pok\xE9mon", 1.1, 64.8, ["Hyper Cutter", "Sand Veil", "Immunity"], [65, 75, 105, 35, 65, 85], "It flies straight at its target face, then clamps down on the startled victim to inject poison."],
  [208, "Steelix", "\u30CF\u30AC\u30CD\u30FC\u30EB (Haganeil)", ["Steel", "Ground"], "Iron Snake Pok\xE9mon", 9.2, 400, ["Rock Head", "Sturdy", "Sheer Force"], [75, 85, 200, 55, 65, 30], "Its body has been compressed deep under the ground. As a result, it is even harder than a diamond."],
  [209, "Snubbull", "\u30D6\u30EB\u30FC (Bulu)", ["Fairy"], "Fairy Pok\xE9mon", 0.6, 7.8, ["Intimidate", "Run Away", "Rattled"], [60, 80, 50, 40, 40, 30], "Although it looks frightening, it is actually kind and affectionate. It is very popular among women."],
  [210, "Granbull", "\u30B0\u30E9\u30F3\u30D6\u30EB (Granbulu)", ["Fairy"], "Fairy Pok\xE9mon", 1.4, 48.7, ["Intimidate", "Quick Feet", "Rattled"], [90, 120, 75, 60, 60, 45], "It is actually timid and easily spooked. If attacked, it flails about to fend off its attacker."],
  [211, "Qwilfish", "\u30CF\u30EA\u30FC\u30BB\u30F3 (Harysen)", ["Water", "Poison"], "Balloon Pok\xE9mon", 0.5, 3.9, ["Poison Point", "Swift Swim", "Intimidate"], [65, 95, 85, 55, 55, 85], "To fire its poison spikes, it must inflate its body by drinking over 2.6 gallons of water all at once."],
  [212, "Scizor", "\u30CF\u30C3\u30B5\u30E0 (Hassam)", ["Bug", "Steel"], "Pincer Pok\xE9mon", 1.8, 118, ["Swarm", "Technician", "Light Metal"], [70, 130, 100, 55, 80, 65], "It swings its eye-patterned pincers up to scare its foes. This makes it look like it has three heads."],
  [213, "Shuckle", "\u30C4\u30DC\u30C4\u30DC (Tsubotsubo)", ["Bug", "Rock"], "Mold Pok\xE9mon", 0.6, 20.5, ["Sturdy", "Gluttony", "Contrary"], [20, 10, 230, 10, 230, 5], "The Berries it stores in its vase-like shell decompose and become a gooey liquid."],
  [214, "Heracross", "\u30D8\u30E9\u30AF\u30ED\u30B9 (Heracros)", ["Bug", "Fighting"], "Single Horn Pok\xE9mon", 1.5, 54, ["Swarm", "Guts", "Moxie"], [80, 125, 75, 40, 95, 85], "This powerful Pok\xE9mon thrusts its prized horn under its enemies bellies, then lifts and throws them."],
  [215, "Sneasel", "\u30CB\u30E5\u30FC\u30E9 (Nyula)", ["Dark", "Ice"], "Sharp Claw Pok\xE9mon", 0.9, 28, ["Inner Focus", "Keen Eye", "Pickpocket"], [55, 95, 55, 35, 75, 115], "Its paws conceal sharp claws. If attacked, it suddenly extends the claws and startles its enemy."],
  [216, "Teddiursa", "\u30D2\u30E1\u30B0\u30DE (Himeguma)", ["Normal"], "Little Bear Pok\xE9mon", 0.6, 8.8, ["Pickup", "Quick Feet", "Honey Gather"], [60, 80, 50, 50, 50, 40], "If it finds honey, its crescent mark glows. It always licks its paws because they are soaked with honey."],
  [217, "Ursaring", "\u30EA\u30F3\u30B0\u30DE (Ringuma)", ["Normal"], "Hibernator Pok\xE9mon", 1.8, 125.8, ["Guts", "Quick Feet", "Unnerve"], [90, 130, 75, 75, 75, 55], "Although it is a good climber, it prefers to snap trees with its forelegs and eat fallen Berries."],
  [218, "Slugma", "\u30DE\u30B0\u30DE\u30C3\u30B0 (Magmag)", ["Fire"], "Lava Pok\xE9mon", 0.7, 35, ["Magma Armor", "Flame Body", "Weak Armor"], [40, 40, 40, 70, 40, 20], "It never sleeps. It has to keep moving because if it stopped, its magma body would cool and harden."],
  [219, "Magcargo", "\u30DE\u30B0\u30AB\u30EB\u30B4 (Magcargot)", ["Fire", "Rock"], "Lava Pok\xE9mon", 0.8, 55, ["Magma Armor", "Flame Body", "Weak Armor"], [60, 50, 120, 90, 80, 30], "The shell on its back is just skin that has cooled and hardened. It breaks easily with a slight touch."],
  [220, "Swinub", "\u30A6\u30EA\u30E0\u30FC (Urimoo)", ["Ice", "Ground"], "Pig Pok\xE9mon", 0.4, 6.5, ["Oblivious", "Snow Cloak", "Thick Fat"], [50, 50, 40, 30, 30, 50], "It rubs its snout on the ground to find and dig up food. It sometimes discovers hot springs."],
  [221, "Piloswine", "\u30A4\u30CE\u30E0\u30FC (Inomoo)", ["Ice", "Ground"], "Swine Pok\xE9mon", 1.1, 55.8, ["Oblivious", "Snow Cloak", "Thick Fat"], [100, 100, 80, 60, 60, 50], "Because the long hair all over its body obscures its sight, it just keeps charging repeatedly."],
  [222, "Corsola", "\u30B5\u30CB\u30FC\u30B4 (Sunnygo)", ["Water", "Rock"], "Coral Pok\xE9mon", 0.6, 5, ["Hustle", "Natural Cure", "Regenerator"], [65, 55, 95, 65, 95, 35], "It continuously sheds and grows. The tip of its head is prized as a treasure because of its beauty."],
  [223, "Remoraid", "\u30C6\u30C3\u30DD\u30A6\u30AA (Teppouo)", ["Water"], "Jet Pok\xE9mon", 0.6, 12, ["Hustle", "Sniper", "Moody"], [35, 65, 35, 65, 35, 65], "It has superb accuracy. The water it shoots out can strike even moving prey from more than 300 feet."],
  [224, "Octillery", "\u30AA\u30AF\u30BF\u30F3 (Okutank)", ["Water"], "Jet Pok\xE9mon", 0.9, 28.5, ["Suction Cups", "Sniper", "Moody"], [75, 105, 75, 105, 75, 45], "It traps enemies with its suction-cupped tentacles then smashes them with its rock-hard head."],
  [225, "Delibird", "\u30C7\u30EA\u30D0\u30FC\u30C9 (Delibird)", ["Ice", "Flying"], "Delivery Pok\xE9mon", 0.9, 16, ["Vital Spirit", "Hustle", "Insomnia"], [45, 55, 45, 65, 45, 75], "It carries food all day long. There are tales about lost people who were saved by the food it had."],
  [226, "Mantine", "\u30DE\u30F3\u30BF\u30A4\u30F3 (Mantain)", ["Water", "Flying"], "Kite Pok\xE9mon", 2.1, 220, ["Swift Swim", "Water Absorb", "Water Veil"], [85, 40, 70, 80, 140, 70], "As it majestically swims, it doesn not care if Remoraid attach to it to scavenge for its leftovers."],
  [227, "Skarmory", "\u30A8\u30A2\u30FC\u30E0\u30C9 (Airmd)", ["Steel", "Flying"], "Armor Bird Pok\xE9mon", 1.7, 50.5, ["Keen Eye", "Sturdy", "Weak Armor"], [65, 80, 140, 40, 70, 70], "Its sturdy wings look heavy, but they are actually hollow and light, allowing it to fly freely in the sky."],
  [228, "Houndour", "\u30C7\u30EB\u30D3\u30EB (Delvil)", ["Dark", "Fire"], "Dark Pok\xE9mon", 0.6, 10.8, ["Early Bird", "Flash Fire", "Unnerve"], [45, 60, 30, 80, 50, 65], "It uses different kinds of cries for communicating with others of its kind and for pursuing its prey."],
  [229, "Houndoom", "\u30D8\u30EB\u30AC\u30FC (Hellgar)", ["Dark", "Fire"], "Dark Pok\xE9mon", 1.4, 35, ["Early Bird", "Flash Fire", "Unnerve"], [75, 90, 50, 110, 80, 95], "If you are burned by the flames it shoots from its mouth, the pain will never go away."],
  [230, "Kingdra", "\u30AD\u30F3\u30B0\u30C9\u30E9 (Kingdra)", ["Water", "Dragon"], "Dragon Pok\xE9mon", 1.8, 152, ["Swift Swim", "Sniper", "Damp"], [75, 95, 95, 95, 95, 85], "It is said that it usually hides in underwater caves. It can create whirlpools by yawning."],
  [231, "Phanpy", "\u30B4\u30DE\u30BE\u30A6 (Gomazou)", ["Ground"], "Long Nose Pok\xE9mon", 0.5, 33.5, ["Pickup", "Sand Veil"], [90, 60, 60, 40, 40, 40], "It swings its long snout around playfully, but because it is so strong, that can be dangerous."],
  [232, "Donphan", "\u30C9\u30F3\u30D5\u30A1\u30F3 (Donphan)", ["Ground"], "Armor Pok\xE9mon", 1.1, 120, ["Sturdy", "Sand Veil"], [90, 120, 120, 60, 60, 50], "It has sharp, hard tusks and a rugged hide. Its Tackle is strong enough to knock down a house."],
  [233, "Porygon2", "\u30DD\u30EA\u30B4\u30F32 (Porygon2)", ["Normal"], "Virtual Pok\xE9mon", 0.6, 32.5, ["Trace", "Download", "Analytic"], [85, 80, 90, 105, 95, 60], "This upgraded version of Porygon is designed for space exploration. It cannot fly, though."],
  [234, "Stantler", "\u30AA\u30C9\u30B7\u30B7 (Odoshishi)", ["Normal"], "Big Horn Pok\xE9mon", 1.4, 71.2, ["Intimidate", "Frisk", "Sap Sipper"], [73, 95, 62, 85, 65, 85], "The curved antlers subtly change the flow of air to create a strange space where reality is distorted."],
  [235, "Smeargle", "\u30C9\u30FC\u30D6\u30EB (Doble)", ["Normal"], "Painter Pok\xE9mon", 1.2, 58, ["Own Tempo", "Technician", "Moody"], [55, 20, 35, 20, 45, 75], "A special fluid oozes from the tip of its tail. It paints the fluid everywhere to mark its territory."],
  [236, "Tyrogue", "\u30D0\u30EB\u30AD\u30FC (Balkie)", ["Fighting"], "Scuffle Pok\xE9mon", 0.7, 21, ["Guts", "Steadfast", "Vital Spirit"], [35, 35, 35, 35, 35, 35], "It is always bursting with energy. To make itself stronger, it keeps on fighting even if it loses."],
  [237, "Hitmontop", "\u30AB\u30DD\u30A8\u30E9\u30FC (Kapoerer)", ["Fighting"], "Handstand Pok\xE9mon", 1.4, 48, ["Intimidate", "Technician", "Steadfast"], [50, 95, 95, 35, 110, 70], "If you become enchanted by its smooth, elegant, dance-like kicks, you may get drilled hard."],
  [238, "Smoochum", "\u30E0\u30C1\u30E5\u30FC\u30EB (Muchul)", ["Ice", "Psychic"], "Kiss Pok\xE9mon", 0.4, 6, ["Oblivious", "Forewarn", "Hydration"], [45, 30, 15, 85, 65, 65], "Its lips are the most sensitive parts on its body. It always uses its lips first to examine things."],
  [239, "Elekid", "\u30A8\u30EC\u30AD\u30C3\u30C9 (Elekid)", ["Electric"], "Electric Pok\xE9mon", 0.6, 23.5, ["Static", "Vital Spirit"], [45, 63, 37, 65, 55, 95], "It rotates its arms to generate electricity, but it tires easily, so it charges up only a little bit."],
  [240, "Magby", "\u30D6\u30D3\u30A3 (Buby)", ["Fire"], "Live Coal Pok\xE9mon", 0.7, 21.4, ["Flame Body", "Vital Spirit"], [45, 75, 37, 70, 55, 83], "Each and every time it inhales and exhales, hot embers trickle out of its mouth and nostrils."],
  [241, "Miltank", "\u30DF\u30EB\u30BF\u30F3\u30AF (Miltank)", ["Normal"], "Milk Cow Pok\xE9mon", 1.2, 75.5, ["Thick Fat", "Scrappy", "Sap Sipper"], [95, 80, 105, 40, 70, 100], "Its milk is packed with nutrition, making it the ultimate beverage for the sick or weary."],
  [242, "Blissey", "\u30CF\u30D4\u30CA\u30B9 (Happinas)", ["Normal"], "Happiness Pok\xE9mon", 1.5, 46.8, ["Natural Cure", "Serene Grace", "Healer"], [255, 10, 10, 75, 135, 55], "Anyone who takes even one bite of Blissey egg becomes unfailingly caring and pleasant to everyone."],
  [243, "Raikou", "\u30E9\u30A4\u30B3\u30A6 (Raikou)", ["Electric"], "Thunder Pok\xE9mon", 1.9, 178, ["Pressure", "Inner Focus"], [90, 85, 75, 115, 100, 115], "The rain clouds it carries let it fire thunderbolts at will. They say that it descended with lightning.", true],
  [244, "Entei", "\u30A8\u30F3\u30C6\u30A4 (Entei)", ["Fire"], "Volcano Pok\xE9mon", 2.1, 198, ["Pressure", "Inner Focus"], [115, 115, 85, 90, 75, 100], "Volcanoes erupt when it barks. Unable to restrain its extreme power, it races headlong around the land.", true],
  [245, "Suicune", "\u30B9\u30A4\u30AF\u30F3 (Suicune)", ["Water"], "Aurora Pok\xE9mon", 2, 187, ["Pressure", "Inner Focus"], [100, 75, 115, 90, 115, 85], "Said to be the reincarnation of north winds, it can instantly purify filthy, murky water.", true],
  [246, "Larvitar", "\u30E8\u30FC\u30AE\u30E9\u30B9 (Yogiras)", ["Rock", "Ground"], "Rock Skin Pok\xE9mon", 0.6, 72, ["Guts", "Sand Veil"], [50, 64, 50, 45, 50, 41], "It feeds on soil. After it has eaten a large mountain, it will fall asleep so it can grow."],
  [247, "Pupitar", "\u30B5\u30CA\u30AE\u30E9\u30B9 (Sanagiras)", ["Rock", "Ground"], "Hard Shell Pok\xE9mon", 1.2, 152, ["Shed Skin"], [70, 84, 70, 65, 70, 51], "Its shell is as hard as sheet rock, and it is also very strong. Its thrashing can topple a mountain."],
  [248, "Tyranitar", "\u30D0\u30F3\u30AE\u30E9\u30B9 (Bangiras)", ["Rock", "Dark"], "Armor Pok\xE9mon", 2, 202, ["Sand Stream", "Unnerve"], [100, 134, 110, 95, 100, 61], "Its body can not be harmed by any sort of attack, so it is very eager to make challenges against enemies."],
  [249, "Lugia", "\u30EB\u30AE\u30A2 (Lugia)", ["Psychic", "Flying"], "Diving Pok\xE9mon", 5.2, 216, ["Pressure", "Multiscale"], [106, 90, 130, 90, 154, 110], "It is said to be the guardian of the seas. It is rumored to have been seen on the night of a storm.", true],
  [250, "Ho-Oh", "\u30DB\u30A6\u30AA\u30A6 (Houou)", ["Fire", "Flying"], "Rainbow Pok\xE9mon", 3.8, 199, ["Pressure", "Regenerator"], [106, 130, 90, 110, 154, 90], "Legends claim this Pok\xE9mon flies the world skies continuously on its magnificent seven-colored wings.", true],
  [251, "Celebi", "\u30BB\u30EC\u30D3\u30A3 (Celebi)", ["Psychic", "Grass"], "Time Travel Pok\xE9mon", 0.6, 5, ["Natural Cure"], [100, 100, 100, 100, 100, 100], "This Pok\xE9mon wanders across time. Grass and trees flourish in the forests in which it has appeared.", true]
];
var GEN3_RAW = [
  [252, "Treecko", "\u30AD\u30E2\u30EA (Kimori)", ["Grass"], "Wood Gecko Pok\xE9mon", 0.5, 5, ["Overgrow", "Unburden"], [40, 45, 35, 65, 55, 70], "The soles of its feet are covered by countless tiny spikes, enabling it to walk on walls and ceilings."],
  [253, "Grovyle", "\u30B8\u30E5\u30D7\u30C8\u30EB (Juptile)", ["Grass"], "Wood Gecko Pok\xE9mon", 0.9, 21.6, ["Overgrow", "Unburden"], [50, 65, 45, 85, 65, 95], "Its strongly developed thigh muscles give it astounding agility, allowing it to leap from tree to tree."],
  [254, "Sceptile", "\u30B8\u30E5\u30AB\u30A4\u30F3 (Jukain)", ["Grass"], "Forest Pok\xE9mon", 1.7, 52.2, ["Overgrow", "Unburden"], [70, 85, 65, 105, 85, 120], "The leaves growing on Sceptile body are very sharp edged. It is unmatched in jungle battles."],
  [255, "Torchic", "\u30A2\u30C1\u30E3\u30E2 (Achamo)", ["Fire"], "Chick Pok\xE9mon", 0.4, 2.5, ["Blaze", "Speed Boost"], [45, 60, 40, 70, 50, 45], "A fire burns inside, so it feels very warm to hug. It launches fireballs of 1,800 degrees F."],
  [256, "Combusken", "\u30EF\u30AB\u30B7\u30E3\u30E2 (Wakasyamo)", ["Fire", "Fighting"], "Young Fowl Pok\xE9mon", 0.9, 19.5, ["Blaze", "Speed Boost"], [60, 85, 60, 85, 60, 55], "It boosts its concentration by emitting harsh cries. Its kicks have outstanding destructive power."],
  [257, "Blaziken", "\u30D0\u30B7\u30E3\u30FC\u30E2 (Bursyamo)", ["Fire", "Fighting"], "Blaze Pok\xE9mon", 1.9, 52, ["Blaze", "Speed Boost"], [80, 120, 70, 110, 70, 80], "When facing a tough foe, it looses flames from its wrists. Its powerful legs let it jump clear over buildings."],
  [258, "Mudkip", "\u30DF\u30BA\u30B4\u30ED\u30A6 (Mizugorou)", ["Water"], "Mud Fish Pok\xE9mon", 0.4, 7.6, ["Torrent", "Damp"], [50, 70, 50, 50, 50, 40], "The fin on Mudkip head acts as highly sensitive radar. Using it, it senses movements of water and air."],
  [259, "Marshtomp", "\u30CC\u30DE\u30AF\u30ED\u30FC (Numacraw)", ["Water", "Ground"], "Mud Fish Pok\xE9mon", 0.7, 28, ["Torrent", "Damp"], [70, 85, 70, 60, 70, 50], "The surface of its body is enveloped by a thin, sticky film that enables it to live on land."],
  [260, "Swampert", "\u30E9\u30B0\u30E9\u30FC\u30B8 (Laglarge)", ["Water", "Ground"], "Mud Fish Pok\xE9mon", 1.5, 81.9, ["Torrent", "Damp"], [100, 110, 90, 85, 90, 60], "Its arms are rock-hard. With one swing, it can batter down a boulder. It swims faster than a jet ski."],
  [261, "Poochyena", "\u30DD\u30C1\u30A8\u30CA (Pochiena)", ["Dark"], "Bite Pok\xE9mon", 0.5, 13.6, ["Run Away", "Quick Feet", "Rattled"], [35, 55, 35, 30, 30, 35], "It has a very tenacious nature. Its acute sense of smell lets it chase a chosen prey without ever losing track."],
  [262, "Mightyena", "\u30B0\u30E9\u30A8\u30CA (Guraena)", ["Dark"], "Bite Pok\xE9mon", 1, 37, ["Intimidate", "Quick Feet", "Moxie"], [70, 90, 70, 60, 60, 70], "It will always obey the commands of a skilled Trainer. Its behavior arises from living in packs in ancient times."],
  [263, "Zigzagoon", "\u30B8\u30B0\u30B6\u30B0\u30DE (Jiguzaguma)", ["Normal"], "Tiny Raccoon Pok\xE9mon", 0.4, 17.5, ["Pickup", "Gluttony", "Quick Feet"], [38, 30, 41, 30, 41, 60], "A Pok\xE9mon with abundant curiosity. It shows an interest in everything, so it always zigs and zags."],
  [264, "Linoone", "\u30DE\u30C3\u30B9\u30B0\u30DE (Massuguma)", ["Normal"], "Rushing Pok\xE9mon", 0.5, 32.5, ["Pickup", "Gluttony", "Quick Feet"], [78, 70, 61, 50, 61, 100], "When running in a straight line, it can easily top 60 miles per hour. However, it has a tough time with curved roads."],
  [265, "Wurmple", "\u30B1\u30E0\u30C3\u30BD (Kemusso)", ["Bug"], "Worm Pok\xE9mon", 0.3, 3.6, ["Shield Dust", "Run Away"], [45, 45, 35, 20, 30, 20], "It loves to eat leaves. If it is attacked by a Starly, it will defend itself with its spiked rear."],
  [266, "Silcoon", "\u30AB\u30E9\u30B5\u30EA\u30B9 (Karasalis)", ["Bug"], "Cocoon Pok\xE9mon", 0.6, 10, ["Shed Skin"], [50, 35, 55, 25, 25, 15], "It anchors itself to a tree branch with silk threads and waits patiently for evolution."],
  [267, "Beautifly", "\u30A2\u30B2\u30CF\u30F3\u30C8 (Agehunt)", ["Bug", "Flying"], "Butterfly Pok\xE9mon", 1, 28.4, ["Swarm", "Rivalry"], [60, 70, 50, 100, 50, 65], "Despite its appearance, it has an aggressive nature. It attacks by jabbing with its long, thin mouth."],
  [268, "Cascoon", "\u30DE\u30E6\u30EB\u30C9 (Mayuld)", ["Bug"], "Cocoon Pok\xE9mon", 0.7, 11.5, ["Shed Skin"], [50, 35, 55, 25, 25, 15], "Its body, which is made of soft silk, hardens over time. When cracks appear, evolution is near."],
  [269, "Dustox", "\u30C9\u30AF\u30B1\u30A4\u30EB (Dokucale)", ["Bug", "Poison"], "Poison Moth Pok\xE9mon", 1.2, 31.6, ["Shield Dust", "Compound Eyes"], [60, 50, 70, 50, 90, 65], "It scatters horribly toxic dust when it senses danger. They tend to gather in the glow of streetlamps at night."],
  [270, "Lotad", "\u30CF\u30B9\u30DC\u30FC (Hassboh)", ["Water", "Grass"], "Water Weed Pok\xE9mon", 0.5, 2.6, ["Swift Swim", "Rain Dish", "Own Tempo"], [40, 30, 30, 40, 50, 30], "It searches about for clean water. If it does not drink water for too long, the leaf on its head wilts."],
  [271, "Lombre", "\u30CF\u30B9\u30D6\u30EC\u30ED (Hasubrero)", ["Water", "Grass"], "Jolly Pok\xE9mon", 1.2, 32.5, ["Swift Swim", "Rain Dish", "Own Tempo"], [60, 50, 50, 60, 70, 50], "It lives at the water edge where it is sunny. It sleeps on a bed of water grass by day and becomes active at night."],
  [272, "Ludicolo", "\u30EB\u30F3\u30D1\u30C3\u30D1 (Runpappa)", ["Water", "Grass"], "Carefree Pok\xE9mon", 1.5, 55, ["Swift Swim", "Rain Dish", "Own Tempo"], [80, 70, 70, 90, 100, 70], "The rhythm of bright, festive music activates Ludicolo cells, making it more powerful."],
  [273, "Seedot", "\u30BF\u30CD\u30DC\u30FC (Taneboh)", ["Grass"], "Acorn Pok\xE9mon", 0.5, 4, ["Chlorophyll", "Early Bird", "Pickpocket"], [40, 40, 50, 30, 30, 30], "If it remains still, it becomes impossible to distinguish from real nuts. It delights in surprising foraging Pidgey."],
  [274, "Nuzleaf", "\u30B3\u30CE\u30CF\u30CA (Konohana)", ["Grass", "Dark"], "Wily Pok\xE9mon", 1, 28, ["Chlorophyll", "Early Bird", "Pickpocket"], [70, 70, 40, 60, 40, 60], "They live in holes bored in large trees. The sound of Nuzleaf grass flute fills listeners with dread."],
  [275, "Shiftry", "\u30C0\u30FC\u30C6\u30F3\u30B0 (Dirteng)", ["Grass", "Dark"], "Wicked Pok\xE9mon", 1.3, 59.6, ["Chlorophyll", "Early Bird", "Pickpocket"], [90, 100, 60, 90, 60, 80], "A Pok\xE9mon that was feared as a forest guardian. It can read the foe mind and take preemptive action."],
  [276, "Taillow", "\u30B9\u30D0\u30E1 (Subame)", ["Normal", "Flying"], "Tiny Swallow Pok\xE9mon", 0.3, 2.3, ["Guts", "Scrappy"], [40, 55, 30, 30, 30, 85], "It dislikes cold seasons. They migrate to other lands in search of warmth, flying over 180 miles a day."],
  [277, "Swellow", "\u30AA\u30AA\u30B9\u30D0\u30E1 (Ohsubame)", ["Normal", "Flying"], "Swallow Pok\xE9mon", 0.7, 19.8, ["Guts", "Scrappy"], [60, 85, 60, 75, 50, 125], "It circles the sky in search of prey. When it spots one, it dives steeply to catch the prey."],
  [278, "Wingull", "\u30AD\u30E3\u30E2\u30E1 (Camome)", ["Water", "Flying"], "Seagull Pok\xE9mon", 0.6, 9.5, ["Keen Eye", "Hydration", "Rain Dish"], [40, 30, 30, 55, 30, 85], "Catching sea winds with its long wings, it soars as if it were a glider. It folds its wings to rest."],
  [279, "Pelipper", "\u30DA\u30EA\u30C3\u30D1\u30FC (Pelipper)", ["Water", "Flying"], "Water Bird Pok\xE9mon", 1.2, 28, ["Keen Eye", "Drizzle", "Rain Dish"], [60, 50, 100, 95, 70, 65], "It is a flying transporter that carries small Pok\xE9mon in its beak. It bobs on the waves to rest its wings."],
  [280, "Ralts", "\u30E9\u30EB\u30C8\u30B9 (Ralts)", ["Psychic", "Fairy"], "Feeling Pok\xE9mon", 0.4, 6.6, ["Synchronize", "Trace", "Telepathy"], [28, 25, 25, 45, 35, 40], "It is highly attuned to the emotions of people and Pok\xE9mon. It hides if it senses hostility."],
  [281, "Kirlia", "\u30AD\u30EB\u30EA\u30A2 (Kirlia)", ["Psychic", "Fairy"], "Emotion Pok\xE9mon", 0.8, 20.2, ["Synchronize", "Trace", "Telepathy"], [38, 35, 35, 65, 55, 50], "The cheerful spirit of its Trainer gives it energy for its psychokinetic power. It spins and dances when happy."],
  [282, "Gardevoir", "\u30B5\u30FC\u30CA\u30A4\u30C8 (Sirknight)", ["Psychic", "Fairy"], "Embrace Pok\xE9mon", 1.6, 48.4, ["Synchronize", "Trace", "Telepathy"], [68, 65, 65, 125, 115, 80], "To protect its Trainer, it will expend all its psychic power to create a small black hole."],
  [283, "Surskit", "\u30A2\u30E1\u30BF\u30DE (Ametama)", ["Bug", "Water"], "Pond Skater Pok\xE9mon", 0.5, 1.7, ["Swift Swim", "Rain Dish"], [40, 30, 32, 50, 52, 65], "They usually live on ponds, but after an evening shower, they may appear on puddles in towns."],
  [284, "Masquerain", "\u30A2\u30E1\u30E2\u30FC\u30B9 (Amemoth)", ["Bug", "Flying"], "Eyeball Pok\xE9mon", 0.8, 3.6, ["Intimidate", "Unnerve"], [70, 60, 62, 100, 82, 80], "Its antennae have eye patterns on them. Its four wings enable it to hover and fly in any direction."],
  [285, "Shroomish", "\u30AD\u30CE\u30B3\u30B3 (Kinococo)", ["Grass"], "Mushroom Pok\xE9mon", 0.4, 4.5, ["Effect Spore", "Poison Heal", "Quick Feet"], [60, 40, 60, 40, 60, 35], "It prefers damp places. By day it remains still in the forest shade. It releases toxic powder from its head."],
  [286, "Breloom", "\u30AD\u30CE\u30AC\u30C3\u30B5 (Kinogassa)", ["Grass", "Fighting"], "Mushroom Pok\xE9mon", 1.2, 39.2, ["Effect Spore", "Poison Heal", "Technician"], [60, 130, 80, 60, 60, 70], "Its short arms stretch when it throws punches. Its technique is equal to that of pro boxers."],
  [287, "Slakoth", "\u30CA\u30DE\u30B1\u30ED (Namakero)", ["Normal"], "Slacker Pok\xE9mon", 0.8, 24, ["Truant"], [60, 60, 60, 35, 35, 30], "It sleeps for 20 hours every day. Making drowsy those that see it is one of its abilities."],
  [288, "Vigoroth", "\u30E4\u30EB\u30AD\u30E2\u30CE (Yarukimono)", ["Normal"], "Wild Monkey Pok\xE9mon", 1.4, 46.5, ["Vital Spirit"], [80, 80, 80, 55, 55, 90], "Its heart beats at a tenfold tempo, so it cannot sit still for even a moment."],
  [289, "Slaking", "\u30B1\u30C3\u30AD\u30F3\u30B0 (Kekking)", ["Normal"], "Lazy Pok\xE9mon", 2, 130.5, ["Truant"], [150, 160, 100, 95, 65, 100], "The world laziest Pok\xE9mon. When it is lounging, it is actually saving energy for striking back."],
  [290, "Nincada", "\u30C4\u30C1\u30CB\u30F3 (Tutinin)", ["Bug", "Ground"], "Trainee Pok\xE9mon", 0.5, 5.5, ["Compound Eyes", "Run Away"], [31, 45, 90, 30, 30, 40], "Because it lived almost entirely underground, it is nearly blind. It uses its antennae instead."],
  [291, "Ninjask", "\u30C6\u30C3\u30AB\u30CB\u30F3 (Tekkanin)", ["Bug", "Flying"], "Ninja Pok\xE9mon", 0.8, 12, ["Speed Boost", "Infiltrator"], [61, 90, 45, 50, 50, 160], "Because it moves so quickly, it sometimes becomes invisible. It congregates around tree sap."],
  [292, "Shedinja", "\u30CC\u30B1\u30CB\u30F3 (Nukenin)", ["Bug", "Ghost"], "Shed Pok\xE9mon", 0.8, 1.2, ["Wonder Guard"], [1, 90, 45, 30, 30, 40], "A most peculiar Pok\xE9mon that somehow appears in a Pok\xE9 Ball when a Nincada evolves."],
  [293, "Whismur", "\u30B4\u30CB\u30E7\u30CB\u30E7 (Gonyonyo)", ["Normal"], "Whisper Pok\xE9mon", 0.6, 16.3, ["Soundproof", "Rattled"], [64, 51, 23, 51, 23, 28], "Usually, its cries are like quiet murmurs. If frightened, it shrieks at the same volume as a jet plane."],
  [294, "Loudred", "\u30C9\u30B4\u30FC\u30E0 (Dogohmb)", ["Normal"], "Big Voice Pok\xE9mon", 1, 40.5, ["Soundproof", "Scrappy"], [84, 71, 43, 71, 43, 48], "The shock waves from its cries can tip over trucks. It stamps its feet to power up."],
  [295, "Exploud", "\u30D0\u30AF\u30AA\u30F3\u30B0 (Bakuong)", ["Normal"], "Loud Noise Pok\xE9mon", 1.5, 84, ["Soundproof", "Scrappy"], [104, 91, 63, 91, 73, 68], "Its roar in battle shakes the ground like a tremor\u2014or like an earthquake has struck."],
  [296, "Makuhita", "\u30DE\u30AF\u30CE\u30B7\u30BF (Makunoshita)", ["Fighting"], "Guts Pok\xE9mon", 1, 86.4, ["Thick Fat", "Guts", "Sheer Force"], [72, 60, 30, 20, 30, 25], "It grows stronger by enduring harsh training. It is a gutsy Pok\xE9mon that can withstand any attack."],
  [297, "Hariyama", "\u30CF\u30EA\u30C6\u30E4\u30DE (Hariteyama)", ["Fighting"], "Arm Thrust Pok\xE9mon", 2.3, 253.8, ["Thick Fat", "Guts", "Sheer Force"], [144, 120, 60, 40, 60, 50], "It stomps on the ground to build power. It can send a 10-ton truck flying with a straight-arm punch."],
  [298, "Azurill", "\u30EB\u30EA\u30EA (Ruriri)", ["Normal", "Fairy"], "Polka Dot Pok\xE9mon", 0.2, 2, ["Thick Fat", "Huge Power", "Sap Sipper"], [50, 20, 40, 20, 40, 20], "A Pok\xE9mon that lives by water. It moves quickly on land by bouncing on its big tail."],
  [299, "Nosepass", "\u30CE\u30BA\u30D1\u30B9 (Nosepass)", ["Rock"], "Compass Pok\xE9mon", 1, 97, ["Sturdy", "Magnet Pull", "Sand Force"], [30, 45, 135, 45, 90, 30], "Its magnetic nose always faces north. Travelers check Nosepass to get their bearings."],
  [300, "Skitty", "\u30A8\u30CD\u30B3 (Eneco)", ["Normal"], "Kitten Pok\xE9mon", 0.6, 11, ["Cute Charm", "Normalize", "Wonder Skin"], [50, 45, 45, 35, 35, 50], "It shows its cute side by chasing its own tail until it gets dizzy."],
  [301, "Delcatty", "\u30A8\u30CD\u30B3\u30ED\u30ED (Enekororo)", ["Normal"], "Prim Pok\xE9mon", 1.1, 32.6, ["Cute Charm", "Normalize", "Wonder Skin"], [70, 65, 65, 55, 55, 90], "It is highly popular among female Trainers for its sublime fur. It does not keep a nest."],
  [302, "Sableye", "\u30E4\u30DF\u30E9\u30DF (Yamirami)", ["Dark", "Ghost"], "Darkness Pok\xE9mon", 0.5, 11, ["Keen Eye", "Stall", "Prankster"], [50, 75, 75, 65, 65, 50], "It hides in the darkness of caves. Its diet of gems has transformed its eyes into gemstones."],
  [303, "Mawile", "\u30AF\u30C1\u30FC\u30C8 (Kucheat)", ["Steel", "Fairy"], "Deceiver Pok\xE9mon", 0.6, 11.5, ["Hyper Cutter", "Intimidate", "Sheer Force"], [50, 85, 85, 55, 55, 50], "Attached to its head is a huge set of jaws formed by horns. It can chew through iron beams."],
  [304, "Aron", "\u30B3\u30B3\u30C9\u30E9 (Cokodora)", ["Steel", "Rock"], "Iron Armor Pok\xE9mon", 0.4, 60, ["Sturdy", "Rock Head", "Heavy Metal"], [50, 70, 100, 40, 40, 30], "It usually lives deep in mountains. However, hunger may drive it to eat railroad tracks and cars."],
  [305, "Lairon", "\u30B3\u30C9\u30E9 (Kodora)", ["Steel", "Rock"], "Iron Armor Pok\xE9mon", 0.9, 120, ["Sturdy", "Rock Head", "Heavy Metal"], [60, 90, 140, 50, 50, 40], "For food, it digs up iron ore. It smashes its steely body against others to fight over territory."],
  [306, "Aggron", "\u30DC\u30B9\u30B4\u30C9\u30E9 (Bossgodora)", ["Steel", "Rock"], "Iron Armor Pok\xE9mon", 2.1, 360, ["Sturdy", "Rock Head", "Heavy Metal"], [70, 110, 180, 60, 60, 50], "It claims an entire mountain as its own. The more wounds it has on its body, the more it has battled."],
  [307, "Meditite", "\u30A2\u30B5\u30CA\u30F3 (Asanan)", ["Fighting", "Psychic"], "Meditate Pok\xE9mon", 0.6, 11.2, ["Pure Power", "Telepathy"], [30, 40, 55, 40, 55, 60], "It eats just one berry a day. By enduring hunger, its spirit is tempered and made sharper."],
  [308, "Medicham", "\u30C1\u30E3\u30FC\u30EC\u30E0 (Charem)", ["Fighting", "Psychic"], "Meditate Pok\xE9mon", 1.3, 31.5, ["Pure Power", "Telepathy"], [60, 60, 75, 60, 75, 80], "It gains the ability to see the aura of its opponents by honing its mind through starvation."],
  [309, "Electrike", "\u30E9\u30AF\u30E9\u30A4 (Rakurai)", ["Electric"], "Lightning Pok\xE9mon", 0.6, 15.2, ["Static", "Lightning Rod", "Minus"], [40, 45, 40, 65, 40, 65], "Using electricity stored in its fur, it stimulates its muscles to heighten its reaction speed."],
  [310, "Manectric", "\u30E9\u30A4\u30DC\u30EB\u30C8 (Livolt)", ["Electric"], "Discharge Pok\xE9mon", 1.5, 40.2, ["Static", "Lightning Rod", "Minus"], [70, 75, 60, 105, 60, 105], "It discharges electricity from its mane. It creates a thundercloud overhead to drop lightning bolts."],
  [311, "Plusle", "\u30D7\u30E9\u30B9\u30EB (Prasle)", ["Electric"], "Cheering Pok\xE9mon", 0.4, 4.2, ["Plus", "Lightning Rod"], [60, 50, 40, 85, 75, 95], "It cheers on partners while scattering sparks from its body. It climbs telephone poles to absorb electricity."],
  [312, "Minun", "\u30DE\u30A4\u30CA\u30F3 (Minun)", ["Electric"], "Cheering Pok\xE9mon", 0.4, 4.2, ["Minus", "Volt Absorb"], [60, 40, 50, 75, 85, 95], "Its dislike of water makes it take shelter under the eaves of houses in rain. It uses pom-poms made of sparks."],
  [313, "Volbeat", "\u30D0\u30EB\u30D3\u30FC\u30C8 (Barubeat)", ["Bug"], "Firefly Pok\xE9mon", 0.7, 17.7, ["Illuminate", "Swarm", "Prankster"], [65, 73, 75, 47, 85, 85], "It communicates with others by lighting up its rear at night. It loves Illumise sweet aroma."],
  [314, "Illumise", "\u30A4\u30EB\u30DF\u30FC\u30BC (Illumise)", ["Bug"], "Firefly Pok\xE9mon", 0.6, 17.7, ["Oblivious", "Tinted Lens", "Prankster"], [65, 47, 75, 73, 85, 85], "With its sweet aroma, it guides Volbeat to draw signs with light in the night sky."],
  [315, "Roselia", "\u30ED\u30BC\u30EA\u30A2 (Roselia)", ["Grass", "Poison"], "Thorn Pok\xE9mon", 0.3, 2, ["Natural Cure", "Poison Point", "Leaf Guard"], [50, 60, 45, 100, 80, 65], "Its flowers give off a relaxing fragrance. The stronger its aroma, the healthier the Roselia is."],
  [316, "Gulpin", "\u30B4\u30AF\u30EA\u30F3 (Gokulin)", ["Poison"], "Stomach Pok\xE9mon", 0.4, 10.3, ["Liquid Ooze", "Sticky Hold", "Gluttony"], [70, 43, 53, 43, 53, 40], "Almost all its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows."],
  [317, "Swalot", "\u30DE\u30EB\u30CE\u30FC\u30E0 (Marunoom)", ["Poison"], "Poison Bag Pok\xE9mon", 1.7, 80, ["Liquid Ooze", "Sticky Hold", "Gluttony"], [100, 73, 83, 73, 83, 55], "It swallows anything whole. It sweats toxic fluids from its follicles to douse foes."],
  [318, "Carvanha", "\u30AD\u30D0\u30CB\u30A2 (Kibanha)", ["Water", "Dark"], "Savage Pok\xE9mon", 0.8, 20.8, ["Rough Skin", "Speed Boost"], [45, 90, 20, 65, 20, 65], "They swarm any intruder that invades their territory. Their sharp fangs can tear out boat hulls."],
  [319, "Sharpedo", "\u30B5\u30E1\u30CF\u30C0\u30FC (Samehader)", ["Water", "Dark"], "Brutal Pok\xE9mon", 1.8, 88.8, ["Rough Skin", "Speed Boost"], [70, 120, 40, 95, 40, 95], 'Its fangs rip through sheet iron. It swims at 75 mph and is known as "The Bully of the Sea."'],
  [320, "Wailmer", "\u30DB\u30A8\u30EB\u30B3 (Hoeruko)", ["Water"], "Ball Whale Pok\xE9mon", 2, 130, ["Water Veil", "Oblivious", "Pressure"], [130, 70, 35, 70, 35, 60], "On sunny days, it lands on beaches to bounce like a ball and play. It spouts water from its nose."],
  [321, "Wailord", "\u30DB\u30A8\u30EB\u30AA\u30FC (Whaloh)", ["Water"], "Float Whale Pok\xE9mon", 14.5, 398, ["Water Veil", "Oblivious", "Pressure"], [170, 90, 45, 90, 45, 60], "The biggest of all Pok\xE9mon. It can dive to a depth of almost 10,000 feet on only one breath."],
  [322, "Numel", "\u30C9\u30F3\u30E1\u30EB (Donmel)", ["Fire", "Ground"], "Numb Pok\xE9mon", 0.7, 24, ["Oblivious", "Simple", "Own Tempo"], [60, 60, 40, 65, 45, 35], "Its humped back stores intensely hot magma. In rain, the magma cools, slowing its movement."],
  [323, "Camerupt", "\u30D0\u30AF\u30FC\u30C0 (Bakuuda)", ["Fire", "Ground"], "Eruption Pok\xE9mon", 1.9, 220, ["Magma Armor", "Solid Rock", "Anger Point"], [70, 100, 70, 105, 75, 40], "The humps on Camerupt back are formed by a transformation of its bones. They sometimes blast out molten magma."],
  [324, "Torkoal", "\u30B3\u30FC\u30BF\u30B9 (Cotoise)", ["Fire"], "Coal Pok\xE9mon", 0.5, 80.4, ["White Smoke", "Drought", "Shell Armor"], [70, 85, 140, 85, 70, 20], "It burns coal inside its shell for energy. It blows out black soot if it is endangered."],
  [325, "Spoink", "\u30D0\u30CD\u30D6\u30FC (Baneboo)", ["Psychic"], "Bounce Pok\xE9mon", 0.7, 30.6, ["Thick Fat", "Own Tempo", "Gluttony"], [60, 25, 35, 70, 80, 60], "It bounces around on its tail to keep its heart pumping. It carries a pearl from Clamperl on its head."],
  [326, "Grumpig", "\u30D6\u30FC\u30D4\u30C3\u30B0 (Boopig)", ["Psychic"], "Manipulate Pok\xE9mon", 0.9, 71.5, ["Thick Fat", "Own Tempo", "Gluttony"], [80, 45, 65, 90, 110, 80], "It uses black pearls to amplify its psychic power. It does an odd dance to gain control over foes."],
  [327, "Spinda", "\u30D1\u30C3\u30C1\u30FC\u30EB (Patcheel)", ["Normal"], "Spot Panda Pok\xE9mon", 1.1, 5, ["Own Tempo", "Tangled Feet", "Contrary"], [60, 60, 60, 60, 60, 60], "No two Spinda have the same pattern of spots. Its tottering step fouls the aim of foes."],
  [328, "Trapinch", "\u30CA\u30C3\u30AF\u30E9\u30FC (Nuckrar)", ["Ground"], "Ant Pit Pok\xE9mon", 0.7, 15, ["Hyper Cutter", "Arena Trap", "Sheer Force"], [45, 100, 45, 45, 45, 10], "It makes a conical pit in desert sand and lies in wait at the bottom for prey to come tumbling down."],
  [329, "Vibrava", "\u30D3\u30D6\u30E9\u30FC\u30D0 (Vibrava)", ["Ground", "Dragon"], "Vibration Pok\xE9mon", 1.1, 15.3, ["Levitate"], [50, 70, 50, 50, 50, 70], "It generates ultrasonic waves by violently flapping its wings to make its prey faint."],
  [330, "Flygon", "\u30D5\u30E9\u30A4\u30B4\u30F3 (Flygon)", ["Ground", "Dragon"], "Mystic Pok\xE9mon", 2, 82, ["Levitate"], [80, 100, 80, 80, 80, 100], 'It whips up sandstorms with powerful flaps of its wings. It is known as "The Desert Spirit."'],
  [331, "Cacnea", "\u30B5\u30DC\u30CD\u30A2 (Sabonea)", ["Grass"], "Cactus Pok\xE9mon", 0.4, 51.3, ["Sand Veil", "Water Absorb"], [50, 85, 40, 85, 40, 35], "By storing water in its body, this desert dweller can survive for 30 days without water."],
  [332, "Cacturne", "\u30CE\u30AF\u30BF\u30B9 (Noctus)", ["Grass", "Dark"], "Scarecrow Pok\xE9mon", 1.3, 77.4, ["Sand Veil", "Water Absorb"], [70, 115, 60, 115, 60, 55], "If a traveler is going through a desert in the thick of night, Cacturne will follow in a ragtag group."],
  [333, "Swablu", "\u30C1\u30EB\u30C3\u30C8 (Tyltto)", ["Normal", "Flying"], "Cotton Bird Pok\xE9mon", 0.4, 1.2, ["Natural Cure", "Cloud Nine"], [45, 40, 60, 40, 75, 50], "It cannot relax if it or its surroundings are not clean. It wipes off dirt with its wings."],
  [334, "Altaria", "\u30C1\u30EB\u30BF\u30EA\u30B9 (Tyltalis)", ["Dragon", "Flying"], "Humming Pok\xE9mon", 1.1, 20.6, ["Natural Cure", "Cloud Nine"], [75, 70, 90, 70, 105, 80], "If you hear a beautiful melody trilling deep among mountains far from people, it is Altaria humming."],
  [335, "Zangoose", "\u30B6\u30F3\u30B0\u30FC\u30B9 (Zangoose)", ["Normal"], "Cat Ferret Pok\xE9mon", 1.3, 40.3, ["Immunity", "Toxic Boost"], [73, 115, 60, 60, 60, 90], "It has feuded with Seviper for many generations. Its sharp claws are its greatest weapons."],
  [336, "Seviper", "\u30CF\u30D6\u30CD\u30FC\u30AF (Habunake)", ["Poison"], "Fang Snake Pok\xE9mon", 2.7, 52.5, ["Shed Skin", "Infiltrator"], [73, 100, 60, 100, 60, 65], "For generations, it has feuded with Zangoose. It sharpens its swordlike tail on rocks."],
  [337, "Lunatone", "\u30EB\u30CA\u30C8\u30FC\u30F3 (Lunatone)", ["Rock", "Psychic"], "Meteorite Pok\xE9mon", 1, 168, ["Levitate"], [90, 55, 65, 95, 85, 70], "Because it turns active on nights of the full moon, it is said to have some link to the lunar phases."],
  [338, "Solrock", "\u30BD\u30EB\u30ED\u30C3\u30AF (Solrock)", ["Rock", "Psychic"], "Meteorite Pok\xE9mon", 1.2, 154, ["Levitate"], [90, 95, 85, 55, 65, 70], "A new Pok\xE9mon species, rumored to be from the sun. It gives off light while spinning."],
  [339, "Barboach", "\u30C9\u30B8\u30E7\u30C3\u30C1 (Dojoach)", ["Water", "Ground"], "Whiskers Pok\xE9mon", 0.4, 1.9, ["Oblivious", "Anticipation", "Hydration"], [50, 48, 43, 46, 41, 60], "Its slimy body is hard to grasp. In one region, it is said to have been born from hardened mud."],
  [340, "Whiscash", "\u30CA\u30DE\u30BA\u30F3 (Namazun)", ["Water", "Ground"], "Whiskers Pok\xE9mon", 0.9, 23.6, ["Oblivious", "Anticipation", "Hydration"], [110, 78, 73, 76, 71, 60], "It is extremely protective of its territory. If any foe approaches, it attacks using vicious tremors."],
  [341, "Corphish", "\u30D8\u30A4\u30AC\u30CB (Heigani)", ["Water"], "Ruffian Pok\xE9mon", 0.6, 11.5, ["Hyper Cutter", "Shell Armor", "Adaptability"], [43, 80, 65, 50, 35, 35], "Its hardy vitality enables it to adapt to any environment. Its pincers will never release prey."],
  [342, "Crawdaunt", "\u30B7\u30B6\u30EA\u30AC\u30FC (Shizariger)", ["Water", "Dark"], "Rogue Pok\xE9mon", 1.1, 32.8, ["Hyper Cutter", "Shell Armor", "Adaptability"], [63, 120, 85, 90, 55, 55], "It is a ruffian that uses its pincers to pick up and toss out other Pok\xE9mon from its pond."],
  [343, "Baltoy", "\u30E4\u30B8\u30ED\u30F3 (Yajilon)", ["Ground", "Psychic"], "Clay Doll Pok\xE9mon", 0.5, 21.5, ["Levitate"], [40, 40, 55, 40, 70, 55], "It moves by spinning on its foot. It is a rare Pok\xE9mon that was discovered in ancient ruins."],
  [344, "Claydol", "\u30CD\u30F3\u30C9\u30FC\u30EB (Nendoll)", ["Ground", "Psychic"], "Clay Doll Pok\xE9mon", 1.5, 108, ["Levitate"], [60, 70, 105, 70, 120, 75], "An ancient clay figurine that came to life as a Pok\xE9mon from exposure to a mysterious ray of light."],
  [345, "Lileep", "\u30EA\u30EA\u30FC\u30E9 (Lilyla)", ["Rock", "Grass"], "Sea Lily Pok\xE9mon", 1, 23.8, ["Suction Cups", "Storm Drain"], [66, 41, 77, 61, 87, 23], "It lived on the seafloor 100 million years ago and was reanimated scientifically."],
  [346, "Cradily", "\u30E6\u30EC\u30A4\u30C9\u30EB (Yuradle)", ["Rock", "Grass"], "Barnacle Pok\xE9mon", 1.5, 60.4, ["Suction Cups", "Storm Drain"], [86, 81, 97, 81, 107, 43], "It ensnares prey with its eight tentacles. It then melts the prey with a strong acid before feeding."],
  [347, "Anorith", "\u30A2\u30CE\u30D7\u30B9 (Anopth)", ["Rock", "Bug"], "Old Shrimp Pok\xE9mon", 0.7, 12.5, ["Battle Armor", "Swift Swim"], [45, 95, 50, 40, 50, 75], "A Pok\xE9mon ancestor that was reanimated from a fossil. It lived in the sea and hunted with claws."],
  [348, "Armaldo", "\u30A2\u30FC\u30DE\u30EB\u30C9 (Armaldo)", ["Rock", "Bug"], "Plate Pok\xE9mon", 1.5, 68.2, ["Battle Armor", "Swift Swim"], [75, 125, 100, 70, 80, 45], "It went ashore after evolving. Its entire body is clad in a sturdy armor."],
  [349, "Feebas", "\u30D2\u30F3\u30D0\u30B9 (Hinbass)", ["Water"], "Fish Pok\xE9mon", 0.6, 7.4, ["Swift Swim", "Oblivious", "Adaptability"], [20, 15, 20, 10, 55, 80], "It is a shabby and ugly Pok\xE9mon. However, it is very hardy and can survive on little water."],
  [350, "Milotic", "\u30DF\u30ED\u30AB\u30ED\u30B9 (Milokaross)", ["Water"], "Tender Pok\xE9mon", 6.2, 162, ["Marvel Scale", "Competitive", "Cute Charm"], [95, 60, 79, 100, 125, 81], "It is the world most beautiful Pok\xE9mon. There are many works of art featuring Milotic."],
  [351, "Castform", "\u30DD\u30EF\u30EB\u30F3 (Powalen)", ["Normal"], "Weather Pok\xE9mon", 0.3, 0.8, ["Forecast"], [70, 70, 70, 70, 70, 70], "Its appearance changes with the weather. Recently, its molecules were found to be just like water."],
  [352, "Kecleon", "\u30AB\u30AF\u30EC\u30AA\u30F3 (Kakureon)", ["Normal"], "Color Swap Pok\xE9mon", 1, 22, ["Color Change", "Protean"], [60, 90, 70, 60, 120, 40], "It can freely change its body color. The zigzag pattern on its belly does not change, however."],
  [353, "Shuppet", "\u30AB\u30B2\u30DC\u30A6\u30BA (Kagebouzu)", ["Ghost"], "Puppet Pok\xE9mon", 0.6, 2.3, ["Insomnia", "Frisk", "Cursed Body"], [44, 75, 35, 63, 33, 45], "It loves vengeful emotions and hangs in rows under the eaves of houses where vengeful people live."],
  [354, "Banette", "\u30B8\u30E5\u30DA\u30C3\u30BF (Juppeta)", ["Ghost"], "Marionette Pok\xE9mon", 1.1, 12.5, ["Insomnia", "Frisk", "Cursed Body"], [64, 115, 65, 83, 63, 65], "A doll that became a Pok\xE9mon over its grudge from being junked. It seeks the child that disowned it."],
  [355, "Duskull", "\u30E8\u30DE\u30EF\u30EB (Yomawaru)", ["Ghost"], "Requiem Pok\xE9mon", 0.8, 15, ["Levitate", "Frisk"], [20, 40, 90, 30, 90, 25], "If it finds bad children who will not listen to their parents, it will spirit them away\u2014or so it is said."],
  [356, "Dusclops", "\u30B5\u30DE\u30E8\u30FC\u30EB (Samayouru)", ["Ghost"], "Beckon Pok\xE9mon", 1.6, 30.6, ["Pressure", "Frisk"], [40, 70, 130, 60, 130, 25], "Its body is entirely hollow. When it opens its mouth, it sucks everything in as if it were a black hole."],
  [357, "Tropius", "\u30C8\u30ED\u30D4\u30A6\u30B9 (Tropius)", ["Grass", "Flying"], "Fruit Pok\xE9mon", 2, 100, ["Chlorophyll", "Solar Power", "Harvest"], [99, 68, 83, 72, 87, 51], "Delicious fruits grew out from around its neck because it always ate the same kind of fruit."],
  [358, "Chimecho", "\u30C1\u30EA\u30FC\u30F3 (Chirean)", ["Psychic"], "Wind Chime Pok\xE9mon", 0.6, 1, ["Levitate"], [75, 50, 80, 95, 90, 65], "To travel, it rides the winds. It cleverly uses its long tail to pluck nuts and berries, which it loves to eat."],
  [359, "Absol", "\u30A2\u30D6\u30BD\u30EB (Absol)", ["Dark"], "Disaster Pok\xE9mon", 1.2, 47, ["Pressure", "Super Luck", "Justified"], [65, 130, 60, 75, 60, 75], "Rumored to sense disasters with its horn, it became a target. It fled deep into the mountains."],
  [360, "Wynaut", "\u30BD\u30FC\u30CA\u30CE (Sohnano)", ["Psychic"], "Bright Pok\xE9mon", 0.6, 14, ["Shadow Tag", "Telepathy"], [95, 23, 48, 23, 48, 23], "It tends to move in a pack with others. They cluster in a tight group to sleep in a cave."],
  [361, "Snorunt", "\u30E6\u30AD\u30EF\u30E9\u30B7 (Yukiwarashi)", ["Ice"], "Snow Hat Pok\xE9mon", 0.7, 16.8, ["Inner Focus", "Ice Body", "Moody"], [50, 50, 50, 50, 50, 50], "It is said that several Snorunt gather under giant leaves and live together in harmony."],
  [362, "Glalie", "\u30AA\u30CB\u30B4\u30FC\u30EA (Onigohri)", ["Ice"], "Face Pok\xE9mon", 1.5, 256.5, ["Inner Focus", "Ice Body", "Moody"], [80, 80, 80, 80, 80, 80], "It prevents prey from escaping by instantaneously freezing moisture in the air."],
  [363, "Spheal", "\u30BF\u30DE\u30B6\u30E9\u30B7 (Tamazarashi)", ["Ice", "Water"], "Clap Pok\xE9mon", 0.8, 39.5, ["Thick Fat", "Ice Body", "Oblivious"], [70, 40, 50, 55, 50, 25], "It is completely covered with plushy fur. As a result, it never feels the cold even when it is rolling about on ice floes."],
  [364, "Sealeo", "\u30C8\u30C9\u30B0\u30E9\u30FC (Todoggler)", ["Ice", "Water"], "Ball Roll Pok\xE9mon", 1.1, 87.6, ["Thick Fat", "Ice Body", "Oblivious"], [90, 60, 70, 75, 70, 45], "It touches new things with its nose to test for smell and feel. It plays by spinning Spheal on its nose."],
  [365, "Walrein", "\u30C8\u30C9\u30BC\u30EB\u30AC (Todoseruga)", ["Ice", "Water"], "Ice Break Pok\xE9mon", 1.4, 150.6, ["Thick Fat", "Ice Body", "Oblivious"], [110, 80, 90, 95, 90, 65], "It shatters drift ice with its strong tusks. Its thick layer of blubber repels enemy attacks."],
  [366, "Clamperl", "\u30D1\u30FC\u30EB\u30EB (Pearlulu)", ["Water"], "Bivalve Pok\xE9mon", 0.4, 52.5, ["Shell Armor", "Rattled"], [35, 64, 85, 74, 55, 32], "It makes a single pearl during its lifetime. The pearl is said to amplify psychic power."],
  [367, "Huntail", "\u30CF\u30F3\u30C6\u30FC\u30EB (Huntail)", ["Water"], "Deep Sea Pok\xE9mon", 1.7, 27, ["Swift Swim", "Water Veil"], [55, 104, 105, 94, 75, 52], "It lives deep in the sea. With a tail shaped like a small fish, it attracts unsuspecting prey."],
  [368, "Gorebyss", "\u30B5\u30AF\u30E9\u30D3\u30B9 (Sakurabyss)", ["Water"], "South Sea Pok\xE9mon", 1.8, 22.6, ["Swift Swim", "Hydration"], [55, 84, 105, 114, 75, 52], "It lives at the bottom of the sea. In the springtime, its pink body turns more vivid for some reason."],
  [369, "Relicanth", "\u30B8\u30FC\u30E9\u30F3\u30B9 (Glanth)", ["Water", "Rock"], "Longevity Pok\xE9mon", 1, 23.4, ["Swift Swim", "Rock Head", "Sturdy"], [100, 90, 130, 45, 65, 55], "A rare Pok\xE9mon discovered during a deep-sea exploration. It has not changed in over 100 million years."],
  [370, "Luvdisc", "\u30E9\u30D6\u30AB\u30B9 (Lovecus)", ["Water"], "Rendezvous Pok\xE9mon", 0.6, 8.7, ["Swift Swim", "Hydration"], [43, 30, 55, 40, 65, 97], "It lives in warm seas. It is said that a couple finding this Pok\xE9mon will be blessed with eternal love."],
  [371, "Bagon", "\u30BF\u30C4\u30D9\u30A4 (Tatsubay)", ["Dragon"], "Rock Head Pok\xE9mon", 0.6, 42.1, ["Rock Head", "Sheer Force"], [45, 75, 60, 40, 30, 50], "Dreaming of one day flying, it practices by leaping off cliffs every day."],
  [372, "Shelgon", "\u30B3\u30E2\u30EB\u30FC (Komoruu)", ["Dragon"], "Endurance Pok\xE9mon", 1.1, 110.5, ["Rock Head", "Overcoat"], [65, 95, 100, 60, 50, 50], "Its armored body makes all attacks bounce off. The armor is too heavy, however, making it sluggish."],
  [373, "Salamence", "\u30DC\u30FC\u30DE\u30F3\u30C0 (Bohmander)", ["Dragon", "Flying"], "Dragon Pok\xE9mon", 1.5, 102.6, ["Intimidate", "Moxie"], [95, 135, 80, 110, 80, 100], "As a result of its long-held dream of flying, its cellular structure changed, and wings grew out."],
  [374, "Beldum", "\u30C0\u30F3\u30D0\u30EB (Dumbber)", ["Steel", "Psychic"], "Iron Ball Pok\xE9mon", 0.6, 95.2, ["Clear Body", "Light Metal"], [40, 55, 80, 35, 60, 30], "It converses with others by using magnetic pulses. In a swarm, they move in perfect unison."],
  [375, "Metang", "\u30E1\u30BF\u30F3\u30B0 (Metang)", ["Steel", "Psychic"], "Iron Claw Pok\xE9mon", 1.2, 202.5, ["Clear Body", "Light Metal"], [60, 75, 100, 55, 80, 50], "It is formed by two Beldum joining together. Its two brains are linked, magnifying its psychic power."],
  [376, "Metagross", "\u30E1\u30BF\u30B0\u30ED\u30B9 (Metagross)", ["Steel", "Psychic"], "Iron Leg Pok\xE9mon", 1.6, 550, ["Clear Body", "Light Metal"], [80, 135, 130, 95, 90, 70], "Metang combined to form it. With four brains, it has the intelligence of a supercomputer."],
  [377, "Regirock", "\u30EC\u30B8\u30ED\u30C3\u30AF (Regirock)", ["Rock"], "Rock Peak Pok\xE9mon", 1.7, 230, ["Clear Body", "Sturdy"], [80, 100, 200, 50, 100, 50], "Its entire body is made of rock. If any part chips off in battle, it attaches rocks to repair itself.", true],
  [378, "Regice", "\u30EC\u30B8\u30A2\u30A4\u30B9 (Regice)", ["Ice"], "Iceberg Pok\xE9mon", 1.8, 175, ["Clear Body", "Ice Body"], [80, 50, 100, 100, 200, 50], "Its body is made of ice from the ice age. It controls frigid air of -328 degrees Fahrenheit.", true],
  [379, "Registeel", "\u30EC\u30B8\u30B9\u30C1\u30EB (Registeel)", ["Steel"], "Iron Pok\xE9mon", 1.9, 205, ["Clear Body", "Light Metal"], [80, 75, 150, 75, 150, 50], "Tempered by pressure underground over tens of thousands of years, its body cannot be scratched.", true],
  [380, "Latias", "\u30E9\u30C6\u30A3\u30A2\u30B9 (Latias)", ["Dragon", "Psychic"], "Eon Pok\xE9mon", 1.4, 40, ["Levitate"], [80, 80, 90, 110, 130, 110], "It can telepathically communicate with people. It changes its appearance using its down that refracts light.", true],
  [381, "Latios", "\u30E9\u30C6\u30A3\u30AA\u30B9 (Latios)", ["Dragon", "Psychic"], "Eon Pok\xE9mon", 2, 60, ["Levitate"], [80, 90, 80, 130, 110, 110], "A highly intelligent Pok\xE9mon. By folding back its wings in flight, it can overtake jet planes.", true],
  [382, "Kyogre", "\u30AB\u30A4\u30AA\u30FC\u30AC (Kyogre)", ["Water"], "Sea Basin Pok\xE9mon", 4.5, 352, ["Drizzle"], [100, 100, 90, 150, 140, 90], "It is said to have widened the seas by causing downpours. It had been asleep in a marine trench.", true],
  [383, "Groudon", "\u30B0\u30E9\u30FC\u30C9\u30F3 (Groudon)", ["Ground"], "Continent Pok\xE9mon", 3.5, 950, ["Drought"], [100, 150, 140, 100, 90, 90], "It had been asleep in underground magma ever since it fiercely fought Kyogre long ago.", true],
  [384, "Rayquaza", "\u30EC\u30C3\u30AF\u30A6\u30B6 (Rayquaza)", ["Dragon", "Flying"], "Sky High Pok\xE9mon", 7, 206.5, ["Air Lock"], [105, 150, 90, 150, 90, 95], "It lives in the ozone layer far above the clouds and cannot be seen from the ground.", true],
  [385, "Jirachi", "\u30B8\u30E9\u30FC\u30C1 (Jirachi)", ["Steel", "Psychic"], "Wish Pok\xE9mon", 0.3, 1.1, ["Serene Grace"], [100, 100, 100, 100, 100, 100], "It is said to make any wish come true. It is awake for only seven days out of a thousand years.", true],
  [386, "Deoxys", "\u30C7\u30AA\u30AD\u30B7\u30B9 (Deoxys)", ["Psychic"], "DNA Pok\xE9mon", 1.7, 60.8, ["Pressure"], [50, 150, 50, 150, 50, 150], "An alien virus that fell to earth on a meteor underwent a DNA mutation to become this Pok\xE9mon.", true]
];
var GEN4_RAW = [
  [387, "Turtwig", "\u30CA\u30A8\u30C8\u30EB (Naetle)", ["Grass"], "Tiny Leaf Pok\xE9mon", 0.4, 10.2, ["Overgrow", "Shell Armor"], [55, 68, 64, 45, 55, 31], "Made from soil, the shell on its back hardens when it drinks water. It lives along lakes."],
  [388, "Grotle", "\u30CF\u30E4\u30B7\u30AC\u30E1 (Hayashigame)", ["Grass"], "Grove Pok\xE9mon", 1.1, 97, ["Overgrow", "Shell Armor"], [75, 89, 85, 55, 65, 36], "It lives along water in forests. In the daytime, it leaves the forest to sunbathe its treed shell."],
  [389, "Torterra", "\u30C9\u30C0\u30A4\u30C8\u30B9 (Dodaitose)", ["Grass", "Ground"], "Continent Pok\xE9mon", 2.2, 310, ["Overgrow", "Shell Armor"], [95, 109, 105, 75, 85, 56], "Small Pok\xE9mon occasionally gather on its unmoving back to begin building their nests."],
  [390, "Chimchar", "\u30D2\u30B3\u30B6\u30EB (Hikozaru)", ["Fire"], "Chimp Pok\xE9mon", 0.5, 6.2, ["Blaze", "Iron Fist"], [44, 58, 44, 58, 44, 61], "It agilely scales sheer cliffs to live atop craggy mountains. Its fire is put out when it sleeps."],
  [391, "Monferno", "\u30E2\u30A6\u30AB\u30B6\u30EB (Moukazaru)", ["Fire", "Fighting"], "Playful Pok\xE9mon", 0.9, 22, ["Blaze", "Iron Fist"], [64, 78, 52, 78, 52, 81], "To intimidate attackers, it stretches the fire on its tail to make itself appear bigger."],
  [392, "Infernape", "\u30B4\u30A6\u30AB\u30B6\u30EB (Goukazaru)", ["Fire", "Fighting"], "Flame Pok\xE9mon", 1.2, 55, ["Blaze", "Iron Fist"], [76, 104, 71, 104, 71, 108], "Its crown of fire is indicative of its fiery nature. It is beaten by none in terms of quickness."],
  [393, "Piplup", "\u30DD\u30C3\u30C1\u30E3\u30DE (Pochama)", ["Water"], "Penguin Pok\xE9mon", 0.4, 5.2, ["Torrent", "Competitive"], [53, 51, 53, 61, 56, 40], "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold."],
  [394, "Prinplup", "\u30DD\u30C3\u30BF\u30A4\u30B7 (Pottaishi)", ["Water"], "Penguin Pok\xE9mon", 0.8, 23, ["Torrent", "Competitive"], [64, 66, 68, 81, 76, 50], "It lives alone, away from others. Apparently, every one of them believes it is the most important."],
  [395, "Empoleon", "\u30A8\u30F3\u30DA\u30EB\u30C8 (Emperte)", ["Water", "Steel"], "Emperor Pok\xE9mon", 1.7, 84.5, ["Torrent", "Competitive"], [84, 86, 88, 111, 101, 60], "The three horns that extend from its beak attest to its power. The leader has the biggest horns."],
  [396, "Starly", "\u30E0\u30C3\u30AF\u30EB (Mukkuru)", ["Normal", "Flying"], "Starling Pok\xE9mon", 0.3, 2, ["Keen Eye", "Reckless"], [40, 55, 30, 30, 30, 60], "They flock in great numbers. Though small, they flap their wings with great power."],
  [397, "Staravia", "\u30E0\u30AF\u30D0\u30FC\u30C9 (Mukubird)", ["Normal", "Flying"], "Starling Pok\xE9mon", 0.6, 15.5, ["Intimidate", "Reckless"], [55, 75, 50, 40, 40, 80], "It flies around forests and fields in search of bug Pok\xE9mon. It stays within a huge flock."],
  [398, "Staraptor", "\u30E0\u30AF\u30DB\u30FC\u30AF (Mukuhawk)", ["Normal", "Flying"], "Predator Pok\xE9mon", 1.2, 24.9, ["Intimidate", "Reckless"], [85, 120, 70, 50, 60, 100], "It has a savage nature. It will courageously challenge foes that are much larger."],
  [399, "Bidoof", "\u30D3\u30C3\u30D1 (Bippa)", ["Normal"], "Plump Mouse Pok\xE9mon", 0.5, 20, ["Simple", "Unaware", "Moody"], [59, 45, 40, 35, 40, 31], "With nerves of steel, nothing can perturb it. It is more agile and active than it appears."],
  [400, "Bibarel", "\u30D3\u30FC\u30C0\u30EB (Beadull)", ["Normal", "Water"], "Beaver Pok\xE9mon", 1, 31.5, ["Simple", "Unaware", "Moody"], [79, 85, 60, 55, 60, 71], "It makes its nest by damming streams with bark and mud. It is known as an industrious worker."],
  [401, "Kricketot", "\u30B3\u30ED\u30DC\u30FC\u30B7 (Korobohshi)", ["Bug"], "Cricket Pok\xE9mon", 0.3, 2.2, ["Shed Skin", "Run Away"], [37, 25, 41, 25, 41, 25], "It shakes its head back to front, causing its antennae to hit each other and sound like a xylophone."],
  [402, "Kricketune", "\u30B3\u30ED\u30C8\u30C3\u30AF (Korotock)", ["Bug"], "Cricket Pok\xE9mon", 1, 25.5, ["Swarm", "Technician"], [77, 85, 51, 55, 51, 65], "It crosses its knifelike arms in front of its chest when it cries. It can compose melodies ad lib."],
  [403, "Shinx", "\u30B3\u30EA\u30F3\u30AF (Kolink)", ["Electric"], "Flash Pok\xE9mon", 0.5, 9.5, ["Rivalry", "Intimidate", "Guts"], [45, 65, 34, 40, 34, 45], "All of its fur dazzles if danger is sensed. It flees while the foe is momentarily blinded."],
  [404, "Luxio", "\u30EB\u30AF\u30B7\u30AA (Luxio)", ["Electric"], "Spark Pok\xE9mon", 0.9, 30.5, ["Rivalry", "Intimidate", "Guts"], [60, 85, 49, 60, 49, 60], "Its claws loose electricity with enough amperage to cause fainting. They live in small groups."],
  [405, "Luxray", "\u30EC\u30F3\u30C8\u30E9\u30FC (Rentorar)", ["Electric"], "Gleam Eyes Pok\xE9mon", 1.4, 42, ["Rivalry", "Intimidate", "Guts"], [80, 120, 79, 95, 79, 70], "It has eyes that can see through anything. It spots and captures prey hiding behind objects."],
  [406, "Budew", "\u30B9\u30DC\u30DF\u30FC (Subomie)", ["Grass", "Poison"], "Bud Pok\xE9mon", 0.2, 1.2, ["Natural Cure", "Poison Point", "Leaf Guard"], [40, 30, 35, 50, 70, 55], "Over the winter, it closes its bud and endures the cold. In spring, the bud opens and releases pollen."],
  [407, "Roserade", "\u30ED\u30BA\u30EC\u30A4\u30C9 (Roserade)", ["Grass", "Poison"], "Bouquet Pok\xE9mon", 0.9, 14.5, ["Natural Cure", "Poison Point", "Technician"], [60, 70, 65, 125, 105, 90], "It attracts prey with a sweet aroma, then downs it with thorny whips hidden in its arms."],
  [408, "Cranidos", "\u30BA\u30AC\u30A4\u30C9\u30B9 (Zugaidos)", ["Rock"], "Head Butt Pok\xE9mon", 0.9, 31.5, ["Mold Breaker", "Sheer Force"], [67, 125, 40, 30, 30, 58], "It lived in jungles around 100 million years ago. Its skull is as hard as iron."],
  [409, "Rampardos", "\u30E9\u30E0\u30D1\u30EB\u30C9 (Rampald)", ["Rock"], "Head Butt Pok\xE9mon", 1.6, 102.5, ["Mold Breaker", "Sheer Force"], [97, 165, 60, 65, 50, 58], "Its powerful head butt has enough power to shatter even the most durable things upon impact."],
  [410, "Shieldon", "\u30BF\u30C6\u30C8\u30D7\u30B9 (Tatetops)", ["Rock", "Steel"], "Shield Pok\xE9mon", 0.5, 57, ["Sturdy", "Soundproof"], [30, 42, 118, 42, 88, 30], "A Pok\xE9mon that lived in jungles around 100 million years ago. Its facial hide is extremely hard."],
  [411, "Bastiodon", "\u30C8\u30EA\u30C7\u30D7\u30B9 (Torideps)", ["Rock", "Steel"], "Shield Pok\xE9mon", 1.3, 149.5, ["Sturdy", "Soundproof"], [60, 52, 168, 47, 138, 30], "Any frontal attack is repulsed. It is a docile Pok\xE9mon that feeds on grass and berries."],
  [412, "Burmy", "\u30DF\u30CE\u30E0\u30C3\u30C1 (Minomucchi)", ["Bug"], "Bagworm Pok\xE9mon", 0.2, 3.4, ["Shed Skin", "Overcoat"], [40, 29, 45, 29, 45, 36], "To shelter itself from cold, wintry winds, it covers itself with a cloak made of twigs and leaves."],
  [413, "Wormadam", "\u30DF\u30CE\u30DE\u30C0\u30E0 (Minomadam)", ["Bug", "Grass"], "Bagworm Pok\xE9mon", 0.5, 6.5, ["Anticipation", "Overcoat"], [60, 59, 85, 79, 105, 36], "When Burmy evolved, its cloak became a part of this Pok\xE9mon body. The cloak is never shed."],
  [414, "Mothim", "\u30AC\u30FC\u30E1\u30A4\u30EB (Garmeil)", ["Bug", "Flying"], "Moth Pok\xE9mon", 0.9, 23.3, ["Swarm", "Tinted Lens"], [70, 94, 50, 94, 50, 66], "It loves the honey of flowers and steals honey collected by Combee."],
  [415, "Combee", "\u30DF\u30C4\u30CF\u30CB\u30FC (Mitsuhoney)", ["Bug", "Flying"], "Tiny Bee Pok\xE9mon", 0.3, 5.5, ["Honey Gather", "Hustle"], [30, 30, 42, 30, 42, 70], "A Pok\xE9mon formed by three others. It busily carries sweet floral honey to Vespiquen."],
  [416, "Vespiquen", "\u30D3\u30FC\u30AF\u30A4\u30F3 (Beequen)", ["Bug", "Flying"], "Beehive Pok\xE9mon", 1.2, 38.5, ["Pressure", "Unnerve"], [70, 80, 102, 80, 102, 40], "Its abdomen is a honeycomb for grubs. It raises its grubs on honey collected by Combee."],
  [417, "Pachirisu", "\u30D1\u30C1\u30EA\u30B9 (Pachirisu)", ["Electric"], "EleSquirrel Pok\xE9mon", 0.4, 3.9, ["Run Away", "Pickup", "Volt Absorb"], [60, 45, 70, 45, 90, 95], "It makes fur balls that crackle with static electricity. It stores them with berries in tree holes."],
  [418, "Buizel", "\u30D6\u30A4\u30BC\u30EB (Buoysel)", ["Water"], "Sea Weasel Pok\xE9mon", 0.7, 29.5, ["Swift Swim", "Water Veil"], [55, 65, 35, 60, 30, 85], "It has a flotation sac that is like an inflatable collar. It floats on water with its head out."],
  [419, "Floatzel", "\u30D5\u30ED\u30FC\u30BC\u30EB (Floazel)", ["Water"], "Sea Weasel Pok\xE9mon", 1.1, 33.5, ["Swift Swim", "Water Veil"], [85, 105, 55, 85, 50, 115], "It floats using its well-developed flotation sac. It assists in the rescues of drowning people."],
  [420, "Cherubi", "\u30C1\u30A7\u30EA\u30F3\u30DC (Cherinbo)", ["Grass"], "Cherry Pok\xE9mon", 0.4, 3.3, ["Chlorophyll"], [45, 35, 45, 62, 53, 35], "The small ball holds the nutrients needed for evolution. Apparently, it is very sweet and tasty."],
  [421, "Cherrim", "\u30C1\u30A7\u30EA\u30E0 (Cherrim)", ["Grass"], "Blossom Pok\xE9mon", 0.5, 9.3, ["Flower Gift"], [70, 60, 70, 87, 78, 85], "It blooms during times of strong sunlight. It tries to make up for everything it endured as a bud."],
  [422, "Shellos", "\u30AB\u30E9\u30CA\u30AF\u30B7 (Karanakushi)", ["Water"], "Sea Slug Pok\xE9mon", 0.3, 6.3, ["Sticky Hold", "Storm Drain", "Sand Force"], [76, 48, 48, 57, 62, 34], "Its colors and shapes differ from region to region. In the Sinnoh region, two types are confirmed."],
  [423, "Gastrodon", "\u30C8\u30EA\u30C8\u30C9\u30F3 (Tritodon)", ["Water", "Ground"], "Sea Slug Pok\xE9mon", 0.9, 29.9, ["Sticky Hold", "Storm Drain", "Sand Force"], [111, 83, 68, 92, 82, 39], "It has a pliable body without any bones. If any part of its body is torn off, it grows right back."],
  [424, "Ambipom", "\u30A8\u30C6\u30DC\u30FC\u30B9 (Eteboth)", ["Normal"], "Long Tail Pok\xE9mon", 1.2, 20.3, ["Technician", "Pickup", "Skill Link"], [75, 100, 66, 60, 66, 115], "To eat, it deftly makes use of its two tails. It rarely uses its arms now."],
  [425, "Drifloon", "\u30D5\u30EF\u30F3\u30C6 (Fuwante)", ["Ghost", "Flying"], "Balloon Pok\xE9mon", 0.4, 1.2, ["Aftermath", "Unburden", "Flare Boost"], [90, 50, 34, 60, 44, 70], "A Pok\xE9mon formed by the spirits of people and Pok\xE9mon. It loves damp, humid seasons."],
  [426, "Drifblim", "\u30D5\u30EF\u30E9\u30A4\u30C9 (Fuwaride)", ["Ghost", "Flying"], "Blimp Pok\xE9mon", 1.2, 15, ["Aftermath", "Unburden", "Flare Boost"], [150, 80, 44, 90, 54, 80], "It is drowsy in daytime, but flies off in the evening in big groups. No one knows where they go."],
  [427, "Buneary", "\u30DF\u30DF\u30ED\u30EB (Mimirol)", ["Normal"], "Rabbit Pok\xE9mon", 0.4, 5.5, ["Run Away", "Klutz", "Limber"], [55, 66, 44, 44, 56, 85], "It slams foes by sharply uncoiling its rolled ears. It stings enough to make a grown-up cry in pain."],
  [428, "Lopunny", "\u30DF\u30DF\u30ED\u30C3\u30D7 (Mimilop)", ["Normal"], "Rabbit Pok\xE9mon", 1.2, 33.3, ["Cute Charm", "Klutz", "Limber"], [65, 76, 84, 54, 96, 105], "An extremely cautious Pok\xE9mon. It cloaks its body with its fluffy ear fur when it senses danger."],
  [429, "Mismagius", "\u30E0\u30A6\u30DE\u30FC\u30B8 (Mumargi)", ["Ghost"], "Magical Pok\xE9mon", 0.9, 4.4, ["Levitate"], [60, 60, 60, 105, 105, 105], "Its cries sound like incantations. Those hearing it are tormented by headaches and hallucinations."],
  [430, "Honchkrow", "\u30C9\u30F3\u30AB\u30E9\u30B9 (Dongkarasu)", ["Dark", "Flying"], "Big Boss Pok\xE9mon", 0.9, 27.3, ["Insomnia", "Super Luck", "Moxie"], [100, 125, 52, 105, 52, 71], "Becoming active at night, it is known to swarm with numerous Murkrow in tow."],
  [431, "Glameow", "\u30CB\u30E3\u30EB\u30DE\u30FC (Nyarmar)", ["Normal"], "Catty Pok\xE9mon", 0.5, 3.9, ["Limber", "Own Tempo", "Keen Eye"], [49, 55, 42, 42, 37, 85], "It claws if displeased and purrs when affectionate. Its fickleness is very popular among some."],
  [432, "Purugly", "\u30D6\u30CB\u30E3\u30C3\u30C8 (Bunyatto)", ["Normal"], "Tiger Cat Pok\xE9mon", 1, 43.8, ["Thick Fat", "Own Tempo", "Defiant"], [71, 82, 64, 64, 59, 112], "It is a brazen brute that barges its way into another Pok\xE9mon nest and claims it as its own."],
  [433, "Chingling", "\u30EA\u30FC\u30B7\u30E3\u30F3 (Lisyan)", ["Psychic"], "Bell Pok\xE9mon", 0.2, 0.6, ["Levitate"], [45, 30, 50, 65, 50, 45], "It emits cries by agitating an orb at the back of its throat. It moves with flouncing hops."],
  [434, "Stunky", "\u30B9\u30AB\u30F3\u30D7\u30FC (Skunpoo)", ["Poison", "Dark"], "Skunk Pok\xE9mon", 0.4, 19.2, ["Stench", "Aftermath", "Keen Eye"], [63, 63, 47, 41, 41, 74], "It protects itself by spraying a noxious fluid from its rear. The stench lingers for 24 hours."],
  [435, "Skuntank", "\u30B9\u30AB\u30BF\u30F3\u30AF (Skutank)", ["Poison", "Dark"], "Skunk Pok\xE9mon", 1, 38, ["Stench", "Aftermath", "Keen Eye"], [103, 93, 67, 71, 61, 84], "It sprays a vile-smelling fluid from the tip of its tail to attack. Its range is over 160 feet."],
  [436, "Bronzor", "\u30C9\u30FC\u30DF\u30E9\u30FC (Dohmirror)", ["Steel", "Psychic"], "Bronze Pok\xE9mon", 0.5, 60.5, ["Levitate", "Heatproof", "Heavy Metal"], [57, 24, 86, 24, 86, 23], "Implements shaped like it were discovered in ancient tombs. It is unknown if they are related."],
  [437, "Bronzong", "\u30C9\u30FC\u30BF\u30AF\u30F3 (Dohtakun)", ["Steel", "Psychic"], "Bronze Bell Pok\xE9mon", 1.3, 187, ["Levitate", "Heatproof", "Heavy Metal"], [67, 89, 116, 79, 116, 33], "One caused a news sensation when it was dug up at a construction site after a 2,000-year sleep."],
  [438, "Bonsly", "\u30A6\u30BD\u30CF\u30C1 (Usohachi)", ["Rock"], "Bonsai Pok\xE9mon", 0.5, 15, ["Sturdy", "Rock Head", "Rattled"], [50, 80, 95, 10, 45, 10], "It looks as if it is always crying. It is actually adjusting its body fluid levels by eliminating excess."],
  [439, "Mime Jr.", "\u30DE\u30CD\u30CD (Manene)", ["Psychic", "Fairy"], "Mime Pok\xE9mon", 0.6, 13, ["Soundproof", "Filter", "Technician"], [20, 25, 45, 70, 90, 60], "It habitually mimics foes. Once mimicked, the foe cannot take its eyes off this Pok\xE9mon."],
  [440, "Happiny", "\u30D4\u30F3\u30D7\u30AF (Pinpuku)", ["Normal"], "Playhouse Pok\xE9mon", 0.6, 24.4, ["Natural Cure", "Serene Grace", "Friend Guard"], [100, 5, 5, 15, 65, 30], "It loves round white things. It carries an egg-shaped rock in imitation of Chansey."],
  [441, "Chatot", "\u30DA\u30E9\u30C3\u30D7 (Perap)", ["Normal", "Flying"], "Music Note Pok\xE9mon", 0.5, 1.9, ["Keen Eye", "Tangled Feet", "Big Pecks"], [76, 65, 45, 92, 42, 91], "It can learn and speak human words. If they gather, they all learn the same saying."],
  [442, "Spiritomb", "\u30DF\u30AB\u30EB\u30B2 (Mikaruge)", ["Ghost", "Dark"], "Forbidden Pok\xE9mon", 1, 108, ["Pressure", "Infiltrator"], [50, 92, 108, 92, 108, 35], "A Pok\xE9mon that was formed by 108 spirits. It is bound to a fissure in an Odd Keystone."],
  [443, "Gible", "\u30D5\u30AB\u30DE\u30EB (Fukamaru)", ["Dragon", "Ground"], "Land Shark Pok\xE9mon", 0.7, 20.5, ["Sand Veil", "Rough Skin"], [58, 70, 45, 40, 45, 42], "It nests in small, horizontal holes in cave walls. It pounces to catch prey that stray too close."],
  [444, "Gabite", "\u30AC\u30D0\u30A4\u30C8 (Gabite)", ["Dragon", "Ground"], "Cave Pok\xE9mon", 1.4, 56, ["Sand Veil", "Rough Skin"], [68, 90, 65, 50, 55, 82], "There is a long-held belief that medicine made from its scales will heal even incurable illnesses."],
  [445, "Garchomp", "\u30AC\u30D6\u30EA\u30A2\u30B9 (Gaburias)", ["Dragon", "Ground"], "Mach Pok\xE9mon", 1.9, 95, ["Sand Veil", "Rough Skin"], [108, 130, 95, 80, 85, 102], "When it folds up its body and extends its wings, it looks like a jet plane. It flies at sonic speed."],
  [446, "Munchlax", "\u30B4\u30F3\u30D9 (Gonbe)", ["Normal"], "Big Eater Pok\xE9mon", 0.6, 105, ["Pickup", "Thick Fat", "Gluttony"], [135, 85, 40, 40, 85, 5], "It wolfs down its weight in food once a day, swallowing food whole with almost no chewing."],
  [447, "Riolu", "\u30EA\u30AA\u30EB (Riolu)", ["Fighting"], "Emanation Pok\xE9mon", 0.7, 20.2, ["Steadfast", "Inner Focus", "Prankster"], [40, 70, 40, 35, 40, 60], "The aura that emanates from its body intensifies to alert others if it is afraid or sad."],
  [448, "Lucario", "\u30EB\u30AB\u30EA\u30AA (Lucario)", ["Fighting", "Steel"], "Aura Pok\xE9mon", 1.2, 54, ["Steadfast", "Inner Focus", "Justified"], [70, 110, 70, 115, 70, 90], "It has the ability to sense the auras of all things. It understands human speech."],
  [449, "Hippopotas", "\u30D2\u30DD\u30DD\u30BF\u30B9 (Hippopotas)", ["Ground"], "Hippo Pok\xE9mon", 0.8, 49.5, ["Sand Stream", "Sand Force"], [68, 72, 78, 38, 42, 32], "It lives in arid places. Instead of perspiration, it expels granular sand from its body."],
  [450, "Hippowdon", "\u30AB\u30D0\u30EB\u30C9\u30F3 (Kabaldon)", ["Ground"], "Heavyweight Pok\xE9mon", 2, 300, ["Sand Stream", "Sand Force"], [108, 112, 118, 68, 72, 47], "It blasts internally stored sand from ports on its body to create a towering twister for attack."],
  [451, "Skorupi", "\u30B9\u30B3\u30EB\u30D4 (Scorpi)", ["Poison", "Bug"], "Scorpion Pok\xE9mon", 0.8, 12, ["Battle Armor", "Sniper", "Keen Eye"], [40, 50, 90, 30, 55, 65], "It grips prey with its tail claws and injects poison. It tenaciously hangs on until the poison takes."],
  [452, "Drapion", "\u30C9\u30E9\u30D4\u30AA\u30F3 (Dorapion)", ["Poison", "Dark"], "Ogre Scorpion Pok\xE9mon", 1.3, 61.5, ["Battle Armor", "Sniper", "Keen Eye"], [70, 90, 110, 60, 75, 95], "It has the power in its clawed arms to make scrap of a car. The tips of its claws release poison."],
  [453, "Croagunk", "\u30B0\u30EC\u30C3\u30B0\u30EB (Gureggru)", ["Poison", "Fighting"], "Toxic Mouth Pok\xE9mon", 0.7, 23, ["Anticipation", "Dry Skin", "Poison Touch"], [48, 61, 40, 61, 40, 50], "Its cheeks hold poison sacs. It tries to catch foes off guard to jab them with toxic fingers."],
  [454, "Toxicroak", "\u30C9\u30AF\u30ED\u30C3\u30B0 (Dokurog)", ["Poison", "Fighting"], "Toxic Mouth Pok\xE9mon", 1.3, 44.4, ["Anticipation", "Dry Skin", "Poison Touch"], [83, 106, 65, 86, 65, 85], "Its knuckle claws secrete a toxin so vile that even a scratch could prove fatal."],
  [455, "Carnivine", "\u30DE\u30B9\u30AD\u30C3\u30D1 (Muskippa)", ["Grass"], "Bug Catcher Pok\xE9mon", 1.4, 27, ["Levitate"], [74, 100, 72, 90, 72, 46], "It attracts prey with its sweet-smelling saliva, then chomps down. It takes a whole day to eat prey."],
  [456, "Finneon", "\u30B1\u30A4\u30B3\u30A6\u30AA (Keikouo)", ["Water"], "Wing Fish Pok\xE9mon", 0.4, 7, ["Swift Swim", "Storm Drain", "Water Veil"], [49, 49, 56, 49, 61, 66], "After long exposure to sunlight, the patterns on its tail fins shine vividly when darkness arrives."],
  [457, "Lumineon", "\u30CD\u30AA\u30E9\u30F3\u30C8 (Neolant)", ["Water"], "Neon Pok\xE9mon", 1.2, 24, ["Swift Swim", "Storm Drain", "Water Veil"], [69, 69, 76, 69, 86, 91], "It lives on the deep-sea floor. It attracts prey by flashing the patterns on its four tail fins."],
  [458, "Mantyke", "\u30BF\u30DE\u30F3\u30BF (Tamanta)", ["Water", "Flying"], "Kite Pok\xE9mon", 1, 65, ["Swift Swim", "Water Absorb", "Water Veil"], [45, 20, 50, 60, 120, 50], "A friendly Pok\xE9mon that captures the subtle flows of seawater using its two antennae."],
  [459, "Snover", "\u30E6\u30AD\u30AB\u30D6\u30EA (Yukikaburi)", ["Grass", "Ice"], "Frost Tree Pok\xE9mon", 1, 50.5, ["Snow Warning", "Soundproof"], [60, 62, 50, 62, 60, 40], "It lives on snowy mountains. Having had little contact with humans, it is boldly inquisitive."],
  [460, "Abomasnow", "\u30E6\u30AD\u30CE\u30AA\u30FC (Yukinooh)", ["Grass", "Ice"], "Frost Tree Pok\xE9mon", 2.2, 135.5, ["Snow Warning", "Soundproof"], [90, 92, 75, 92, 85, 60], "It whips up blizzards in mountains that are always buried in snow. It is the abominable snowman."],
  [461, "Weavile", "\u30DE\u30CB\u30E5\u30FC\u30E9 (Manyula)", ["Dark", "Ice"], "Sharp Claw Pok\xE9mon", 1.1, 34, ["Pressure", "Pickpocket"], [70, 120, 65, 45, 85, 125], "They live in cold regions, forming groups of four or five that hunt prey with impressive coordination."],
  [462, "Magnezone", "\u30B8\u30D0\u30B3\u30A4\u30EB (Jibacoil)", ["Electric", "Steel"], "Magnet Area Pok\xE9mon", 1.2, 180, ["Magnet Pull", "Sturdy", "Analytic"], [70, 70, 115, 130, 90, 60], "It evolved from exposure to a special magnetic field. Three units generate magnetism."],
  [463, "Lickilicky", "\u30D9\u30ED\u30D9\u30EB\u30C8 (Beroberto)", ["Normal"], "Licking Pok\xE9mon", 1.7, 140, ["Own Tempo", "Oblivious", "Cloud Nine"], [110, 85, 95, 80, 95, 50], "It wraps things with its extensible tongue. Getting too close to it will leave you soaked with drool."],
  [464, "Rhyperior", "\u30C9\u30B5\u30A4\u30C9\u30F3 (Dosidon)", ["Ground", "Rock"], "Drill Pok\xE9mon", 2.4, 282.8, ["Lightning Rod", "Solid Rock", "Reckless"], [115, 140, 130, 55, 55, 40], "It puts rocks in holes in its palms and uses its muscles to shoot them. Geodude are shot at rare times."],
  [465, "Tangrowth", "\u30E2\u30B8\u30E3\u30F3\u30DC (Mojumbo)", ["Grass"], "Vine Pok\xE9mon", 2, 128.6, ["Chlorophyll", "Leaf Guard", "Regenerator"], [100, 100, 125, 110, 50, 50], "Its arms are made of plants that bind themselves to things. They grow back right away if cut."],
  [466, "Electivire", "\u30A8\u30EC\u30AD\u30D6\u30EB (Elekible)", ["Electric"], "Thunderbolt Pok\xE9mon", 1.8, 138.6, ["Motor Drive", "Vital Spirit"], [75, 123, 67, 95, 85, 95], "It pushes the tips of its two tails against the foe, then lets loose with over 20,000 volts of power."],
  [467, "Magmortar", "\u30D6\u30FC\u30D0\u30FC\u30F3 (Booburn)", ["Fire"], "Blast Pok\xE9mon", 1.6, 68, ["Flame Body", "Vital Spirit"], [75, 95, 67, 125, 95, 83], "It blasts fireballs of over 3,600 degrees F from the ends of its arms. It lives in volcanic craters."],
  [468, "Togekiss", "\u30C8\u30B2\u30AD\u30C3\u30B9 (Togekiss)", ["Fairy", "Flying"], "Jubilee Pok\xE9mon", 1.5, 38, ["Hustle", "Serene Grace", "Super Luck"], [85, 50, 95, 120, 115, 80], "It will never appear where there is strife. Its sightings have become rare recently."],
  [469, "Yanmega", "\u30E1\u30AC\u30E4\u30F3\u30DE (Megayanma)", ["Bug", "Flying"], "Ogre Darner Pok\xE9mon", 1.9, 51.5, ["Speed Boost", "Tinted Lens", "Frisk"], [86, 76, 86, 116, 56, 95], "By churning its wings, it creates shock waves that inflict critical internal injuries to foes."],
  [470, "Leafeon", "\u30EA\u30FC\u30D5\u30A3\u30A2 (Leafia)", ["Grass"], "Verdant Pok\xE9mon", 1, 25.5, ["Leaf Guard", "Chlorophyll"], [65, 110, 130, 60, 65, 95], "Just like a plant, it uses photosynthesis. As a result, it is always enveloped in clear air."],
  [471, "Glaceon", "\u30B0\u30EC\u30A4\u30B7\u30A2 (Glacia)", ["Ice"], "Fresh Snow Pok\xE9mon", 0.8, 25.9, ["Snow Cloak", "Ice Body"], [65, 60, 110, 130, 95, 65], "As a protective technique, it can completely freeze its fur to make its hairs stand like needles."],
  [472, "Gliscor", "\u30B0\u30E9\u30A4\u30AA\u30F3 (Glion)", ["Ground", "Flying"], "Fang Scorpion Pok\xE9mon", 2, 42.5, ["Hyper Cutter", "Sand Veil", "Poison Heal"], [75, 95, 125, 45, 75, 95], "It observes prey while hanging inverted from branches. When the chance presents itself, it swoops!"],
  [473, "Mamoswine", "\u30DE\u30F3\u30E0\u30FC (Mammoo)", ["Ice", "Ground"], "Twin Tusk Pok\xE9mon", 2.5, 291, ["Oblivious", "Snow Cloak", "Thick Fat"], [110, 130, 80, 70, 60, 80], "Its impressive tusks are made of ice. The population thinned when it turned warm after the ice age."],
  [474, "Porygon-Z", "\u30DD\u30EA\u30B4\u30F3Z (Porygon-Z)", ["Normal"], "Virtual Pok\xE9mon", 0.9, 34, ["Adaptability", "Download", "Analytic"], [85, 80, 70, 135, 75, 90], "Additional software was installed to make it a better Pok\xE9mon. It began acting oddly, however."],
  [475, "Gallade", "\u30A8\u30EB\u30EC\u30A4\u30C9 (Erureido)", ["Psychic", "Fighting"], "Blade Pok\xE9mon", 1.6, 52, ["Steadfast", "Sharpness", "Justified"], [68, 125, 65, 65, 115, 80], "A master of courtesy and swordsmanship, it fights using extending swords on its elbows."],
  [476, "Probopass", "\u30C0\u30A4\u30CE\u30FC\u30BA (Dainose)", ["Rock", "Steel"], "Compass Pok\xE9mon", 1.4, 340, ["Sturdy", "Magnet Pull", "Sand Force"], [60, 55, 145, 75, 150, 40], "It exudes strong magnetism from all over. It controls three small units called Mini-Noses."],
  [477, "Dusknoir", "\u30E8\u30CE\u30EF\u30FC\u30EB (Yonoir)", ["Ghost"], "Gripper Pok\xE9mon", 2.2, 106.6, ["Pressure", "Frisk"], [45, 100, 135, 65, 135, 45], "The antenna on its head captures radio waves from the world of spirits that command it to take people there."],
  [478, "Froslass", "\u30E6\u30AD\u30E1\u30CE\u30B3 (Yukimenoko)", ["Ice", "Ghost"], "Snow Land Pok\xE9mon", 1.3, 26.6, ["Snow Cloak", "Cursed Body"], [70, 80, 70, 80, 70, 110], "It freezes foes with an icy breath nearly -60 degrees F. What seems to be its body is actually hollow."],
  [479, "Rotom", "\u30ED\u30C8\u30E0 (Rotom)", ["Electric", "Ghost"], "Plasma Pok\xE9mon", 0.3, 0.3, ["Levitate"], [50, 50, 77, 95, 77, 91], "Its body is composed of plasma. It is known to infiltrate electronic devices and wreak havoc."],
  [480, "Uxie", "\u30E6\u30AF\u30B7\u30FC (Yuxie)", ["Psychic"], "Knowledge Pok\xE9mon", 0.3, 0.3, ["Levitate"], [75, 75, 130, 75, 130, 95], 'Known as "The Being of Knowledge." It is said that it can wipe out the memory of those who see its eyes.', true],
  [481, "Mesprit", "\u30A8\u30E0\u30EA\u30C3\u30C8 (Emrit)", ["Psychic"], "Emotion Pok\xE9mon", 0.3, 0.3, ["Levitate"], [80, 105, 105, 105, 105, 80], 'Known as "The Being of Emotion." It taught humans the nobility of sorrow, pain, and joy.', true],
  [482, "Azelf", "\u30A2\u30B0\u30CE\u30E0 (Agnome)", ["Psychic"], "Willpower Pok\xE9mon", 0.3, 0.3, ["Levitate"], [75, 125, 70, 125, 70, 115], 'Known as "The Being of Willpower." It sleeps at the bottom of a lake to keep the world in balance.', true],
  [483, "Dialga", "\u30C7\u30A3\u30A2\u30EB\u30AC (Dialga)", ["Steel", "Dragon"], "Temporal Pok\xE9mon", 5.4, 683, ["Pressure", "Telepathy"], [100, 120, 120, 150, 100, 90], "It has the power to control time. It appears in Sinnoh-region myths as an ancient deity.", true],
  [484, "Palkia", "\u30D1\u30EB\u30AD\u30A2 (Palkia)", ["Water", "Dragon"], "Spatial Pok\xE9mon", 4.2, 336, ["Pressure", "Telepathy"], [90, 120, 100, 150, 120, 100], "It has the ability to distort space. It is described as a deity in Sinnoh-region mythology.", true],
  [485, "Heatran", "\u30D2\u30FC\u30C9\u30E9\u30F3 (Heatran)", ["Fire", "Steel"], "Lava Dome Pok\xE9mon", 1.7, 430, ["Flash Fire", "Flame Body"], [91, 90, 106, 130, 106, 77], "It dwells in volcanic caves. It digs in with its cross-shaped feet to crawl on ceilings and walls.", true],
  [486, "Regigigas", "\u30EC\u30B8\u30AE\u30AC\u30B9 (Regigigas)", ["Normal"], "Colossal Pok\xE9mon", 3.7, 420, ["Slow Start"], [110, 160, 110, 80, 110, 100], "There is an enduring legend that states this Pok\xE9mon towed continents with ropes.", true],
  [487, "Giratina", "\u30AE\u30E9\u30C6\u30A3\u30CA (Giratina)", ["Ghost", "Dragon"], "Renegade Pok\xE9mon", 4.5, 750, ["Pressure", "Telepathy"], [150, 100, 120, 100, 120, 90], "A Pok\xE9mon that is said to live in a world on the reverse side of ours. It appears in an ancient cemetery.", true],
  [488, "Cresselia", "\u30AF\u30EC\u30BB\u30EA\u30A2 (Cresselia)", ["Psychic"], "Lunar Pok\xE9mon", 1.5, 85.6, ["Levitate"], [120, 70, 120, 75, 130, 85], "Shiny particles are released from its wings like a veil. It is said to represent the crescent moon.", true],
  [489, "Phione", "\u30D5\u30A3\u30AA\u30CD (Phione)", ["Water"], "Sea Drifter Pok\xE9mon", 0.4, 3.1, ["Hydration"], [80, 80, 80, 80, 80, 80], "A Pok\xE9mon that lives in warm seas. It inflates the flotation sac on its head to drift and search for food.", true],
  [490, "Manaphy", "\u30DE\u30CA\u30D5\u30A3 (Manaphy)", ["Water"], "Seafaring Pok\xE9mon", 0.3, 1.4, ["Hydration"], [100, 100, 100, 100, 100, 100], "Born on a cold seafloor, it will swim great distances to return to its birthplace.", true],
  [491, "Darkrai", "\u30C0\u30FC\u30AF\u30E9\u30A4 (Darkrai)", ["Dark"], "Pitch-Black Pok\xE9mon", 1.5, 50.5, ["Bad Dreams"], [70, 90, 90, 135, 90, 125], "It chases people and Pok\xE9mon from its territory by causing them to experience deep, nightmarish slumbers.", true],
  [492, "Shaymin", "\u30B7\u30A7\u30A4\u30DF (Shaymin)", ["Grass"], "Gratitude Pok\xE9mon", 0.2, 2.1, ["Natural Cure"], [100, 100, 100, 100, 100, 100], "It lives in flower patches and avoids detection by curling up to look like a flowering plant.", true],
  [493, "Arceus", "\u30A2\u30EB\u30BB\u30A6\u30B9 (Arceus)", ["Normal"], "Alpha Pok\xE9mon", 3.2, 320, ["Multitype"], [120, 120, 120, 120, 120, 120], "It is described in mythology as the Pok\xE9mon that shaped the universe with its 1,000 arms.", true]
];
var KANTO_POKEMON = GEN1_POKEMON;
var JOHTO_POKEMON = expandRegion(GEN2_RAW, 2);
var HOENN_POKEMON = expandRegion(GEN3_RAW, 3);
var SINNOH_POKEMON = expandRegion(GEN4_RAW, 4);
var ALL_REGIONAL_POKEMON = [
  ...KANTO_POKEMON,
  ...JOHTO_POKEMON,
  ...HOENN_POKEMON,
  ...SINNOH_POKEMON
];
function getRegionDataset(region) {
  switch (region) {
    case "kanto":
      return KANTO_POKEMON;
    case "johto":
      return JOHTO_POKEMON;
    case "hoenn":
      return HOENN_POKEMON;
    case "sinnoh":
      return SINNOH_POKEMON;
    default:
      return ALL_REGIONAL_POKEMON;
  }
}

// src/shared.ts
var FAVORITES_KEY = "pokependium_favorites";
function getFavorites() {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
  }
  return [6, 25, 94, 133, 150];
}
function saveFavorites(favs) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  } catch {
  }
  updateFavoritesBadge(favs);
}
function toggleFavoriteId(id) {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
  saveFavorites(next);
  return next;
}
function updateFavoritesBadge(favs) {
  const list = favs ?? getFavorites();
  const badge = document.getElementById("favorites-count-badge");
  if (badge) {
    badge.textContent = list.length.toString();
  }
}
function formatDexNumber(id) {
  return `#${id.toString().padStart(4, "0")}`;
}
function getArtworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
function getRegionInfo(generation) {
  switch (generation) {
    case 1:
      return { name: "Kanto", label: "Gen 1 \xB7 Kanto", page: "kanto.html" };
    case 2:
      return { name: "Johto", label: "Gen 2 \xB7 Johto", page: "johto.html" };
    case 3:
      return { name: "Hoenn", label: "Gen 3 \xB7 Hoenn", page: "hoenn.html" };
    case 4:
      return { name: "Sinnoh", label: "Gen 4 \xB7 Sinnoh", page: "sinnoh.html" };
    default:
      return { name: "Unknown", label: `Gen ${generation}`, page: "index.html" };
  }
}
var activeCryAudio = null;
function getShowdownCrySlug(name) {
  return name.replace(/\u2640/g, "f").replace(/\u2642/g, "m").toLowerCase().replace(/[^a-z0-9]/g, "");
}
function playPokemonCry(pokemonId) {
  try {
    if (activeCryAudio) {
      activeCryAudio.pause();
      activeCryAudio.currentTime = 0;
      activeCryAudio = null;
    }
    const pokemon = ALL_REGIONAL_POKEMON.find((item) => item.id === pokemonId);
    const slug = pokemon ? getShowdownCrySlug(pokemon.name) : "";
    const probe = document.createElement("audio");
    const canOgg = Boolean(probe.canPlayType && (probe.canPlayType('audio/ogg; codecs="vorbis"') || probe.canPlayType("audio/ogg")));
    const sources = [];
    if (canOgg) {
      sources.push(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/legacy/${pokemonId}.ogg`);
      sources.push(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemonId}.ogg`);
    }
    if (slug) {
      sources.push(`https://play.pokemonshowdown.com/audio/cries/${slug}.mp3`);
    }
    if (!canOgg) {
      sources.push(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/legacy/${pokemonId}.ogg`);
      sources.push(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemonId}.ogg`);
    }
    let idx = 0;
    const tryNext = () => {
      if (idx >= sources.length) return;
      const audio = new Audio(sources[idx++]);
      audio.volume = 0.65;
      activeCryAudio = audio;
      audio.addEventListener("error", tryNext, { once: true });
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (activeCryAudio === audio) {
            tryNext();
          }
        });
      }
    };
    tryNext();
  } catch {
  }
}
function openPokemonModal(id, onFavoriteChanged) {
  const p = ALL_REGIONAL_POKEMON.find((item) => item.id === id);
  if (!p) return;
  const modal = document.getElementById("pokemon-modal");
  const imgEl = document.getElementById("modal-img");
  const dexEl = document.getElementById("modal-dex");
  const nameEl = document.getElementById("modal-name");
  const genusEl = document.getElementById("modal-genus");
  const typesEl = document.getElementById("modal-types");
  const loreEl = document.getElementById("modal-lore");
  const statsEl = document.getElementById("modal-stats");
  const cryBtn = document.getElementById("modal-cry-btn");
  const favBtn = document.getElementById("modal-fav-btn");
  const favLabel = document.getElementById("modal-fav-label");
  const matchupLink = document.getElementById("modal-matchup-link");
  const region = getRegionInfo(p.generation);
  if (imgEl) {
    imgEl.src = getArtworkUrl(p.id);
    imgEl.alt = p.name;
  }
  if (dexEl) dexEl.textContent = `${formatDexNumber(p.id)} \xB7 ${region.label}`;
  if (nameEl) nameEl.textContent = p.name;
  if (genusEl) {
    genusEl.textContent = `${p.genus} \xB7 ${p.japaneseName} \xB7 Height: ${p.height}m \xB7 Weight: ${p.weight}kg`;
  }
  if (typesEl) {
    typesEl.innerHTML = p.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("");
  }
  if (loreEl) loreEl.textContent = `"${p.flavorText}"`;
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-pill"><span class="stat-label">HP</span><span class="stat-value">${p.stats.hp}</span></div>
      <div class="stat-pill pill-attack"><span class="stat-label">Attack</span><span class="stat-value value-crimson">${p.stats.attack}</span></div>
      <div class="stat-pill"><span class="stat-label">Defense</span><span class="stat-value">${p.stats.defense}</span></div>
      <div class="stat-pill"><span class="stat-label">Sp. Atk</span><span class="stat-value">${p.stats.specialAttack}</span></div>
      <div class="stat-pill"><span class="stat-label">Sp. Def</span><span class="stat-value">${p.stats.specialDefense}</span></div>
      <div class="stat-pill pill-speed"><span class="stat-label">Speed</span><span class="stat-value value-yellow">${p.stats.speed}</span></div>
    `;
  }
  if (cryBtn) cryBtn.onclick = () => playPokemonCry(p.id);
  if (matchupLink) {
    matchupLink.href = `search.html?q=${encodeURIComponent(p.name)}`;
  }
  if (favBtn && favLabel) {
    const syncFavUI = () => {
      const isFav = getFavorites().includes(p.id);
      favBtn.className = `btn-fav ${isFav ? "is-favorited" : ""}`;
      favLabel.textContent = isFav ? "Favorited" : "Favorite";
    };
    syncFavUI();
    favBtn.onclick = () => {
      toggleFavoriteId(p.id);
      syncFavUI();
      if (onFavoriteChanged) onFavoriteChanged();
    };
  }
  if (modal) {
    modal.classList.remove("display-none");
  }
}
function closePokemonModal() {
  const modal = document.getElementById("pokemon-modal");
  if (modal) {
    modal.classList.add("display-none");
  }
}
function initRegionsDropdown() {
  const dropdown = document.getElementById("regions-dropdown");
  const trigger = document.getElementById("regions-dropdown-btn");
  if (!dropdown || !trigger) return;
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  document.addEventListener("click", (e) => {
    if (e.target instanceof Node && !dropdown.contains(e.target)) {
      dropdown.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdown.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}
function bindModalCloseHandlers() {
  initRegionsDropdown();
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modal = document.getElementById("pokemon-modal");
  if (modalCloseBtn) modalCloseBtn.onclick = closePokemonModal;
  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) closePokemonModal();
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePokemonModal();
  });
}

// src/typeEffectiveness.ts
var ALL_TYPES = [
  "Normal",
  "Fire",
  "Water",
  "Grass",
  "Electric",
  "Ice",
  "Fighting",
  "Poison",
  "Ground",
  "Flying",
  "Psychic",
  "Bug",
  "Rock",
  "Ghost",
  "Dragon",
  "Dark",
  "Steel",
  "Fairy"
];
var TYPE_CHART = {
  Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
  Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5, Steel: 2 },
  Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
  Grass: {
    Fire: 0.5,
    Water: 2,
    Grass: 0.5,
    Poison: 0.5,
    Ground: 2,
    Flying: 0.5,
    Bug: 0.5,
    Rock: 2,
    Dragon: 0.5,
    Steel: 0.5
  },
  Electric: { Water: 2, Grass: 0.5, Electric: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
  Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 0.5, Ground: 2, Flying: 2, Dragon: 2, Steel: 0.5 },
  Fighting: {
    Normal: 2,
    Ice: 2,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 0.5,
    Bug: 0.5,
    Rock: 2,
    Ghost: 0,
    Dark: 2,
    Steel: 2,
    Fairy: 0.5
  },
  Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0, Fairy: 2 },
  Ground: { Fire: 2, Grass: 0.5, Electric: 2, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2, Steel: 2 },
  Flying: { Grass: 2, Electric: 0.5, Fighting: 2, Bug: 2, Rock: 0.5, Steel: 0.5 },
  Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5, Dark: 0, Steel: 0.5 },
  Bug: {
    Fire: 0.5,
    Grass: 2,
    Fighting: 0.5,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 2,
    Ghost: 0.5,
    Dark: 2,
    Steel: 0.5,
    Fairy: 0.5
  },
  Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2, Steel: 0.5 },
  Ghost: { Normal: 0, Psychic: 2, Ghost: 2, Dark: 0.5 },
  Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
  Dark: { Fighting: 0.5, Psychic: 2, Ghost: 2, Dark: 0.5, Fairy: 0.5 },
  Steel: { Fire: 0.5, Water: 0.5, Electric: 0.5, Ice: 2, Rock: 2, Steel: 0.5, Fairy: 2 },
  Fairy: { Fire: 0.5, Fighting: 2, Poison: 0.5, Dragon: 2, Dark: 2, Steel: 0.5 }
};
function getMultiplier(attackingType, defendingTypes) {
  const row = TYPE_CHART[attackingType] || {};
  return defendingTypes.reduce((acc, def) => {
    const mod = row[def] !== void 0 ? row[def] : 1;
    return acc * mod;
  }, 1);
}

// src/_bundleEntry.ts
function getDailySpotlightPokemon() {
  const now = /* @__PURE__ */ new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  let seed = year * 1e4 + month * 100 + day ^ 1542469173;
  seed = Math.imul(seed ^ seed >>> 15, seed | 1);
  seed ^= seed + Math.imul(seed ^ seed >>> 7, seed | 61);
  const hash = (seed ^ seed >>> 14) >>> 0;
  const index = hash % ALL_REGIONAL_POKEMON.length;
  return ALL_REGIONAL_POKEMON[index] || ALL_REGIONAL_POKEMON[0];
}
function renderDailySpotlight() {
  const p = getDailySpotlightPokemon();
  const region = getRegionInfo(p.generation);
  const favorites = getFavorites();
  const dexEl = document.getElementById("spotlight-dex-no");
  const nameEl = document.getElementById("spotlight-name");
  const genusEl = document.getElementById("spotlight-genus");
  const typesEl = document.getElementById("spotlight-types");
  const loreEl = document.getElementById("spotlight-lore");
  const bstEl = document.getElementById("spotlight-bst");
  const atkEl = document.getElementById("spotlight-attack");
  const spdEl = document.getElementById("spotlight-speed");
  const imgEl = document.getElementById("spotlight-img");
  const favBtn = document.getElementById("spotlight-fav-btn");
  if (dexEl) dexEl.textContent = formatDexNumber(p.id);
  if (nameEl) nameEl.textContent = p.name;
  if (genusEl) {
    genusEl.innerHTML = `${p.genus} \xB7 ${region.label} \xB7 <span class="spotlight-japanese">${p.japaneseName}</span>`;
  }
  if (typesEl) {
    typesEl.innerHTML = p.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("");
  }
  if (loreEl) loreEl.textContent = `"${p.flavorText}"`;
  if (bstEl) bstEl.textContent = p.baseStatTotal.toString();
  if (atkEl) atkEl.textContent = p.stats.attack.toString();
  if (spdEl) spdEl.textContent = p.stats.speed.toString();
  if (imgEl) {
    imgEl.src = getArtworkUrl(p.id);
    imgEl.alt = p.name;
  }
  if (favBtn) {
    const isFav = favorites.includes(p.id);
    favBtn.className = `btn-fav ${isFav ? "is-favorited" : ""}`;
  }
  const inspectBtn = document.getElementById("spotlight-inspect-btn");
  const cryBtn = document.getElementById("spotlight-cry-btn");
  const artClick = document.getElementById("spotlight-artwork-click");
  if (inspectBtn) inspectBtn.onclick = () => openPokemonModal(p.id, renderDailySpotlight);
  if (nameEl) nameEl.onclick = () => openPokemonModal(p.id, renderDailySpotlight);
  if (artClick) artClick.onclick = () => openPokemonModal(p.id, renderDailySpotlight);
  if (cryBtn) cryBtn.onclick = () => playPokemonCry(p.id);
  if (favBtn) {
    favBtn.onclick = () => {
      const nextFavs = toggleFavoriteId(p.id);
      favBtn.className = `btn-fav ${nextFavs.includes(p.id) ? "is-favorited" : ""}`;
    };
  }
}
function initHomePage() {
  renderDailySpotlight();
  const homeBtn = document.getElementById("nav-home-btn");
  const brandLink = document.getElementById("brand-link");
  const footerHomeBtn = document.getElementById("footer-home-btn");
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  if (homeBtn) homeBtn.onclick = scrollTop;
  if (brandLink) {
    brandLink.onclick = (e) => {
      e.preventDefault();
      scrollTop();
    };
  }
  if (footerHomeBtn) footerHomeBtn.onclick = scrollTop;
}
function initRegionPage(region) {
  const regionDataset = getRegionDataset(region);
  let searchQuery = "";
  let selectedLetter = "";
  let selectedTypes = [];
  let sortBy = "id_asc";
  let onlyFavorites = false;
  const renderRegionGrid = () => {
    const grid = document.getElementById("pokemon-grid");
    const countText = document.getElementById("results-count-text");
    const filterSummary = document.getElementById("results-filter-summary");
    if (!grid) return;
    const favorites = getFavorites();
    const filtered = regionDataset.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(q);
        const matchId = p.id.toString() === q.replace("#", "").replace(/^0+/, "");
        const matchAbility = p.abilities.some((a) => a.toLowerCase().includes(q));
        const matchType = p.types.some((t) => t.toLowerCase() === q);
        if (!matchName && !matchId && !matchAbility && !matchType) return false;
      }
      if (selectedLetter && !p.name.toUpperCase().startsWith(selectedLetter)) {
        return false;
      }
      if (selectedTypes.length > 0 && !selectedTypes.some((t) => p.types.includes(t))) {
        return false;
      }
      if (onlyFavorites && !favorites.includes(p.id)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "id_desc") return b.id - a.id;
      if (sortBy === "name_asc") return a.name.localeCompare(b.name);
      if (sortBy === "name_desc") return b.name.localeCompare(a.name);
      if (sortBy === "bst_desc") return b.baseStatTotal - a.baseStatTotal;
      return a.id - b.id;
    });
    if (countText) {
      countText.textContent = `Showing ${filtered.length} of ${regionDataset.length} Pok\xE9mon`;
    }
    if (filterSummary) {
      const parts = [];
      if (onlyFavorites) parts.push("Favorites Only");
      if (selectedLetter) parts.push(`Starts with "${selectedLetter}"`);
      if (selectedTypes.length > 0) parts.push(`Types: ${selectedTypes.join(", ")}`);
      if (searchQuery.trim()) parts.push(`Matching "${searchQuery.trim()}"`);
      filterSummary.textContent = parts.length > 0 ? parts.join(" \xB7 ") : "Full Regional Roster";
    }
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <h3 style="color: #ffffff; font-size: 1.15rem; margin-bottom: 0.5rem;">No Pok\xE9mon Match Your Filter</h3>
          <p style="font-size: 0.85rem;">Try clearing your letter filter, unselecting types, or adjusting your search query.</p>
        </div>
      `;
      return;
    }
    grid.innerHTML = filtered.map((p) => {
      const isFav = favorites.includes(p.id);
      return `
          <article class="pokemon-card" data-pokemon-id="${p.id}">
            <div class="pokemon-card-top">
              <span class="pokemon-card-dex">${formatDexNumber(p.id)}</span>
              <button type="button" class="pokemon-card-fav ${isFav ? "active" : ""}" data-fav-id="${p.id}" title="${isFav ? "Remove from favorites" : "Add to favorites"}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </button>
            </div>

            <div class="pokemon-card-art">
              <img src="${getArtworkUrl(p.id)}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" />
            </div>

            <div class="pokemon-card-bottom">
              <div class="pokemon-card-name">${p.name}</div>
              <div class="pokemon-card-genus">${p.genus}</div>
              <div class="pokemon-card-types">
                ${p.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("")}
              </div>
            </div>
          </article>
        `;
    }).join("");
    grid.querySelectorAll(".pokemon-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = Number(card.getAttribute("data-pokemon-id"));
        if (id) openPokemonModal(id, renderRegionGrid);
      });
    });
    grid.querySelectorAll(".pokemon-card-fav").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.getAttribute("data-fav-id"));
        if (id) {
          toggleFavoriteId(id);
          renderRegionGrid();
        }
      });
    });
  };
  const updateFilterControlsUI = () => {
    document.querySelectorAll(".alphabet-btn").forEach((btn) => {
      const letter = btn.getAttribute("data-letter") || "";
      btn.classList.toggle("active", letter === selectedLetter);
    });
    document.querySelectorAll(".type-filter-btn[data-type]").forEach((btn) => {
      const type = btn.getAttribute("data-type") || "";
      const isSel = selectedTypes.includes(type);
      if (isSel) {
        btn.classList.add("active");
        btn.classList.remove("dimmed");
      } else if (selectedTypes.length > 0) {
        btn.classList.remove("active");
        btn.classList.add("dimmed");
      } else {
        btn.classList.remove("active", "dimmed");
      }
    });
  };
  updateFilterControlsUI();
  renderRegionGrid();
  const filterInput = document.getElementById("search-filter-input");
  if (filterInput) {
    filterInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderRegionGrid();
    });
  }
  const sortSelect = document.getElementById("search-sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortBy = e.target.value;
      renderRegionGrid();
    });
  }
  const filterFavBtn = document.getElementById("filter-favorites-btn");
  if (filterFavBtn) {
    filterFavBtn.addEventListener("click", () => {
      onlyFavorites = !onlyFavorites;
      filterFavBtn.classList.toggle("active-home", onlyFavorites);
      renderRegionGrid();
    });
  }
  const resetBtn = document.getElementById("region-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      searchQuery = "";
      selectedLetter = "";
      selectedTypes = [];
      onlyFavorites = false;
      sortBy = "id_asc";
      if (filterInput) filterInput.value = "";
      if (sortSelect) sortSelect.value = "id_asc";
      if (filterFavBtn) filterFavBtn.classList.remove("active-home");
      updateFilterControlsUI();
      renderRegionGrid();
    });
  }
  document.querySelectorAll(".alphabet-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const letter = btn.getAttribute("data-letter") || "";
      selectedLetter = selectedLetter === letter ? "" : letter;
      updateFilterControlsUI();
      renderRegionGrid();
    });
  });
  document.querySelectorAll(".type-filter-btn[data-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-type");
      if (!type) return;
      if (selectedTypes.includes(type)) {
        selectedTypes = selectedTypes.filter((t) => t !== type);
      } else {
        selectedTypes.push(type);
      }
      updateFilterControlsUI();
      renderRegionGrid();
    });
  });
}
function normalizeText(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function resolveUserQuery(rawQuery) {
  const trimmed = rawQuery.trim();
  if (!trimmed) return null;
  const tokens = trimmed.split(/[\s/,+&]+/).map((t) => t.trim()).filter(Boolean);
  if (tokens.length >= 1 && tokens.length <= 2) {
    const matchedTypes = [];
    for (const token of tokens) {
      const foundType = ALL_TYPES.find((t) => t.toLowerCase() === token.toLowerCase());
      if (foundType && !matchedTypes.includes(foundType)) {
        matchedTypes.push(foundType);
      }
    }
    if (matchedTypes.length === tokens.length && matchedTypes.length > 0) {
      return {
        mode: "type",
        label: matchedTypes.join(" / ") + " Type",
        types: matchedTypes
      };
    }
  }
  if (/^#?\d+$/.test(trimmed)) {
    const idNum = Number(trimmed.replace("#", ""));
    const byId = ALL_REGIONAL_POKEMON.find((p) => p.id === idNum);
    if (byId) {
      return {
        mode: "pokemon",
        label: byId.name,
        types: byId.types,
        pokemon: byId
      };
    }
  }
  const norm = normalizeText(trimmed);
  const exactPokemon = ALL_REGIONAL_POKEMON.find((p) => normalizeText(p.name) === norm);
  if (exactPokemon) {
    return {
      mode: "pokemon",
      label: exactPokemon.name,
      types: exactPokemon.types,
      pokemon: exactPokemon
    };
  }
  const prefixPokemon = ALL_REGIONAL_POKEMON.find((p) => normalizeText(p.name).startsWith(norm));
  if (prefixPokemon) {
    return {
      mode: "pokemon",
      label: prefixPokemon.name,
      types: prefixPokemon.types,
      pokemon: prefixPokemon
    };
  }
  const containsPokemon = ALL_REGIONAL_POKEMON.find((p) => normalizeText(p.name).includes(norm));
  if (containsPokemon) {
    return {
      mode: "pokemon",
      label: containsPokemon.name,
      types: containsPokemon.types,
      pokemon: containsPokemon
    };
  }
  return null;
}
function initMatchupPage() {
  let currentResolved = null;
  let selectedRegionFilter = "all";
  let hasSearched = false;
  const resetToIdleState = () => {
    hasSearched = false;
    currentResolved = null;
    document.getElementById("matchup-idle-state")?.classList.remove("display-none");
    document.getElementById("matchup-error-box")?.classList.add("display-none");
    document.getElementById("matchup-target-banner")?.classList.add("display-none");
    document.getElementById("matchup-columns")?.classList.add("display-none");
    document.querySelectorAll(".type-filter-btn[data-matchup-type]").forEach((btn) => {
      btn.classList.remove("active", "dimmed");
    });
  };
  const renderMatchupResults = () => {
    const idleState = document.getElementById("matchup-idle-state");
    const errorBox = document.getElementById("matchup-error-box");
    const targetBanner = document.getElementById("matchup-target-banner");
    const resultsColumns = document.getElementById("matchup-columns");
    const overviewTbody = document.getElementById("matchup-overview-tbody");
    const weakTypesSummary = document.getElementById("weak-types-summary");
    const strongTypesSummary = document.getElementById("strong-types-summary");
    const weakCountTag = document.getElementById("weak-count-tag");
    const strongCountTag = document.getElementById("strong-count-tag");
    const weakTbody = document.getElementById("weak-pokemon-list");
    const strongTbody = document.getElementById("strong-pokemon-list");
    if (!hasSearched) {
      resetToIdleState();
      return;
    }
    idleState?.classList.add("display-none");
    if (!currentResolved) {
      errorBox?.classList.remove("display-none");
      targetBanner?.classList.add("display-none");
      resultsColumns?.classList.add("display-none");
      return;
    }
    errorBox?.classList.add("display-none");
    targetBanner?.classList.remove("display-none");
    resultsColumns?.classList.remove("display-none");
    const targetIdentityEl = document.getElementById("matchup-target-identity");
    if (targetIdentityEl) {
      if (currentResolved.mode === "pokemon" && currentResolved.pokemon) {
        const p = currentResolved.pokemon;
        const reg = getRegionInfo(p.generation);
        targetIdentityEl.innerHTML = `
          <div class="matchup-target-art">
            <img src="${getArtworkUrl(p.id)}" alt="${p.name}" referrerpolicy="no-referrer" />
          </div>
          <div>
            <div class="matchup-target-title">${p.name}</div>
            <div class="matchup-target-sub">${formatDexNumber(p.id)} \xB7 ${reg.label} \xB7 ${p.genus}</div>
            <div class="type-pill-row">
              ${p.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("")}
            </div>
          </div>
        `;
      } else {
        const primaryType = currentResolved.types[0];
        targetIdentityEl.innerHTML = `
          <div class="matchup-type-emblem type-${primaryType.toLowerCase()}">
            ${currentResolved.types.join(" / ")}
          </div>
          <div>
            <div class="matchup-target-title">${currentResolved.label}</div>
            <div class="matchup-target-sub">Elemental Type Matchup Profile across Gen 1\u20134 (493 Pok\xE9mon)</div>
            <div class="type-pill-row">
              ${currentResolved.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("")}
            </div>
          </div>
        `;
      }
    }
    document.querySelectorAll(".type-filter-btn[data-matchup-type]").forEach((btn) => {
      const type = btn.getAttribute("data-matchup-type") || "";
      const isSel = currentResolved?.mode === "type" && currentResolved.types.includes(type);
      btn.classList.toggle("active", isSel);
      btn.classList.toggle(
        "dimmed",
        currentResolved?.mode === "type" && currentResolved.types.length > 0 && !isSel
      );
    });
    const targetTypes = currentResolved.types;
    const weakTypes = ALL_TYPES.map((atkType) => ({
      type: atkType,
      mult: getMultiplier(atkType, targetTypes)
    })).filter((item) => item.mult > 1).sort((a, b) => b.mult - a.mult);
    if (weakTypesSummary) {
      if (weakTypes.length === 0) {
        weakTypesSummary.innerHTML = `<span class="summary-label">No elemental type deals super-effective damage.</span>`;
      } else {
        weakTypesSummary.innerHTML = weakTypes.map(
          (item) => `<span class="type-pill type-${item.type.toLowerCase()}">${item.type} (${item.mult}\xD7)</span>`
        ).join("");
      }
    }
    const strongTypes = ALL_TYPES.map((defType) => {
      const bestMult = Math.max(...targetTypes.map((atk) => getMultiplier(atk, [defType])));
      return { type: defType, mult: bestMult };
    }).filter((item) => item.mult > 1).sort((a, b) => b.mult - a.mult);
    if (strongTypesSummary) {
      if (strongTypes.length === 0) {
        strongTypesSummary.innerHTML = `<span class="summary-label">This type deals 1\xD7 or less to all defending types (no 2\xD7 STAB coverage).</span>`;
      } else {
        strongTypesSummary.innerHTML = strongTypes.map(
          (item) => `<span class="type-pill type-${item.type.toLowerCase()}">${item.type} (${item.mult}\xD7)</span>`
        ).join("");
      }
    }
    const resistTypes = ALL_TYPES.map((atkType) => ({
      type: atkType,
      mult: getMultiplier(atkType, targetTypes)
    })).filter((item) => item.mult < 1).sort((a, b) => a.mult - b.mult);
    if (overviewTbody) {
      const typePillsHtml = targetTypes.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("");
      const weakPillsHtml = weakTypes.length > 0 ? weakTypes.map(
        (item) => `<span class="type-pill type-${item.type.toLowerCase()}">${item.type} ${item.mult}\xD7</span>`
      ).join("") : `<span class="table-muted">None</span>`;
      const strongPillsHtml = strongTypes.length > 0 ? strongTypes.map(
        (item) => `<span class="type-pill type-${item.type.toLowerCase()}">${item.type} ${item.mult}\xD7</span>`
      ).join("") : `<span class="table-muted">None (1\xD7 max)</span>`;
      const resistPillsHtml = resistTypes.length > 0 ? resistTypes.map(
        (item) => `<span class="type-pill type-${item.type.toLowerCase()}">${item.type} ${item.mult}\xD7</span>`
      ).join("") : `<span class="table-muted">None</span>`;
      if (currentResolved.mode === "pokemon" && currentResolved.pokemon) {
        const p = currentResolved.pokemon;
        const reg = getRegionInfo(p.generation);
        const bst = p.stats.hp + p.stats.attack + p.stats.defense + p.stats.specialAttack + p.stats.specialDefense + p.stats.speed;
        overviewTbody.innerHTML = `
          <tr>
            <td>
              <div class="table-pokemon-cell">
                <img src="${getArtworkUrl(p.id)}" alt="${p.name}" class="table-thumb" referrerpolicy="no-referrer" />
                <div>
                  <div class="table-pokemon-name">${p.name}</div>
                  <div class="table-pokemon-sub">${formatDexNumber(p.id)} \xB7 ${reg.label}</div>
                </div>
              </div>
            </td>
            <td>
              <div class="table-pills-cell">${typePillsHtml}</div>
            </td>
            <td>
              <div class="table-stats-cell">
                <span>HP <strong>${p.stats.hp}</strong></span>
                <span>ATK <strong>${p.stats.attack}</strong></span>
                <span>DEF <strong>${p.stats.defense}</strong></span>
                <span>SPA <strong>${p.stats.specialAttack}</strong></span>
                <span>SPD <strong>${p.stats.specialDefense}</strong></span>
                <span>SPE <strong>${p.stats.speed}</strong></span>
                <span class="table-bst-badge">BST ${bst}</span>
              </div>
            </td>
            <td><div class="table-pills-cell">${weakPillsHtml}</div></td>
            <td><div class="table-pills-cell">${strongPillsHtml}</div></td>
            <td><div class="table-pills-cell">${resistPillsHtml}</div></td>
          </tr>
        `;
      } else {
        overviewTbody.innerHTML = `
          <tr>
            <td>
              <div class="table-pokemon-cell">
                <div>
                  <div class="table-pokemon-name">${currentResolved.label}</div>
                  <div class="table-pokemon-sub">Elemental Type Profile</div>
                </div>
              </div>
            </td>
            <td><div class="table-pills-cell">${typePillsHtml}</div></td>
            <td><span class="table-muted">Type Query (No Base Stats)</span></td>
            <td><div class="table-pills-cell">${weakPillsHtml}</div></td>
            <td><div class="table-pills-cell">${strongPillsHtml}</div></td>
            <td><div class="table-pills-cell">${resistPillsHtml}</div></td>
          </tr>
        `;
      }
    }
    const pool = selectedRegionFilter === "all" ? ALL_REGIONAL_POKEMON : ALL_REGIONAL_POKEMON.filter((p) => p.generation.toString() === selectedRegionFilter);
    const weakPokemon = pool.filter((p) => p.id !== currentResolved?.pokemon?.id).map((p) => {
      const bestThreat = Math.max(...p.types.map((atkType) => getMultiplier(atkType, targetTypes)));
      return { pokemon: p, mult: bestThreat };
    }).filter((entry) => entry.mult > 1).sort((a, b) => b.mult - a.mult || a.pokemon.id - b.pokemon.id);
    const strongPokemon = pool.filter((p) => p.id !== currentResolved?.pokemon?.id).map((p) => {
      const bestHit = Math.max(...targetTypes.map((atkType) => getMultiplier(atkType, p.types)));
      return { pokemon: p, mult: bestHit };
    }).filter((entry) => entry.mult > 1).sort((a, b) => b.mult - a.mult || a.pokemon.id - b.pokemon.id);
    if (weakCountTag) {
      weakCountTag.textContent = `${weakPokemon.length} Pok\xE9mon`;
    }
    if (strongCountTag) {
      strongCountTag.textContent = `${strongPokemon.length} Pok\xE9mon`;
    }
    const renderTableRows = (tbody, items, kind, emptyMsg) => {
      if (!tbody) return;
      if (items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="matchup-table-empty">${emptyMsg}</td></tr>`;
        return;
      }
      tbody.innerHTML = items.map(({ pokemon: p, mult }) => {
        const reg = getRegionInfo(p.generation);
        const multClass = kind === "weak" ? mult >= 4 ? "mult-4x-weak" : "mult-2x-weak" : mult >= 4 ? "mult-4x-strong" : "mult-2x-strong";
        return `
            <tr class="matchup-table-row" data-pokemon-id="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.name} Dossier">
              <td class="table-dex-cell">${formatDexNumber(p.id)}</td>
              <td>
                <div class="table-pokemon-cell">
                  <img src="${getArtworkUrl(p.id)}" alt="${p.name}" class="table-thumb" loading="lazy" referrerpolicy="no-referrer" />
                  <span class="table-pokemon-name">${p.name}</span>
                </div>
              </td>
              <td class="table-region-cell">${reg.name}</td>
              <td>
                <div class="table-pills-cell">
                  ${p.types.map((t) => `<span class="type-pill type-${t.toLowerCase()}">${t}</span>`).join("")}
                </div>
              </td>
              <td>
                <span class="multiplier-tag ${multClass}">${mult}\xD7</span>
              </td>
            </tr>
          `;
      }).join("");
      tbody.querySelectorAll(".matchup-table-row").forEach((row) => {
        const activate = () => {
          const id = Number(row.getAttribute("data-pokemon-id"));
          if (id) openPokemonModal(id);
        };
        row.addEventListener("click", activate);
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        });
      });
    };
    renderTableRows(
      weakTbody,
      weakPokemon,
      "weak",
      "No Pok\xE9mon in this region have a type advantage against this selection."
    );
    renderTableRows(
      strongTbody,
      strongPokemon,
      "strong",
      "No Pok\xE9mon in this region take super-effective STAB damage from this type."
    );
  };
  const runMatchupQuery = (query) => {
    const input = document.getElementById("matchup-input");
    if (input) input.value = query;
    if (!query.trim()) {
      resetToIdleState();
      return;
    }
    hasSearched = true;
    currentResolved = resolveUserQuery(query);
    renderMatchupResults();
  };
  const renderAutocomplete = (query) => {
    const box = document.getElementById("matchup-suggestions");
    if (!box) return;
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      box.classList.add("display-none");
      box.innerHTML = "";
      return;
    }
    const matchingTypes = ALL_TYPES.filter((t) => t.toLowerCase().includes(trimmed)).map((t) => ({
      kind: "type",
      label: t,
      meta: "Elemental Type"
    }));
    const matchingPokemon = ALL_REGIONAL_POKEMON.filter(
      (p) => p.name.toLowerCase().includes(trimmed) || p.id.toString() === trimmed.replace("#", "")
    ).slice(0, 8).map((p) => ({
      kind: "pokemon",
      label: p.name,
      meta: `${formatDexNumber(p.id)} \xB7 ${p.types.join(" / ")}`
    }));
    const combined = [...matchingTypes, ...matchingPokemon].slice(0, 10);
    if (combined.length === 0) {
      box.classList.add("display-none");
      box.innerHTML = "";
      return;
    }
    box.innerHTML = combined.map(
      (item) => `
        <button type="button" class="suggestion-item" data-value="${item.label}">
          <span>${item.label}</span>
          <span class="suggestion-meta">${item.meta}</span>
        </button>
      `
    ).join("");
    box.classList.remove("display-none");
    box.querySelectorAll(".suggestion-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-value") || "";
        box.classList.add("display-none");
        runMatchupQuery(val);
      });
    });
  };
  const inputEl = document.getElementById("matchup-input");
  const formEl = document.getElementById("matchup-form");
  const suggestionsEl = document.getElementById("matchup-suggestions");
  const regionSelect = document.getElementById("matchup-region-select");
  if (formEl && inputEl) {
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      suggestionsEl?.classList.add("display-none");
      runMatchupQuery(inputEl.value);
    });
  }
  if (inputEl) {
    inputEl.addEventListener("input", () => {
      renderAutocomplete(inputEl.value);
      if (!inputEl.value.trim() && hasSearched) {
        resetToIdleState();
      }
    });
  }
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== "function" || !target.closest(".matchup-autocomplete-wrap")) {
      suggestionsEl?.classList.add("display-none");
    }
  });
  document.querySelectorAll(".type-filter-btn[data-matchup-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-matchup-type");
      if (type) {
        suggestionsEl?.classList.add("display-none");
        runMatchupQuery(type);
      }
    });
  });
  if (regionSelect) {
    regionSelect.addEventListener("change", (e) => {
      selectedRegionFilter = e.target.value;
      if (hasSearched) {
        renderMatchupResults();
      }
    });
  }
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q");
  if (initialQuery && initialQuery.trim()) {
    runMatchupQuery(initialQuery);
  } else {
    resetToIdleState();
  }
}
function initSiteApp() {
  updateFavoritesBadge();
  bindModalCloseHandlers();
  const footerTopBtn = document.getElementById("footer-top-btn");
  if (footerTopBtn) {
    footerTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
  if (document.getElementById("spotlight-view")) {
    initHomePage();
  }
  const regionAttr = document.body.getAttribute("data-region");
  if (regionAttr && document.getElementById("pokemon-grid")) {
    initRegionPage(regionAttr);
  }
  if (document.getElementById("matchup-form")) {
    initMatchupPage();
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSiteApp);
} else {
  initSiteApp();
}
})();