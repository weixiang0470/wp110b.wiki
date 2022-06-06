### **Display**
* We can use `display="none"` and `display="block"` to show some content when we want
* Use with JS can make something like press login/signup button then show up a  panel to let you login/signup like my [Mid-term_Project](https://weixiang0470.github.io/wp110b/Mid-term/Homepage/Homepage.html)
### **getElementById**
* `document.getElementById("Id's_Name")` can get a "element" by it's id, for example:
```
<p id="test_change"> test</p>
<script>
function Test_Change(){
    var x=document.getElementById("test_change");
    x.innerHTML = "Changed";
}
</script>
```
* When the above function run will change the content(test) in `<p>` element to "Changed"
### **localStorage**
* `localStorage` is like the browser storage, so we can build a fake database by using it.
* `localStorage.setItem("Test_Items", "Thing_you_want_to_put");`
* `localStorage.getItem("Test_Items")`
* For example, we can set a Item called "User" by the "user_variable" `localStorage.setItem("User", user_variable);`(If the user_variable content name "Xiang"), after that we can get the "User" in localStorage by `var x = localStorage.getItem("User");`, and now x will be "Xiang"