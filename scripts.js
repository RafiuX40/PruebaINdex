$(document).ready(function () {
    $('button').click(function () {
        var task = $('input').val();
        var item = $('<li>');
        item.html('<input type="checkbox"> -' + task);
        $('#todo-list').append(item);
        $('input').val('');
    });
});