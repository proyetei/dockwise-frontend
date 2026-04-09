"use client";

import { useState } from "react";
import Toast from "./Toast";

interface FileUploaderProps {
  onUpload: (content: string, fileName: string) => void;
  isLoading: boolean;
}

function isValidDockerfile(content: string): boolean {
  const lines = content.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  return lines.some((l) => /^FROM\s+/i.test(l));
}

export default function FileUploader({
  onUpload,
  isLoading,
}: FileUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [text, setText] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.name === "Dockerfile" || file.name.endsWith(".dockerfile")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          setText(content);
          onUpload(content, file.name);
        };
        reader.readAsText(file);
      } else {
        setToastMessage("Invalid file — Dockerfiles only.");
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setText(content);
        onUpload(content, file.name);
      };
      reader.readAsText(file);
    }
  };

  const handlePaste = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleAnalyzeText = () => {
    if (!text.trim()) return;
    if (!isValidDockerfile(text)) {
      setToastMessage("Invalid argument — please paste a valid Dockerfile.");
      return;
    }
    onUpload(text, "Dockerfile");
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
      <div
        className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
          dragActive
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          onChange={handleChange}
          className="hidden"
          disabled={isLoading}
        />
        <label htmlFor="file-upload" className="cursor-pointer block">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-2"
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
          </svg>
          <p className="text-lg font-medium text-gray-900 dark:text-white">
            Drop your Dockerfile here
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            or click to select
          </p>
        </label>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
            Or paste Dockerfile content
          </span>
        </div>
      </div>

      <textarea
        value={text}
        onChange={handlePaste}
        placeholder="FROM ubuntu:22.04&#10;RUN apt-get update&#10;COPY . /app&#10;WORKDIR /app&#10;CMD [&quot;python&quot;, &quot;app.py&quot;]"
        className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        disabled={isLoading}
      />

      <button
        onClick={handleAnalyzeText}
        disabled={isLoading || !text.trim()}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
      >
        {isLoading ? "Analyzing..." : "Analyze Dockerfile"}
      </button>
    </div>
  );
}