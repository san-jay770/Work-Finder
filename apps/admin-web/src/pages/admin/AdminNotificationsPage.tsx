import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Send,
  Calendar,
  Users,
  MapPin,
  CheckCircle2,
  Clock,
  X,
  AlertTriangle,
  Radio,
  FileText,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import {
  AdminBroadcastNotification,
  BroadcastAudience,
  BroadcastType,
} from '../../types/admin';

export const AdminNotificationsPage: React.FC = () => {
  const { broadcasts, createBroadcast, publishBroadcast } = useAdmin();

  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<BroadcastType>('PLATFORM_ANNOUNCEMENT');
  const [targetAudience, setTargetAudience] = useState<BroadcastAudience>('ALL_USERS');
  const [targetLocation, setTargetLocation] = useState('All Regions');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCreateAndPublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    createBroadcast({
      title: title.trim(),
      description: description.trim(),
      type,
      targetAudience,
      targetLocation,
      status: 'PUBLISHED',
      publishedAt: 'Just now',
    });

    setToastMessage(`Broadcast "${title}" published across the platform.`);
    setTitle('');
    setDescription('');
    setIsComposerOpen(false);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handlePublishExisting = (id: string, bTitle: string) => {
    publishBroadcast(id);
    setToastMessage(`Broadcast "${bTitle}" is now live.`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Broadcast Center">
      <div className="space-y-6">
        {/* Toast */}
        {toastMessage && (
          <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-sm font-semibold flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#008C52]" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-[#008C52]">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Platform Broadcast Center</h1>
            <p className="text-sm text-[#718078] mt-1">
              Dispatch system alerts, fraud warnings, scheduled maintenance, and promotional updates
            </p>
          </div>
          <button
            onClick={() => setIsComposerOpen(true)}
            className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Compose Broadcast</span>
          </button>
        </div>

        {/* Broadcasts List */}
        <div className="space-y-4">
          {broadcasts.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 hover:border-[#008C52]/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      b.type === 'SAFETY_ALERT'
                        ? 'bg-red-100 text-red-800'
                        : b.type === 'MAINTENANCE_NOTICE'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-[#E7F6EE] text-[#008C52]'
                    }`}
                  >
                    {b.type.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-[#718078]">•</span>
                  <span className="text-xs text-[#718078] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    Target: {b.targetAudience.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-[#718078] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {b.targetLocation}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#17231D]">{b.title}</h3>
                <p className="text-xs text-[#718078] leading-relaxed max-w-2xl">{b.description}</p>

                <div className="text-[11px] text-[#718078] pt-1">
                  Created {b.createdAt} {b.publishedAt ? `• Published: ${b.publishedAt}` : ''}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {b.status === 'PUBLISHED' ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#E7F6EE] text-[#008C52]">
                    <CheckCircle2 className="w-4 h-4" />
                    Live Broadcast
                  </span>
                ) : (
                  <button
                    onClick={() => handlePublishExisting(b.id, b.title)}
                    className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Publish Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Broadcast Composer Modal */}
      {isComposerOpen && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#17231D]">Compose System Broadcast</h3>
              <button
                onClick={() => setIsComposerOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAndPublish} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Headline Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fraud Warning: Zero Fee Guarantee"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Broadcast Content</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Type the message that will be broadcasted to user dashboards..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Category Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as BroadcastType)}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  >
                    <option value="PLATFORM_ANNOUNCEMENT">Platform Announcement</option>
                    <option value="SAFETY_ALERT">Safety / Scam Alert</option>
                    <option value="MAINTENANCE_NOTICE">Scheduled Maintenance</option>
                    <option value="ACCOUNT_UPDATE">Policy / Account Update</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Target Audience</label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as BroadcastAudience)}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  >
                    <option value="ALL_USERS">All Users (Workers & Owners)</option>
                    <option value="ALL_WORKERS">All Workers</option>
                    <option value="PART_TIME_WORKERS">Part-Time Workers Only</option>
                    <option value="FULL_TIME_WORKERS">Full-Time Workers Only</option>
                    <option value="ALL_OWNERS">All Business Owners</option>
                    <option value="VERIFIED_OWNERS">Verified Owners Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Geographic Filter</label>
                <input
                  type="text"
                  value={targetLocation}
                  onChange={(e) => setTargetLocation(e.target.value)}
                  placeholder="e.g. All Regions or Chennai, Coimbatore"
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Broadcast Live Immediately
                </button>
                <button
                  type="button"
                  onClick={() => setIsComposerOpen(false)}
                  className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold rounded-xl text-[#17231D]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
