'use client'

import { useState, useEffect } from 'react';

export default function Home() {
  const [message, setMessage] = useState<string>('Loading...');

  useEffect(() => {
    // Simulate a smoke test check
    const timer = setTimeout(() => {
      setMessage('Smoke Test Passed! Site is working.');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Smoke Test Site</h1>
      <p className="text-lg text-gray-700">{message}</p>
    </main>
  );
}
