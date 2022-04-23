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

## **Function**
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

