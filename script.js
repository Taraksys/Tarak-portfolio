// ==========================
// Tarak Portfolio Website
// script.js
// ==========================

// Smooth fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});

sections.forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});

// Scroll to Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}

});

topBtn.onclick=()=>{
window.scrollTo({
top:0,
behavior:"smooth"
});
};

// Current Year
const year=document.querySelector(".copyright");

if(year){
year.innerHTML=`© ${new Date().getFullYear()} Tarak Bhuiyan. All Rights Reserved.`;
}
.hidden{
opacity:0;
transform:translateY(50px);
transition:1s;
}

.show{
opacity:1;
transform:translateY(0);
}

#topBtn{
position:fixed;
right:20px;
bottom:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0d6efd;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 5px 20px rgba(0,0,0,.3);
transition:.3s;
}

#topBtn:hover{
background:#084ec4;
}