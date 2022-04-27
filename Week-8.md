# **Javascript with HTML**
## **Changing HTML content**
* Use `document.getElementById("Id_Name")` to get element by its id's name. EX:
```
<!DOCTYPE html>
<html>
<body>
<p id="test1">Test1 Before</p>
<p id="test2">Test2 Before</p>
<p id="test3">Test3 Before</p>
<p id="test4" style="display:none">Test4 Before</p>
<button onclick='document.getElementById("test1").innerHTML="Test1 After"'>Test1</button>
<button onclick='document.getElementById("test2").style.color="red"'>Test2</button>
<button onclick='document.getElementById("test3").style.display="none"'>Test3</button>
<button onclick='document.getElementById("test4").style.display="block"'>Test4</button>
</body>
</html> 
```
_Before Click_
![before_click](Images/getElement_before.png)

_After Click_

![after_click](Images/getElement_after.png)
* Using 'button' element and `document.getElementById("Id_Name")` to change HTML content and style
* we can also use `src` attribute to change the image in HTML. EX:
```
<image id="test5" src="Images/image_before.png" style="width:100px"></image>
<button onclick='document.getElementById("test5").src="Images/image_after.png"'>Test5</button>
```
_Before Click_
![img_before](Images/image_before.png)

_After Click_
![img_after](Images/image_after.png)

* `document.write()` allow you to replace all content with the content inside `()`. EX:
```
<h1>Head 1</h1>
<p>Paragraph 1</p>
<button onclick="document.write(1+1)">Replace by 2</button>
```
![write_test](Images/write1.png)

* `window.alert(content)` allow you to show something in a small window. EX:
```
<button onclick="test()">Alert 2</button>
<script>
function test(){
window.alert(1+1);
}
</script>
```
![alert_test](Images/alert1.png)

* `console.log(content)` allow you to output in console for developer. EX:
```
<button onclick="console_test()">console Hi</button>
<script>
function console_test(){
console.log("Hi");
}
```
![console_test](Images/Console_test.png)

### **Function**
* We also can use function in HTML with JavaScript. EX:
```
<script>
    function function1(){
        document.getElementById("test6").innerText="Function_Tested";
    }
</script>

<p id="test6">Function_Before</p>
<button onclick="function1()">test6</button>
```
_Before_

![function_before](Images/function1_before.png)

_After_

![function_tested](Images/function1_tested.png)
### **External JS**
* We can use external javascript file by using `src`. EX:
```
<!--Code in HTML-->

<script src="JS_For_Note.js"></script>
<p id="external_test">External JS test</p>
<button onclick="exter_function()">External_Test</button>
```
```
//Code in external JavaScript file, Name is "JS_For_Note.js", same folder
function exter_function(){
    document.getElementById("external_test").innerText="External_Function_Tested";
}
```
_Before_

![External_before](Images/External_before.png)

_After_

![External_after](Images/External_after.png)

### **JS Variables and operators**
* In `let` you cannot redeclares the variables, but using `var` you can redeclares the variables.
* `z=x*y` means z equals to x times y, but `z=x**y` means z equals to x power of y. EX: z=10*10, z is 100. But z=10**3, z is 1000
* `==` is testing the value of both sides, but `===` is testing the value and the type of both sides/ EX:
```
var x=10;
var y='10';
if (x==y) console.log('2 Yes');
else console.log('2 No');
if (x===y) console.log('3 Yes');
else console.log('3 No');
```
    - Will print out ` 2 Yes` and `3 No`

* JS have 6 data types, which are object, number, string, bigint, function, boolean

_**`0.1+0.2==0.3` will return `false`, we can use `Math.abs(0.1+0.2-0.3)<0.00001` and it will return `true`**_

### **JS Strings**
* Use blackslash `\` to turns special characters into string characters. EX: `\'` -> `'` , `\"` -> `"` , `\\` -> `\`
* `string.replace("before","after")` will find out "before" and replace by "after" in the string
* `string.split(",")` will split the string by `,` and turns into an array
* We can use JS to write the HTML content like this:
```
<script>
var head1 = "For Header";
var note = ["note 1", "note 2", "note 3"];

var html = `<h1>${head1}</h1><ul>`;

for (var x of note) {
  html += `<li>${x}</li>`;
}
html += `</ul>`;
document.getElementById("demo").innerHTML = html;
</script>
```
![JS_HTML_Content](Images/JS_HTML_Content.png)