import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Sếp chú ý: Xóa bỏ khoảng trắng thừa ở cuối chuỗi clientId nhé */}
    <GoogleOAuthProvider clientId="721936412546-bdslk297uig8cgqigvrljgdprn30ui67.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);  