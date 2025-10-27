import React from 'react'            // Import thư viện React → để dùng JSX (cú pháp viết HTML trong JS)

import ReactDOM from 'react-dom/client' // Import ReactDOM → để gắn React component vào cây DOM thật của trình duyệt

import App from './App.jsx'            // Import component App (chính là file ô vừa code toàn bộ Todo List)

import './index.css'                   // Import file CSS chung (chứa style cơ bản và tailwind)

ReactDOM.createRoot(document.getElementById('root')).render(  // Tạo "gốc" React gắn vào thẻ <div id="root"> trong index.html
  <React.StrictMode> <App/> </React.StrictMode>, 
  // Gọi component App → hiển thị toàn bộ giao diện TodoList                                       
  // StrictMode giúp phát hiện lỗi, cảnh báo (chỉ chạy ở môi trường dev)
  // Đóng StrictMode
)
