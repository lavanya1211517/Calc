# Ex.06 Design of a Standard Calculator
## Date:08-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
calci.html
```
<html>
    <head>
        <title>
            CALCULATOR 
        </title>
        <link href="calci.css" rel="stylesheet">
        <script src="calci.js"></script>
    </head>
    <body class="body">
            <h2>
                CALCULATOR
            </h2>
            <h2>
                Lavanya V (26009527)
            </h2>
        <div class="cont">
            <input type="text" disabled id="tbox"><br><br>
            <div class="calci">
                <div class="calc">
                    <button onclick="append('9')">9</button>
                    <button onclick="append('8')">8</button>
                    <button onclick="append('7')">7</button>
                    <button onclick="AC()">AC</button><br><br>
                </div>
                <div class="calc">
                    <button onclick="append('6')">6</button>
                    <button onclick="append('5')">5</button>
                    <button onclick="append('4')">4</button>
                    <button onclick="appendop('+')">+</button><br><br>
                </div>
                <div class="calc">
                    <button onclick="append('3')">3</button>
                    <button onclick="append('2')">2</button>
                    <button onclick="append('1')">1</button>
                    <button onclick="appendop('*')">*</button><br><br>
                </div>
                <div class="calc">
                    <button onclick="append('.')">.</button>
                    <button onclick="append('0')">0</button>
                    <button onclick="appendop('/')">/</button>
                    <button onclick="res()">=</button><br><br>
                </div>
            </div>
        </div>
    </body>
</html>
```
calci.css
```
body {
    font-family: Arial, sans-serif;
    background-color: white;
    margin: 0;
    padding: 20px;
}
h2 {
    text-align: center;
    font-size: 30px;
}
.cont {
    border: 2px solid black;
    width: 300px;
    padding: 20px;
    margin: 30px auto;
    background: linear-gradient(45deg, grey, lightgrey);
    border-radius: 40px;
    box-sizing: border-box;
}
#tbox {
    width: 100%;
    height: 55px;
    box-sizing: border-box;
    margin-bottom: 20px;
    padding: 10px;
    font-size: 22px;
    text-align: right;
    background-color: white;
    border: 2px solid grey;
    border-radius: 12px;
}
.calci {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    width: 100%;
}
button {
    background-color: aquamarine;
    width: 100%;
    height: 48px;
    border: 2px solid grey;
    border-radius: 25px;
    font-size: 18px;
    cursor: pointer;
}
button:hover {
    background-color: turquoise;
}
.equal {
    grid-column: span 2;
}
```
calci.js
```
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
```

## OUTPUT:
![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
