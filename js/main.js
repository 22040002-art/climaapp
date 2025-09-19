$(document).ready(function () {

    const API_URL = 'https://api.chucknorris.io/jokes/';

    var categories = ''
    $.ajax({
        url: API_URL + "categories",
        type: "GET",
        success: function (res) {
            $.each(res, function (index, value) {
             
             var category = "<div class='card'>";
                category += "<div class='card-header'>";
                category += value;
                category += "</div>";
                category += "<div class='card-body'>";
                category += "<h5 class='card-title'>" + value + "</h5>";
               
                category += "<a href='#' class='btn btn-primary'>Go </a>";
                category += "</div>";
                category += "</div>";

                categories += category

            })
            $("#categoriesContainer").html(categories)
        }
    });

})