import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  EyeOff,
  Film,
  HardDrive,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Server,
  Trash2,
  Upload,
  Users,
  Video,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { supabase, isSupabaseClientConfigured } from '../lib/supabaseClient';
import {
  deleteLocalVideo,
  getAdminSessionToken,
  getLocalBins,
  getLocalLeads,
  getLocalSubscribers,
  getLocalVideos,
  saveLocalBin,
  saveLocalVideo,
  setAdminSessionToken,
  toggleLocalVideoPublic,
  updateLocalLeadStatus,
} from '../lib/localStore';
import { parseVideoSource } from '../lib/videoHelper';

const VIDEO_CATEGORIES = [
  'AI Sorting Clip',
  'Field Deployment',
  'Hardware Demo',
  'DOOH Ad',
  'Maintenance Clip',
];

const LEAD_STATUSES = [
  { value: 'new', label: 'New', color: '#C2F361', bg: 'rgba(194, 243, 97, 0.16)' },
  { value: 'contacted', label: 'Contacted', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.16)' },
  { value: 'demo_scheduled', label: 'Demo Scheduled', color: '#FBBF24', bg: 'rgba(251, 191, 36, 0.16)' },
  { value: 'closed', label: 'Closed', color: '#A3A3A3', bg: 'rgba(163, 163, 163, 0.16)' },
];

export default function AdminPanelPage({ onNavigate }) {
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState(getAdminSessionToken());
  const [capabilities, setCapabilities] = useState({
    blynkConfigured: false,
    supabaseConfigured: false,
    passcodeConfigured: false,
  });

  // Login Form
  const [loginMode, setLoginMode] = useState('passcode'); // 'passcode' | 'supabase'
  const [passcode, setPasscode] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);

  // Active Panel Tab
  const [activeTab, setActiveTab] = useState('telemetry'); // 'telemetry' | 'videos' | 'leads' | 'fleet'

  // SmartBin Telemetry State
  const [bins, setBins] = useState([]);
  const [selectedBinId, setSelectedBinId] = useState('');
  const [telemetry, setTelemetry] = useState(null);
  const [telemetryError, setTelemetryError] = useState('');
  const [telemetryConfigured, setTelemetryConfigured] = useState(true);
  const [pollingActive, setPollingActive] = useState(true);
  const [telemetryLoading, setTelemetryLoading] = useState(false);
  const [detectionHistory, setDetectionHistory] = useState([]);
  const [storedLogs, setStoredLogs] = useState([]);
  const lastLogRef = useRef('');

  // Recorded Videos State
  const [videos, setVideos] = useState([]);
  const [videoFilter, setVideoFilter] = useState('all');
  const [activePlayerVideo, setActivePlayerVideo] = useState(null);
  const [videoFormOpen, setVideoFormOpen] = useState(false);
  const [videoSubmitting, setVideoSubmitting] = useState(false);
  const [videoFormMsg, setVideoFormMsg] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [videoForm, setVideoForm] = useState({
    title: '',
    bin_name: 'SmartBin 1',
    category: 'AI Sorting Clip',
    video_url: '',
    duration: '',
    description: '',
    is_public: true,
  });

  // Leads & Newsletter State
  const [leads, setLeads] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [leadFilter, setLeadFilter] = useState('all');

  // Add Bin State
  const [newBinForm, setNewBinForm] = useState({
    name: '',
    location: '',
    city: 'Nagpur',
    template_id: 'TMPL3JmIEYXg_',
    blynk_token: '',
  });
  const [binMsg, setBinMsg] = useState('');

  // Verify existing auth on mount
  useEffect(() => {
    let mounted = true;
    async function verifyInitialSession() {
      try {
        let activeTok = getAdminSessionToken();
        if (supabase) {
          const { data } = await supabase.auth.getSession();
          if (data?.session?.access_token) {
            activeTok = data.session.access_token;
            if (mounted) setAuthToken(activeTok);
            setAdminSessionToken(activeTok);
          }
        }

        const headers = activeTok ? { Authorization: `Bearer ${activeTok}` } : {};
        const resp = await fetch('/api/admin-auth', { headers });
        const data = await resp.json();

        if (!mounted) return;
        if (data.capabilities) setCapabilities(data.capabilities);
        setIsAuthenticated(Boolean(data.authenticated));
      } catch {
        if (mounted) setIsAuthenticated(false);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    }
    verifyInitialSession();
    return () => {
      mounted = false;
    };
  }, []);

  const authHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    }),
    [authToken]
  );

  // Load Fleet, Videos, Leads, Subscribers, Historical Logs
  const fetchPanelData = useCallback(async () => {
    if (!isAuthenticated) return;

    try {
      const [binsResp, videosResp, leadsResp, subResp, logsResp] = await Promise.all([
        fetch('/api/bins', { headers: authHeaders() }),
        fetch('/api/videos?scope=all', { headers: authHeaders() }),
        fetch('/api/leads', { headers: authHeaders() }),
        fetch('/api/newsletter', { headers: authHeaders() }),
        fetch('/api/bin-logs?limit=25', { headers: authHeaders() }),
      ]);

      const binsData = await binsResp.json();
      const loadedBins = binsData.configured ? binsData.bins : getLocalBins();
      setBins(loadedBins);
      if (loadedBins.length > 0 && !selectedBinId) {
        setSelectedBinId(loadedBins[0].id);
      }

      const vidData = await videosResp.json();
      setVideos(vidData.configured ? vidData.videos : getLocalVideos(false));

      const leadData = await leadsResp.json();
      setLeads(leadData.configured ? leadData.leads : getLocalLeads());

      const subData = await subResp.json();
      setSubscribers(subData.configured ? subData.subscribers : getLocalSubscribers());

      const logData = await logsResp.json();
      if (logData.configured) setStoredLogs(logData.logs || []);
    } catch {
      setBins(getLocalBins());
      setVideos(getLocalVideos(false));
      setLeads(getLocalLeads());
      setSubscribers(getLocalSubscribers());
    }
  }, [isAuthenticated, authHeaders, selectedBinId]);

  useEffect(() => {
    fetchPanelData();
  }, [fetchPanelData]);

  // Live Blynk Telemetry Polling (3.5s recommended interval)
  const fetchTelemetry = useCallback(
    async (saveSnapshot = false) => {
      if (!isAuthenticated) return;
      setTelemetryLoading(true);
      try {
        const selectedBin = bins.find((b) => b.id === selectedBinId);
        const params = new URLSearchParams();
        if (selectedBin?.id && selectedBin.id !== 'default-smartbin-1') {
          params.set('binId', selectedBin.id);
        }
        if (selectedBin?.name) params.set('binName', selectedBin.name);
        if (saveSnapshot) params.set('log', '1');

        const resp = await fetch(`/api/bin-telemetry?${params.toString()}`);
        const data = await resp.json();

        if (!data.configured) {
          setTelemetryConfigured(false);
          setTelemetryError(data.message || 'Blynk token not configured.');
          return;
        }

        setTelemetryConfigured(true);
        if (!data.ok) {
          setTelemetryError(data.error || 'Failed to reach Blynk Cloud.');
          return;
        }

        setTelemetryError('');
        setTelemetry(data.telemetry);

        const logKey = `${data.telemetry.lastDetected}|${data.telemetry.paper}|${data.telemetry.plastic}|${data.telemetry.metal}|${data.telemetry.other}`;
        if (lastLogRef.current !== logKey) {
          lastLogRef.current = logKey;
          setDetectionHistory((prev) => [
            {
              id: Date.now(),
              bin: selectedBin?.name || 'SmartBin 1',
              detected: data.telemetry.lastDetected,
              paper: data.telemetry.paper,
              plastic: data.telemetry.plastic,
              metal: data.telemetry.metal,
              other: data.telemetry.other,
              ramPct: data.telemetry.ramPct,
              isAlert: data.telemetry.isAlert,
              time: new Date().toLocaleTimeString(),
            },
            ...prev.slice(0, 19),
          ]);
        }
      } catch (err) {
        setTelemetryError(err.message);
      } finally {
        setTelemetryLoading(false);
      }
    },
    [isAuthenticated, bins, selectedBinId]
  );

  useEffect(() => {
    if (!isAuthenticated || activeTab !== 'telemetry') return;
    fetchTelemetry(false);
    if (!pollingActive) return;

    const timer = setInterval(() => {
      fetchTelemetry(false);
    }, 3500);

    return () => clearInterval(timer);
  }, [isAuthenticated, activeTab, pollingActive, fetchTelemetry]);

  // Admin Login Handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginSubmitting(true);

    try {
      if (loginMode === 'supabase') {
        if (!supabase) {
          setLoginError('Supabase client env variables are not configured yet.');
          return;
        }
        const { data, error } = await supabase.auth.signInWithPassword({
          email: adminEmail,
          password: adminPassword,
        });
        if (error || !data?.session?.access_token) {
          setLoginError(error?.message || 'Supabase sign-in failed.');
          return;
        }
        setAdminSessionToken(data.session.access_token);
        setAuthToken(data.session.access_token);
        setIsAuthenticated(true);
      } else {
        const resp = await fetch('/api/admin-auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode }),
        });
        const data = await resp.json();
        if (!resp.ok || !data.ok) {
          setLoginError(data.error || 'Invalid passcode.');
          return;
        }
        setAdminSessionToken(data.token);
        setAuthToken(data.token);
        setIsAuthenticated(true);
      }
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoginSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut().catch(() => { });
    }
    setAdminSessionToken('');
    setAuthToken('');
    setIsAuthenticated(false);
  };

  // Lead Status Update
  const handleLeadStatusChange = async (id, status) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (String(id).startsWith('local_') || !capabilities.supabaseConfigured) {
      updateLocalLeadStatus(id, status);
      return;
    }
    await fetch('/api/leads', {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ id, status }),
    });
  };

  // CSV Export for Leads
  const exportLeadsCsv = () => {
    const header = ['Date', 'Source', 'Name', 'Organization', 'Phone', 'Email', 'Sector', 'Units', 'Status', 'Message'];
    const rows = leads.map((l) => [
      new Date(l.created_at).toLocaleString(),
      l.source,
      l.name,
      l.organization || '',
      l.phone,
      l.email,
      l.sector || '',
      l.units || '',
      l.status,
      (l.message || '').replace(/\n/g, ' '),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vishodhanam-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Add Recorded Video (Upload to Supabase Storage OR External Video/YouTube URL)
  const handleAddVideo = async (e) => {
    e.preventDefault();
    setVideoFormMsg('');
    setVideoSubmitting(true);

    try {
      let finalVideoUrl = videoForm.video_url.trim();
      let sourceType = 'url';

      if (videoFile) {
        if (!supabase || !isSupabaseClientConfigured) {
          setVideoFormMsg(
            'Direct file upload requires Supabase Storage env variables. Please paste an MP4 / YouTube / Drive URL below or configure Supabase.'
          );
          setVideoSubmitting(false);
          return;
        }
        const ext = videoFile.name.split('.').pop() || 'mp4';
        const filePath = `videos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from('vishodhanam-media')
          .upload(filePath, videoFile, { cacheControl: '3600', upsert: false });

        if (uploadErr) {
          setVideoFormMsg(`Upload failed: ${uploadErr.message}`);
          setVideoSubmitting(false);
          return;
        }
        const { data: pub } = supabase.storage.from('vishodhanam-media').getPublicUrl(filePath);
        finalVideoUrl = pub.publicUrl;
        sourceType = 'upload';
      }

      if (!finalVideoUrl) {
        setVideoFormMsg('Please select a video file or enter a video URL.');
        setVideoSubmitting(false);
        return;
      }

      const payload = {
        ...videoForm,
        video_url: finalVideoUrl,
        source_type: sourceType,
      };

      const resp = await fetch('/api/videos', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await resp.json();

      if (!resp.ok || !data.ok) {
        setVideoFormMsg(data.error || 'Could not save video.');
        return;
      }

      const saved = data.persisted === 'local' ? saveLocalVideo(data.video) : data.video;
      setVideos((prev) => [saved, ...prev]);
      setVideoForm({
        title: '',
        bin_name: 'SmartBin 1',
        category: 'AI Sorting Clip',
        video_url: '',
        duration: '',
        description: '',
        is_public: true,
      });
      setVideoFile(null);
      setVideoFormOpen(false);
    } catch (err) {
      setVideoFormMsg(err.message);
    } finally {
      setVideoSubmitting(false);
    }
  };

  const handleToggleVideoVisibility = async (video) => {
    const nextPublic = !video.is_public;
    setVideos((prev) => prev.map((v) => (v.id === video.id ? { ...v, is_public: nextPublic } : v)));
    if (String(video.id).startsWith('vid_') || !capabilities.supabaseConfigured) {
      toggleLocalVideoPublic(video.id, nextPublic);
      return;
    }
    await fetch('/api/videos', {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ id: video.id, is_public: nextPublic }),
    });
  };

  const handleDeleteVideo = async (video) => {
    setVideos((prev) => prev.filter((v) => v.id !== video.id));
    if (String(video.id).startsWith('vid_') || !capabilities.supabaseConfigured) {
      deleteLocalVideo(video.id);
      return;
    }
    await fetch(`/api/videos?id=${encodeURIComponent(video.id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
  };

  const handleAddBin = async (e) => {
    e.preventDefault();
    setBinMsg('');
    try {
      const resp = await fetch('/api/bins', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(newBinForm),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setBinMsg(data.error || 'Failed to add SmartBin.');
        return;
      }
      const created = data.persisted === 'local' ? saveLocalBin(data.bin) : data.bin;
      setBins((prev) => [...prev, created]);
      setNewBinForm({
        name: '',
        location: '',
        city: 'Nagpur',
        template_id: 'TMPL3JmIEYXg_',
        blynk_token: '',
      });
      setBinMsg(`Added ${created.name} successfully.`);
    } catch (err) {
      setBinMsg(err.message);
    }
  };

  const levelColor = (pct) => {
    if (pct >= 80) return '#EF4444';
    if (pct >= 50) return '#F59E0B';
    return '#C2F361';
  };

  if (authLoading) {
    return (
      <div style={{ minHeight: '85vh', background: '#0F0C19', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '120px' }}>
        <div style={{ color: '#C2F361', fontSize: '16px', fontWeight: 600 }}>Verifying Vishodhanam Admin Session...</div>
      </div>
    );
  }

  // Admin Login View
  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#0F0C19',
          backgroundImage: 'radial-gradient(circle at top right, rgba(194, 243, 97, 0.14), rgba(15, 12, 25, 0.98) 55%)',
          paddingTop: '125px',
          paddingBottom: '60px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '470px' }}>
          <div
            style={{
              background: '#171522',
              border: '1px solid rgba(194, 243, 97, 0.3)',
              borderRadius: '24px',
              padding: '32px 30px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '14px',
                  background: 'rgba(194, 243, 97, 0.16)',
                  border: '1px solid rgba(194, 243, 97, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={22} color="#C2F361" />
              </div>
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#C2F361', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Vishodhanam Operations
                </div>
                <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 700, color: '#FFFFFF' }}>
                  Command &amp; Media Panel
                </h2>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.72)', lineHeight: '1.6', marginBottom: '22px' }}>
              Access live SmartBin Blynk telemetry (v0–v6), recorded camera &amp; demo videos, and website quote leads.
            </p>

            {/* Login Method Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <button
                type="button"
                onClick={() => {
                  setLoginMode('passcode');
                  setLoginError('');
                }}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: loginMode === 'passcode' ? '#C2F361' : 'rgba(255, 255, 255, 0.14)',
                  background: loginMode === 'passcode' ? 'rgba(194, 243, 97, 0.16)' : 'transparent',
                  color: loginMode === 'passcode' ? '#C2F361' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Admin Passcode
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginMode('supabase');
                  setLoginError('');
                }}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: loginMode === 'supabase' ? '#C2F361' : 'rgba(255, 255, 255, 0.14)',
                  background: loginMode === 'supabase' ? 'rgba(194, 243, 97, 0.16)' : 'transparent',
                  color: loginMode === 'supabase' ? '#C2F361' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Supabase Auth
              </button>
            </div>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {loginMode === 'passcode' ? (
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '6px', display: 'block' }}>
                    Admin Passcode
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Enter server admin passcode"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    style={{
                      width: '100%',
                      height: '46px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '6px', display: 'block' }}>
                      Admin Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="admin@vishodhanam.in"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '10px',
                        padding: '0 14px',
                        color: '#FFFFFF',
                        fontSize: '14px',
                        outline: 'none',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '6px', display: 'block' }}>
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Enter Supabase user password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '10px',
                        padding: '0 14px',
                        color: '#FFFFFF',
                        fontSize: '14px',
                        outline: 'none',
                      }}
                    />
                  </div>
                </>
              )}

              {loginError && (
                <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#FCA5A5' }}>
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginSubmitting}
                style={{
                  background: '#C2F361',
                  color: '#0F0C19',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '13px 24px',
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  marginTop: '4px',
                }}
              >
                {loginSubmitting ? 'Signing In...' : 'Open Command Panel'}
              </button>
            </form>

            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
              <span>Blynk API: {capabilities.blynkConfigured ? 'Ready' : 'Env Required'}</span>
              <span>Supabase DB: {capabilities.supabaseConfigured ? 'Connected' : 'Local Preview'}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredVideos =
    videoFilter === 'all' ? videos : videos.filter((v) => v.category === videoFilter);
  const filteredLeads =
    leadFilter === 'all' ? leads : leads.filter((l) => l.status === leadFilter);

  const playerSource = activePlayerVideo ? parseVideoSource(activePlayerVideo.video_url) : null;

  return (
    <div style={{ minHeight: '100vh', background: '#0D0C14', color: '#FFFFFF', paddingTop: '125px', paddingBottom: '80px' }}>
      <div className="auto-container">
        {/* Top Command Header */}
        <div
          style={{
            background: '#171522',
            border: '1px solid rgba(194, 243, 97, 0.25)',
            borderRadius: '20px',
            padding: '24px 28px',
            marginBottom: '26px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#C2F361', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Vishodhanam SmartBin Operations
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 10px',
                  borderRadius: '20px',
                  background: capabilities.supabaseConfigured ? 'rgba(34, 197, 94, 0.16)' : 'rgba(251, 191, 36, 0.16)',
                  color: capabilities.supabaseConfigured ? '#4ADE80' : '#FBBF24',
                }}
              >
                {capabilities.supabaseConfigured ? 'Supabase Cloud Active' : 'Local Preview Mode (Add Supabase Env to Persist)'}
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 700, color: '#FFFFFF' }}>
              IoT Telemetry, Recorded Videos &amp; Leads Panel
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                if (onNavigate) onNavigate('home');
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '30px',
                padding: '9px 18px',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View Public Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#FCA5A5',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                borderRadius: '30px',
                padding: '9px 18px',
                fontSize: '13.5px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="hardware-tabs" style={{ justifyContent: 'flex-start', marginBottom: '28px' }}>
          <button
            className={`hardware-tab-btn ${activeTab === 'telemetry' ? 'active' : ''}`}
            onClick={() => setActiveTab('telemetry')}
          >
            <Activity size={16} style={{ marginRight: '8px', verticalAlign: '-3px' }} />
            Live IoT Telemetry
          </button>
          <button
            className={`hardware-tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            <Film size={16} style={{ marginRight: '8px', verticalAlign: '-3px' }} />
            Recorded Videos ({videos.length})
          </button>
          <button
            className={`hardware-tab-btn ${activeTab === 'leads' ? 'active' : ''}`}
            onClick={() => setActiveTab('leads')}
          >
            <Users size={16} style={{ marginRight: '8px', verticalAlign: '-3px' }} />
            Leads &amp; Inbox ({leads.length})
          </button>
          <button
            className={`hardware-tab-btn ${activeTab === 'fleet' ? 'active' : ''}`}
            onClick={() => setActiveTab('fleet')}
          >
            <Server size={16} style={{ marginRight: '8px', verticalAlign: '-3px' }} />
            Fleet &amp; Setup ({bins.length})
          </button>
        </div>

        {/* ================= TAB 1: LIVE BLYNK IOT TELEMETRY ================= */}
        {activeTab === 'telemetry' && (
          <div>
            {/* Controls & Status Strip */}
            <div
              style={{
                background: '#171522',
                borderRadius: '18px',
                padding: '18px 24px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '22px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ fontSize: '11.5px', color: 'rgba(255, 255, 255, 0.6)', display: 'block', marginBottom: '3px' }}>
                    Selected Device
                  </label>
                  <select
                    value={selectedBinId}
                    onChange={(e) => setSelectedBinId(e.target.value)}
                    style={{
                      background: '#0F0C19',
                      color: '#FFFFFF',
                      border: '1px solid rgba(194, 243, 97, 0.35)',
                      borderRadius: '10px',
                      padding: '8px 14px',
                      fontSize: '14px',
                      fontWeight: 600,
                    }}
                  >
                    {bins.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} — {b.location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Hardware Online Status */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 16px',
                    borderRadius: '30px',
                    background: telemetry?.online ? 'rgba(34, 197, 94, 0.14)' : 'rgba(239, 68, 68, 0.14)',
                    border: `1px solid ${telemetry?.online ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.35)'}`,
                    color: telemetry?.online ? '#4ADE80' : '#FCA5A5',
                    fontSize: '13.5px',
                    fontWeight: 700,
                  }}
                >
                  {telemetry?.online ? <Wifi size={16} /> : <WifiOff size={16} />}
                  {telemetry?.online ? 'Machine Online & Transmitting' : 'Machine Offline (Last Synced Stream)'}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setPollingActive((p) => !p)}
                  style={{
                    background: pollingActive ? 'rgba(194, 243, 97, 0.18)' : 'rgba(255, 255, 255, 0.06)',
                    color: pollingActive ? '#C2F361' : '#FFFFFF',
                    border: '1px solid rgba(194, 243, 97, 0.35)',
                    borderRadius: '30px',
                    padding: '8px 16px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {pollingActive ? 'Auto-Poll: ON (3.5s)' : 'Auto-Poll: PAUSED'}
                </button>
                <button
                  type="button"
                  onClick={() => fetchTelemetry(true)}
                  style={{
                    background: '#C2F361',
                    color: '#0F0C19',
                    border: 'none',
                    borderRadius: '30px',
                    padding: '8px 16px',
                    fontSize: '13px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                  }}
                >
                  <RefreshCw size={14} className={telemetryLoading ? 'fa-spin' : ''} /> Sync &amp; Save Snapshot
                </button>
              </div>
            </div>

            {!telemetryConfigured && (
              <div style={{ background: 'rgba(251, 191, 36, 0.12)', border: '1px solid rgba(251, 191, 36, 0.4)', borderRadius: '14px', padding: '16px 20px', marginBottom: '20px', color: '#FDE68A', fontSize: '14px' }}>
                <strong>Blynk Auth Token missing on server:</strong> Add <code>BLYNK_AUTH_TOKEN</code> in Vercel Environment Variables (or local <code>.env.local</code>) to stream live data from <code>blynk.cloud</code>.
              </div>
            )}

            {telemetryError && telemetryConfigured && (
              <div style={{ background: 'rgba(239, 68, 68, 0.14)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '14px', padding: '14px 18px', marginBottom: '20px', color: '#FCA5A5', fontSize: '14px' }}>
                Telemetry notice: {telemetryError}
              </div>
            )}

            {/* Alert Banner (v6 === 1) */}
            {telemetry?.isAlert && (
              <div
                style={{
                  background: 'linear-gradient(90deg, rgba(239, 68, 68, 0.25), rgba(239, 68, 68, 0.12))',
                  border: '1px solid #EF4444',
                  borderRadius: '16px',
                  padding: '16px 22px',
                  marginBottom: '22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  color: '#FEE2E2',
                }}
              >
                <AlertTriangle size={24} color="#F87171" />
                <div>
                  <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>
                    HIGH FILL THRESHOLD ALERT (v6 = 1): Capacity Exceeded 80%
                  </strong>
                  <div style={{ fontSize: '13.5px', color: '#FECACA' }}>
                    One or more segregated chambers have reached 80%+ fill. Dispatch custodial clearance team immediately.
                  </div>
                </div>
              </div>
            )}

            {/* 4 Compartment Fill Cards (v0-v3) */}
            <div className="row g-4 mb-4">
              {[
                { key: 'paper', pin: 'v0', label: 'Paper Compartment', val: telemetry?.paper ?? 0 },
                { key: 'plastic', pin: 'v1', label: 'Plastic Compartment', val: telemetry?.plastic ?? 0 },
                { key: 'metal', pin: 'v2', label: 'Metal Compartment', val: telemetry?.metal ?? 0 },
                { key: 'other', pin: 'v3', label: 'Organic / Other Bin', val: telemetry?.other ?? 0 },
              ].map((bin) => {
                const color = levelColor(bin.val);
                return (
                  <div key={bin.key} className="col-lg-3 col-sm-6">
                    <div
                      style={{
                        background: '#171522',
                        border: `1px solid ${bin.val >= 80 ? 'rgba(239, 68, 68, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
                        borderRadius: '18px',
                        padding: '24px 22px',
                        height: '100%',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.72)' }}>
                          {bin.label}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#C2F361', background: 'rgba(194, 243, 97, 0.12)', padding: '2px 8px', borderRadius: '12px' }}>
                          Pin {bin.pin}
                        </span>
                      </div>

                      <div style={{ fontSize: '38px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1, marginBottom: '14px' }}>
                        {bin.val}
                        <span style={{ fontSize: '20px', color }}>%</span>
                      </div>

                      <div style={{ height: '10px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '10px', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${Math.min(Math.max(bin.val, 0), 100)}%`,
                            height: '100%',
                            background: color,
                            borderRadius: '10px',
                            transition: 'width 0.45s ease',
                          }}
                        ></div>
                      </div>

                      <div style={{ marginTop: '10px', fontSize: '12px', color: bin.val >= 80 ? '#FCA5A5' : 'rgba(255, 255, 255, 0.55)' }}>
                        {bin.val >= 80 ? 'Requires Pickup (>=80%)' : bin.val >= 50 ? 'Moderate Fill' : 'Normal Capacity'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Last Classification (v4) & Raspberry Pi Health (v5) */}
            <div className="row g-4 mb-4">
              <div className="col-lg-7">
                <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <Cpu size={20} color="#C2F361" />
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#C2F361', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      Last AI Classification Stream (Pin v4)
                    </span>
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
                    {telemetry?.lastDetected || 'Waiting for telemetry...'}
                  </div>
                  <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.6)' }}>
                    Last synced: {telemetry?.fetchedAt ? new Date(telemetry.fetchedAt).toLocaleString() : '—'}
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', fontWeight: 700, color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      <HardDrive size={18} /> Raspberry Pi Memory (Pin v5)
                    </span>
                    <span style={{ fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>
                      {telemetry?.ramPct ?? 0}%
                    </span>
                  </div>
                  <div style={{ height: '10px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: `${Math.min(Math.max(telemetry?.ramPct ?? 0, 0), 100)}%`,
                        height: '100%',
                        background: '#38BDF8',
                        borderRadius: '10px',
                        transition: 'width 0.45s ease',
                      }}
                    ></div>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.65)' }}>
                    Edge Vision Controller · Template <code>TMPL3JmIEYXg_</code>
                  </div>
                </div>
              </div>
            </div>

            {/* Session Detection Logs & Saved Snapshots */}
            <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '24px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginBottom: '16px' }}>
                Recent Telemetry &amp; Classification Logs
              </h4>
              <div style={{ overflowX: 'auto' }}>
                <table className="specs-table" style={{ marginTop: 0 }}>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Device</th>
                      <th>Last Detection (v4)</th>
                      <th>Paper</th>
                      <th>Plastic</th>
                      <th>Metal</th>
                      <th>Other</th>
                      <th>RPi RAM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detectionHistory.length === 0 && storedLogs.length === 0 ? (
                      <tr>
                        <td colSpan="8" style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.5)' }}>
                          Waiting for telemetry snapshots...
                        </td>
                      </tr>
                    ) : (
                      <>
                        {detectionHistory.map((row) => (
                          <tr key={row.id}>
                            <td>{row.time}</td>
                            <td className="spec-title">{row.bin}</td>
                            <td style={{ color: '#C2F361', fontWeight: 600 }}>{row.detected}</td>
                            <td>{row.paper}%</td>
                            <td>{row.plastic}%</td>
                            <td>{row.metal}%</td>
                            <td>{row.other}%</td>
                            <td>{row.ramPct}%</td>
                          </tr>
                        ))}
                        {storedLogs.map((row) => (
                          <tr key={row.id}>
                            <td>{new Date(row.created_at).toLocaleString()}</td>
                            <td className="spec-title">{row.bin_name}</td>
                            <td style={{ color: '#C2F361', fontWeight: 600 }}>{row.last_detected}</td>
                            <td>{row.paper_pct}%</td>
                            <td>{row.plastic_pct}%</td>
                            <td>{row.metal_pct}%</td>
                            <td>{row.other_pct}%</td>
                            <td>{row.ram_pct}%</td>
                          </tr>
                        ))}
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: RECORDED VIDEOS & CAMERA CLIPS ================= */}
        {activeTab === 'videos' && (
          <div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '22px',
              }}
            >
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setVideoFilter('all')}
                  className={`hardware-tab-btn ${videoFilter === 'all' ? 'active' : ''}`}
                  style={{ padding: '8px 18px', fontSize: '13px' }}
                >
                  All ({videos.length})
                </button>
                {VIDEO_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setVideoFilter(cat)}
                    className={`hardware-tab-btn ${videoFilter === cat ? 'active' : ''}`}
                    style={{ padding: '8px 18px', fontSize: '13px' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setVideoFormOpen((o) => !o)}
                style={{
                  background: '#C2F361',
                  color: '#0F0C19',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '10px 22px',
                  fontSize: '14px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}
              >
                <Plus size={16} /> Add Recorded Video / Clip
              </button>
            </div>

            {videoFormOpen && (
              <div
                style={{
                  background: '#171522',
                  border: '1px solid rgba(194, 243, 97, 0.35)',
                  borderRadius: '20px',
                  padding: '28px',
                  marginBottom: '26px',
                }}
              >
                <h4 style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>
                  Upload MP4 or Link Recorded SmartBin Video
                </h4>
                <form onSubmit={handleAddVideo} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="quote-form-grid">
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        Video Title *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. SmartBin 1 Plastic Bottle AI Sorting Test"
                        value={videoForm.title}
                        onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                        style={{
                          width: '100%',
                          height: '44px',
                          background: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#FFFFFF',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        Category
                      </label>
                      <select
                        value={videoForm.category}
                        onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
                        style={{
                          width: '100%',
                          height: '44px',
                          background: '#0F0C19',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#FFFFFF',
                        }}
                      >
                        {VIDEO_CATEGORIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="quote-form-grid">
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        Direct MP4 / YouTube / Google Drive URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://... (MP4 link, YouTube, or Drive link)"
                        value={videoForm.video_url}
                        onChange={(e) => setVideoForm({ ...videoForm, video_url: e.target.value })}
                        style={{
                          width: '100%',
                          height: '44px',
                          background: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#FFFFFF',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        Or Upload Video File (Supabase Storage)
                      </label>
                      <label
                        style={{
                          width: '100%',
                          height: '44px',
                          background: 'rgba(194, 243, 97, 0.08)',
                          border: '1px dashed rgba(194, 243, 97, 0.45)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#C2F361',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '13px',
                          cursor: 'pointer',
                        }}
                      >
                        <Upload size={16} />
                        {videoFile ? videoFile.name : 'Choose MP4 / WebM file'}
                        <input
                          type="file"
                          accept="video/*"
                          style={{ display: 'none' }}
                          onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="quote-form-grid">
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        SmartBin Unit
                      </label>
                      <select
                        value={videoForm.bin_name}
                        onChange={(e) => setVideoForm({ ...videoForm, bin_name: e.target.value })}
                        style={{
                          width: '100%',
                          height: '44px',
                          background: '#0F0C19',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#FFFFFF',
                        }}
                      >
                        {bins.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} ({b.city})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                        Duration (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 00:45"
                        value={videoForm.duration}
                        onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                        style={{
                          width: '100%',
                          height: '44px',
                          background: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '10px',
                          padding: '0 14px',
                          color: '#FFFFFF',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(255, 255, 255, 0.85)', marginBottom: '5px', display: 'block' }}>
                      Description
                    </label>
                    <textarea
                      rows="2"
                      placeholder="Brief details about this recorded clip or site demonstration..."
                      value={videoForm.description}
                      onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        color: '#FFFFFF',
                      }}
                    />
                  </div>

                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#E5E7EB', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={videoForm.is_public}
                      onChange={(e) => setVideoForm({ ...videoForm, is_public: e.target.checked })}
                    />
                    Also show this video publicly on Website &rarr; Media Page
                  </label>

                  {videoFormMsg && (
                    <div style={{ color: '#FDE68A', fontSize: '13px' }}>{videoFormMsg}</div>
                  )}

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="submit"
                      disabled={videoSubmitting}
                      style={{
                        background: '#C2F361',
                        color: '#0F0C19',
                        border: 'none',
                        borderRadius: '30px',
                        padding: '11px 26px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {videoSubmitting ? 'Saving Video...' : 'Save Recorded Video'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVideoFormOpen(false)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '30px',
                        padding: '11px 22px',
                        cursor: 'pointer',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {filteredVideos.length === 0 ? (
              <div
                style={{
                  background: '#171522',
                  border: '1px dashed rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  padding: '50px 24px',
                  textAlign: 'center',
                }}
              >
                <Video size={40} color="#C2F361" style={{ marginBottom: '14px' }} />
                <h4 style={{ color: '#FFFFFF', fontSize: '19px', fontWeight: 700 }}>
                  No Recorded Videos Yet
                </h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.65)', maxWidth: '540px', margin: '0 auto 20px', fontSize: '14px' }}>
                  Click &ldquo;Add Recorded Video / Clip&rdquo; above to upload MP4 recordings or attach YouTube/Cloud demo URLs, or push clips directly from Raspberry Pi via <code>POST /api/videos</code>.
                </p>
              </div>
            ) : (
              <div className="row g-4">
                {filteredVideos.map((vid) => (
                  <div key={vid.id} className="col-lg-4 col-md-6">
                    <div className="media-gallery-card h-100" style={{ cursor: 'default' }}>
                      <div
                        onClick={() => setActivePlayerVideo(vid)}
                        style={{
                          height: '200px',
                          background: 'linear-gradient(135deg, #1E1B2E, #0D0C14)',
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <div
                          style={{
                            width: '58px',
                            height: '58px',
                            borderRadius: '50%',
                            background: 'rgba(194, 243, 97, 0.92)',
                            color: '#0F0C19',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 8px 25px rgba(194, 243, 97, 0.45)',
                          }}
                        >
                          <i className="fa-solid fa-play" style={{ marginLeft: '3px', fontSize: '18px' }}></i>
                        </div>
                        <span className="media-card-badge">{vid.category}</span>
                        {vid.duration && (
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '10px',
                              right: '12px',
                              background: 'rgba(0, 0, 0, 0.75)',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              fontSize: '11.5px',
                              color: '#FFFFFF',
                              fontWeight: 600,
                            }}
                          >
                            {vid.duration}
                          </span>
                        )}
                      </div>

                      <div className="media-card-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ fontSize: '11.5px', color: '#C2F361', fontWeight: 700, marginBottom: '4px' }}>
                            {vid.bin_name} · {vid.source_type === 'camera_clip' ? 'Camera Clip' : 'Recorded Video'}
                          </div>
                          <h4 style={{ fontSize: '17px', marginBottom: '6px' }}>{vid.title}</h4>
                          {vid.description && (
                            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '13px', marginBottom: '12px' }}>
                              {vid.description}
                            </p>
                          )}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                          <button
                            type="button"
                            onClick={() => handleToggleVideoVisibility(vid)}
                            style={{
                              background: vid.is_public ? 'rgba(34, 197, 94, 0.16)' : 'rgba(255, 255, 255, 0.08)',
                              color: vid.is_public ? '#4ADE80' : 'rgba(255, 255, 255, 0.7)',
                              border: 'none',
                              borderRadius: '20px',
                              padding: '5px 12px',
                              fontSize: '12px',
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              cursor: 'pointer',
                            }}
                          >
                            {vid.is_public ? <Eye size={13} /> : <EyeOff size={13} />}
                            {vid.is_public ? 'Public on Site' : 'Admin Only'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteVideo(vid)}
                            style={{
                              background: 'rgba(239, 68, 68, 0.14)',
                              color: '#FCA5A5',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '6px 10px',
                              cursor: 'pointer',
                            }}
                            title="Delete video"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 3: LEADS & NEWSLETTER CRM ================= */}
        {activeTab === 'leads' && (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setLeadFilter('all')}
                  className={`hardware-tab-btn ${leadFilter === 'all' ? 'active' : ''}`}
                  style={{ padding: '8px 16px', fontSize: '13px' }}
                >
                  All Leads ({leads.length})
                </button>
                {LEAD_STATUSES.map((st) => (
                  <button
                    key={st.value}
                    type="button"
                    onClick={() => setLeadFilter(st.value)}
                    className={`hardware-tab-btn ${leadFilter === st.value ? 'active' : ''}`}
                    style={{ padding: '8px 16px', fontSize: '13px' }}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={exportLeadsCsv}
                style={{
                  background: '#C2F361',
                  color: '#0F0C19',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '9px 18px',
                  fontSize: '13px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <Download size={14} /> Export Leads CSV
              </button>
            </div>

            <div className="specs-table-wrapper" style={{ marginTop: 0, marginBottom: '28px' }}>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Name &amp; Org</th>
                    <th>Phone &amp; Email</th>
                    <th>Sector / Units</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.55)' }}>
                        No enquiries yet. Submit the Get Quote or Contact Us form to test.
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((l) => (
                      <tr key={l.id}>
                        <td style={{ fontSize: '12.5px' }}>
                          {new Date(l.created_at).toLocaleDateString()}
                          <div style={{ color: '#C2F361', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700 }}>
                            {l.source}
                          </div>
                        </td>
                        <td>
                          <strong style={{ color: '#FFFFFF' }}>{l.name}</strong>
                          <div style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.65)' }}>{l.organization || '—'}</div>
                        </td>
                        <td style={{ fontSize: '13px' }}>
                          <div>{l.phone}</div>
                          <div style={{ color: '#C2F361' }}>{l.email}</div>
                        </td>
                        <td style={{ fontSize: '12.5px' }}>
                          <div>{l.sector || '—'}</div>
                          <div style={{ color: 'rgba(255, 255, 255, 0.6)' }}>{l.units || ''}</div>
                        </td>
                        <td style={{ fontSize: '13px', maxWidth: '240px' }}>{l.message || '—'}</td>
                        <td>
                          <select
                            value={l.status}
                            onChange={(e) => handleLeadStatusChange(l.id, e.target.value)}
                            style={{
                              background: '#0F0C19',
                              color: '#C2F361',
                              border: '1px solid rgba(194, 243, 97, 0.35)',
                              borderRadius: '8px',
                              padding: '6px 10px',
                              fontSize: '12.5px',
                              fontWeight: 600,
                            }}
                          >
                            {LEAD_STATUSES.map((st) => (
                              <option key={st.value} value={st.value}>
                                {st.label}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Newsletter Subscribers */}
            <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '18px', padding: '24px' }}>
              <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} color="#C2F361" /> Newsletter Subscribers ({subscribers.length})
              </h4>
              {subscribers.length === 0 ? (
                <div style={{ fontSize: '13.5px', color: 'rgba(255, 255, 255, 0.55)' }}>No subscribers recorded yet.</div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {subscribers.map((s) => (
                    <span
                      key={s.id}
                      style={{
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(194, 243, 97, 0.25)',
                        borderRadius: '30px',
                        padding: '6px 14px',
                        fontSize: '13px',
                        color: '#E5E7EB',
                      }}
                    >
                      {s.email}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 4: SMARTBIN FLEET & SETUP ================= */}
        {activeTab === 'fleet' && (
          <div className="row g-4">
            <div className="col-lg-6">
              <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '20px', padding: '28px' }}>
                <h4 style={{ color: '#FFFFFF', fontSize: '19px', fontWeight: 700, marginBottom: '16px' }}>
                  Register Additional SmartBin Unit
                </h4>
                <form onSubmit={handleAddBin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input
                    type="text"
                    required
                    placeholder="Unit Name (e.g. SmartBin 2 - Airport)"
                    value={newBinForm.name}
                    onChange={(e) => setNewBinForm({ ...newBinForm, name: e.target.value })}
                    style={{ height: '44px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', padding: '0 14px', color: '#fff' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Site Location (e.g. Terminal 2 Departure)"
                    value={newBinForm.location}
                    onChange={(e) => setNewBinForm({ ...newBinForm, location: e.target.value })}
                    style={{ height: '44px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', padding: '0 14px', color: '#fff' }}
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Pune / Mumbai / Nagpur)"
                    value={newBinForm.city}
                    onChange={(e) => setNewBinForm({ ...newBinForm, city: e.target.value })}
                    style={{ height: '44px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', padding: '0 14px', color: '#fff' }}
                  />
                  <input
                    type="text"
                    placeholder="Blynk Device Auth Token (Optional, overrides default)"
                    value={newBinForm.blynk_token}
                    onChange={(e) => setNewBinForm({ ...newBinForm, blynk_token: e.target.value })}
                    style={{ height: '44px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', padding: '0 14px', color: '#fff' }}
                  />
                  {binMsg && <div style={{ color: '#C2F361', fontSize: '13px' }}>{binMsg}</div>}
                  <button
                    type="submit"
                    style={{ background: '#C2F361', color: '#0F0C19', border: 'none', borderRadius: '30px', padding: '12px 24px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Add SmartBin to Fleet
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-6">
              <div style={{ background: '#171522', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '20px', padding: '28px' }}>
                <h4 style={{ color: '#FFFFFF', fontSize: '19px', fontWeight: 700, marginBottom: '14px' }}>
                  System Integrations &amp; RPi Camera Webhook
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'rgba(255,255,255,0.8)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color={capabilities.blynkConfigured ? '#4ADE80' : '#FBBF24'} />
                    <span>Blynk Cloud Proxy: {capabilities.blynkConfigured ? 'Active (/api/bin-telemetry)' : 'Add BLYNK_AUTH_TOKEN'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color={capabilities.supabaseConfigured ? '#4ADE80' : '#FBBF24'} />
                    <span>Supabase PostgreSQL &amp; Storage: {capabilities.supabaseConfigured ? 'Connected' : 'Add Supabase URL & Keys + run schema.sql'}</span>
                  </div>
                  <div style={{ marginTop: '10px', padding: '14px', borderRadius: '12px', background: '#0F0C19', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px' }}>
                    <div style={{ color: '#C2F361', fontWeight: 700, marginBottom: '6px' }}>
                      Raspberry Pi Camera Auto-Clip Endpoint:
                    </div>
                    <code>POST /api/videos</code> with header <code>x-rpi-secret: &lt;RPI_WEBHOOK_SECRET&gt;</code>
                    <div style={{ marginTop: '6px', color: 'rgba(255,255,255,0.65)' }}>
                      Body JSON: <code>&#123;&quot;title&quot;:&quot;Sorting Clip&quot;,&quot;bin_name&quot;:&quot;SmartBin 1&quot;,&quot;category&quot;:&quot;AI Sorting Clip&quot;,&quot;video_url&quot;:&quot;https://...mp4&quot;&#125;</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Inline Video Player Modal */}
      {activePlayerVideo && (
        <div className="lightbox-modal" onClick={() => setActivePlayerVideo(null)}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '880px' }}>
            <button
              className="modal-close-btn"
              onClick={() => setActivePlayerVideo(null)}
              style={{ zIndex: 10 }}
            >
              <X size={20} />
            </button>

            <div style={{ background: '#000000' }}>
              {playerSource?.type === 'iframe' ? (
                <iframe
                  title={activePlayerVideo.title}
                  src={playerSource.src}
                  style={{ width: '100%', height: '480px', border: 'none', display: 'block' }}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={playerSource?.src}
                  controls
                  autoPlay
                  playsInline
                  style={{ width: '100%', maxHeight: '500px', display: 'block', background: '#000000' }}
                />
              )}
            </div>

            <div className="lightbox-info">
              <span className="media-card-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '8px' }}>
                {activePlayerVideo.bin_name} · {activePlayerVideo.category}
              </span>
              <h3 style={{ fontSize: '20px', color: '#FFFFFF', marginBottom: '4px' }}>
                {activePlayerVideo.title}
              </h3>
              {activePlayerVideo.description && (
                <p style={{ color: 'rgba(255, 255, 255, 0.72)', fontSize: '13.5px', margin: 0 }}>
                  {activePlayerVideo.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
