/* Bước 2: Chọn textarea theo id và gán giá trị */
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

/* Bước 3 & 4: Đổi nội dung tiêu đề */
var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

/* Bước 5 & 6: Phân biệt innerHTML và innerText */
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

/* Bước 7: Lấy giá trị thuộc tính class */
msg.value = "My class is " + msg.getAttribute("class");

/* Bước 8: Chọn theo tên thẻ (tag name) */
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

/* Bước 9: Chọn tất cả thẻ <span> và nối text vào textarea */
elem = document.getElementsByTagName("span");
for (var i = 0; i < elem.length; i++) 
    {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
    }

/* Bước 10: Xóa textarea, chọn theo tên class và nối text */
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (var i = 0; i < counts.length; i++) 
    {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
    }

/* Bước 11: Chọn phần tử đầu tiên khớp CSS selector */
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

/* Bước 12: Chọn tất cả phần tử khớp CSS selector */
ps = document.querySelectorAll("#first p");
for (var i = 0; i < ps.length; i++) 
    {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
    }

/* Bước 13: Ẩn textarea bằng cách gán class "hidden" */
document.getElementById("msgArea").setAttribute("class", "hidden");

/* Bước 14: Đổi màu nền trực tiếp qua thuộc tính style */
document.getElementById("features").style.backgroundColor = "green";