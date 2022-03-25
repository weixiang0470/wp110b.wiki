# HTML Notes

`id="top"` is here~<body id="top">Top example</body>

## **Attributes**
### **Definition**
* To provide additional information about elements.
* Normally come in name/value pairs, like: name="value", example: href="www.exp.com" .

### **Some common attributes**
* **href**- An attribute of `<a>` that specific the URL of a page.
* **src**- An attribute of `<img>` that specific the image's source file.
    - **Absolute URL**- Link to an image that is hosted on another website.
    - **Relative URL**- Link to an image that is hosted within the website.
* **alt**- An attribute of `<img>` that specific an alternative text for an image if the image can't be displayed.
* **style**- An attribute to add style to an element, such as color, font, size, and more.
    - Change font size `style="font-size:50px"`
    - Change background color `style="background-color:blue;"`
    - Change text color `style="color:red;"`
    - Change fonts `style="font-family:calibri;"`
    - Change text alignment `style="text-align:center/left/right;"`
* **lang**- An attribute of <html> that help to declare the language of the web page.
    - exp: `<html lang="en-US">` en specific English as the language and US specific United States as the country.
* **title**- An attribute to define a tooltip, to add extra information about an element.
    - exp: `<p title="Hi">What?</p>` a tooltip "Hi" will be displayed when mouse over the content "What?" .

## **HTML element**
### **Definition:**
* An HTML element contains a start tag, contents, and an end tag.
* An element without content and end tag is called empty element.

### **Some common elements**
* **heading** -- `<h1>Heading 1</h1>`
* **body** -- `<body>body's contents</body>`
* **paragraph** -- `<p>Paragraph</p>`
* **link** -- `<a href="URL">URL's name showed in browser</a>` (link's destination is specified by the href attribute)
* **image** -- `<img src="file's URL" alt="alternative text">` (alternative text will show if the image can't be displayed)
* **line break** -- `<br>`
* **thematic break** -- `<hr>` display a horizontal rule to separate content.
* **preformatted text** -- `<pre>contents</pre>` contents preserved both spaces and line breaks.
* For more can refer to [w3school HTML tag](http://www.w3schools.com/tags/default.asp)

_***Browser will automatically remove any extra spaces and lines when the page is displayed.**_

### **Block and Inline elements**
* A block-level element always start on a new line and takes up the full width available.
* An inline element doesn't start on a new line and only takes up as much as needed.
* An inline element can't contain a block-level element.
* For example please refer to [w3school block and inline elements](https://www.w3schools.com/html/html_blocks.asp)

### **Comment**
* `<!-- comments -->` to add comment, hide inline content, etc.
    - exp: `<body>Hello<!-- world --></body>` will show: <body>Hello<!-- world --></body>

### **Quotation and Citation elements**
* `<q>` use to replace "" in html, for example, `<q>quotation</q>` will show: <q>quotation</q>
* `<abbr>abbreviation</abbr>` marking abbreviation will give useful information to browser, translation system and search-engine.
* `<address>` element define the contact information for the author/owner of a document/article.
    - exp: `<address>Written by Wong</address>` will show: <address>Written by Wong</address>
    - Usually renders in italic, and browser always add a line break before and after the element.
* `<cite>` element use to describe the title of a creative work, like, book, song, movie, painting, etc.(person's name is not)
    - Usually renders in italic, exp: `<cite>給我一首歌的時間<cite>` will show: <cite>給我一首歌的時間<cite>
* `<bdo>` element use to override the text direction, with `dir` attribute.
    - exp: `<bdo dir="rtl">right</bdo>` will show: thgir

_**If the attribute itself contains double quotes, it is necessary to use single quotes.**_

### **Links**
* **target attributes:**
    - **_self** : Go to the link in the same window/tab when clicked.(default)
    - **_blank** : Go to the link in a new window/tab.
* **special links**
    - **Button**: Use with `<button>` element to set button as the link. Exp: `<a href="https://github.com/weixiang0470"><button>Xiang</button></a>` will show <a href="https://github.com/weixiang0470"><button>Xiang</button></a> (in html page will show a button with name=Xiang)
    - **Bookmark** : Use `id` attribute to define bookmark and `href` attribute to link to the bookmark. Exp: `<body><a href="#top">Top</a><body>` will show: <body><a href="#top">Top</a><body> (id="top" was defined at top of the page)
    - **Link to an email address** : `<a href="mailto:exmaple@gmail.com">send email example</a>` will show: <a href="mailto:exmaple@gmail.com">send email example</a>
    - **Image**: Use with `<img>` element to set an image as the link. Exp:`<a href="https://user-images.githubusercontent.com/97534183/158053464-5bb0af59-1925-4dec-8d23-4388eba61ecc.png"><img src="https://user-images.githubusercontent.com/97534183/158053464-5bb0af59-1925-4dec-8d23-4388eba61ecc.png"></a>` 

Try to click : 

<a href="https://user-images.githubusercontent.com/97534183/158053464-5bb0af59-1925-4dec-8d23-4388eba61ecc.png"><img src="https://user-images.githubusercontent.com/97534183/158053464-5bb0af59-1925-4dec-8d23-4388eba61ecc.png"></a>

### **Images**
* **image map** : Use `<img>,<map>` and 1 or more `<area>` to define an image map.
    - Use `usemap` attribute in `<img>` to link to the id of the map, for example, `<img usemap="#id">`
    - Use `name` attribute in `<map>` to define the id's value, for example, `<map name="id">area element</map>`
    - Use `<area>` element as `<map>` element's content, and `shape`,`coords`,`href` attributes in `<area>` tag. `shape` define the shape of the map(circle,rect,poly), `coords` to set the points that use to create the shape, `href` link to a new link. For example, `<area shape="rect" coords="x1,y1,x2,y2" href="URL">`
* **different sizes** : Use `<picture>`,`<source>` element and `media`,`srcset` attributes to display different image/picture for different devices or screen sizes. 
    - `media`,`srcset` attributes used in `<source>` element as `media` determine the screen size of the page and `srcset` define which image will be used.(source can be more than 1) For example:
```
<picture>
  <source media="(min-width:500px)" srcset="img_A.jpg">
  <source media="(min-width:250px)" srcset="img_B.jpg">
  <img src="img_prevent_error.jpg" style="width:auto;">
</picture>
```
Code above mean when **page's width** is greater than 500px then will show **img_A.jpg**, if the **page's width** is between 250px to 500px, beside this 2 condition will show the **img_prevent_error.jpg**.

_**Always use `<img>` element as the last child element of the `<picture>` element to prevent if browser do not support the `<picture>` element or none of the `<source>` tags match.**_
    - Use different picture's format in `srcset` attribute to allow different format to different device. For exmaple:
```
<picture>
  <source srcset="img_A.jpg">
  <source srcset="img_A.png">
  <img src="img_prevent_error.jpg" style="width:auto;">
</picture>
```
_**Browser will use the first `<source>` element with matching attribute value, and ignore any following `<source>` elements.**_

### **Website title and Favicon**
* Use `<title>` element to add a title to the website.
* To add a favicon to website, you can either save your favicon image to the root directory of your webserver, or create a folder in the root directory called images, and save your favicon image in the folder. Next, add a `<link>` element after `<title>` element.
    - Use `rel`,`type`,`href` attributes in `<link>` element, `rel` is the reference for the browser, `type` describe the image's type, and `href` refer the image's link. For example: 
```
<title>Hi_Wei</title>
<link rel="icon" href="file:///C:/Users/Admin/Desktop/wxtest/hiwei.png" type="image/png" >
```
Will show:

![title-favicon_exmaple](https://user-images.githubusercontent.com/97534183/158048895-c8e27adc-5182-4b66-9dd2-950f4533d8a4.png)

_**Thank for reference:**_
[Wimaya(code)](https://github.com/NubletZ/wp108b/blob/master/homework/BookStore%20(Final)/aboutus.html)
[Wimaya(page)](https://nubletz.github.io/wp108b/homework/BookStore%20(Final)/index.html)

### **Table**
* Contain `<tr>`,`<th>`,`<td>` elements in `<table>` element to arrange data into rows and columns, to form a table.
    -`<tr>` tag stand for table row, `<th>` tag stand for table header(bold and centered), `<td>` stand for table data. For example:
```
<table>
 <tr>
  <th></th>
  <th>Person1</th>
  <th>Person2</th>
 </tr>
 <tr>
  <th>Name</th>
  <td>Wimaya</td>
  <td>Wei</td>
 </tr>
 <tr>
  <th>Age</th>
  <td>20</td>
  <td>22</td>
 </tr>
</table>
```
Will show:

![table example](https://user-images.githubusercontent.com/97534183/158011158-4d2665c6-55f4-4036-966e-d5d9792cf1c5.png)
* note that need to use `border` to add property on `table`,`th`,`td`, like: 
```
table, th, td {
border:1px solid black;
border-collapse: collapse;
}
```
(if not will show only in table style and without border)
* _**Table data elements can contain all sorts of HTML elements, such as text, images, lists, other tables, etc.**_

* **multiple rows/columns** : Use `colspan`,`rowspan` attributes to make multiple row/column span. Like:
```
<table>
 <tr>
  <th colspan="2">Name</th>
 </tr>
 <tr>
  <td>Wimaya</td>
  <td>Wei</td>
 </tr>
</table>
```
Will show:

![colspan example](https://user-images.githubusercontent.com/97534183/158020640-deb69c3f-a7fd-49b9-a204-b056a07079e9.png)
```
<table>
 <tr>
  <th rowspan="2">Name</th>
  <td>Wimaya</td>
 </tr>
 <tr>
  <td>Wei</td>
 </tr>
</table>
```
Will show:

![rowspan example](https://user-images.githubusercontent.com/97534183/158020662-c74c6089-03fc-458a-9763-8e80ec0368f2.png)

* Use `<caption>` element to caption to the table, it should be inserted after `<table>` tag.
```
<table>
 <caption>Caption example</caption>
 <tr>
  <th rowspan="2">Name</th>
  <td>Wimaya</td>
 </tr>
 <tr>
  <td>Wei</td>
 </tr>
</table>
```
Will show:

![caption example](https://user-images.githubusercontent.com/97534183/158020908-91ab5e1e-e10b-4623-9388-2c4f2ce14e05.png)

### **Lists**
* Use `<ul>`,`<ol>`,`<li>` elements to create list, `<ul>` stand for unorder list, `<ol>` stand for ordered list, `<li>` is the list's items. For example:
```
<ul>
 <li>unorder 1</li>
 <li>unorder 2</li>
</ul>

<ol>
 <li>unorder 1</li>
 <li>unorder 2</li>
</ol>
```
Will show:

![list example](https://user-images.githubusercontent.com/97534183/158021260-640b44d9-2575-4a3f-8e4e-3f0eae69827e.png)

* Use `<dl>`,`<dt>`,`<dd>` to create description list, `<dl>` define description list, `<dt>` is the description title, `<dd>` is the description data(content/definition). For example:
```
<dl>
 <dt>Wimaya</dt>
  <dd>A smart girl</dd>
 <dt>Wei</dt>
  <dd>-polite</dd>
</dl>
```
Will show:
<dl>
 <dt>Wimaya</dt>
  <dd>-smart girl</dd>
 <dt>Wei</dt>
  <dd>-polite</dd>
</dl>

### **Layout elements**
* We can use `<header>`,`<nav>`,`<section>`,`<article>`,`<aside>`,`<footer>`,`<details>`,`<summary>` elements to define the different parts of a web page, with CSS attributes will create a better layouts of our web page.
    - `<header>` define a header for document/section
    - `<nav>` define a set of navigation links
    - `<section>` define a section in document
    - `<article>` define an independent(self-contained) content
    - `<aside>` define an side content(ex:sidebar)
    - `<footer>` define a footer for document/section
    - `<details>` define additional details(can open and close manually)
    - `<summary>` define a heading for the `<details>` element
For more details please check out: [w3school_html_layout](https://www.w3schools.com/html/html_layout.asp)

### **Charset**
* There are several character set, such as ASCII, ANSI, ISO-8859-1, UTF-8. Nowadays UTF-8 character set is most often to use because it cover almost all the characters and symbols in the world.
* Use `<meta>` element and `charset` attribute to set the character set for the browser, like: `<meta charset="UTF-8">`

### **Entities of Character/Symbol/Emoji**
* We can use Unicode to specify the entity of character/symbol/emoji.
* To show characters/symbols/emoji entity on web page we need to use the entity's name or entity's number, For example: 

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`&sum;`: &sum; `&cent;`: &cent; `&#38;`: &#38; `&#128550;`: &#128550;
* We can also add diacritical mark to a letter with `&#768;`,`&#769;`,`&#770;`,`&#771;` after the letter. For example: 

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`a&#769;` a&#769; `9&#768;` 9&#768; `Z&#770;` Z&#770; `Aa&#769;A` Aa&#769;A

For more details please check out: [w3school_html_entities](https://www.w3schools.com/html/html_entities.asp)

### **URL**
* URL stand for Uniform Resource Locator, it is used to address(link) a document on the web.
* It follow the syntax rules: `scheme://prefix.domain:port/path/filename` : `https://www.github.com:443/weixiang0470/wp110b/wiki`
    - `scheme` Is the type of Internet service(http or https)
    - `prefix` Is a domain prefix(www for http/https)
    - `domain` Is the Internet domain name(github.com)
    - `port` Is the port number at the host(http is 80, https is 443)
    - `path` Is path at the server(weixiang0470/wp110b)
    - `filename` Is the name of the document/resource(wiki)

### **Form**
* We can use form's elements to collect user's input.(most often sent to a server for further procession)
* Use `<form>` element to contain the form's elements(input,label,select,etc..) is better but not necessary. For example:
```
<form>
 <input type="checkbox" id="idname" name="name" value="valuename">
 <label for="idname">Content</label>
</form>
```
Will show:

![checkbox example](https://user-images.githubusercontent.com/97534183/158284437-10fb9613-aafa-4208-9604-db8ff9c337bb.png)

* We can change the `<input>` to others kind of "input", like: `<button>`,`<datalist>`or`<output>`.
* We also can change the type of input by using `type` attribute, like: `type="color"` will let user to input color.
* We also can use some attributes to limit the input, like: `maxlength="6"` mean maximum of input is 6 number.
* The `pattern` attribute, `pattern="[a-z]+@[a-z.]+"` , "+" mean at least 1 digit, if "*" mean any digits.

_**Not 100% original**_

For more details please visit [w3school_html_form](https://www.w3schools.com/html/html_forms.asp)