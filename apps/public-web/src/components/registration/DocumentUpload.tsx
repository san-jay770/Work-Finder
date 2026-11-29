import React, { useState, useRef } from 'react';
import { FileText, Upload, Trash2, CheckCircle2, AlertCircle, ShieldCheck, Plus } from 'lucide-react';
import { BusinessDocument, BusinessType } from '../../types';

interface DocumentUploadProps {
  documents: BusinessDocument[];
  businessType: BusinessType;
  onAddDocument: (doc: BusinessDocument) => void;
  onRemoveDocument: (docId: string) => void;
}

export const DocumentUpload: React.FC<DocumentUploadProps> = ({
  documents,
  businessType,
  onAddDocument,
  onRemoveDocument,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Available document proof types based on business type
  const getSuggestedDocTypes = (type: BusinessType): string[] => {
    switch (type) {
      case 'Restaurant / Hotel':
      case 'Tea Shop / Cafe':
        return [
          'FSSAI Food Safety License',
          'Trade License / Local Municipality Permit',
          'Shop & Establishment Registration',
          'GST Certificate (Optional for small tea shops)',
          'Owner Aadhaar / PAN Proof',
          'Other Business Proof',
        ];
      case 'Individual Shop':
      case 'Small Business':
      case 'Retail Store':
      case 'Supermarket':
        return [
          'Trade License / Municipal Certificate',
          'Shop and Establishment Registration',
          'Udyam Registration Certificate (MSME)',
          'GST Certificate (If registered)',
          'Rental Agreement / Electricity Bill',
          'Other Business Proof',
        ];
      case 'Startup':
      case 'Registered Company':
        return [
          'Certificate of Incorporation (CIN / MCA)',
          'GST Certificate',
          'Udyam Registration Certificate',
          'Company PAN Card',
          'MSME Recognition',
        ];
      case 'Recruitment Agency':
        return [
          'Agency Registration Certificate',
          'Trade License',
          'GST Certificate',
          'Staffing License / Labour Registration',
        ];
      default:
        return [
          'Trade License / Municipal Permit',
          'Udyam Registration (MSME)',
          'GST Certificate',
          'Business Bank Statement / Electricity Bill',
          'Other Business Proof',
        ];
    }
  };

  const docOptions = getSuggestedDocTypes(businessType);

  const [selectedDocType, setSelectedDocType] = useState<string>(docOptions[0]);
  const [docNumber, setDocNumber] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);

  const handleFile = (file: File) => {
    const validExtensions = ['pdf', 'jpg', 'jpeg', 'png'];
    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (!validExtensions.includes(ext)) {
      alert('Unsupported file format. Please upload PDF, JPG, JPEG, or PNG.');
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

    const newDoc: BusinessDocument = {
      documentId: `doc-${Date.now()}`,
      documentType: selectedDocType,
      documentNumber: docNumber.trim() || undefined,
      originalFileName: file.name,
      fileSize: formattedSize,
      fileType: ext.toUpperCase(),
      uploadedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      submissionStatus: 'UPLOADED',
    };

    onAddDocument(newDoc);
    setDocNumber('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Upload Box Form */}
      <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
        <h4 className="text-xs font-bold text-[#17231D] uppercase tracking-wider">
          Upload Verification Proof
        </h4>

        {/* Document Type Selector */}
        <div>
          <label className="block text-xs font-semibold text-[#17231D] mb-1">
            Document Type
          </label>
          <select
            value={selectedDocType}
            onChange={(e) => setSelectedDocType(e.target.value)}
            className="w-full h-11 px-3 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-white outline-none focus:border-[#008C52]"
          >
            {docOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Document Number (Optional / where applicable) */}
        <div>
          <label className="block text-xs font-semibold text-[#17231D] mb-1">
            Registration / Certificate Number (Optional)
          </label>
          <input
            type="text"
            value={docNumber}
            onChange={(e) => setDocNumber(e.target.value)}
            placeholder="e.g. 12421008000412 or TN-RAS-2021-884"
            className="w-full h-11 px-3 text-xs rounded-xl border border-[#E1EAE5] bg-white outline-none focus:border-[#008C52]"
          />
        </div>

        {/* Drag & Drop Upload Zone */}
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
              : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]'
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto mb-2">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#17231D]">
            Click or drag file here to attach document
          </p>
          <p className="text-[11px] text-[#718078] mt-0.5">
            PDF, JPG, JPEG, PNG (Max 10MB)
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Uploaded Documents List */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h5 className="text-xs font-bold text-[#17231D]">
            Attached Documents ({documents.length})
          </h5>
          <span className="text-[11px] text-[#718078]">At least 1 required</span>
        </div>

        {documents.length === 0 ? (
          <div className="p-3.5 rounded-xl border border-dashed border-[#E1EAE5] text-center text-xs text-[#718078]">
            No verification documents attached yet.
          </div>
        ) : (
          <div className="space-y-2">
            {documents.map((doc) => (
              <div
                key={doc.documentId}
                className="p-3 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold text-xs shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h6 className="text-xs font-bold text-[#17231D] truncate">
                      {doc.documentType}
                    </h6>
                    <p className="text-[11px] text-[#718078] truncate flex items-center gap-1.5">
                      <span>{doc.originalFileName}</span>
                      <span>•</span>
                      <span>{doc.fileSize}</span>
                      {doc.documentNumber && (
                        <>
                          <span>•</span>
                          <span className="font-mono text-[#008C52]">#{doc.documentNumber}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#006B40] border border-[#13A66A]/20">
                    Attached
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveDocument(doc.documentId)}
                    className="p-1.5 text-[#DC4C4C] hover:bg-red-50 rounded-lg transition"
                    title="Remove document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-2.5 rounded-xl bg-gray-50 border border-[#E1EAE5] flex items-start gap-2 text-[11px] text-[#718078]">
        <ShieldCheck className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Privacy Guarantee:</strong> Documents are stored strictly in private encrypted storage for identity verification and are NEVER visible to workers or search engines.
        </p>
      </div>
    </div>
  );
};
