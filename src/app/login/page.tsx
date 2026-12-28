"use client";

import { useState, FormEvent } from "react";
import { Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";
import { buildWorkspaceUrl, getDisplayRootDomain } from "@/lib/veaveApi";

function getApiBase(): string {
  const handleTwoFactorSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!twoFactorState || !twoFactorCode.trim()) {
      setErrorMsg("Please enter your verification code.");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/auth/2fa/login/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          twoFactorToken: twoFactorState.twoFactorToken,
          code: twoFactorCode.trim(),
          method: twoFactorState.method,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.message || "Invalid verification code.");
        return;
      }

      completeLoginRedirect(data);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to verify 2FA code. Please try again.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api"
  ).replace(/\/+$/, "");
}

function getDefaultRouteForRole(role?: string): string {
  switch (role) {
    case "ADMIN":
      return "/admin-dashboard";
    case "DEPARTMENT_HEAD":
      return "/dept-head-dashboard";
    case "QC_MEMBER":
      return "/qc-dashboard";
    default:
      return "/dashboard";
  }
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [twoFactorState, setTwoFactorState] = useState<{
    twoFactorToken: string;
    method: string;
    availableMethods: string[];
    emailHint?: string;
  } | null>(null);
  const [twoFactorCode, setTwoFactorCode] = useState("");

  const rootDomain = getDisplayRootDomain();

  const completeLoginRedirect = (data: {
    accessToken?: string;
    refreshToken?: string;
    user?: {
      role?: string;
      companySlug?: string;
      company?: { slug?: string };
    };
    company?: { slug?: string };
    slug?: string;
    role?: string;
  }) => {
    const role = data?.user?.role || data?.role;
    if (role === "CLIENT") {
      setErrorMsg(
        "Access denied: Client portal is mobile app only. Web portal is for factory staff only."
      );
      return;
    }

    const slug =
      data?.user?.companySlug ||
      data?.user?.company?.slug ||
      data?.company?.slug ||
      data?.slug;

    if (!slug) {
      setErrorMsg("Workspace subdomain not found for this account.");
      return;
    }

    const targetRoute = getDefaultRouteForRole(role);
    const targetUrl = buildWorkspaceUrl(slug, targetRoute);
    if (data?.accessToken) {
      const payload = btoa(
        unescape(
          encodeURIComponent(
            JSON.stringify({
              accessToken: data.accessToken,
              refreshToken: data.refreshToken || null,
              user: data.user,
            })
          )
        )
      );
      window.location.href = `${targetUrl}#handoff=${encodeURIComponent(payload)}`;
    } else {
      window.location.href = targetUrl;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      setErrorMsg("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          platform: "WEB",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.message || "Incorrect email or password.");
        return;
      }

      if (data?.requiresTwoFactor && data?.twoFactorToken) {
        setTwoFactorState({
          twoFactorToken: data.twoFactorToken,
          method: data.defaultMethod || "totp",
          availableMethods: data.availableMethods || ["totp", "recovery"],
          emailHint: data.emailHint,
        });
        setTwoFactorCode("");
        return;
      }

      completeLoginRedirect(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unable to reach the authentication server. Please try again.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!twoFactorState || !twoFactorCode.trim()) {
      setErrorMsg("Please enter your verification code.");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/auth/2fa/login/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          twoFactorToken: twoFactorState.twoFactorToken,
          code: twoFactorCode.trim(),
          method: twoFactorState.method,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.message || "Invalid verification code.");
        return;
      }

      completeLoginRedirect(data);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to verify 2FA code. Please try again.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 py-10">
      {/* Brand Header */}
      <a
        href="/"
        className="flex items-center gap-2 mb-6 text-[#0F172A] hover:opacity-90 transition-opacity"
      >
        <div className="w-8 h-8 rounded-lg bg-[#1D63ED] flex items-center justify-center text-white font-bold text-base shadow-sm">
          V
        </div>
        <span className="text-xl font-bold tracking-tight">Veave.pk</span>
      </a>

      {/* Login Card */}
      <div className="w-full max-w-[400px] bg-white border border-[#E2E8F0] rounded-2xl shadow-sm p-7">
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold text-[#0F172A]">Sign in</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Sign in to your workspace
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {twoFactorState ? (
          <form onSubmit={handleTwoFactorSubmit} className="space-y-4">
            <p className="text-xs text-[#64748B] text-center">
              Enter the 6-digit authenticator code
              {twoFactorState.emailHint ? ` for ${twoFactorState.emailHint}` : ""}.
            </p>
            <div>
              <label
                htmlFor="twoFactorCode"
                className="block text-xs font-medium text-[#334155] mb-1.5"
              >
                {twoFactorState.method === "recovery"
                  ? "Recovery Code"
                  : "Verification Code"}
              </label>
              <input
                id="twoFactorCode"
                type="text"
                autoComplete="one-time-code"
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder={
                  twoFactorState.method === "recovery" ? "XXXX-XXXX" : "123456"
                }
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/15"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1D63ED] hover:bg-[#1554D1] disabled:opacity-60 text-white font-medium text-sm py-2.5 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify & Sign In"
              )}
            </button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setTwoFactorState(null);
                  setErrorMsg("");
                }}
                className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                Back to sign in
              </button>
              {twoFactorState.availableMethods.includes("recovery") && (
                <button
                  type="button"
                  onClick={() =>
                    setTwoFactorState((prev) =>
                      prev
                        ? {
                            ...prev,
                            method:
                              prev.method === "totp" ? "recovery" : "totp",
                          }
                        : null
                    )
                  }
                  className="text-[#1D63ED] hover:underline cursor-pointer"
                >
                  {twoFactorState.method === "totp"
                    ? "Use recovery code"
                    : "Use authenticator app"}
                </button>
              )}
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/15"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-[#334155] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 pr-10 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/15"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            <div className="mt-1.5 text-right">
              <a
                href="/contact"
                className="text-xs text-[#64748B] hover:text-[#1D63ED] transition-colors"
              >
                Forgot your password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1D63ED] hover:bg-[#1554D1] disabled:opacity-60 text-white font-medium text-sm py-2.5 transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
        )}

        <p className="mt-5 text-center text-xs text-[#64748B]">
          Need an account?{" "}
          <a
            href="/signup"
            className="font-semibold text-[#0F172A] hover:text-[#1D63ED] transition-colors"
          >
            Create one
          </a>
        </p>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center gap-4 text-xs text-[#94A3B8]">
        <a href="/terms" className="hover:text-[#64748B] transition-colors">
          Terms
        </a>
        <span>·</span>
        <a href="/privacy" className="hover:text-[#64748B] transition-colors">
          Privacy
        </a>
        <span>·</span>
        <span>{rootDomain}</span>
      </div>
    </div>
  );
}
