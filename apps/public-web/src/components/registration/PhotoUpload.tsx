import React, { useRef, useState } from 'react';
import { Camera, Edit2, RotateCw, ZoomIn, ZoomOut, User, Check, X, Upload } from 'lucide-react';

interface PhotoUploadProps {
  photoUrl?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  error?: string;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({
  photoUrl,
  onChange,
  error,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Keep original uncropped image for non-destructive re-editing
  const [sourceImage, setSourceImage] = useState<string>(photoUrl || '');
  const [isCropOpen, setIsCropOpen] = useState(false);

  // Crop & adjust controls
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 1, h: 1 });
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);

  const openEditorWithImage = (imgSrc: string) => {
    setSourceImage(imgSrc);
    setZoom(1);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
    setIsCropOpen(true);
  };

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
        if (result) {
          openEditorWithImage(result);
        }
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: Math.max(-140, Math.min(140, dragStartRef.current.origX + dx)),
      y: Math.max(-140, Math.min(140, dragStartRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleSaveCrop = () => {
    const imgSrc = sourceImage || photoUrl;
    if (!imgSrc) {
      setIsCropOpen(false);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const outputSize = 400;
      const previewSize = 224; // matches w-56 h-56 (224px) crop frame
      const ratio = outputSize / previewSize;

      const canvas = document.createElement('canvas');
      canvas.width = outputSize;
      canvas.height = outputSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outputSize, outputSize);

      // Compute cover dimensions in preview box
      const iw = img.naturalWidth || 1;
      const ih = img.naturalHeight || 1;
      const coverScale = Math.max(previewSize / iw, previewSize / ih);
      const drawW = iw * coverScale * ratio;
      const drawH = ih * coverScale * ratio;

      ctx.save();
      ctx.translate(outputSize / 2 + offset.x * ratio, outputSize / 2 + offset.y * ratio);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(zoom, zoom);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      onChange(croppedDataUrl);
      setIsCropOpen(false);
    };
    img.src = imgSrc;
  };

  // Compute CSS cover scaling for preview frame
  const previewSize = 224;
  const coverScale = Math.max(previewSize / naturalSize.w, previewSize / naturalSize.h);
  const imgDisplayW = naturalSize.w * coverScale;
  const imgDisplayH = naturalSize.h * coverScale;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Centered Circular Avatar Preview */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            if (photoUrl) {
              setSourceImage(sourceImage || photoUrl);
              setIsCropOpen(true);
            } else {
              fileInputRef.current?.click();
            }
          }}
          className={`w-24 h-24 rounded-full border-2 overflow-hidden bg-[#F7FAF8] flex items-center justify-center shadow-sm transition hover:opacity-90 ${
            error ? 'border-[#DC4C4C]' : 'border-[#008C52]'
          }`}
          title={photoUrl ? 'Edit Photo' : 'Upload Photo'}
        >
          {photoUrl ? (
            <img src={photoUrl} alt="Profile Preview" className="w-full h-full object-cover" />
          ) : (
            <User className="w-10 h-10 text-[#718078]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-md border-2 border-white hover:bg-[#006B40] transition"
          title="Upload Photo"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Edit Button After Upload (No Remove Option) */}
      {photoUrl && (
        <button
          type="button"
          onClick={() => {
            setSourceImage(sourceImage || photoUrl);
            setIsCropOpen(true);
          }}
          className="mt-2.5 px-3 py-1 text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] hover:bg-[#D1EFE0] rounded-full border border-[#008C52]/20 transition inline-flex items-center gap-1"
        >
          <Edit2 className="w-3 h-3 text-[#008C52]" />
          <span>Edit</span>
        </button>
      )}

      {error && (
        <p className="text-[11px] text-[#DC4C4C] mt-1.5 font-medium text-center">{error}</p>
      )}

      {/* Crop & Adjust Photo Modal */}
      {isCropOpen && (sourceImage || photoUrl) && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#17231D]">Crop &amp; Adjust Photo</h3>
              <button
                type="button"
                onClick={() => setIsCropOpen(false)}
                className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:text-[#17231D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-[#718078] text-center">
              Drag photo to adjust position
            </p>

            {/* Circular Crop Frame */}
            <div className="flex justify-center">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative w-56 h-56 rounded-2xl overflow-hidden bg-[#17231D] cursor-grab active:cursor-grabbing touch-none select-none border border-[#E1EAE5]"
              >
                <img
                  src={sourceImage || photoUrl}
                  alt="Crop preview"
                  draggable={false}
                  onLoad={(e) => {
                    const target = e.currentTarget;
                    setNaturalSize({
                      w: target.naturalWidth || 1,
                      h: target.naturalHeight || 1,
                    });
                  }}
                  style={{
                    width: `${imgDisplayW}px`,
                    height: `${imgDisplayH}px`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) rotate(${rotation}deg) scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                />
                {/* Circular Mask Guide */}
                <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_0_999px_rgba(0,0,0,0.45)]" style={{ maskImage: 'radial-gradient(circle 104px at center, transparent 103px, black 104px)', WebkitMaskImage: 'radial-gradient(circle 104px at center, transparent 103px, black 104px)' }} />
                <div className="absolute inset-2 rounded-full border-2 border-white/80 pointer-events-none" />
              </div>
            </div>

            {/* Zoom & Rotate Controls */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2.5">
                <ZoomOut className="w-4 h-4 text-[#718078] shrink-0" />
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="flex-1 accent-[#008C52]"
                />
                <ZoomIn className="w-4 h-4 text-[#008C52] shrink-0" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="flex-1 py-2 px-3 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] hover:bg-[#E7F6EE] text-xs font-bold text-[#17231D] flex items-center justify-center gap-1.5 transition"
                >
                  <RotateCw className="w-3.5 h-3.5 text-[#008C52]" />
                  <span>Rotate</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-2 px-3 rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] hover:bg-[#E7F6EE] text-xs font-bold text-[#17231D] flex items-center justify-center gap-1.5 transition"
                >
                  <Upload className="w-3.5 h-3.5 text-[#008C52]" />
                  <span>Change Photo</span>
                </button>
              </div>
            </div>

            {/* Save Button */}
            <button
              type="button"
              onClick={handleSaveCrop}
              className="w-full py-3 rounded-xl bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              <Check className="w-4 h-4" />
              <span>Save Photo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
