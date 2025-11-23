import { useState } from "react";
import { auth, signInWithGoogle, sendPhoneCode } from "../firebase";

function LoginModal({ open, onClose, onLogin }) {
  const [mode, setMode] = useState("google"); // "google" | "phone"
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const stop = (e) => e.stopPropagation();

  const handleGoogle = async () => {
    setError("");
    try {
      const res = await signInWithGoogle();
      onLogin(res.user);
    } catch (e) {
      console.error(e);
      setError("Google login failed.");
    }
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const conf = await sendPhoneCode(phone);
      setConfirmation(conf);
    } catch (e) {
      console.error(e);
      setError("Failed to send code. Check phone number & Firebase settings.");
    } finally {
      setSending(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    if (!confirmation) return;
    setError("");
    setVerifying(true);
    try {
      const res = await confirmation.confirm(code);
      onLogin(res.user);
    } catch (e) {
      console.error(e);
      setError("Invalid code. Try again.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="login-backdrop" onClick={onClose}>
      <div className="login-modal" onClick={stop}>
        <button className="login-close" onClick={onClose}>
          ✕
        </button>

        <h2>Sign in to MP Optical Eyewear</h2>

        {/* TAB SWITCH */}
        <div className="login-tabs">
          <button
            className={mode === "google" ? "active" : ""}
            onClick={() => setMode("google")}
          >
            Google
          </button>
          <button
            className={mode === "phone" ? "active" : ""}
            onClick={() => setMode("phone")}
          >
            Phone number
          </button>
        </div>

        {error && <p className="login-error">{error}</p>}

        {/* GOOGLE LOGIN BUTTON */}
        {mode === "google" && (
          <button className="login-google" onClick={handleGoogle}>
            <img
              src="/icons/google.png"
              alt="Google"
              className="google-icon"
            />
            <span>Continue with Google</span>
          </button>
        )}

        {/* PHONE LOGIN */}
        {mode === "phone" && (
          <form className="login-form">
            {!confirmation ? (
              <>
                <label>
                  Phone number
                  <input
                    type="tel"
                    placeholder="+977 98XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
                <button
                  className="login-submit"
                  onClick={handleSendCode}
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send code"}
                </button>
              </>
            ) : (
              <>
                <label>
                  Code
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </label>
                <button
                  className="login-submit"
                  onClick={handleVerifyCode}
                  disabled={verifying}
                >
                  {verifying ? "Verifying..." : "Verify & Sign in"}
                </button>
              </>
            )}
          </form>
        )}

        <p className="login-note">
          By continuing, you agree to our Terms &amp; Privacy Policy.
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
