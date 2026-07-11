import { useState } from "react";
import { FiUploadCloud, FiCheckCircle, FiFileText } from "react-icons/fi";
import api from "../services/api";

function UploadBox({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const uploadFile = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("files", file);

    try {
      setLoading(true);

      const response = await api.post("/upload", formData);

      // Save session
      localStorage.setItem(
        "session_id",
        response.data.session_id
      );

      // Save uploaded filename
      localStorage.setItem(
        "uploaded_file",
        file.name
      );

      setUploaded(true);

      if (onUploadSuccess) {
        onUploadSuccess(file.name);
      }

    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-10">

      <div className="flex flex-col items-center">

        <FiUploadCloud
          size={70}
          className="text-blue-600 mb-6"
        />

        <h2 className="text-3xl font-bold mb-2">
          Upload your PDF
        </h2>

        <p className="text-gray-500 mb-8">
          Select one PDF document to chat with.
        </p>

        <input
          id="pdf-input"
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => {
            if (e.target.files.length > 0) {
              setFile(e.target.files[0]);
              setUploaded(false);
            }
          }}
        />

        <label
          htmlFor="pdf-input"
          className="cursor-pointer bg-slate-100 hover:bg-slate-200 transition px-8 py-3 rounded-xl font-semibold"
        >
          📂 Choose PDF
        </label>

        {file && (
          <div className="mt-8 w-full bg-slate-50 rounded-2xl p-5 border">

            <div className="flex items-center gap-4">

              <FiFileText
                size={32}
                className="text-red-500"
              />

              <div>

                <div className="font-semibold">
                  {file.name}
                </div>

                <div className="text-gray-500 text-sm">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </div>

              </div>

            </div>

          </div>
        )}

        {file && !uploaded && (

          <button
            onClick={uploadFile}
            disabled={loading}
            className="mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Uploading..." : "Upload PDF"}
          </button>

        )}

        {uploaded && (

          <div className="mt-8 flex items-center gap-2 text-green-600 font-semibold">

            <FiCheckCircle size={24} />

            Upload Successful

          </div>

        )}

      </div>

    </div>
  );
}

export default UploadBox;