import React, { useRef, useState } from 'react';
import { FileText, Upload, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';

interface ResumeFileMetadata {
  name: string;
  size: string;
  type: string;
  uploadDate: string;
}

interface ResumeUploadProps {
  resume?: ResumeFileMetadata;
  onUpload: (metadata: ResumeFileMetadata) => void;
  onRemove: () => void;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ resume, onUpload, onRemove }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
      alert('Please upload a PDF, DOC, or DOCX file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit.');
      return;
    }

    const formattedSize =
      file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(file.size / 1024)} KB`;

    onUpload({
      name: file.name,
      size: formattedSize,
      type: file.name.split('.').pop()?.toUpperCase() || 'PDF',
      uploadDate: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#17231D]">
        Resume / CV (Optional)
      </label>

      {resume ? (
        <div className="p-4 rounded-xl border border-[#008C52] bg-[#E7F6EE]/30 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#008C52] text-white flex items-center justify-center font-bold text-xs shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h5 className="text-xs font-bold text-[#17231D] truncate">{resume.name}</h5>
              <p className="text-[11px] text-[#718078] flex items-center gap-1.5 mt-0.5">
                <span>{resume.size}</span>
                <span>•</span>
                <span>Added {resume.uploadDate}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52]" />
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1 text-[11px] font-bold text-[#008C52] hover:underline"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="p-1.5 text-[#DC4C4C] hover:bg-red-50 rounded-lg transition"
              title="Remove resume"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`p-5 rounded-xl border-2 border-dashed text-center cursor-pointer transition ${
            dragActive
              ? 'border-[#008C52] bg-[#E7F6EE]'
              : 'border-[#E1EAE5] bg-[#F7FAF8] hover:border-[#13A66A]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto mb-2">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#17231D]">
            Click to upload or drag and drop your resume
          </p>
          <p className="text-[11px] text-[#718078] mt-1">
            Supports PDF, DOC, DOCX up to 10MB
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleChange}
        className="hidden"
      />

      <p className="text-[11px] text-[#718078] flex items-center gap-1">
        <AlertCircle className="w-3 h-3 text-[#008C52]" />
        Prototype mode: File metadata is stored locally for mock previews.
      </p>
    </div>
  );
};
