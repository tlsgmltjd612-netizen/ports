// script.js
document.addEventListener("DOMContentLoaded", () => {
    // 현재 URL 경로를 가져옴
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        // 링크의 href 속성과 현재 경로가 일치하면 active 클래스 추가
        if(link.getAttribute("href") === currentPath.split('/').pop() || 
          (currentPath.endsWith("/") && link.getAttribute("href") === "index.html")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});