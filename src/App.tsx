import React, { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CatalogSection } from './components/CatalogSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { EndorsementsSection } from './components/EndorsementsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { Product } from './data/products';
import { Lang, LANG_META, UI_TEXT, t } from './i18n/translations';

const LANG_STORAGE_KEY = 'escoopan_lang_v2';

function loadInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fa';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fa' || saved === 'en' || saved === 'ar') return saved;
  } catch {
    // ignore storage errors
  }
  return 'fa';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const meta = LANG_META[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = t(UI_TEXT.documentTitle, lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050811] text-slate-100">
      {/* Architectural Blueprint Grid & Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none fixed inset-0 -z-20 opacity-80"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none fixed -top-40 start-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-amber-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none fixed top-[35%] end-[-12%] -z-10 h-[540px] w-[540px] rounded-full bg-cyan-500/12 blur-[140px]"
      />

      <Navbar lang={lang} onChangeLang={setLang} />

      <main>
        <HeroSection lang={lang} />
        <AdvantagesSection lang={lang} />
        <CatalogSection lang={lang} onSelectProduct={setSelectedProduct} />
        <EndorsementsSection lang={lang} />
        <AboutSection lang={lang} />
        <ContactFooterSection lang={lang} />
      </main>

      <ProductModal
        lang={lang}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

    </div>
  );
}
