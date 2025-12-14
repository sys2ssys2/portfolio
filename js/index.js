$(document).ready(function() {
    console.log("DOM is ready");

    new TypeIt("#typing", {
        strings: ["Suyeon Seo."],
        speed: 130,
        loop: true,
      }).go();
  });

//scroll 메뉴
  $(document).ready(function(){
    $(".gnb a").click(function(e){
        e.preventDefault();
        let linkLocation=$(this).attr("href");
        $("html,body").animate({
            scrollTop:$(linkLocation).offset().top},500);
        });
    });
//WEB PUBLISHING 글자 등장
//onepage/main-sub page button 클릭시

document.getElementById('onepage-btn').addEventListener('click', function() {
    toggleContent('onepage-content');
    //button style
    changeButtonStyle('onepage-btn');
});

document.getElementById('main-sub-btn').addEventListener('click', function() {
    toggleContent('main-sub-content');
    //button style
    changeButtonStyle('main-sub-btn');
});

//button-style 변경
function changeButtonStyle(buttonId){
    const buttons = document.querySelectorAll('.buttons button');
    buttons.forEach(button => {
        button.style.backgroundColor = '';
        button.style.color = '';
    });
    const button = document.getElementById(buttonId);
    button.style.backgroundColor = "#eee";
    button.style.color = "#000";

    console.log('Clicked Button ID:', buttonId);
    console.log('Background Color:', button.style.backgroundColor);
}

//활성화
function toggleContent(contentId) {
  
    const contents = document.querySelectorAll('.content-item');
    contents.forEach(content => {
        if (content.id === contentId) {
            content.classList.add('active'); 
        } else {
            content.classList.remove('active'); 
        }
    });

    //button 클릭시 배경전환환
    const contents2 = document.querySelector('.contents2');

    if (contentId === 'main-sub-content') {
        contents2.style.backgroundImage = 'url("img/vansimg.png")';
    } else if (contentId === 'onepage-content') {
        contents2.style.backgroundImage = 'url("img/burberry2.jpg")';
    } else {
        contents2.style.backgroundImage = ''; 
    }
}

//scroll graphic img 등장
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll(".image-container img");
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in"); // 화면에 보일 때 fade-in 클래스 추가
          } else {
            entry.target.classList.remove("fade-in"); // 화면에서 벗어나면 fade-in 클래스 제거
          }
        });
      },
      {
        threshold: 0.1, // 요소가 10% 보이면 동작
      }
    );
  
    images.forEach((img) => observer.observe(img));
  });

// section5
document.addEventListener("DOMContentLoaded", function () {
  const leftNumItems = document.querySelectorAll(".left_num li");
  const leftBgImages = document.querySelectorAll(".left_bg li");
  const tabletImages = document.querySelectorAll(".popup li");
  const leftTxtItems = document.querySelectorAll(".left_txt li");

  leftNumItems.forEach((num, index) => {
      num.addEventListener("click", function () {
     
          leftBgImages.forEach(img => img.style.display = "none");
          tabletImages.forEach(img => img.style.display = "none");
          leftTxtItems.forEach(txt => txt.style.display = "none");

        
          leftBgImages[index].style.display = "block";
          tabletImages[index].style.display = "block";
          leftTxtItems[index].style.display = "block";

          
          if (index === 2) {
              tabletImages[index].scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
      });
  });
});

/////////////////////////

// document.addEventListener("DOMContentLoaded", function () {
//     const leftNumItems = document.querySelectorAll(".left_num li");
//     const leftBgImages = document.querySelectorAll(".left_bg li");
//     const tabletImages = document.querySelectorAll(".popup li");
//     const leftTxtItems = document.querySelectorAll(".left_txt li");


//     leftNumItems.forEach((num, index) => {
//         num.addEventListener("click", function () {
           
//             leftBgImages.forEach(img => img.style.display = "none");
//             tabletImages.forEach(img => {
//                 img.style.opacity = "0";
//                 img.style.visibility = "hidden";
//             });
//             leftTxtItems.forEach(txt => txt.style.display = "none");

           
//             leftBgImages[index].style.display = "block";
//             tabletImages[index].style.opacity = "1";
//             tabletImages[index].style.visibility = "visible";
//             leftTxtItems[index].style.display = "block";

//             Auto-scroll inside tablet ONLY for Mega Box (index 2)
//             if (index === 2) {
//               setTimeout(() => {
//                 let megaImage = document.querySelector(".tmega img");
//                 let popupContainer = document.querySelector(".pop_body_clear");
            
//                 if (megaImage && popupContainer) {
//                     popupContainer.scrollTo({
//                         top: megaImage.offsetTop,
//                         behavior: "smooth"
//                     });
//                 }
//             }, 800);
//             }
//         });
//     });
// });