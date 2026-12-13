/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MaterialFilterId, Product, ProductCategoryId, PRODUCTS } from './data/products';
import {
  addQuoteItem,
  getTotalQuoteUnits,
  QuoteItem,
  removeQuoteItem,
  updateQuoteItemQty,
} from './utils/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { CatalogSection } from './components/CatalogSection';
import { AboutSection } from './components/AboutSection';
import { GuideFaqSection } from './components/GuideFaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ProductModal } from './components/ProductModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { SearchModal } from './components/SearchModal';

const QUOTE_STORAGE_KEY = 'skopan_quote_list_v1';

function loadStoredQuote(): QuoteItem[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is QuoteItem =>
        item && typeof item.productId === 'string' && typeof item.quantity === 'number' && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>('all');
  const [activeMaterial, setActiveMaterial] = useState<MaterialFilterId>('all');
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => loadStoredQuote());
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [quoteItems]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (category: ProductCategoryId) => {
    setActiveCategory(category);
    setActiveMaterial('all');
    scrollToSection('catalog');
  };

  const handleAddToQuote = (product: Product, quantity = 1) => {
    setQuoteItems((prev) => addQuoteItem(prev, product.id, quantity));
    showToast(`«${product.name}» به لیست استعلام قیمت اضافه شد.`);
  };

  const handleUpdateQuoteQty = (productId: string, quantity: number) => {
    setQuoteItems((prev) => updateQuoteItemQty(prev, productId, quantity));
  };

  const handleRemoveQuoteItem = (productId: string) => {
    setQuoteItems((prev) => removeQuoteItem(prev, productId));
  };

  const handleClearQuote = () => {
    setQuoteItems([]);
  };

  const totalQuoteUnits = getTotalQuoteUnits(quoteItems);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050811] text-slate-100">
      {/* Subtle Animated Architectural Blueprint Background Layer */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none fixed inset-0 z-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_rgba(15,23,42,0.18)_0%,_rgba(5,8,17,0.92)_72%)]"
      />

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          quoteCount={totalQuoteUnits}
          onOpenQuote={() => setQuoteDrawerOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <main className="flex-1">
          <HeroSection
            onExploreSkopan={() => handleSelectCategoryAndScroll('skopan')}
            onJumpContact={() => scrollToSection('contact')}
          />

          <AdvantagesSection />

          <CatalogSection
            products={PRODUCTS}
            activeCategory={activeCategory}
            activeMaterial={activeMaterial}
            onChangeCategory={setActiveCategory}
            onChangeMaterial={setActiveMaterial}
            onOpenProductModal={setSelectedProduct}
            onAddToQuote={(product) => handleAddToQuote(product, 1)}
            onOpenSearch={() => setSearchOpen(true)}
          />

          <AboutSection />

          <GuideFaqSection />

          <ContactFooterSection
            onNotify={showToast}
            onSelectCategory={handleSelectCategoryAndScroll}
            onOpenQuote={() => setQuoteDrawerOpen(true)}
          />
        </main>
      </div>

      {/* Modals & Slide-Over Quote Drawer */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={handleAddToQuote}
      />

      <QuoteDrawer
        open={quoteDrawerOpen}
        items={quoteItems}
        products={PRODUCTS}
        onClose={() => setQuoteDrawerOpen(false)}
        onUpdateQty={handleUpdateQuoteQty}
        onRemoveItem={handleRemoveQuoteItem}
        onClearAll={handleClearQuote}
        onNotify={showToast}
      />

      <SearchModal
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToQuote={(product) => handleAddToQuote(product, 1)}
      />

      {/* Subtle Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2.5 rounded-2xl border border-amber-400/45 bg-[#0B1222]/95 px-4 py-3 text-xs font-bold text-amber-100 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
