let footer = document.querySelector('footer');
let body = document.querySelector('body')
let cursor = document.querySelector('#cursor')
document.body.addEventListener('mousemove',(dets)=>{
    cursor.style.left = dets.x + 'px'
    cursor.style.top = dets.y + 'px'
   
})

document.body.addEventListener('keydown',(dets)=>{footer.innerHTML= dets.code})


let audA = new Audio('./assest/a.mp3');
let audS = new Audio ('./assest/s.mp3');
let audD = new Audio ('./assest/d.mp3');
let audF = new Audio ('./assest/f.mp3');
let audE = new Audio ('./assest/e.mp3');
let audJ = new Audio ('./assest/j.mp3');
let audK = new Audio ('./assest/k.mp3');
let audL = new Audio ('./assest/l.mp3');
let audI = new Audio ('./assest/i.mp3');




document.querySelector('.A').addEventListener('click',()=>{audA.currentTime = 0; audA.play();}) 
document.querySelector('.S').addEventListener('click',()=>{audS.currentTime=0; audS.play();})
document.querySelector('.D').addEventListener('click',()=>{audD.currentTime= 0; audD.play();})
document.querySelector('.F').addEventListener('click',()=>{audF.currentTime=0;audF.play();})
document.querySelector('.E').addEventListener('click',()=>{audE.currentTime=0;audE.play();})
document.querySelector('.J').addEventListener('click',()=>{audJ.currentTime=0;audJ.play();})
document.querySelector('.K').addEventListener('click',()=>{audK.currentTime=0;audK.play();})
document.querySelector('.L').addEventListener('click',()=>{audL.currentTime=0;audL.play();})
document.querySelector('.I').addEventListener('click',()=>{audI.currentTime=0;audI.play();})

document.addEventListener('keydown',function(e){
    let key = e.key.toUpperCase();

    if (key==="A"){audA.currentTime=0;audA.play();}
    if (key ==="S"){audS.currentTime=0;audS.play();}
    if (key==="D"){audD.currentTime=0;audD.play();}
    if (key==="F"){audF.currentTime=0;audF.play();}
    if (key==="E"){audE.currentTime=0;audE.play();}
    if (key ==="J"){audJ.currentTime=0;audJ.play();}
    if (key ==="K"){audK.currentTime=0;audK.play();}
    if (key ==="L"){audL.currentTime=0;audL.play();}
    if(key==="I"){audI.currentTime=0;audI.play();}
})