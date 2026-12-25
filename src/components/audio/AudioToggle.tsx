import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { journalAudio } from '../../lib/audio';

export function AudioToggle() {
  const [on, setOn] = useState(() => journalAudio.isEnabled());
  const available = journalAudio.isAvailable();

  useEffect(() => journalAudio.subscribe(setOn), []);

  if (!available) return null;

  return (
    <button
      type="button"
      className="audio-btn"
      aria-pressed={on}
      aria-label={on ? 'Mute ambient reading room audio' : 'Play ambient reading room audio'}
      title={on ? 'Mute ambient audio' : 'Play ambient audio'}
      onClick={() => journalAudio.toggle()}
    >
      {on ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
    </button>
  );
}
