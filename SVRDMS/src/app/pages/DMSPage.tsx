import { useState, useEffect, useRef } from "react";
import { Logo } from "../components/Logo";

/* ─── Credentials ────────────────────────────────────────────────────────
   Override via .env file:
     VITE_DMS_USERNAME=your_username
     VITE_DMS_PASSWORD=your_password
──────────────────────────────────────────────────────────────────────── */
const DMS_USERNAME = import.meta.env.VITE_DMS_USERNAME ?? "srivriddhi";
const DMS_PASSWORD = import.meta.env.VITE_DMS_PASSWORD ?? "dms@2026";
const SESSION_KEY  = "svr_dms_auth";

/* ─── Login Screen ───────────────────────────────────────────────────── */
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [error,    setError]    = useState("");
  const [shake,    setShake]    = useState(false);
  const [loading,  setLoading]  = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);

  useEffect(() => { usernameRef.current?.focus(); }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const attempt = () => {
    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      triggerShake();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (username.trim() === DMS_USERNAME && password === DMS_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, "1");
        onLogin();
      } else {
        setError("Invalid username or password. Please try again.");
        setPassword("");
        setLoading(false);
        triggerShake();
      }
    }, 400);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #0f0f0f 0%, #1a1507 50%, #0f0f0f 100%)",
      padding: "24px",
    }}>
      <style>{`
        @keyframes shake {
          0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px)}
          40%{transform:translateX(10px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)}
        }
        @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spinL { to{transform:rotate(360deg)} }
        .dms-input {
          width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1);
          border-radius:8px; color:#fff; font-size:14px;
          font-family:'DM Sans','Inter',sans-serif; padding:12px 14px;
          outline:none; transition:border-color 0.2s,box-shadow 0.2s; box-sizing:border-box;
        }
        .dms-input:focus { border-color:#D4A017; box-shadow:0 0 0 3px rgba(212,160,23,0.15); }
        .dms-input::placeholder { color:rgba(255,255,255,0.25); }
        .dms-btn {
          width:100%; padding:13px;
          background:linear-gradient(135deg,#D4A017,#B8860B);
          color:#000; border:none; border-radius:8px; font-size:14px; font-weight:700;
          font-family:'DM Sans','Inter',sans-serif; letter-spacing:0.4px;
          cursor:pointer; transition:opacity 0.2s,transform 0.15s;
          display:flex; align-items:center; justify-content:center; gap:8px;
        }
        .dms-btn:hover:not(:disabled){opacity:0.9;transform:translateY(-1px)}
        .dms-btn:disabled{opacity:0.6;cursor:not-allowed;transform:none}
        .pw-wrap{position:relative}
        .pw-toggle{
          position:absolute; right:12px; top:50%; transform:translateY(-50%);
          background:none; border:none; color:rgba(255,255,255,0.35);
          cursor:pointer; font-size:12px; padding:2px; font-family:'DM Sans',sans-serif;
        }
        .pw-toggle:hover{color:#D4A017}
      `}</style>

      <div style={{ width:"100%", maxWidth:420, animation:"fadeIn 0.35s ease both" }}>

        {/* Branding */}
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{
            display:"inline-flex", alignItems:"center", justifyContent:"center",
            width:64, height:64, borderRadius:"50%",
            background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.22)",
            marginBottom:18,
          }}>
            <Logo size={40} />
          </div>
          <h1 style={{
            fontFamily:"'Playfair Display',Georgia,serif",
            fontSize:23, fontWeight:700, color:"#fff", margin:"0 0 8px",
          }}>
            Document Management System
          </h1>
          <p style={{
            fontFamily:"'DM Sans','Inter',sans-serif",
            fontSize:11, color:"rgba(255,255,255,0.3)",
            letterSpacing:"2px", textTransform:"uppercase",
          }}>
            Srivriddhi Enterprise &nbsp;·&nbsp; Internal Access Only
          </p>
        </div>

        {/* Card */}
        <div style={{
          background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)",
          borderRadius:16, padding:"36px 32px", backdropFilter:"blur(12px)",
          animation: shake ? "shake 0.5s ease" : undefined,
        }}>

          {/* Username */}
          <div style={{ marginBottom:16 }}>
            <label style={{
              display:"block", marginBottom:6,
              fontFamily:"'DM Sans','Inter',sans-serif",
              fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.4)",
              textTransform:"uppercase", letterSpacing:"0.8px",
            }}>Username</label>
            <input
              ref={usernameRef}
              className="dms-input"
              type="text"
              autoComplete="username"
              placeholder="Enter your username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && attempt()}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: error ? 14 : 24 }}>
            <label style={{
              display:"block", marginBottom:6,
              fontFamily:"'DM Sans','Inter',sans-serif",
              fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.4)",
              textTransform:"uppercase", letterSpacing:"0.8px",
            }}>Password</label>
            <div className="pw-wrap">
              <input
                className="dms-input"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                style={{ paddingRight:52 }}
                onChange={e => { setPassword(e.target.value); setError(""); }}
                onKeyDown={e => e.key === "Enter" && attempt()}
              />
              <button className="pw-toggle" type="button" tabIndex={-1}
                onClick={() => setShowPw(v => !v)}>
                {showPw ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background:"rgba(220,38,38,0.1)", border:"1px solid rgba(220,38,38,0.22)",
              borderRadius:6, padding:"9px 12px", marginBottom:18,
              fontFamily:"'DM Sans','Inter',sans-serif", fontSize:12.5, color:"#FCA5A5",
              display:"flex", alignItems:"center", gap:8,
            }}>
              <span>⚠</span> {error}
            </div>
          )}

          {/* Submit */}
          <button className="dms-btn" onClick={attempt} disabled={loading}>
            {loading ? (
              <>
                <span style={{
                  display:"inline-block", width:14, height:14,
                  border:"2px solid rgba(0,0,0,0.25)", borderTopColor:"#000",
                  borderRadius:"50%", animation:"spinL 0.7s linear infinite",
                }} />
                Signing in…
              </>
            ) : "Sign In →"}
          </button>
        </div>

        <p style={{
          textAlign:"center", marginTop:20,
          fontFamily:"'DM Sans','Inter',sans-serif",
          fontSize:11, color:"rgba(255,255,255,0.13)",
        }}>
          Authorised personnel only. Unauthorised access is strictly prohibited.
        </p>
      </div>
    </div>
  );
}

/* ─── Authenticated DMS Shell ────────────────────────────────────────── */
function DMSApp({ onLogout }: { onLogout: () => void }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.title = "DMS — Srivriddhi Enterprise";
    return () => { document.title = "Srivriddhi Enterprise"; };
  }, []);

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9999,
      display:"flex", flexDirection:"column",
      background:"#F5F3EE",
    }}>
      <style>{`@keyframes spinL{to{transform:rotate(360deg)}}`}</style>

      {/* Top bar */}
      <div style={{
        display:"flex", alignItems:"center", gap:12,
        padding:"0 20px", height:48,
        background:"#111", flexShrink:0,
        borderBottom:"1px solid rgba(212,160,23,0.18)",
      }}>
        <Logo size={26} />
        <div>
          <div style={{
            fontFamily:"'DM Sans','Inter',sans-serif",
            fontSize:12, fontWeight:700,
            color:"#D4A017", letterSpacing:"2px", textTransform:"uppercase",
          }}>
            Document Management System
          </div>
          <div style={{
            fontFamily:"'DM Sans','Inter',sans-serif",
            fontSize:10, color:"rgba(255,255,255,0.28)", letterSpacing:"0.8px",
          }}>
            Srivriddhi Enterprise
          </div>
        </div>

        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:14 }}>
          <span style={{
            fontFamily:"'DM Sans','Inter',sans-serif",
            fontSize:11, color:"rgba(255,255,255,0.28)",
          }}>
            🔒 Secure Session
          </span>
          <button
            onClick={() => { sessionStorage.removeItem(SESSION_KEY); onLogout(); }}
            style={{
              background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)",
              color:"rgba(255,255,255,0.55)", borderRadius:6, padding:"5px 14px",
              fontSize:12, cursor:"pointer", fontFamily:"'DM Sans','Inter',sans-serif",
              transition:"all 0.15s",
            }}
            onMouseEnter={e => {
              const b = e.currentTarget;
              b.style.color = "#fff"; b.style.borderColor = "rgba(255,255,255,0.28)";
            }}
            onMouseLeave={e => {
              const b = e.currentTarget;
              b.style.color = "rgba(255,255,255,0.55)"; b.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Loading state */}
      {!loaded && (
        <div style={{
          flex:1, display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center", gap:16,
        }}>
          <div style={{
            width:34, height:34,
            border:"3px solid #EDD97A", borderTopColor:"#D4A017",
            borderRadius:"50%", animation:"spinL 0.8s linear infinite",
          }} />
          <span style={{
            fontFamily:"'DM Sans','Inter',sans-serif", fontSize:13, color:"#999",
          }}>
            Loading Document Management System…
          </span>
        </div>
      )}

      {/* DMS iframe — full remaining height */}
      <iframe
        src="/dms.html"
        style={{ flex:1, border:"none", width:"100%", display:loaded ? "block" : "none" }}
        onLoad={() => setLoaded(true)}
        title="Srivriddhi Document Management System"
      />
    </div>
  );
}

/* ─── Route Entry Point ──────────────────────────────────────────────── */
export function DMSPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "1"
  );
  return authed
    ? <DMSApp onLogout={() => setAuthed(false)} />
    : <LoginScreen onLogin={() => setAuthed(true)} />;
}
