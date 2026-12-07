/* code goes here */

function simpleHandler(event) {
// Lấy khối nội dung cần ẩn/hiện (kiểm tra id trong file HTML của bạn, thường là "content")
    var content = document.getElementById("content");

    if (btn.innerHTML == "Hide") {
// Bước 6: Đổi class để chạy hiệu ứng CSS mờ dần trước
        content.className = "makeItDisappear";
        btn.innerHTML = "Show";

// Đợi 1000ms (1 giây) cho mờ hẳn rồi mới ẩn khỏi layout
        setTimeout(function() {
            content.style.display = "none";
        }, 1000);
    } 
    else {
// Bước 6: Cho phần tử chiếm lại vị trí (display = "block") trước
        content.style.display = "block";
        btn.innerHTML = "Hide";

// Đợi 500ms rồi mới đổi class để chạy hiệu ứng hiện rõ dần
        setTimeout(function() {
            content.className = "makeItNormal";
        }, 500);
    }
}

/* Gắn sự kiện click cho nút bấm */
var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

/* Bước 3 & 4: Hiệu ứng đổi màu ảnh khi rê chuột */
var img = document.getElementById("mainImage");

img.addEventListener("mouseover", function(event) {
    img.className = "makeItGray";
});

img.addEventListener("mouseout", function(event) {
    img.className = "makeItNormal";
});