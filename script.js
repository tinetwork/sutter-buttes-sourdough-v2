// Highlight today's delivery spots and fill the hero "today" note.
(function () {
  var spots = {
    0: ["New Earth Market, Yuba City — 10:00 AM", "Holiday Market, Plumas Lake — 10:30 AM"],
    1: ["Full Circle Coffee House, Yuba City — 10:00 AM"],
    2: ["The Brick, Marysville — 9:30 AM", "New Earth Market, Yuba City — 10:00 AM", "Holiday Market, Plumas Lake — 10:30 AM"],
    3: ["Full Circle Coffee House, Yuba City — 10:00 AM"],
    4: ["Double Z's, Marysville — 9:00 AM", "New Earth Market, Yuba City — 10:00 AM", "Holiday Market, Plumas Lake — 10:30 AM", "Sutter Buttes Brewery, Yuba City — 11:00 AM"],
    5: ["Full Circle Coffee House, Yuba City — 10:00 AM"],
    6: []
  };
  var names = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var today = new Date().getDay();
  var note = document.getElementById("today-note");
  if (note) {
    if (today === 6) {
      note.textContent = "It's Saturday — find us at the Yuba City Certified Farmers Market, 8 AM–noon (in season), or order direct for Monday's bake.";
    } else if (spots[today].length) {
      note.textContent = "Fresh today (" + names[today] + "): " + spots[today].join(" · ");
    } else {
      note.textContent = "No retail drop today — order direct for the next bake day (Mon / Wed / Fri).";
    }
  }
  document.querySelectorAll(".day-card").forEach(function (card) {
    var days = (card.getAttribute("data-days") || "").split(",").map(Number);
    if (days.indexOf(today) !== -1) card.classList.add("today");
  });
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }
})();
