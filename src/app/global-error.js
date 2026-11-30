"use client";

import React from "react";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="flex items-center justify-center min-h-screen bg-slate-50 text-slate-800 font-sans">
        <div className="text-center p-8 bg-white rounded-2xl shadow-md border border-slate-200 max-w-md">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h2>
          <p className="text-xs text-slate-600 mb-6">
            An unexpected error occurred. Please try reloading the page.
          </p>
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
