var countDownDate = new Date("Sept 21, 2025 5:30:00").getTime();
var x = setInterval(function() {
  var now = new Date().getTime();
  var distance = countDownDate - now;
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("demo").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";

  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000);

// window.addEventListener("scroll" ,function() {
//    var mainheader= document.getElementById("mainheader");
//    var fixedheader=document.getElementById("fixedheader");
//           if(window.scrollY>980){
//             mainheader.classList.add= "hidden";
//           } else{
//             mainheader.style.display="block";
//             fixedheader.style.display="block";
//           }
// });

// window.addEventListener("scroll" ,function() {
//    var mainheader= document.getElementById("mainheader");
//           if(window.scrollY> 1000){
//             mainheader.classList.add= "hidden";
//           } else{
//             mainheader.classList.remove="hidden";
//           }
// });

// window.addEventListener("scroll" ,function(){
//   var mainheader= document.getElementById("mainheader");
//   var fixedheader= document.getElementById("fixedheader");
//   if(window.scrollY>100){
//     mainheader.style.transform= "translateY(-100%)";
//     fixedheader.style.transform= "translateY(0)";
//   } else{
//     mainheader.style.transform= "translateY(0)";
//     mainheader.style.transform= "translateY(-100%)";
//   }
// }
// )