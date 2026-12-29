var posts=["2024/10/19/奥运-21世纪以来的奥林匹克运动会/","2025/02/12/源码-基于 Go 语言与 Netlify Functions 的随机图片 API/","2024/10/19/文学-《太原沮咒》：一窥真实的大刘/","2024/10/19/源码-随机图API及其源码分享/","2024/10/19/软件-Microsoft Activation Scripts v2.5 官方版汉化版 多合一 WIN&Office 激活脚本/","2024/10/19/软件-内存优化工具 Mem Reduct/","2024/10/19/软件-网盘资源收集/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };var friend_link_list=[{"name":"孤影墨香","link":"https://www.iloli.xin/","avatar":"https://i1.gymxbl.com/2019/11/logo-scaled-e1574260845661.png","descr":"秋","recommend":true},{"name":"云溪起源Blog","link":"https://yxyos.cn/","avatar":"https://yxyos.cn/upload/user/avatar/76312330-1568-4049-9542-3f77a8b68b2d.png","descr":"云溪起源Blog","recommend":true},{"name":"ArcticFox","link":"https://www.arcticfox.top/","avatar":"https://www.arcticfox.top/image/author.png","descr":"ArcticFox's Blog","recommend":true},{"name":"小栋博客","link":"https://blog.biekanle.com/","avatar":"https://blog.biekanle.com/wp-content/uploads/thumb/2024/05/fill_w192_h192_g0_mark_62481ff7d04bee376f97a9beb597e5ce.webp","descr":"小栋博客","recommend":true},{"name":"欧阳淇淇的小屋","link":"https://ouyangqiqi.cn/","avatar":"https://ouyangqiqi.cn/qiqi.jpg","descr":"只是个会玩脚本不会写的傻白甜.","recommend":true}];
    var refreshNum = 1;
    function friendChainRandomTransmission() {
      const randomIndex = Math.floor(Math.random() * friend_link_list.length);
      const { name, link } = friend_link_list.splice(randomIndex, 1)[0];
      Snackbar.show({
        text:
          "点击前往按钮进入随机一个友链，不保证跳转网站的安全性和可用性。本次随机到的是本站友链：「" + name + "」",
        duration: 8000,
        pos: "top-center",
        actionText: "前往",
        onActionClick: function (element) {
          element.style.opacity = 0;
          window.open(link, "_blank");
        },
      });
    }
    function addFriendLinksInFooter() {
      var footerRandomFriendsBtn = document.getElementById("footer-random-friends-btn");
      if(!footerRandomFriendsBtn) return;
      footerRandomFriendsBtn.style.opacity = "0.2";
      footerRandomFriendsBtn.style.transitionDuration = "0.3s";
      footerRandomFriendsBtn.style.transform = "rotate(" + 360 * refreshNum++ + "deg)";
      const finalLinkList = [];
  
      let count = 0;

      while (friend_link_list.length && count < 3) {
        const randomIndex = Math.floor(Math.random() * friend_link_list.length);
        const { name, link, avatar } = friend_link_list.splice(randomIndex, 1)[0];
  
        finalLinkList.push({
          name,
          link,
          avatar,
        });
        count++;
      }
  
      let html = finalLinkList
        .map(({ name, link }) => {
          const returnInfo = "<a class='footer-item' href='" + link + "' target='_blank' rel='noopener nofollow'>" + name + "</a>"
          return returnInfo;
        })
        .join("");
  
      html += "<a class='footer-item' href='/link/'>更多</a>";

      document.getElementById("friend-links-in-footer").innerHTML = html;

      setTimeout(()=>{
        footerRandomFriendsBtn.style.opacity = "1";
      }, 300)
    };