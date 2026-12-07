# Fundamentals of Web Development, 2nd Edition
### Chapter 10 [JavaScript 3: jQuery], Lab

What You Will Learn
* Extending JavaScript using jQuery
* Manipulating the DOM and handling events using jQuery
* Making asynchronous requests in JavaScript using jQuery

# JavaScript-Labs

Repository nộp bài thực hành môn **Phát triển Web** (JavaScript), gồm 3 bài Lab dựa trên giáo trình *Fundamentals of Web Development, 2nd Ed* (Randy Connolly & Ricardo Hoar).

---

## 1. Thông tin sinh viên

| Mục | Nội dung |
|---|---|
| Họ và tên | `<Họ và tên của bạn>` |
| Mã số sinh viên | `<MSSV>` |
| Lớp | `<Tên lớp>` |
| Môn học | `<Tên môn học>` |
| Giảng viên | `<Tên giảng viên>` |
| Email | `<Email sinh viên>` |
| GitHub | `https://github.com/<username>` |

---

## 2. Mục tiêu thực hiện 03 bài Lab

- **Lab 8 – JavaScript 1: Language Foundations:** Nắm vững cú pháp cơ bản của JavaScript, cách nhúng JavaScript vào HTML (embedded và external), làm việc với biến, mảng, hàm, đối tượng và sử dụng Console để gỡ lỗi.
- **Lab 9 – JavaScript 2: DOM and Events:** Truy cập và thay đổi các phần tử HTML thông qua DOM, tạo và xóa phần tử bằng code, xử lý sự kiện bằng `addEventListener`, kiểm tra dữ liệu form và dùng debugger của trình duyệt.
- **Lab 10 – JavaScript 3: jQuery:** Sử dụng jQuery để chọn phần tử, xử lý sự kiện, chèn phần tử DOM, tạo hiệu ứng (animation) và gửi yêu cầu bất đồng bộ (AJAX) đến web service.

---

## 3. Cấu trúc thư mục

```
JavaScript-Labs/
├── README.md
├── index.html                  # Trang chủ liên kết đến các bài Lab (nếu có)
│
├── lab08/                      # Lab 8: JavaScript Language Foundations
│   ├── css/
│   ├── images/
│   ├── js/
│   │   ├── hello.js
│   │   ├── lab08-walkthrough06.js
│   │   ├── lab08-walkthrough07.js
│   │   ├── lab08-exercise08.js
│   │   ├── lab08-exercise09.js
│   │   ├── lab08-exercise10.js
│   │   └── lab08-exercise11.js
│   ├── lab08-walkthrough02.html    # Bài 8.2 – 8.5
│   ├── lab08-walkthrough06.html    # Bài 8.6
│   ├── lab08-walkthrough07.html    # Bài 8.7
│   ├── lab08-exercise08.html       # Bài 8.8
│   ├── lab08-exercise09.html       # Bài 8.9
│   ├── lab08-exercise10.html       # Bài 8.10
│   └── lab08-exercise11.html       # Bài 8.11
│
├── lab09/                      # Lab 9: DOM and Events
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── lab09-walkthrough01.html    # Bài 9.1
│   ├── lab09-walkthrough02.html    # Bài 9.2
│   ├── lab09-walkthrough03.html    # Bài 9.3
│   ├── lab09-walkthrough04.html    # Bài 9.4
│   ├── lab09-walkthrough05.html    # Bài 9.5 – 9.6
│   ├── lab09-walkthrough07.html    # Bài 9.7
│   └── lab09-walkthrough08.html    # Bài 9.8
│
└── lab10/                      # Lab 10: jQuery
    ├── css/
    ├── images/
    ├── js/
    │   └── jquery-3.1.1.min.js     # Bản jQuery dự phòng (local)
    ├── lab10-walkthrough01.html    # Bài 10.1 – 10.2
    ├── lab10-walkthrough03.html    # Bài 10.3
    ├── lab10-walkthrough04.html    # Bài 10.4
    ├── lab10-walkthrough05.html    # Bài 10.5
    ├── lab10-walkthrough06.html    # Bài 10.6
    ├── lab10-walkthrough07.html    # Bài 10.7
    ├── lab10-walkthrough08.html    # Bài 10.8
    ├── lab10-walkthrough09.html    # Bài 10.9
    └── lab10-walkthrough10.html    # Bài 10.10
```

> **Ghi chú:** Cấu trúc trên là mẫu theo đề bài. Hãy chỉnh lại cho khớp với tên file/thư mục thực tế trong repository của bạn.

---

## 4. Mô tả ngắn gọn nội dung từng Lab

### Lab 8 – JavaScript 1: Language Foundations

| Bài | Nội dung |
|---|---|
| 8.1 | Bật/tắt JavaScript trong trình duyệt |
| 8.2 | JavaScript nhúng trong HTML (`alert`) |
| 8.3 | JavaScript ngoài (file `.js`, `document.write`) |
| 8.4 | Thẻ `<noscript>` cho trường hợp tắt JavaScript |
| 8.5 | Sử dụng Console: `console.log/warn/error`, tìm và sửa lỗi |
| 8.6 | Đối tượng có sẵn: `String`, `Date`, `Math`; so sánh `==` và `===` |
| 8.7 | Mảng (`push`, `unshift`), vòng lặp, điều kiện; vẽ bảng lịch tháng |
| 8.8 | Hàm, tham số, giá trị trả về, phạm vi biến (global/local) |
| 8.9 | Hàm là đối tượng: hàm lồng nhau, hàm ẩn danh, truyền hàm làm tham số |
| 8.10 | Tạo đối tượng: `new Object()`, `{}`, object literal, constructor function |
| 8.11 | Mảng các đối tượng, vòng lặp `for...in`, ký hiệu ngoặc vuông |

### Lab 9 – JavaScript 2: DOM and Events

| Bài | Nội dung |
|---|---|
| 9.1 | Chọn phần tử DOM: `getElementById`, `getElementsByTagName`, `getElementsByClassName`, `querySelector(All)` |
| 9.2 | Duyệt cây DOM: `firstChild`, `nextSibling`, `parentNode`, `childNodes` |
| 9.3 | Sửa DOM: `createElement`, `createTextNode`, `appendChild`, `removeChild` |
| 9.4 | Xử lý sự kiện: `click`, `mouseover`, `mouseout`, `setTimeout`, CSS transition |
| 9.5 | Sự kiện `load` và vấn đề DOM chưa tải xong |
| 9.6 | Gỡ lỗi bằng debugger (breakpoint), đối tượng sự kiện `e`, `e.target` |
| 9.7 | Làm việc với form: sự kiện `focus` và `blur` |
| 9.8 | Kiểm tra dữ liệu form (validation) với `submit` và `preventDefault()` |

### Lab 10 – JavaScript 3: jQuery

| Bài | Nội dung |
|---|---|
| 10.1 | Cài đặt jQuery từ CDN kèm phương án dự phòng local |
| 10.2 | Selector cơ bản: `.val()`, `.html()`, `.attr()`, `.css()`, `.addClass()` |
| 10.3 | Selector nâng cao: `:password`, `:nth-child()`, `:contains()` |
| 10.4 | Xử lý sự kiện: `.click()`, `.on()`, `.off()`, document ready, chaining |
| 10.5 | Chèn phần tử DOM: `before`, `after`, `append`, `prepend`, `appendTo`, `prependTo`, `insertBefore` |
| 10.6 | Hiệu ứng đơn giản: `fadeIn/Out/Toggle`, `slideDown/Up/Toggle` |
| 10.7 | Xem trước ảnh (image preview) theo vị trí chuột |
| 10.8 | Animation phức tạp với `.animate()` |
| 10.9 | AJAX GET: `$.get()`, `$.each()` |
| 10.10 | Xử lý lỗi với jqXHR: `.done()`, `.fail()`, `.always()` |

---

## 5. Đường dẫn GitHub Pages

| Nội dung | Đường dẫn |
|---|---|
| Repository | `https://github.com/<username>/JavaScript-Labs` |
| Trang chủ GitHub Pages | `https://<username>.github.io/JavaScript-Labs/` |
| Lab 8 | `https://<username>.github.io/JavaScript-Labs/lab08/` |
| Lab 9 | `https://<username>.github.io/JavaScript-Labs/lab09/` |
| Lab 10 | `https://<username>.github.io/JavaScript-Labs/lab10/` |

> Thay `<username>` bằng tên tài khoản GitHub của bạn.

---

## 6. Hướng dẫn truy cập các bài thực hành

### Cách 1: Xem trực tiếp trên GitHub Pages (khuyên dùng)

1. Mở đường dẫn trang chủ: `https://<username>.github.io/JavaScript-Labs/`.
2. Chọn Lab cần xem (Lab 8, Lab 9 hoặc Lab 10).
3. Mở từng file HTML tương ứng với bài thực hành. Ví dụ:
   - Bài 9.4: `https://<username>.github.io/JavaScript-Labs/lab09/lab09-walkthrough04.html`
   - Bài 10.7: `https://<username>.github.io/JavaScript-Labs/lab10/lab10-walkthrough07.html`
4. Nhấn **F12** để mở Developer Tools, chọn tab **Console** để xem kết quả `console.log`, cảnh báo và lỗi (đặc biệt ở Lab 8 bài 8.5).

### Cách 2: Chạy trên máy cục bộ

1. Clone repository:
   ```bash
   git clone https://github.com/<username>/JavaScript-Labs.git
   ```
2. Mở thư mục `JavaScript-Labs`, vào Lab cần xem.
3. Nhấp đúp file HTML để mở bằng trình duyệt (hoặc dùng extension *Live Server* của VS Code).

### Lưu ý khi kiểm tra

- Lab 8, 9: không cần kết nối mạng (ngoại trừ bài 8.1 truy cập trang kiểm tra JavaScript).
- Lab 10: cần kết nối Internet để tải jQuery từ CDN (nếu không có mạng sẽ dùng bản dự phòng trong `js/`) và để gọi web service ở bài 10.9, 10.10.
- Một số bài (ví dụ 8.2 có `alert`, 9.5) sẽ hiện hộp thoại khi mở trang, hãy bấm **OK** để tiếp tục.
- Nếu trang `https://` không tải được dữ liệu từ web service `http://` (bài 10.9, 10.10), trình duyệt có thể chặn vì lý do bảo mật. Khi đó hãy mở bài bằng cách chạy cục bộ.

---

*README được tạo cho mục đích nộp bài và kiểm tra của giảng viên.*