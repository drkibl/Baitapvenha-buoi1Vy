

$(function() {
    $('.animLoading').hide();                 // ẩn biểu tượng loading lúc đầu
    $("#consume").click(function() {
        $('.animLoading').show();             // hiện loading khi bắt đầu gọi
        var url = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";

        $.get(url)
            .done(function(data) {            // chạy khi thành công
                $.each(data, function(index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            })
            .fail(function(xhr, status, error) {   // chạy khi thất bại
                alert("failed loading data - status=" + status +
                      " error=" + error);
            })
            .always(function(data) {          // luôn chạy, đặt cuối cùng
                $('.animLoading').fadeOut("slow");
            });
    });
});

