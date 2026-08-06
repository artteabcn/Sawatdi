// Uses the Web Speech API (speechSynthesis) for Thai TTS where available.
// Falls back gracefully when the voice is missing.

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickThaiVoice(): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === 'undefined') return null;
  if (cachedVoice) return cachedVoice;
  const voices = speechSynthesis.getVoices();
  cachedVoice = voices.find((v) => v.lang.toLowerCase().startsWith('th')) ?? null;
  return cachedVoice;
}

export function speakThai(text: string, rate = 0.9): void {
  if (typeof speechSynthesis === 'undefined') return;
  if (speechSynthesis.speaking) speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickThaiVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = 'th-TH';
  }
  utterance.rate = rate;
  speechSynthesis.speak(utterance);
}

export function thaiVoiceAvailable(): boolean {
  return pickThaiVoice() !== null;
}
