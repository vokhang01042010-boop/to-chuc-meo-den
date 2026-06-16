document.addEventListener('mousemove',(e)=> {
const x=e.clientX/window.innerWidth;
const y=e.clientY/window.innerHeight;
document.querySelector('.card').style.transform=
`rotateY(${(x-0.5)*8}deg) rotateX(${(0.5-y)*8}deg)`;
});
document.addEventListener('mouseleave',()=> {
document.querySelector('.card').style.transform='rotateX(0deg) rotateY(0deg)';
});
