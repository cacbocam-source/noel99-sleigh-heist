let audioCtx = null;
let muted = false;
function beep(freq, dur = 0.08, type = "square", vol = 0.06) {
  if (muted) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

function playFanfare() {
  const notes = [523, 659, 784, 1047, 784, 1047];
  notes.forEach((f, i) => setTimeout(() => beep(f, 0.16, "square", 0.07), i * 110));
}

muteBtn.addEventListener("click", () => {
  muteBtn.blur?.();
  muted = !muted;
  muteBtn.setAttribute("aria-pressed",String(!muted));
  muteBtn.textContent = muted ? "SFX OFF" : "SFX ON";
});

// James Lord Pierpont, Jingle Bells. Public-domain refrain melody in C.
// College Songs, ed. Henry Randall Waite, Oliver Ditson, 1887, p. 70.
// MIDI note numbers with durations in eighth notes, rendered as an 8-bit pulse.
const carol = (() => {
  const bells = [[64,2],[64,2],[64,4],[64,2],[64,2],[64,4],
    [64,2],[67,2],[60,3],[62,1],[64,8]];
  const ride = [[65,2],[65,2],[65,3],[65,1],[65,2],[64,2],[64,2],[64,1],[64,1]];
  const melody = [
    ...bells,...ride,[64,2],[62,2],[62,2],[64,2],[62,4],[67,4],
    ...bells,...ride,[67,2],[67,2],[65,2],[62,2],[60,8]
  ];
  const button = document.getElementById("music-btn");
  let enabled = true, source = null, buffer = null;
  function renderTune(ctx) {
    // Render once, then let the audio device clock handle looping.
    const sampleRate = 22050;
    const unit = Math.round(sampleRate * 60 / (128 * 2));
    const length = melody.reduce((n,[,beats])=>n+beats*unit,0);
    const result = ctx.createBuffer(1,length,sampleRate);
    const samples = result.getChannelData(0);
    let offset = 0;
    for (const [pitch,beats] of melody) {
      const frequency = 440 * 2 ** ((pitch-69)/12);
      const duration = beats*unit;
      for(let i=0;i<duration;i++){
        const phase = (i * frequency / sampleRate) % 1;
        const pulse = phase < 0.5 ? 1 : -1;
        const envelope = Math.min(1,i/180,(duration-i)/1120) * Math.exp(-3.4*i/sampleRate);
        samples[offset++] = Math.round(127*pulse*envelope)/127;
      }
    }
    return result;
  }
  function stop() {
    if (source) { source.stop(); source.disconnect(); source = null; }
  }
  function sync() {
    if (!enabled || document.hidden || !running) { stop(); return; }
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state !== "running") audioCtx.resume().catch(()=>{});
      if (source) return;
      buffer ||= renderTune(audioCtx);
      const gain = audioCtx.createGain();
      gain.gain.value = 0.028;
      const player = audioCtx.createBufferSource();
      player.buffer = buffer;
      player.loop = true;
      player.connect(gain);
      gain.connect(audioCtx.destination);
      player.onended = () => gain.disconnect();
      player.start();
      source = player;
    } catch {
      enabled = false;
      button.textContent = "♫ —";
      button.setAttribute("aria-pressed","false");
    }
  }
  button.addEventListener("click",()=>{
    button.blur();
    enabled = !enabled;
    button.textContent = enabled ? "♫ ON" : "♫ OFF";
    button.setAttribute("aria-pressed",String(enabled));
    sync();
  });
  document.addEventListener("visibilitychange",sync);
  return {sync,stop};
})();
