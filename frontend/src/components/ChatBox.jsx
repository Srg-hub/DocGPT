// import { useState, useRef, useEffect } from "react";
// import api from "../services/api";
// import Message from "./Message";
// import TypingIndicator from "./TypingIndicator";
// function ChatBox() {
//   const [question, setQuestion] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }, [messages, loading]);

//   const askQuestion = async () => {
//     if (!question.trim()) return;

//     const session_id = localStorage.getItem("session_id");

//     if (!session_id) {
//       alert("Please upload a PDF first.");
//       return;
//     }

//     const userMessage = {
//       sender: "user",
//       text: question,
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     setLoading(true);

//     try {
//       const response = await api.post("/chat", {
//         session_id,
//         question,
//       });

//       const aiMessage = {
//         sender: "ai",
//         text: response.data.answer,
//         sources: response.data.sources,
//       };

//       setMessages((prev) => [...prev, aiMessage]);
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong.");
//     } finally {
//       setLoading(false);
//       setQuestion("");
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto mt-10">

//       <div className="bg-slate-50 rounded-2xl shadow-xl p-6 h-[500px] overflow-y-auto">

//         {messages.map((msg, index) => (
//           <Message
//             key={index}
//             sender={msg.sender}
//             text={msg.text}
//             sources={msg.sources}
//           />
//         ))}

//         {loading && <TypingIndicator />}

//         <div ref={messagesEndRef}></div>

//       </div>

//       <div className="flex gap-3 mt-5">

//         <textarea
//           rows={3}
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           placeholder="Ask anything about your document..."
//           className="flex-1 border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//         />

//         <button
//           onClick={askQuestion}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl transition"
//         >
//           Send
//         </button>

//       </div>

//     </div>
//   );
// }

// export default ChatBox;



// import { useState, useRef, useEffect } from "react";
// import api from "../services/api";
// import Message from "./Message";
// import TypingIndicator from "./TypingIndicator";

// function ChatBox() {
//   const [question, setQuestion] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const messagesEndRef = useRef(null);

//   // -------------------------
//   // Auto scroll
//   // -------------------------

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }, [messages, loading]);

//   // -------------------------
//   // Load previous conversation
//   // -------------------------

//   useEffect(() => {
//     const loadHistory = async () => {
//       const session_id = localStorage.getItem("session_id");

//       if (!session_id) return;

//       try {
//         const response = await api.get(`/history/${session_id}`);

//         setMessages(response.data);
//       } catch (err) {
//         console.log("No previous history");
//       }
//     };

//     loadHistory();
//   }, []);

//   // -------------------------
//   // Ask Question
//   // -------------------------

//   const askQuestion = async () => {
//     if (!question.trim()) return;

//     const session_id = localStorage.getItem("session_id");

//     if (!session_id) {
//       alert("Please upload a PDF first.");
//       return;
//     }

//     const userMessage = {
//       sender: "user",
//       text: question,
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     setLoading(true);

//     try {
//       const response = await api.post("/chat", {
//         session_id,
//         question,
//       });

//       const aiMessage = {
//         sender: "ai",
//         text: response.data.answer,
//         sources: response.data.sources,
//       };

//       setMessages((prev) => [...prev, aiMessage]);
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong.");
//     } finally {
//       setLoading(false);
//       setQuestion("");
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto mt-10">

//       <div className="bg-slate-50 rounded-2xl shadow-xl p-6 h-[500px] overflow-y-auto">

//         {messages.map((msg, index) => (
//           <Message
//             key={index}
//             sender={msg.sender}
//             text={msg.text}
//             sources={msg.sources}
//           />
//         ))}

//         {loading && <TypingIndicator />}

//         <div ref={messagesEndRef}></div>

//       </div>

//       <div className="flex gap-3 mt-5">

//         <textarea
//           rows={3}
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           placeholder="Ask anything about your document..."
//           className="flex-1 border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//         />

//         <button
//           onClick={askQuestion}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl transition"
//         >
//           Send
//         </button>

//       </div>

//     </div>
//   );
// }

// export default ChatBox;



import { useState, useRef, useEffect } from "react";
import api from "../services/api";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";

function ChatBox({ sessionId }) {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // ---------------------------------------------------
  // Auto Scroll
  // ---------------------------------------------------

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  // ---------------------------------------------------
  // Load History whenever session changes
  // ---------------------------------------------------

  useEffect(() => {

    const loadHistory = async () => {

      if (!sessionId) {
        setMessages([]);
        return;
      }

      try {

        const res = await api.get(`/history/${sessionId}`);

        const formatted = [];

        for (let i = 0; i < res.data.length; i++) {

          const item = res.data[i];

          formatted.push({
            sender:
              item.role === "User"
                ? "user"
                : "ai",
            text: item.content,
            sources: [],
          });

        }

        setMessages(formatted);

      } catch (err) {

        console.error(err);

      }

    };

    loadHistory();

  }, [sessionId]);

  // ---------------------------------------------------
  // Ask Question
  // ---------------------------------------------------

  const askQuestion = async () => {

    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {

      const response = await api.post("/chat", {

        session_id: sessionId,
        question,

      });

      const aiMessage = {

        sender: "ai",
        text: response.data.answer,
        sources: response.data.sources,

      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {

      console.error(err);
      alert("Something went wrong.");

    } finally {

      setLoading(false);
      setQuestion("");

    }

  };

  return (

    <div className="max-w-4xl mx-auto mt-10">

      <div className="bg-slate-50 rounded-2xl shadow-xl p-6 h-[500px] overflow-y-auto">

        {messages.map((msg, index) => (

          <Message
            key={index}
            sender={msg.sender}
            text={msg.text}
            sources={msg.sources}
          />

        ))}

        {loading && <TypingIndicator />}

        <div ref={messagesEndRef}></div>

      </div>

      <div className="flex gap-3 mt-5">

        <textarea
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about your document..."
          className="flex-1 border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <button
          onClick={askQuestion}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl transition"
        >
          Send
        </button>

      </div>

    </div>

  );

}

export default ChatBox;