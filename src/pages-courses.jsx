// Courses listing page

function CoursesPage({ setPage, onOpenCourse, onAdd }) {
  const [cat, setCat] = useState('all');
  const [level, setLevel] = useState('all');
  const [sort, setSort] = useState('popular');

  const list = useMemo(() => {
    let l = [...COURSES];
    if (cat !== 'all') l = l.filter(c => c.cat === cat);
    if (level !== 'all') l = l.filter(c => c.level === level);
    if (sort === 'price-asc') l.sort((a,b) => a.price - b.price);
    else if (sort === 'price-desc') l.sort((a,b) => b.price - a.price);
    else if (sort === 'rating') l.sort((a,b) => b.rating - a.rating);
    else l.sort((a,b) => b.students - a.students);
    return l;
  }, [cat, level, sort]);

  return (
    <div className="fade-in">
      <div className="page-banner">
        <div className="bg-char">課</div>
        <div className="container page-banner-inner">
          <div className="breadcrumb">
            <a onClick={() => setPage('home')}>首页</a><span className="sep">/</span><span>课程</span>
          </div>
          <h1 className="page-title">
            课 <span className="brush">程</span> 目 录
          </h1>
          <p className="page-subtitle">A Curated Selection of Chinese Classics</p>
          <p style={{marginTop:20, maxWidth:620, color:'var(--text-soft)', fontSize:16, lineHeight:1.8}}>
            目前开设 {COURSES.length} 门课程，覆盖从少儿启蒙到专业研习的六个方向。所有课程支持回放、配电子讲义，并提供小班制的讨论答疑。
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="courses-layout">
            <aside className="filter-panel">
              <div className="filter-group">
                <h4>课程分类</h4>
                {CATEGORIES.map(c => (
                  <div key={c.id} className={`filter-option ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
                    <span>{c.zh}</span>
                    <span className="count">{c.id === 'all' ? COURSES.length : COURSES.filter(x => x.cat === c.id).length}</span>
                  </div>
                ))}
              </div>
              <div className="filter-group">
                <h4>难度级别</h4>
                {[{id:'all',label:'全部级别'},{id:'入门',label:'入门'},{id:'中级',label:'中级'},{id:'进阶',label:'进阶'}].map(l => (
                  <div key={l.id} className={`filter-option ${level === l.id ? 'active' : ''}`} onClick={() => setLevel(l.id)}>
                    <span>{l.label}</span>
                    <span className="count">{l.id === 'all' ? COURSES.length : COURSES.filter(x => x.level === l.id).length}</span>
                  </div>
                ))}
              </div>
              <div className="filter-group">
                <h4>价格区间</h4>
                <div className="filter-option"><span>¥ 200 以下</span><span className="count">{COURSES.filter(c => c.price < 200).length}</span></div>
                <div className="filter-option"><span>¥ 200 – 400</span><span className="count">{COURSES.filter(c => c.price >= 200 && c.price < 400).length}</span></div>
                <div className="filter-option"><span>¥ 400 – 600</span><span className="count">{COURSES.filter(c => c.price >= 400 && c.price < 600).length}</span></div>
                <div className="filter-option"><span>¥ 600 以上</span><span className="count">{COURSES.filter(c => c.price >= 600).length}</span></div>
              </div>
              <div style={{background:'var(--zhusha-wash)', padding:16, borderRadius:8, marginTop:24}}>
                <div style={{fontFamily:'var(--font-brush)', fontSize:32, color:'var(--primary)', marginBottom:8, lineHeight:1}}>惠</div>
                <div style={{fontSize:14, fontWeight:600, marginBottom:4, color:'var(--primary-deep)'}}>春季优惠券</div>
                <div style={{fontSize:12, color:'var(--text-soft)', lineHeight:1.6}}>满 ¥300 立减 ¥50，口令：<b style={{color:'var(--primary)'}}>SPRING2026</b></div>
              </div>
            </aside>

            <div>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24, paddingBottom:16, borderBottom:'1px solid var(--border-soft)'}}>
                <div style={{fontSize:14, color:'var(--text-soft)'}}>
                  共 <b style={{color:'var(--primary)', fontSize:18, fontFamily:'var(--font-display)'}}>{list.length}</b> 门课程
                </div>
                <div style={{display:'flex', gap:8, alignItems:'center', fontSize:14}}>
                  <span style={{color:'var(--text-muted)'}}>排序：</span>
                  {[{id:'popular',l:'最热'},{id:'rating',l:'评分'},{id:'price-asc',l:'价格↑'},{id:'price-desc',l:'价格↓'}].map(s => (
                    <button key={s.id} className={`chip ${sort === s.id ? 'active' : ''}`} style={{padding:'4px 12px', fontSize:13}} onClick={() => setSort(s.id)}>
                      {s.l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="course-grid">
                {list.map(c => <CourseCard key={c.id} course={c} onOpen={onOpenCourse} onAdd={onAdd}/>)}
              </div>
              {list.length === 0 && (
                <div style={{textAlign:'center', padding:80, color:'var(--text-muted)'}}>
                  <div style={{fontFamily:'var(--font-brush)', fontSize:80, opacity:0.3, color:'var(--primary)'}}>無</div>
                  <p>未找到符合条件的课程</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { CoursesPage });
