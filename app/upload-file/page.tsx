"use client";
import React from "react";

export default function UploadFilePage() {
  const [file, setFile] = React.useState<File | null>(null);
  const [uploading, setUploading] = React.useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      alert("Silakan pilih file PDF");
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    // Implementasi upload di sini
    const formData = new FormData();
    formData.append("file", file);

    try {
      // const response = await fetch('/api/upload', {
      //   method: 'POST',
      //   body: formData,
      // });

      console.log("File siap diupload:", file.name);
      alert("File berhasil diupload!");
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Gagal mengupload file");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 pt-20" style={{ marginTop: '15rem' }}>
      <div className="upload-container">
        <h1 className="text-3xl font-semibold text-center mb-6">Upload File PDF</h1>

        <div className="space-y-2">
          <div className="upload-area">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              {/* <svg
                className="w-12 h-12 text-gray-400 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg> */}
              <span className="text-sm text-slate-600">
                Klik untuk memilih file PDF
              </span>
            </label>
          </div>

          {file && (
            <div className="file-info">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File:</span> {file.name}
              </p>
              <p className="text-xs text-slate-500">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            {uploading ? "Mengupload..." : "Upload File"}
          </button>
        </div>
      </div>
    </div>
  );
}
