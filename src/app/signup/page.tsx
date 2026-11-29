"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Globe,
  Building2,
  CreditCard,
  Upload,
  Lock,
  AlertCircle,
  RefreshCw,
  MapPin,
  Eye,
  EyeOff,
  ShieldAlert,
  MailCheck,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Clock,
  X,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  fetchPublicPlans,
  checkSubdomainAvailability,
  sendOnboardingOtp,
  verifyOnboardingOtp,
  verifyOnboardingGoogle,
  startOnboarding,
  uploadOnboardingDocument,
  prepareOnboardingPaddleCheckout,
  completeOnboardingCheckout,
  fetchOnboardingStatus,
  buildWorkspaceUrl,
  getDisplayRootDomain,
  type CommercialPlan,
  type TrialConfiguration,
  type OnboardingDocumentEntry,
  type OnboardingApiError,
  type OperationTimings,
} from "@/lib/veaveApi";
import {
  formatMoneyFromMinor,
  previewLocalizedPrices,
  openTrialCheckout,
} from "@/lib/paddle";
import {
  GLOBAL_COUNTRIES,
  ALL_GLOBAL_CITIES,
  getCountryByCode,
  getCountryFlagUrl,
  detectCountryFromPhone,
  detectCountryFromLocation,
  detectBrowserCountryAndLocation,
} from "@/lib/globalCountries";
import {
  TERMS_OF_SERVICE_LAST_UPDATED,
  TERMS_OF_SERVICE_SECTIONS,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SECTIONS,
} from "@/lib/legalContent";

const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "695671038348-fog1sgjb5f38d59qr4vjf30lq8u6tv2s.apps.googleusercontent.com";

const COMMON_WEAK_PASSWORDS = [
  "password",
  "password123",
  "12345678",
  "123456789",
  "qwerty123",
  "admin123",
  "welcome123",
  "letmein123",
];

const CURRENT_YEAR = new Date().getFullYear();
const FOUNDED_YEAR_OPTIONS = Array.from(
  { length: CURRENT_YEAR - 1900 + 1 },
  (_, i) => String(CURRENT_YEAR - i)
);

const DEFAULT_PLANS: CommercialPlan[] = [
  {
    planId: "BASE",
    name: "Base",
    description: "Core CRM, storefront builder, order tracking, and financial records.",
    price: 29,
    annualPrice: 290,
    trialDays: 14,
    departmentsLimit: 4,
    usersLimit: 10,
    ordersLimit: 150,
    storageQuotaGb: 10,
    locationsLimit: 1,
    websitePagesLimit: 3,
    themesLimit: 2,
    popular: false,
    features: [
      "4 Production Departments",
      "Up to 10 Staff Accounts",
      "150 Active Orders & Full CRM",
      "10 GB Private Document Vault",
      "Storefront Builder (3 Pages)",
    ],
  },
  {
    planId: "PROFESSIONAL",
    name: "Professional",
    description: "Complete CRM, Calendar & Reviews integrations, and multi-line operations.",
    price: 79,
    annualPrice: 790,
    trialDays: 14,
    departmentsLimit: 12,
    usersLimit: 35,
    ordersLimit: 1000,
    storageQuotaGb: 50,
    locationsLimit: 3,
    websitePagesLimit: 5,
    themesLimit: 6,
    popular: true,
    features: [
      "12 Departments & 3 Locations",
      "Up to 35 Staff Accounts",
      "1,000 Active Orders & Quotes",
      "50 GB Private Document Vault",
      "Calendar, Video Meetings & Reviews",
    ],
  },
  {
    planId: "ENTERPRISE",
    name: "Enterprise",
    description: "Multi-site operations requiring custom domains, white-labeling, and SLAs.",
    price: 249,
    annualPrice: 2490,
    trialDays: 14,
    departmentsLimit: -1,
    usersLimit: -1,
    ordersLimit: -1,
    storageQuotaGb: 500,
    locationsLimit: 10,
    websitePagesLimit: -1,
    themesLimit: 20,
    popular: false,
    features: [
      "Unlimited Departments, Staff & Orders",
      "Up to 10 Business Locations",
      "500 GB Private Document Vault",
      "Custom Domain & White-Label",
      "All Storefront Themes & SLA",
    ],
  },
];

const STEPS = [
  { num: 1, title: "Personal details", icon: Lock },
  { num: 2, title: "OTP verification", icon: MailCheck },
  { num: 3, title: "Business & subdomain", icon: Building2 },
  { num: 4, title: "Vault & trial plan", icon: CreditCard },
];

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string; error?: string }) => void;
          }) => { requestAccessToken: () => void };
        };
      };
    };
  }
}

function OnboardingWizardContent() {
  const searchParams = useSearchParams();
  const initialPlan = (searchParams.get("plan") || "PROFESSIONAL").toUpperCase();
  const initialInterval =
    (searchParams.get("interval") || "MONTH").toUpperCase() === "YEAR" ? "YEAR" : "MONTH";
  const initialCountry = (searchParams.get("country") || "PK").toUpperCase();
  const initialCountryObj = getCountryByCode(initialCountry);

  const rootDomain = getDisplayRootDomain();

  const [step, setStep] = useState<number>(1);
  const [plans, setPlans] = useState<CommercialPlan[]>(DEFAULT_PLANS);
  const [trialConfig, setTrialConfig] = useState<TrialConfiguration>({
    durationDays: 14,
    maxUsers: 2,
    maxDepartments: 2,
    maxOrders: 5,
    storageMb: 250,
  });
  const [interval, setIntervalMode] = useState<"MONTH" | "YEAR">(initialInterval);
  const [paddlePrices, setPaddlePrices] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    ownerName: "",
    ownerEmail: "",
    password: "",
    agreedToTerms: false,
    phoneCountryCode: initialCountryObj.code,
    phoneLocal: "",
    companyName: "",
    desiredSlug: "",
    slugTouched: false,
    companyType: "Apparel & Garment Manufacturing",
    employeesCount: 25,
    countryCode: initialCountryObj.code,
    location: initialCountryObj.defaultCity,
    foundedDate: "2020",
    address: "",
    taxId: "",
    exportLicenseNo: "",
    chamberRegNo: "",
    selectedPlanCode: ["BASE", "PROFESSIONAL", "ENTERPRISE"].includes(initialPlan)
      ? initialPlan
      : "PROFESSIONAL",
    notes: "",
  });

  // Per-field inline error map + password validation highlight trigger
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [emailAlreadyInUseSlug, setEmailAlreadyInUseSlug] = useState<string>("");
  const [passwordTouchedOnSubmit, setPasswordTouchedOnSubmit] = useState<boolean>(false);

  // Country flag dropdown state
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState<boolean>(false);
  const [phoneSearch, setPhoneSearch] = useState<string>("");
  const phoneDropdownRef = useRef<HTMLDivElement | null>(null);

  // Terms of Service & Privacy Policy modal state
  const [legalModal, setLegalModal] = useState<"terms" | "privacy" | null>(null);

  // Operation timing telemetry
  const [lastTiming, setLastTiming] = useState<{
    label: string;
    totalMs: number;
    clientMs: number;
    breakdown?: Record<string, number>;
  } | null>(null);

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authMethod, setAuthMethod] = useState<"EMAIL_OTP" | "GOOGLE">("EMAIL_OTP");
  const [otpChallengeToken, setOtpChallengeToken] = useState<string>("");
  const [verificationToken, setVerificationToken] = useState<string>("");
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [devOtpHint, setDevOtpHint] = useState<string>("");
  const [otpJustVerified, setOtpJustVerified] = useState<boolean>(false);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [phoneRecognizedLabel, setPhoneRecognizedLabel] = useState<string>("");
  const [locationRecognizedLabel, setLocationRecognizedLabel] = useState<string>("");
  const [detectingLocation, setDetectingLocation] = useState<boolean>(false);

  const [slugState, setSlugState] = useState<{
    checking: boolean;
    available: boolean | null;
    reason?: string;
  }>({ checking: false, available: null });

  const [accessToken, setAccessToken] = useState<string>("");
  const [subdomainDirectlyCreated, setSubdomainDirectlyCreated] = useState<boolean | null>(null);
  const [pendingAdminApproval, setPendingAdminApproval] = useState<{
    required: boolean;
    missingFields: string[];
    message: string;
  } | null>(null);

  const [uploadedDocs, setUploadedDocs] = useState<OnboardingDocumentEntry[]>([]);
  const [docCategory, setDocCategory] = useState<string>("Trade License");
  const [issuedDate, setIssuedDate] = useState<string>("");
  const [expiryDate, setExpiryDate] = useState<string>("");
  const [uploadingDoc, setUploadingDoc] = useState<boolean>(false);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [googleLoading, setGoogleLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [infoMsg, setInfoMsg] = useState<string>("");
  const [checkoutPolling, setCheckoutPolling] = useState<boolean>(false);
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(false);

  // Close custom country dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (ev: MouseEvent) => {
      if (
        phoneDropdownRef.current &&
        !phoneDropdownRef.current.contains(ev.target as Node)
      ) {
        setPhoneDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Load Google Identity Services SDK for "Continue with Google"
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.getElementById("google-gsi-sdk")) return;
    const script = document.createElement("script");
    script.id = "google-gsi-sdk";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }, []);

  // Auto-detect browser country, phone dial code & city on initial mount
  useEffect(() => {
    if (searchParams.get("country")) return;
    let active = true;
    detectBrowserCountryAndLocation().then(({ country, city }) => {
      if (!active) return;
      setForm((prev) => ({
        ...prev,
        countryCode: country.code,
        phoneCountryCode: country.code,
        location: city,
      }));
      setLocationRecognizedLabel(`Auto-detected: ${city}`);
    });
    return () => {
      active = false;
    };
  }, [searchParams]);

  // Fetch live plans from backend
  useEffect(() => {
    let active = true;
    fetchPublicPlans().then((res) => {
      if (!active || !res) return;
      if (res.plans.length > 0) setPlans(res.plans);
      if (res.trialConfig) setTrialConfig(res.trialConfig);
    });
    return () => {
      active = false;
    };
  }, []);

  // Fetch localized PricePreview
  useEffect(() => {
    let active = true;
    const priceIds = plans
      .flatMap((p) => [
        p.activeMonthlyPrice?.externalPriceId || "",
        p.activeYearlyPrice?.externalPriceId || "",
      ])
      .filter(Boolean);
    if (priceIds.length > 0) {
      previewLocalizedPrices(priceIds, form.countryCode).then((map) => {
        if (active) setPaddlePrices(map);
      });
    }
    return () => {
      active = false;
    };
  }, [plans, form.countryCode]);

  // Debounced subdomain availability check
  useEffect(() => {
    const clean = form.desiredSlug.trim().toLowerCase();
    if (!clean || clean.length < 3) {
      setSlugState({ checking: false, available: null });
      return;
    }
    setSlugState((prev) => ({ ...prev, checking: true }));
    const timer = setTimeout(() => {
      checkSubdomainAvailability(clean).then((res) => {
        setSlugState({
          checking: false,
          available: res.available,
          reason: res.reason,
        });
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [form.desiredSlug]);

  // Listen for checkout.completed & checkout.error events
  useEffect(() => {
    const handleCheckoutCompleted = async (e: Event) => {
      const customEvt = e as CustomEvent;
      const evtDetail = customEvt?.detail as {
        data?: { transaction_id?: string; id?: string };
        transaction_id?: string;
      };
      const transactionId =
        evtDetail?.data?.transaction_id ||
        evtDetail?.transaction_id ||
        evtDetail?.data?.id ||
        "";

      if (!accessToken) {
        setOnboardingComplete(true);
        return;
      }

      setCheckoutPolling(true);
      try {
        await completeOnboardingCheckout(accessToken, {
          transactionId,
          planCode: form.selectedPlanCode,
          interval,
        });
        setCheckoutPolling(false);
        setOnboardingComplete(true);
        return;
      } catch {
        // Fallback to status polling
      }

      let attempts = 0;
      const timer = setInterval(async () => {
        attempts += 1;
        const statusRes = await fetchOnboardingStatus(accessToken);
        const subStatus = statusRes?.entitlements?.subscriptionStatus;
        if (subStatus === "TRIALING" || subStatus === "ACTIVE" || attempts >= 8) {
          clearInterval(timer);
          setCheckoutPolling(false);
          setOnboardingComplete(true);
        }
      }, 1500);
    };

    const handleCheckoutClosed = () => {
      setSubmitting(false);
    };

    const handleCheckoutError = (e: Event) => {
      const customEvt = e as CustomEvent;
      const detail = customEvt?.detail as { detail?: string };
      setSubmitting(false);
      setErrorMsg(
        detail?.detail ||
          "Could not open the trial card authorization dialog. You can open your free trial workspace directly below."
      );
    };

    window.addEventListener("veave:paddle-checkout-completed", handleCheckoutCompleted);
    window.addEventListener("veave:paddle-checkout-closed", handleCheckoutClosed);
    window.addEventListener("veave:paddle-checkout-error", handleCheckoutError);
    return () => {
      window.removeEventListener("veave:paddle-checkout-completed", handleCheckoutCompleted);
      window.removeEventListener("veave:paddle-checkout-closed", handleCheckoutClosed);
      window.removeEventListener("veave:paddle-checkout-error", handleCheckoutError);
    };
  }, [accessToken, form.selectedPlanCode, interval]);

  // Live Password Requirements
  const pwHasMinLength = form.password.length >= 8;
  const pwNotCommon =
    form.password.length >= 8 &&
    !COMMON_WEAK_PASSWORDS.includes(form.password.toLowerCase()) &&
    !/^(.)\1+$/.test(form.password);
  const pwDoesNotContainIdentity = (() => {
    if (form.password.length < 3) return false;
    const lowerPw = form.password.toLowerCase();
    const nameParts = form.ownerName
      .toLowerCase()
      .split(/\s+/)
      .filter((p) => p.length >= 3);
    const emailLocal = (form.ownerEmail.split("@")[0] || "").toLowerCase();
    for (const part of nameParts) {
      if (lowerPw.includes(part)) return false;
    }
    if (emailLocal.length >= 3 && lowerPw.includes(emailLocal)) return false;
    return true;
  })();

  const selectedPhoneCountry = getCountryByCode(form.phoneCountryCode);
  const fullFormattedPhone = (() => {
    const cleanLocal = form.phoneLocal.trim();
    if (!cleanLocal) return selectedPhoneCountry.dialCode;
    if (cleanLocal.startsWith("+")) return cleanLocal;
    return `${selectedPhoneCountry.dialCode} ${cleanLocal.replace(/^0+/, "")}`;
  })();

  const clearFieldError = (fieldName: string) => {
    setFieldErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
    if (fieldName === "ownerEmail") {
      setEmailAlreadyInUseSlug("");
    }
  };

  const recordTiming = (label: string, timings?: OperationTimings) => {
    if (!timings) return;
    setLastTiming({
      label,
      totalMs: timings.totalMs ?? timings.clientMs ?? 0,
      clientMs: timings.clientMs ?? timings.totalMs ?? 0,
      breakdown: timings.breakdown,
    });
  };

  const updateField = (name: string, value: string | number | boolean) => {
    setErrorMsg("");
    clearFieldError(name);
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "companyName" && !prev.slugTouched) {
        next.desiredSlug = String(value)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 40);
        clearFieldError("desiredSlug");
      }
      if (name === "desiredSlug") {
        next.slugTouched = true;
        next.desiredSlug = String(value)
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, "")
          .slice(0, 40);
      }
      if (name === "countryCode") {
        const matched = getCountryByCode(String(value));
        next.location = matched.defaultCity;
        next.phoneCountryCode = matched.code;
        setLocationRecognizedLabel(`Country selected: ${matched.name}`);
      }
      return next;
    });
  };

  // Global Phone Selector & Auto-Recognition Handler
  const handlePhoneInput = (raw: string) => {
    setErrorMsg("");
    clearFieldError("phone");
    const trimmed = raw.trim();

    // If user typed or pasted a full international number (+92315..., 0044..., 0315...)
    const detected = detectCountryFromPhone(trimmed);
    if (detected) {
      setPhoneRecognizedLabel(`Auto-recognized: ${detected.name} (${detected.dialCode})`);
      let localPart = raw;
      if (trimmed.startsWith(detected.dialCode)) {
        localPart = trimmed.slice(detected.dialCode.length).trim();
      } else if (trimmed.startsWith("00" + detected.dialCode.slice(1))) {
        localPart = trimmed.slice(detected.dialCode.length + 1).trim();
      }
      setForm((prev) => ({
        ...prev,
        phoneLocal: localPart,
        phoneCountryCode: detected.code,
        countryCode: detected.code,
        location:
          prev.location === getCountryByCode(prev.countryCode).defaultCity
            ? detected.defaultCity
            : prev.location,
      }));
    } else {
      setForm((prev) => ({ ...prev, phoneLocal: raw }));
    }
  };

  const handlePhoneCountrySelect = (newCode: string) => {
    const country = getCountryByCode(newCode);
    setPhoneRecognizedLabel(`Selected: ${country.name} (${country.dialCode})`);
    setPhoneDropdownOpen(false);
    setPhoneSearch("");
    clearFieldError("phone");
    setForm((prev) => ({
      ...prev,
      phoneCountryCode: country.code,
      countryCode: country.code,
      location:
        prev.location === getCountryByCode(prev.countryCode).defaultCity
          ? country.defaultCity
          : prev.location,
    }));
  };

  // Global Location Selector & Auto-Recognition Handler
  const handleLocationInput = (rawLoc: string) => {
    setErrorMsg("");
    clearFieldError("location");
    const detected = detectCountryFromLocation(rawLoc);
    if (detected) {
      setLocationRecognizedLabel(`Auto-recognized country: ${detected.name}`);
      setForm((prev) => ({
        ...prev,
        location: rawLoc,
        countryCode: detected.code,
        phoneCountryCode: detected.code,
      }));
    } else {
      setForm((prev) => ({ ...prev, location: rawLoc }));
    }
  };

  const handleAutoDetectLocationClick = async () => {
    setDetectingLocation(true);
    clearFieldError("location");
    try {
      const { country, city } = await detectBrowserCountryAndLocation();
      setForm((prev) => ({
        ...prev,
        countryCode: country.code,
        phoneCountryCode: country.code,
        location: city,
      }));
      setLocationRecognizedLabel(`Detected: ${city}`);
    } finally {
      setDetectingLocation(false);
    }
  };

  // STEP 1 Option A: "Continue with Google"
  const handleContinueWithGoogle = () => {
    setErrorMsg("");
    setInfoMsg("");
    setFieldErrors({});
    const oauth2 = window.google?.accounts?.oauth2;
    if (!oauth2) {
      setErrorMsg("Google Sign-In is still loading. Please try again in a moment or sign up with email.");
      return;
    }

    setGoogleLoading(true);
    try {
      const tokenClient = oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email profile",
        callback: async (response) => {
          if (response.error || !response.access_token) {
            setGoogleLoading(false);
            return;
          }
          try {
            const verified = await verifyOnboardingGoogle({
              accessToken: response.access_token,
            });
            recordTiming("Google Verify", verified.timings);
            setAuthMethod("GOOGLE");
            setVerificationToken(verified.verificationToken);
            setForm((prev) => ({
              ...prev,
              ownerName: verified.ownerName || prev.ownerName,
              ownerEmail: verified.ownerEmail || prev.ownerEmail,
              agreedToTerms: true,
            }));
            // Transition directly to Step 3 without persistent "Verified: email" banner
            setInfoMsg("");
            setStep(3);
          } catch (err: unknown) {
            const apiErr = err as OnboardingApiError;
            recordTiming("Google Verify", apiErr?.timings);
            if (apiErr?.field) {
              setFieldErrors({ [apiErr.field]: apiErr.message });
              if (apiErr.workspaceSlug) setEmailAlreadyInUseSlug(apiErr.workspaceSlug);
            } else {
              setErrorMsg(
                err instanceof Error ? err.message : "Could not verify Google account."
              );
            }
          } finally {
            setGoogleLoading(false);
          }
        },
      });
      tokenClient.requestAccessToken();
    } catch {
      setGoogleLoading(false);
      setErrorMsg("Could not launch Google Sign-In popup. Please use email signup below.");
    }
  };

  // STEP 1 Option B: Validate Every Field Inline -> Check Email & Send 6-Digit OTP Code
  const handleStep1SendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setPasswordTouchedOnSubmit(true);

    const nextErrors: Record<string, string> = {};
    if (!form.ownerName.trim() || form.ownerName.trim().length < 2) {
      nextErrors.ownerName = "Please enter your full name.";
    }
    const cleanEmail = form.ownerEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.ownerEmail = "Please enter a valid work email address.";
    }
    const phoneDigits = form.phoneLocal.replace(/\D/g, "");
    if (phoneDigits.length < 6) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!pwHasMinLength) {
      nextErrors.password = "Password must be at least 8 characters long.";
    } else if (!pwNotCommon) {
      nextErrors.password = "Please choose a stronger, less common password.";
    } else if (!pwDoesNotContainIdentity) {
      nextErrors.password = "Password cannot include your name or email address.";
    }
    if (!form.agreedToTerms) {
      nextErrors.agreedToTerms =
        "Please accept the Terms of Service and Privacy Policy to continue.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await sendOnboardingOtp({
        ownerName: form.ownerName.trim(),
        ownerEmail: cleanEmail,
        phone: fullFormattedPhone,
      });
      recordTiming("Send OTP Email", res.timings);
      setOtpChallengeToken(res.otpChallengeToken);
      setOtpDigits(["", "", "", "", "", ""]);
      setOtpJustVerified(false);
      if (res.devOtpCode) {
        setDevOtpHint(res.devOtpCode);
      } else {
        setDevOtpHint("");
      }
      setInfoMsg("");
      setStep(2);
    } catch (err: unknown) {
      const apiErr = err as OnboardingApiError;
      recordTiming("Send OTP Email", apiErr?.timings);
      if (apiErr?.field) {
        setFieldErrors({ [apiErr.field]: apiErr.message });
        if (apiErr.workspaceSlug) {
          setEmailAlreadyInUseSlug(apiErr.workspaceSlug);
        }
      } else {
        setErrorMsg(err instanceof Error ? err.message : "Could not send verification code.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  // STEP 2: 6-Digit OTP Input Handlers & Verification
  const handleOtpDigitChange = (index: number, rawVal: string) => {
    setErrorMsg("");
    clearFieldError("otp");
    const digitsOnly = rawVal.replace(/\D/g, "");
    if (digitsOnly.length > 1) {
      const chars = digitsOnly.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      for (let i = 0; i < 6; i++) {
        next[i] = chars[i] || "";
      }
      setOtpDigits(next);
      const focusIdx = Math.min(digitsOnly.length, 5);
      otpInputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = digitsOnly;
    setOtpDigits(next);
    if (digitsOnly && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleStep2VerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    clearFieldError("otp");
    const code = otpDigits.join("");
    if (code.length !== 6) {
      setFieldErrors({ otp: "Please enter all 6 digits of your verification code." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await verifyOnboardingOtp({
        ownerEmail: form.ownerEmail.trim(),
        otp: code,
        otpChallengeToken,
        ownerName: form.ownerName.trim(),
        phone: fullFormattedPhone,
      });
      recordTiming("Verify OTP", res.timings);
      setAuthMethod("EMAIL_OTP");
      setVerificationToken(res.verificationToken);
      // Show brief confirmation on Step 2 right when OTP is verified, then move to Step 3 cleanly
      setOtpJustVerified(true);
      setTimeout(() => {
        setOtpJustVerified(false);
        setInfoMsg("");
        setStep(3);
      }, 450);
    } catch (err: unknown) {
      const apiErr = err as OnboardingApiError;
      recordTiming("Verify OTP", apiErr?.timings);
      setFieldErrors({
        otp: err instanceof Error ? err.message : "Invalid verification code.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setErrorMsg("");
    clearFieldError("otp");
    setSubmitting(true);
    try {
      const res = await sendOnboardingOtp({
        ownerName: form.ownerName.trim(),
        ownerEmail: form.ownerEmail.trim(),
        phone: fullFormattedPhone,
      });
      recordTiming("Resend OTP Email", res.timings);
      setOtpChallengeToken(res.otpChallengeToken);
      setOtpDigits(["", "", "", "", "", ""]);
      if (res.devOtpCode) setDevOtpHint(res.devOtpCode);
      setInfoMsg(`A new 6-digit code was sent to ${form.ownerEmail}.`);
    } catch (err: unknown) {
      const apiErr = err as OnboardingApiError;
      recordTiming("Resend OTP Email", apiErr?.timings);
      setFieldErrors({
        otp: err instanceof Error ? err.message : "Could not resend code.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // STEP 3: Submit Business Details -> Create Free Account & Check if Subdomain is Directly Created or Queued for Admin Approval
  const handleStep3BusinessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setPendingAdminApproval(null);

    const nextErrors: Record<string, string> = {};
    if (!form.companyName.trim() || form.companyName.trim().length < 2) {
      nextErrors.companyName = "Please enter your business or company name.";
    }
    if (!form.desiredSlug.trim() || form.desiredSlug.trim().length < 3) {
      nextErrors.desiredSlug = "Workspace subdomain must be at least 3 characters.";
    } else if (slugState.available === false) {
      nextErrors.desiredSlug = slugState.reason || "That subdomain is already taken.";
    }
    if (!Number(form.employeesCount) || Number(form.employeesCount) < 1) {
      nextErrors.employeesCount = "Please enter at least 1 employee.";
    }
    if (!form.location.trim() || form.location.trim().length < 2) {
      nextErrors.location = "Please enter your business city and country.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const res = await startOnboarding({
        verificationToken,
        authMethod,
        companyName: form.companyName.trim(),
        desiredSlug: form.desiredSlug.trim(),
        ownerName: form.ownerName.trim(),
        ownerEmail: form.ownerEmail.trim(),
        password: form.password,
        phone: fullFormattedPhone,
        location: form.location.trim(),
        countryCode: form.countryCode,
        companyType: form.companyType,
        employeesCount: Number(form.employeesCount) || 1,
        foundedDate: form.foundedDate.trim(),
        address: form.address.trim(),
        taxId: form.taxId.trim(),
        exportLicenseNo: form.exportLicenseNo.trim(),
        chamberRegNo: form.chamberRegNo.trim(),
        selectedPlanCode: form.selectedPlanCode,
        selectedInterval: interval,
        notes: form.notes.trim(),
      });
      recordTiming("Create Account & Subdomain", res?.timings);

      const slugCheck = await checkSubdomainAvailability(form.desiredSlug.trim());
      const isDirectlyCreated =
        Boolean(res?.subdomainDirectlyCreated) || slugCheck.available === false;

      if (res?.requiresAdminApproval || !isDirectlyCreated) {
        setSubdomainDirectlyCreated(false);
        setPendingAdminApproval({
          required: true,
          missingFields: res?.completeness?.missingFields || [
            "Business address or tax/registration identifier",
          ],
          message:
            res?.message ||
            "Because some business verification details are incomplete, your workspace subdomain was not created directly and has been queued for Super Admin approval.",
        });
        return;
      }

      setSubdomainDirectlyCreated(true);
      if (res?.accessToken) {
        setAccessToken(res.accessToken);
      }
      if (Array.isArray(res?.company?.onboardingDocuments)) {
        setUploadedDocs(res.company.onboardingDocuments);
      }
      setInfoMsg("");
      setStep(4);
    } catch (err: unknown) {
      const apiErr = err as OnboardingApiError;
      recordTiming("Create Account & Subdomain", apiErr?.timings);
      if (apiErr?.field) {
        setFieldErrors({ [apiErr.field]: apiErr.message });
      } else {
        setErrorMsg(err instanceof Error ? err.message : "Could not create business account.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !accessToken) return;
    setErrorMsg("");
    setUploadingDoc(true);
    try {
      for (const file of files) {
        const res = await uploadOnboardingDocument(
          accessToken,
          file,
          docCategory,
          issuedDate,
          expiryDate
        );
        if (Array.isArray(res?.onboardingDocuments)) {
          setUploadedDocs(res.onboardingDocuments);
        }
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to upload document.");
    } finally {
      setUploadingDoc(false);
      e.target.value = "";
    }
  };

  const handleStartPaddleCheckout = async () => {
    if (!accessToken) {
      setErrorMsg("Workspace session missing. Please complete Step 3 first.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);
    const t0 = performance.now();
    try {
      const prep = await prepareOnboardingPaddleCheckout(accessToken, {
        planCode: form.selectedPlanCode,
        interval,
      });
      const clientMs = Math.round(performance.now() - t0);
      recordTiming("Prepare Trial Checkout", { totalMs: clientMs, clientMs });

      if (!prep?.externalPriceId) {
        throw new Error(
          prep?.message ||
            "This plan price is not synced yet. You can open your free trial workspace directly below."
        );
      }

      await openTrialCheckout({
        externalPriceId: prep.externalPriceId,
        customerEmail: prep.customerEmail || form.ownerEmail.trim(),
        countryCode: form.countryCode,
        customData: prep.customData,
        environment: prep.environment,
        clientToken: prep.clientToken,
        theme: "light",
      });
    } catch (err: unknown) {
      setSubmitting(false);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not open trial checkout. You can continue directly into your workspace."
      );
    }
  };

  const getPlanPriceDisplay = (plan: CommercialPlan) => {
    const priceRecord = interval === "YEAR" ? plan.activeYearlyPrice : plan.activeMonthlyPrice;
    const extId = priceRecord?.externalPriceId || "";
    const override = (priceRecord?.overrides || []).find(
      (o) => o.countryCode === form.countryCode
    );

    if (extId && paddlePrices[extId]) {
      return {
        formatted: paddlePrices[extId],
        globalFormatted: priceRecord
          ? formatMoneyFromMinor(priceRecord.amountMinor, priceRecord.currency)
          : `$${interval === "YEAR" ? plan.annualPrice : plan.price}`,
        hasDiscount: Boolean(override),
      };
    }

    if (override) {
      return {
        formatted: formatMoneyFromMinor(override.amountMinor, override.currency),
        globalFormatted: formatMoneyFromMinor(
          priceRecord?.amountMinor || 0,
          priceRecord?.currency || "USD"
        ),
        hasDiscount: true,
      };
    }

    if (priceRecord?.amountMinor) {
      const f = formatMoneyFromMinor(priceRecord.amountMinor, priceRecord.currency);
      return { formatted: f, globalFormatted: f, hasDiscount: false };
    }

    const fallback = `$${interval === "YEAR" ? plan.annualPrice : plan.price}`;
    return { formatted: fallback, globalFormatted: fallback, hasDiscount: false };
  };

  const workspaceLoginUrl = buildWorkspaceUrl(
    form.desiredSlug || "workspace",
    `/login?email=${encodeURIComponent(form.ownerEmail)}`
  );
  const workspaceBillingUrl = buildWorkspaceUrl(
    form.desiredSlug || "workspace",
    "/settings?tab=billing"
  );

  const filteredCountries = GLOBAL_COUNTRIES.filter((c) => {
    const q = phoneSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.dialCode.includes(q)
    );
  });

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Global City Autocomplete Datalist */}
      <datalist id="global-city-options">
        {ALL_GLOBAL_CITIES.map((c) => (
          <option key={c.label} value={c.label} />
        ))}
      </datalist>

      {/* 4-Step Progress Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STEPS.map((s) => {
          const isCurrent = step === s.num && !onboardingComplete && !pendingAdminApproval;
          const isDone = step > s.num || onboardingComplete;
          return (
            <div
              key={s.num}
              className={`rounded-xl border p-3.5 flex items-center gap-3 transition-colors ${
                isCurrent
                  ? "border-[#0e6bfd] bg-[#0e2230] text-white"
                  : isDone
                    ? "border-[#16a34a]/30 bg-white text-[#132938]"
                    : "border-[#e2e9ef] bg-white text-[#556d7d]"
              }`}
            >
              <div
                className={`flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs tabular-nums ${
                  isCurrent
                    ? "bg-[#0e6bfd] text-white"
                    : isDone
                      ? "bg-[#e4f3ea] text-[#16a34a]"
                      : "bg-[#f4f7fa] text-[#556d7d]"
                }`}
              >
                {isDone ? <Check className="size-3.5 stroke-[2]" /> : s.num}
              </div>
              <div className="min-w-0">
                <div
                  className={`font-mono text-[10px] ${
                    isCurrent ? "text-[#9cc4ff]" : "text-[#556d7d]"
                  }`}
                >
                  Step 0{s.num}
                </div>
                <div className="text-xs font-medium truncate">{s.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Operation Timing Telemetry Bar */}
      {lastTiming && (
        <div className="mx-auto max-w-xl rounded-lg border border-[#d5dfe7] bg-white px-3.5 py-2 font-mono text-[11px] text-[#556d7d] flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[#132938]">
            <Clock className="size-3.5 text-[#0e6bfd]" />
            <span>Last operation: {lastTiming.label}</span>
          </div>
          <div className="tabular-nums text-[#0e6bfd]">
            Server: {lastTiming.totalMs}ms · Round-trip: {lastTiming.clientMs}ms
            {lastTiming.breakdown
              ? ` (${Object.entries(lastTiming.breakdown)
                  .map(([k, v]) => `${k.replace(/Ms$/, "")}: ${v}ms`)
                  .join(" · ")})`
              : ""}
          </div>
        </div>
      )}

      {/* Global Error & Info Alerts */}
      {errorMsg && (
        <div className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-start gap-2.5">
          <AlertCircle className="size-4 stroke-[1.5] text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">{errorMsg}</div>
        </div>
      )}

      {infoMsg && !errorMsg && step === 2 && (
        <div className="mx-auto max-w-xl rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 flex items-start gap-2.5">
          <CheckCircle2 className="size-4 stroke-[1.5] text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">{infoMsg}</div>
        </div>
      )}

      {/* Subdomain Check Outcome: Incomplete Details -> Pending Super Admin Approval Screen */}
      {pendingAdminApproval && (
        <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-white p-8 sm:p-10 space-y-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
              <ShieldAlert className="size-6 stroke-[1.5]" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                Subdomain Check: Not Directly Created · Pending Admin Approval
              </span>
              <h2 className="text-2xl font-semibold text-[#132938]">
                Your account request is queued for Super Admin approval
              </h2>
              <p className="text-sm text-[#556d7d] leading-relaxed">
                {pendingAdminApproval.message}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e9ef] bg-[#f8fafc] p-5 space-y-3 text-xs">
            <div className="font-semibold text-[#132938]">
              Incomplete business verification details detected:
            </div>
            <ul className="space-y-1.5 text-[#556d7d]">
              {pendingAdminApproval.missingFields.map((field) => (
                <li key={field} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-amber-500" />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#e2e9ef] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#556d7d]">
              <span>Requested subdomain: {form.desiredSlug}.{rootDomain}</span>
              <span>Account email: {form.ownerEmail}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPendingAdminApproval(null)}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-5 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="size-4 stroke-[1.5]" />
              <span>Complete missing details now for instant subdomain creation</span>
            </button>

            <a
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#d5dfe7] bg-white hover:bg-[#f4f7fa] px-5 text-xs sm:text-sm font-medium text-[#132938] transition-colors"
            >
              <span>Wait for Admin email approval</span>
            </a>
          </div>
        </div>
      )}

      {/* Trial Confirmation Polling State */}
      {checkoutPolling && (
        <div className="rounded-2xl border border-[#e3eaef] bg-white p-10 text-center space-y-4">
          <RefreshCw className="size-8 stroke-[1.5] text-[#0e6bfd] animate-spin mx-auto" />
          <h2 className="text-xl font-medium text-[#16303f]">
            Activating your 14-day trial workspace
          </h2>
          <p className="text-sm text-[#587080] max-w-md mx-auto">
            Your $0.00 card authorization succeeded. Unlocking your isolated workspace at{" "}
            <span className="font-mono text-[#16303f]">
              {form.desiredSlug}.{rootDomain}
            </span>
            ...
          </p>
        </div>
      )}

      {/* Final Completion Screen */}
      {!checkoutPolling && !pendingAdminApproval && onboardingComplete && (
        <div className="rounded-2xl border border-[#e3eaef] bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="size-12 rounded-xl bg-[#e4f3ea] text-[#16a34a] flex items-center justify-center mx-auto">
            <Check className="size-6 stroke-[1.5]" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f3ea] px-3 py-1 font-mono text-xs font-medium text-[#16a34a]">
              Subdomain Directly Created &amp; Verified
            </span>
            <h2 className="text-2xl font-semibold text-[#132938]">
              {form.companyName} is live on Veave
            </h2>
            <p className="text-sm text-[#556d7d] max-w-lg mx-auto leading-relaxed">
              Your isolated workspace at{" "}
              <strong className="font-mono text-[#132938]">
                https://{form.desiredSlug}.{rootDomain}
              </strong>{" "}
              has been provisioned under the <strong>{form.selectedPlanCode}</strong> plan.
            </p>
          </div>

          <div className="max-w-md mx-auto rounded-xl border border-[#e2e9ef] bg-[#f8fafc] p-4 text-left space-y-2 text-xs text-[#556d7d]">
            <div className="flex justify-between">
              <span>Subdomain status</span>
              <span className="font-mono text-[#16a34a]">Directly created · Active</span>
            </div>
            <div className="flex justify-between">
              <span>Workspace URL</span>
              <span className="font-mono text-[#132938]">
                {form.desiredSlug}.{rootDomain}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Administrator</span>
              <span className="font-mono text-[#132938]">{form.ownerEmail}</span>
            </div>
            <div className="flex justify-between">
              <span>Private Document Vault</span>
              <span className="font-mono text-[#132938] tabular-nums">
                {uploadedDocs.length} documents stored
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={workspaceLoginUrl}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-6 text-sm font-medium text-white transition-colors"
            >
              <span>Open your workspace portal</span>
              <ArrowRight className="size-4 stroke-[1.5]" />
            </a>
            <a
              href={workspaceBillingUrl}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#dbe4ea] bg-white hover:bg-[#f3f6f8] px-5 text-sm font-medium text-[#16303f] transition-colors"
            >
              <span>Manage subscription &amp; billing</span>
            </a>
          </div>
        </div>
      )}

      {/* STEP 1: Personal Details & Continue with Google */}
      {!checkoutPolling && !pendingAdminApproval && !onboardingComplete && step === 1 && (
        <div className="mx-auto w-full max-w-[480px] rounded-2xl border border-[#e2e9ef] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(19,41,56,0.06)] space-y-6">
          <div className="text-center space-y-2">
            <a href="/" className="inline-block mb-1">
              <Image
                src="/assets/veave/brand/veave-lockup-primary.svg"
                alt="Veave"
                width={126}
                height={28}
                className="h-7 w-auto mx-auto object-contain"
              />
            </a>
            <h2 className="text-2xl font-semibold tracking-tight text-[#132938]">
              Create your Veave account
            </h2>
            <p className="text-xs sm:text-sm text-[#556d7d]">
              Start with a free trial. Business &amp; billing setup follows verification.
            </p>
          </div>

          {/* Continue with Google Button */}
          <button
            type="button"
            onClick={handleContinueWithGoogle}
            disabled={googleLoading || submitting}
            className="w-full h-11 rounded-lg border border-[#d5dfe7] bg-white hover:bg-[#f8fafc] text-[#132938] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
          >
            {googleLoading ? (
              <Loader2 className="size-4 animate-spin text-[#0e6bfd]" />
            ) : (
              <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            )}
            <span>{googleLoading ? "Connecting to Google..." : "Continue with Google"}</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#e2e9ef] w-full" />
            <span className="bg-white px-3 text-xs text-[#8ba5b8] shrink-0">
              or sign up with email
            </span>
            <div className="border-t border-[#e2e9ef] w-full" />
          </div>

          <form noValidate onSubmit={handleStep1SendOtp} className="space-y-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#132938]">
                Your full name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => updateField("ownerName", e.target.value)}
                placeholder="Tariq Mahmood"
                aria-invalid={Boolean(fieldErrors.ownerName)}
                className={`h-10 rounded-lg border px-3.5 text-sm text-[#132938] focus:outline-hidden transition-colors ${
                  fieldErrors.ownerName
                    ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                    : "border-[#d5dfe7] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                }`}
              />
              {fieldErrors.ownerName && (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.ownerName}</span>
                </p>
              )}
            </div>

            {/* Work Email (checked against all existing tenant users BEFORE sending OTP) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#132938]">
                Work email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                value={form.ownerEmail}
                onChange={(e) => updateField("ownerEmail", e.target.value)}
                placeholder="tariq@company.com"
                aria-invalid={Boolean(fieldErrors.ownerEmail)}
                className={`h-10 rounded-lg border px-3.5 text-sm text-[#132938] focus:outline-hidden transition-colors ${
                  fieldErrors.ownerEmail
                    ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                    : "border-[#d5dfe7] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                }`}
              />
              {fieldErrors.ownerEmail && (
                <div className="space-y-1">
                  <p className="text-xs text-[#d9383a] flex items-start gap-1.5">
                    <AlertCircle className="size-3.5 shrink-0 mt-0.5" />
                    <span>{fieldErrors.ownerEmail}</span>
                  </p>
                  <a
                    href={
                      emailAlreadyInUseSlug
                        ? buildWorkspaceUrl(
                            emailAlreadyInUseSlug,
                            `/login?email=${encodeURIComponent(form.ownerEmail)}`
                          )
                        : `/login?email=${encodeURIComponent(form.ownerEmail)}`
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0e6bfd] hover:underline pl-5"
                  >
                    <span>
                      Sign in to {emailAlreadyInUseSlug ? `${emailAlreadyInUseSlug}.${rootDomain}` : "your existing account"} →
                    </span>
                  </a>
                </div>
              )}
            </div>

            {/* Global Phone Selector with Crisp Country Flag + Dial Code Only */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-[#132938]">
                  Phone / WhatsApp <span className="text-rose-500">*</span>
                </label>
                {phoneRecognizedLabel && (
                  <span className="font-mono text-[10px] text-[#16a34a] truncate">
                    {phoneRecognizedLabel}
                  </span>
                )}
              </div>

              <div
                ref={phoneDropdownRef}
                className={`relative flex items-center h-10 rounded-lg border transition-colors ${
                  fieldErrors.phone
                    ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                    : "border-[#d5dfe7] bg-[#f8fafc] focus-within:border-[#0e6bfd] focus-within:bg-white"
                }`}
              >
                {/* Flag + Country Dial Code Trigger Button */}
                <button
                  type="button"
                  onClick={() => setPhoneDropdownOpen((o) => !o)}
                  aria-label="Select country code"
                  className="h-full px-3 border-r border-[#d5dfe7] inline-flex items-center gap-2 shrink-0 hover:bg-[#eef3f7] rounded-l-lg transition-colors cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getCountryFlagUrl(selectedPhoneCountry.code)}
                    alt={selectedPhoneCountry.name}
                    width={20}
                    height={14}
                    className="w-5 h-3.5 object-cover rounded-[2px] border border-black/10 shrink-0"
                  />
                  <span className="font-mono text-xs font-medium text-[#132938] tabular-nums">
                    {selectedPhoneCountry.dialCode}
                  </span>
                  <ChevronDown className="size-3.5 text-[#556d7d]" />
                </button>

                <input
                  type="tel"
                  value={form.phoneLocal}
                  onChange={(e) => handlePhoneInput(e.target.value)}
                  placeholder="300 1234567"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className="w-full h-full bg-transparent px-3 text-sm text-[#132938] focus:outline-hidden font-mono tabular-nums"
                />

                {/* Searchable Flag + Dial Code Dropdown Menu */}
                {phoneDropdownOpen && (
                  <div className="absolute left-0 top-11 z-40 w-72 rounded-xl border border-[#d5dfe7] bg-white shadow-xl overflow-hidden">
                    <div className="p-2 border-b border-[#e2e9ef]">
                      <input
                        type="text"
                        value={phoneSearch}
                        onChange={(e) => setPhoneSearch(e.target.value)}
                        placeholder="Search country or +code..."
                        className="w-full h-8 rounded-md border border-[#d5dfe7] bg-[#f8fafc] px-2.5 text-xs text-[#132938] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
                      />
                    </div>
                    <div className="max-h-56 overflow-y-auto divide-y divide-[#f1f5f9]">
                      {filteredCountries.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => handlePhoneCountrySelect(c.code)}
                          className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 hover:bg-[#f4f7fa] cursor-pointer ${
                            c.code === form.phoneCountryCode ? "bg-[#eef5ff] font-medium" : ""
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getCountryFlagUrl(c.code)}
                              alt={c.name}
                              width={20}
                              height={14}
                              className="w-5 h-3.5 object-cover rounded-[2px] border border-black/10 shrink-0"
                            />
                            <span className="text-[#132938] truncate">{c.name}</span>
                          </span>
                          <span className="font-mono text-[#556d7d] tabular-nums shrink-0">
                            {c.dialCode}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {fieldErrors.phone && (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.phone}</span>
                </p>
              )}
            </div>

            {/* Password with Live Checklist & Per-Field Error Highlight */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#132938]">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  placeholder="••••••••••••"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className={`w-full h-10 rounded-lg border pl-3.5 pr-10 text-sm text-[#132938] focus:outline-hidden transition-colors ${
                    fieldErrors.password
                      ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                      : "border-[#d5dfe7] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 text-[#556d7d] hover:text-[#132938] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>

              {fieldErrors.password && (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.password}</span>
                </p>
              )}

              <div className="space-y-1 pt-1 text-[11px]">
                {[
                  { ok: pwHasMinLength, label: "At least 8 characters" },
                  { ok: pwNotCommon, label: "Not a common or easily-guessed password" },
                  { ok: pwDoesNotContainIdentity, label: "Doesn't include your name or email" },
                ].map((rule) => {
                  const showUnmetWarning =
                    (passwordTouchedOnSubmit || Boolean(fieldErrors.password)) && !rule.ok;
                  return (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-2 ${
                        rule.ok
                          ? "text-[#16a34a]"
                          : showUnmetWarning
                            ? "text-[#d9383a] font-medium"
                            : "text-[#8ba5b8]"
                      }`}
                    >
                      {rule.ok ? (
                        <Check className="size-3.5 stroke-[2]" />
                      ) : showUnmetWarning ? (
                        <AlertCircle className="size-3.5 stroke-[2]" />
                      ) : (
                        <span className="inline-block w-2.5 h-px bg-[#8ba5b8] mx-0.5" />
                      )}
                      <span>{rule.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Terms of Service & Privacy Policy Consent Checkbox (Linked to Mobile App Legal Views) */}
            <div className="space-y-1.5 pt-1">
              <div
                className={`flex items-start gap-2.5 rounded-lg p-2 -mx-2 text-xs transition-colors ${
                  fieldErrors.agreedToTerms
                    ? "bg-[#fff8f8] border border-[#d9383a]/40 text-[#132938]"
                    : "text-[#556d7d]"
                }`}
              >
                <input
                  id="agree-terms-checkbox"
                  type="checkbox"
                  checked={form.agreedToTerms}
                  onChange={(e) => updateField("agreedToTerms", e.target.checked)}
                  className="mt-0.5 size-4 rounded border-[#d5dfe7] text-[#0e6bfd] focus:ring-[#0e6bfd] cursor-pointer"
                />
                <label htmlFor="agree-terms-checkbox" className="leading-relaxed cursor-pointer">
                  I agree to the{" "}
                  <button
                    type="button"
                    onClick={(ev) => {
                      ev.preventDefault();
                      ev.stopPropagation();
                      setLegalModal("terms");
                    }}
                    className="font-semibold text-[#0e6bfd] hover:underline cursor-pointer"
                  >
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    onClick={(ev) => {
                      ev.preventDefault();
                      ev.stopPropagation();
                      setLegalModal("privacy");
                    }}
                    className="font-semibold text-[#0e6bfd] hover:underline cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  . We&apos;ll also send you product news and tips. You can unsubscribe anytime.
                </label>
              </div>
              {fieldErrors.agreedToTerms && (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.agreedToTerms}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Checking email &amp; sending 6-digit code...</span>
                </>
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight className="size-4 stroke-[1.5]" />
                </>
              )}
            </button>
          </form>

          <div className="text-center text-xs text-[#556d7d] pt-1">
            Already have an account?{" "}
            <a href="/login" className="font-semibold text-[#132938] hover:text-[#0e6bfd]">
              Sign in
            </a>
          </div>
        </div>
      )}

      {/* STEP 2: Verify Personal Details Using 6-Digit OTP Code */}
      {!checkoutPolling && !pendingAdminApproval && !onboardingComplete && step === 2 && (
        <div className="mx-auto w-full max-w-[480px] rounded-2xl border border-[#e2e9ef] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(19,41,56,0.06)] space-y-6">
          <div className="text-center space-y-2">
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#eef5ff] text-[#0e6bfd] mx-auto">
              <MailCheck className="size-6 stroke-[1.5]" />
            </div>
            <span className="font-mono text-xs text-[#0e6bfd]">Step 02 of 04 · Email OTP</span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#132938]">
              Verify your personal details
            </h2>
            <p className="text-xs sm:text-sm text-[#556d7d] leading-relaxed">
              Enter the 6-digit verification code sent to{" "}
              <strong className="text-[#132938]">{form.ownerEmail}</strong> to unlock business
              profile &amp; subdomain setup.
            </p>
          </div>

          {devOtpHint && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-center text-xs text-amber-900">
              Local dev OTP code: <strong className="font-mono text-sm">{devOtpHint}</strong>
            </div>
          )}

          {otpJustVerified && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center text-xs text-emerald-800 flex items-center justify-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>Code verified! Opening business details...</span>
            </div>
          )}

          <form noValidate onSubmit={handleStep2VerifyOtp} className="space-y-4">
            <div className="flex items-center justify-center gap-2 sm:gap-2.5">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpInputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  aria-invalid={Boolean(fieldErrors.otp)}
                  className={`size-11 sm:size-12 rounded-xl border text-center font-mono text-lg font-semibold text-[#132938] focus:outline-hidden transition-colors ${
                    fieldErrors.otp
                      ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                      : "border-[#d5dfe7] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                  }`}
                />
              ))}
            </div>

            {fieldErrors.otp && (
              <p className="text-xs text-[#d9383a] flex items-center justify-center gap-1.5 text-center">
                <AlertCircle className="size-3.5 shrink-0" />
                <span>{fieldErrors.otp}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || otpJustVerified}
              className="w-full h-11 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Verifying 6-digit code...</span>
                </>
              ) : (
                <>
                  <span>Verify code &amp; continue to business details</span>
                  <ArrowRight className="size-4 stroke-[1.5]" />
                </>
              )}
            </button>
          </form>

          <div className="flex items-center justify-between pt-3 border-t border-[#e2e9ef] text-xs">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 text-[#556d7d] hover:text-[#132938] cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>Edit personal details</span>
            </button>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={submitting}
              className="font-medium text-[#0e6bfd] hover:underline inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {submitting && <Loader2 className="size-3 animate-spin" />}
              <span>Resend 6-digit code</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Business Details, Subdomain Check & Free Account Creation (No "Verified: email" pill) */}
      {!checkoutPolling && !pendingAdminApproval && !onboardingComplete && step === 3 && (
        <form
          noValidate
          onSubmit={handleStep3BusinessSubmit}
          className="rounded-2xl border border-[#e3eaef] bg-white p-6 sm:p-8 space-y-6"
        >
          <div className="border-b border-[#e3eaef] pb-4">
            <span className="font-mono text-xs text-[#0e6bfd]">Step 03 of 04</span>
            <h2 className="text-xl font-semibold text-[#132938] mt-0.5">
              Enter your business details &amp; claim your subdomain
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#132938]">
                Business / company name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => updateField("companyName", e.target.value)}
                placeholder="Crescent Knitwear Mills"
                aria-invalid={Boolean(fieldErrors.companyName)}
                className={`h-10 rounded-lg border px-3.5 text-sm text-[#16303f] focus:outline-hidden ${
                  fieldErrors.companyName
                    ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                    : "border-[#e3eaef] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                }`}
              />
              {fieldErrors.companyName && (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.companyName}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#132938]">
                Workspace subdomain <span className="text-rose-500">*</span>
              </label>
              <div
                className={`flex items-center h-10 rounded-lg border px-3 ${
                  fieldErrors.desiredSlug || slugState.available === false
                    ? "border-[#d9383a] bg-[#fff8f8] ring-2 ring-[#d9383a]/15"
                    : "border-[#e3eaef] bg-[#f8fafc] focus-within:border-[#0e6bfd] focus-within:bg-white"
                }`}
              >
                <Globe className="size-4 stroke-[1.5] text-[#587080] shrink-0 mr-2" />
                <input
                  type="text"
                  value={form.desiredSlug}
                  onChange={(e) => updateField("desiredSlug", e.target.value)}
                  placeholder="crescent-knitwear"
                  aria-invalid={Boolean(fieldErrors.desiredSlug)}
                  className="w-full bg-transparent font-mono text-xs text-[#16303f] focus:outline-hidden"
                />
                <span className="font-mono text-xs text-[#587080] shrink-0">.{rootDomain}</span>
              </div>
              {fieldErrors.desiredSlug ? (
                <p className="text-xs text-[#d9383a] flex items-center gap-1.5">
                  <AlertCircle className="size-3.5 shrink-0" />
                  <span>{fieldErrors.desiredSlug}</span>
                </p>
              ) : (
                form.desiredSlug.length >= 3 && (
                  <div className="font-mono text-[11px]">
                    {slugState.checking ? (
                      <span className="text-[#587080]">Checking subdomain availability...</span>
                    ) : slugState.available ? (
                      <span className="text-[#16a34a]">
                        Available: https://{form.desiredSlug}.{rootDomain}
                      </span>
                    ) : (
                      <span className="text-[#d9383a]">{slugState.reason}</span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">
                Industry / business type *
              </label>
              <select
                value={form.companyType}
                onChange={(e) => updateField("companyType", e.target.value)}
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-sm text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
              >
                <option value="Apparel & Garment Manufacturing">
                  Apparel &amp; Garment Manufacturing
                </option>
                <option value="Textiles, Denim & Knitwear">Textiles, Denim &amp; Knitwear</option>
                <option value="Custom Manufacturing & Fabrication">
                  Custom Manufacturing &amp; Fabrication
                </option>
                <option value="Wholesale, Export & B2B Trade">
                  Wholesale, Export &amp; B2B Trade
                </option>
                <option value="Commercial Workshop & Studio">
                  Commercial Workshop &amp; Studio
                </option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">Total employees *</label>
              <input
                type="number"
                min={1}
                max={100000}
                value={form.employeesCount}
                onChange={(e) => updateField("employeesCount", parseInt(e.target.value, 10) || 1)}
                className={`h-10 rounded-lg border px-3.5 text-sm text-[#16303f] tabular-nums focus:outline-hidden ${
                  fieldErrors.employeesCount
                    ? "border-[#d9383a] bg-[#fff8f8]"
                    : "border-[#e3eaef] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                }`}
              />
              {fieldErrors.employeesCount && (
                <p className="text-xs text-[#d9383a]">{fieldErrors.employeesCount}</p>
              )}
            </div>

            {/* Proper Founded Year Selector Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">Founded year</label>
              <select
                value={form.foundedDate}
                onChange={(e) => updateField("foundedDate", e.target.value)}
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-sm text-[#16303f] font-mono tabular-nums focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden cursor-pointer"
              >
                {FOUNDED_YEAR_OPTIONS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Global Country & City Location Selector with Auto-Recognition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-[#16303f]">Country / region *</label>
                <button
                  type="button"
                  onClick={handleAutoDetectLocationClick}
                  disabled={detectingLocation}
                  className="inline-flex items-center gap-1 font-mono text-[10px] text-[#0e6bfd] hover:underline cursor-pointer disabled:opacity-50"
                >
                  {detectingLocation ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : (
                    <MapPin className="size-3" />
                  )}
                  <span>{detectingLocation ? "Detecting..." : "Auto-detect location"}</span>
                </button>
              </div>
              <select
                value={form.countryCode}
                onChange={(e) => updateField("countryCode", e.target.value)}
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-sm text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
              >
                {GLOBAL_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} ({c.code} · {c.dialCode})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-[#16303f]">City &amp; location *</label>
                {locationRecognizedLabel && (
                  <span className="font-mono text-[10px] text-[#16a34a] truncate">
                    {locationRecognizedLabel}
                  </span>
                )}
              </div>
              <input
                type="text"
                list="global-city-options"
                value={form.location}
                onChange={(e) => handleLocationInput(e.target.value)}
                placeholder="Lahore, Pakistan"
                className={`h-10 rounded-lg border px-3.5 text-sm text-[#16303f] focus:outline-hidden ${
                  fieldErrors.location
                    ? "border-[#d9383a] bg-[#fff8f8]"
                    : "border-[#e3eaef] bg-[#f8fafc] focus:border-[#0e6bfd] focus:bg-white"
                }`}
              />
              {fieldErrors.location && (
                <p className="text-xs text-[#d9383a]">{fieldErrors.location}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-[#16303f]">
                Facility / headquarters street address
              </label>
              <span className="font-mono text-[10px] text-[#556d7d]">
                Required for instant subdomain creation (otherwise queued for Admin approval)
              </span>
            </div>
            <input
              type="text"
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Plot 42, Industrial Area / Commercial Zone"
              className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3.5 text-sm text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">Tax ID / NTN / EIN</label>
              <input
                type="text"
                value={form.taxId}
                onChange={(e) => updateField("taxId", e.target.value)}
                placeholder="NTN-4829104-7"
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3.5 font-mono text-xs text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">Export license no.</label>
              <input
                type="text"
                value={form.exportLicenseNo}
                onChange={(e) => updateField("exportLicenseNo", e.target.value)}
                placeholder="EXP-2026-991"
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3.5 font-mono text-xs text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#16303f]">Chamber / trade reg.</label>
              <input
                type="text"
                value={form.chamberRegNo}
                onChange={(e) => updateField("chamberRegNo", e.target.value)}
                placeholder="LCCI-88210"
                className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3.5 font-mono text-xs text-[#16303f] focus:border-[#0e6bfd] focus:bg-white focus:outline-hidden"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#e2e9ef] bg-[#f8fafc] px-4 py-3 text-xs text-[#556d7d] flex items-center justify-between gap-3">
            <span>
              Provide your street address and at least one registration ID (Tax ID, Export License,
              or Chamber Reg.) for instant automated subdomain provisioning. Incomplete requests are
              routed to Super Admin for review.
            </span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#e3eaef]">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#dbe4ea] bg-white px-4 text-xs font-medium text-[#16303f] hover:bg-[#f3f6f8] cursor-pointer"
            >
              <ArrowLeft className="size-3.5 stroke-[1.5]" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-5 text-sm font-medium text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Creating account &amp; verifying subdomain...</span>
                </>
              ) : (
                <>
                  <span>Create free account &amp; verify subdomain</span>
                  <ArrowRight className="size-4 stroke-[1.5]" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* STEP 4: Subdomain Directly Created Confirmation, Private Document Vault & 14-Day Trial Plan Selection */}
      {!checkoutPolling && !pendingAdminApproval && !onboardingComplete && step === 4 && (
        <div className="space-y-6">
          {subdomainDirectlyCreated && (
            <div className="rounded-2xl border border-[#16a34a]/30 bg-[#e4f3ea]/60 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#16a34a] text-white shrink-0">
                  <Check className="size-5 stroke-[2]" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#132938]">
                    Subdomain directly created &amp; verified:{" "}
                    <span className="font-mono text-[#0e6bfd]">
                      https://{form.desiredSlug}.{rootDomain}
                    </span>
                  </div>
                  <div className="text-xs text-[#556d7d]">
                    Your free trial account is active. Upload optional compliance documents to your
                    Private Document Vault and choose your post-trial plan below.
                  </div>
                </div>
              </div>
              <a
                href={workspaceLoginUrl}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white border border-[#16a34a]/30 px-3.5 text-xs font-medium text-[#132938] hover:bg-[#f8fafc]"
              >
                <span>Open workspace directly →</span>
              </a>
            </div>
          )}

          {/* Private Document Vault Upload Card */}
          <div className="rounded-2xl border border-[#e3eaef] bg-white p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#e3eaef] pb-4 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-[#0e6bfd]">Private Document Vault</span>
                <h3 className="text-lg font-semibold text-[#132938] mt-0.5">
                  Attach business &amp; compliance documents (Optional)
                </h3>
                <p className="text-xs text-[#587080] mt-0.5">
                  Files are encrypted and stored inside your tenant-isolated Private Document Vault.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#16303f]">Document category</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-xs font-medium text-[#16303f]"
                >
                  <option value="Trade License">Trade License / Incorporation</option>
                  <option value="Tax Registration / NTN">Tax Registration / NTN</option>
                  <option value="Compliance Certificate">ISO / Quality Compliance Certificate</option>
                  <option value="Export License">Export / Chamber Certificate</option>
                  <option value="Agreement / SLA">Service Agreement / DPA</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#16303f]">Issued date (optional)</label>
                <input
                  type="date"
                  value={issuedDate}
                  onChange={(e) => setIssuedDate(e.target.value)}
                  className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-xs text-[#16303f]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#16303f]">Expiry date (optional)</label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="h-10 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-3 text-xs text-[#16303f]"
                />
              </div>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] hover:bg-[#eef2f5] p-6 cursor-pointer transition-colors">
              {uploadingDoc ? (
                <Loader2 className="size-5 animate-spin text-[#0e6bfd]" />
              ) : (
                <Upload className="size-5 stroke-[1.5] text-[#0e6bfd]" />
              )}
              <span className="text-xs sm:text-sm font-medium text-[#16303f]">
                {uploadingDoc
                  ? "Uploading to Private Document Vault..."
                  : "Click to attach PDF, PNG, JPG or DOCX document to your Private Document Vault"}
              </span>
              <input
                type="file"
                multiple
                disabled={uploadingDoc}
                accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {uploadedDocs.length > 0 && (
              <div className="space-y-2">
                {uploadedDocs.map((doc, idx) => (
                  <div
                    key={`${doc.storageObjectId || doc.fileName}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#e3eaef] bg-[#f8fafc] px-4 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Lock className="size-3.5 stroke-[1.5] text-[#16a34a] shrink-0" />
                      <span className="font-medium text-[#16303f] truncate">{doc.fileName}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#16a34a] shrink-0">
                      Stored in Private Vault
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Plan Selection & 14-Day Trial Checkout */}
          <div className="rounded-2xl border border-[#e3eaef] bg-white p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#e3eaef] pb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs text-[#0e6bfd]">Step 04 of 04</span>
                <h2 className="text-xl font-semibold text-[#132938] mt-0.5">
                  Choose the plan that applies after your {trialConfig.durationDays}-day free trial
                </h2>
                <p className="text-xs text-[#587080] mt-1">
                  $0.00 is charged today. Cancel or switch plans any time before Day{" "}
                  {trialConfig.durationDays}.
                </p>
              </div>

              <div className="inline-flex rounded-lg border border-[#e3eaef] bg-[#f3f6f8] p-1 text-xs">
                {[
                  { key: "MONTH" as const, label: "Monthly" },
                  { key: "YEAR" as const, label: "Annual (2 months free)" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setIntervalMode(opt.key)}
                    className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                      interval === opt.key
                        ? "bg-[#122a38] text-white"
                        : "text-[#587080] hover:text-[#16303f]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => {
                const isSelected = form.selectedPlanCode === plan.planId;
                const { formatted, globalFormatted, hasDiscount } = getPlanPriceDisplay(plan);

                return (
                  <button
                    key={plan.planId}
                    type="button"
                    onClick={() => updateField("selectedPlanCode", plan.planId)}
                    className={`text-left rounded-xl border p-5 flex flex-col justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#0e6bfd] bg-[#f8fafc] ring-1 ring-[#0e6bfd]/25"
                        : "border-[#e3eaef] bg-white hover:border-[#cbd5e1]"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-medium text-[#16303f]">{plan.name}</span>
                        <span className="px-2 py-0.5 rounded bg-[#f3f6f8] font-mono text-[11px] text-[#587080]">
                          {plan.planId}
                        </span>
                      </div>
                      <p className="text-xs text-[#587080] leading-relaxed">{plan.description}</p>

                      <div className="pt-2 border-t border-[#e3eaef]">
                        <div className="text-2xl font-medium text-[#16303f] tabular-nums">
                          {formatted}
                          <span className="text-xs font-normal text-[#587080]">
                            {interval === "YEAR" ? " / yr" : " / mo"}
                          </span>
                        </div>
                        {hasDiscount && (
                          <div className="font-mono text-[11px] text-[#16a34a] tabular-nums">
                            <span className="line-through text-[#587080] mr-1">
                              {globalFormatted}
                            </span>
                            Regional rate ({form.countryCode})
                          </div>
                        )}
                        <div className="font-mono text-[11px] text-[#0e6bfd] mt-1">
                          $0.00 due today · {plan.trialDays || trialConfig.durationDays}-day trial
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-[#e3eaef] text-xs text-[#16303f]">
                        {(plan.features || []).slice(0, 5).map((f) => (
                          <div key={f} className="flex items-start gap-2">
                            <Check className="size-3.5 stroke-[1.5] text-[#16a34a] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e3eaef] text-xs font-medium text-[#0e6bfd]">
                      {isSelected ? "Selected for after trial" : "Select this plan"}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#e3eaef] bg-[#f8fafc] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-xs">
                <div className="font-medium text-[#16303f]">
                  Workspace:{" "}
                  <span className="font-mono text-[#0e6bfd]">
                    {form.desiredSlug}.{rootDomain}
                  </span>{" "}
                  · Plan: <strong>{form.selectedPlanCode}</strong> (
                  {interval === "YEAR" ? "Annual" : "Monthly"})
                </div>
                <div className="text-[#587080]">
                  Authorize your payment card ($0.00 today) or enter your free trial workspace
                  immediately.
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleStartPaddleCheckout}
                  disabled={submitting}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] px-5 text-sm font-medium text-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <CreditCard className="size-4 stroke-[1.5]" />
                  )}
                  <span>
                    {submitting
                      ? "Opening trial checkout..."
                      : `Authorize card & start ${trialConfig.durationDays}-day trial ($0.00)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setOnboardingComplete(true)}
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#dbe4ea] bg-white hover:bg-[#f3f6f8] px-4 text-xs font-medium text-[#16303f] transition-colors cursor-pointer"
                >
                  <span>Open free trial workspace →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Terms of Service & Privacy Policy Modal (Linked directly from Consent Checkbox) */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="bg-white rounded-2xl border border-[#d5dfe7] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e4ecf1] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#132938]">
                  {legalModal === "terms" ? "Terms of Service" : "Privacy Policy"}
                </h3>
                <p className="text-xs font-mono text-[#647b8c]">
                  Last Updated:{" "}
                  {legalModal === "terms"
                    ? TERMS_OF_SERVICE_LAST_UPDATED
                    : PRIVACY_POLICY_LAST_UPDATED}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={legalModal === "terms" ? "/terms" : "/privacy"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0e6bfd] hover:underline"
                >
                  <span>Full page</span>
                  <ExternalLink className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="p-1.5 rounded-lg text-[#647b8c] hover:text-[#132938] hover:bg-[#f4f7fa] cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              <div className="inline-flex rounded-lg border border-[#e4ecf1] bg-[#f4f7fa] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setLegalModal("terms")}
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    legalModal === "terms"
                      ? "bg-[#0e6bfd] text-white"
                      : "text-[#556d7d] hover:text-[#132938]"
                  }`}
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal("privacy")}
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    legalModal === "privacy"
                      ? "bg-[#0e6bfd] text-white"
                      : "text-[#556d7d] hover:text-[#132938]"
                  }`}
                >
                  Privacy Policy
                </button>
              </div>

              {(legalModal === "terms"
                ? TERMS_OF_SERVICE_SECTIONS
                : PRIVACY_POLICY_SECTIONS
              ).map((sec) => (
                <div key={sec.title} className="space-y-2">
                  <h4 className="text-sm sm:text-base font-semibold text-[#0e6bfd]">
                    {sec.title}
                  </h4>
                  {sec.content && (
                    <p className="text-xs sm:text-sm text-[#3b5263] leading-relaxed">
                      {sec.content}
                    </p>
                  )}
                  {sec.bullets && (
                    <ul className="space-y-1.5 pl-3">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="text-xs sm:text-sm text-[#3b5263] leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-[#0e6bfd] font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-[#e4ecf1] bg-[#f8fafc] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="h-9 px-4 rounded-lg border border-[#d5dfe7] bg-white text-xs font-medium text-[#132938] hover:bg-[#f4f7fa] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  updateField("agreedToTerms", true);
                  setLegalModal(null);
                }}
                className="h-9 px-4 rounded-lg bg-[#0e6bfd] hover:bg-[#0b5ad9] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="size-3.5" />
                <span>I agree to Terms &amp; Privacy Policy</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f6f8]">
      <Navbar />

      <main className="flex-1">
        <section className="py-10 px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="mx-auto max-w-md rounded-2xl border border-[#e3eaef] bg-white p-10 text-center text-xs text-[#587080]">
                Loading account setup...
              </div>
            }
          >
            <OnboardingWizardContent />
          </Suspense>
        </section>
      </main>

      <Footer />
    </div>
  );
}
