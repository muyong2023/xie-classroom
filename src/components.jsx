// Shared layout components: Header, Footer, Ticker, Toast

const { useState, useEffect, useMemo, useRef } = React;

// ========== Header / Navigation ==========
function Header({ page, setPage, cartCount, openCart, searchOpen, setSearchOpen }) {
  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'courses', label: '课程' },
    { id: 'teachers', label: '师者' },
    { id: 'tool', label: '工具' },
    { id: 'sharing', label: '分享' },
    { id: 'blog', label: '学思' },
    { id: 'about', label: '关于' },
  ];
  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="top-bar-inner">
          <span></span>
          <span style={{display:'flex', gap:24}}>
            <a>客服：info@xielaoshi.edu</a>
            <a>微信：xielaoshi-2026</a>
            <a>登录 / 注册</a>
          </span>
        </div>
      </div>
      <nav className="nav-inner">
        <div className="brand" onClick={() => setPage('home')}>
          <div className="brand-mark">谢</div>
          <div className="brand-text">
            <h1>谢老师的课堂</h1>
            <p>XIE · CLASSROOM</p>
          </div>
        </div>
        <div className="main-nav">
          {navItems.map(n => (
            <a key={n.id} className={`nav-link ${page === n.id ? 'active' : ''}`} onClick={() => setPage(n.id)}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-right">
          <button className="icon-btn" onClick={() => setSearchOpen(true)} title="搜索"><Icon name="search" size={20}/></button>
          <button className="icon-btn" onClick={openCart} title="购物车">
            <Icon name="cart" size={20}/>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setPage('signup')}>报名入学</button>
        </div>
      </nav>
    </header>
  );
}

// ========== Footer ==========
function Footer({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>谢老师的课堂</h3>
            <p>我们相信，中文不只是工具，更是一种看世界的方式。愿每一位学生，都能在字与句之间，找到自己的回音。</p>
            <div style={{display:'flex', gap:12}}>
              <div className="seal seal-square">谢<span>堂</span></div>
              <div style={{fontSize:12, color:'#8A7F6F', lineHeight:1.8, paddingLeft:8, borderLeft:'1px solid #3A322C'}}>
                自 二〇一二年 春<br/>创立于波士顿<br/>服务全球华语学习者
              </div>
            </div>
          </div>
          <div className="footer-col">
            <h4>课程</h4>
            <ul>
              <li onClick={() => setPage('courses')}>经典诵读</li>
              <li onClick={() => setPage('courses')}>诗词鉴赏</li>
              <li onClick={() => setPage('courses')}>文言写作</li>
              <li onClick={() => setPage('courses')}>书法艺术</li>
              <li onClick={() => setPage('courses')}>少儿启蒙</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>师者</h4>
            <ul>
              {TEACHERS.map(t => <li key={t.id} onClick={() => setPage('teachers')}>{t.name} · {t.title.split('·')[0]}</li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>了解</h4>
            <ul>
              <li onClick={() => setPage('about')}>关于我们</li>
              <li onClick={() => setPage('blog')}>学思 · 博客</li>
              <li onClick={() => setPage('sharing')}>学员分享</li>
              <li>常见问题</li>
              <li>联系方式</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>订阅</h4>
            <p style={{fontSize:13, color:'#A89E8E', marginBottom:12, lineHeight:1.7}}>每月一封信，分享近期讲义、雅集与开课消息。</p>
            <div style={{display:'flex', gap:6}}>
              <input className="input" placeholder="your@email.com" style={{background:'transparent', borderColor:'#3A322C', color:'#F4ECD8', fontSize:13}}/>
              <button className="btn btn-gold btn-sm">订阅</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2012–2026 谢老师的课堂 · Xie Classroom. All rights reserved.</div>
          <div>京ICP备 2026-0418号 · 隐私政策 · 使用条款</div>
        </div>
      </div>
    </footer>
  );
}

// ========== Ticker ==========
function Ticker() {
  const items = [
    '春季新课《宋词十二家》开课在即',
    '第八届"书以载道"线下雅集· 四月二十八日 · 杭州西泠',
    '谢敬之老师最新讲座：《论语》中的教育观',
    '新用户首单立减 ¥100 · 口令 BEGIN',
    '四月全月 · 诗词类课程 7 折优惠',
  ];
  return (
    <div className="ticker">
      <div className="ticker-inner">
        {[...items, ...items].map((t, i) => <span key={i} className="ticker-item">{t}</span>)}
      </div>
    </div>
  );
}

// ========== Course Card ==========
function CourseCard({ course, onOpen, onAdd }) {
  return (
    <div className="course-card fade-in" onClick={() => onOpen(course)}>
      <div className={`course-cover course-cover-${course.cover}`}>
        <div className="course-cover-art">{course.char}</div>
        {course.badge && (
          <div className={`course-badge ${course.badge === '限时' ? 'gold' : course.badge === '家长首选' ? 'ink' : ''}`}>
            {course.badge}
          </div>
        )}
      </div>
      <div className="course-body">
        <div className="course-tags">
          {course.tags.map((t,i) => <span key={i} className="tag">{t}</span>)}
          <span className="tag tag-ink">{course.level}</span>
        </div>
        <h3 className="course-title">{course.title}</h3>
        <p className="course-sub">{course.sub}</p>
        <p className="course-desc">{course.desc}</p>
        <div className="course-meta">
          <div className="course-meta-group">
            <span><Icon name="video" size={14}/> {course.lessons}讲</span>
            <span><Icon name="clock" size={14}/> {course.hours}h</span>
            <span className="rating"><Icon name="star" size={13}/><span className="score">{course.rating}</span></span>
          </div>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:14}}>
          <div>
            <span className="course-price"><span className="unit">¥</span>{course.price}</span>
            {course.oldPrice && <span className="course-price old">¥{course.oldPrice}</span>}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={e => { e.stopPropagation(); onAdd(course); }}>
            加入 →
          </button>
        </div>
      </div>
    </div>
  );
}

// ========== Cart Drawer ==========
function CartDrawer({ open, onClose, cart, removeFromCart, setPage }) {
  if (!open) return null;
  const total = cart.reduce((s, c) => s + c.price, 0);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={e => e.stopPropagation()}>
        <div className="cart-head">
          <h3>学习篮 · 共 {cart.length} 门课</h3>
          <button className="icon-btn" onClick={onClose}><Icon name="close" size={20}/></button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div style={{textAlign:'center', padding:'64px 20px', color:'var(--text-muted)'}}>
              <div style={{fontFamily:'var(--font-brush)', fontSize:80, color:'var(--primary)', opacity:0.3, marginBottom:12}}>空</div>
              <p>还没有选中任何课程</p>
              <button className="btn btn-primary btn-sm" style={{marginTop:20}} onClick={() => { onClose(); setPage('courses'); }}>去逛逛</button>
            </div>
          ) : cart.map(c => (
            <div key={c.id} className="cart-item">
              <div className="cart-item-cover">{c.char}</div>
              <div className="cart-item-body">
                <div className="cart-item-title">{c.title}</div>
                <div style={{fontSize:12, color:'var(--text-muted)', margin:'4px 0 8px'}}>{c.teacher} 主讲 · {c.lessons}讲</div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                  <span className="cart-item-price">¥{c.price}</span>
                  <span className="cart-item-remove" onClick={() => removeFromCart(c.id)}>移除</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total">
              <span>小计</span>
              <span className="amount">¥{total}</span>
            </div>
            <button className="btn btn-primary btn-lg" style={{width:'100%'}} onClick={() => { onClose(); setPage('checkout'); }}>
              结账 · 开始学习
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ========== Search Modal ==========
function SearchModal({ open, onClose, setPage, onOpenCourse }) {
  const [q, setQ] = useState('');
  useEffect(() => { if (open) setQ(''); }, [open]);
  if (!open) return null;
  const results = q ? COURSES.filter(c => c.title.includes(q) || c.desc.includes(q) || c.cat.includes(q.toLowerCase())) : COURSES.slice(0, 4);
  return (
    <div className="modal-overlay center" onClick={onClose}>
      <div className="modal-box" style={{width:640, padding:0, overflow:'hidden'}} onClick={e => e.stopPropagation()}>
        <div style={{padding:'20px 24px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:12}}>
          <Icon name="search" size={22}/>
          <input
            className="input"
            autoFocus
            placeholder="搜索课程、老师、关键词..."
            value={q}
            onChange={e => setQ(e.target.value)}
            style={{border:'none', padding:0, fontSize:18}}
          />
          <button className="icon-btn" onClick={onClose}><Icon name="close" size={18}/></button>
        </div>
        <div style={{padding:16, maxHeight:480, overflowY:'auto'}}>
          <div style={{fontSize:12, letterSpacing:'0.2em', color:'var(--text-muted)', padding:'8px 12px'}}>
            {q ? `找到 ${results.length} 个结果` : '热门课程'}
          </div>
          {results.map(c => (
            <div key={c.id} style={{display:'flex', gap:12, padding:12, borderRadius:8, cursor:'pointer', alignItems:'center'}}
              onClick={() => { onClose(); onOpenCourse(c); }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-deep)'}
              onMouseLeave={e => e.currentTarget.style.background = ''}
            >
              <div style={{width:48, height:48, borderRadius:6, background:'var(--xuan-deep)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-brush)', fontSize:28, color:'var(--primary)'}}>{c.char}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600, fontSize:15}}>{c.title}</div>
                <div style={{fontSize:12, color:'var(--text-muted)'}}>{c.teacher} · {c.lessons}讲 · ¥{c.price}</div>
              </div>
              <Icon name="arrow" size={16}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ========== Toast ==========
function Toast({ msg }) {
  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}

Object.assign(window, { Header, Footer, Ticker, CourseCard, CartDrawer, SearchModal, Toast });
