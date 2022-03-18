# **CSS**
## **Definition**
* Is the language that use to style HTML document, it describe how HTML elements should be displayed.
* Can be categorized into internal CSS and external CSS, which _**internal CSS**_ is applying to single HTML page and can be defined in `<head>` section, _**external CSS**_ mean use external style sheet to define the style and can be use for many HTML pages by adding the link to it.

## **id and class**
### **id**
* Use to specify a unique id's value, only for one element, use in `<style>` element.
* Set syntax is start with "#" then follow by its id's name, then link with `id="id's name"`, like:
```
<style>
#idname{
  Some style;
}</style>
<h1 id="idname">Heading 1</h1>
```
### **class**
* Use to specify a _**class**_ for elements, can be use by multiple elements, use in `<style>` element.
* Its syntax is start with "." then follow by its class's name, then link with `class="class's name"`, like:
```
.classname{
  some style;
}</style>
<h1 class="classname">Heading 1</h1>
<p class="classname">paragraph 1</p>
<p class="classname">paragraph 2</p>
```
## **Common CSS attributes**
### **style**
* Use to add styles, like color, font, size, alignment, etc...For exmaple:
```
<body>
 <p style="color:purple;">Purple</p>
 <p style="font-family:calibri;">calibri</p>
 <p style="font-size:30px;;">30px</p>
 <p style="text-align:right;">left side</p>
</body>
```
Will show:

![csstest1](https://user-images.githubusercontent.com/97534183/158395305-e1b8c5a9-a95a-4abb-8e80-5f044a3f0341.png)
* We can specifies color using color values, like RGB, HEX, HSL, RGBA, and HSLA.
    - RGB define the color by `(RED,GREEN,BLUE)` , each number is between 0-255, `(255,0,0)` is red, `(0,0,0)` is black, `(255,255,255)` is white.
    - RGBA define color by `(RED,GREEN,BLUE,ALPHA)`, alpha is number between 0.0-1.0, 0.0 is fully transparent(no color), 1.0 is not transparent at all(will be just like RGB).
    - HEX define color by `#rrggbb`(rr is red, gg is green, bb is blue), using hexadecimal to represent rr/gg/bb, from 00-ff, `#00ff00` is green.
    - HSL define color by `(hue,saturation,lightness)`, hue is like color wheel: from 0-360(0/360=red,120=green,240=blue), saturation use percentage value:(0% is shade of gray, 100% is full color), lightness also use percentage value.(0% is black, 100% is white, 50% show normal)Ex: `(240,100%,50%)` is blue.
    - HSLA define color by `(hue,saturation,lightness,alpha)`, alpha is number between 0.0-1.0, 0.0 is fully transparent(no color), 1.0 is not transparent at all(will be just like HSL).

#### **Background**
* We can change the background to the image we want just simply use 
```
<style>
body{
background-image:url('https://user-images.githubusercontent.com/97534183/158053464-5bb0af59-1925-4dec-8d23-4388eba61ecc.png');
}
</style>
```
Will show:

![backgroundimgex](https://user-images.githubusercontent.com/97534183/158579554-9c31057b-2a83-4f3d-8a1f-20ccf11f92a5.png)

If the image couldn't fit the background it will repeat itself, but we can add `background-repeat:no-repeat;` to avoid this situation. Like:

![norepeatimgex](https://user-images.githubusercontent.com/97534183/158581476-1f852c46-e43a-40bc-9fd2-0141e4540607.png)

### **borders**
* Border is like the side of the box of the text, we can change the style, width, color and more of the border properties by using `border-` attribute, if we set the below id to a paragraph contain "Hi Border",
```
border-style:inset;
border-width:10px;
border-color:yellow;
```
Will show:

![hiborderex](https://user-images.githubusercontent.com/97534183/158625516-aa1355e7-6a17-4d82-9881-de427c1c3427.png)

* We can also using the shorthand for setting the border properties, the below command will show the same thing as the picture above.
```
border:inset 10px yellow;
```

### **Margin**
* Margin is like the space around the element, we can also change the individual sides by using `margin-top`,`margin-left`,`margin-right`,`margin-bottom`. To show more clearly in the example I will using border and background color together, like:
```
border:inset 10px yellow;
background-color:lightyellow;
margin-top:10px;
margin-bottom:100px;
margin-left:20px;
margin-right:400px;
```
Will show:

![marginex](https://user-images.githubusercontent.com/97534183/158633464-7cd9119d-5ccc-4792-99cf-7e95e071d202.png)

### **Padding**
* Padding is like the opposite of margin, it used to define the space around the text inside of the defined border, it also can change by individual sides by using `padding-top`,`padding-bottom`,`padding-left`,`padding-right`. For exmaple:
```
border:inset 10px yellow;
background-color:lightyellow;
padding-top:100px;
padding-bottom:25px;
padding-left:20px;
padding-right:200px;
```
Will show:

![paddingex](https://user-images.githubusercontent.com/97534183/158633079-ed16ef85-f78a-45ab-a28c-071592dca343.png)

### **Responsive**

* To make the page still remain in good view/layout at different kind of devices/computers and when the webpage-size changed, we can use the command `<meta name="viewport" content="width=device-width,initial-scale=1.0>`

_**Not 100% original**_

For more information and details please visit [w3school_css](https://www.w3schools.com/css/default.asp)