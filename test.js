const MAX_HP = 36601;
const SKILL_MULTIPLIER = 105.19 / 100;

const DMG_BONUS = 1 + (58.6 / 100 + 15 / 100); // 46.6% from Hydro DMG Bonus + 15% from 2-piece set bonus

const CHARA_LVL = 90;
// Pyro Regisvine lvl.103
const ENEMY_DEF = 1015;
const ENEMY_LVL = 103;
const HYDRO_RES = 10;

const CRIT_DMG = 171.3;

const A4_PASSIVE = (15 / 100) * MAX_HP;

const DMG_OUTPUT =
  // #1 Base DMG
  (MAX_HP * SKILL_MULTIPLIER + A4_PASSIVE) *
  // #2 DMG Bonus Multiplier
  DMG_BONUS *
  // #3 DEF Multiplier x RES Multiplier
  (1 - ENEMY_DEF / (ENEMY_DEF + 5 * CHARA_LVL + 500)) *
  (1 - HYDRO_RES / 100);
// #4 Amplifying Multiplier
//None

const DMG_OUTPUT_CRIT = DMG_OUTPUT * (1 + CRIT_DMG / 100);

console.log(`Normal Hit: ${DMG_OUTPUT}`);
console.log(`Critical Hit: ${DMG_OUTPUT_CRIT}`);
