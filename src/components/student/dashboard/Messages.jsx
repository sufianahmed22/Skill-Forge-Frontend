import React from 'react';
import { MessageSquare } from 'lucide-react';

// There's no messaging backend yet (no API route, no model) — this used to
// show two hardcoded fake messages as if they were real. Showing an honest
// "not available yet" state instead of inventing a conversation.
const Messages = () => {
  return (
    <div className="p-6 bg-panel rounded-xl shadow text-center">
      <MessageSquare className="w-8 h-8 text-steel-dim mx-auto mb-3" />
      <h2 className="text-xl font-bold mb-2 text-spark">Messages</h2>
      <p className="text-steel-dim text-sm">
        Direct messaging isn't available yet. In the meantime, use Discussion
        Forums to ask questions and get help from the community.
      </p>
    </div>
  );
};

export default Messages;
