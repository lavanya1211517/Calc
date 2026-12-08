cal.js
function append(a)
{
    document.getElementById('tbox').value += a;
}
function appendop(b)
{
    document.getElementById('tbox').value += b;
}
function res()
{
    var c = document.getElementById('tbox').value;
    document.getElementById('tbox').value = eval(c);
}
function AC()
{
    document.getElementById('tbox').value = "";
}
window.AC = AC;9