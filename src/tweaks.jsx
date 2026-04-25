// Tweaks panel

function TweaksPanel({ tweaks, setTweaks }) {
  const update = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    try {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
    } catch(e) {}
  };
  const themes = [
    { id: 'zhusha', l: '朱砂', c: '#C8382E' },
    { id: 'qing', l: '青花', c: '#1E5FA4' },
    { id: 'mo', l: '水墨', c: '#1A1613' },
    { id: 'huang', l: '皇金', c: '#B8831C' },
  ];
  return (
    <div className="tweaks-panel">
      <div className="tweaks-head">
        <h4>❖ 调整 · Tweaks</h4>
      </div>
      <div className="tweak-group">
        <div className="tweak-group-label">主题色</div>
        <div className="tweak-options">
          {themes.map(t => (
            <button key={t.id} className={`tweak-opt ${tweaks.theme === t.id ? 'active' : ''}`} onClick={() => update('theme', t.id)}>
              <span className="swatch" style={{background:t.c}}></span>
              {t.l}
            </button>
          ))}
        </div>
      </div>
      <div className="tweak-group">
        <div className="tweak-group-label">字体</div>
        <div className="tweak-options">
          {[{id:'serif',l:'衬线'},{id:'sans',l:'无衬线'},{id:'brush',l:'书法'}].map(f => (
            <button key={f.id} className={`tweak-opt ${tweaks.font === f.id ? 'active' : ''}`} onClick={() => update('font', f.id)}>{f.l}</button>
          ))}
        </div>
      </div>
      <div className="tweak-group">
        <div className="tweak-group-label">明暗</div>
        <div className="tweak-options">
          {[{id:'light',l:'浅 · 宣纸'},{id:'dark',l:'深 · 夜读'}].map(m => (
            <button key={m.id} className={`tweak-opt ${tweaks.mode === m.id ? 'active' : ''}`} onClick={() => update('mode', m.id)}>{m.l}</button>
          ))}
        </div>
      </div>
      <div className="tweak-group">
        <div className="tweak-group-label">版式密度</div>
        <div className="tweak-options">
          {[{id:'compact',l:'紧'},{id:'comfortable',l:'常'},{id:'airy',l:'松'}].map(d => (
            <button key={d.id} className={`tweak-opt ${tweaks.density === d.id ? 'active' : ''}`} onClick={() => update('density', d.id)}>{d.l}</button>
          ))}
        </div>
      </div>
      <div className="tweak-group" style={{marginBottom:0}}>
        <div className="tweak-group-label">Hero 风格</div>
        <div className="tweak-options">
          {[{id:'ink',l:'水墨'},{id:'bold',l:'朱色'},{id:'classic',l:'经典'}].map(h => (
            <button key={h.id} className={`tweak-opt ${tweaks.hero === h.id ? 'active' : ''}`} onClick={() => update('hero', h.id)}>{h.l}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TweaksPanel });
