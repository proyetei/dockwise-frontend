"use client";

import { useEffect, useState } from "react";
import { GoogleLogin, googleLogout } from "@react-oauth/google";
import api, { auth, AuthResponse } from "@/lib/api";

export default function AuthButton() {
  const [user, setUser] = useState<AuthResponse | null>(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = auth.getToken();
    if (token) {
      try {
        // Decode the JWT payload (no verification needed client-side)
        const payload = JSON.parse(atob(token.split(".")[1]));
        const isExpired = payload.exp * 1000 < Date.now();
        if (isExpired) {
          auth.clearToken();
        } else {
          setUser({ token, email: payload.email, userId: payload.sub, expiresAt: new Date(payload.exp * 1000).toISOString() });
        }
      } catch {
        auth.clearToken();
      }
    }
  }, []);

  const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
    if (!credentialResponse.credential) return;
    try {
      const result = await api.googleLogin(credentialResponse.credential);
      setUser(result);
      window.dispatchEvent(new Event("authchange"));
    } catch (err) {
      console.error("Google sign-in failed:", err);
    }
  };

  const handleLogout = () => {
    googleLogout();
    api.logout();
    setUser(null);
    window.dispatchEvent(new Event("authchange"));
  };

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-200 hidden sm:block">
          {user.email}
        </span>
        <button
          onClick={handleLogout}
          className="text-sm px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => console.error("Google sign-in failed")}
      theme="filled_black"
      shape="pill"
      size="medium"
      text="signin_with"
    />
  );
}
