import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, ArrowLeft, X, MessageCircle, MapPin, Search, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Product } from '../lib/supabase';

const WHATSAPP_NUMBER = "5493513294606";

const FALLBACK_PRODUCTS: Product[] = [
  { id: 'w1', title: 'Bidón 20 Litros', description: 'Agua purificada retornable', price: 3500, image_url: 'https://picsum.photos/seed/b20/400/400', category: 'Agua', active: true, created_at: '' },
  { id: 'w2', title: 'Bidón 10 Litros', description: 'Agua purificada retornable', price: 2000, image_url: 'https://picsum.photos/seed/b10/400/400', category: 'Agua', active: true, created_at: '' },
  { id: 'w3', title: 'Descartable 6 Lts.', description: 'Agua purificada envase descartable', price: 1800, image_url: 'https://picsum.photos/seed/b6/400/400', category: 'Agua', active: true, created_at: '' },
];

export default function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    (async () => {
      setLoadingProducts(true);
      try {
        const { data, error } = await supabase.from('products').select('*').eq('active', true).order('created_at');
        if (error || !data || data.length === 0) setProducts(FALLBACK_PRODUCTS);
        else setProducts(data as Product[]);
      } catch { setProducts(FALLBACK_PRODUCTS); }
      setLoadingProducts(false);
    })();
  }, []);

  const categories = useMemo(() => ['Todos', ...Array.from(new Set(products.map(p => p.category)))], [products]);

  const filteredProducts = useMemo(() =>
    products.filter(p => {
      const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
      const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    }), [activeCategory, searchQuery, products]);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      const c = { ...prev };
      if (next === 0) delete c[id]; else c[id] = next;
      return c;
    });
  };

  const cartTotal = useMemo(() =>
    Object.entries(cart).reduce((total, [id, qty]) => total + (products.find(p => p.id === id)?.price || 0) * qty, 0),
    [cart, products]);

  const cartItemCount = (Object.values(cart) as number[]).reduce((a, b) => a + b, 0);

  const saveOrder = async () => {
    try {
      const items = Object.entries(cart).map(([id, qty]) => {
        const p = products.find(p => p.id === id)!;
        return { id, title: p.title, price: p.price, qty };
      });
      await supabase.from('orders').insert({ items, total: cartTotal, address, notes, status: 'pendiente' });
    } catch (e) { console.error('Order save error:', e); }
  };

  const handleCheckout = async () => {
    if (cartItemCount === 0) return;
    await saveOrder();
    let message = `*¡Hola Huapi! Quisiera hacer un pedido:*\n\n`;
    Object.entries(cart).forEach(([id, qty]) => {
      const p = products.find(p => p.id === id);
      if (p) message += `• ${qty}x ${p.title} ($${p.price * qty})\n`;
    });
    message += `\n*Total:* $${cartTotal}\n`;
    if (address) message += `\n*Dirección:* ${address}`;
    if (notes) message += `\n*Notas:* ${notes}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="p-2 -ml-2 text-slate-600 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-100"><ArrowLeft className="w-6 h-6" /></Link>
          <div className="flex-1 text-center"><h1 className="font-bold text-lg text-slate-900">Depósito Huapi</h1></div>
          <div className="w-10"></div>
        </div>
        <div className="max-w-3xl mx-auto px-4 py-3 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="text" placeholder="Buscar productos..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl py-2.5 pl-10 pr-4 text-sm transition-all outline-none" />
          </div>
        </div>
        {categories.length > 1 && (
          <div className="max-w-3xl mx-auto px-4 py-3 border-b border-slate-100">
            <select value={activeCategory} onChange={e => setActiveCategory(e.target.value)}
              className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl py-2.5 px-4 text-sm font-medium text-slate-700 transition-all outline-none appearance-none cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.5em 1.5em' }}>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        )}
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {loadingProducts ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map(product => {
              const qty = cart[product.id] || 0;
              return (
                <div key={product.id} className="bg-white rounded-2xl p-3 flex gap-4 shadow-sm border border-slate-100">
                  <div className="w-24 h-24 flex-shrink-0 bg-slate-100 rounded-xl overflow-hidden">
                    <img
                      src={product.image_url || 'https://picsum.photos/seed/agua/400/400'}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      onError={e => { e.currentTarget.src = 'https://picsum.photos/seed/agua/400/400'; }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-bold text-slate-900 leading-tight">{product.title}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-blue-600">${product.price.toLocaleString('es-AR')}</span>
                      {qty === 0 ? (
                        <button onClick={() => updateQuantity(product.id, 1)} className="bg-blue-50 hover:bg-blue-100 text-blue-600 p-2 rounded-lg transition-colors"><Plus className="w-5 h-5" /></button>
                      ) : (
                        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1 border border-slate-200">
                          <button onClick={() => updateQuantity(product.id, -1)} className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-md transition-colors shadow-sm"><Minus className="w-4 h-4" /></button>
                          <span className="font-bold text-sm w-4 text-center">{qty}</span>
                          <button onClick={() => updateQuantity(product.id, 1)} className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-white rounded-md transition-colors shadow-sm"><Plus className="w-4 h-4" /></button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {!loadingProducts && filteredProducts.length === 0 && <p className="text-center text-slate-500 py-12">No se encontraron productos.</p>}
      </main>

      <AnimatePresence>
        {cartItemCount > 0 && !isCartOpen && (
          <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} className="fixed bottom-4 left-4 right-4 z-40 flex justify-center">
            <button onClick={() => setIsCartOpen(true)} className="w-full max-w-md bg-blue-600 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between hover:bg-blue-700 transition-colors">
              <div className="flex items-center gap-3"><div className="bg-blue-500 w-10 h-10 rounded-full flex items-center justify-center font-bold">{cartItemCount}</div><span className="font-medium">Ver pedido</span></div>
              <span className="font-bold text-lg">${cartTotal.toLocaleString('es-AR')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50" />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 max-h-[90vh] flex flex-col max-w-3xl mx-auto">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white rounded-t-3xl sticky top-0 z-10">
                <h2 className="font-bold text-xl flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-blue-600" /> Tu Pedido</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-4 overflow-y-auto flex-1 bg-slate-50">
                <div className="space-y-3 mb-6">
                  {Object.entries(cart).map(([id, qty]) => {
                    const product = products.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <div key={id} className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex-1"><h4 className="font-bold text-sm text-slate-900">{product.title}</h4><p className="text-blue-600 font-medium text-sm">${(product.price * qty).toLocaleString('es-AR')}</p></div>
                        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1 border border-slate-200">
                          <button onClick={() => updateQuantity(id, -1)} className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-md transition-colors shadow-sm"><Minus className="w-4 h-4" /></button>
                          <span className="font-bold text-sm w-4 text-center">{qty}</span>
                          <button onClick={() => updateQuantity(id, 1)} className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-white rounded-md transition-colors shadow-sm"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1 flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" /> Dirección de entrega</label>
                    <input type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder="Ej: San Martín 123, Depto 4B"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl py-2.5 px-4 text-sm transition-all outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Notas (Opcional)</label>
                    <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ej: Tocar timbre fuerte..." rows={2}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl py-2.5 px-4 text-sm transition-all outline-none resize-none" />
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-slate-100 pb-8 sm:pb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-slate-600">Total a pagar</span>
                  <span className="font-extrabold text-2xl text-slate-900">${cartTotal.toLocaleString('es-AR')}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-500/30">
                  <MessageCircle className="w-6 h-6" /> Pedir por WhatsApp
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
