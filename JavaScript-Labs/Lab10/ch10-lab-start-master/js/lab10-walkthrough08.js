/* put your animation code here */

// Yêu cầu: Dùng .animate() để di chuyển/đổi kích thước #box khi bấm nút. Viết trong js/lab10-walkthrough08.js.
// Animate một thuộc tính://

// Animate một thuộc tính
$(function() {
    $("button").click(function(){
        $("#box").animate({left: '495px'});
    });
});

// Animate đồng thời 3 thuộc tính CSS
$("#box").animate({
    left: '495px',
    opacity: '1',
    height: '50px'
});

// Nối nhiều animation (chạy lần lượt)
$(function () {
    $("button").click(function () {
        $("#box")
            .animate({ left: '495px', opacity: '1', height: '50px' })
            .animate({ top: '400px', opacity: '0.2' })
            .animate({ height: '200px' }, 2000);
    });
});