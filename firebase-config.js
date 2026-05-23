// === Firebase Web App config ===
// 本專案使用獨立的 Firebase 專案：gomoku-shun
// 這些 key 是公開的（瀏覽器會看到），靠 Firestore Security Rules 保護資料
export const firebaseConfig = {
  apiKey: "AIzaSyCYemJKMJflt5xC89n4OJE_jIfCySS82Wk",
  authDomain: "gomoku-shun.firebaseapp.com",
  projectId: "gomoku-shun",
  storageBucket: "gomoku-shun.firebasestorage.app",
  messagingSenderId: "166530490982",
  appId: "1:166530490982:web:9d2442866509e40d7c03a7"
};

// Firestore collection 名稱
export const ROOMS_COLLECTION = "gomoku_rooms";
