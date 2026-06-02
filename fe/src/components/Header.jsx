import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ShoppingCart, User, Search, ChevronDown, 
  LogOut, Settings, Package, Bell, Globe, X
} from "lucide-react";
import authService from "../services/authService";
import orderService from "../services/orderService";

// NHẬN PROPS searchTerm VÀ setSearchTerm TỪ HOME TRUYỀN XUỐNG
const Header = ({ searchTerm, setSearchTerm }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(authService.getCurrentUser());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    const fetchCart = async () => {
      try {
        const res = await orderService.getCart();
        setCartCount(res.data?.length || 0);
      } catch (err) { console.log("Cart sync silent."); }
    };
    fetchCart();

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setIsMenuOpen(false);
    navigate('/login');
    window.location.reload();
  };

  return (
    <header 
      className={`fixed top-0 w-full z-[1000] transition-all duration-500 ${
        isScrolled 
        ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 py-3 shadow-sm" 
        : "bg-white py-5"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105">
            <Globe className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-slate-900">
            MEI<span className="font-light text-slate-400">STORE</span>
          </span>
        </Link>

        {/* SEARCH CENTER: Đã kết nối State */}
        <div className="hidden md:flex flex-1 max-w-md relative mx-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            // GÁN GIÁ TRỊ VÀ HÀM THAY ĐỔI
            value={searchTerm || ""} 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100/50 border border-transparent rounded-2xl py-2.5 pl-11 pr-10 outline-none focus:bg-white focus:border-slate-300 focus:ring-4 focus:ring-slate-900/5 transition-all text-sm text-slate-600"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 lg:gap-4">
          <nav className="hidden xl:flex items-center gap-8 mr-4">
             <Link to="/products" className="text-[13px] font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">Cửa hàng</Link>
             <Link to="/news" className="text-[13px] font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">Tin tức</Link>
          </nav>

          <div className="h-6 w-[1px] bg-slate-200 hidden sm:block mx-2"></div>

          <div className="flex items-center gap-1">
            <button className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all relative">
              <Bell size={20} strokeWidth={1.5} />
            </button>
            <Link to="/cart" className="p-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all relative group">
              <ShoppingCart size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 bg-slate-900 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* USER ACCOUNT */}
          <div className="relative ml-2" ref={dropdownRef}>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-2xl transition-all border ${
                isMenuOpen ? "bg-slate-50 border-slate-300 shadow-inner" : "border-transparent hover:bg-slate-50 hover:border-slate-200"
              }`}
            >
              <div className="w-8 h-8 rounded-xl bg-slate-200 overflow-hidden border border-white shadow-sm flex items-center justify-center">
                {user?.avatar ? (
                  <img src={user.avatar} className="w-full h-full object-cover" alt="user" />
                ) : (
                  <User size={16} className="text-slate-500" />
                )}
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden py-3 z-[999] animate-in fade-in slide-in-from-top-4 duration-300">
                {user ? (
                  <>
                    <div className="px-6 py-4 border-b border-slate-50 mb-2">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tài khoản quản lý</p>
                      <p className="text-sm font-bold text-slate-900 truncate">{user.userName}</p>
                    </div>
                    <div className="px-2 space-y-1">
                      <MenuItem icon={<Package size={18}/>} label="Đơn hàng của tôi" onClick={() => navigate('/order-history')} />
                      <MenuItem icon={<Settings size={18}/>} label="Cài đặt hệ thống" onClick={() => navigate('/profile')} />
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-50 px-2">
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-2xl transition-all">
                        <LogOut size={18} /> Đăng xuất
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="p-3 space-y-2">
                    <button onClick={() => navigate('/login')} className="w-full py-3.5 text-sm font-bold text-white bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">Đăng nhập</button>
                    <button onClick={() => navigate('/register')} className="w-full py-3.5 text-sm font-bold text-slate-600 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all">Tạo tài khoản</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

const MenuItem = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-2xl transition-all group">
    <span className="text-slate-400 group-hover:text-slate-900 transition-colors">{icon}</span>
    {label}
  </button>
);

export default Header;