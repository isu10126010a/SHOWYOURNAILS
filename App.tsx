
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  Settings2, 
  ShoppingCart, 
  ArrowLeft, 
  Save, 
  Cat, 
  Calculator as CalcIcon,
  X,
  ChevronRight,
  Download,
  Share2
} from 'lucide-react';
import { ServiceItem, SelectedItem, Category, CATEGORY_LABELS } from './types';
import { CalicoCat } from './components/CalicoCat';

const DEFAULT_ITEMS: ServiceItem[] = [
  { id: '1', name: '單色凝膠', price: 800, category: 'base' },
  { id: '2', name: '貓眼凝膠', price: 1000, category: 'base' },
  { id: '3', name: '法式指甲', price: 1200, category: 'base' },
  { id: '4', name: '暈染造型 (指)', price: 100, category: 'design' },
  { id: '5', name: '貼鑽/飾品 (指)', price: 50, category: 'design' },
  { id: '6', name: '手繪造型 (指)', price: 150, category: 'design' },
  { id: '7', name: '本店卸甲續作', price: 200, category: 'removal' },
  { id: '8', name: '他店卸甲續作', price: 400, category: 'removal' },
  { id: '9', name: '純卸甲', price: 600, category: 'removal' },
  { id: '10', name: '深層手部保養', price: 500, category: 'other' },
];

const App: React.FC = () => {
  const [catalog, setCatalog] = useState<ServiceItem[]>(() => {
    const saved = localStorage.getItem('nail_catalog');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });
  
  const [cart, setCart] = useState<SelectedItem[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingItem, setEditingItem] = useState<ServiceItem | null>(null);

  useEffect(() => {
    localStorage.setItem('nail_catalog', JSON.stringify(catalog));
  }, [catalog]);

  const addToCart = (item: ServiceItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(0, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  const handleSaveItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const price = parseInt(formData.get('price') as string);
    const category = formData.get('category') as Category;

    if (editingItem) {
      setCatalog(prev => prev.map(i => i.id === editingItem.id ? { ...i, name, price, category } : i));
    } else {
      const newItem: ServiceItem = {
        id: Date.now().toString(),
        name,
        price,
        category
      };
      setCatalog(prev => [...prev, newItem]);
    }
    setEditingItem(null);
  };

  const deleteFromCatalog = (id: string) => {
    if (confirm('確定要刪除這個品項嗎？')) {
      setCatalog(prev => prev.filter(i => i.id !== id));
    }
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto pb-32 px-4 pt-8 relative overflow-hidden">
      {/* Background Illustrations */}
      <div className="absolute top-10 -right-4 opacity-20 pointer-events-none">
        <CalicoCat className="w-32 h-32 float-cat" pose="peeking" />
      </div>
      <div className="absolute bottom-40 -left-6 opacity-20 pointer-events-none">
        <CalicoCat className="w-24 h-24 float-cat" style={{ animationDelay: '1.5s' }} pose="sleeping" />
      </div>

      {/* Header */}
      <header className="text-center mb-8 relative">
        <div className="flex justify-center items-center gap-3 mb-2">
           <div className="bg-[#d69e90] p-2 rounded-full text-white">
              <Cat size={24} />
           </div>
           <h1 className="text-3xl font-bold text-[#5d4037]">秀 Your Nails</h1>
        </div>
        <p className="text-[#a1887f] text-sm">專業美甲計價助手 · 您的生意好夥伴</p>
        
        <button 
          onClick={() => setIsEditMode(!isEditMode)}
          className="absolute right-0 top-0 p-2 text-[#d69e90] hover:bg-[#fae6e1] rounded-full transition-colors"
        >
          {isEditMode ? <ArrowLeft size={24} /> : <Settings2 size={24} />}
        </button>
      </header>

      {isEditMode ? (
        /* Management View */
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl cute-shadow">
            <h2 className="text-xl font-bold text-[#5d4037] mb-4 flex items-center gap-2">
              <Plus size={20} className="text-[#d69e90]" />
              {editingItem ? '編輯品項' : '新增計價品項'}
            </h2>
            <form onSubmit={handleSaveItem} className="space-y-4">
              <input 
                name="name"
                defaultValue={editingItem?.name || ''}
                placeholder="品項名稱 (例如：造型貼鑽)" 
                required
                className="w-full px-4 py-3 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#d69e90]/30 transition-all"
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  name="price"
                  type="number"
                  defaultValue={editingItem?.price || ''}
                  placeholder="價格 (TWD)" 
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#d69e90]/30"
                />
                <select 
                  name="category"
                  defaultValue={editingItem?.category || 'base'}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#d69e90]/30"
                >
                  {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button 
                  type="submit"
                  className="flex-1 bg-[#d69e90] text-white py-3 rounded-2xl font-bold shadow-lg shadow-pink-200 hover:bg-[#c18576] active:scale-95 transition-all"
                >
                  {editingItem ? '儲存修改' : '加入列表'}
                </button>
                {editingItem && (
                  <button 
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="px-4 py-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-gray-200 transition-all"
                  >
                    取消
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#5d4037] px-2">目前的服務列表</h2>
            {catalog.length === 0 ? (
              <div className="text-center py-10 text-gray-400 italic">目前沒有服務項目</div>
            ) : (
              catalog.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-pink-50 hover:border-[#d69e90]/30 transition-all">
                  <div>
                    <span className="text-xs text-[#d69e90] bg-[#fae6e1] px-2 py-0.5 rounded-full mb-1 inline-block">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                    <h3 className="font-bold text-[#5d4037]">{item.name}</h3>
                    <p className="text-[#d69e90] font-semibold">${item.price}</p>
                  </div>
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setEditingItem(item)}
                      className="p-2 text-blue-400 hover:bg-blue-50 rounded-lg"
                    >
                      <Settings2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteFromCatalog(item.id)}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* Calculator View */
        <div className="space-y-8 animate-in fade-in duration-500">
          {Object.entries(CATEGORY_LABELS).map(([catKey, catLabel]) => {
            const items = catalog.filter(i => i.category === catKey);
            if (items.length === 0) return null;

            return (
              <div key={catKey}>
                <h3 className="text-[#a1887f] text-sm font-bold mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#d69e90] rounded-full"></span>
                  {catLabel}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {items.map(item => (
                    <button
                      key={item.id}
                      onClick={() => addToCart(item)}
                      className="text-left p-4 bg-white rounded-2xl border border-pink-50 hover:border-[#d69e90] hover:shadow-md transition-all active:scale-95 group"
                    >
                      <h4 className="font-bold text-[#5d4037] text-sm mb-1 group-hover:text-[#d69e90]">{item.name}</h4>
                      <p className="text-[#d69e90] font-bold">${item.price}</p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          {cart.length > 0 && (
            <div className="mt-12 glass-card p-6 rounded-3xl border-2 border-[#fae6e1]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-[#5d4037] flex items-center gap-2">
                  <ShoppingCart size={20} className="text-[#d69e90]" />
                  計算明細
                </h3>
                <button onClick={() => setCart([])} className="text-xs text-red-400 hover:underline">清空全部</button>
              </div>
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <div className="flex-1">
                      <span className="text-[#5d4037]">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border rounded-full px-2 py-0.5 border-pink-100">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-[#d69e90] p-1">-</button>
                        <span className="w-6 text-center text-xs font-bold text-[#5d4037]">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-[#d69e90] p-1">+</button>
                      </div>
                      <span className="w-16 text-right font-bold text-[#d69e90]">${item.price * item.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Summary Bar */}
      {!isEditMode && (
        <div className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto">
          <div className="bg-[#5d4037] text-white p-5 rounded-[2rem] shadow-2xl flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white/5 to-transparent pointer-events-none"></div>
            <div>
              <p className="text-xs text-pink-200 mb-1">本次服務總計：</p>
              <h2 className="text-3xl font-bold flex items-baseline gap-1">
                <span className="text-sm">$</span>
                {totalPrice.toLocaleString()}
              </h2>
            </div>
            <button 
              className="bg-[#d69e90] px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-[#c18576] active:scale-95 transition-all flex items-center gap-2"
              onClick={() => alert(`總金額：NT$ ${totalPrice}\n感謝您的服務！`)}
            >
              結帳
              <ChevronRight size={18} />
            </button>
            <div className="absolute -bottom-2 right-12 opacity-40">
               <CalicoCat className="w-12 h-12" pose="peeking" />
            </div>
          </div>
        </div>
      )}

      {/* Deployment Guide Hint */}
      <footer className="mt-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-[#d69e90] rounded-full text-xs font-medium cursor-help" onClick={() => alert("如何發佈到 GitHub?\n1. 在 GitHub 建立新儲存庫 (Repository)\n2. 使用 Git 將程式碼上傳\n3. 在 Settings > Pages 選擇 Branch: main 並 Save\n4. 等待幾分鐘即可看到網址！")}>
          <Share2 size={14} />
          <span>點我查看 GitHub 發佈教學</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
