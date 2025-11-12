var main = document.querySelector("#main");
var cur = document.querySelector(".corssor")

main.addEventListener("mousemove" ,function(xyz, x){
   cur.style.left= xyz.x+"px"
cur.style.top= xyz.y+"px"
});