import { useState } from "react"                         // import hook useState từ React → giúp tạo và quản lý biến state (biến động)

export default function App() {                          // Tạo component chính tên App, export default để chỗ khác có thể import
  const [tasks, setTasks] = useState([])                 // Khai báo state 'tasks' là mảng (chứa danh sách việc)
                                                         // setTasks là hàm dùng để thay đổi giá trị của tasks
  const [newTaskText, setNewTaskText] = useState("")     // Khai báo state 'newTaskText' là chuỗi rỗng (chứa nội dung ô input)

  // 🟩 Hàm thêm việc mới
  function handleAddTask() {                             // Tạo hàm xử lý khi nhấn nút Add
    const text = newTaskText.trim()                      // Lấy nội dung ô input và loại bỏ khoảng trắng đầu/cuối
    if (text === "") return                              // Nếu nội dung rỗng → không làm gì cả

    const newTask = {                                    // Tạo 1 object task mới
      id: Date.now(),                                    // id = thời gian hiện tại (đảm bảo duy nhất)
      text: text,                                        // Lưu nội dung việc vào thuộc tính text
      isEditing: false,                                  // Cờ để biết task đang có ở chế độ sửa hay không
      draftText: text,                                   // Text tạm thời (sẽ dùng khi chỉnh sửa)
    }

    setTasks([...tasks, newTask])                        // Thêm task mới vào mảng cũ bằng cách tạo mảng mới (spread operator)
    setNewTaskText("")                                   // Reset lại ô input rỗng sau khi thêm xong
  }

  // 🟥 Hàm xóa việc
  function handleDeleteTask(id) {                        // Nhận id của task cần xóa
    setTasks(tasks.filter(task => task.id !== id))       // Giữ lại những task có id khác → tức là xóa task có id trùng
  }

  // ✏️ Hàm bật chế độ sửa
  function handleStartEdit(id) {                         
    setTasks(tasks.map(task => {                         // Duyệt qua toàn bộ mảng tasks
      if (task.id === id) {                              // Nếu là task được chọn
        return { ...task, isEditing: true, draftText: task.text } // Sao chép task, bật cờ edit, lưu text gốc vào draft
      }
      return task                                        // Task khác giữ nguyên
    }))
  }

  // ⌨️ Hàm cập nhật text khi đang sửa
  function handleEditChange(id, value) {                 // id = task đang sửa, value = text người dùng đang gõ
    setTasks(tasks.map(task => {                         // Duyệt qua toàn bộ tasks
      if (task.id === id) {                              // Nếu đúng task đó
        return { ...task, draftText: value }             // Cập nhật draftText bằng giá trị mới
      }
      return task
    }))
  }

  // 💾 Hàm lưu nội dung sau khi sửa
  function handleSaveEdit(id) {                          
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, text: task.draftText, isEditing: false } // Lưu text mới, tắt chế độ edit
      }
      return task
    }))
  }

  // ❌ Hàm hủy sửa
  function handleCancelEdit(id) {                        
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, isEditing: false, draftText: task.text } // Tắt edit, khôi phục lại text gốc
      }
      return task
    }))
  }

  // 🎨 Giao diện (JSX)
  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center p-6">
      {/* Thẻ div bao ngoài toàn bộ ứng dụng
          - min-h-screen: cao tối thiểu = chiều cao màn hình
          - bg-slate-900: nền xám đen
          - text-white: chữ trắng
          - flex justify-center p-6: canh giữa và thêm khoảng cách 24px */}
      
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-5 flex flex-col gap-6">
        {/* Khung chứa todo list
            - max-w-md: chiều rộng tối đa ~ 28rem
            - bg-slate-800: nền xám đậm hơn
            - rounded-2xl: bo góc
            - shadow-xl: đổ bóng
            - p-5: padding
            - flex flex-col gap-6: xếp dọc và cách nhau 1.5rem */}

        {/* 🔹 Phần tiêu đề */}
        <header className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Todo List</h1>       {/* Tiêu đề chính */}
          <span className="text-sm text-slate-400">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""}       {/* Hiện tổng số task (thêm “s” nếu >1) */}
          </span>
        </header>

        {/* 🔹 Form thêm việc */}
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-lg bg-slate-700 text-white px-3 py-2 text-sm outline-none border border-slate-600 focus:border-blue-400"
            placeholder="Nhập việc cần làm..."                       // Gợi ý hiển thị trong ô input
            value={newTaskText}                                      // Giá trị ô input gắn với state newTaskText
            onChange={e => setNewTaskText(e.target.value)}           // Khi người dùng gõ → cập nhật state
            onKeyDown={e => { if (e.key === "Enter") handleAddTask() }} // Nhấn Enter → gọi hàm thêm task
          />

          <button
            className="rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 active:scale-[0.98] transition"
            onClick={handleAddTask}                                  // Khi click → gọi hàm thêm task
          >
            Add
          </button>
        </div>

        {/* 🔹 Danh sách việc */}
        <ul className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
          {/* flex flex-col: xếp dọc
              gap-3: cách 12px
              max-h-80: cao tối đa ~20rem
              overflow-y-auto: nếu dài quá → scroll
              pr-1: chừa khoảng cho thanh cuộn */}

          {tasks.length === 0 && (                                   // Nếu chưa có việc nào
            <li className="text-center text-slate-500 text-sm select-none">
              Chưa có việc nào. Hãy thêm việc vào nhé!
            </li>
          )}

          {tasks.map(task => (                                       // Lặp qua từng phần tử trong mảng tasks
            <li
              key={task.id}                                          // React dùng key để tối ưu render
              className="bg-slate-700 rounded-xl px-3 py-3 flex flex-col gap-2 border border-slate-600"
            >
              {/* 🟠 Nếu không ở chế độ edit → hiển thị text */}
              {!task.isEditing ? (
                <div className="text-sm text-white break-words">{task.text}</div>
              ) : (                                                  // Nếu đang ở chế độ edit → hiển thị ô input để sửa
                <input
                  className="w-full rounded-lg bg-slate-600 text-white px-3 py-2 text-sm outline-none border border-slate-500 focus:border-yellow-400"
                  value={task.draftText}                             // Nội dung đang sửa
                  onChange={e => handleEditChange(task.id, e.target.value)} // Gõ chữ → cập nhật draftText
                  onKeyDown={e => {                                  // Bấm phím tắt
                    if (e.key === "Enter") handleSaveEdit(task.id)   // Enter = lưu
                    if (e.key === "Escape") handleCancelEdit(task.id)// Escape = hủy
                  }}
                  autoFocus                                           // Tự động focus vào ô khi chuyển sang edit
                />
              )}

              {/* 🔘 Nhóm nút hành động */}
              <div className="flex flex-wrap gap-2 text-xs">
                {!task.isEditing ? (                                 // Nếu không edit → hiện Edit + Delete
                  <>
                    <button
                      className="px-3 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-black font-medium active:scale-[0.98] transition"
                      onClick={() => handleStartEdit(task.id)}       // Click → bật edit
                    >
                      Edit
                    </button>

                    <button
                      className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium active:scale-[0.98] transition"
                      onClick={() => handleDeleteTask(task.id)}      // Click → xóa task
                    >
                      Delete
                    </button>
                  </>
                ) : (                                                 // Nếu đang edit → hiện Save + Cancel
                  <>
                    <button
                      className="px-3 py-1 rounded-lg bg-green-500 hover:bg-green-600 text-black font-medium active:scale-[0.98] transition"
                      onClick={() => handleSaveEdit(task.id)}        // Click → lưu task sau khi sửa
                    >
                      Save
                    </button>

                    <button
                      className="px-3 py-1 rounded-lg bg-slate-500 hover:bg-slate-600 text-white font-medium active:scale-[0.98] transition"
                      onClick={() => handleCancelEdit(task.id)}      // Click → hủy edit
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
