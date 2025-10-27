import { defineConfig } from 'vite'                // Import hàm defineConfig từ Vite
                                                   // -> dùng để khai báo config 1 cách chuẩn, có gợi ý type/intellisense

import react from '@vitejs/plugin-react'           // Import plugin React cho Vite
                                                   // -> giúp Vite hiểu JSX, Fast Refresh (reload UI rất nhanh khi ô sửa code)

import tailwindcss from '@tailwindcss/vite'        // Import plugin Tailwind dành cho Vite (cách mới)
                                                   // -> giúp Vite tự xử lý class Tailwind ô dùng trong JSX


export default defineConfig({                      // Xuất (export) cấu hình Vite ra ngoài
                                                   // defineConfig({...}) chỉ đơn giản là gói object config cho đẹp + an toàn kiểu dữ liệu
  plugins: [                                       // Khai báo danh sách plugin Vite sẽ dùng
    tailwindcss(),                                 // Gọi plugin Tailwind:
                                                   // - quét class như "bg-slate-900", "rounded-lg", ...
                                                   // - generate CSS tương ứng
                                                   // - tự update khi ô thêm class mới
    react(),                                       // Gọi plugin React:
                                                   // - hiểu cú pháp JSX/TSX
                                                   // - bật Fast Refresh: sửa code App.jsx là web nháy cái cập nhật liền
  ],                                               // Kết thúc mảng plugins
})                                                 // Kết thúc defineConfig + object config
