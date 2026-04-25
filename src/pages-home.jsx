// Home page

function HomePage({ setPage, onOpenCourse, onAdd }) {
  const heroStyle = window.TWEAKS.hero || 'ink';
  return (
    <div className="fade-in">
      <Hero setPage={setPage} style={heroStyle}/>
      <Ticker/>
      <FeaturesSection/>
      <ToolHighlightSection setPage={setPage}/>
      <FeaturedCoursesSection setPage={setPage} onOpenCourse={onOpenCourse} onAdd={onAdd}/>
      <TeachersSection setPage={setPage}/>
      <TestimonialsSection/>
      <NewsSection setPage={setPage}/>
      <CTASection setPage={setPage}/>
    </div>
  );
}

function Hero({ setPage, style }) {
  const heroClass = style === 'bold' ? 'hero-bold' : style === 'classic' ? 'hero-classic' : 'hero-ink';
  return (
    <section className={`hero ${heroClass}`}>
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">整全中文教育 · EST. 2012</div>
          <h1 className="hero-title">
            让<span className="brush">汉字</span>重新<br/>
            <span className="accent">活</span>在你的日常里
          </h1>
          <p className="hero-sub">
            我们用十四年时间，陪伴三万多位学生读经典、写文言、习书法。
            课堂不只是学习，更是与这门最古老的语言，重逢的仪式。
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={() => setPage('courses')}>
              探索课程 <Icon name="arrow" size={18}/>
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => setPage('about')}>
              <Icon name="play" size={16}/> 观看介绍
            </button>
          </div>
          <div className="hero-stats">
            <div>
              <div className="hero-stat-num">32,480</div>
              <div className="hero-stat-label">全球学员</div>
            </div>
            <div>
              <div className="hero-stat-num">128</div>
              <div className="hero-stat-label">精选课程</div>
            </div>
            <div>
              <div className="hero-stat-num">14 <span style={{fontSize:18, opacity:0.6}}>年</span></div>
              <div className="hero-stat-label">深耕中文教育</div>
            </div>
          </div>
        </div>
        <div>
          <div className="scroll-painting">
            <div className="scroll-poem">
              落花人独立<br/>
              微雨燕双飞
            </div>
            <div className="scroll-inner">
              学而时<br/>习之
            </div>
            <div className="scroll-seal">谢氏<br/>课堂</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: '经', label: '经典为本', desc: '以《论语》《诗经》《史记》为主轴，讲透一部经典。', cls: '' },
    { icon: '师', label: '师承明确', desc: '每位主讲皆有师承与代表作，讲者与讲稿可被追溯。', cls: 'gold' },
    { icon: '课', label: '小班精研', desc: '每期不超过 30 人，写作课精批到每一段、每一句。', cls: 'ink' },
    { icon: '会', label: '线下雅集', desc: '每年四次线下集会，见字，也见人，让线上变成线中。', cls: 'green' },
  ];
  return (
    <section className="section section-sm">
      <div className="container">
        <div className="feature-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className={`feature-icon ${f.cls}`}>{f.icon}</div>
              <h4>{f.label}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolHighlightSection({ setPage }) {
  return (
    <section className="section" style={{background:'linear-gradient(135deg, #FBF1DC 0%, #F7E5E2 100%)', position:'relative', overflow:'hidden'}}>
      <div className="container" style={{position:'relative', zIndex:2}}>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:64, alignItems:'center'}}>
          <div>
            <span className="section-label" style={{color:'var(--primary-deep)'}}>课堂工具 · 独家首发</span>
            <h2 className="zh" style={{fontSize:64, lineHeight:1.1, margin:'20px 0 8px', fontFamily:'var(--font-display)'}}>
              给汉字<br/>笔画<span className="brush" style={{color:'var(--primary)'}}>着色</span>
            </h2>
            <p style={{fontSize:16, color:'var(--text-soft)', lineHeight:1.9, maxWidth:520, marginTop:20}}>
              输入一个汉字，按笔顺逐笔上色。每一横、每一竖、每一撇捺，都能被看见。
              支持 9000+ 常用汉字，彩虹／渐变／笔类多种配色方案，可导出 PNG、SVG，也可打印为 A4 字卡。
            </p>
            <div style={{display:'flex', gap:12, marginTop:28}}>
              <button className="btn btn-primary btn-lg" onClick={() => setPage('tool')}>
                立即试用 <Icon name="arrow" size={18}/>
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => setPage('tool')}>
                <Icon name="play" size={16}/> 看示范
              </button>
            </div>
            <div style={{display:'flex', gap:24, marginTop:36, paddingTop:28, borderTop:'1px solid rgba(200,56,46,0.15)', fontSize:13, color:'var(--text-muted)'}}>
              <span>✓ 免费使用</span>
              <span>✓ 无需注册</span>
              <span>✓ 支持打印</span>
            </div>
          </div>
          <div style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
            <div style={{background:'#fff', padding:28, borderRadius:12, boxShadow:'0 24px 60px rgba(200,56,46,0.18)', border:'1px solid rgba(200,56,46,0.2)', position:'relative'}}>
              <div style={{position:'absolute', top:-14, left:24, background:'var(--primary)', color:'#fff', padding:'4px 14px', fontSize:11, letterSpacing:'0.25em', fontFamily:'var(--font-heading)', fontWeight:600, borderRadius:2}}>彩色字卡</div>
              <HanziCanvas
                character="永"
                mode="rainbow"
                palette="rainbow"
                customColors={{}}
                setCustomColors={() => {}}
                grid="tian"
                animate={true}
                animKey={Date.now()}
                size={320}
                showNumbers={true}
                speed={0.7}
                playMode="loop"
              />
              <div style={{textAlign:'center', marginTop:16, fontFamily:'var(--font-heading)', fontSize:13, color:'var(--text-muted)', letterSpacing:'0.25em'}}>永字八法 · 8 笔</div>
            </div>
          </div>
        </div>
      </div>
      {/* Bg char */}
      <div style={{position:'absolute', right:-80, top:-40, fontFamily:'var(--font-brush)', fontSize:520, color:'rgba(200,56,46,0.04)', fontWeight:900, pointerEvents:'none', lineHeight:1}}>彩</div>
    </section>
  );
}

function FeaturedCoursesSection({ setPage, onOpenCourse, onAdd }) {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => {
    const filtered = cat === 'all' ? COURSES : COURSES.filter(c => c.cat === cat);
    return filtered.slice(0, 6);
  }, [cat]);
  return (
    <section className="section" style={{position:'relative'}}>
      <div className="container">
        <div className="section-head with-bg-char">
          <span className="bg-char">学</span>
          <span className="section-label">精选课程</span>
          <h2 className="zh">正在开课</h2>
          <p className="en">Ongoing Classes</p>
          <p>从经典诵读到文言写作，从诗词鉴赏到书法艺术，每一门课都由主讲老师亲自设计、打磨多年。</p>
        </div>
        <div className="chip-row" style={{justifyContent:'center'}}>
          {CATEGORIES.map(c => (
            <button key={c.id} className={`chip ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
              {c.zh}
            </button>
          ))}
        </div>
        <div className="course-grid">
          {list.map(c => <CourseCard key={c.id} course={c} onOpen={onOpenCourse} onAdd={onAdd}/>)}
        </div>
        <div style={{textAlign:'center', marginTop:48}}>
          <button className="btn btn-ghost btn-lg" onClick={() => setPage('courses')}>
            查看全部课程 <Icon name="arrow" size={16}/>
          </button>
        </div>
      </div>
    </section>
  );
}

function TeachersSection({ setPage }) {
  return (
    <section className="section section-deep">
      <div className="container">
        <div className="section-head with-bg-char">
          <span className="bg-char">师</span>
          <span className="section-label">师者之道</span>
          <h2 className="zh">四位主讲</h2>
          <p className="en">Four Teachers, Four Voices</p>
          <p>他们不是讲师，是老师 —— 有自己的学问世界，也愿意把这世界分享给你。</p>
        </div>
        <div className="teacher-grid">
          {TEACHERS.map(t => (
            <div key={t.id} className="teacher-card" onClick={() => setPage('teachers')}>
              <div className={`teacher-avatar ${t.avatarStyle}`}>{t.avatar}</div>
              <div className="teacher-name">
                {t.name}
                <span className="en">{t.en}</span>
              </div>
              <div className="teacher-title-chip">{t.title}</div>
              <p className="teacher-bio">{t.bio}</p>
              <div style={{display:'flex', justifyContent:'center', gap:16, fontSize:12, color:'var(--text-muted)', paddingTop:14, borderTop:'1px solid var(--border-soft)'}}>
                <span>开课 {t.courses}</span>
                <span>·</span>
                <span>学员 {t.students}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-label">学员之声</span>
          <h2 className="zh">他们说</h2>
          <p className="en">What Our Students Say</p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:24}}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial">
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.name[0]}</div>
                <div>
                  <div className="testimonial-author-name">{t.name}</div>
                  <div className="testimonial-author-meta">{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsSection({ setPage }) {
  return (
    <section className="section section-deep">
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:40}}>
          <div>
            <span className="section-label">最新消息</span>
            <h2 style={{fontFamily:'var(--font-display)', fontSize:40, marginTop:12}}>学思录</h2>
            <p style={{fontFamily:'var(--font-en)', fontStyle:'italic', color:'var(--text-muted)', letterSpacing:'0.2em'}}>News & Notes</p>
          </div>
          <button className="btn btn-ghost" onClick={() => setPage('blog')}>全部文章 →</button>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr', gap:24}}>
          {NEWS.slice(0,3).map((n, i) => (
            <article key={i} className="card" style={{padding:28, cursor:'pointer'}} onClick={() => setPage('blog')}>
              <div style={{display:'flex', gap:12, marginBottom:16}}>
                <span className="tag tag-gold">{n.tag}</span>
                <span style={{fontSize:12, color:'var(--text-muted)', letterSpacing:'0.1em'}}>{n.date}</span>
              </div>
              <h3 style={{fontFamily:'var(--font-heading)', fontSize: i===0 ? 24 : 18, marginBottom:12, lineHeight:1.35}}>{n.title}</h3>
              <p style={{fontSize:14, color:'var(--text-soft)', lineHeight:1.75}}>{n.excerpt}</p>
              <div style={{marginTop:20, fontSize:13, color:'var(--primary)', fontWeight:500}}>阅读全文 →</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ setPage }) {
  return (
    <section className="section" style={{padding:'80px 0'}}>
      <div className="container">
        <div style={{
          background:'var(--primary)',
          color:'#fff',
          padding:'72px 64px',
          borderRadius:'16px',
          position:'relative',
          overflow:'hidden',
          textAlign:'center'
        }}>
          <div style={{
            position:'absolute', right:-60, top:-40,
            fontFamily:'var(--font-brush)', fontSize:400,
            color:'rgba(255,255,255,0.08)', lineHeight:1, pointerEvents:'none'
          }}>學</div>
          <div style={{
            position:'absolute', left:-40, bottom:-80,
            fontFamily:'var(--font-brush)', fontSize:300,
            color:'rgba(255,255,255,0.06)', lineHeight:1, pointerEvents:'none'
          }}>堂</div>
          <div style={{position:'relative', zIndex:2, maxWidth:700, margin:'0 auto'}}>
            <div style={{fontSize:13, letterSpacing:'0.4em', opacity:0.8, marginBottom:16}}>— 春季招募 · 限时优惠 —</div>
            <h2 style={{fontFamily:'var(--font-display)', fontSize:52, marginBottom:20, color:'#fff', lineHeight:1.15}}>
              与一群认真的人，<br/>一起重读中文
            </h2>
            <p style={{fontSize:17, opacity:0.9, marginBottom:32, lineHeight:1.8}}>
              注册即赠《论语》精读第一讲完整回放 + 14 日讲义电子版 + 春季雅集优先报名权。
            </p>
            <div style={{display:'flex', gap:16, justifyContent:'center'}}>
              <button className="btn btn-gold btn-lg" onClick={() => setPage('signup')}>免费注册 · 领取大礼</button>
              <button className="btn btn-lg" style={{background:'rgba(255,255,255,0.12)', color:'#fff', border:'1px solid rgba(255,255,255,0.3)'}} onClick={() => setPage('courses')}>浏览课程</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { HomePage });
