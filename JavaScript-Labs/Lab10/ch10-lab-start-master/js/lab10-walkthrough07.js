/* put your animation code here */
// Yêu cầu: Khi rê chuột lên ảnh nhỏ, hiện ảnh lớn kèm chú thích đi theo con trỏ chuột

$(function () {
    $('figure img').on('mouseover', function (e) {
        var alt = $(this).attr('alt');
        var src = $(this).attr('src');
        var newsrc = src.replace("small", "medium");  // đổi tên file sang ảnh cỡ lớn hơn

        var preview = $('<div id="preview"></div>');
        var image = $('<img src="' + newsrc + '">');
        var caption = $('<p>' + alt + '</p>');
        preview.append(image);
        preview.append(caption);
        $('body').append(preview);

        $(this).addClass("gray");        // làm ảnh nhỏ chuyển xám
        $("#preview").fadeIn(1000);      // preview hiện dần
    });
});

function removePreview() {
    $(this).removeClass("gray");
    $("#preview").remove();
}
function movePreview(e) {
    $("#preview")
        .css("top", (e.pageY - 10) + "px")
        .css("left", (e.pageX + 30) + "px");
}

$("figure img").on("mouseleave", removePreview);
$("figure img").on("mousemove", movePreview);