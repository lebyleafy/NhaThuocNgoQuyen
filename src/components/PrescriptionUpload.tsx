import type { ChangeEvent, DragEvent } from "react";
import { useState} from "react";

export const PrescriptionUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (selectedFile: File) => {
    // Only allow images or PDFs
    if (selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      alert("Please upload an image or a PDF file.");
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) handleFile(selectedFile);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`bg-white p-8 rounded-2xl border-2 border-dashed transition-all duration-200 shadow-sm ${
        isDragging ? "border-blue-500 bg-blue-50 scale-[1.01]" : "border-slate-200 hover:border-blue-300"
      }`}
    >
      <div className="text-center">
        {!preview ? (
          <label className="cursor-pointer group">
            <div className="flex flex-col items-center">
              <div className="bg-blue-100 p-5 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                <svg className="h-10 w-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1h16v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <p className="text-xl font-bold text-slate-800">Upload Prescription</p>
              <p className="text-sm text-slate-500 mt-2 max-w-xs">
                Drag and drop your medical prescription here or <span className="text-blue-600 font-semibold underline">browse files</span>
              </p>
              <p className="text-[10px] text-slate-400 mt-4 uppercase tracking-widest">Supports: JPG, PNG, PDF</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept="image/*,.pdf" 
              onChange={handleFileChange} 
            />
          </label>
        ) : (
          <div className="relative animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-center gap-2 mb-4 text-emerald-600">
              <div className="bg-emerald-100 p-1 rounded-full">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
              </div>
              <span className="font-bold uppercase text-xs tracking-wider">Prescription Attached</span>
            </div>

            {file?.type === "application/pdf" ? (
              <div className="h-40 w-full bg-slate-100 rounded-lg flex items-center justify-center">
                 <p className="text-slate-600 font-medium">{file.name}</p>
              </div>
            ) : (
              <div className="relative group inline-block">
                <img 
                  src={preview} 
                  alt="Prescription Preview" 
                  className="mx-auto h-48 rounded-xl object-cover shadow-lg border-4 border-white" 
                />
              </div>
            )}

            <div className="mt-6 flex items-center justify-center gap-4">
              <button 
                onClick={clearFile}
                className="text-sm text-slate-400 hover:text-red-500 font-medium transition-colors"
              >
                Remove file
              </button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-md hover:bg-blue-700 transition">
                Confirm & Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};