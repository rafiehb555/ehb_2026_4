"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useGetProfileQuery, useUpdateProfileMutation } from "@/lib/store/api/profiles.api";
import { ImageUpload } from "@/components/profile/image-upload";
import { RefreshButton } from "@/components/dashboard/ui-kit";
import { Check, Camera, AlertCircle, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_JPS_API_URL ?? "http://localhost:3006";

// Pull a human-readable message out of an API error — works for both a parsed
// response body ({ message, error }) and an RTK Query error ({ data: {...} }).
// NestJS/class-validator often returns `message` as an array of field errors.
function extractMsg(src: unknown): string | null {
  if (!src || typeof src !== "object") return null;
  const o = src as Record<string, unknown>;
  const data = o.data as Record<string, unknown> | undefined;
  const raw = data?.message ?? data?.error ?? o.message ?? o.error;
  if (Array.isArray(raw)) {
    const parts = raw.filter((x): x is string => typeof x === "string");
    return parts.length ? parts.join(" · ") : null;
  }
  return typeof raw === "string" ? raw : null;
}

// Best-effort: which step holds the field the error is about, so we can jump there.
function stepForMessage(msg: string): number | null {
  const m = msg.toLowerCase();
  if (/cnic|address|proof|identity|document|verif/.test(m)) return 1;
  if (/name|bio|description|role/.test(m)) return 0;
  return null;
}

const BASE_STEPS = ["Basic info", "Identity documents"];
const BASIC_FIELDS = ["display_name", "bio", "description", "role"];
const IDENTITY_FIELDS = ["cnic_front", "cnic_back", "address", "address_proof"];
const ITEM_LABELS: Record<string, string> = {
  display_name: "Display name", bio: "Bio", description: "Description", role: "Role",
  cnic_front: "CNIC front", cnic_back: "CNIC back", address: "Address",
  address_proof: "Address proof", facial: "Facial verification (selfie)",
};

type VApp = { app_id: string; name: string };

function getToken(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem("jps_token") ?? "";
}
function shrink(dataUrl: string, max = 640): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export default function ProfileSubmitWizard() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const { data: profile, isLoading, refetch, isFetching } = useGetProfileQuery(id);
  const [updateProfile] = useUpdateProfileMutation();

  // Reload the whole profile from the server and re-sync the form fields.
  async function reloadFromServer() {
    const r = await refetch();
    const p = r.data;
    if (!p) return;
    setForm((f) => ({
      ...f,
      display_name: p.display_name ?? "",
      bio: p.bio ?? "",
      description: p.description ?? "",
      cnic_front: p.cnic_front ?? null,
      cnic_back: p.cnic_back ?? null,
      address: p.address ?? "",
      address_proof: p.address_proof ?? null,
    }));
  }

  const [requiredApps, setRequiredApps] = useState<VApp[]>([]);
  const [vLoaded, setVLoaded] = useState(false);
  const [step, setStep] = useState(0);
  const [seeded, setSeeded] = useState(false);
  const [form, setForm] = useState({
    display_name: "", bio: "", description: "",
    cnic_front: null as string | null, cnic_back: null as string | null,
    address: "", address_proof: null as string | null,
  });
  const [verifications, setVerifications] = useState<Record<string, string>>({});
  const [cameraFor, setCameraFor] = useState<string | null>(null); // app_id the camera is open for
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const isResubmit = profile?.status === "resubmit_required";
  const requestedItems = useMemo(() => profile?.resubmit_items ?? [], [profile]);

  const steps = useMemo(
    () => [...BASE_STEPS, ...requiredApps.map((a) => a.name || a.app_id), "Review & submit"],
    [requiredApps],
  );
  const vStart = BASE_STEPS.length;
  const reviewIdx = steps.length - 1;
  const currentApp = step >= vStart && step < reviewIdx ? requiredApps[step - vStart] : null;

  const stepFlagged = (i: number): boolean => {
    if (i === 0) return BASIC_FIELDS.some((k) => requestedItems.includes(k));
    if (i === 1) return IDENTITY_FIELDS.some((k) => requestedItems.includes(k));
    if (i >= vStart && i < reviewIdx) return requestedItems.includes(requiredApps[i - vStart]?.app_id);
    return false;
  };

  // Fetch which verification apps this profile actually requires.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/profiles/${id}/required-verifications`, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        const data = res.ok ? await res.json() : { required: [] };
        if (active) setRequiredApps(Array.isArray(data?.required) ? data.required : []);
      } catch {
        if (active) setRequiredApps([]);
      } finally {
        if (active) setVLoaded(true);
      }
    })();
    return () => { active = false; };
  }, [id]);

  // Seed form once profile + required apps are known; open at first flagged step on resubmit.
  useEffect(() => {
    if (!profile || !vLoaded || seeded) return;
    setForm({
      display_name: profile.display_name ?? "",
      bio: profile.bio ?? "",
      description: profile.description ?? "",
      cnic_front: profile.cnic_front ?? null,
      cnic_back: profile.cnic_back ?? null,
      address: profile.address ?? "",
      address_proof: profile.address_proof ?? null,
    });
    // Pre-load any proofs already on file so the user sees them and can keep or replace.
    if (profile.verifications && Object.keys(profile.verifications).length > 0) {
      setVerifications(profile.verifications);
    }
    if (profile.status === "resubmit_required") {
      const items = profile.resubmit_items ?? [];
      const total = BASE_STEPS.length + requiredApps.length + 1;
      for (let i = 0; i < total - 1; i++) {
        const flagged =
          (i === 0 && BASIC_FIELDS.some((k) => items.includes(k))) ||
          (i === 1 && IDENTITY_FIELDS.some((k) => items.includes(k))) ||
          (i >= vStart && items.includes(requiredApps[i - vStart]?.app_id));
        if (flagged) { setStep(i); break; }
      }
    }
    setSeeded(true);
  }, [profile, vLoaded, seeded, requiredApps, vStart]);

  // Attach camera stream when opened.
  useEffect(() => {
    if (cameraFor && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraFor]);

  const startCamera = async (appId: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      setCameraFor(appId);
    } catch {
      setError("Could not access the camera. You can upload a photo instead.");
    }
  };
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraFor(null);
  };
  const capture = (appId: string) => {
    const video = videoRef.current;
    if (!video) return;
    const vw = video.videoWidth || 480, vh = video.videoHeight || 480;
    const scale = Math.min(1, 640 / Math.max(vw, vh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(vw * scale);
    canvas.height = Math.round(vh * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setVerifications((v) => ({ ...v, [appId]: canvas.toDataURL("image/jpeg", 0.85) }));
    stopCamera();
  };
  const onVFile = (appId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        const small = await shrink(reader.result);
        setVerifications((v) => ({ ...v, [appId]: small }));
      }
    };
    reader.readAsDataURL(file);
  };

  const set = (k: keyof typeof form, v: string | null) => setForm((f) => ({ ...f, [k]: v }));

  // Show a specific message (and jump to the step that owns the bad field).
  const failWith = (msg: string, stepHint?: number | null) => {
    setError(msg);
    const s = stepHint ?? stepForMessage(msg);
    if (s !== null && s !== undefined) setStep(s);
    setSubmitting(false);
  };

  const handleSubmit = async () => {
    if (!form.display_name.trim()) { setError("Display name is required."); setStep(0); return; }
    setSubmitting(true); setError("");

    // 1) Save the latest form values. A 400 here is a field validation error —
    //    surface the exact message instead of a generic failure.
    try {
      await updateProfile({
        id,
        body: {
          display_name: form.display_name,
          bio: form.bio || undefined,
          description: form.description || undefined,
          cnic_front: form.cnic_front ?? undefined,
          cnic_back: form.cnic_back ?? undefined,
          address: form.address || undefined,
          address_proof: form.address_proof ?? undefined,
        },
      }).unwrap();
    } catch (e) {
      failWith(extractMsg(e) ?? "Some details are invalid. Please review the form.");
      return;
    }

    // 2) Submit for PSS approval. The endpoint accepts an optional `facial`
    //    selfie (same shape the /verify flow posts) — NOT a `verifications` map,
    //    which it rejects ("property verifications should not exist").
    try {
      const facial = Object.values(verifications)[0]; // captured selfie, if any
      const res = await fetch(`${API_BASE}/profiles/${id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(facial ? { facial } : {}),
      });
      if (res.status === 409) {
        const body = await res.json().catch(() => ({}));
        const miss = (body?.missing ?? []).map((m: VApp) => m.name ?? m.app_id).join(", ");
        failWith(`Please complete the required verification${miss ? `: ${miss}` : ""}.`, requiredApps.length > 0 ? vStart : null);
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        failWith(extractMsg(body) ?? `Submit failed (${res.status}). Please review your details and try again.`);
        return;
      }
      window.location.href = `/profiles/${id}`;
    } catch (e) {
      failWith(extractMsg(e) ?? "Submission failed. Please check your connection and try again.");
    }
  };

  if (isLoading || !profile || !vLoaded) {
    return <div className="mx-auto max-w-2xl py-10 text-sm text-gray-500 dark:text-gray-400">Loading…</div>;
  }

  const fieldFlagged = (key: string) => isResubmit && requestedItems.includes(key);
  const canNext = step < reviewIdx;

  return (
    <div className="mx-auto max-w-2xl py-4 sm:py-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {isResubmit ? "Fix & resubmit your profile" : "Send for PSS Approval"}
          </h1>
          <p className="mt-0.5 truncate text-sm text-gray-500 dark:text-gray-400">{profile.display_name} · {profile.role}</p>
        </div>
        {/* Reload the whole profile from the server — available on every step. */}
        <RefreshButton onClick={reloadFromServer} busy={isFetching} label="Reload from server" />
      </div>

      {isResubmit && (
        <div className="mt-4 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 dark:border-orange-800 dark:bg-orange-950/40">
          <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm font-semibold">The reviewer asked you to fix some things</span>
          </div>
          {profile.resubmit_reason && <p className="mt-1 text-sm text-orange-800 dark:text-orange-300">{profile.resubmit_reason}</p>}
          {requestedItems.length > 0 && (
            <p className="mt-1 text-xs text-orange-700 dark:text-orange-300">
              To fix: {requestedItems.map((it) => ITEM_LABELS[it] ?? it).join(", ")}
            </p>
          )}
        </div>
      )}

      {/* Stepper header — equal-width columns; the connector sits at circle
          height and runs from this circle's centre to the next one's. */}
      <div className="mt-5 flex sm:mt-6">
        {steps.map((label, i) => {
          const done = i < step, active = i === step, flagged = stepFlagged(i);
          const isLast = i === steps.length - 1;
          return (
            <div key={`${label}-${i}`} className="relative flex flex-1 flex-col items-center">
              {!isLast && (
                <div className={`absolute left-1/2 top-4 h-0.5 w-full -translate-y-1/2 ${done ? "bg-teal-500 dark:bg-teal-600" : "bg-gray-200 dark:bg-gray-700"}`} />
              )}
              <button type="button" onClick={() => setStep(i)} className="relative z-10 flex flex-col items-center gap-1 px-1">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                  active ? "bg-teal-600 text-white" : done ? "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300" : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                }`}>
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={`text-center text-[11px] leading-tight ${active ? "text-teal-700 font-medium dark:text-teal-300" : "text-gray-500 dark:text-gray-400"}`}>
                  {label}
                  {flagged && <span className="ml-1 rounded bg-orange-100 px-1 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300">Fix</span>}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 px-3 py-2.5 dark:border-red-800 dark:bg-red-950/40">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-red-700 dark:text-red-300">Couldn&apos;t submit</p>
            <p className="mt-0.5 break-words text-sm text-red-600 dark:text-red-300">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 sm:mt-6 sm:p-6">
        {step === 0 && (
          <div className="space-y-4">
            <Field label="Display name" flagged={fieldFlagged("display_name")}>
              <input value={form.display_name} onChange={(e) => set("display_name", e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500" placeholder="Your professional display name" />
            </Field>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Role</label>
              <input value={profile.role} disabled className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400" />
            </div>
            <Field label="Bio" flagged={fieldFlagged("bio")}>
              <textarea value={form.bio} onChange={(e) => set("bio", e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500" />
            </Field>
            <Field label="Description" flagged={fieldFlagged("description")}>
              <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={4} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500" />
            </Field>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ImageUpload label={`CNIC Front${fieldFlagged("cnic_front") ? " · please fix" : ""}`} hint="Front of your National ID" value={form.cnic_front} onChange={(v) => set("cnic_front", v)} />
              <ImageUpload label={`CNIC Back${fieldFlagged("cnic_back") ? " · please fix" : ""}`} hint="Back of your National ID" value={form.cnic_back} onChange={(v) => set("cnic_back", v)} />
            </div>
            <Field label="Address" flagged={fieldFlagged("address")}>
              <input value={form.address} onChange={(e) => set("address", e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500" />
            </Field>
            <ImageUpload label={`Address Proof${fieldFlagged("address_proof") ? " · please fix" : ""}`} hint="A utility bill or similar" value={form.address_proof} onChange={(v) => set("address_proof", v)} />
          </div>
        )}

        {currentApp && (
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {currentApp.name || currentApp.app_id}
                {fieldFlagged(currentApp.app_id) && <span className="text-orange-600 dark:text-orange-400"> · please redo</span>}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Capture or upload the required proof. A reviewer checks it during approval.</p>
            </div>
            <div className="aspect-square w-full max-w-xs mx-auto overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center dark:bg-gray-800">
              {verifications[currentApp.app_id] ? (
                <img src={verifications[currentApp.app_id]} alt={currentApp.app_id} className="h-full w-full object-cover" />
              ) : cameraFor === currentApp.app_id ? (
                <video ref={videoRef} className="h-full w-full object-cover" playsInline muted />
              ) : (
                <span className="text-sm text-gray-400 dark:text-gray-500">Nothing captured yet</span>
              )}
            </div>
            <div className="max-w-xs mx-auto space-y-2">
              {!verifications[currentApp.app_id] && cameraFor !== currentApp.app_id && (
                <button onClick={() => startCamera(currentApp.app_id)} className="w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 inline-flex items-center justify-center gap-2">
                  <Camera className="h-4 w-4" /> Start camera
                </button>
              )}
              {cameraFor === currentApp.app_id && (
                <button onClick={() => capture(currentApp.app_id)} className="w-full rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">Capture</button>
              )}
              {verifications[currentApp.app_id] && (
                <button onClick={() => setVerifications((v) => { const n = { ...v }; delete n[currentApp.app_id]; return n; })} className="w-full rounded-lg border px-4 py-2 text-sm dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">Redo</button>
              )}
              {!verifications[currentApp.app_id] && (
                <label className="block w-full cursor-pointer rounded-lg border border-dashed px-4 py-2 text-center text-sm text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800">
                  or upload a photo
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => onVFile(currentApp.app_id, e)} />
                </label>
              )}
            </div>
          </div>
        )}

        {step === reviewIdx && (
          <div className="space-y-3 text-sm">
            <p className="font-medium text-gray-900 dark:text-gray-100">Review &amp; submit</p>
            <Row label="Display name" value={form.display_name} />
            <Row label="Bio" value={form.bio || "—"} />
            <Row label="Description" value={form.description || "—"} />
            <Row label="Address" value={form.address || "—"} />
            <Row label="CNIC front" value={form.cnic_front ? "Uploaded" : "Missing"} />
            <Row label="CNIC back" value={form.cnic_back ? "Uploaded" : "Missing"} />
            <Row label="Address proof" value={form.address_proof ? "Uploaded" : "Missing"} />
            {requiredApps.map((a) => (
              <Row key={a.app_id} label={a.name || a.app_id} value={verifications[a.app_id] ? "Captured" : "Not captured"} />
            ))}
            {requiredApps.length === 0 && <p className="text-xs text-gray-400 dark:text-gray-500">No extra verification is required for this profile.</p>}
            <p className="text-xs text-gray-400 dark:text-gray-500">Submitting sends your profile to PSS for review. You will be notified of the decision.</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button onClick={() => (step === 0 ? router.push(`/profiles/${id}`) : setStep(step - 1))}
          className="inline-flex items-center gap-1 rounded-lg border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
          <ChevronLeft className="h-4 w-4" /> {step === 0 ? "Cancel" : "Back"}
        </button>
        {canNext ? (
          <button onClick={() => setStep(step + 1)} className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
            Next <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-50">
            {submitting ? <RefreshCw className="h-4 w-4 animate-spin" /> : null}
            {isResubmit ? "Resubmit for approval" : "Submit for approval"}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, flagged, children }: { label: string; flagged?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
        {label} {flagged && <span className="text-orange-600 dark:text-orange-400">· please fix</span>}
      </label>
      {children}
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-gray-100 py-1.5 dark:border-gray-800">
      <span className="text-gray-500 dark:text-gray-400">{label}</span>
      <span className="text-gray-900 text-right break-all dark:text-gray-100">{value}</span>
    </div>
  );
}
