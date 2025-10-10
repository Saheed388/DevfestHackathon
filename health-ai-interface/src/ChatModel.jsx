import React, { useState, useRef, useEffect } from "react";

/**
 * Chat modal that posts to /search (POST { query: string })
 * Expects response: { query: "...", answer: "..." }
 *
 * Optional: simple voice capture (browser MediaRecorder). If enabled,
 * you should implement a backend endpoint /speech-to-text to accept the audio.
 */

export default function ChatModal({ onClose }) {
  const [messages, setMessages] = useState([
    { id: 0, from: "bot", text: "Hello — ask me about primary health care facilities." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const scrollRef = useRef();

  useEffect(() => {
    // scroll to bottom on new message
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text || loading) return;
    const userMsg = { id: Date.now(), from: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    

    try {
      const resp = await fetch("https://datagrind-backend-latest.onrender.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
        signal: AbortSignal.timeout(30000),
      });

      if (!resp.ok) {
        const textErr = await resp.text();
        throw new Error(`Server error: ${resp.status} ${textErr}`);
      }

      const data = await resp.json();
      const botText = data?.answer || "No relevant information found to answer the question.";
      setMessages((m) => [...m, { id: Date.now() + 1, from: "bot", text: botText }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { id: Date.now() + 1, from: "bot", text: `Error: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // --- Voice capture (optional) ---
  const startRecording = async () => {
    if (!navigator.mediaDevices) {
      alert("Microphone not supported in this browser.");
      return;
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);
    audioChunksRef.current = [];
    mediaRecorderRef.current.ondataavailable = (e) => audioChunksRef.current.push(e.data);
    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      // optional: send to /speech-to-text endpoint for server-side STT
      const form = new FormData();
      form.append("file", blob, "voice.webm");
      try {
        const r = await fetch("/speech-to-text", { method: "POST", body: form });
        if (r.ok) {
          const json = await r.json();
          const text = json.transcript || "";
          if (text) {
            sendMessage(text);
          } else {
            setMessages((m) => [...m, { id: Date.now(), from: "bot", text: "Couldn't transcribe audio." }]);
          }
        } else {
          setMessages((m) => [...m, { id: Date.now(), from: "bot", text: "STT service error." }]);
        }
      } catch (e) {
        setMessages((m) => [...m, { id: Date.now(), from: "bot", text: `STT Error: ${e.message}` }]);
      }
    };
    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    sendMessage(input.trim());
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="chat-modal">
        <div className="chat-header">
          <div>Ask PHC AI</div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="chat-body">
          {messages.map((m) => (
            <div key={m.id} className={`chat-message ${m.from === "user" ? "sent" : "received"}`}>
              <div className="message-text">{m.text}</div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>

        <form className="chat-input-area" onSubmit={onSubmit}>
          <div className="left-controls">
            <button
              type="button"
              className={`record-btn ${recording ? "recording" : ""}`}
              onClick={recording ? stopRecording : startRecording}
              title="Record voice (optional)"
            >
              {recording ? "Stop" : "🎤"}
            </button>
          </div>

          <input
            className="chat-input"
            placeholder="Ask about facilities, services, etc..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button className="send-btn" style={{backgroundColor:"#006d77" }} type="submit" disabled={loading || !input.trim()}>
            {loading ? "..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
