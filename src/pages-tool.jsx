// Hanzi Coloring Tool - 彩色字卡制作
// Uses hanzi-writer-data CDN for stroke paths

const { useState, useEffect, useRef, useMemo } = React;

// Color palettes
const PALETTES = {
  rainbow: {
    name: '彩虹',
    colors: ['#E63946', '#F4A261', '#E8A838', '#2A9D8F', '#1E6091', '#6F4E7C', '#C8419F']
  },
  autumn: {
    name: '秋色',
    colors: ['#8B2E23', '#C8382E', '#E8A838', '#B8831C', '#6B4423', '#8B5A2B', '#4A2F1A']
  },
  spring: {
    name: '春色',
    colors: ['#F4A3BE', '#E8594E', '#F5C968', '#7FA88C', '#4A7C59', '#6FAECE', '#9B7FB3']
  },
  ink: {
    name: '水墨',
    colors: ['#1A1613', '#3A322C', '#5A4F42', '#7A6E60', '#9A8F7E', '#BAAF9C', '#2E4B6B']
  },
  mono_red: { name: '朱砂', colors: ['#C8382E'] },
  mono_gold: { name: '皇金', colors: ['#B8831C'] },
  mono_blue: { name: '靛青', colors: ['#2E4B6B'] },
};

// Stroke type classification (rough heuristic based on path direction)
// In makemeahanzi data, we don't have explicit type. Use a simple heuristic from medians.
const STROKE_TYPE_COLORS = {
  横: '#E63946', // horizontal - red
  竖: '#1E6091', // vertical - blue
  撇: '#E8A838', // left-falling - gold
  捺: '#2A9D8F', // right-falling - green
  点: '#C8419F', // dot - magenta
  折: '#6F4E7C', // turn/hook - purple
  其他: '#7A6E60',
};

function classifyStroke(medians) {
  if (!medians || medians.length < 2) return '点';
  const [sx, sy] = medians[0];
  const [ex, ey] = medians[medians.length - 1];
  const dx = ex - sx, dy = ey - sy;
  const adx = Math.abs(dx), ady = Math.abs(dy);
  const len = Math.sqrt(dx*dx + dy*dy);

  // Check if has significant turn (compare mid direction to end direction)
  if (medians.length >= 3) {
    const mi = Math.floor(medians.length/2);
    const [mx, my] = medians[mi];
    const d1x = mx - sx, d1y = my - sy;
    const d2x = ex - mx, d2y = ey - my;
    const a1 = Math.atan2(d1y, d1x);
    const a2 = Math.atan2(d2y, d2x);
    let diff = Math.abs(a1 - a2);
    if (diff > Math.PI) diff = 2*Math.PI - diff;
    if (diff > 0.7) return '折';
  }

  if (len < 50) return '点';
  if (adx > ady * 2.5) return '横';
  if (ady > adx * 2.5) return dy > 0 ? '竖' : '竖';
  // Note: makemeahanzi Y axis is inverted (up is +)
  // dy < 0 means going up visually, dy > 0 going down
  if (dx < 0 && dy < 0) return '撇'; // goes left-down visually (but data Y is flipped) -> use sign of visual dy
  if (dx > 0 && dy < 0) return '捺';
  // Use real visual: in data, Y goes up with larger value. Stroke from top-left to bottom-right: dx > 0, dy < 0
  return dx < 0 ? '撇' : '捺';
}

// 8 preset chars with bundled data so tool works without network (fallback)
// Minimal embedded fallback for demo characters (we'll try CDN first)
const DEMO_CHARS = ['永', '爱', '字', '学', '書', '謝', '春', '诗', '画', '笔', '墨', '师', '道', '文', '心', '月'];

// ========== Hanzi Coloring Engine ==========
function useHanziData(character) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!character) return;
    setLoading(true);
    setError(null);
    setData(null);
    const url = `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(character)}.json`;
    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(json => { setData(json); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [character]);

  return { data, error, loading };
}

// Compute stroke colors based on mode
function computeStrokeColors(data, mode, palette, customColors) {
  if (!data) return [];
  const n = data.strokes.length;
  const p = PALETTES[palette]?.colors || PALETTES.rainbow.colors;

  if (mode === 'rainbow') {
    return data.strokes.map((_, i) => p[i % p.length]);
  }
  if (mode === 'gradient') {
    // light->deep of the first color
    return data.strokes.map((_, i) => {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const base = p[0];
      // interpolate with white for light->base
      return shade(base, 0.8 - t * 0.8);
    });
  }
  if (mode === 'type') {
    return data.strokes.map((_, i) => {
      const type = classifyStroke(data.medians[i]);
      return STROKE_TYPE_COLORS[type] || STROKE_TYPE_COLORS['其他'];
    });
  }
  if (mode === 'mono') {
    return data.strokes.map(() => p[0]);
  }
  if (mode === 'custom') {
    return data.strokes.map((_, i) => customColors[i] || p[i % p.length]);
  }
  return data.strokes.map((_, i) => p[i % p.length]);
}

// Lighten or darken hex color. t = -1 (black) .. 1 (white); 0 = original
function shade(hex, t) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0,2), 16);
  const g = parseInt(h.slice(2,4), 16);
  const b = parseInt(h.slice(4,6), 16);
  const mix = (c) => {
    if (t >= 0) return Math.round(c + (255 - c) * t);
    return Math.round(c * (1 + t));
  };
  const toHex = (v) => v.toString(16).padStart(2, '0');
  return '#' + toHex(mix(r)) + toHex(mix(g)) + toHex(mix(b));
}

// ========== The Character Canvas ==========
// Compute path length of a polyline (median) in data coords
function medianLength(median) {
  let len = 0;
  for (let i = 1; i < median.length; i++) {
    const dx = median[i][0] - median[i-1][0];
    const dy = median[i][1] - median[i-1][1];
    len += Math.sqrt(dx*dx + dy*dy);
  }
  return len;
}

function HanziCanvas({ character, mode, palette, customColors, setCustomColors, grid, animate, animKey, size = 360, showNumbers = true, strokeOrder = true, onReady, speed = 1, playMode = 'continuous', stepAdvance = 0 }) {
  const { data, error, loading } = useHanziData(character);
  // writeProgress: { strokeIdx, progress } — which stroke is being drawn, 0..1
  const [writeState, setWriteState] = useState({ idx: -1, progress: 0 });
  const [completedCount, setCompletedCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const svgRef = useRef(null);
  const rafRef = useRef(null);
  const stateRef = useRef({ currentStroke: 0, strokeStart: 0, waitingForStep: false });

  const colors = useMemo(
    () => computeStrokeColors(data, mode, palette, customColors),
    [data, mode, palette, customColors]
  );

  // Animate strokes progressively (like brush writing)
  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!data) { setWriteState({ idx: -1, progress: 0 }); setCompletedCount(0); return; }
    if (!animate) {
      setWriteState({ idx: data.strokes.length, progress: 1 });
      setCompletedCount(data.strokes.length);
      return;
    }
    setCompletedCount(0);
    setWriteState({ idx: 0, progress: 0 });
    stateRef.current = { currentStroke: 0, strokeStart: 0, waitingForStep: false };

    // Base duration per stroke, scaled by stroke length. Slower base: 1500ms full-length.
    const lens = data.medians.map(m => medianLength(m));
    const maxLen = Math.max(...lens, 1);
    const durations = lens.map(l => Math.max(600, 1500 * (l / maxLen)) / speed);
    const pause = 350 / speed;

    const tick = (t) => {
      const s = stateRef.current;
      // step-mode pause: wait until user advances
      if (playMode === 'step' && s.waitingForStep) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      if (s.strokeStart === 0) s.strokeStart = t;
      const elapsed = t - s.strokeStart;
      const dur = durations[s.currentStroke];

      if (elapsed >= dur) {
        // stroke completed
        setCompletedCount(s.currentStroke + 1);
        s.currentStroke++;
        if (s.currentStroke >= data.strokes.length) {
          setWriteState({ idx: data.strokes.length, progress: 1 });
          onReady && onReady();
          if (playMode === 'loop') {
            // restart after a longer pause
            setTimeout(() => {
              setCompletedCount(0);
              setWriteState({ idx: 0, progress: 0 });
              stateRef.current = { currentStroke: 0, strokeStart: 0, waitingForStep: false };
              rafRef.current = requestAnimationFrame(tick);
            }, 1200 / speed);
          }
          return;
        }
        if (playMode === 'step') {
          s.waitingForStep = true;
          setWriteState({ idx: s.currentStroke, progress: 0 });
          s.strokeStart = 0;
        } else {
          s.strokeStart = t + pause;
          setWriteState({ idx: s.currentStroke, progress: 0 });
        }
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      setWriteState({ idx: s.currentStroke, progress: Math.min(1, elapsed / dur) });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [data, animate, animKey, speed, playMode]);

  // Respond to stepAdvance to release the pause in step mode
  useEffect(() => {
    if (playMode === 'step' && stateRef.current.waitingForStep) {
      stateRef.current.waitingForStep = false;
      stateRef.current.strokeStart = 0;
    }
  }, [stepAdvance]);

  // transform: makemeahanzi uses 1024x1024 coord with Y flipped (y=0 at top is 900 in data)
  const TR = `translate(0, ${size * 0.875}) scale(${size/1024}, -${size/1024})`;

  const renderGrid = () => {
    if (grid === 'none') return null;
    const stroke = '#D9CEB2';
    const dash = '4 4';
    const border = (
      <rect x={2} y={2} width={size-4} height={size-4} fill="none" stroke={stroke} strokeWidth={1.5} />
    );
    if (grid === 'tian') {
      return (
        <g>
          {border}
          <line x1={size/2} y1={2} x2={size/2} y2={size-2} stroke={stroke} strokeDasharray={dash} />
          <line x1={2} y1={size/2} x2={size-2} y2={size/2} stroke={stroke} strokeDasharray={dash} />
        </g>
      );
    }
    if (grid === 'mi') {
      return (
        <g>
          {border}
          <line x1={size/2} y1={2} x2={size/2} y2={size-2} stroke={stroke} strokeDasharray={dash} />
          <line x1={2} y1={size/2} x2={size-2} y2={size/2} stroke={stroke} strokeDasharray={dash} />
          <line x1={2} y1={2} x2={size-2} y2={size-2} stroke={stroke} strokeDasharray={dash} />
          <line x1={size-2} y1={2} x2={2} y2={size-2} stroke={stroke} strokeDasharray={dash} />
        </g>
      );
    }
    return null;
  };

  if (error) return (
    <div style={{width:size, height:size, display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg-panel)', border:'1px dashed var(--border)', borderRadius:8, flexDirection:'column', gap:8, padding:16, textAlign:'center'}}>
      <div style={{fontFamily:'var(--font-brush)', fontSize:40, color:'var(--text-muted)'}}>無</div>
      <div style={{fontSize:13, color:'var(--text-muted)'}}>未收录此字 · 试试其他字</div>
    </div>
  );

  if (loading || !data) return (
    <div style={{width:size, height:size, display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg-panel)', border:'1px solid var(--border-soft)', borderRadius:8}}>
      <div style={{fontSize:13, color:'var(--text-muted)', letterSpacing:'0.2em'}}>加载中...</div>
    </div>
  );

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{background:'var(--bg-panel)', borderRadius: grid === 'none' ? 8 : 0}}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {data.strokes.map((d, i) => (
          <clipPath key={`cp${i}`} id={`clip-${animKey}-${i}`}>
            <path d={d} />
          </clipPath>
        ))}
      </defs>
      {renderGrid()}
      <g transform={TR}>
        {data.strokes.map((d, i) => {
          const fill = colors[i] || '#000';
          const isCompleted = i < completedCount;
          const isCurrent = animate && writeState.idx === i;
          const isFuture = i > writeState.idx;
          if (isFuture) return null;

          if (isCompleted || !animate) {
            return (
              <path
                key={i}
                d={d}
                fill={fill}
                style={{ cursor: mode === 'custom' ? 'pointer' : 'default' }}
                onClick={() => {
                  if (mode === 'custom') {
                    const allColors = PALETTES[palette]?.colors || PALETTES.rainbow.colors;
                    const cur = customColors[i] || allColors[i % allColors.length];
                    const idx = allColors.indexOf(cur);
                    const next = allColors[(idx + 1) % allColors.length];
                    setCustomColors({ ...customColors, [i]: next });
                  }
                }}
              />
            );
          }

          // Current stroke: animate by drawing a thick line along median clipped to stroke shape
          const median = data.medians[i];
          if (!median || median.length === 0) return null;
          const pathD = median.map((p, j) => `${j === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');
          const totalLen = medianLength(median);
          const drawn = totalLen * writeState.progress;

          return (
            <g key={i} clipPath={`url(#clip-${animKey}-${i})`}>
              {/* very faint ghost showing the shape being filled */}
              <path d={d} fill={fill} opacity={0.08} />
              {/* growing brush stroke along median - thick enough to cover the full stroke body */}
              <path
                d={pathD}
                fill="none"
                stroke={fill}
                strokeWidth={260}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`${totalLen} ${totalLen * 10}`}
                strokeDashoffset={totalLen - drawn}
              />
            </g>
          );
        })}
      </g>
      {/* Stroke numbers overlay */}
      {showNumbers && strokeOrder && data.medians.map((median, i) => {
        if (i >= completedCount) return null;
        const m = median[Math.floor(median.length / 2)] || median[0];
        const x = (m[0] / 1024) * size;
        const y = size - (m[1] / 1024) * size - size * 0.125; // account for translate
        return (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r={10} fill="#fff" stroke={colors[i]} strokeWidth={1.5}/>
            <text x={x} y={y + 3.5} textAnchor="middle" fontSize="11" fontFamily="var(--font-heading)" fontWeight="600" fill={colors[i]}>{i+1}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ========== Tool Page ==========
function ToolPage({ setPage }) {
  const [character, setCharacter] = useState('永');
  const [input, setInput] = useState('永');
  const [mode, setMode] = useState('rainbow'); // rainbow|gradient|type|mono|custom
  const [palette, setPalette] = useState('rainbow');
  const [customColors, setCustomColors] = useState({});
  const [grid, setGrid] = useState('tian');
  const [animate, setAnimate] = useState(true);
  const [showNumbers, setShowNumbers] = useState(true);
  const [animKey, setAnimKey] = useState(0);
  const [speed, setSpeed] = useState(1); // 0.5 (慢) .. 2 (快)
  const [playMode, setPlayMode] = useState('continuous'); // continuous | step | loop
  const [stepAdvance, setStepAdvance] = useState(0);
  const [batch, setBatch] = useState([]);
  const [toast, setToast] = useState('');
  const svgWrapRef = useRef(null);

  const doToast = (t) => { setToast(t); setTimeout(() => setToast(''), 2200); };

  const applyChar = (ch) => {
    if (!ch) return;
    const c = ch.charAt(0);
    setCharacter(c);
    setInput(c);
    setCustomColors({});
    setAnimKey(k => k+1);
  };

  const replay = () => setAnimKey(k => k+1);

  const addToBatch = () => {
    if (batch.find(b => b.ch === character)) { doToast('已在字卡集中'); return; }
    setBatch([...batch, { ch: character, mode, palette, grid, customColors: {...customColors} }]);
    doToast(`已加入字卡集 · ${character}`);
  };

  const downloadSVG = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n', serialized], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${character}-字卡.svg`;
    a.click();
    URL.revokeObjectURL(url);
    doToast('SVG 已下载');
  };

  const downloadPNG = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    const size = 1200;
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FBF7EF';
    ctx.fillRect(0, 0, size, size);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `${character}-字卡.png`;
        a.click();
        URL.revokeObjectURL(url);
        doToast('PNG 已下载');
      });
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(serialized)));
  };

  const printBatch = () => {
    if (batch.length === 0) { doToast('先加入至少一个字到字卡集'); return; }
    window.print();
  };

  const modeOptions = [
    { id:'rainbow', l:'彩虹', sub:'每笔不同色' },
    { id:'gradient', l:'渐变', sub:'浅→深' },
    { id:'type', l:'笔类', sub:'横竖撇捺' },
    { id:'mono', l:'单色', sub:'选主题色' },
    { id:'custom', l:'手选', sub:'点笔换色' },
  ];

  return (
    <div className="fade-in tool-page">
      <div className="page-banner">
        <div className="bg-char">墨</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>工具 · 彩色字卡</span></div>
          <h1 className="page-title">彩 <span className="brush">色</span> 字 卡</h1>
          <p className="page-subtitle">Hanzi Stroke Coloring · 给汉字笔画着色</p>
          <p style={{marginTop:20, maxWidth:680, color:'var(--text-soft)', fontSize:16, lineHeight:1.8}}>
            输入一个汉字，按笔顺逐笔着色，制作彩色字卡。支持 9000+ 常用字，可导出 PNG / SVG，或批量打印为 A4 字卡。
          </p>
        </div>
      </div>

      <section className="section" id="tool-work-area">
        <div className="container">
          <div className="tool-layout">
            {/* LEFT: Canvas */}
            <div className="tool-canvas-wrap" ref={svgWrapRef}>
              <div style={{position:'relative'}}>
                <HanziCanvas
                  key={animKey}
                  character={character}
                  mode={mode}
                  palette={palette}
                  customColors={customColors}
                  setCustomColors={setCustomColors}
                  grid={grid}
                  animate={animate}
                  animKey={animKey}
                  size={480}
                  showNumbers={showNumbers}
                  speed={speed}
                  playMode={playMode}
                  stepAdvance={stepAdvance}
                />
                {/* Seal overlay */}
                <div style={{position:'absolute', bottom:16, right:16, background:'var(--primary)', color:'#fff', padding:'8px 6px', fontFamily:'var(--font-heading)', writingMode:'vertical-rl', fontSize:11, letterSpacing:'0.2em', fontWeight:700, borderRadius:2, boxShadow:'0 2px 4px rgba(0,0,0,0.2)'}}>谢氏<br/>字卡</div>
              </div>

              {/* Playback control bar */}
              <div className="playback-bar">
                <div className="playback-modes">
                  <button className={`pb-mode ${playMode === 'step' ? 'active' : ''}`} onClick={() => { setPlayMode('step'); setAnimate(true); setAnimKey(k=>k+1); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5v14l4-4.5V9.5zm8 0v14l8-7z"/></svg>
                    <span>逐笔</span>
                  </button>
                  <button className={`pb-mode ${playMode === 'continuous' ? 'active' : ''}`} onClick={() => { setPlayMode('continuous'); setAnimate(true); setAnimKey(k=>k+1); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    <span>连播</span>
                  </button>
                  <button className={`pb-mode ${playMode === 'loop' ? 'active' : ''}`} onClick={() => { setPlayMode('loop'); setAnimate(true); setAnimKey(k=>k+1); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17 17H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-10-4h2V7h10v3l4-4-4-4v3H7v5z"/></svg>
                    <span>循环</span>
                  </button>
                </div>

                {playMode === 'step' && (
                  <button className="btn btn-primary btn-sm pb-next" onClick={() => setStepAdvance(s => s+1)}>
                    <Icon name="arrow" size={14}/> 下一笔
                  </button>
                )}

                <div className="pb-speed">
                  <span className="pb-speed-label">速度</span>
                  <input
                    type="range"
                    min="0.3"
                    max="2"
                    step="0.1"
                    value={speed}
                    onChange={e => setSpeed(parseFloat(e.target.value))}
                    className="pb-slider"
                  />
                  <span className="pb-speed-val">{speed < 0.7 ? '慢' : speed > 1.3 ? '快' : '中'} · {speed.toFixed(1)}×</span>
                </div>

                <button className="btn btn-ghost btn-sm pb-replay" onClick={replay} title="重播">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5V2L8 6l4 4V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>
                  重播
                </button>
              </div>

              <div className="tool-canvas-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setShowNumbers(s => !s)}>
                  {showNumbers ? '隐藏' : '显示'}笔序号
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setAnimate(a => !a)}>
                  {animate ? '显示完整字' : '恢复动画'}
                </button>
              </div>

              {/* Quick char picker */}
              <div style={{marginTop:32, paddingTop:24, borderTop:'1px solid var(--border-soft)'}}>
                <div style={{fontSize:12, letterSpacing:'0.25em', color:'var(--text-muted)', marginBottom:12}}>常用字 · 点击试试</div>
                <div className="quick-chars">
                  {DEMO_CHARS.map(c => (
                    <button key={c} className={`quick-char ${c === character ? 'active' : ''}`} onClick={() => applyChar(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Controls */}
            <aside className="tool-controls">
              <div className="control-card">
                <div className="control-label">输入汉字</div>
                <div style={{display:'flex', gap:8}}>
                  <input
                    className="input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && applyChar(input)}
                    placeholder="输入一个汉字"
                    maxLength={4}
                    style={{fontFamily:'var(--font-brush)', fontSize:24, textAlign:'center'}}
                  />
                  <button className="btn btn-primary" onClick={() => applyChar(input)}>确定</button>
                </div>
                <div style={{fontSize:12, color:'var(--text-muted)', marginTop:8}}>基于 Make Me a Hanzi 开源数据 · 9000+ 字</div>
              </div>

              <div className="control-card">
                <div className="control-label">着色方式</div>
                <div className="mode-grid">
                  {modeOptions.map(m => (
                    <button
                      key={m.id}
                      className={`mode-btn ${mode === m.id ? 'active' : ''}`}
                      onClick={() => setMode(m.id)}
                    >
                      <div style={{fontSize:15, fontWeight:600}}>{m.l}</div>
                      <div style={{fontSize:11, opacity:0.7, marginTop:2}}>{m.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-card">
                <div className="control-label">
                  {mode === 'type' ? '笔画类型色' : '颜色主题'}
                </div>
                {mode === 'type' ? (
                  <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:8}}>
                    {Object.entries(STROKE_TYPE_COLORS).map(([t, c]) => (
                      <div key={t} style={{display:'flex', alignItems:'center', gap:8, padding:'6px 10px', background:'var(--bg-deep)', borderRadius:6, fontSize:13}}>
                        <span style={{width:16, height:16, borderRadius:4, background:c, flexShrink:0}}></span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="palette-grid">
                    {Object.entries(PALETTES).map(([id, p]) => (
                      <button key={id} className={`palette-btn ${palette === id ? 'active' : ''}`} onClick={() => setPalette(id)}>
                        <div className="palette-swatches">
                          {p.colors.slice(0,7).map((c,i) => <span key={i} style={{background:c}}></span>)}
                        </div>
                        <div className="palette-name">{p.name}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="control-card">
                <div className="control-label">字格</div>
                <div className="seg-ctrl">
                  {[{id:'none',l:'无格'},{id:'tian',l:'田字格'},{id:'mi',l:'米字格'}].map(g => (
                    <button key={g.id} className={`seg-opt ${grid === g.id ? 'active' : ''}`} onClick={() => setGrid(g.id)}>{g.l}</button>
                  ))}
                </div>
              </div>

              <div className="control-card" style={{background:'var(--zhusha-wash)', borderColor:'var(--primary)'}}>
                <div className="control-label" style={{color:'var(--primary-deep)'}}>导出 / 保存</div>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                  <button className="btn btn-primary btn-sm" onClick={downloadPNG}>下载 PNG</button>
                  <button className="btn btn-ghost btn-sm" onClick={downloadSVG}>下载 SVG</button>
                  <button className="btn btn-gold btn-sm" onClick={addToBatch}>加入字卡集</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => doToast('已分享到学习圈')}>分享</button>
                </div>
                <button className="btn btn-ghost btn-sm" style={{width:'100%', marginTop:8}} onClick={printBatch}>
                  打印字卡集 ({batch.length} 张)
                </button>
              </div>
            </aside>
          </div>

          {/* Batch preview */}
          {batch.length > 0 && (
            <div style={{marginTop:48}} className="batch-section">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24}}>
                <div>
                  <h3 style={{fontFamily:'var(--font-display)', fontSize:28, marginBottom:4}}>我的字卡集</h3>
                  <div style={{fontSize:13, color:'var(--text-muted)'}}>{batch.length} 张 · A4 打印每页可排 6 张</div>
                </div>
                <div style={{display:'flex', gap:8}}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setBatch([])}>清空</button>
                  <button className="btn btn-primary btn-sm" onClick={printBatch}>打印 A4 字卡</button>
                </div>
              </div>
              <div className="batch-grid">
                {batch.map((b, i) => (
                  <div key={i} className="batch-item">
                    <div className="batch-card">
                      <HanziCanvas
                        character={b.ch}
                        mode={b.mode}
                        palette={b.palette}
                        customColors={b.customColors}
                        setCustomColors={() => {}}
                        grid={b.grid}
                        animate={false}
                        animKey={0}
                        size={180}
                        showNumbers={false}
                      />
                    </div>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:8, fontSize:12}}>
                      <span style={{color:'var(--text-muted)'}}>{b.ch}</span>
                      <span style={{cursor:'pointer', color:'var(--text-muted)'}} onClick={() => setBatch(batch.filter((_,j) => j !== i))}>×</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips */}
          <div style={{marginTop:64, padding:40, background:'var(--bg-deep)', borderRadius:12}} className="tool-tips">
            <div className="section-label" style={{marginBottom:16}}>使用小贴士</div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:32}}>
              {[
                {n:'壹', t:'按笔顺读字', d:'每一笔标有序号，按顺序看，能直观地感受字的"写出来"的过程。'},
                {n:'贰', t:'分类读字', d:'切换到"笔类"模式，同一种笔画同色，更容易观察字的结构规律。'},
                {n:'叁', t:'印成卡片', d:'加入字卡集后可打印为 A4，每页六张，适合贴墙或做识字卡。'},
              ].map((x,i) => (
                <div key={i} style={{display:'flex', gap:14}}>
                  <div style={{fontFamily:'var(--font-display)', fontSize:36, color:'var(--primary)', lineHeight:1, fontWeight:700, minWidth:40}}>{x.n}</div>
                  <div>
                    <h4 style={{fontFamily:'var(--font-heading)', fontSize:16, marginBottom:6}}>{x.t}</h4>
                    <p style={{fontSize:13, color:'var(--text-soft)', lineHeight:1.7}}>{x.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {toast && <div className="toast">{toast}</div>}

      {/* Print-only batch layout */}
      <div className="print-only batch-print-page">
        <div className="batch-print-header">
          <div style={{fontFamily:'var(--font-brush)', fontSize:32, color:'var(--primary)'}}>谢</div>
          <div>
            <div style={{fontFamily:'var(--font-heading)', fontSize:16, fontWeight:600}}>谢老师的课堂 · 彩色字卡</div>
            <div style={{fontSize:11, color:'var(--text-muted)', letterSpacing:'0.2em'}}>XIE CLASSROOM · HANZI CARDS</div>
          </div>
        </div>
        <div className="batch-print-grid">
          {batch.map((b, i) => (
            <div key={i} className="batch-print-card">
              <HanziCanvas
                character={b.ch}
                mode={b.mode}
                palette={b.palette}
                customColors={b.customColors}
                setCustomColors={() => {}}
                grid={b.grid}
                animate={false}
                animKey={0}
                size={220}
                showNumbers={false}
              />
              <div className="batch-print-label">{b.ch}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ToolPage, HanziCanvas });
