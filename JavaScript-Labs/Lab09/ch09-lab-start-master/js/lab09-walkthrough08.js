/* code goes here */
// Yêu cầu: Ngăn form gửi đi nếu có ô bị bỏ trống và hiển thị thông báo lỗi.

function init() {
    document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
}
window.addEventListener("load", init);

function checkForEmptyFields(e) {
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);
    var fieldList = [];
    for (i = 0; i < fields.length; i++) {
        if (fields[i].value == null || fields[i].value == "") {
            e.preventDefault();          // chặn gửi form
            fieldList.push(fields[i]);   // ghi nhớ ô bị trống
        }
    }
    var msg = "The following fields can't be empty: ";
    if (fieldList.length > 0) {
        for (i = 0; i < fieldList.length; i++) {
            msg += fieldList[i].id + ",";
        }
        alert(msg);
    }
}