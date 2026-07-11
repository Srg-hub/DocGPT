import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github.css";

function Message({ sender, text, sources = [] }) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } mb-5`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-5 py-4 shadow-lg ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-800"
        }`}
      >
        <div className="font-semibold mb-4 text-lg">
          {isUser ? "👤 You" : "🤖 AI"}
        </div>

        {isUser ? (
          <p className="whitespace-pre-wrap">
            {text}
          </p>
        ) : (
          <div className="prose prose-slate max-w-none">

            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {text}
            </ReactMarkdown>

          </div>
        )}

        {!isUser && sources.length > 0 && (
          <div className="mt-6 border-t pt-4">

            <h4 className="font-semibold mb-3">
              📚 Sources
            </h4>

            <div className="space-y-2">

              {sources.map((source, index) => (

                <div
                  key={index}
                  className="rounded-xl bg-slate-100 p-3"
                >
                  <div className="font-semibold">
                    📄 {source.filename}
                  </div>

                  <div className="text-sm text-gray-500">
                    Page {source.page}
                  </div>

                </div>

              ))}

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Message;