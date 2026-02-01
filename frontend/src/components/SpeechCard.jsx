import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaArrowAltCircleLeft,
  FaMicrophone,
  FaStop,
  FaVolumeUp,
} from "react-icons/fa";
import AccuracyRing from "./AccuracyRing";

const SpeechCard = ({
  exercise,
  isRecordingGlobal,
  isThisRecording,
  onStart,
  onStop,
  expanded = false,
  onExpand,
  onBack,
}) => {
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);
  const streamRef = useRef(null);

  // guards
  const stopGuardRef = useRef(false);
  const isRecordingRef = useRef(false);
  const autoStoppedRef = useRef(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const [isRecording, setIsRecording] = useState(false);
  const [processing, setProcessing] = useState(false); // ✅ NEW: stop button should turn off after recording ends
  const [audioURL, setAudioURL] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [wordComparison, setWordComparison] = useState([]);
  const [transcript, setTranscript] = useState("");
  const [tips, setTips] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  /* ------------------ Whisper ------------------ */
  const sendToWhisper = async (audioBlob) => {
    const formData = new FormData();
    formData.append("file", audioBlob, "audio.webm");
    formData.append("expected", exercise.text); // ✅ send expected sentence

    const res = await fetch("http://localhost:8000/transcribe", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || "Transcription failed");
    }

    return res.json();
  };

  /* ------------------ Save attempt ------------------ */
  const saveAttemptToDB = async (exerciseId, transcriptText, score) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await fetch(
      `http://localhost:8080/api/speech-attempts/${exerciseId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          transcript: transcriptText,
          accuracy: score,
        }),
      }
    );

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || "Failed to save attempt");
    }
  };

  /* ------------------ Helpers ------------------ */
  const stopStreamTracks = () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    } catch {}
  };

  const stopRecognition = () => {
    try {
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    } catch {}
  };

  const stopRecorder = () => {
    try {
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        mediaRecorderRef.current.stop();
      }
    } catch {}
  };

  const hardStop = () => {
    stopRecognition();
    stopRecorder();
    stopStreamTracks();
  };

  /* ------------------ Accuracy ------------------ */
  const speakFeedback = (accuracyScore) => {
    if (!window.speechSynthesis) return;

    let msg = "Keep practicing!";
    if (accuracyScore > 80) msg = "Excellent pronunciation. Great job!";
    else if (accuracyScore > 50) msg = "Good effort. Try to improve clarity.";

    const utter = new SpeechSynthesisUtterance(msg);
    utter.rate = 0.9;
    utter.pitch = 1.1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const calculateAccuracy = (spokenText) => {
    const expected = (exercise.text || "").toLowerCase().trim().split(/\s+/);
    const spoken = (spokenText || "").toLowerCase().trim().split(/\s+/);

    let matched = 0;

    const comparison = expected.map((word) => {
      const ok = spoken.includes(word);
      if (ok) matched++;
      return { word, ok };
    });

    const score = expected.length
      ? Math.round((matched / expected.length) * 100)
      : 0;

    setWordComparison(comparison);
    setAccuracy(score);

    if (score >= 80)
      setTips("Excellent! Try increasing speed slightly next time.");
    else if (score >= 50)
      setTips("Good effort. Focus on missing words highlighted in red.");
    else setTips("Speak slower and clearly. Try repeating sentence in parts.");

    speakFeedback(score);
    return score;
  };

  /* ------------------ Stop recording ------------------ */
  const stopRecording = () => {
    // ✅ stop only if recording
    if (!isRecordingRef.current) return;
    if (stopGuardRef.current) return;

    stopGuardRef.current = true;

    // ✅ IMPORTANT FIX:
    // Turn OFF the stop button immediately when recording ends
    isRecordingRef.current = false;
    setIsRecording(false);
    setProcessing(true); // now we are processing/transcribing
    onStop?.();

    stopRecognition();
    stopRecorder();

    // cleanup mic tracks
    setTimeout(() => stopStreamTracks(), 400);
  };

  /* ------------------ Start recording ------------------ */
  const startRecording = async () => {
    if (processing) return; // ✅ don't allow new record while processing previous one
    if (isRecordingRef.current) return;
    if (isRecordingGlobal && !isThisRecording) return;

    setSaveError("");
    setSaving(false);
    setAccuracy(null);
    setWordComparison([]);
    setTranscript("");
    setTips("");
    setAudioURL(null);

    stopGuardRef.current = false;
    autoStoppedRef.current = false;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        // mic cleanup
        stopStreamTracks();

        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        setAudioURL(URL.createObjectURL(blob));

        try {
          const result = await sendToWhisper(blob);
          const text = (result.text || "").trim();

          if (text) {
            setTranscript(text);

            const score = calculateAccuracy(text);

            try {
              setSaving(true);
              await saveAttemptToDB(exercise.id, text, score);
            } catch (e) {
              setSaveError(e.message || "Failed to save attempt");
            } finally {
              setSaving(false);
            }
          } else {
            setSaveError("Could not detect speech. Try again.");
          }
        } catch (e) {
          setSaveError(e.message || "Transcription failed");
        } finally {
          // ✅ reset processing + guard after everything is done
          stopGuardRef.current = false;
          setProcessing(false);
        }
      };

      // ✅ optional SpeechRecognition auto stop
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        recognitionRef.current = rec;

        rec.lang = "en-US";
        rec.continuous = false;
        rec.interimResults = false;

        rec.onresult = (event) => {
          const spokenText = event.results?.[0]?.[0]?.transcript || "";
          if (spokenText) {
            // Optional immediate UI feedback
            setTranscript(spokenText);
            calculateAccuracy(spokenText);

            if (!autoStoppedRef.current) {
              autoStoppedRef.current = true;
              stopRecording(); // ✅ will instantly switch Stop->Record
            }
          }
        };

        rec.onend = () => {
          if (!autoStoppedRef.current) {
            autoStoppedRef.current = true;
            stopRecording(); // ✅ will instantly switch Stop->Record
          }
        };

        try {
          rec.start();
        } catch {}
      }

      recorder.start();

      isRecordingRef.current = true;
      setIsRecording(true);
      setProcessing(false);
      onStart?.();
    } catch (e) {
      setSaveError(e.message || "Microphone permission failed");
      hardStop();
      isRecordingRef.current = false;
      setIsRecording(false);
      setProcessing(false);
      onStop?.();
    }
  };

  /* ------------------ local history ------------------ */
  useEffect(() => {
    if (accuracy === null) return;

    const history = JSON.parse(localStorage.getItem("speechAccuracy") || "[]");
    history.push({
      title: exercise.title,
      accuracy,
      date: new Date().toISOString(),
    });

    localStorage.setItem("speechAccuracy", JSON.stringify(history));
  }, [accuracy, exercise.title]);

  useEffect(() => {
    return () => hardStop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playAudio = () => {
    if (!audioURL) return;
    new Audio(audioURL).play();
  };

  return (
    <>
      {/* BACKDROP */}
      {expanded && (
        <div className="fixed inset-0 bg-black/60 z-40" onClick={onBack} />
      )}

      <motion.div
        layout
        onClick={!expanded ? onExpand : undefined}
        whileHover={!expanded ? { scale: 1.03 } : {}}
        className={`bg-gradient-to-br from-gray-800 to-gray-900
        border border-gray-700 rounded-2xl shadow-xl flex flex-col
        cursor-pointer z-50
        ${
          expanded
            ? `fixed top-[15%] left-1/2 w-[80vw] h-[80vh] -translate-x-1/2 p-8 overflow-y-auto`
            : "p-5"
        }`}
      >
        {/* BACK BUTTON */}
        {expanded && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
            className="mb-4 w-fit px-4 py-2 rounded-lg
            bg-gray-700 text-white font-semibold
            border border-gray-600
            hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500
            hover:shadow-lg transition-all flex items-center gap-2"
          >
            <FaArrowAltCircleLeft /> Back
          </button>
        )}

        <FaMicrophone className="text-3xl text-purple-400 mb-4" />

        <h3 className="text-xl font-bold text-white mb-2">{exercise.title}</h3>
        <p className="text-sm text-slate-400 mb-4">{exercise.desc}</p>

        {/* EXPECTED TEXT */}
        <div className="bg-black/40 border border-gray-700 rounded-lg p-4 mb-4 text-slate-300">
          “{exercise.text}”
        </div>

        {transcript && (
          <div className="bg-black/40 border border-gray-700 rounded-lg p-4 mb-4 text-slate-300">
            <div className="text-cyan-400 font-semibold mb-1">AI Transcript:</div>
            {transcript}
          </div>
        )}

        {tips && (
          <div className="text-sm text-yellow-300 mb-4">
            <span className="font-semibold">AI Tip:</span> {tips}
          </div>
        )}

        {/* WORD FEEDBACK */}
        {wordComparison.length > 0 && (
          <div className="mb-4 text-sm">
            <span className="font-semibold text-cyan-400">Word feedback:</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {wordComparison.map((w, i) => (
                <span
                  key={i}
                  className={`px-2 py-1 rounded-md text-xs font-semibold
                  ${
                    w.ok
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {w.word}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ACCURACY */}
        {accuracy !== null && <AccuracyRing accuracy={accuracy} />}

        {saveError && <p className="text-red-400 text-xs mt-2">{saveError}</p>}
        {saving && (
          <p className="text-gray-400 text-xs mt-2">Saving attempt...</p>
        )}
        {processing && !saving && (
          <p className="text-gray-400 text-xs mt-2">Processing audio...</p>
        )}

        {/* ✅ CONTROLS */}
        <div className="flex gap-3 mt-auto">
          {/* ✅ NON-EXPANDED MODE: Record button ONLY opens expanded view */}
          {!expanded ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onExpand?.();
              }}
              className="flex-1 flex items-center justify-center gap-2
              px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-600
              text-white font-semibold"
            >
              <FaMicrophone /> Record
            </button>
          ) : (
            <>
              {/* ✅ Expanded mode controls */}
              {!isRecording ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startRecording();
                  }}
                  disabled={processing || saving}
                  className={`flex-1 flex items-center justify-center gap-2
                  px-4 py-2 rounded-lg text-white font-semibold
                  ${
                    processing || saving
                      ? "bg-purple-500/60 cursor-not-allowed"
                      : "bg-purple-500 hover:bg-purple-600"
                  }`}
                >
                  <FaMicrophone /> Record
                </button>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    stopRecording();
                  }}
                  className="flex-1 flex items-center justify-center gap-2
                  px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600
                  text-white font-semibold"
                >
                  <FaStop /> Stop
                </button>
              )}
            </>
          )}

          {/* Playback */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playAudio();
            }}
            disabled={!audioURL}
            className={`px-4 py-2 rounded-lg border
            ${
              audioURL
                ? "border-green-500 text-green-400 hover:bg-green-500/10"
                : "border-gray-600 text-gray-500"
            }`}
          >
            <FaVolumeUp />
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default SpeechCard;
