### How to Start
* Method 1-Using Chrome
    - Open new page and go to "More tools" --> "Developer tools" or use "Ctrl + Shift + i"
* Method 2-Using Visual Studio Code
    - open Integrated terminal and install "deno" by `iwr https://deno.land/x/install/install.ps1 -useb | iex` on Windows
    - Use `curl -fsSL https://deno.land/x/install/install.sh | sh` on Mac
    ![step1](Images/step1.jpg)
    Copy the 2 line of "export", then type the code `vim ~/.zshrc` (endter edit mode of file"/.zshrc"), paste into the file then exit the file. Next, type the code `source ~/.zshrc` and `deno` and you will see ![step2](Images/step2.jpg)
    
### Some basic
* `console.log(data)` to print "data"
* `var x` means x is local variable, without "var" is global variable
* `const y=10` means y is equal to 10 and cannot change it
* In "for" loop, `continue` will skip the current state and continue loop, but `break` will break out of the loop

#### String
* `string.toUpperCase()` set the string to capital character
* `string.toLowerCase()` set the string to lower case character
* `string1.concat(string2)` add the string2 to string1
* `string.charCodeAt(2)` the ASCII code of no.2 element in string
* `string.slice(4)` cut the first 4 elements in the string
* `string.slice(4,7)` take out the string from 4th element to 7th
* `string.substr(2,5)` take out 5 lengths of the string from 2nd element
* `string.charAt(4)` No.4 element in the string

#### Array
* `array.push(9)` put "9" into the array as the last element
* `array.pop()` pop the last element out from array 
* `array.shift()` delete the first element of an array
* `array.join('g')` use "g" character to link the array, ex`[1,2,3] >> 1g2g3`
* `for(i in array)`, "i" will start from "0" until the end of array. `for(o in array)`, o will represent the element of array. EX: 
```
array=["a","b","c"];
var i;
for (i in array)// will print out 0,1,2
for (i of array)// will print out a,b,c
```
#### Function
* When using a function, passing a variable into the function won't change the original value of the variable.
* When passing an array, the original array will be affected if the function changed the value of array.
* This is because variable is passing the value itself to the function but passing an array is passing the location of the array in the storage of computer RAM.
* 3 types of function definition: 
    - ```funtion add(x,y) { return x+y; }```
    - ```var add = function(x,y) {return x+y; }```
    - ``` var add = (x,y) => x+y```

### **Extra**
```
class Ratio{
    constructor(x,y){
        this.x=x;
        this.y=y;
    }
    tostring(){
        return this.x +'/'+ this.y;
    }
    add(r){
        this.x=this.x*r.y+r.x*this.y;
        this.y= this.y*r.y;
        return new Ratio(this.x,this.y);
    }
    sub(r){
        this.x=this.x*r.y - r.x*this.y;
        this.y=this.y*r.y;
        return new Ratio(this.x,this.y);
    }
}
```
* At the `add(r)` the `return new Ratio(this.x,this.y);` will return a new class named `Ratio`, which is the class of the whole thing

```
let variable = 10;
let x = '${variable} Test1';
let y = `${variable} Test2`;
console.log(x);
console.log(y);
```
* `console.log(x);` will print out `${variable} Test1`, but `console.log(y)` will print out `10 Test2`
* Because they are using different symbols, `''` and ``
    - Everything inside the `''` symbol is string, but inside the `` symbol we can use "${}" and put variable  inside "{}" to insert an variable in it.
