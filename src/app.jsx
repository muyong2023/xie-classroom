// App entry - wire everything together

function App() {
  const [page, setPageRaw] = useState(() => localStorage.getItem('xcr_page') || 'home');
  const [currentCourse, setCurrentCourse] = useState(null);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('xcr_cart') || '[]'); } catch(e) { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [tweaks, setTweaks] = useState(window.TWEAKS);
  const [editMode, setEditMode] = useState(false);

  const setPage = (p) => { setPageRaw(p); localStorage.setItem('xcr_page', p); window.scrollTo({top:0, behavior:'instant'}); };

  // Apply tweaks to document
  useEffect(() => {
    document.documentElement.dataset.theme = tweaks.theme;
    document.documentElement.dataset.font = tweaks.font;
    document.documentElement.dataset.mode = tweaks.mode;
    document.documentElement.dataset.density = tweaks.density;
  }, [tweaks]);

  // Persist cart
  useEffect(() => { localStorage.setItem('xcr_cart', JSON.stringify(cart)); }, [cart]);

  // Toast timer
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // Edit mode protocol
  useEffect(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setEditMode(true);
      else if (e.data.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', handler);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch(err) {}
    return () => window.removeEventListener('message', handler);
  }, []);

  const showToast = (msg) => setToast(msg);

  const addToCart = (course) => {
    if (cart.find(c => c.id === course.id)) {
      showToast('该课程已在学习篮中');
      return;
    }
    setCart([...cart, course]);
    showToast(`已加入 · ${course.title}`);
  };
  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));
  const clearCart = () => setCart([]);

  const onOpenCourse = (c) => {
    setCurrentCourse(c);
    setPage('course-detail');
  };

  const renderPage = () => {
    switch(page) {
      case 'home': return <HomePage setPage={setPage} onOpenCourse={onOpenCourse} onAdd={addToCart}/>;
      case 'courses': return <CoursesPage setPage={setPage} onOpenCourse={onOpenCourse} onAdd={addToCart}/>;
      case 'course-detail': return <CourseDetailPage course={currentCourse || COURSES[0]} setPage={setPage} onAdd={addToCart}/>;
      case 'teachers': return <TeachersPage setPage={setPage} onOpenCourse={onOpenCourse} onAdd={addToCart}/>;
      case 'tool': return <ToolPage setPage={setPage}/>;
      case 'sharing': return <SharingPage setPage={setPage}/>;
      case 'blog': return <BlogPage setPage={setPage}/>;
      case 'about': return <AboutPage setPage={setPage}/>;
      case 'signup': return <SignupPage setPage={setPage}/>;
      case 'checkout': return <CheckoutPage cart={cart} setPage={setPage} clearCart={clearCart} showToast={showToast}/>;
      default: return <HomePage setPage={setPage} onOpenCourse={onOpenCourse} onAdd={addToCart}/>;
    }
  };

  return (
    <div data-screen-label={`01 ${page}`}>
      <Header
        page={page}
        setPage={setPage}
        cartCount={cart.length}
        openCart={() => setCartOpen(true)}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
      />
      <main style={{position:'relative', zIndex:2}}>
        {renderPage()}
      </main>
      <Footer setPage={setPage}/>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} removeFromCart={removeFromCart} setPage={setPage}/>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} setPage={setPage} onOpenCourse={onOpenCourse}/>
      <Toast msg={toast}/>
      {editMode && <TweaksPanel tweaks={tweaks} setTweaks={setTweaks}/>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
