import React from "react";
import {
  Share2,
  Play,
  Camera,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gradient-to-b from-gray-50 to-white border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-extrabold mb-4">
              <span className="text-black">TYUU</span>
              <span className="text-indigo-600">MEI</span>
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Nền tảng mua sắm công nghệ chính hãng. Giá tốt, bảo hành uy tín,
              trải nghiệm hiện đại.
            </p>

            <div className="flex gap-3">
              {[Share2, Play, Camera].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center rounded-xl 
                  bg-white/70 backdrop-blur border 
                  hover:bg-indigo-600 hover:text-white
                  transition-all duration-300 cursor-pointer 
                  shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="font-semibold mb-5 text-sm uppercase tracking-wider text-gray-700">
              Chính sách
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {[
                "Bảo hành",
                "Đổi trả",
                "Vận chuyển",
                "Trả góp 0%",
              ].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-indigo-600 transition-all hover:pl-2 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="font-semibold mb-5 text-sm uppercase tracking-wider text-gray-700">
              Hỗ trợ
            </h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {[
                "Hướng dẫn mua",
                "Bảo hành",
                "Theo dõi đơn",
                "Khiếu nại",
              ].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-indigo-600 transition-all hover:pl-2 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold mb-5 text-sm uppercase tracking-wider text-gray-700">
              Liên hệ
            </h4>

            <ul className="space-y-4 text-sm text-gray-500 mb-6">
              <li className="flex gap-3">
                <MapPin size={18} className="text-indigo-600" />
                <span>TP. Hồ Chí Minh</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-indigo-600" />
                <span className="font-medium text-black">1900 6750</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-indigo-600" />
                <span>support@tyuumei.vn</span>
              </li>
            </ul>

            {/* NEWSLETTER */}
            <div className="flex shadow-sm rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Nhập email..."
                className="flex-1 px-3 py-2 text-sm border border-r-0 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="px-4 bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
                Đăng ký
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-3">
          <span>© 2026 TYUUMEI. All rights reserved.</span>

          <div className="flex gap-5">
            <span className="hover:text-indigo-600 cursor-pointer">Privacy</span>
            <span className="hover:text-indigo-600 cursor-pointer">Terms</span>
            <span className="hover:text-indigo-600 cursor-pointer">Contact</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;