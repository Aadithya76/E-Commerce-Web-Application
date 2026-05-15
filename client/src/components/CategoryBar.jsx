import React from 'react';

export default function CategoryBar({ categories = [], selected, onSelect }) {
  return (
    <div className="flex gap-4 flex-wrap items-center py-6">
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onSelect?.(c)}
          className={`px-4 py-2 rounded-full text-sm font-medium ${selected === c ? 'bg-apple-blue text-white' : 'bg-white border border-[rgba(0,0,0,0.06)] text-apple-dark'}`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
