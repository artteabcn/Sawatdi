// Thai text-to-speech through the browser's Web Speech API: free, and it uses
// whichever Thai voice the device has installed.

function pickThaiVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return voices.find((v) => v.lang.toLowerCase().startsWith('th'));
}

function showNotice(message: string): void {
  document.querySelector('.speak-notice')?.remove();
  const notice = document.createElement('div');
  notice.className = 'speak-notice';
  notice.setAttribute('role', 'status');
  notice.textContent = message;
  document.body.appendChild(notice);
  setTimeout(() => notice.remove(), 5000);
}

/** Speak Thai text. Shows `unavailable` when the device has no Thai voice. */
export function speakThai(text: string, unavailable: string): void {
  if (typeof speechSynthesis === 'undefined') return showNotice(unavailable);
  const voices = speechSynthesis.getVoices();
  const voice = pickThaiVoice(voices);
  // An empty list only means voices are still loading, so try anyway.
  if (!voice && voices.length > 0) return showNotice(unavailable);

  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'th-TH';
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}
