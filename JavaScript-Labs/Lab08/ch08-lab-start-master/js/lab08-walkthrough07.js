var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
// document.write(daysOfWeek + "<br>");

daysOfWeek.push("Sat");
// document.write(daysOfWeek + "<br/>");

daysOfWeek.unshift("Sun");
// document.write(daysOfWeek + "<br/>");

document.write("<table border=1>");
document.write("<tr>");

/* Phần này thêm hàng tên Mon -> Sun, tạo màu đỏ và in nghiêng cho Tues + Thur */
for (i = 0; i < daysOfWeek.length; i++) {
if (daysOfWeek[i].length < 4)
day = daysOfWeek[i];
else
day = "<em>" + daysOfWeek[i] + "</em>";
document.write("<th>" + day + "</th>");
}
document.write("</tr>");
document.write("</table>");


// Phần in các ngày từ 1 đến 30 (mỗi hàng 7 ngày, bắt đầu từ Sun)
var dayOfMonth = 1;
for (var row = 0; row < 5; row++) {
  document.write("<tr>");

  document.write("<table border=1>"); /* thêm dòng này để tạo bảng */
 
  for (var col = 0; col < 7; col++) {
    if (dayOfMonth <= 30) {
      document.write("<td>" + dayOfMonth + "</td>");
      dayOfMonth++;
    }
  }
  document.write("</tr>");
}
document.write("</table>");