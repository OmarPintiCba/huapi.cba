import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Product, Order, Customer, SiteContent } from '../lib/supabase';
import {
  LogOut, Package, ShoppingBag, Users, FileText,
  Plus, Pencil, Trash2, Check, X, ChevronDown,
  Loader2, Eye, EyeOff, Droplet
} from 'lucide-react';

// ── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pendiente:  { label: 'Pendiente',   color: 'bg-yellow-100 text-yellow-800' },
  en_camino:  { label: 'En camino',   color: 'bg-blue-100 text-blue-800' },
  entregado:  { label: 'Entregado',   color: 'bg-green-100 text-green-800' },
  cancelado:  { label: 'Cancelado',   color: 'bg-red-100 text-red-800' },
};

const fmt = (n: number) => `$${n.toLocaleString('es-AR')}`;
const fmtDate = (d: string) =>
  new Date(d).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });

// ── Login ─────────────────────────────────────────────────────────────────────

function LoginView({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setError('Email o contraseña incorrectos.');
    else onLogin();
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Droplet className="w-6 h-6 text-white" />
          </div>
          <span className="text-white font-bold text-2xl tracking-tight">HUAPI Admin</span>
        </div>
        <form onSubmit={handleLogin} className="bg-white rounded-2xl p-8 shadow-2xl space-y-5">
          <h2 className="text-xl font-bold text-slate-900 text-center">Iniciar sesión</h2>
          {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg text-center">{error}</p>}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="admin@huapi.com"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Contraseña</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>
        <p className="text-slate-500 text-xs text-center mt-4">
          Creá tu usuario admin en Supabase → Authentication → Users
        </p>
      </div>
    </div>
  );
}

// ── Products Tab ──────────────────────────────────────────────────────────────

function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('products').select('*').order('created_at');
    setProducts(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    if (editing.id) {
      await supabase.from('products').update(editing).eq('id', editing.id);
    } else {
      await supabase.from('products').insert(editing);
    }
    setSaving(false);
    setEditing(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('¿Eliminar este producto?')) return;
    await supabase.from('products').delete().eq('id', id);
    load();
  };

  const toggleActive = async (p: Product) => {
    await supabase.from('products').update({ active: !p.active }).eq('id', p.id);
    load();
  };

  const emptyProduct: Partial<Product> = { title: '', description: '', price: 0, image_url: '', category: 'Agua', active: true };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Productos</h2>
        <button onClick={() => setEditing(emptyProduct)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors">
          <Plus className="w-4 h-4" /> Nuevo producto
        </button>
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="font-bold text-lg mb-4">{editing.id ? 'Editar producto' : 'Nuevo producto'}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Nombre</label>
                <input value={editing.title || ''} onChange={e => setEditing(v => ({ ...v, title: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Descripción</label>
                <textarea value={editing.description || ''} onChange={e => setEditing(v => ({ ...v, description: e.target.value }))}
                  rows={2} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Precio ($)</label>
                  <input type="number" value={editing.price || 0} onChange={e => setEditing(v => ({ ...v, price: Number(e.target.value) }))}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Categoría</label>
                  <input value={editing.category || ''} onChange={e => setEditing(v => ({ ...v, category: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">URL de imagen</label>
                <input value={editing.image_url || ''} onChange={e => setEditing(v => ({ ...v, image_url: e.target.value }))}
                  placeholder="https://... o /imagen-local.jpg"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.active ?? true} onChange={e => setEditing(v => ({ ...v, active: e.target.checked }))}
                  className="w-4 h-4 rounded" />
                <span className="text-sm font-semibold text-slate-700">Producto activo (visible en tienda)</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setEditing(null)} className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors">
                Cancelar
              </button>
              <button onClick={save} disabled={saving}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {saving ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-blue-600" /></div>
      ) : (
        <div className="space-y-3">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                <img src={p.image_url || '/Huapi.jpg'} alt={p.title} className="w-full h-full object-cover" onError={e => (e.currentTarget.src = '/Huapi.jpg')} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 truncate">{p.title}</h3>
                  {!p.active && <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">Oculto</span>}
                </div>
                <p className="text-sm text-slate-500 truncate">{p.description}</p>
                <p className="text-blue-600 font-bold mt-1">{fmt(p.price)} · {p.category}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => toggleActive(p)} title={p.active ? 'Ocultar' : 'Mostrar'}
                  className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                  {p.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button onClick={() => setEditing(p)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => remove(p.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <p className="text-center text-slate-500 py-12">No hay productos. Creá el primero.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Orders Tab ────────────────────────────────────────────────────────────────

function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    setOrders((data || []) as Order[]);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const setStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    load();
  };

  const statuses = ['pendiente', 'en_camino', 'entregado', 'cancelado'];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Pedidos</h2>
        <button onClick={load} className="text-sm text-slate-500 hover:text-blue-600 transition-colors">↻ Actualizar</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-blue-600" /></div>
      ) : (
        <div className="space-y-3">
          {orders.map(o => {
            const s = STATUS_LABELS[o.status] || STATUS_LABELS['pendiente'];
            const isOpen = expanded === o.id;
            return (
              <div key={o.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <button onClick={() => setExpanded(isOpen ? null : o.id)}
                  className="w-full p-4 flex items-center gap-3 text-left hover:bg-slate-50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.color}`}>{s.label}</span>
                      <span className="text-xs text-slate-400">{fmtDate(o.created_at)}</span>
                    </div>
                    <p className="font-bold text-slate-900">{fmt(o.total)}</p>
                    <p className="text-sm text-slate-500 truncate">{o.address || 'Sin dirección'}</p>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
                    {/* Items */}
                    <div className="space-y-1">
                      {(o.items || []).map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-slate-700">{item.qty}x {item.title}</span>
                          <span className="font-semibold">{fmt(item.price * item.qty)}</span>
                        </div>
                      ))}
                    </div>
                    {o.notes && <p className="text-sm text-slate-500 bg-slate-50 rounded-lg p-2"><strong>Nota:</strong> {o.notes}</p>}

                    {/* Cambiar estado */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Cambiar estado</p>
                      <div className="flex flex-wrap gap-2">
                        {statuses.map(st => {
                          const info = STATUS_LABELS[st];
                          return (
                            <button key={st} onClick={() => setStatus(o.id, st)}
                              className={`text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-all ${o.status === st ? info.color + ' border-current' : 'border-slate-200 text-slate-500 hover:border-slate-400'}`}>
                              {info.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {orders.length === 0 && (
            <p className="text-center text-slate-500 py-12">No hay pedidos todavía.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Customers Tab ─────────────────────────────────────────────────────────────

function CustomersTab() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from('customers').select('*').order('order_count', { ascending: false });
      setCustomers((data || []) as Customer[]);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-6">Clientes</h2>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-blue-600" /></div>
      ) : (
        <div className="space-y-3">
          {customers.map(c => (
            <div key={c.id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-700 font-bold text-sm">{(c.name || c.phone || '?')[0].toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900">{c.name || 'Sin nombre'}</p>
                <p className="text-sm text-slate-500">{c.phone} · {c.address || 'Sin dirección'}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-blue-600">{c.order_count} pedidos</p>
                {c.last_order_at && <p className="text-xs text-slate-400">{fmtDate(c.last_order_at)}</p>}
              </div>
            </div>
          ))}
          {customers.length === 0 && (
            <p className="text-center text-slate-500 py-12">No hay clientes registrados todavía.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ── Content Tab ───────────────────────────────────────────────────────────────

function ContentTab() {
  const [items, setItems] = useState<SiteContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from('site_content').select('*').order('key');
      const rows = (data || []) as SiteContent[];
      setItems(rows);
      const init: Record<string, string> = {};
      rows.forEach(r => { init[r.key] = r.value; });
      setValues(init);
      setLoading(false);
    })();
  }, []);

  const save = async (key: string) => {
    setSaving(key);
    await supabase.from('site_content').update({ value: values[key], updated_at: new Date().toISOString() }).eq('key', key);
    setSaving(null);
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-2">Contenido del sitio</h2>
      <p className="text-sm text-slate-500 mb-6">Editá los textos e información de contacto del sitio.</p>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-blue-600" /></div>
      ) : (
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.key} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <label className="block text-sm font-bold text-slate-700 mb-2">{item.label}</label>
              <div className="flex gap-2">
                <input
                  value={values[item.key] ?? ''}
                  onChange={e => setValues(v => ({ ...v, [item.key]: e.target.value }))}
                  className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button onClick={() => save(item.key)} disabled={saving === item.key}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors">
                  {saving === item.key ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  Guardar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Admin ────────────────────────────────────────────────────────────────

type Tab = 'productos' | 'pedidos' | 'clientes' | 'contenido';

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'productos', label: 'Productos', icon: Package },
  { id: 'pedidos',   label: 'Pedidos',   icon: ShoppingBag },
  { id: 'clientes',  label: 'Clientes',  icon: Users },
  { id: 'contenido', label: 'Contenido', icon: FileText },
];

export default function Admin() {
  const [session, setSession] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('pedidos');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  if (!session) return <LoginView onLogin={() => {}} />;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Droplet className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm tracking-tight">HUAPI Admin</span>
        </div>
        <button onClick={logout} className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors">
          <LogOut className="w-4 h-4" /> Salir
        </button>
      </header>

      {/* Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-14 z-30">
        <div className="max-w-3xl mx-auto px-4 flex overflow-x-auto hide-scrollbar">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${tab === t.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-900'}`}>
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {tab === 'productos'  && <ProductsTab />}
        {tab === 'pedidos'    && <OrdersTab />}
        {tab === 'clientes'   && <CustomersTab />}
        {tab === 'contenido'  && <ContentTab />}
      </main>

      <style>{`.hide-scrollbar::-webkit-scrollbar{display:none}.hide-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </div>
  );
}
