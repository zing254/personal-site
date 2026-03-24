'use client';

import { useState } from 'react';

export default function Terminal() {
  const [history, setHistory] = useState<string[]>([
    'Welcome to Zingri\'s interactive terminal. Type "help" for commands.',
  ]);
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    let response = '';
    if (cmd === 'help') {
      response = 'Available commands: about, projects, skills, contact, clear';
    } else if (cmd === 'about') {
      response = 'Zingri: Developer, Creator, Innovator. Cyberpunk enthusiast.';
    } else if (cmd === 'projects') {
      response = 'Check the portfolio for projects: AI-Powered Dashboard, Open Source Tool, E-Commerce, Smart Home.';
    } else if (cmd === 'skills') {
      response = 'Languages: TS, JS, Python, Rust, Go, SQL. Frontend: React, Next.js, Tailwind, Framer Motion. Backend: Node, Express, FastAPI, DBs. DevOps: Docker, K8s, AWS, Vercel, CI/CD. AI/ML: TF, PyTorch, OpenAI, Langchain.';
    } else if (cmd === 'contact') {
      response = 'Email: hello@zingri.dev';
    } else if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (cmd === '') {
      response = '';
    } else {
      response = `Command not found: ${cmd}. Type "help" for options.`;
    }
    if (response) {
      setHistory(h => [...h, `$ ${cmd}`, response]);
    }
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 glass rounded-2xl">
      <h1 className="text-2xl font-bold mb-4 gradient-text">Terminal</h1>
      <div className="bg-black/80 p-4 rounded-lg font-mono text-green-400 h-96 overflow-y-auto">
        {history.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        <form onSubmit={handleSubmit} className="flex">
          <span className="mr-2">{'>'}</span>
          <input
            autoFocus
            className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type a command..."
          />
        </form>
      </div>
    </div>
  );
}