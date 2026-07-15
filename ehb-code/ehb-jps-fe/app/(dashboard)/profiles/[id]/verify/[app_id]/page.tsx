"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_JPS_API_URL ?? "http://localhost:3006";

type Step = "capture" | "submitting" | "review" | "error";

function getToken(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem("jps_token") ?? "";
}

// Downscale any image (camera or uploaded file) to keep the request body small.
function shrink(dataUrl: string, max = 640): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export default function ProfileVerifyPage() {
  const params = useParams<{ id: string; app_id: string }>();
  const profileId = params.id;

  const [image, setImage] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("capture");
  const [error, setError] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      setCameraOn(true); // the <video> mounts on this; the effect below attaches the stream
    } catch {
      setError("Could not access the camera. You can upload a photo instead.");
    }
  };

  // Attach the camera stream once the <video> element is actually mounted.
  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraOn]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const capture = () => {
    const video = videoRef.current;
    if (!video) return;
    const vw = video.videoWidth || 480;
    const vh = video.videoHeight || 480;
    const scale = Math.min(1, 640 / Math.max(vw, vh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(vw * scale);
    canvas.height = Math.round(vh * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setImage(canvas.toDataURL("image/jpeg", 0.85));
    stopCamera();
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") setImage(await shrink(reader.result));
    };
    reader.readAsDataURL(file);
  };

  // Submit the profile WITH the selfie attached. The selfie travels in the SQ
  // submission and the reviewer checks it together with the CNIC — one review.
  const submit = async () => {
    if (!image) return;
    setStep("submitting");
    const token = getToken();
    try {
      const res = await fetch(`${API_BASE}/profiles/${profileId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ facial: image }),
      });
      if (!res.ok) throw new Error(`submit failed (${res.status})`);
      setStep("review");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
      setStep("error");
    }
  };

  return (
    <div className="mx-auto max-w-md py-8">
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Facial Verification</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Take a clear selfie. It is submitted with your application, and the reviewer compares it to your CNIC.
        </p>

        {step === "review" ? (
          <div className="mt-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600 text-2xl dark:bg-amber-900/40 dark:text-amber-300">⏳</div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Submitted for approval</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Your application and selfie are now with the reviewer. You will be notified once it is approved — no need to submit again.
            </p>
            <button
              onClick={() => { window.location.href = `/profiles/${profileId}`; }}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Back to profile
            </button>
          </div>
        ) : step === "error" ? (
          <div className="mt-6 text-center">
            <p className="font-medium text-red-600 dark:text-red-300">Something went wrong</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{error}</p>
            <button onClick={() => { setError(""); setStep("capture"); }} className="mt-4 rounded-lg border px-4 py-2 text-sm dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">Try again</button>
          </div>
        ) : (
          <>
            <div className="mt-4 aspect-square w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              {image ? (
                <img src={image} alt="selfie" className="h-full w-full object-cover" />
              ) : cameraOn ? (
                <video ref={videoRef} className="h-full w-full object-cover" playsInline muted />
              ) : (
                <span className="text-sm text-gray-400 dark:text-gray-500">No photo yet</span>
              )}
            </div>

            {error && <p className="mt-2 text-xs text-red-500">{error}</p>}

            <div className="mt-4 space-y-2">
              {!image && !cameraOn && (
                <button onClick={startCamera} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                  Start camera
                </button>
              )}
              {cameraOn && (
                <button onClick={capture} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                  Capture
                </button>
              )}
              {image && (
                <div className="flex gap-2">
                  <button onClick={() => setImage(null)} className="flex-1 rounded-lg border px-4 py-2 text-sm dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">Retake</button>
                  <button onClick={submit} disabled={step === "submitting"} className="flex-1 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
                    {step === "submitting" ? "Submitting…" : "Submit for approval"}
                  </button>
                </div>
              )}
              {!image && (
                <label className="block w-full cursor-pointer rounded-lg border border-dashed px-4 py-2 text-center text-sm text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800">
                  or upload a photo
                  <input type="file" accept="image/*" className="hidden" onChange={onFile} />
                </label>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
