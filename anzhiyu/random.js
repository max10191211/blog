var posts=["2026/01/24/hello-world/","2026/01/23/PasteMD/","2026/01/21/音乐影视/","2026/01/21/office365/","2026/01/20/影视源/","2026/01/20/利用Cloudflare免费搭建个人图床/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };