// import { useEffect, useState } from "react";
// import UploadBox from "../components/UploadBox";
// import ChatBox from "../components/ChatBox";
// import Sidebar from "../components/Sidebar";

// function Home() {

//   const [uploadedFile, setUploadedFile] = useState("");

//   useEffect(() => {

//     const file = localStorage.getItem("uploaded_file");

//     if (file) {
//       setUploadedFile(file);
//     }

//   }, []);

//   const handleUploadSuccess = (filename) => {

//     localStorage.setItem("uploaded_file", filename);

//     setUploadedFile(filename);

//   };

//   const startNewChat = () => {

//     localStorage.removeItem("uploaded_file");
//     localStorage.removeItem("session_id");

//     setUploadedFile("");

//   };

//   return (

//     <div className="flex h-screen">

//       <Sidebar
//         uploadedFile={uploadedFile}
//         onNewChat={startNewChat}
//       />

//       <div className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-100 via-white to-blue-100">

//         <div className="max-w-5xl mx-auto py-10 px-8">

//           <h1 className="text-5xl font-bold text-center mb-3">
//             🤖 AI Document Assistant
//           </h1>

//           <p className="text-center text-gray-500 mb-10">
//             Upload your PDF and ask questions powered by Retrieval-Augmented Generation.
//           </p>

//           {!uploadedFile ? (

//             <UploadBox
//               onUploadSuccess={handleUploadSuccess}
//             />

//           ) : (

//             <ChatBox />

//           )}

//         </div>

//       </div>

//     </div>

//   );

// }

// export default Home;



import { useEffect, useState } from "react";
import UploadBox from "../components/UploadBox";
import ChatBox from "../components/ChatBox";
import Sidebar from "../components/Sidebar";

function Home() {

  const [uploadedFile, setUploadedFile] = useState("");
  const [currentSession, setCurrentSession] = useState("");

  useEffect(() => {

    const file = localStorage.getItem("uploaded_file");
    const session = localStorage.getItem("session_id");

    if (file) setUploadedFile(file);
    if (session) setCurrentSession(session);

  }, []);

  const handleUploadSuccess = (filename) => {

    const session = localStorage.getItem("session_id");

    setUploadedFile(filename);
    setCurrentSession(session);

    localStorage.setItem("uploaded_file", filename);

  };

  const handleSelectSession = (chat) => {

    localStorage.setItem("session_id", chat.session_id);
    localStorage.setItem("uploaded_file", chat.filename);

    setCurrentSession(chat.session_id);
    setUploadedFile(chat.filename);

  };

  const startNewChat = () => {

    localStorage.removeItem("session_id");
    localStorage.removeItem("uploaded_file");

    setCurrentSession("");
    setUploadedFile("");

  };

  return (

    <div className="flex h-screen">

      <Sidebar
        currentSession={currentSession}
        onSelectSession={handleSelectSession}
        onNewChat={startNewChat}
      />

      <div className="flex-1 overflow-y-auto bg-gradient-to-br from-slate-100 via-white to-blue-100">

        <div className="max-w-5xl mx-auto py-10 px-8">

          <h1 className="text-5xl font-bold text-center mb-3">
            🤖 AI Document Assistant
          </h1>

          <p className="text-center text-gray-500 mb-10">
            Upload your PDF and ask questions powered by Retrieval-Augmented Generation.
          </p>

          {!currentSession ? (

            <UploadBox
              onUploadSuccess={handleUploadSuccess}
            />

          ) : (

            <ChatBox
              sessionId={currentSession}
            />

          )}

        </div>

      </div>

    </div>

  );

}

export default Home;