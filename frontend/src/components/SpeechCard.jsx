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

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [wordComparison, setWordComparison] = useState([]);

  // 🔹 Add this helper function ABOVE startRecording
const sendToWhisper = async (audioBlob) => {
  const formData = new FormData();
  formData.append("file", audioBlob);

  const res = await fetch("http://localhost:8000/transcribe", {
    method: "POST",
    body: formData,
  });

  return res.json();
};


  /* ------------------ RECORDING ------------------ */
  const startRecording = async () => {
    if (isRecordingGlobal && !isThisRecording) return;

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    audioChunksRef.current = [];

    mediaRecorderRef.current.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };

    mediaRecorderRef.current.onstop = async () => {
  const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
  setAudioURL(URL.createObjectURL(blob));

  // 🧠 Send audio to Whisper backend
  const result = await sendToWhisper(blob);

  if (result.text) {
    setTranscript(result.text);
    calculateAccuracy(result.text);
  }
};


    mediaRecorderRef.current.start();

    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        calculateAccuracy(spokenText);
      };

      recognitionRef.current.start();
    }

    setIsRecording(true);
    onStart?.();
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    recognitionRef.current?.stop();
    setIsRecording(false);
    onStop?.();
  };

  /* ------------------ PLAYBACK ------------------ */
  const playAudio = () => {
    if (!audioURL) return;
    new Audio(audioURL).play();
  };

  /* ------------------ ACCURACY + WORD CHECK ------------------ */
  const calculateAccuracy = (spokenText) => {
    const expected = exercise.text.toLowerCase().split(" ");
    const spoken = spokenText.toLowerCase().split(" ");

    let matched = 0;

    const comparison = expected.map((word) => {
      const ok = spoken.includes(word);
      if (ok) matched++;
      return { word, ok };
    });

    const score = Math.round((matched / expected.length) * 100);

    setWordComparison(comparison);
    setAccuracy(score);
    speakFeedback(score);
  };

  /* ------------------ SAVE HISTORY ------------------ */
  useEffect(() => {
    if (accuracy === null) return;

    const history = JSON.parse(
      localStorage.getItem("speechAccuracy") || "[]"
    );

    history.push({
      title: exercise.title,
      accuracy,
      date: new Date().toISOString(),
    });

    localStorage.setItem("speechAccuracy", JSON.stringify(history));
  }, [accuracy, exercise.title]);

  /* ------------------ AI VOICE FEEDBACK ------------------ */
  const speakFeedback = (accuracy) => {
    if (!window.speechSynthesis) return;

    let msg = "Keep practicing!";
    if (accuracy > 80) msg = "Excellent pronunciation. Great job!";
    else if (accuracy > 50) msg = "Good effort. Try to improve clarity.";

    const utter = new SpeechSynthesisUtterance(msg);
    utter.rate = 0.9;
    utter.pitch = 1.1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  return (
    <>
      {/* BACKDROP */}
      {expanded && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={onBack}
        />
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
    ? `fixed top-[15%] left-1/2 w-[80vw] h-[80vh] -translate-x-1/2 p-8
       ${wordComparison.length > 0 ? "overflow-y-auto" : "overflow-hidden"}`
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

        <h3 className="text-xl font-bold text-white mb-2">
          {exercise.title}
        </h3>

        <p className="text-sm text-slate-400 mb-4">{exercise.desc}</p>

        {/* EXPECTED TEXT */}
        
        <div className="bg-black/40 border border-gray-700 rounded-lg p-4 mb-4 text-slate-300">
          “{exercise.text}”
        </div>

        {/* WORD FEEDBACK */}
        {wordComparison.length > 0 && (
          <div className="mb-4 text-sm">
            <span className="font-semibold text-cyan-400">
              Word feedback:
            </span>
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
{accuracy !== null && (
  <AccuracyRing accuracy={accuracy} />
)}

        {/* CONTROLS */}
        <div className="flex gap-3 mt-auto">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="flex-1 flex items-center justify-center gap-2
              px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-600
              text-white font-semibold"
            >
              <FaMicrophone /> Record
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="flex-1 flex items-center justify-center gap-2
              px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600
              text-white font-semibold"
            >
              <FaStop /> Stop
            </button>
          )}

          <button
            onClick={playAudio}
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
