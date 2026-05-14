"use client";

import AdminLayout from "@/components/portal/AdminLayout";
import { useState } from "react";
import { Upload, FileText, CheckCircle2, AlertCircle, Database, ArrowRight, Loader2 } from "lucide-react";

export default function AdminDataUploadPage() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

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
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      setStatus("success");
    }, 2000);
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold font-syne">Bulk Data Upload</h1>
          <p className="text-white/50 text-sm font-space">Upload CSV or JSON files to bulk import epidemiological data into the prediction engine.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="jagaruka-card p-6 border-l-4 border-l-[#4FC3F7]">
            <div className="text-xs text-white/40 font-mono-data mb-2 uppercase">Supported Formats</div>
            <div className="text-lg font-bold">CSV, JSON, XLSX</div>
          </div>
          <div className="jagaruka-card p-6 border-l-4 border-l-[#00E676]">
            <div className="text-xs text-white/40 font-mono-data mb-2 uppercase">Processing Time</div>
            <div className="text-lg font-bold">~2-5 Minutes</div>
          </div>
          <div className="jagaruka-card p-6 border-l-4 border-l-[#FFB800]">
            <div className="text-xs text-white/40 font-mono-data mb-2 uppercase">Validation</div>
            <div className="text-lg font-bold">Auto-Schema Check</div>
          </div>
        </div>

        <div 
          className={`jagaruka-card p-12 border-2 border-dashed transition-all flex flex-col items-center justify-center text-center ${dragActive ? "border-[#00E676] bg-[#00E676]/5" : "border-white/10"}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {status === "success" ? (
            <div className="space-y-4 animate-fade-slide-up">
              <div className="w-16 h-16 rounded-full bg-[#00E676]/20 flex items-center justify-center mx-auto glow-green">
                <CheckCircle2 className="w-8 h-8 text-[#00E676]" />
              </div>
              <h3 className="text-xl font-bold font-syne">Upload Successful</h3>
              <p className="text-white/50 font-space text-sm">Your file "{file?.name}" has been uploaded and queued for processing.</p>
              <button onClick={() => {setStatus("idle"); setFile(null);}} className="text-[#00E676] text-sm hover:underline font-medium">Upload another file</button>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-6">
                <Upload className={`w-8 h-8 ${file ? "text-[#00E676]" : "text-white/40"}`} />
              </div>
              
              {file ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 justify-center p-3 rounded-xl bg-white/[0.05] border border-white/10">
                    <FileText className="w-4 h-4 text-[#4FC3F7]" />
                    <span className="text-sm font-medium">{file.name}</span>
                    <span className="text-xs text-white/30">({(file.size / 1024).toFixed(1)} KB)</span>
                  </div>
                  <div className="flex gap-3 justify-center">
                    <button 
                      onClick={() => setFile(null)}
                      className="px-4 py-2 text-sm text-white/40 hover:text-white transition-colors"
                      disabled={uploading}
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleUpload}
                      disabled={uploading}
                      className="px-6 py-2 bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100"
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          Start Upload
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold font-syne mb-2">Drag and drop your file here</h3>
                  <p className="text-white/40 text-sm font-space mb-6">or click to browse from your computer</p>
                  <label className="px-6 py-2.5 bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 rounded-xl text-sm font-medium cursor-pointer transition-all">
                    Browse Files
                    <input type="file" className="hidden" onChange={(e) => e.target.files && setFile(e.target.files[0])} accept=".csv,.json,.xlsx" />
                  </label>
                </>
              )}
            </>
          )}
        </div>

        <div className="jagaruka-card p-6 bg-white/[0.02]">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/20 mt-1">
              <AlertCircle className="w-4 h-4 text-[#FFB800]" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">Upload Guidelines</h4>
              <ul className="text-xs text-white/40 font-space space-y-1 list-disc pl-4">
                <li>Ensure column names match the template (Region, Date, Cases, etc.)</li>
                <li>Dates should be in YYYY-MM-DD format</li>
                <li>Max file size: 50MB per upload</li>
                <li>Invalid rows will be skipped and reported in audit log</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
