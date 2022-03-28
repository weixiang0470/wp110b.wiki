## **Linking External CSS**
To link an external CSS, we can use the code below,
```
<link rel="stylesheet" type=text/css href="URLfile.css">
```
put the URL link/path in the `href` attribute to link the external css file with the web page.

## **External CSS**
* The code of CSS file just like the code in the element `style` in html. It looks like:
```
.toplink {
    width: 100%;
    height: 25px;
    top: 0;
    position: fixed;
    font-family: Georgia, 'Times New Roman', Times, serif;
    font-size: 25px;
    background-color: #111111;
    border-style: hidden;
    border-color: #111111;
    border-width: 5px;
    overflow: auto;
}

.toplink a {
    float: left;
    width: 33.33%;
    text-align: center;
    padding: 5px 0;
    color: white;
    font-size: 15px;
}

.toplink a:hover {
    background-color: rgb(39, 0, 66);
}
```
* `.toplink` is the class's name, can let the element use the style in this class by using `class="toplink"` attribute.
* `.toplink a` will automatically apply to the `a` element inside the element of it.For example:
```
 <div class="toplink">
        <a href="#skill">Skills</a>
        <a href="#experience">Experiences</a>
        <a href="#autobiography">Autobiography</a>
</div>
```
In this case, `toplink a` will apply to all the `a` element.
* `.toplink a:hover` will apply the to the element `a` when the mouse move over of it.

### **Position**
* Use for spcifying an element's positioning style, include `static`,`relative`,`fixed`,`absolute`,`sticky`. 
    - `static` is the default style
    - `relative` use to set the position relative to its normal(default) position. We can add `left: 50px;` to make the element move 50px from left.
    - `fixed` use to make the element always stay in the same place no matter what. We need to use `top,bottom,left,right` to set its position. For example,
```
{
    position: fixed;
    top: 0px;
    right: 0px;
}
```
* *the element will stay at the top-right corner even user scroll the page.*

    - `absolute` is use in the element of other position style element. For exmaple,
```
p{
    position: fixed;
    top: 0px;
    right: 0px;
}
h3{
    position: absolute;
    bottom: 0px;
    left: 0px;
}

In HTML

<p>
<h3></h3>
</p>
```
* *this will make the `h3` element place at the bottom-left corner inside the `p` element.*
    - `sticky` is like adding sticky function to the element. We also need to add `top,bottom,left,right` for it.For exmaple,
    ```
    position: sticky;
    top: 0px;
    ```
* *this element will stay at top when user scroll down and the element touched the top*