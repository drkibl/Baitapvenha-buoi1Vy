/* put your animation code here */


$(function() {
    $("#btnFadeIn").click(function() {
        $("figure").fadeIn(1000);        // hiện dần trong 1000ms
    });
    $("#btnFadeOut").click(function() {
        $("figure").fadeOut(1000);       // mờ dần rồi ẩn
    });
    $("#btnFade").click(function() {
        $("figure").fadeToggle(500);     // đảo trạng thái hiện/ẩn bằng fade
    });
    $("#btnSlideDown").click(function() {
        $("figure").slideDown("slow");   // trượt xuống để hiện
    });
    $("#btnSlideUp").click(function() {
        $("figure").slideUp("slow");     // trượt lên để ẩn
    });
    $("#btnSlide").click(function() {
        $("figure").slideToggle(2000);   // đảo trạng thái bằng slide
    });
});