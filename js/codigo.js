//CARRUSEL USANDO ARRAYS

var imgs = new Array(6);
imgs [0] = "../imagenes/baner/baner1.jpg";
imgs [1] = "../imagenes/baner/baner2.jpg";
imgs [2] = "../imagenes/baner/baner3.jpg";
imgs [3] = "../imagenes/baner/baner4.jpg";
imgs [4] = "../imagenes/baner/baner5.jpg";
imgs [5] = "../imagenes/baner/baner6.jpg";

var c=0;
function carrusel(){
    document.getElementById("ban").src=imgs[c];
    c++;
    if(c>=imgs.length) c=0;
    setTimeout("carrusel()", 2000);
}

carrusel();


//APLICACION DE ARRAYS EN TEXTOS

var refranes = [
    "El que la sigue la consigue", 
    "Quien todo lo quiere, todo lo pierde",
    "No por mucho madrugar, amanece temprano",
    "Mas vale prevenir, que curar"
];

var indice = 0;

function Muestrarefran(){
    indice++;
    if(indice>=refranes.length) indice = 0;
    document.getElementById("salida").innerHTML=refranes[indice];
}
setInterval(Muestrarefran,1500);


//EFECTOS EN IMAGENES

//function ocultar(n){
   // n.style.opacity=0;
    //para rotar sobre su eje x
    //n.style.transform="rotateY(360deg)";
    //n.style.transition="all 3s";
   // n.style.width="0%";


//}

//function ver(n){
   // n.style.opacity=1;
    //n.style.transition="all 3s";
    //n.style.width="100%";
    
//}

//for(var i=0;i<document.getElementsByClassName("imagen").length;i++){
  //  document.getElementsByClassName("imagen")[i].setAttribute("onmouseover","ocultar(this)");
    //document.getElementsByClassName("imagen")[i].setAttribute("onmouseout","ver(this)")
//}


function ocultar(n){
    document.getElementsByClassName("imagen").item(n).style.opacity=0;
    document.getElementsByClassName("imagen").item(n).style.width="0%";
}

function ver(n){
    document.getElementsByClassName("imagen").item(n).style.opacity=1;
    document.getElementsByClassName("imagen").item(n).style.width="100%";
}




