import React, { useState, useEffect } from "react";

enum PetMood {
  HAPPY = "HAPPY",
  EXCITED = "EXCITED",
  CONTENT = "CONTENT",
  SAD = "SAD",
  TIRED = "TIRED",
  SICK = "SICK",
  HUNGRY = "HUNGRY",
}

const petMoodMessages: Record<PetMood, string> = {
  [PetMood.HAPPY]: "Your pet is happy!",
  [PetMood.EXCITED]: "Your pet is excited!",
  [PetMood.CONTENT]: "Your pet is content.",
  [PetMood.SAD]: "Your pet is sad.",
  [PetMood.TIRED]: "Your pet is tired.",
  [PetMood.SICK]: "Your pet is sick.",
  [PetMood.HUNGRY]: "Your pet is hungry.",
};

const petMoodSprites: Record<PetMood, string> = {
  [PetMood.HAPPY]: "😊",
  [PetMood.EXCITED]: "🤩",
  [PetMood.CONTENT]: "🙂",
  [PetMood.SAD]: "😢",
  [PetMood.TIRED]: "😴",
  [PetMood.SICK]: "🤒",
  [PetMood.HUNGRY]: "🤤",
};

export const PetGame = () => {
  const [petName, setPetName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hunger, setHunger] = useState(0);
  const [happiness, setHappiness] = useState(100);
  const [energy, setEnergy] = useState(100);

  useEffect(() => {
    if (!submitted) return;

    const timer = window.setInterval(() => {
      setHunger((prevHunger) => {
        const nextHunger = Math.min(100, prevHunger + 1);
        setHappiness((prevHappiness) => {
          const nextHappiness = Math.max(0, prevHappiness - 1);
          if (nextHunger >= 100 && nextHappiness <= 0) {
            window.clearInterval(timer);
          }
          return nextHappiness;
        });
        return nextHunger;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [submitted]);

  const getPetMood = (): PetMood => {
    if (hunger >= 80 && energy <= 20) return PetMood.SICK;
    if (hunger >= 70) return PetMood.HUNGRY;
    if (energy <= 20) return PetMood.TIRED;
    if (happiness <= 30) return PetMood.SAD;
    if (happiness >= 90 && energy >= 80 && hunger <= 20) return PetMood.EXCITED;
    if (happiness >= 60) return PetMood.HAPPY;
    return PetMood.CONTENT;
  };

  const getStatLevel = (value: number, invert = false) => {
    const effective = invert ? 100 - value : value;
    if (effective >= 60) return "high";
    if (effective >= 30) return "medium";
    return "low";
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!petName.trim()) return;
    setPetName(petName.trim());
    setSubmitted(true);
  };

  const handleEat = () => {
    setHunger((value) => Math.max(0, value - 10));
    setEnergy((value) => Math.min(100, value + 10));
  };

  const handlePlay = () => {
    setEnergy((value) => Math.max(0, value - 10));
    setHappiness((value) => Math.min(100, value + 10));
  };

  const handleSleep = () => {
    setHunger((value) => Math.min(100, value + 10));
    setEnergy((value) => Math.min(100, value + 10));
  };

  const currentMood = getPetMood();

  if (!submitted) {
    return (
      <div className="base-container info-panel">
        <form id="pet-form" className="start-questions" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="pet-name">Pet Name:</label>
            <input
              id="pet-name"
              value={petName}
              onChange={(event) => setPetName(event.target.value)}
              required
            />
          </div>
          <button id="set-name-btn" type="submit">
            Submit
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="base-container">
      <div className="game-container info-panel">
        <div className="pet-sprite">{petMoodSprites[currentMood]}</div>
        <h2 className="pet-name">{petName}</h2>
        <div id="hud">
          <p>{petMoodMessages[currentMood]}</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat stat-bar">
          <div className="stat-header">
            <span className="stat-name">Hunger</span>
            <span className="stat-value">{hunger}</span>
          </div>
          <div className="stat-progress">
            <div
              className={`stat-fill ${getStatLevel(hunger, true)}`}
              style={{ width: `${hunger}%` }}
            />
          </div>
        </div>

        <div className="stat stat-bar">
          <div className="stat-header">
            <span className="stat-name">Happiness</span>
            <span className="stat-value">{happiness}</span>
          </div>
          <div className="stat-progress">
            <div
              className={`stat-fill ${getStatLevel(happiness)}`}
              style={{ width: `${happiness}%` }}
            />
          </div>
        </div>

        <div className="stat stat-bar">
          <div className="stat-header">
            <span className="stat-name">Energy</span>
            <span className="stat-value">{energy}</span>
          </div>
          <div className="stat-progress">
            <div
              className={`stat-fill ${getStatLevel(energy)}`}
              style={{ width: `${energy}%` }}
            />
          </div>
        </div>
      </div>

      <div className="pet-buttons">
        <button id="eat-action" className="pet-button" type="button" onClick={handleEat}>
          Eat
        </button>
        <button id="play-action" className="pet-button" type="button" onClick={handlePlay}>
          Play
        </button>
        <button id="sleep-action" className="pet-button" type="button" onClick={handleSleep}>
          Sleep
        </button>
      </div>
    </div>
  );
};