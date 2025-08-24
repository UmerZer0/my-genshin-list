import { useState, useEffect, useRef } from "react";

export default function Main() {
  let [SharkyDMG, setSharkyDMG] = useState(0);
  let [BurstDMG, setBurstDMG] = useState(0);
  let [stats, setStats] = useState({
    HP: 0,
    skillMultiplier: 0,
    nightsoulBursts: 0,
    artifactSetBonus: 0,
    hydroDMGBonus: 0,
    charaLvl: 0,
    critDMG: 0,
    elementalMastery: 0,
    totalRes: 0,
    vapeHit: 0,
  });

  let inputHPRef = useRef(null);
  let inputSkillMultiplierRef = useRef(null);
  let inputNightsoulBurstsRef = useRef(null);
  let inputArtifactSetBonusRef = useRef(null);
  let inputCharaLvlRef = useRef(null);

  let inputCritDMGRef = useRef(null);
  let inputElementalMasteryRef = useRef(null);
  let inputHydroDMGBonusRef = useRef(null);
  let inputTotalResRef = useRef(null);
  let inputVapeHitRef = useRef(null);

  const burstMultiplier = {
    1: 58.44 / 100,
    2: 62.82 / 100,
    3: 67.21 / 100,
    4: 73.05 / 100,
    5: 77.43 / 100,
    6: 81.81 / 100,
    7: 87.66 / 100,
    8: 93.5 / 100,
    9: 99.35 / 100,
    10: 105.19 / 100,
    11: 111.03 / 100,
    12: 116.88 / 100,
    13: 124.18 / 100,
  };

  const a4PassiveMultiplier = {
    1: 15 / 100,
    2: 30 / 100,
    3: 45 / 100,
  };

  const handleChange = (e) => {
    setStats((prevStats) => ({
      ...prevStats,
      [e.target.name]: Number(e.target.value) || 0,
    }));
  };

  const injectValues = () => {
    const newStats = {
      HP: 36601,
      skillMultiplier: burstMultiplier[10], // 105.19,
      nightsoulBursts: a4PassiveMultiplier[1], // 15,

      artifactSetBonus: 15 / 100,
      hydroDMGBonus: 46.6 / 100,

      charaLvl: 90,

      critDMG: 171.3 / 100,

      elementalMastery: 198,
      totalRes: 10 / 100,
      vapeHit: stats.vapeHit, // Keep the existing value
    };

    // Update input fields
    inputHPRef.current.value = newStats.HP;

    inputCritDMGRef.current.value = newStats.critDMG * 100;
    inputElementalMasteryRef.current.value = newStats.elementalMastery;
    inputHydroDMGBonusRef.current.value = newStats.hydroDMGBonus * 100;
    inputTotalResRef.current.value = newStats.totalRes * 100;

    // Update state to trigger useEffect
    setStats(newStats);
  };

  useEffect(() => {
    setBurstDMG(
      Math.round(
        // #1 Base DMG
        (stats.HP * stats.skillMultiplier + stats.nightsoulBursts * stats.HP) *
          // #2 DMG Bonus Multiplier
          (1 + stats.hydroDMGBonus + stats.artifactSetBonus) *
          // #3 DEF Multiplier x RES Multiplier
          (1 - 1015 / (1015 + 5 * stats.charaLvl + 500)) *
          (1 - stats.totalRes) *
          // #4 Amplifying Multiplier
          // #5 Crit DMG Multiplier
          (1 + stats.critDMG)
      )
    );
    // !65333
    // !83903
    //! 76115

    //! 36601 * 1.0519 * (1 + 0.466) * (1 + 0.15) * (1 + 1.713) * (1 - ( 1015 / (1015 + 5 * 90 + 500) ) ) * (1 - 10 / 100)

    //! (Char lvl + 100) /  [(1 - DEF Red Debuff) * (Enem lvl + 100) + (Char lvl + 100)]
    //! (90 + 100) / ( (90 + 100) + (103 + 100) )

    setSharkyDMG(
      Math.round(
        (stats.HP * (15.62 / 100) +
          3 * (stats.HP * (7.81 / 100)) +
          stats.HP * (39.06 / 100)) *
          (1 + stats.hydroDMGBonus / 100) *
          (1 - stats.totalRes / 100) *
          (1 + stats.critDMG / 100) *
          (stats.vapeHit ? 1.5 : 1)

        // stats.elementalMastery +
      )
    );
  }, [stats]);

  return (
    <div className="main-body">
      <div className="top">
        <h3>
          Sharky Bite: <h1>{SharkyDMG}</h1>
        </h3>
        <h3>
          Burst DMG: <h1>{BurstDMG}</h1>
        </h3>
      </div>

      <div className="chara-cover-img">
        <img
          className="chara-img"
          src="../public/mualani-cover.webp"
          alt="Sharky"
        />
      </div>

      <div className="bottom">
        <div className="cell">
          <label>HP 💖</label>
          <br />
          <input
            className="custom-input"
            ref={inputHPRef}
            name="HP"
            type="number"
            onChange={handleChange}
          />
        </div>
        <div className="cell">
          <label>Crit DMG ⚔️</label>
          <br />
          <input
            className="custom-input"
            ref={inputCritDMGRef}
            name="critDMG"
            type="number"
            onChange={handleChange}
          />
          %
        </div>
        <div className="cell">
          <label>Elemental Mastery 🧪</label>
          <br />
          <input
            className="custom-input"
            ref={inputElementalMasteryRef}
            name="elementalMastery"
            type="number"
            onChange={handleChange}
          />
        </div>
        <div className="cell">
          <label>Hydro DMG Bonus 💦</label>
          <br />
          <input
            className="custom-input"
            ref={inputHydroDMGBonusRef}
            name="hydroDMGBonus"
            type="number"
            onChange={handleChange}
          />
          %
        </div>
        <div className="cell">
          <label> Total Resistance 🛡️</label>
          <br />
          <input
            className="custom-input"
            ref={inputTotalResRef}
            name="totalRes"
            type="number"
            onChange={handleChange}
          />
        </div>
      </div>
      <button onClick={injectValues}>Inject</button>
    </div>
  );
}
