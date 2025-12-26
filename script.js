$(document).ready(function()
{
    $('button').click(function()
    {
        $('h1').text('Произошло обновление!');
        $('li:even').css('background-color', 'lightgray');
        $('li:odd').css('background-color','white');
        $('ul').append('<li>Изучить jquery</li>');
    });
});