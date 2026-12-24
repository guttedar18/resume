$(function () {
  $("main").hide().fadeIn(700);                 // fade in
  $("h2").on("click", function () {             // hide / show a section
    $(this).next(".section-body").slideToggle(300);
  });
  $("#printBtn").on("click", function () { window.print(); });
  $(window).on("scroll", function () {          // back-to-top button
    $("#topBtn").stop(true, true)[$(this).scrollTop() > 200 ? "fadeIn" : "fadeOut"]();
  });
  $("#topBtn").on("click", function () { $("html, body").animate({ scrollTop: 0 }, 400); });
});
