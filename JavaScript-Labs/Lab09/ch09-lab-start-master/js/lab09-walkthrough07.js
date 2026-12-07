/* code goes here */

// Yêu cầu: Đổi màu nền ô nhập khi được chọn (focus) và khi rời đi (blur) 
// Một hàm setBackground dùng chung cho cả hai sự kiện, phân biệt bằng e.type. 
// Trình duyệt tự truyền đối tượng sự kiện e vào hàm. Test bằng cách nhấn phím Tab để chuyển qua lại giữa các ô.

function setBackground(e) {
    if (e.type == "focus") {
        e.target.style.backgroundColor = "#FFE393";
    } else if (e.type == "blur") {
        e.target.style.backgroundColor = "white";
    }
}

window.addEventListener("load", function() {
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);
    for (i = 0; i < fields.length; i++) {
        fields[i].addEventListener("focus", setBackground);
        fields[i].addEventListener("blur", setBackground);
    }
});
