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
### **JS Number**
* `0.1+0.2==0.3` will return `false`, we can use `Math.abs(0.1+0.2-0.3)<0.00001` and it will return `true`
* Operators like `*  /  -` will automatically transfer numeric string and do the calculation but `+` will do as string. EX:
```
var a = "10";
var b = "10";
var c = a * b;
var c1 = a / b;
var c2 = a - b;
var c3 = a + b;
console.log("c:" + c + " c1: " + c1 + " c2: " + c2 + " c3: " + c3);
```
![JS_Number1](Images/JS_number1.PNG)
* But if we divide a number with a string it will returns NaN(Not a Number). EX:
```
console.log(10 / "Hi");
```
![JS_Number2](Images/JS_Number2.PNG)

* We can convert numeric strings into number by several ways: 
    - Using `Number()` , `parseInt()` , `parseFloat()`
    - `parseInt()` can only return integer, others 2 can return in float number
_**EX:**_
```
console.log(Number('10.5'));
console.log(parseInt('10.5'));
console.log(parseFloat('10.5'));
```
![JS_Number3](Images/JS_Number3.PNG)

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

### **JS Arrays**
* `array.sort()`, number first (from small to big, negative first), follow by string(capital letter > lower case). EX: 
```
var arrsort = ["Banana", "AA", "Apple", "BB", 5, 7, 1, -5, -70];
console.log(arrsort.sort());
```
![JS_Array1](Images/JS_Array1.PNG)
* But the default of sorting in array with `array.sort()` is alphabetically, so if we want to sort number in an array we need to add compare function like this: 
```
array.sort(function(a, b){return a - b})
```
* Compare function
    - `a - b` , if get negative value, meaning that `b` is bigger than `a` so `a` will be sorted infront of `b`
    - if get positive value, meaning that `b` is smaller than `a` so `b` will be sorted infront of `a`
* Compare with and without compare function when sorting an numeric array:
```
var arrsort = [-5, -70, 40, 100, 1, 5, 25, 10];
console.log(arrsort.sort());
console.log(arrsort.sort(function(a, b) { return a - b }));
```
![JS_Array4](Images/JS_Array4.PNG)

* If we add something to a 2 element array at its 6th slot, it will auto fill up with empty elements between the elements. EX:
```
var arr = ["hi", 0];
arr[5] = 'YO';
console.log(arr);
```
![JS_Array2](Images/JS_Array2.PNG)
* JS will automatically convert an array to a comma-separated string in HTML. EX:
```
<p id="arrtest1"></p>
<script>
    var arrtest = ["Wei", "Wi", "Maya", "Chris", "Tina"];
    document.getElementById("arrtest1").innerHTML = arrtest;
</script>
```
![JS_Array3](Images/JS_Array3.PNG)
* There are some array iteration methods that can operate on every single item in an array, like: `forEach()`,`map()`,`filter()`,`reduce()`,`reduceRight()`,`every()`,`some()`,`indexOf()`,`lastIndexOf()`,`find()`,`findIndex()`,`from()`,`keys()`,`entries()`,`includes()`, and more and more. For more details please visit [W3school_JS_Array_Reference](https://www.w3schools.com/jsref/jsref_obj_array.asp)
