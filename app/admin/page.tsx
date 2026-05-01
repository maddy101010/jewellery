'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  Plus, 
  Search, 
  MoreVertical, 
  TrendingUp, 
  DollarSign, 
  Truck,
  LogOut,
  Bell,
  X,
  Upload
} from 'lucide-react';
import { products as mockProducts } from '@/lib/mock-data';
import { useAuth } from '@/lib/firebase-auth';
import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

export default function AdminDashboard() {
  const { user, isAdmin, loading, logout } = useAuth();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<'overview' | 'products' | 'orders'>('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [firestoreProducts, setFirestoreProducts] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !isAdmin) {
      router.push('/');
    }
  }, [isAdmin, loading, router]);

  useEffect(() => {
    if (isAdmin) {
      // Fetch products from Firestore
      const fetchProducts = async () => {
        try {
          const snapshot = await getDocs(collection(db, 'products'));
          const productsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setFirestoreProducts(productsData.length > 0 ? productsData : mockProducts);
        } catch (error) {
          console.error("Error fetching products:", error);
          setFirestoreProducts(mockProducts);
        }
      };
      fetchProducts();
    }
  }, [isAdmin]);

  if (loading) return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <div className="text-gold animate-pulse uppercase tracking-[0.5em] text-xs">Authenticating Elite Access...</div>
    </div>
  );

  if (!isAdmin) return null;

  const stats = [
    { title: 'Total Revenue', value: '$42,580', change: '+12.5%', icon: <DollarSign size={20} /> },
    { title: 'Active Orders', value: '184', change: '+5.2%', icon: <ShoppingBag size={20} /> },
    { title: 'Customers', value: '1,240', change: '+8.1%', icon: <Users size={20} /> },
    { title: 'AOV', value: '$156', change: '+3.4%', icon: <TrendingUp size={20} /> },
  ];

  return (
    <div className="bg-black min-h-screen text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col p-6 h-screen sticky top-0 hidden lg:flex">
         <Link href="/" className="mb-12 flex flex-col">
            <span className="text-2xl font-serif tracking-[0.2em] font-light luxury-text-gradient">AMOU</span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-white/30 -mt-1">ADMIN PORTAL</span>
         </Link>

         <nav className="flex-grow space-y-2">
            {[
              { id: 'overview', name: 'Overview', icon: <LayoutDashboard size={18} /> },
              { id: 'products', name: 'Products', icon: <Package size={18} /> },
              { id: 'orders', name: 'Orders', icon: <ShoppingBag size={18} /> },
              { id: 'customers', name: 'Customers', icon: <Users size={18} /> },
              { id: 'settings', name: 'Settings', icon: <Settings size={18} /> },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id as any)}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all ${activeSection === item.id ? 'bg-gold text-black font-bold' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}
              >
                {item.icon}
                <span className="text-xs uppercase tracking-widest">{item.name}</span>
              </button>
            ))}
         </nav>

         <div className="pt-6 border-t border-white/5">
            <button 
              onClick={() => { logout(); router.push('/'); }}
              className="flex items-center space-x-4 px-4 py-3 text-white/40 hover:text-white transition-all w-full"
            >
               <LogOut size={18} />
               <span className="text-xs uppercase tracking-widest">Sign Out</span>
            </button>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 lg:p-12 overflow-y-auto">
         {/* Top Header */}
         <header className="flex justify-between items-center mb-12">
            <div>
               <h1 className="text-3xl font-serif">{activeSection === 'overview' ? 'Global Analytics' : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
               <p className="text-xs text-white/30 uppercase tracking-[0.2em] mt-2">Welcome back, {user?.displayName || 'Administrator'}</p>
            </div>
            <div className="flex items-center space-x-6">
               <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                  <input type="text" placeholder="Quick search..." className="bg-luxury-gray border border-white/5 pl-10 pr-4 py-2 text-xs rounded-full focus:outline-none focus:border-gold/50 w-64" />
               </div>
               <button className="p-3 bg-luxury-gray rounded-full text-white/50 hover:text-gold transition-all relative">
                  <Bell size={20} />
                  <span className="absolute top-0 right-0 w-3 h-3 bg-gold border-2 border-black rounded-full" />
               </button>
               <div className="w-10 h-10 rounded-full bg-gold text-black flex items-center justify-center font-bold uppercase">
                 {user?.displayName?.[0] || user?.email?.[0] || 'A'}
               </div>
            </div>
         </header>

         {activeSection === 'overview' && (
           <div className="space-y-12">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                 {stats.map(stat => (
                   <div key={stat.title} className="bg-luxury-gray/30 border border-white/5 p-6 rounded-xl luxury-shadow">
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-2 bg-black rounded-lg text-gold">{stat.icon}</div>
                         <span className="text-[10px] text-green-500 font-bold">{stat.change}</span>
                      </div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">{stat.title}</p>
                      <h3 className="text-2xl font-serif font-bold">{stat.value}</h3>
                   </div>
                 ))}
              </div>

              {/* Recent Orders Section (Simplified) */}
              <div className="bg-luxury-gray/20 border border-white/5 rounded-xl p-8">
                 <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-serif uppercase tracking-widest">Recent Sales</h2>
                    <button className="text-[10px] uppercase tracking-widest text-gold font-bold">Export Report</button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="text-[10px] uppercase tracking-widest text-white/30 border-b border-white/5">
                             <th className="pb-4 font-bold">Customer</th>
                             <th className="pb-4 font-bold">Product</th>
                             <th className="pb-4 font-bold">Amount</th>
                             <th className="pb-4 font-bold">Status</th>
                             <th className="pb-4 font-bold text-right text-gold">Details</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                          {[
                            { id: '9284', name: 'James Wilson', product: 'Signature Cuban Chain', amount: '$189.00', status: 'Shipped' },
                            { id: '9285', name: 'Oliver Smith', product: 'Viking Steel Bracelet', amount: '$99.00', status: 'Processing' },
                            { id: '9286', name: 'James Wilson', product: 'The Executive Set', amount: '$249.00', status: 'Pending' },
                            { id: '9287', name: 'Ethan Hunt', product: 'Veritas Minimal Chain', amount: '$129.00', status: 'Delivered' },
                          ].map(order => (
                            <tr key={order.id} className="text-xs group hover:bg-white/5 transition-all">
                               <td className="py-4">{order.name}</td>
                               <td className="py-4">{order.product}</td>
                               <td className="py-4 text-gold font-medium">{order.amount}</td>
                               <td className="py-4">
                                  <span className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold ${
                                    order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500' :
                                    order.status === 'Processing' ? 'bg-yellow-500/10 text-yellow-500' :
                                    order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' : 'bg-white/10 text-white/40'
                                  }`}>
                                    {order.status}
                                  </span>
                               </td>
                               <td className="py-4 text-right">
                                  <button className="p-2 hover:bg-black rounded-lg transition-colors"><MoreVertical size={16} /></button>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>
         )}

         {activeSection === 'products' && (
            <div className="space-y-8">
               <div className="flex justify-between items-center">
                  <h2 className="text-xl font-serif">Inventory Management</h2>
                  <button 
                    onClick={() => setShowAddProduct(true)}
                    className="bg-gold text-black px-6 py-3 text-[10px] uppercase font-bold tracking-widest flex items-center space-x-2"
                  >
                     <Plus size={16} />
                     <span>Add New Product</span>
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {firestoreProducts.map(product => (
                    <div key={product.id} className="bg-luxury-gray/30 border border-white/5 p-4 rounded-xl flex space-x-4 group luxury-shadow">
                       <div className="relative w-24 h-32 flex-shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover rounded-lg" />
                       </div>
                       <div className="flex-grow py-2 flex flex-col">
                          <h4 className="text-sm font-serif mb-1 group-hover:text-gold transition-colors">{product.name}</h4>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2 font-bold">{product.category}</p>
                          <p className="text-gold font-medium text-lg mt-auto">${product.price}</p>
                          <div className="flex items-center space-x-4 mt-4">
                             <button className="text-[9px] uppercase tracking-widest font-bold text-white/50 hover:text-white">Edit</button>
                             <button className="text-[9px] uppercase tracking-widest font-bold text-red-500/50 hover:text-red-500">Delete</button>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         )}
      </main>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddProduct(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-luxury-gray border border-white/10 p-10 luxury-shadow"
            >
               <button onClick={() => setShowAddProduct(false)} className="absolute top-6 right-6 text-white/50 hover:text-white">
                 <X size={24} />
               </button>
               <h3 className="text-3xl font-serif mb-8">Add to Collection</h3>
               <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  const target = e.target as any;
                  const newProduct = {
                    name: target.name.value,
                    price: parseFloat(target.price.value),
                    category: target.category.value,
                    subcategory: target.subcategory.value,
                    image: target.image.value || "https://picsum.photos/seed/amou-new/800/1000?grayscale",
                    description: target.description.value,
                    features: ["Handcrafted", "Premium Quality"],
                    materials: ["316L Stainless Steel"],
                    createdAt: serverTimestamp()
                  };
                  try {
                    await addDoc(collection(db, 'products'), newProduct);
                    setShowAddProduct(false);
                    // Refresh products
                    const snapshot = await getDocs(collection(db, 'products'));
                    setFirestoreProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                  } catch (error) {
                    console.error("Error adding product:", error);
                    alert("Failed to add product. Check Firestore rules.");
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
               >
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Product Name</label>
                    <input name="name" required placeholder="Signature Cuban" className="bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Price (USD)</label>
                    <input name="price" type="number" required placeholder="189" className="bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Category</label>
                    <select name="category" className="bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50">
                      <option value="chains">Chains</option>
                      <option value="bracelets">Bracelets</option>
                      <option value="sets">Sets</option>
                    </select>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Subcategory</label>
                    <input name="subcategory" placeholder="Heritage Collection" className="bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                  </div>
                  <div className="md:col-span-2 flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Image URL</label>
                    <div className="flex space-x-2">
                       <input name="image" placeholder="https://..." className="flex-grow bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50" />
                       <button type="button" className="p-3 bg-white/5 hover:bg-gold hover:text-black transition-all">
                          <Upload size={20} />
                       </button>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex flex-col space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Description</label>
                    <textarea name="description" rows={4} placeholder="Product storytelling..." className="bg-black border border-white/5 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 resize-none"></textarea>
                  </div>
                  <button type="submit" className="md:col-span-2 bg-gold text-black py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold-light mt-4">
                     Add to Collection
                  </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
