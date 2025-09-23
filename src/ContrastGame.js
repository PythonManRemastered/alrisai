import React, { useState } from 'react';

function getContrast(level) {
  // Level 1 = high contrast, level 10 = very low
  const base = 255 - level * 22;
  return [`rgb(${base},${base},${base})`, `rgb(${base+level*10},${base+level*10},${base+level*10})`];
}

export default function ContrastGame({ userId }) {
  const [level, setLevel] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [message, setMessage] = useState('');

  async function saveResult(result, notes) {
    await fetch(`http://localhost:5001/api/test/${userId}`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ testType: "Contrast", result, notes })
    }); setMessage("Saved!");
  }

  function handleAnswer(isDarker) {
    // If user picks correct (left, which is always darker here)
    if (isDarker === 0) {
      const newCorrect = correctCount + 1;
      if (newCorrect === 3) {
        setLevel(level + 1); setCorrectCount(0);
      } else setCorrectCount(newCorrect);
      setMessage('Correct!');
    } else {
      setLevel(Math.max(level - 1, 1)); setCorrectCount(0);
      setMessage('Try again: easier.');
    }
  }

  function handleEnd() {
    let rating = "A";
    if (level < 3) rating = "F";
    else if (level < 5) rating = "C";
    saveResult(rating, `End level: ${level}`);
  }

  const [left, right] = getContrast(level);

  return (
    <div>
      <h3>Contrast Challenge</h3>
      <div>
        <button style={{fontSize:40, background: left, color: right}} onClick={() => handleAnswer(0)}>A</button>
        <button style={{fontSize:40, background: right, color: left}} onClick={() => handleAnswer(1)}>B</button>
      </div>
      <div>Level: {level}</div>
      <div>{message}</div>
      <button onClick={handleEnd}>Finish & Save</button>
    </div>
  );
}
