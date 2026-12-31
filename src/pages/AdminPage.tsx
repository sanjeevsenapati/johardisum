import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  Download,
  Check,
  X,
  Trash2,
  RotateCcw,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useStore } from '../context/StoreContext';
import { ActivityCategory, Designation, EventStatus, GalleryCategory } from '../types';

const DESIGNATIONS: Designation[] = [
  'President',
  'Vice-President',
  'Secretary',
  'Assistant Secretary',
  'Treasurer',
  'Assistant Treasurer',
  'Co-ordinator',
  'Joint Co-ordinator',
  'Advisor',
  'Member',
];

export function AdminPage() {
  const {
    settings,
    members,
    activities,
    events,
    gallery,
    applications,
    enquiries,
    updateSettings,
    addMember,
    updateMember,
    deleteMember,
    reviewApplication,
    markEnquiryReviewed,
    addEvent,
    deleteEvent,
    addActivity,
    deleteActivity,
    addGalleryItem,
    deleteGalleryItem,
    resetDemoData,
  } = useStore();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'dashboard' | 'members' | 'content' | 'settings'>('dashboard');

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberDesignation, setNewMemberDesignation] = useState<Designation>('Member');

  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('Gobarghati, Jajpur');
  const [newEventStatus, setNewEventStatus] = useState<EventStatus>('Upcoming');
  const [newEventDesc, setNewEventDesc] = useState('');

  const [newActTitle, setNewActTitle] = useState('');
  const [newActCat, setNewActCat] = useState<ActivityCategory>('Community Development');
  const [newActSummary, setNewActSummary] = useState('');

  const [newGalTitle, setNewGalTitle] = useState('');
  const [newGalCat, setNewGalCat] = useState<GalleryCategory>('Community Development');
  const [newGalCaption, setNewGalCaption] = useState('');
  const [newGalUrl, setNewGalUrl] = useState('');

  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'johardisum-demo') {
      setIsAuthenticated(true);
      setAuthError('');
      setSettingsDraft(settings);
    } else {
      setAuthError('Invalid demo credentials. Use admin / johardisum-demo for local testing.');
    }
  };

  const handleExportMembersCsv = () => {
    const header = ['Order', 'Name', 'Designation', 'Membership ID'];
    const rows = members.map((m) => [
      String(m.order),
      `"${m.name.replace(/"/g, '""')}"`,
      `"${m.designation}"`,
      `"${m.membershipId ?? ''}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'johardisum-members.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePhotoUpload = (memberId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMember(memberId, { photoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  if (!isAuthenticated) {
    return (
      <div>
        <PageHeader
          eyebrow="Administration"
          title="Admin Dashboard & CMS"
          description="Manage members, applications, events, gallery media, and website settings."
          breadcrumb="Admin CMS"
        />
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-md px-4">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-900">
                <ShieldCheck className="h-6 w-6" />
                <h2 className="font-display text-2xl font-bold">Admin Sign In</h2>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 space-y-1">
                <p className="font-semibold">Static GitHub Pages Demo Mode</p>
                <p>
                  Because GitHub Pages hosts static files, changes are saved in your browser&apos;s{' '}
                  <code>localStorage</code>. Local demo credentials: <code>admin</code> /{' '}
                  <code>johardisum-demo</code>.
                </p>
              </div>
              {authError && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  {authError}
                </div>
              )}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-900 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                >
                  Sign In to Dashboard
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const pendingApps = applications.filter((a) => a.status === 'Pending');

  return (
    <div>
      <PageHeader
        eyebrow="Admin Panel"
        title="JOHARDISUM CMS Dashboard"
        description="Browser-local content management for GitHub Pages preview & administration."
        breadcrumb="Admin CMS"
      />

      <section className="py-10 bg-stone-50 min-h-[70vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'members', label: 'Members & Applications', icon: Users },
                { id: 'content', label: 'Content & Gallery', icon: FileText },
                { id: 'settings', label: 'Website Settings', icon: SettingsIcon },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as typeof tab)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      tab === t.id
                        ? 'bg-emerald-900 text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo Data</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAuthenticated(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-800 px-3 py-2 text-xs font-medium text-white hover:bg-stone-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* TAB 1: DASHBOARD */}
          {tab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-2xl bg-white border border-stone-200 p-5">
                  <div className="text-xs font-semibold uppercase text-stone-500">
                    Registered Members
                  </div>
                  <div className="mt-2 font-display text-3xl font-bold text-emerald-950">
                    {members.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-5">
                  <div className="text-xs font-semibold uppercase text-stone-500">
                    Pending Applications
                  </div>
                  <div className="mt-2 font-display text-3xl font-bold text-orange-600">
                    {pendingApps.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-5">
                  <div className="text-xs font-semibold uppercase text-stone-500">
                    Published Events
                  </div>
                  <div className="mt-2 font-display text-3xl font-bold text-emerald-950">
                    {events.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200 p-5">
                  <div className="text-xs font-semibold uppercase text-stone-500">
                    Gallery Uploads
                  </div>
                  <div className="mt-2 font-display text-3xl font-bold text-emerald-950">
                    {gallery.length}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-stone-200 p-6">
                <h3 className="font-display text-xl font-bold text-stone-900 mb-4">
                  Recent Enquiries ({enquiries.length})
                </h3>
                {enquiries.length === 0 ? (
                  <p className="text-sm text-stone-500">No contact enquiries submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-xl border border-stone-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-stone-900">
                              {enq.fullName}
                            </span>
                            <span className="text-xs text-stone-500">({enq.email})</span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                                enq.status === 'New'
                                  ? 'bg-orange-100 text-orange-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {enq.status}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-stone-700">{enq.subject}</p>
                          <p className="text-xs text-stone-600">{enq.message}</p>
                        </div>
                        {enq.status === 'New' && (
                          <button
                            type="button"
                            onClick={() => markEnquiryReviewed(enq.id)}
                            className="rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 shrink-0"
                          >
                            Mark Reviewed
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERS & APPLICATIONS */}
          {tab === 'members' && (
            <div className="space-y-8">
              {/* Applications Review */}
              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-stone-900">
                  Membership Applications ({applications.length})
                </h3>
                {applications.length === 0 ? (
                  <p className="text-sm text-stone-500">
                    No applications submitted yet. Test via the Join Our Community page.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="rounded-xl border border-stone-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-stone-900">{app.fullName}</span>
                            <span className="font-mono text-xs text-stone-500">{app.id}</span>
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                app.status === 'Approved'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : app.status === 'Rejected'
                                  ? 'bg-red-100 text-red-900'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {app.status}
                            </span>
                            {app.assignedMemberId && (
                              <span className="text-xs font-semibold text-emerald-800">
                                ID: {app.assignedMemberId}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-600">
                            {app.village}, {app.district} • {app.mobile} • Interests:{' '}
                            {app.interests.join(', ')}
                          </p>
                        </div>

                        {app.status === 'Pending' && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => reviewApplication(app.id, 'Approved')}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Approve</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => reviewApplication(app.id, 'Rejected')}
                              className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>Reject</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Member + Export */}
              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    Member Directory ({members.length})
                  </h3>
                  <button
                    type="button"
                    onClick={handleExportMembersCsv}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export Members CSV</span>
                  </button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newMemberName.trim()) return;
                    addMember({
                      name: newMemberName.trim(),
                      designation: newMemberDesignation,
                      isVerifiedExecutive: false,
                    });
                    setNewMemberName('');
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    placeholder="New member full name..."
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    className="flex-1 rounded-lg border border-stone-300 px-3.5 py-2 text-sm"
                  />
                  <select
                    value={newMemberDesignation}
                    onChange={(e) => setNewMemberDesignation(e.target.value as Designation)}
                    className="rounded-lg border border-stone-300 px-3.5 py-2 text-sm"
                  >
                    {DESIGNATIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Member</span>
                  </button>
                </form>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-stone-200 text-xs uppercase text-stone-500">
                        <th className="py-2.5 pr-4">#</th>
                        <th className="py-2.5 pr-4">Name</th>
                        <th className="py-2.5 pr-4">Designation</th>
                        <th className="py-2.5 pr-4">Photo</th>
                        <th className="py-2.5">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {members.map((m) => (
                        <tr key={m.id}>
                          <td className="py-2.5 pr-4 text-stone-500">{m.order}</td>
                          <td className="py-2.5 pr-4 font-semibold text-stone-900">{m.name}</td>
                          <td className="py-2.5 pr-4">
                            <select
                              value={m.designation}
                              onChange={(e) =>
                                updateMember(m.id, { designation: e.target.value as Designation })
                              }
                              className="rounded border border-stone-300 px-2 py-1 text-xs"
                            >
                              {DESIGNATIONS.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 pr-4">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handlePhotoUpload(m.id, file);
                              }}
                              className="text-xs text-stone-600 file:mr-2 file:rounded file:border-0 file:bg-stone-100 file:px-2 file:py-1 file:text-xs"
                            />
                          </td>
                          <td className="py-2.5">
                            <button
                              type="button"
                              onClick={() => deleteMember(m.id)}
                              className="text-red-600 hover:text-red-800 p-1"
                              title="Remove member"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CONTENT & GALLERY */}
          {tab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Manage Events */}
              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-stone-900">
                  Manage News &amp; Events
                </h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newEventTitle.trim()) return;
                    addEvent({
                      title: newEventTitle,
                      date: newEventDate || 'Date to be announced',
                      location: newEventLocation,
                      status: newEventStatus,
                      category: 'Community Programme',
                      description: newEventDesc,
                      isDemoContent: false,
                    });
                    setNewEventTitle('');
                    setNewEventDate('');
                    setNewEventDesc('');
                  }}
                  className="space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Event title *"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Date (e.g. 15 Aug 2026)"
                      value={newEventDate}
                      onChange={(e) => setNewEventDate(e.target.value)}
                      className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <select
                      value={newEventStatus}
                      onChange={(e) => setNewEventStatus(e.target.value as EventStatus)}
                      className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Announcement">Announcement</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Location"
                    value={newEventLocation}
                    onChange={(e) => setNewEventLocation(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Event description *"
                    value={newEventDesc}
                    onChange={(e) => setNewEventDesc(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Publish Event
                  </button>
                </form>

                <div className="space-y-2 pt-3 border-t border-stone-100">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between rounded-lg bg-stone-50 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-stone-900">{ev.title}</p>
                        <p className="text-stone-500">
                          {ev.status} • {ev.date}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteEvent(ev.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manage Activities & Gallery */}
              <div className="space-y-8">
                <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    Manage Activities
                  </h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newActTitle.trim()) return;
                      addActivity({
                        title: newActTitle,
                        category: newActCat,
                        summary: newActSummary,
                        dateLabel: new Date().toLocaleDateString(),
                        location: 'Gobarghati, Jajpur',
                        isDemoContent: false,
                      });
                      setNewActTitle('');
                      setNewActSummary('');
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Activity title *"
                      value={newActTitle}
                      onChange={(e) => setNewActTitle(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <select
                      value={newActCat}
                      onChange={(e) => setNewActCat(e.target.value as ActivityCategory)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    >
                      <option value="Community Development">Community Development</option>
                      <option value="Sports Activities">Sports Activities</option>
                      <option value="Social Welfare">Social Welfare</option>
                      <option value="Cultural Events">Cultural Events</option>
                      <option value="Education & Awareness">Education &amp; Awareness</option>
                      <option value="Rights & Justice">Rights &amp; Justice</option>
                    </select>
                    <textarea
                      rows={2}
                      required
                      placeholder="Activity summary *"
                      value={newActSummary}
                      onChange={(e) => setNewActSummary(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      Add Activity
                    </button>
                  </form>
                  <div className="space-y-2 pt-2 border-t border-stone-100 max-h-48 overflow-y-auto">
                    {activities.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-center justify-between rounded-lg bg-stone-50 p-2.5 text-xs"
                      >
                        <span className="font-medium text-stone-800 truncate pr-2">{a.title}</span>
                        <button
                          type="button"
                          onClick={() => deleteActivity(a.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
                  <h3 className="font-display text-xl font-bold text-stone-900">
                    Add Gallery Item
                  </h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newGalTitle.trim()) return;
                      addGalleryItem({
                        title: newGalTitle,
                        category: newGalCat,
                        caption: newGalCaption,
                        type: 'image',
                        mediaUrl: newGalUrl.trim() || undefined,
                        themeColor: 'emerald',
                        isDemoContent: false,
                      });
                      setNewGalTitle('');
                      setNewGalCaption('');
                      setNewGalUrl('');
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Photo title *"
                      value={newGalTitle}
                      onChange={(e) => setNewGalTitle(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <select
                      value={newGalCat}
                      onChange={(e) => setNewGalCat(e.target.value as GalleryCategory)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    >
                      <option value="Community Development">Community Development</option>
                      <option value="Sports Activities">Sports Activities</option>
                      <option value="Social Welfare">Social Welfare</option>
                      <option value="Cultural Events">Cultural Events</option>
                      <option value="Meetings & Conferences">Meetings &amp; Conferences</option>
                      <option value="Awareness Programmes">Awareness Programmes</option>
                    </select>
                    <input
                      type="url"
                      placeholder="Image URL (optional)"
                      value={newGalUrl}
                      onChange={(e) => setNewGalUrl(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Caption *"
                      value={newGalCaption}
                      onChange={(e) => setNewGalCaption(e.target.value)}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
                    >
                      Add to Gallery
                    </button>
                  </form>
                  <div className="space-y-2 pt-2 border-t border-stone-100 max-h-40 overflow-y-auto">
                    {gallery.map((g) => (
                      <div
                        key={g.id}
                        className="flex items-center justify-between rounded-lg bg-stone-50 p-2.5 text-xs"
                      >
                        <span className="font-medium text-stone-800 truncate pr-2">{g.title}</span>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(g.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: WEBSITE SETTINGS */}
          {tab === 'settings' && (
            <div className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 max-w-3xl space-y-5">
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Website &amp; Contact Settings
              </h3>
              {savedNotice && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                  Settings saved to browser storage.
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateSettings(settingsDraft);
                  setSavedNotice(true);
                  setTimeout(() => setSavedNotice(false), 3000);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Establishment Date
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.establishmentDate}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, establishmentDate: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Registration Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.registrationNumber}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, registrationNumber: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={settingsDraft.email}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.phone}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phone: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 9198XXXXXXXX"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      value={settingsDraft.facebookUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, facebookUrl: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={settingsDraft.instagramUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={settingsDraft.youtubeUrl}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, youtubeUrl: e.target.value })
                      }
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    About Us Introduction
                  </label>
                  <textarea
                    rows={3}
                    value={settingsDraft.aboutIntro}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, aboutIntro: e.target.value })
                    }
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Save Settings
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
