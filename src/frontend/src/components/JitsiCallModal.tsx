import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Maximize2,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  RefreshCw,
  Video,
  VideoOff,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CallStatus } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────
interface JitsiCallModalProps {
  open: boolean;
  roomId: string;
  displayName: string;
  requestId: bigint;
  callStatus?: CallStatus;
  onClose: (durationSeconds: number) => void;
}

// ─── Timer hook ───────────────────────────────────────────────────────────────
function useCallTimer(active: boolean) {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (active) {
      setSeconds(0);
      intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active]);

  return seconds;
}

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

// ─── Pulsing dot ─────────────────────────────────────────────────────────────
function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
    </span>
  );
}

// ─── Error state ──────────────────────────────────────────────────────────────
function CallErrorState({
  message,
  onRetry,
  onClose,
}: {
  message: string;
  onRetry: () => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-12 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>
      <div>
        <p className="font-display font-semibold text-foreground text-base">
          Call Unavailable
        </p>
        <p className="text-sm text-muted-foreground mt-1.5 max-w-xs leading-relaxed">
          {message}
        </p>
      </div>
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onClose}
          data-ocid="jitsi_call.error_close_button"
        >
          Close
        </Button>
        <Button
          type="button"
          size="sm"
          className="btn-primary gap-2"
          onClick={onRetry}
          data-ocid="jitsi_call.retry_button"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry
        </Button>
      </div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function JitsiCallModal({
  open,
  roomId,
  displayName,
  requestId,
  onClose,
}: JitsiCallModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [callStarted, setCallStarted] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const startTimeRef = useRef<number>(0);
  const duration = useCallTimer(callStarted);

  // Guard: invalid roomId
  const roomIdInvalid = !roomId || roomId.trim() === "";

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setIframeLoaded(false);
      setIframeError(false);
      setCallStarted(false);
      setMicMuted(false);
      setVideoOff(false);
      startTimeRef.current = Date.now();
    }
  }, [open]);

  function handleIframeLoad() {
    setIframeLoaded(true);
    setIframeError(false);
    setCallStarted(true);
    startTimeRef.current = Date.now();
  }

  function handleIframeError() {
    setIframeError(true);
    setIframeLoaded(false);
    setCallStarted(false);
  }

  function handleRetry() {
    setIframeError(false);
    setIframeLoaded(false);
    setRetryKey((k) => k + 1);
  }

  function handleClose() {
    const elapsed = callStarted
      ? Math.round((Date.now() - startTimeRef.current) / 1000)
      : 0;
    setCallStarted(false);
    onClose(elapsed);
  }

  // Build Jitsi URL with correct hash-fragment config
  const encodedName = encodeURIComponent(displayName || "LandChain User");
  const safeRoomId = roomId?.trim() || "";
  const jitsiUrl = safeRoomId
    ? [
        `https://meet.jit.si/${encodeURIComponent(safeRoomId)}`,
        `#userInfo.displayName=${encodedName}`,
        "&config.startWithAudioMuted=false",
        "&config.startWithVideoMuted=false",
        "&config.prejoinPageEnabled=false",
        "&config.disableDeepLinking=true",
        "&interfaceConfig.SHOW_JITSI_WATERMARK=false",
        "&interfaceConfig.SHOW_WATERMARK_FOR_GUESTS=false",
      ].join("")
    : "";

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="jitsi-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            onClick={handleClose}
            data-ocid="jitsi_call.backdrop"
          />

          {/* Modal */}
          <motion.div
            key="jitsi-modal"
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 pointer-events-none"
            data-ocid="jitsi_call.dialog"
          >
            <div className="pointer-events-auto w-full h-full sm:h-auto sm:max-w-4xl sm:max-h-[90vh] bg-card border border-border rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col">
              {/* ── Header bar ── */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-card border-b border-border flex-shrink-0">
                {/* Left: room info */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Video className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-foreground text-sm truncate">
                      LandChain Video Call
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground truncate">
                      {safeRoomId || "No room assigned"}
                    </p>
                  </div>
                </div>

                {/* Center: live badge + timer */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {callStarted && (
                    <>
                      <Badge
                        variant="outline"
                        className="gap-1.5 text-xs font-mono border-primary/30 bg-primary/5 text-primary px-2 py-0.5"
                        data-ocid="jitsi_call.live_badge"
                      >
                        <LiveDot />
                        LIVE
                      </Badge>
                      <span
                        className="font-mono text-sm text-foreground tabular-nums"
                        data-ocid="jitsi_call.timer"
                      >
                        {formatDuration(duration)}
                      </span>
                    </>
                  )}
                  {!iframeLoaded && !iframeError && !roomIdInvalid && (
                    <Badge
                      variant="outline"
                      className="text-xs text-muted-foreground border-border"
                      data-ocid="jitsi_call.loading_state"
                    >
                      Connecting…
                    </Badge>
                  )}
                </div>

                {/* Right: controls */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={() => setMicMuted((v) => !v)}
                    aria-label={
                      micMuted ? "Unmute microphone" : "Mute microphone"
                    }
                    data-ocid="jitsi_call.mic_toggle"
                  >
                    {micMuted ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={() => setVideoOff((v) => !v)}
                    aria-label={videoOff ? "Turn on camera" : "Turn off camera"}
                    data-ocid="jitsi_call.video_toggle"
                  >
                    {videoOff ? (
                      <VideoOff className="w-4 h-4" />
                    ) : (
                      <Video className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex"
                    onClick={() => {
                      const el = document.querySelector(
                        "[data-ocid='jitsi_call.dialog'] > div",
                      ) as HTMLElement | null;
                      el?.requestFullscreen?.();
                    }}
                    aria-label="Full screen"
                    data-ocid="jitsi_call.fullscreen_button"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive hover:bg-destructive/10"
                    onClick={handleClose}
                    aria-label="End call"
                    data-ocid="jitsi_call.close_button"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* ── Content area ── */}
              <div className="relative flex-1 bg-black min-h-[400px] sm:min-h-[500px]">
                {/* Guard: no roomId */}
                {roomIdInvalid ? (
                  <CallErrorState
                    message="Call room not available. Please try again or ask the seller to re-accept your request."
                    onRetry={handleClose}
                    onClose={handleClose}
                  />
                ) : iframeError ? (
                  /* Iframe load error */
                  <CallErrorState
                    message="Failed to connect to the call room. Check your internet connection and try again."
                    onRetry={handleRetry}
                    onClose={handleClose}
                  />
                ) : (
                  <>
                    {/* Loading spinner overlay */}
                    {!iframeLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black z-10">
                        <div className="relative">
                          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <Phone className="w-7 h-7 text-primary" />
                          </div>
                          <span className="absolute inset-0 rounded-2xl ring-2 ring-primary/40 animate-ping" />
                        </div>
                        <p className="text-sm text-muted-foreground font-body">
                          Connecting to call room…
                        </p>
                        <p className="font-mono text-xs text-muted-foreground/60">
                          meet.jit.si / {safeRoomId}
                        </p>
                      </div>
                    )}

                    <iframe
                      key={`${safeRoomId}-${requestId.toString()}-${retryKey}`}
                      src={jitsiUrl}
                      title="LandChain Video Call"
                      allow="camera; microphone; display-capture; fullscreen; autoplay"
                      allowFullScreen
                      className="w-full h-full min-h-[400px] sm:min-h-[500px] border-none"
                      onLoad={handleIframeLoad}
                      onError={handleIframeError}
                      data-ocid="jitsi_call.iframe"
                    />
                  </>
                )}
              </div>

              {/* ── Footer bar ── */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-card border-t border-border flex-shrink-0">
                <p className="text-xs text-muted-foreground font-body">
                  Connected as{" "}
                  <span className="font-semibold text-foreground">
                    {displayName || "Anonymous"}
                  </span>
                </p>
                <Button
                  type="button"
                  size="sm"
                  className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs"
                  onClick={handleClose}
                  data-ocid="jitsi_call.end_call_button"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  End Call
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
