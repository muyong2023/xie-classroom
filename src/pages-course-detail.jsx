// Course detail page

function CourseDetailPage({ course, setPage, onAdd }) {
  const [tab, setTab] = useState('outline');
  if (!course) {
    setPage('courses');
    return null;
  }

  return (
    <div className="fade-in">
      <div className="page-banner" style={{padding:'32px 0'}}>
        <div className="container">
          <div className="breadcrumb">
            <a onClick={() => setPage('home')}>首页</a><span className="sep">/</span>
            <a onClick={() => setPage('courses')}>课程</a><span className="sep">/</span>
            <span>{course.title}</span>
          </div>
        </div>
      </div>

      <section className="section section-sm">
        <div className="container">
          <div className="course-detail-hero">
            <div className={`course-detail-cover course-cover-${course.cover}`}>
              <div className="art">{course.char}</div>
              {course.badge && <div className="course-badge">{course.badge}</div>}
            </div>

            <div>
              <div className="course-tags" style={{marginBottom:16}}>
                {course.tags.map((t,i) => <span key={i} className="tag">{t}</span>)}
                <span className="tag tag-ink">{course.level}</span>
              </div>
              <h1 className="detail-title">{course.title}</h1>
              <p style={{fontFamily:'var(--font-en)', fontStyle:'italic', color:'var(--text-muted)', letterSpacing:'0.15em', fontSize:16, marginBottom:20}}>{course.sub}</p>
              <p style={{fontSize:16, color:'var(--text-soft)', lineHeight:1.85, marginBottom:20}}>{course.desc}</p>

              <div className="detail-meta-row">
                <span><Icon name="video" size={16}/> {course.lessons} 讲</span>
                <span>·</span>
                <span><Icon name="clock" size={16}/> {course.hours} 小时</span>
                <span>·</span>
                <span><Icon name="users" size={16}/> {course.students.toLocaleString()} 位学员</span>
                <span>·</span>
                <span className="rating"><Icon name="star" size={14}/> <span className="score">{course.rating}</span> / 5.0</span>
              </div>

              <div className="detail-price-box">
                <div style={{display:'flex', alignItems:'baseline', gap:12, marginBottom:12}}>
                  <span className="price-big">¥{course.price}</span>
                  {course.oldPrice && <span className="price-old-big">¥{course.oldPrice}</span>}
                  {course.oldPrice && <span className="tag tag-gold">限时 {Math.round((1-course.price/course.oldPrice)*100)}% off</span>}
                </div>
                <div style={{fontSize:13, color:'var(--text-muted)', marginBottom:20}}>
                  · 终身回放 · 配电子讲义 · 专属答疑群 · 结课证书
                </div>
                <div style={{display:'flex', gap:12}}>
                  <button className="btn btn-primary btn-lg" style={{flex:1}} onClick={() => { onAdd(course); }}>
                    <Icon name="cart" size={18}/> 加入学习篮
                  </button>
                  <button className="btn btn-gold btn-lg" onClick={() => { onAdd(course); setPage('checkout'); }}>
                    立即购买
                  </button>
                </div>
                <div style={{display:'flex', gap:16, justifyContent:'center', marginTop:14, fontSize:13, color:'var(--text-muted)'}}>
                  <span><Icon name="heart" size={14}/> 收藏</span>
                  <span>|</span>
                  <span>试听前两讲</span>
                  <span>|</span>
                  <span>送给朋友</span>
                </div>
              </div>

              <div style={{display:'flex', alignItems:'center', gap:14, padding:'16px', background:'var(--bg-deep)', borderRadius:8}}>
                <div style={{width:56, height:56, borderRadius:'50%', background:'var(--primary)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-brush)', fontSize:28}}>{course.teacherAvatar}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12, color:'var(--text-muted)', letterSpacing:'0.1em'}}>主讲老师</div>
                  <div style={{fontWeight:600, fontSize:17}}>{course.teacher}</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => setPage('teachers')}>查看主页 →</button>
              </div>
            </div>
          </div>

          <div className="tabs">
            {[{id:'outline',l:'课程大纲'},{id:'suits',l:'适合谁学'},{id:'reviews',l:'学员评价'},{id:'faq',l:'常见问题'}].map(t => (
              <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                {t.l}
              </button>
            ))}
          </div>

          {tab === 'outline' && (
            <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:32}}>
              <div className="lesson-list">
                {LESSONS.map((l,i) => (
                  <div key={i} className="lesson-item">
                    <div className="lesson-num">{l.n}</div>
                    <div className="lesson-title">
                      {l.title}
                      {l.free && <span className="tag tag-gold" style={{marginLeft:8, fontSize:11}}>试听</span>}
                    </div>
                    <div className="lesson-meta">
                      <span><Icon name="clock" size={13}/> {l.dur}</span>
                      {l.free ? <Icon name="play" size={16} style={{color:'var(--primary)'}}/> : <span style={{color:'var(--text-muted)', fontSize:12}}>🔒</span>}
                    </div>
                  </div>
                ))}
                <div style={{padding:'20px', textAlign:'center', fontSize:13, color:'var(--text-muted)', borderTop:'1px solid var(--border-soft)'}}>
                  ... 另外 {course.lessons - LESSONS.length} 讲，报名后解锁 ...
                </div>
              </div>
              <aside>
                <div className="card" style={{padding:24, marginBottom:20}}>
                  <h4 style={{fontFamily:'var(--font-heading)', fontSize:18, marginBottom:16}}>本课程亮点</h4>
                  {['每讲附带逐字讲义 PDF','主讲老师每周四答疑直播','小班讨论微信群（每班 ≤ 30 人）','结课可获谢老师亲笔印签结业证','支持 365 天无限次回放'].map((h,i) => (
                    <div key={i} style={{display:'flex', gap:10, marginBottom:10, fontSize:14}}>
                      <Icon name="check" size={18} style={{color:'var(--primary)', flexShrink:0, marginTop:2}}/>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className="card" style={{padding:24, background:'var(--zhusha-wash)', borderColor:'var(--primary)'}}>
                  <div style={{fontFamily:'var(--font-brush)', fontSize:40, color:'var(--primary)', lineHeight:1, marginBottom:8}}>赠</div>
                  <h4 style={{fontFamily:'var(--font-heading)', fontSize:16, marginBottom:10, color:'var(--primary-deep)'}}>春季限时赠礼</h4>
                  <p style={{fontSize:13, color:'var(--text-soft)', lineHeight:1.7}}>报名本课程，即赠《学而时习之》主题笔记本 + 木刻书签一套（实物邮寄）</p>
                </div>
              </aside>
            </div>
          )}

          {tab === 'suits' && (
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, fontSize:15, lineHeight:1.9}}>
              <div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:28, marginBottom:20, color:'var(--primary)'}}>适合这样的你</h3>
                {['对中国经典有阅读兴趣，但苦于入门无门的读者','想为孩子找一门"慢一点、深一点"的中文课的家长','希望在英文语境中重建中文认同感的海外华人','已有古文阅读基础，想系统梳理的进阶学习者'].map((s,i) => (
                  <div key={i} style={{display:'flex', gap:12, marginBottom:14}}>
                    <div style={{fontFamily:'var(--font-display)', fontSize:22, color:'var(--primary)', minWidth:32, fontWeight:700}}>0{i+1}</div>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:28, marginBottom:20, color:'var(--accent-deep)'}}>学完之后</h3>
                {['能够独立阅读浅近的文言文本','理解《论语》二十篇的核心议题与语言风格','能分辨不同注疏家的解读立场','与朋友讨论古典时有话可说，也敢于坚持自己的看法'].map((s,i) => (
                  <div key={i} style={{display:'flex', gap:12, marginBottom:14}}>
                    <Icon name="check" size={18} style={{color:'var(--accent-deep)', flexShrink:0, marginTop:4}}/>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20}}>
              {TESTIMONIALS.map((t,i) => (
                <div key={i} className="testimonial">
                  <div className="rating" style={{marginBottom:12}}>
                    {[...Array(5)].map((_,j) => <Icon key={j} name="star" size={14}/>)}
                  </div>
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
          )}

          {tab === 'faq' && (
            <div style={{maxWidth:800}}>
              {[
                {q:'没有古文基础也能听懂吗？', a:'完全可以。课程设计从"零基础但认真"的角度切入，遇到古文都会逐字串讲，绝不跳过。'},
                {q:'错过直播怎么办？', a:'所有直播课都提供高清回放，365 天内可无限次观看。'},
                {q:'课程有有效期吗？', a:'购买后视频可反复观看，讲义 PDF 可永久保存。答疑群服务期为一年。'},
                {q:'可以申请退款吗？', a:'开课 7 天内，观看课时少于 20%，可全额退款。超过则不再支持。'},
              ].map((f,i) => (
                <div key={i} style={{padding:'20px 0', borderBottom:'1px solid var(--border-soft)'}}>
                  <h4 style={{fontFamily:'var(--font-heading)', fontSize:17, marginBottom:8, color:'var(--primary)'}}>问 · {f.q}</h4>
                  <p style={{fontSize:14, color:'var(--text-soft)', lineHeight:1.8, paddingLeft:22}}>答：{f.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { CourseDetailPage });
