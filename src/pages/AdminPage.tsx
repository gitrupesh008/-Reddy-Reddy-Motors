import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  LogOut,
  MessageCircle,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  DealershipSettings,
  EnquiryCategory,
  EnquiryRecord,
  EnquiryStatus,
  VehicleModel,
} from '../types';
import { ENQUIRY_CATEGORY_LABELS } from '../data/defaultData';
import { buildWhatsappUrl, formatEnquiryWhatsappMessage } from '../utils/links';
import { SeoHead } from '../components/SeoHead';

interface AdminPageProps {
  settings: DealershipSettings;
  vehicles: VehicleModel[];
  onDataUpdated: () => Promise<void>;
}

type AdminTab = 'enquiries' | 'vehicles' | 'settings';

export function AdminPage({ settings, vehicles, onDataUpdated }: AdminPageProps) {
  // Keep admin token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{
    claimed: boolean;
    needsFirstRunSetup: boolean;
  } | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | EnquiryCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [vehicleDrafts, setVehicleDrafts] = useState<Record<string, Partial<VehicleModel>>>({});
  const [settingsDraft, setSettingsDraft] = useState<DealershipSettings>(settings);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    const map: Record<string, Partial<VehicleModel>> = {};
    for (const v of vehicles) {
      map[v.slug] = {
        startingPriceDisplay: v.startingPriceDisplay,
        priceStatusNote: v.priceStatusNote,
        availabilityNote: v.availabilityNote,
        tagline: v.tagline,
        imageUrl: v.imageUrl,
        featured: v.featured,
      };
    }
    setVehicleDrafts(map);
  }, [vehicles]);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then(setAuthStatus)
      .catch(() =>
        setAuthStatus({ claimed: true, needsFirstRunSetup: false })
      );
  }, []);

  const loadEnquiries = useCallback(
    async (bearer: string) => {
      setLoadingEnquiries(true);
      try {
        const params = new URLSearchParams();
        if (categoryFilter !== 'all') params.set('category', categoryFilter);
        if (statusFilter !== 'all') params.set('status', statusFilter);
        if (searchQuery.trim()) params.set('q', searchQuery.trim());

        const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
          headers: { Authorization: `Bearer ${bearer}` },
        });
        if (res.status === 401) {
          setToken(null);
          return;
        }
        const data = await res.json();
        setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      } catch {
        setFeedback({ type: 'err', text: 'Failed to load enquiries.' });
      } finally {
        setLoadingEnquiries(false);
      }
    },
    [categoryFilter, statusFilter, searchQuery]
  );

  useEffect(() => {
    if (token) {
      void loadEnquiries(token);
    }
  }, [token, loadEnquiries]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const isClaim = authStatus?.needsFirstRunSetup;
    if (isClaim) {
      if (password.length < 8) {
        setAuthError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint = isClaim ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setPassword('');
      setConfirmPassword('');
      if (isClaim) {
        setAuthStatus({ claimed: true, needsFirstRunSetup: false });
      }
    } catch {
      setAuthError('Network error connecting to the server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setToken(null);
    setEnquiries([]);
  };

  const handleUpdateEnquiry = async (id: string, patch: { status?: EnquiryStatus; adminNotes?: string }) => {
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setFeedback({ type: 'err', text: d.error || 'Could not update enquiry.' });
        return;
      }
      setFeedback({ type: 'ok', text: 'Enquiry updated.' });
      await loadEnquiries(token);
    } catch {
      setFeedback({ type: 'err', text: 'Network error updating enquiry.' });
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setFeedback({ type: 'ok', text: 'Enquiry removed.' });
    } catch {
      setFeedback({ type: 'err', text: 'Network error removing enquiry.' });
    }
  };

  const handleExportCsv = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/admin/enquiries/export.csv', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setFeedback({ type: 'err', text: 'Could not export enquiries.' });
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'reddy-motors-enquiries.csv';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setFeedback({ type: 'err', text: 'Network error exporting CSV.' });
    }
  };

  const handleSaveVehicle = async (slug: string) => {
    if (!token) return;
    setFeedback(null);
    const draft = vehicleDrafts[slug];
    if (!draft) return;

    try {
      const res = await fetch(`/api/admin/vehicles/${slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(draft),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Could not update vehicle.' });
        return;
      }
      await onDataUpdated();
      setFeedback({ type: 'ok', text: `Saved updates for ${data.vehicle.name}.` });
    } catch {
      setFeedback({ type: 'err', text: 'Network error saving vehicle.' });
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settingsDraft),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Could not save settings.' });
        return;
      }
      await onDataUpdated();
      setFeedback({ type: 'ok', text: 'Dealership contact settings updated.' });
    } catch {
      setFeedback({ type: 'err', text: 'Network error saving settings.' });
    }
  };

  if (!token) {
    return (
      <>
        <SeoHead
          title="Dealer Admin | Reddy & Reddy Motors"
          description="Internal dealership management console for Reddy & Reddy Motors."
          path="/admin"
        />
        <section className="min-h-[70vh] bg-[#F4F6F9] flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-lg p-8 shadow-sm space-y-5">
            <div>
              <p className="text-[12px] font-semibold text-[#1B3B96]">Internal Access</p>
              <h1 className="font-display text-[24px] font-bold text-[#0D1B3E] mt-1">
                {authStatus?.needsFirstRunSetup
                  ? 'Set Up Dealer Admin Password'
                  : 'Dealer Admin Sign In'}
              </h1>
              <p className="text-[14px] text-[#475569] mt-2 leading-relaxed">
                {authStatus?.needsFirstRunSetup
                  ? 'No admin password is configured yet. Create a password (minimum 8 characters) to secure customer enquiries and vehicle management.'
                  : 'Enter your dealership admin password to manage customer enquiries, vehicle prices, photos, and contact settings.'}
              </p>
            </div>

            {authError && (
              <div className="flex items-start gap-2 p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-[13px]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-password" className="block text-[13px] font-medium text-[#1E293B] mb-1.5">
                  {authStatus?.needsFirstRunSetup ? 'Create Admin Password' : 'Admin Password'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#CBD5E1] rounded-md focus:border-[#1B3B96] focus:outline-none"
                  placeholder="Enter password"
                />
              </div>

              {authStatus?.needsFirstRunSetup && (
                <div>
                  <label htmlFor="admin-confirm" className="block text-[13px] font-medium text-[#1E293B] mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    id="admin-confirm"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] border border-[#CBD5E1] rounded-md focus:border-[#1B3B96] focus:outline-none"
                    placeholder="Confirm password"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy || !authStatus}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md disabled:opacity-70"
              >
                {authBusy && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {authStatus?.needsFirstRunSetup ? 'Save Password & Sign In' : 'Sign In'}
                </span>
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Dealer Admin | Reddy & Reddy Motors"
        description="Manage enquiries, vehicle prices, photos, and dealership contact settings."
        path="/admin"
      />

      <section className="bg-[#0D1B3E] text-white py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold text-[#93C5FD]">Reddy &amp; Reddy Motors</p>
            <h1 className="font-display text-[28px] font-bold">Dealer Management Console</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold border border-white/30 rounded-md hover:bg-white/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <section className="bg-[#F4F6F9] min-h-[70vh] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg">
              {(
                [
                  ['enquiries', 'Customer Enquiries'],
                  ['vehicles', 'Vehicles & Pricing'],
                  ['settings', 'Contact Settings'],
                ] as [AdminTab, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTab(key);
                    setFeedback(null);
                  }}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                    tab === key ? 'bg-[#1B3B96] text-white' : 'text-[#334155] hover:bg-[#F4F6F9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {feedback && (
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-[13px] font-medium border ${
                  feedback.type === 'ok'
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {feedback.type === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {/* Enquiries Tab */}
          {tab === 'enquiries' && (
            <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
              <div className="p-5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="search"
                    placeholder="Search name, phone, model..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="px-3.5 py-2 text-[13px] border border-[#CBD5E1] rounded-md w-60"
                  />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as 'all' | EnquiryCategory)}
                    className="px-3 py-2 text-[13px] border border-[#CBD5E1] rounded-md bg-white"
                  >
                    <option value="all">All Categories</option>
                    {Object.entries(ENQUIRY_CATEGORY_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'all' | EnquiryStatus)}
                    className="px-3 py-2 text-[13px] border border-[#CBD5E1] rounded-md bg-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadEnquiries(token)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium border border-[#CBD5E1] rounded-md hover:bg-[#F4F6F9]"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold bg-[#0D1B3E] text-white rounded-md hover:bg-[#1B3B96]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {loadingEnquiries ? (
                <div className="p-12 text-center text-[#64748B] text-[14px]">
                  Loading enquiries...
                </div>
              ) : enquiries.length === 0 ? (
                <div className="p-12 text-center space-y-2">
                  <p className="font-display text-[18px] font-semibold text-[#0D1B3E]">
                    No enquiries found
                  </p>
                  <p className="text-[14px] text-[#64748B]">
                    Customer submissions from Test Drive, On-Road Price, Finance, Service, Exchange, and Contact forms will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px] border-collapse">
                    <thead className="bg-[#F4F6F9] text-[#475569] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Ref / Date</th>
                        <th className="py-3 px-4 font-semibold">Category</th>
                        <th className="py-3 px-4 font-semibold">Customer</th>
                        <th className="py-3 px-4 font-semibold">Details</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                        <th className="py-3 px-4 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {enquiries.map((eq) => (
                        <tr key={eq.id} className="align-top">
                          <td className="py-3.5 px-4 tabular-nums whitespace-nowrap">
                            <p className="font-semibold text-[#0D1B3E]">{eq.referenceCode}</p>
                            <p className="text-[12px] text-[#64748B]">
                              {new Date(eq.createdAt).toLocaleDateString('en-IN')}
                            </p>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap text-[#334155]">
                            {ENQUIRY_CATEGORY_LABELS[eq.category] || eq.category}
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-[#0D1B3E]">{eq.fullName}</p>
                            <p className="tabular-nums text-[#334155]">{eq.mobile}</p>
                            {eq.email && <p className="text-[12px] text-[#64748B]">{eq.email}</p>}
                          </td>
                          <td className="py-3.5 px-4 max-w-xs space-y-1 text-[#334155]">
                            {eq.vehicleModel && <p><strong>Model:</strong> {eq.vehicleModel}</p>}
                            {(eq.fuelType || eq.transmission) && (
                              <p className="text-[12px] text-[#475569]">
                                {[eq.fuelType, eq.transmission].filter(Boolean).join(' · ')}
                              </p>
                            )}
                            {eq.preferredDate && (
                              <p className="text-[12px] text-[#475569]">
                                Date: {eq.preferredDate} {eq.preferredTime}
                              </p>
                            )}
                            {eq.serviceType && <p className="text-[12px]">Service: {eq.serviceType}</p>}
                            {eq.existingVehicle && <p className="text-[12px]">Exchange: {eq.existingVehicle}</p>}
                            {eq.message && <p className="text-[12px] text-[#64748B]">{eq.message}</p>}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={eq.status}
                              onChange={(e) =>
                                void handleUpdateEnquiry(eq.id, {
                                  status: e.target.value as EnquiryStatus,
                                })
                              }
                              className="px-2.5 py-1.5 text-[12px] font-medium border border-[#CBD5E1] rounded bg-white"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="scheduled">Scheduled</option>
                              <option value="closed">Closed</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1">
                              <a
                                href={buildWhatsappUrl(
                                  eq.mobile,
                                  `Hello ${eq.fullName}, thank you for contacting Reddy & Reddy Motors (Ref: ${eq.referenceCode}) regarding your ${ENQUIRY_CATEGORY_LABELS[eq.category] || 'enquiry'}${eq.vehicleModel ? ` for ${eq.vehicleModel}` : ''}. How can we assist you today?`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-[#15803D] hover:bg-[#F0FDF4] rounded"
                                aria-label={`Message ${eq.fullName} on WhatsApp`}
                                title="Message customer on WhatsApp"
                              >
                                <MessageCircle className="w-4 h-4" />
                              </a>
                              <a
                                href={buildWhatsappUrl(
                                  settings.whatsappNumber,
                                  formatEnquiryWhatsappMessage(eq)
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-1 text-[11px] font-medium text-[#1B3B96] hover:bg-[#EEF2FF] rounded whitespace-nowrap"
                                title="Forward enquiry details to showroom WhatsApp"
                              >
                                Forward
                              </a>
                              <button
                                type="button"
                                onClick={() => void handleDeleteEnquiry(eq.id)}
                                className="p-2 text-[#64748B] hover:text-red-700 rounded hover:bg-red-50"
                                aria-label={`Delete enquiry ${eq.referenceCode}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Vehicles & Pricing Tab */}
          {tab === 'vehicles' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {vehicles.map((v) => {
                const draft = vehicleDrafts[v.slug] || {};
                return (
                  <div key={v.slug} className="bg-white border border-[#E2E8F0] rounded-lg p-5 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[18px] font-semibold text-[#0D1B3E]">
                          {v.name}
                        </h3>
                        <p className="text-[12px] text-[#64748B]">
                          {v.bodyStyle} · Updated {v.updatedAt}
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334155]">
                        <input
                          type="checkbox"
                          checked={Boolean(draft.featured)}
                          onChange={(e) =>
                            setVehicleDrafts((prev) => ({
                              ...prev,
                              [v.slug]: { ...prev[v.slug], featured: e.target.checked },
                            }))
                          }
                          className="accent-[#1B3B96]"
                        />
                        <span>Featured</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                      <div>
                        <label className="block text-[#475569] mb-1">Starting Price Label</label>
                        <input
                          type="text"
                          value={draft.startingPriceDisplay ?? ''}
                          onChange={(e) =>
                            setVehicleDrafts((prev) => ({
                              ...prev,
                              [v.slug]: { ...prev[v.slug], startingPriceDisplay: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[#475569] mb-1">Verified Photo URL</label>
                        <input
                          type="text"
                          placeholder="Leave blank for studio profile"
                          value={draft.imageUrl ?? ''}
                          onChange={(e) =>
                            setVehicleDrafts((prev) => ({
                              ...prev,
                              [v.slug]: { ...prev[v.slug], imageUrl: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                        />
                      </div>
                    </div>

                    <div className="text-[13px]">
                      <label className="block text-[#475569] mb-1">Price Disclaimer / Note</label>
                      <input
                        type="text"
                        value={draft.priceStatusNote ?? ''}
                        onChange={(e) =>
                          setVehicleDrafts((prev) => ({
                            ...prev,
                            [v.slug]: { ...prev[v.slug], priceStatusNote: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                      />
                    </div>

                    <div className="text-[13px]">
                      <label className="block text-[#475569] mb-1">Availability Note</label>
                      <input
                        type="text"
                        value={draft.availabilityNote ?? ''}
                        onChange={(e) =>
                          setVehicleDrafts((prev) => ({
                            ...prev,
                            [v.slug]: { ...prev[v.slug], availabilityNote: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => void handleSaveVehicle(v.slug)}
                        className="px-4 py-2 text-[13px] font-semibold bg-[#1B3B96] text-white rounded-md hover:bg-[#142D73]"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Dealership Settings Tab */}
          {tab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="max-w-3xl bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5"
            >
              <div>
                <h2 className="font-display text-[20px] font-bold text-[#0D1B3E]">
                  Central Contact &amp; WhatsApp Configuration
                </h2>
                <p className="text-[13px] text-[#64748B] mt-1">
                  Updates apply immediately across the header, footer, floating WhatsApp button, and contact page.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Sales Phone Number
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.salesPhone}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, salesPhone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Service Phone Number
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.servicePhone}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, servicePhone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.whatsappNumber}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Dealership Email Address
                  </label>
                  <input
                    type="email"
                    value={settingsDraft.email}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Google Maps URL
                  </label>
                  <input
                    type="url"
                    value={settingsDraft.googleMapsUrl}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, googleMapsUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Showroom Hours
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.showroomHours}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, showroomHours: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Service Workshop Hours
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.serviceHours}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, serviceHours: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#1E293B] mb-1">
                    Default Pre-filled WhatsApp Message
                  </label>
                  <textarea
                    rows={3}
                    value={settingsDraft.defaultWhatsappMessage}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        defaultWhatsappMessage: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-[#CBD5E1] rounded-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 text-[14px] font-semibold bg-[#1B3B96] text-white rounded-md hover:bg-[#142D73]"
              >
                Save Contact Settings
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
