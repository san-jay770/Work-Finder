import React, { useRef } from 'react';
import { Camera, Upload, Trash2, User } from 'lucide-react';

interface PhotoUploadProps {
  photoUrl?: string;
  onChange: (url: string) => void;
  onRemove: () => void;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({ photoUrl, onChange, onRemove }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) onChange(result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex items-center gap-4 p-3.5 rounded-2xl border border-[#E1EAE5] bg-[#F7FAF8]/70">
      {/* Circular Avatar Preview */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-[#008C52] overflow-hidden bg-white flex items-center justify-center shadow-xs">
          {photoUrl ? (
            <img src={photoUrl} alt="Profile Preview" className="w-full h-full object-cover" />
          ) : (
            <User className="w-8 h-8 text-[#718078]" />
          )}
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow hover:bg-[#006B40] transition"
          title="Upload Photo"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Info & Action Buttons */}
      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-[#17231D]">Profile Photo (Optional)</h4>
        <p className="text-[11px] text-[#718078] truncate">
          {photoUrl ? 'Custom photo uploaded' : 'PNG or JPG, up to 5MB'}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] hover:bg-[#D1EFE0] rounded-md transition flex items-center gap-1"
          >
            <Upload className="w-3 h-3" />
            {photoUrl ? 'Change Photo' : 'Upload Image'}
          </button>

          {photoUrl && (
            <button
              type="button"
              onClick={onRemove}
              className="px-2 py-1 text-[11px] font-bold text-[#DC4C4C] hover:bg-red-50 rounded-md transition flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
