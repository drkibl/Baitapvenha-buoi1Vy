/* try the different advanced selection calls here */

// Chọn mọi ô mật khẩu, đổi nền vàng.//
$(':password').css('background-color', 'yellow');

// Chọn các phần tử con thứ 4, 8, 12... bên trong form //
$('form :nth-child(4n)').css('background-color', 'yellow');

// Chọn các <label> có chứa chữ "word" và đổi màu chữ thành đen. //
$('label:contains("word")').css("color", "black");