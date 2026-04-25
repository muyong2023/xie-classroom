// Other pages: Sharing, About, Blog, Signup, Checkout

function SharingPage({ setPage }) {
  const stories = [
    { char: '陈', name: '陈女士', loc: '北京', course: '《论语》精读', dur: '学习 2 年',
      title: '从"背诵者"到"对话者"',
      text: '最早我是抱着"给孩子做榜样"的心态进来的。跟着谢老师读到第二年，才发现自己变了。现在读《论语》，我不再觉得是在听两千年前的人说话，而是在和一个熟悉的朋友讨论问题。' },
    { char: '王', name: '王先生', loc: '上海', course: '少儿《千字文》', dur: '家长 · 1 年',
      title: '孩子重新爱上了方块字',
      text: '以前儿子写字像完成作业，现在他会指着菜单上的字问我"这个字和我们上周学的是不是一家人"。这种对字的好奇心，是我最想他拥有的。' },
    { char: '李', name: '李先生', loc: '深圳', course: '文言写作工坊', dur: '连续三期',
      title: '三百字的小传，写了一个月',
      text: '周老师批改很严，第一次作业几乎被红笔盖满。但每一处都写明了为什么。三期下来，我能独立写三百字的人物小传，也能看出自己几年前的文字到底差在哪里。' },
    { char: '孫', name: '孙女士', loc: '旧金山', course: '唐诗三百首', dur: '在学',
      title: '在海外听见汉语的心跳',
      text: '在旧金山住了十八年。每周三晚上九点（美西时间），林老师的吟诵课把我从客厅拉回童年的院子。那个时候我才明白，我想念的不只是中文，是中文的声音。' },
  ];
  return (
    <div className="fade-in">
      <div className="page-banner">
        <div className="bg-char">聲</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>分享</span></div>
          <h1 className="page-title">学 员 <span className="brush">之</span> 声</h1>
          <p className="page-subtitle">Stories From Our Students</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:32}}>
            {stories.map((s,i) => (
              <article key={i} className="card" style={{padding:40}}>
                <div style={{display:'flex', alignItems:'center', gap:16, marginBottom:24, paddingBottom:20, borderBottom:'1px solid var(--border-soft)'}}>
                  <div className={`teacher-avatar ${['','gold','ink','qing'][i%4]}`} style={{width:64, height:64, fontSize:32, boxShadow:'none'}}>{s.char}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600, fontSize:16}}>{s.name} <span style={{color:'var(--text-muted)', fontSize:13, fontWeight:400}}>· {s.loc}</span></div>
                    <div style={{fontSize:13, color:'var(--text-muted)'}}>{s.course} · {s.dur}</div>
                  </div>
                  <div className="rating">{[...Array(5)].map((_,j) => <Icon key={j} name="star" size={14}/>)}</div>
                </div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:26, marginBottom:14, color:'var(--primary)'}}>{s.title}</h3>
                <p style={{fontSize:15, lineHeight:1.95, color:'var(--text-soft)'}}>{s.text}</p>
              </article>
            ))}
          </div>

          <div style={{marginTop:64, padding:56, background:'var(--bg-deep)', borderRadius:16, textAlign:'center'}}>
            <div style={{fontFamily:'var(--font-brush)', fontSize:80, color:'var(--primary)', lineHeight:1, opacity:0.4, marginBottom:12}}>記</div>
            <h3 style={{fontFamily:'var(--font-display)', fontSize:32, marginBottom:12}}>你也有故事要讲？</h3>
            <p style={{color:'var(--text-soft)', maxWidth:480, margin:'0 auto 24px', lineHeight:1.8}}>欢迎把你的学习手记投稿给我们，优秀来稿将被收录于《谢老师的课堂·年度札记》。</p>
            <button className="btn btn-primary btn-lg">提交我的分享 →</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ setPage }) {
  const milestones = [
    { y: '2012', t: '初创', d: '于波士顿创立，首期《论语》私塾班 12 人。' },
    { y: '2015', t: '线上化', d: '推出首批录播课，服务全球海外华人家庭。' },
    { y: '2018', t: '小班制', d: '确立每班不超过 30 人的精研小班模式。' },
    { y: '2020', t: '雅集', d: '首届"书以载道"线下雅集于西湖举办。' },
    { y: '2023', t: '书院', d: '杭州实体书院落成，线上线下贯通。' },
    { y: '2026', t: '新篇', d: '三万学员遍及四十二国，重启写作工坊。' },
  ];
  return (
    <div className="fade-in">
      <div className="page-banner" style={{padding:'120px 0 72px'}}>
        <div className="bg-char">堂</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>关于</span></div>
          <h1 className="page-title" style={{fontSize:72}}>关 <span className="brush">于</span> 我 们</h1>
          <p className="page-subtitle">About The Classroom</p>
          <p style={{marginTop:32, maxWidth:720, color:'var(--text-soft)', fontSize:20, lineHeight:1.9}}>
            我们相信，中文不只是工具，更是<span style={{color:'var(--primary)', fontWeight:500}}>一种看世界的方式</span>。愿每一位学生，都能在字与句之间，找到自己的回音。
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:72, alignItems:'center'}}>
            <div>
              <div style={{position:'relative'}}>
                <div style={{aspectRatio:'3/4', background:`linear-gradient(135deg, var(--zhusha-wash), var(--jinhuang-wash))`, borderRadius:8, padding:48, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', border:'1px solid var(--border)'}}>
                  <div style={{fontFamily:'var(--font-brush)', fontSize:220, color:'var(--primary)', lineHeight:1, textAlign:'center'}}>謝</div>
                  <div style={{position:'absolute', bottom:40, right:40, background:'var(--primary)', color:'#fff', padding:'10px 8px', fontFamily:'var(--font-heading)', writingMode:'vertical-rl', fontSize:13, letterSpacing:'0.3em', fontWeight:700}}>敬之</div>
                </div>
                <div style={{marginTop:16, textAlign:'center', fontSize:13, color:'var(--text-muted)', letterSpacing:'0.15em'}}>— 创始人 · 谢敬之 —</div>
              </div>
            </div>
            <div>
              <span className="section-label">创始寄语</span>
              <h2 style={{fontFamily:'var(--font-display)', fontSize:44, lineHeight:1.25, margin:'20px 0 28px'}}>
                "我想办一所<br/>不把中文教成<span style={{color:'var(--primary)'}}>工具</span>的学堂。"
              </h2>
              <div style={{fontSize:16, lineHeight:2, color:'var(--text-soft)'}}>
                <p style={{marginBottom:16}}>在海外教中文的二十年里，我见过太多孩子学会了拼音、认识了字，却不爱这门语言。不是他们的问题 —— 是我们把中文切得太碎，教得太功利。</p>
                <p style={{marginBottom:16}}>2012 年冬天，我在波士顿家里的客厅开了第一个《论语》班。十二个学生，一张长桌，没有 PPT，每人面前一本竖排线装书。那一个学期让我相信，中文课可以不是这样的。</p>
                <p>十四年过去，客厅变成了云端的教室，十二个人变成了三万多。但这件事的内核，没有变过。</p>
              </div>
              <div style={{marginTop:40, fontFamily:'var(--font-brush)', fontSize:32, color:'var(--primary)'}}>— 谢敬之 · 2026 年春</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-deep">
        <div className="container">
          <div className="section-head"><span className="section-label">一路走来</span><h2 className="zh">课堂编年</h2><p className="en">Our Journey · 2012–2026</p></div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:16, position:'relative'}}>
            <div style={{position:'absolute', top:32, left:'4%', right:'4%', height:2, background:'var(--border)', zIndex:0}}></div>
            {milestones.map((m,i) => (
              <div key={i} style={{textAlign:'center', position:'relative', zIndex:2}}>
                <div style={{width:16, height:16, borderRadius:'50%', background:'var(--primary)', margin:'0 auto 24px', boxShadow:'0 0 0 4px var(--bg-deep), 0 0 0 5px var(--primary)'}}></div>
                <div style={{fontFamily:'var(--font-display)', fontSize:28, color:'var(--primary)', fontWeight:700, marginBottom:4}}>{m.y}</div>
                <div style={{fontFamily:'var(--font-heading)', fontSize:16, fontWeight:600, marginBottom:8}}>{m.t}</div>
                <div style={{fontSize:13, color:'var(--text-soft)', lineHeight:1.6}}>{m.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogPage({ setPage }) {
  return (
    <div className="fade-in">
      <div className="page-banner">
        <div className="bg-char">思</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>学思</span></div>
          <h1 className="page-title">学 <span className="brush">思</span> 录</h1>
          <p className="page-subtitle">Journal & Notes</p>
          <p style={{marginTop:20, maxWidth:620, color:'var(--text-soft)', fontSize:16, lineHeight:1.8}}>
            老师们的随笔、讲义边注、学员分享与平台动态。不求其频，但求其真。
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <article className="card" style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', marginBottom:48, cursor:'pointer', padding:0, overflow:'hidden'}}>
            <div style={{padding:48}}>
              <div style={{display:'flex', gap:12, marginBottom:20}}>
                <span className="tag">编辑精选</span>
                <span className="tag tag-gold">{NEWS[0].tag}</span>
                <span style={{fontSize:13, color:'var(--text-muted)'}}>{NEWS[0].date}</span>
              </div>
              <h2 style={{fontFamily:'var(--font-display)', fontSize:36, marginBottom:16, lineHeight:1.25}}>{NEWS[0].title}</h2>
              <p style={{fontSize:15, lineHeight:1.9, color:'var(--text-soft)', marginBottom:24}}>{NEWS[0].excerpt} 更多内容：课程设置、主讲人访谈、报名方式，点击查看全文详情。</p>
              <button className="btn btn-primary">阅读全文 →</button>
            </div>
            <div style={{background:`linear-gradient(135deg, var(--zhusha-wash), var(--jinhuang-wash))`, display:'flex', alignItems:'center', justifyContent:'center', padding:48, borderLeft:'1px solid var(--border-soft)'}}>
              <div style={{fontFamily:'var(--font-brush)', fontSize:200, color:'var(--primary)', opacity:0.7, lineHeight:1}}>草</div>
            </div>
          </article>

          <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:28}}>
            {NEWS.slice(1).map((n,i) => (
              <article key={i} className="card" style={{cursor:'pointer'}}>
                <div style={{height:180, background:`linear-gradient(135deg, var(--xuan-deep), var(--zhusha-wash))`, display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <div style={{fontFamily:'var(--font-brush)', fontSize:120, color:'var(--primary)', opacity:0.6, lineHeight:1}}>{['集','談','新'][i]}</div>
                </div>
                <div style={{padding:24}}>
                  <div style={{display:'flex', gap:8, marginBottom:12, fontSize:12}}>
                    <span className="tag">{n.tag}</span>
                    <span style={{color:'var(--text-muted)'}}>{n.date}</span>
                  </div>
                  <h3 style={{fontFamily:'var(--font-heading)', fontSize:18, lineHeight:1.4, marginBottom:10}}>{n.title}</h3>
                  <p style={{fontSize:13, color:'var(--text-soft)', lineHeight:1.7, marginBottom:16}}>{n.excerpt}</p>
                  <div style={{fontSize:13, color:'var(--primary)', fontWeight:500}}>阅读全文 →</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SignupPage({ setPage }) {
  const [step, setStep] = useState(1);
  return (
    <div className="fade-in">
      <div className="page-banner" style={{padding:'56px 0'}}>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>报名入学</span></div>
          <h1 className="page-title" style={{fontSize:44}}>报 <span className="brush">名</span> 入 学</h1>
        </div>
      </div>
      <section className="section">
        <div className="container" style={{maxWidth:720}}>
          <div style={{display:'flex', justifyContent:'space-between', marginBottom:48, position:'relative'}}>
            <div style={{position:'absolute', top:20, left:'12%', right:'12%', height:2, background:'var(--border)', zIndex:0}}></div>
            {['填写信息','选择兴趣','完成注册'].map((s,i) => (
              <div key={i} style={{textAlign:'center', position:'relative', zIndex:2, flex:1}}>
                <div style={{width:40, height:40, borderRadius:'50%', background: step > i ? 'var(--primary)' : step === i+1 ? 'var(--primary)' : 'var(--bg-panel)', border:'2px solid '+ (step >= i+1 ? 'var(--primary)' : 'var(--border)'), color: step >= i+1 ? '#fff' : 'var(--text-muted)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontFamily:'var(--font-display)', fontWeight:700}}>{i+1}</div>
                <div style={{fontSize:14, fontWeight:500, color: step >= i+1 ? 'var(--primary)' : 'var(--text-muted)'}}>{s}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{padding:48}}>
            {step === 1 && (
              <div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:28, marginBottom:24}}>告诉我们你是谁</h3>
                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
                  <div><label style={{display:'block', fontSize:13, color:'var(--text-muted)', marginBottom:8, letterSpacing:'0.1em'}}>姓名</label><input className="input" placeholder="你的姓名"/></div>
                  <div><label style={{display:'block', fontSize:13, color:'var(--text-muted)', marginBottom:8, letterSpacing:'0.1em'}}>称呼</label><input className="input" placeholder="希望老师怎么称呼你"/></div>
                  <div><label style={{display:'block', fontSize:13, color:'var(--text-muted)', marginBottom:8, letterSpacing:'0.1em'}}>邮箱</label><input className="input" placeholder="your@email.com"/></div>
                  <div><label style={{display:'block', fontSize:13, color:'var(--text-muted)', marginBottom:8, letterSpacing:'0.1em'}}>手机 / 微信</label><input className="input" placeholder="方便接收上课提醒"/></div>
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:28, marginBottom:8}}>你对什么感兴趣？</h3>
                <p style={{color:'var(--text-muted)', marginBottom:24, fontSize:14}}>多选。我们会据此推荐合适的课程。</p>
                <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
                  {CATEGORIES.slice(1).map(c => (
                    <div key={c.id} style={{padding:20, border:'1px solid var(--border)', borderRadius:8, textAlign:'center', cursor:'pointer', transition:'all 0.2s'}}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    >
                      <div style={{fontFamily:'var(--font-brush)', fontSize:42, color:'var(--primary)', lineHeight:1, marginBottom:8}}>{c.zh[0]}</div>
                      <div style={{fontSize:14, fontWeight:500}}>{c.zh}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {step === 3 && (
              <div style={{textAlign:'center', padding:'40px 0'}}>
                <div style={{fontFamily:'var(--font-brush)', fontSize:120, color:'var(--primary)', lineHeight:1, marginBottom:20}}>成</div>
                <h3 style={{fontFamily:'var(--font-display)', fontSize:32, marginBottom:12}}>欢迎入学</h3>
                <p style={{color:'var(--text-soft)', fontSize:16, lineHeight:1.8, maxWidth:440, margin:'0 auto 32px'}}>
                  我们已经把《论语》精读第一讲的回放链接寄到了你的邮箱。<br/>开课前一周你会收到入学手册。
                </p>
                <button className="btn btn-primary btn-lg" onClick={() => setPage('courses')}>开始探索课程 →</button>
              </div>
            )}
            {step < 3 && (
              <div style={{display:'flex', justifyContent:'space-between', marginTop:32, paddingTop:24, borderTop:'1px solid var(--border-soft)'}}>
                <button className="btn btn-ghost" onClick={() => step > 1 && setStep(step-1)} disabled={step===1}>← 上一步</button>
                <button className="btn btn-primary" onClick={() => setStep(step+1)}>{step === 2 ? '完成注册' : '下一步'} →</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckoutPage({ cart, setPage, clearCart, showToast }) {
  const [pay, setPay] = useState('wechat');
  const [done, setDone] = useState(false);
  const total = cart.reduce((s,c) => s+c.price, 0);
  const discount = total >= 300 ? 50 : 0;
  const final = total - discount;
  const complete = () => {
    setDone(true);
    setTimeout(() => { clearCart(); showToast('报名成功 · 已发送确认邮件'); }, 100);
  };
  if (done) {
    return (
      <div className="fade-in" style={{padding:'120px 0', textAlign:'center', minHeight:'60vh'}}>
        <div style={{fontFamily:'var(--font-brush)', fontSize:180, color:'var(--primary)', lineHeight:1, marginBottom:16}}>謝</div>
        <h2 style={{fontFamily:'var(--font-display)', fontSize:44, marginBottom:16}}>入学成功</h2>
        <p style={{color:'var(--text-soft)', fontSize:17, marginBottom:8}}>欢迎加入谢老师的课堂。</p>
        <p style={{color:'var(--text-muted)', fontSize:14, marginBottom:32}}>订单号：XCR-2026-{Math.floor(Math.random()*90000+10000)} · 已发送至邮箱</p>
        <button className="btn btn-primary btn-lg" onClick={() => setPage('home')}>返回首页</button>
      </div>
    );
  }
  return (
    <div className="fade-in">
      <div className="page-banner" style={{padding:'56px 0'}}>
        <div className="container page-banner-inner">
          <div className="breadcrumb"><a onClick={() => setPage('courses')}>课程</a><span className="sep">/</span><span>结账</span></div>
          <h1 className="page-title" style={{fontSize:40}}>结 <span className="brush">账</span></h1>
        </div>
      </div>
      <section className="section">
        <div className="container" style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:40}}>
          <div>
            <div className="card" style={{padding:32, marginBottom:24}}>
              <h3 style={{fontFamily:'var(--font-display)', fontSize:22, marginBottom:20}}>已选课程 ({cart.length})</h3>
              {cart.length === 0 ? <p style={{color:'var(--text-muted)'}}>学习篮空。<a onClick={() => setPage('courses')} style={{color:'var(--primary)', cursor:'pointer'}}>去挑选课程 →</a></p> :
                cart.map(c => (
                  <div key={c.id} className="cart-item" style={{alignItems:'center'}}>
                    <div className="cart-item-cover">{c.char}</div>
                    <div className="cart-item-body">
                      <div className="cart-item-title">{c.title}</div>
                      <div style={{fontSize:12, color:'var(--text-muted)', margin:'4px 0'}}>{c.teacher} 主讲 · {c.lessons}讲 · {c.hours}h</div>
                    </div>
                    <span className="cart-item-price">¥{c.price}</span>
                  </div>
                ))
              }
            </div>
            <div className="card" style={{padding:32}}>
              <h3 style={{fontFamily:'var(--font-display)', fontSize:22, marginBottom:20}}>支付方式</h3>
              {[{id:'wechat', l:'微信支付', d:'扫码支付 · 推荐'}, {id:'alipay', l:'支付宝', d:'扫码支付'}, {id:'card', l:'国际银行卡', d:'Visa / Mastercard / JCB'}].map(p => (
                <div key={p.id} onClick={() => setPay(p.id)} style={{padding:16, border:'2px solid '+(pay===p.id?'var(--primary)':'var(--border-soft)'), borderRadius:8, marginBottom:10, cursor:'pointer', display:'flex', alignItems:'center', gap:14, background: pay===p.id ? 'var(--zhusha-wash)' : 'transparent', transition:'all 0.2s'}}>
                  <div style={{width:20, height:20, borderRadius:'50%', border:'2px solid '+ (pay===p.id?'var(--primary)':'var(--border)'), display:'flex', alignItems:'center', justifyContent:'center'}}>
                    {pay===p.id && <div style={{width:10,height:10,borderRadius:'50%',background:'var(--primary)'}}></div>}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:500}}>{p.l}</div>
                    <div style={{fontSize:12, color:'var(--text-muted)'}}>{p.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside>
            <div className="card" style={{padding:32, position:'sticky', top:120}}>
              <h3 style={{fontFamily:'var(--font-display)', fontSize:22, marginBottom:24, paddingBottom:16, borderBottom:'1px solid var(--border-soft)'}}>订单摘要</h3>
              <div style={{fontSize:14, marginBottom:12, display:'flex', justifyContent:'space-between'}}><span style={{color:'var(--text-muted)'}}>商品小计</span><span>¥{total}</span></div>
              {discount > 0 && <div style={{fontSize:14, marginBottom:12, display:'flex', justifyContent:'space-between', color:'var(--primary)'}}><span>春季优惠</span><span>- ¥{discount}</span></div>}
              <div style={{fontSize:14, marginBottom:20, display:'flex', justifyContent:'space-between', color:'var(--text-muted)'}}><span>税费</span><span>¥ 0</span></div>
              <div style={{padding:'20px 0', borderTop:'2px solid var(--mo)', display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <span style={{fontSize:15}}>应付总计</span>
                <span style={{fontFamily:'var(--font-display)', fontSize:40, color:'var(--primary)', fontWeight:700}}>¥{final}</span>
              </div>
              <button className="btn btn-primary btn-lg" style={{width:'100%', marginTop:16}} disabled={cart.length === 0} onClick={complete}>确认支付 · ¥{final}</button>
              <div style={{fontSize:11, color:'var(--text-muted)', textAlign:'center', marginTop:14, lineHeight:1.6}}>点击支付即表示同意《服务协议》<br/>7 天无忧退款 · 安全加密支付</div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { SharingPage, AboutPage, BlogPage, SignupPage, CheckoutPage });
