function TypingIndicator() {
  return (
    <div className="flex justify-start mb-5">

      <div className="bg-white rounded-2xl shadow-lg px-5 py-4">

        <div className="font-semibold mb-2">
          🤖 AI
        </div>

        <div className="flex gap-2">

          <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></span>

          <span
            className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.15s" }}
          ></span>

          <span
            className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.3s" }}
          ></span>

        </div>

      </div>

    </div>
  );
}

export default TypingIndicator;