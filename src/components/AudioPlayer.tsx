import { useEffect, useState } from 'react';

interface Props {
  audioUrl?: string;
  script?: string;
  /** Show the transcript toggle (always shown in review). */
  allowTranscript: boolean;
  revealTranscript?: boolean;
}

const hasSpeech = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/**
 * Plays a legally supplied audio file, or reads an original script aloud with the
 * browser's speech synthesis so listening items need no copyrighted recordings.
 */
export function AudioPlayer({ audioUrl, script, allowTranscript, revealTranscript }: Props) {
  const [speaking, setSpeaking] = useState(false);
  const [showScript, setShowScript] = useState(false);

  useEffect(
    () => () => {
      if (hasSpeech()) window.speechSynthesis.cancel();
    },
    [script],
  );

  if (audioUrl) {
    return (
      <div className="audio">
        <audio controls src={audioUrl} preload="none">
          Your browser does not support audio playback.
        </audio>
      </div>
    );
  }
  if (!script) return null;

  const play = () => {
    if (!hasSpeech()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(script);
    u.lang = 'en-US';
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };
  const stop = () => {
    if (hasSpeech()) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const transcriptVisible = revealTranscript || showScript;
  return (
    <div className="audio">
      <div className="audio-controls">
        {hasSpeech() ? (
          <button type="button" className="btn" onClick={speaking ? stop : play}>
            <span aria-hidden="true">{speaking ? '■' : '▶'}</span>{' '}
            {speaking ? 'Stop audio' : 'Play audio'}
          </button>
        ) : (
          <span className="muted">
            Audio playback (text-to-speech) is not available in this browser.
          </span>
        )}
        {(allowTranscript || !hasSpeech()) && !revealTranscript && (
          <button
            type="button"
            className="btn btn-ghost"
            aria-expanded={showScript}
            onClick={() => setShowScript((s) => !s)}
          >
            {showScript ? 'Hide transcript' : 'Show transcript'}
          </button>
        )}
      </div>
      <p className="muted small">
        Audio is an original script read by your browser’s text-to-speech voice.
      </p>
      {transcriptVisible && (
        <blockquote className="transcript">
          <strong>Transcript:</strong> {script}
        </blockquote>
      )}
    </div>
  );
}
