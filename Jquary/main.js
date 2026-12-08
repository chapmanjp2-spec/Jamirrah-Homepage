$(".dark-btn").click(function(){
  $(".container").toggleClass("dark");
  $(".box").toggleClass("dark");
});

$(".spin-btn").click(
    function() {
     $(".box").toggleClass("spin");
    }
);

$("reveal-btn").click(
function(){
   // $(".myguy").toggleClass("reveal");
   $(" .myguy").css("opacity", "1");
   //$(".reveal-btn").css("display" , "none");
   $("reveal-btn").hide();
}
);

$( function() {
    $( ".myguy" ).draggable();
     $( ".box" ).draggable();
  } );