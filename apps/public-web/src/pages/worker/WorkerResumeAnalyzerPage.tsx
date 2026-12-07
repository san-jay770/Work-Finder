import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Trash2,
  RefreshCw,
  Eye,
  CheckSquare,
  Square,
  Edit2,
  X,
  ChevronRight,
  HelpCircle,
  Briefcase,
  GraduationCap,
  Award,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useAI } from '../../context/AIContext';
import { useRegistration } from '../../context/RegistrationContext';
import { ResumeAnalysis } from '../../types/ai';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

export const WorkerResumeAnalyzerPage: React.FC = () => {
  const navigate = useNavigate();
  const { analyzeResume, isAnalyzingResume, resumeAnalysis, clearResumeAnalysis } = useAI();
  const { savedProfile, updateFullTimeProfessionalDetails, updateEducation } = useRegistration();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(resumeAnalysis ? 3 : 1);
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: string;
    type: string;
  } | null>(null);

  const [consentGiven, setConsentGiven] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [activeAnalysisStage, setActiveAnalysisStage] = useState<string>('Reading resume');

  // Confirmation state for Step 4
  const [acceptedSkills, setAcceptedSkills] = useState<{ [skill: string]: boolean }>({});
  const [editedDegree, setEditedDegree] = useState<string>('');
  const [editedInstitution, setEditedInstitution] = useState<string>('');
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  // File upload handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit: 10MB
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File exceeds 10MB limit. Please upload a smaller PDF or DOCX file.');
      return;
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!['pdf', 'doc', 'docx'].includes(ext || '')) {
      setUploadError('Unsupported file type. Please upload a .pdf, .doc, or .docx document.');
      return;
    }

    const sizeInKb = (file.size / 1024).toFixed(1);
    setSelectedFile({
      name: file.name,
      size: `${sizeInKb} KB`,
      type: file.type || 'application/pdf',
    });
  };

  const handleStartAnalysis = async () => {
    if (!selectedFile) {
      setUploadError('Please select a resume file first.');
      return;
    }
    if (!consentGiven) {
      setUploadError('Please accept the privacy consent before analyzing your resume.');
      return;
    }

    setCurrentStep(2);
    setAnalysisProgress(15);
    setActiveAnalysisStage('Reading resume content...');

    setTimeout(() => {
      setAnalysisProgress(40);
      setActiveAnalysisStage('Identifying degree & education details...');
    }, 250);

    setTimeout(() => {
      setAnalysisProgress(70);
      setActiveAnalysisStage('Extracting technical & functional skills...');
    }, 500);

    setTimeout(() => {
      setAnalysisProgress(90);
      setActiveAnalysisStage('Preparing resume quality suggestions...');
    }, 750);

    try {
      const result = await analyzeResume(selectedFile, consentGiven);
      // Initialize accepted skills
      const initialSkills: { [skill: string]: boolean } = {};
      result.extractedSkills.forEach((s) => {
        initialSkills[s] = true;
      });
      setAcceptedSkills(initialSkills);
      setEditedDegree(result.extractedEducation.degree || '');
      setEditedInstitution(result.extractedEducation.institution || '');
      setAnalysisProgress(100);
      setCurrentStep(3);
    } catch (err: any) {
      setUploadError(err.message || 'Analysis failed. Please try again.');
      setCurrentStep(1);
    }
  };

  const toggleSkillSelection = (skill: string) => {
    setAcceptedSkills((prev) => ({
      ...prev,
      [skill]: !prev[skill],
    }));
  };

  const handleSaveConfirmedToProfile = () => {
    const selectedSkills = Object.keys(acceptedSkills).filter((k) => acceptedSkills[k]);

    // Update skills in full-time professional details
    const existingSkills = savedProfile?.fullTimeProfessionalDetails?.skills || [];
    const mergedSkills = Array.from(new Set([...existingSkills, ...selectedSkills]));

    updateFullTimeProfessionalDetails({
      skills: mergedSkills,
    });

    setSaveSuccessMessage(
      `Successfully synced ${selectedSkills.length} verified skill(s) into your JobNest worker profile!`
    );

    setTimeout(() => {
      setSaveSuccessMessage(null);
      navigate('/home/worker/full-time');
    }, 2500);
  };

  return (
    <ResponsiveContainer>
      <TopHeader showLocation showRoleBadge />

      <div className="flex-1 overflow-y-auto pb-6">
        <div className="p-4 sm:p-5 space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#008C52] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#008C52]" />
                Worker AI Intelligence
              </span>
              <AIDemoBadge />
            </div>
            <h1 className="text-xl font-bold text-[#17231D] tracking-tight">AI Resume Analyzer</h1>
            <p className="text-xs text-[#718078] leading-relaxed">
              Upload your resume to extract skills, review format clarity, and update your profile with zero manual typing.
            </p>
          </div>

          {/* Toast Notification */}
          {saveSuccessMessage && (
            <div className="p-4 rounded-2xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{saveSuccessMessage}</span>
            </div>
          )}

          {/* STEP 1: Upload & Consent */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in">
              <div className="p-6 rounded-3xl bg-white border-2 border-dashed border-[#E1EAE5] hover:border-[#008C52] transition-colors flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center shadow-xs">
                  <Upload className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#17231D]">Select Your Resume File</h3>
                  <p className="text-xs text-[#718078] mt-0.5">Supports PDF, DOC, or DOCX up to 10MB</p>
                </div>

                <label className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs transition">
                  <span>Browse Device</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Selected File Card */}
              {selectedFile && (
                <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#008C52] border border-[#E1EAE5] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-[#17231D] line-clamp-1">{selectedFile.name}</h4>
                      <p className="text-[11px] text-[#718078]">{selectedFile.size} • Ready for analysis</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-white transition"
                    title="Remove File"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Privacy Consent Box */}
              <div className="p-4 rounded-2xl bg-[#F1FAF5] border border-[#008C52]/20 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 rounded text-[#008C52] focus:ring-[#008C52]"
                  />
                  <div className="text-xs text-[#17231D]">
                    <span className="font-bold">Explicit AI Processing Consent:</span>
                    <p className="text-[#718078] text-[11px] mt-0.5 leading-relaxed">
                      I consent to processing my resume content for profile extraction and skill matching. JobNest will
                      never share your raw resume with external advertisers or unverified parties.
                    </p>
                  </div>
                </label>
              </div>

              {uploadError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}

              <button
                onClick={handleStartAnalysis}
                disabled={!selectedFile || !consentGiven || isAnalyzingResume}
                className={`w-full py-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs ${
                  selectedFile && consentGiven && !isAnalyzingResume
                    ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Start AI Resume Analysis</span>
              </button>
            </div>
          )}

          {/* STEP 2: Realistic Progress View */}
          {currentStep === 2 && (
            <div className="p-8 rounded-3xl bg-white border border-[#E1EAE5] text-center space-y-6 shadow-xs animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto shadow-inner">
                <RefreshCw className="w-8 h-8 animate-spin" />
              </div>

              <div>
                <h3 className="font-bold text-base text-[#17231D]">Analyzing Your Resume</h3>
                <p className="text-xs text-[#718078] mt-1">{activeAnalysisStage}</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#F7FAF8] rounded-full h-2.5 overflow-hidden border border-[#E1EAE5]">
                <div
                  className="bg-[#008C52] h-full rounded-full transition-all duration-300"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>

              {/* Checklist stages */}
              <div className="text-left space-y-2 text-xs text-[#718078] pt-2 max-w-xs mx-auto">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                  <span>Reading document content</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 ${analysisProgress >= 40 ? 'text-[#008C52]' : 'text-gray-300'}`}
                  />
                  <span>Extracting degree and college</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 ${analysisProgress >= 70 ? 'text-[#008C52]' : 'text-gray-300'}`}
                  />
                  <span>Parsing technical and core skills</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 ${analysisProgress >= 90 ? 'text-[#008C52]' : 'text-gray-300'}`}
                  />
                  <span>Synthesizing profile recommendations</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 & 4: Analysis Results & Review Before Profile Overwrite */}
          {currentStep === 3 && resumeAnalysis && (
            <div className="space-y-6 animate-in fade-in">
              {/* Quality Review Header Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#008C52] to-[#13A66A] text-white flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E7F6EE]">
                    Heuristic Resume Quality
                  </span>
                  <div className="text-3xl font-extrabold mt-0.5">
                    {resumeAnalysis.qualityReview.heuristicScore} <span className="text-xs font-medium">/ 100</span>
                  </div>
                  <p className="text-xs text-[#E7F6EE] mt-1">
                    Advisory index based on completeness, formatting, and role relevance.
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/20 shrink-0">
                  <FileText className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
              </div>

              {/* Advisory Feedback */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-3">
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider">
                  Formatting & Structure Feedback
                </h3>
                <div className="space-y-2 text-xs">
                  {resumeAnalysis.qualityReview.strengths.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#008C52]">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                  {resumeAnalysis.qualityReview.missingSections.map((m, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-amber-800 bg-amber-50 p-2 rounded-lg">
                      <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* STEP 4: Review Extracted Information */}
              <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] space-y-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#17231D]">Review Extracted Information</h3>
                    <p className="text-[11px] text-[#718078]">
                      Verify items below before they are added to your profile. You control all changes.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#E7F6EE] text-[#008C52]">
                    Requires Your Approval
                  </span>
                </div>

                {/* Extracted Skills with Checkboxes */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#17231D]">
                      Extracted Skills ({resumeAnalysis.extractedSkills.length})
                    </span>
                    <button
                      onClick={() => {
                        const allSelected: { [k: string]: boolean } = {};
                        resumeAnalysis.extractedSkills.forEach((s) => (allSelected[s] = true));
                        setAcceptedSkills(allSelected);
                      }}
                      className="text-[11px] font-semibold text-[#008C52] hover:underline"
                    >
                      Select All
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {resumeAnalysis.extractedSkills.map((sk) => {
                      const isChecked = acceptedSkills[sk] !== false;
                      return (
                        <button
                          key={sk}
                          onClick={() => toggleSkillSelection(sk)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                            isChecked
                              ? 'bg-[#E7F6EE] text-[#008C52] border border-[#008C52]'
                              : 'bg-gray-100 text-gray-400 border border-gray-200 line-through'
                          }`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-3.5 h-3.5" />
                          ) : (
                            <Square className="w-3.5 h-3.5" />
                          )}
                          <span>{sk}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Extracted Education Preview */}
                <div className="pt-2 border-t border-[#E1EAE5] space-y-2">
                  <span className="text-xs font-bold text-[#17231D]">Detected Education</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                      <span className="text-[10px] text-[#718078] block">Degree</span>
                      <span className="font-bold text-[#17231D]">
                        {resumeAnalysis.extractedEducation.degree}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                      <span className="text-[10px] text-[#718078] block">College / University</span>
                      <span className="font-bold text-[#17231D]">
                        {resumeAnalysis.extractedEducation.institution}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profile Improvement Suggestions */}
                <div className="pt-2 border-t border-[#E1EAE5] space-y-2">
                  <span className="text-xs font-bold text-[#718078] uppercase tracking-wider block">
                    Suggested Profile Additions
                  </span>
                  <div className="space-y-1.5 text-xs text-[#17231D]">
                    {resumeAnalysis.qualityReview.profileSuggestions.map((sug, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
                        <span>{sug}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={handleSaveConfirmedToProfile}
                    className="flex-1 py-3 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm & Sync to My JobNest Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      clearResumeAnalysis();
                      setCurrentStep(1);
                    }}
                    className="px-4 py-3 bg-white border border-[#E1EAE5] hover:bg-gray-50 text-xs font-bold text-[#17231D] rounded-xl transition"
                  >
                    Analyze Another Resume
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <BottomNavigation role="worker" />
    </ResponsiveContainer>
  );
};
