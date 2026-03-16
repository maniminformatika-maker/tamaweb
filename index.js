var beranda = document.getElementById("beranda");
var profil = document.getElementById("profil");
var artikel = document.getElementById("artikel");
var galery = document.getElementById("galery");
var video = document.getElementById("video");
var artl = document.getElementById("artl");
var pp = document.getElementById("pp");
var vdo = document.getElementById("vdo");
var glry = document.getElementById("glry");
var welkom = document.getElementById("welkom")
var bungkus1 = document.getElementById("bungkus1")
var bungkus2 = document.getElementById("bungkus2")
var bungkus3 = document.getElementById("bungkus3")
var satuu = document.getElementById("satuu")
var duaa = document.getElementById("duaa")
var tigaa = document.getElementById("tigaa")
var empatt = document.getElementById("empatt")
var cih = document.getElementById("cih")
profil.addEventListener ("click",function(){
    pp.style.display="block";
    welkom.style.display="none";
    artl.style.display="none";
    glry.style.display="none"
    vdo.style.display="none";
    pp.style.display="flex";
    cih.style.display="none";
})
artikel.addEventListener ("click",function(){
    artl.style.display="block";
    welkom.style.display="none";
    pp.style.display="none"
    glry.style.display="none"
    vdo.style.display="none";
    cih.style.display="none";
})
beranda.addEventListener ("click",function(){
    welkom.style.display="block";
    artl.style.display="none";
    pp.style.display="none"
    glry.style.display="none"
    vdo.style.display="none";
    cih.style.display="none";
})
galery.addEventListener ("click",function(){
    glry.style.display="block";
    artl.style.display="none";
    pp.style.display="none"
    welkom.style.display="none"
    vdo.style.display="none";
    cih.style.display="none";
})
video.addEventListener ("click",function(){
    vdo.style.display="block";
    glry.style.display="none";
    artl.style.display="none";
    pp.style.display="none"
    welkom.style.display="none"
    vdo.style.display="flex";
    cih.style.display="block";
})