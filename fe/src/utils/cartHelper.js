// File: src/utils/cartHelper.js
export const initCartCookie = () => {
  if (!document.cookie.includes("cartId=")) {
    // Random ra một mã giỏ hàng bằng số (VD: 85739)
    const randomId = Math.floor(10000 + Math.random() * 90000);
    document.cookie = `cartId=${randomId}; path=/`;
  }
};