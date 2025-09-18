import React, { useState, useEffect } from 'react';
import AcuityGame from './AcuityGame';
import ContrastGame from './ContrastGame';
import ReadingGame from './ReadingGame';

const API_URL = 'http://localhost:5001/api';

function App() {
  const [view, setView] = useState('menu');
  const [userId, setUserId] = useState('');
  const [tests, setTests] = useState([]);

  async function handleAuth(email, password, isRegister = false) {
    const route = isRegister ? '/register' : '/login';
    const res = await fetch(API_URL + route, {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if(data.userId) setUserId(data.userId);
    alert(data.message || data.error);
  }

  async function fetchTests() {
    if (!userId) return;
    const res = await fetch(`${API_URL}/tests/${userId}`);
    const data = await res.json();
    setTests(data.tests || []);
  }

  useEffect(() => { if(userId) fetchTests(); }, [userId]);

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h1>KidSight Vision App</h1>
      {!userId ? (
        <AuthForm onAuth={handleAuth} />
      ) : (
        <>
          <button onClick={() => setView('menu')}>Menu</button>
          <button onClick={() => setView('acuity')}>Acuity Game</button>
          <button onClick={() => setView('contrast')}>Contrast Challenge</button>
          <button onClick={() => setView('reading')}>Reading Comfort</button>
          <button onClick={fetchTests}>Reload Results</button>
          <button onClick={() => setUserId('')}>Logout</button>
          {view === 'menu' && <TestResults tests={tests} />}
          {view === 'acuity' && <AcuityGame userId={userId} />}
          {view === 'contrast' && <ContrastGame userId={userId} />}
          {view === 'reading' && <ReadingGame userId={userId} />}
        </>
      )}
    </div>
  );
}

function AuthForm({ onAuth }) {
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  return (
    <div>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={() => onAuth(email, password, false)}>Login</button>
      <button onClick={() => onAuth(email, password, true)}>Register</button>
      <p>(Use a test account—no email is sent!)</p>
    </div>
  );
}

function TestResults({ tests }) {
  if (tests.length === 0) return <div>No results yet.</div>;
  return (
    <div>
      <h2>Your Results</h2>
      <ul>
        {tests.map((test, i) => (
          <li key={i}>
            <b>{test.testType}</b>: {test.result} ({test.notes || ""}) [{new Date(test.date).toLocaleDateString()}]
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
