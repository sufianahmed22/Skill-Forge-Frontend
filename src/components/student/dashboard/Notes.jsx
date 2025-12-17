import React from 'react';

const Notes = () => {
  const notes = [
    { title: 'Blockchain Basics', content: 'A blockchain is a decentralized ledger...' },
    { title: 'Smart Contracts', content: 'Smart contracts execute code on Ethereum...' },
  ];

  return (
    <div className="p-6 bg-white rounded-xl shadow space-y-6">
      <h2 className="text-xl font-bold mb-4 text-purple-600">Notes</h2>
      {notes.map((note, i) => (
        <div key={i} className="p-4 rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
          <h3 className="font-semibold text-gray-800">{note.title}</h3>
          <p className="text-gray-600 text-sm mt-2">{note.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Notes;
