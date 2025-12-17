import React from 'react';

const Messages = () => {
  const messages = [
    { from: 'Instructor', text: 'Welcome to the course!' },
    { from: 'Student Support', text: 'Your issue has been resolved.' }
  ];

  return (
    <div className="p-6 bg-white rounded-xl shadow space-y-6">
      <h2 className="text-xl font-bold mb-4 text-purple-600">Messages</h2>
      {messages.map((msg, i) => (
        <div key={i} className="p-4 rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
          <p>
            <span className="text-green-600 font-medium">{msg.from}:</span> 
            <span className="text-gray-700 ml-1">{msg.text}</span>
          </p>
        </div>
      ))}
    </div>
  );
};

export default Messages;
