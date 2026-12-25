import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowUpLeft, BadgeCheck, Camera, Check, ChevronDown,
  CircleHelp, Compass, Globe2, ImagePlus, Languages, Link2, Menu,
  Moon, QrCode, Search, ShieldCheck, Sparkles, Sun, Upload, UserRound,
  WalletCards, X
} from 'lucide-react';

type Section = 'discover' | 'compare' | 'connect';
type Language = 'fa' | 'en';

const copy = {
  fa: {
    tagline: 'پیدا کن. مقایسه کن. ارتباط بساز.',
    discover: 'کشف',
    compare: 'مقایسه قیمت',
    connect: 'هویت دیجیتال',
    greeting: 'دنبال چیزی می‌گردی؟',
    subtitle: 'با متن یا تصویر شروع کن؛ بقیه مسیر را ساده‌تر می‌کنیم.',
    searchPlaceholder: 'نام محصول، مدل یا چیزی که دنبالش هستی…',
    search: 'شروع جستجو',
    upload: 'افزودن تصویر',
    imageHint: 'یا تصویر محصول را اینجا انتخاب کن',
    compareTitle: 'قبل از خرید، هوشمندانه مقایسه کن.',
    compareSubtitle: 'مدل دقیق محصول را وارد کن تا پیشنهادهای فروشگاه‌ها را کنار هم ببینی.',
    comparePlaceholder: 'مثلاً iPhone 17 Pro Max 256GB',
    compareAction: 'مقایسه پیشنهادها',
    connectTitle: 'هویت دیجیتال تو، یک قدم نزدیک‌تر.',
    connectSubtitle: 'یک کارت دیجیتال مرتب و قابل اشتراک برای خودت بساز.',
    name: 'نام نمایشی',
    role: 'عنوان یا تخصص',
    bio: 'معرفی کوتاه',
    website: 'وب‌سایت یا لینک',
    save: 'ذخیره پیش‌نمایش',
    preview: 'پیش‌نمایش کارت',
    previewHint: 'با تغییر اطلاعات، پیش‌نمایش به‌روز می‌شود.',
    trust: 'شفافیت در اطلاعات',
    trustText: 'قیمت و موجودی بدون منبع معتبر نمایش داده نمی‌شود.',
    privacy: 'حریم خصوصی',
    privacyText: 'اطلاعات حساس تو در رابط کاربری عمومی قرار نمی‌گیرد.',
    local: 'نسخه اولیه رابط کاربری',
    localText: 'جستجوی واقعی، قیمت زنده و انتشار پروفایل پس از اتصال سرویس‌های امن فعال می‌شوند.',
    ready: 'آماده برای قدم بعدی',
    soon: 'اتصال سرویس در مرحله بعد انجام می‌شود.',
    theme: 'تغییر پوسته',
    language: 'Change language',
    home: 'خانه',
    placeholderName: 'نام تو',
    placeholderRole: 'مثلاً طراح محصول',
    placeholderBio: 'چند کلمه درباره خودت…',
    copied: 'این بخش هنوز به سرویس انتشار متصل نشده است.'
  },
  en: {
    tagline: 'Discover. Compare. Connect.',
    discover: 'Discover',
    compare: 'Price compare',
    connect: 'Digital identity',
    greeting: 'Looking for something?',
    subtitle: 'Start with text or an image. We’ll make the next steps simpler.',
    searchPlaceholder: 'Product name, model, or anything you’re looking for…',
    search: 'Start discovery',
    upload: 'Add an image',
    imageHint: 'Or choose a product image here',
    compareTitle: 'Make a smarter choice before you buy.',
    compareSubtitle: 'Enter the exact product model to compare store offers side by side.',
    comparePlaceholder: 'e.g. iPhone 17 Pro Max 256GB',
    compareAction: 'Compare offers',
    connectTitle: 'Your digital identity, made simple.',
    connectSubtitle: 'Create a polished, shareable digital card.',
    name: 'Display name',
    role: 'Title or profession',
    bio: 'Short bio',
    website: 'Website or link',
    save: 'Save preview',
    preview: 'Card preview',
    previewHint: 'Your preview updates as you edit.',
    trust: 'Transparent information',
    trustText: 'Prices and stock are never shown without a trusted source.',
    privacy: 'Privacy first',
    privacyText: 'Sensitive information does not belong in a public profile.',
    local: 'Early interface preview',
    localText: 'Live search, verified prices, and profile publishing will be enabled after secure services are connected.',
    ready: 'Ready for the next step',
    soon: 'Service integration comes next.',
    theme: 'Toggle appearance',
    language: 'تغییر زبان',
    home: 'Home',
    placeholderName: 'Your name',
    placeholderRole: 'e.g. Product designer',
    placeholderBio: 'A few words about you…',
    copied: 'This section is not connected to a publishing service yet.'
  }
};

function App() {
  const [section, setSection] = useState<Section>('discover');
  const [language, setLanguage] = useState<Language>('fa');
  const [light, setLight] = useState(false);
  const [query, setQuery] = useState('');
  const [compareQuery, setCompareQuery] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [notice, setNotice] = useState('');
  const [profile, setProfile] = useState({ name: '', role: '', bio: '', website: '' });
  const t = copy[language];
  const direction = language === 'fa' ? 'rtl' : 'ltr';
  const imageUrl = useMemo(() => selectedImage ? URL.createObjectURL(selectedImage) : '', [selectedImage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
  }, [language, direction, light]);

  useEffect(() => () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  const changeSection = (next: Section) => {
    setSection(next);
    setNotice('');
  };

  const handleImage = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice(language === 'fa' ? 'لطفاً یک فایل تصویری انتخاب کن.' : 'Please choose an image file.');
      return;
    }
    setSelectedImage(file);
    setNotice('');
  };

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setNotice(t.soon);
  };

  const updateProfile = (key: keyof typeof profile, value: string) => {
    setProfile(current => ({ ...current, [key]: value }));
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => changeSection('discover')} aria-label={t.home}>
          <span className="brand-mark">A</span>
          <span className="brand-name">AFINDO<span>BOT</span></span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button className={section === 'discover' ? 'nav-link active' : 'nav-link'} onClick={() => changeSection('discover')}><Compass size={17}/>{t.discover}</button>
          <button className={section === 'compare' ? 'nav-link active' : 'nav-link'} onClick={() => changeSection('compare')}><WalletCards size={17}/>{t.compare}</button>
          <button className={section === 'connect' ? 'nav-link active' : 'nav-link'} onClick={() => changeSection('connect')}><UserRound size={17}/>{t.connect}</button>
        </nav>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setLanguage(language === 'fa' ? 'en' : 'fa')} aria-label={t.language}><Languages size={18}/></button>
          <button className="icon-button" onClick={() => setLight(!light)} aria-label={t.theme}>{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <button className="avatar-button" onClick={() => changeSection('connect')} aria-label={t.connect}><UserRound size={17}/></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse-dot"/>{t.tagline}</div>
          {section === 'discover' && <>
            <h1>{t.greeting}</h1>
            <p className="hero-copy">{t.subtitle}</p>
          </>}
          {section === 'compare' && <>
            <h1>{t.compareTitle}</h1>
            <p className="hero-copy">{t.compareSubtitle}</p>
          </>}
          {section === 'connect' && <>
            <h1>{t.connectTitle}</h1>
            <p className="hero-copy">{t.connectSubtitle}</p>
          </>}
        </div>
        <div className="hero-decoration"><Sparkles size={18}/><span>AFINDO INTELLIGENCE</span></div>
      </section>

      <section className="workspace">
        <div className="main-panel">
          {section === 'discover' && <div className="panel-content">
            <div className="panel-heading">
              <div><span className="step-label">01 / DISCOVER</span><h2>{t.discover}</h2></div>
              <span className="heading-icon"><Search size={20}/></span>
            </div>
            <form onSubmit={submitSearch}>
              <label className="field-label" htmlFor="discover-query">{t.searchPlaceholder}</label>
              <div className="search-field">
                <Search size={19}/>
                <input id="discover-query" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.searchPlaceholder}/>
                {query && <button type="button" className="clear-button" onClick={() => setQuery('')} aria-label="Clear"><X size={16}/></button>}
              </div>
              <div className="upload-zone">
                <input id="image-upload" type="file" accept="image/*" onChange={e => handleImage(e.target.files?.[0])}/>
                <label htmlFor="image-upload" className="upload-label">
                  {imageUrl ? <img src={imageUrl} alt="Selected product"/> : <span className="upload-icon"><ImagePlus size={23}/></span>}
                  <span><strong>{selectedImage?.name || t.upload}</strong><small>{t.imageHint}</small></span>
                  <span className="upload-action"><Upload size={17}/></span>
                </label>
                {selectedImage && <button className="remove-image" type="button" onClick={() => setSelectedImage(null)}><X size={14}/>{language === 'fa' ? 'حذف تصویر' : 'Remove image'}</button>}
              </div>
              <button className="primary-button" type="submit" disabled={!query.trim() && !selectedImage}>{t.search}<ArrowLeft size={17}/></button>
            </form>
            {notice && <p className="notice" role="status">{notice}</p>}
          </div>}

          {section === 'compare' && <div className="panel-content">
            <div className="panel-heading">
              <div><span className="step-label">02 / COMPARE</span><h2>{t.compare}</h2></div>
              <span className="heading-icon"><WalletCards size={20}/></span>
            </div>
            <form onSubmit={submitSearch}>
              <label className="field-label" htmlFor="compare-query">{t.comparePlaceholder}</label>
              <div className="search-field">
                <Search size={19}/>
                <input id="compare-query" value={compareQuery} onChange={e => setCompareQuery(e.target.value)} placeholder={t.comparePlaceholder}/>
                {compareQuery && <button type="button" className="clear-button" onClick={() => setCompareQuery('')} aria-label="Clear"><X size={16}/></button>}
              </div>
              <div className="compare-filters">
                <span><Check size={14}/>{language === 'fa' ? 'مدل و ظرفیت دقیق' : 'Exact model & storage'}</span>
                <span><Check size={14}/>{language === 'fa' ? 'فروشنده معتبر' : 'Trusted merchants'}</span>
                <span><Check size={14}/>{language === 'fa' ? 'قیمت به‌روز' : 'Fresh prices'}</span>
              </div>
              <button className="primary-button" type="submit" disabled={!compareQuery.trim()}>{t.compareAction}<ArrowLeft size={17}/></button>
            </form>
            {notice && <p className="notice" role="status">{notice}</p>}
            <div className="empty-results"><div className="empty-icon"><Search size={22}/></div><strong>{language === 'fa' ? 'پیشنهادهای قابل اعتماد، نه قیمت‌های حدسی' : 'Trusted offers, never made-up prices'}</strong><p>{language === 'fa' ? 'وقتی منبع فروش و زمان به‌روزرسانی مشخص باشد، نتایج اینجا نمایش داده می‌شوند.' : 'Results will appear here only when merchant source and update time can be verified.'}</p></div>
          </div>}

          {section === 'connect' && <div className="panel-content">
            <div className="panel-heading">
              <div><span className="step-label">03 / CONNECT</span><h2>{t.connect}</h2></div>
              <span className="heading-icon"><UserRound size={20}/></span>
            </div>
            <div className="profile-form">
              <label className="form-field"><span>{t.name}</span><input value={profile.name} onChange={e => updateProfile('name', e.target.value)} placeholder={t.placeholderName}/></label>
              <label className="form-field"><span>{t.role}</span><input value={profile.role} onChange={e => updateProfile('role', e.target.value)} placeholder={t.placeholderRole}/></label>
              <label className="form-field"><span>{t.bio}</span><textarea value={profile.bio} onChange={e => updateProfile('bio', e.target.value)} placeholder={t.placeholderBio} rows={3}/></label>
              <label className="form-field"><span>{t.website}</span><input value={profile.website} onChange={e => updateProfile('website', e.target.value)} placeholder="https://"/></label>
              <button className="primary-button" type="button" onClick={() => setNotice(t.copied)}>{t.save}<ArrowLeft size={17}/></button>
            </div>
            {notice && <p className="notice" role="status">{notice}</p>}
          </div>}
        </div>

        <aside className="side-panel">
          {section === 'connect' ? <div className="preview-card">
            <div className="preview-top"><span>{t.preview}</span><span className="preview-live"><i/> LIVE PREVIEW</span></div>
            <div className="profile-avatar"><UserRound size={28}/></div>
            <h3>{profile.name || t.placeholderName}</h3>
            <p className="profile-role">{profile.role || t.placeholderRole}</p>
            <p className="profile-bio">{profile.bio || t.previewHint}</p>
            {profile.website && <div className="profile-link"><Link2 size={14}/>{profile.website}</div>}
            <div className="profile-card-footer"><span>AFINDOBOT</span><QrCode size={24}/></div>
          </div> : <div className="trust-card">
            <div className="trust-symbol"><ShieldCheck size={23}/></div>
            <h3>{t.trust}</h3><p>{t.trustText}</p>
            <div className="trust-divider"/>
            <div className="trust-symbol secondary"><BadgeCheck size={22}/></div>
            <h3>{t.privacy}</h3><p>{t.privacyText}</p>
          </div>}
          <div className="status-card">
            <div className="status-header"><span className="status-dot"/><strong>{t.local}</strong></div>
            <p>{t.localText}</p>
            <div className="status-footer"><span><CircleHelp size={14}/>{t.ready}</span><span>v0.1.0</span></div>
          </div>
        </aside>
      </section>

      <footer className="footer">
        <span>© 2026 AFINDOBOT</span>
        <span>{t.tagline}</span>
        <button onClick={() => setNotice(t.copied)}><Globe2 size={14}/> {language === 'fa' ? 'درباره پروژه' : 'About'}</button>
      </footer>

      <nav className="mobile-nav">
        <button className={section === 'discover' ? 'mobile-active' : ''} onClick={() => changeSection('discover')}><Compass size={19}/><span>{t.discover}</span></button>
        <button className={section === 'compare' ? 'mobile-active' : ''} onClick={() => changeSection('compare')}><WalletCards size={19}/><span>{t.compare}</span></button>
        <button className={section === 'connect' ? 'mobile-active' : ''} onClick={() => changeSection('connect')}><UserRound size={19}/><span>{t.connect}</span></button>
      </nav>
    </main>
  );
}

export default App;
