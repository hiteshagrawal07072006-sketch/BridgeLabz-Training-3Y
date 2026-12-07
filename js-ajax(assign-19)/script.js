$(document).ready(function () {
  // 1. Selectors, CSS and simple actions
  $("#intro").css("color", "green");
  $(".sample").css({ "border-left": "4px solid #176b87", "padding-left": "10px" });

  $("#greetBtn").click(function () {
    const name = $("#nameInput").val().trim();
    $("#greeting").text(name ? "Hello, " + name + "!" : "Please enter your name.");
  });

  $("#styleBtn").click(function () {
    $("p.sample").toggleClass("highlight");
  });

  // 2. Content manipulation: text(), html(), val()
  $("#textBtn").click(function () {
    $("#contentResult").text("The content was changed using .text().");
  });
  $("#htmlBtn").click(function () {
    $("#contentResult").html("<strong>HTML content</strong> was inserted using .html().");
  });
  $("#valueBtn").click(function () {
    $("#valueResult").text("Input value: " + $("#nameInput").val());
  });

  // 3. Structure manipulation
  $("#prependBtn").click(function () { $("#studentList").prepend("<li>New Student (Start)</li>"); });
  $("#appendBtn").click(function () { $("#studentList").append("<li>New Student (End)</li>"); });
  $("#beforeBtn").click(function () { $("#studentList").before("<p class='notice'>Added before the list.</p>"); });
  $("#afterBtn").click(function () { $("#studentList").after("<p class='notice'>Added after the list.</p>"); });
  $("#emptyBtn").click(function () { $("#studentList").empty(); });
  $("#removeBtn").click(function () { $("#studentList").remove(); });

  // 4. Attribute and class manipulation
  $("#addClassBtn").click(function () { $("#classText").addClass("highlight"); });
  $("#removeClassBtn").click(function () { $("#classText").removeClass("highlight"); });
  $("#toggleClassBtn").click(function () { $("#classText").toggleClass("highlight"); });
  $("#attrBtn").click(function () {
    $("#demoLink").attr("href", "https://www.wikipedia.org").text("Visit Wikipedia");
  });

  // 5. Mouse, keyboard and form events
  $("#eventBox").click(function () { $("#eventResult").text("Click event detected."); });
  $("#eventBox").dblclick(function () { $("#eventResult").text("Double-click event detected."); });
  $("#eventBox").mouseenter(function () { $(this).addClass("event-active"); });
  $("#eventBox").mouseleave(function () { $(this).removeClass("event-active"); });
  $("#eventInput").keydown(function () { $("#eventResult").text("Key down event detected."); });
  $("#eventInput").keyup(function () { $("#eventResult").text("Key up event detected."); });
  $("#demoForm").submit(function (event) {
    event.preventDefault();
    $("#eventResult").text("Form submitted. Hello, " + $("#formName").val() + "!");
  });

  // 6. Effects and custom animation
  $("#showBtn").click(function () { $("#effectPanel").show(); });
  $("#hideBtn").click(function () { $("#effectPanel").hide(); });
  $("#toggleBtn").click(function () { $("#effectPanel").toggle(); });
  $("#fadeBtn").click(function () { $("#effectPanel").fadeToggle(); });
  $("#slideBtn").click(function () { $("#effectPanel").slideToggle(); });
  $("#animateBtn").click(function () {
    $("#effectPanel").animate({ width: "320px", height: "150px", opacity: 0.65 }, 700);
  });

  // 7. Traversing: parent(), siblings(), children(), filter(), eq()
  $("#traverseBtn").click(function () {
    $("#traverseList .selected").parent().css("border", "2px solid #176b87");
    $("#traverseList .selected").siblings().addClass("highlight");
  });
  $("#filterBtn").click(function () {
    $("#traverseList li").filter(":even").css("background", "#e4f3f7");
  });

  // 8. noConflict(): use a custom alias rather than $
  $("#conflictBtn").click(function () {
    const jq = jQuery.noConflict();
    jq("#conflictResult").text("noConflict() demo: jQuery can be accessed using the custom alias 'jq'.");
  });
});
