import React, { useState } from 'react';

const directions = ['up','down','left','right'];
function getRandomDirection() { return directions[Math.floor(Math.random() * directions.length)]; }

export default function AcuityGame({ userId }) {
  const [difficulty, setDifficulty] = useState(3);
  const [question, setQuestion] = useState(getRandomDirection());
  const [correctCount, setCorrectCount] = useState(0);
  const [message, setMessage] = useState('');

  async function saveResult(result, notes) {
    await fetch(`http://localhost:5000/api/test/${userId}`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ testType: "Acuity", result, notes })
    }); setMessage("Saved! Try again or go to menu.");
  }

  function handleAnswer(dir) {
    if (dir === question) {
      const newCount = correctCount + 1;
      if (newCount === 3) {
        setDifficulty(difficulty + 1);
        setCorrectCount(0);
      } else setCorrectCount(newCount);
      setMessage('Correct!');
    } else {
      setDifficulty(Math.max(difficulty - 1, 1));
      setCorrectCount(0);
      setMessage('Try again: given easier level.');
    }
    setQuestion(getRandomDirection());
  }

  function handleEnd() {
    let rating = "A";
    if (difficulty < 2) rating = "F";
    else if (difficulty < 3) rating = "C";
    saveResult(rating, `End level: ${difficulty}`);
  }

  return (
    <div>
      <h3>Acuity Game</h3>
      <div style={{ fontSize: `${40 - difficulty * 5}px`, margin: 20 }}>
        {question === 'up' && '⬆️'}
        {question === 'down' && '⬇️'}
        {question === 'left' && '⬅️'}
        {question === 'right' && '➡️'}
      </div>
      {directions.map(dir => (
        <button key={dir} onClick={() => handleAnswer(dir)}>{dir}</button>
      ))}
      <div>Level: {difficulty}</div>
      <div>{message}</div>
      <button onClick={handleEnd}>Finish & Save</button>
    </div>
  );
}
