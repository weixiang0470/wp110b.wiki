# **Hugo at Windows**
## **Step 1**
* Watch [Hugo-Tutorial](https://gohugo.io/getting-started/installing)
## **Step 2**
```
hugo new site quickstart
cd quickstart/
git init
git submodule add https://github.com/theNewDynamic/gohugo-theme-ananke.git themes/ananke
echo theme = \"ananke\" >> config.toml
hugo new posts/my-first-post.md
```
* And now go to your `my-first-post.md` and edit your posts
## **Step 3**
* Start server with 
```
hugo server -D
```

# **Hugo on Github**
## **Export static website**
```
hugo -D
```
## **Host on Github**
* Check [Host_On_Github](https://gohugo.io/hosting-and-deployment/hosting-on-github/) and [陳鍾誠的《網頁設計》課程 -- 110 下學期](https://gitlab.com/ccc110/wp/-/tree/master/16-hugo)