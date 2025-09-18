import React, { useState } from 'react';

const phrases = ["See the brown dog.", "Jump over boxes.", "Quick fox jumps high.", "Red apples fall down."];
function getRandomPhrase() { return phrases[Math.floor(Math.random() * phrases.length)]; }

export default function ReadingGame({ userId }) {
  const [size, setSize] = useState(20);
  const [phrase, setPhrase] = useState(getRandomPhrase());
  const [strain, setStrain] = useState('');
  const [message, setMessage] = useState('');

  async function saveResult(result, notes) {
    await fetch(`http://localhost:5000/api/test/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ testType: "Reading", result, notes })
    }); setMessage("Saved!");
  }

  function nextPhrase(feelsStrain) {
    if (feelsStrain) {
      setSize(Math.max(size - 2, 10)); setStrain("reported strain");
      setMessage("Reducing size: did you feel strain?");
    } else {
      setSize(size + 2); setStrain("");
      setMessage("Increasing size: keep reading!");
    }
    setPhrase(getRandomPhrase());
  }

  function handleEnd() {
    let rating = "A";
    if (size < 12) rating = "F";
    else if (size < 16) rating = "C";
    saveResult(rating, `End font size: ${size} ${strain}`);
  }

  return (
    <div>
      <h3>Reading Comfort</h3>
      <div style={{ fontSize: size, margin: 20 }}>{phrase}</div>
      <button onClick={() => nextPhrase(false)}>No Strain</button>
      <button onClick={() => nextPhrase(true)}>Strain</button>
      <button onClick={handleEnd}>Finish & Save</button>
      <div>{message}</div>
    </div>
  );
}
