import { useEffect, useState } from "react";
import api from "../services/api";

function Sidebar({
  currentSession,
  onSelectSession,
  onNewChat,
}) {
  const [sessions, setSessions] = useState([]);

  const loadSessions = async () => {
    try {
      const res = await api.get("/sessions");
      setSessions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSessions();
  }, [currentSession]);

  const deleteSession = async (sessionId) => {
    try {
      await api.delete(`/session/${sessionId}`);

      if (sessionId === currentSession) {
        onNewChat();
      }

      loadSessions();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-72 bg-slate-900 text-white h-screen flex flex-col">

      <div className="text-2xl font-bold p-6 border-b border-slate-700">
        🤖 DocGPT
      </div>

      <div className="p-4">

        <button
          onClick={onNewChat}
          className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-semibold"
        >
          + New Chat
        </button>

      </div>

      <div className="flex-1 overflow-y-auto px-3">

        {sessions.map((chat) => (

          <div
            key={chat.session_id}
            className={`mb-2 rounded-xl p-3 cursor-pointer transition
            ${
              currentSession === chat.session_id
                ? "bg-blue-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >

            <div
              onClick={() => onSelectSession(chat)}
              className="font-medium break-words"
            >
              📄 {chat.filename}
            </div>

            <button
              onClick={() => deleteSession(chat.session_id)}
              className="text-xs mt-2 text-red-300 hover:text-red-500"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Sidebar;