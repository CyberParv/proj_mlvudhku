'use client'

import React from 'react';

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <html>
      <body className="flex min-h-screen flex-col items-center justify-center bg-red-50">
        <h1 className="text-3xl font-bold text-red-700">Something went wrong!</h1>
        <p className="my-4 text-red-600">{error.message}</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
