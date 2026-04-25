// Teachers page

function TeachersPage({ setPage, onOpenCourse, onAdd }) {
  return (
    <div className="fade-in">
      <div className="page-banner">
        <div className="bg-char">師</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb">
            <a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>师者</span>
          </div>
          <h1 className="page-title">
            师 <span className="brush">者</span> 列 传
          </h1>
          <p className="page-subtitle">Our Teachers</p>
          <p style={{marginTop:20, maxWidth:680, color:'var(--text-soft)', fontSize:16, lineHeight:1.8}}>
            我们没有"讲师"，只有"老师"。每一位授课者都有自己的学术系谱、代表作，与不愿妥协的教学主张。
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{display:'flex', flexDirection:'column', gap:64}}>
          {TEACHERS.map((t, i) => {
            const coursesOfT = COURSES.filter(c => c.teacher === t.name);
            const reversed = i % 2 === 1;
            return (
              <div key={t.id} style={{display:'grid', gridTemplateColumns: reversed ? '1.2fr 1fr' : '1fr 1.2fr', gap:48, alignItems:'center'}}>
                <div style={{order: reversed ? 2 : 1, textAlign:'center'}}>
                  <div style={{position:'relative', display:'inline-block', padding:24}}>
                    <div style={{position:'absolute', inset:0, border:'1px solid var(--border)', transform:'rotate(-3deg)', borderRadius:8}}></div>
                    <div className={`teacher-avatar ${t.avatarStyle}`} style={{width:200, height:200, fontSize:100, position:'relative', zIndex:2}}>{t.avatar}</div>
                  </div>
                  <div style={{marginTop:20, display:'flex', justifyContent:'center', gap:24, fontSize:14}}>
                    <div>
                      <div style={{fontFamily:'var(--font-display)', fontSize:32, color:'var(--primary)', fontWeight:700, lineHeight:1}}>{t.courses}</div>
                      <div style={{fontSize:12, color:'var(--text-muted)', marginTop:4}}>开课</div>
                    </div>
                    <div>
                      <div style={{fontFamily:'var(--font-display)', fontSize:32, color:'var(--primary)', fontWeight:700, lineHeight:1}}>{t.students}</div>
                      <div style={{fontSize:12, color:'var(--text-muted)', marginTop:4}}>学员</div>
                    </div>
                  </div>
                </div>
                <div style={{order: reversed ? 1 : 2}}>
                  <div className="section-label" style={{marginBottom:12}}>师 · {String(i+1).padStart(2,'0')}</div>
                  <h2 style={{fontFamily:'var(--font-display)', fontSize:48, lineHeight:1.1, marginBottom:6}}>{t.name}</h2>
                  <p style={{fontFamily:'var(--font-en)', fontStyle:'italic', color:'var(--text-muted)', fontSize:17, letterSpacing:'0.1em', marginBottom:16}}>{t.en}</p>
                  <div className="tag" style={{marginBottom:20}}>{t.title}</div>
                  <p style={{fontSize:17, lineHeight:1.9, marginBottom:24}}>{t.bio}</p>
                  <div style={{paddingTop:24, borderTop:'1px solid var(--border-soft)'}}>
                    <div style={{fontSize:13, letterSpacing:'0.2em', color:'var(--text-muted)', marginBottom:14}}>本师课程</div>
                    <div style={{display:'flex', flexDirection:'column', gap:8}}>
                      {coursesOfT.map(c => (
                        <div key={c.id} onClick={() => onOpenCourse(c)} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 16px', background:'var(--bg-panel)', border:'1px solid var(--border-soft)', borderRadius:6, cursor:'pointer', transition:'all 0.2s'}}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-soft)'; e.currentTarget.style.transform = ''; }}
                        >
                          <div style={{display:'flex', gap:14, alignItems:'center'}}>
                            <div style={{width:36, height:36, background:'var(--xuan-deep)', borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-brush)', fontSize:22, color:'var(--primary)'}}>{c.char}</div>
                            <div>
                              <div style={{fontSize:15, fontWeight:500}}>{c.title}</div>
                              <div style={{fontSize:12, color:'var(--text-muted)'}}>{c.lessons} 讲 · {c.level}</div>
                            </div>
                          </div>
                          <div style={{display:'flex', alignItems:'center', gap:14}}>
                            <span style={{color:'var(--primary)', fontWeight:700, fontFamily:'var(--font-display)'}}>¥{c.price}</span>
                            <Icon name="arrow" size={14}/>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { TeachersPage });
