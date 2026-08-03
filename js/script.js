window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

document.getElementById("loader").style.visibility="hidden";

},1200);

});


const typed = new Typed(".typing",{

    strings:[

        "Web Developer",

        "Frontend Developer",

        "JavaScript Developer"

    ],

    typeSpeed:80,

    backSpeed:50,

    backDelay:1200,

    loop:true

});

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

topBtn.style.display=window.scrollY>400?"block":"none";

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/*================ SCROLL PROGRESS =================*/

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

document.getElementById("progress-bar").style.width=progress+"%";

});