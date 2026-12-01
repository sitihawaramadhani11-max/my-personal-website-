/* =====================================================
   IMD318 Personal Website - Siti Hawa Ramadani
   main.js  (simple JavaScript)
   1. Greeting   2. Live clock   3. Age   4. Notification
   5. Search     6. Text-only    7. Contact form check
   ===================================================== */

(function () {
  "use strict";

  // ---------- Settings (change here) ----------
  const BIRTH_YEAR = 2006;
  const BIRTH_MONTH = 9; // October (months start from 0)
  const BIRTH_DAY = 18;
  const TOAST_TIME = 4000; // milliseconds
  const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

  // Pages for the search box: title, link and keywords
  const PAGES = [
    { title: "Home", url: "index.html", keywords: "home welcome hawa clock" },
    {
      title: "Biodata",
      url: "biodata.html",
      keywords: "biodata about hobbies skills singing movies cooking"
    },
    {
      title: "Education",
      url: "education.html",
      keywords: "education school uitm smk kindergarten cgpa"
    },
    {
      title: "Experience",
      url: "experience.html",
      keywords: "experience internship hospital pantai"
    },
    {
      title: "Family",
      url: "family.html",
      keywords: "family abah ibu parents"
    },
    {
      title: "Gallery",
      url: "gallery.html",
      keywords: "gallery photos pictures friends"
    },
    {
      title: "Media",
      url: "media.html",
      keywords: "media video song music animation"
    },
    {
      title: "Contact",
      url: "contact.html",
      keywords: "contact email instagram links pinterest spotify"
    },
    {
      title: "Reflection",
      url: "reflection.html",
      keywords: "reflection design challenges lessons"
    },
    { title: "Site Map", url: "sitemap.html", keywords: "sitemap pages" }
  ];

  let toastTimer = null;

  // Short helper: find an element by its id
  function byId(id) {
    return document.getElementById(id);
  }

  // 1. Greeting that changes with the time of day
  function showGreeting() {
    const box = byId("greeting");
    if (!box) {
      return;
    }
    const hour = new Date().getHours();
    let text = "Good evening";
    if (hour < 12) {
      text = "Good morning";
    } else if (hour < 18) {
      text = "Good afternoon";
    }
    box.textContent = text + "! Welcome to my website";
  }

  // 2. Clock that updates every second
  function showClock() {
    const timeBox = byId("time");
    const dateBox = byId("date");
    if (!timeBox) {
      return;
    }
    const now = new Date();
    timeBox.textContent = now.toLocaleTimeString("en-GB");
    dateBox.textContent = now.toDateString();
  }

  // 3. Age worked out from my birthday (18 October 2006)
  function showAge() {
    const box = byId("age");
    if (!box) {
      return;
    }
    const today = new Date();
    const month = today.getMonth();
    const birthdayPassed =
      month > BIRTH_MONTH ||
      (month === BIRTH_MONTH && today.getDate() >= BIRTH_DAY);
    let age = today.getFullYear() - BIRTH_YEAR;
    if (!birthdayPassed) {
      age = age - 1;
    }
    box.textContent = age;
  }

  // 4. Notification that pops up for a few seconds
  //    (the title is optional and shown in bold)
  function showToast(message, title) {
    const toast = byId("toast");
    toast.textContent = "";
    if (title) {
      const bold = document.createElement("strong");
      bold.textContent = title;
      toast.appendChild(bold);
      toast.appendChild(document.createElement("br"));
    }
    toast.appendChild(document.createTextNode(message));
    toast.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.style.display = "none";
    }, TOAST_TIME);
  }

  // 5. Simple search: type a word and see matching pages
  function hideResults() {
    byId("results").style.display = "none";
  }

  function addResult(list, text, url) {
    const item = document.createElement("li");
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = text;
      item.appendChild(link);
    } else {
      item.textContent = text;
    }
    list.appendChild(item);
  }

  function search() {
    const word = byId("search").value.toLowerCase().trim();
    const list = byId("results");
    let found = 0;
    list.textContent = "";
    if (word.length < 2) {
      hideResults();
      return;
    }
    for (const page of PAGES) {
      const text = (page.title + " " + page.keywords).toLowerCase();
      if (text.includes(word)) {
        addResult(list, page.title, page.url);
        found = found + 1;
      }
    }
    if (found === 0) {
      addResult(list, "No result found");
    }
    list.style.display = "block";
  }

  // 6. Text-only button (for readers who prefer no pictures)
  //    The choice is remembered on all pages
  function setTextOnly(on) {
    const button = byId("textBtn");
    document.body.classList.toggle("text-only", on);
    if (button) {
      button.setAttribute("aria-pressed", on ? "true" : "false");
    }
    try {
      localStorage.setItem("textOnly", on ? "1" : "0");
    } catch (error) {
      // storage not available, so the choice is just not remembered
    }
  }

  function toggleText() {
    setTextOnly(!document.body.classList.contains("text-only"));
  }

  function loadTextOnly() {
    let saved = null;
    try {
      saved = localStorage.getItem("textOnly");
    } catch (error) {
      // storage not available
    }
    if (saved === "1") {
      setTextOnly(true);
    }
  }

  // 7. Contact form: check that the fields are filled in
  function checkForm(event) {
    event.preventDefault();
    const name = byId("name").value.trim();
    const email = byId("email").value.trim();
    const message = byId("message").value.trim();
    const emailOk = EMAIL_PATTERN.test(email);

    byId("nameError").textContent = name ? "" : "Please enter your name.";
    byId("emailError").textContent = emailOk
      ? ""
      : "Please enter a valid email.";
    byId("messageError").textContent = message ? "" : "Please write a message.";

    if (name && emailOk && message) {
      showToast("Thank you, " + name + "! (This is a demo form.)");
      event.target.reset();
    }
  }

  // Connect the page elements to the functions above
  function setUpEvents() {
    const searchBox = byId("search");
    const textButton = byId("textBtn");
    const form = byId("contactForm");

    if (searchBox) {
      searchBox.addEventListener("input", search);
    }
    if (textButton) {
      textButton.addEventListener("click", toggleText);
    }
    if (form) {
      form.addEventListener("submit", checkForm);
    }

    // Close the search results with the Escape key or by clicking elsewhere
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        hideResults();
      }
    });
    document.addEventListener("click", function (event) {
      const tools = document.querySelector(".tools");
      if (tools && !tools.contains(event.target)) {
        hideResults();
      }
    });
  }

  // Run when the page loads
  setUpEvents();
  loadTextOnly();
  showGreeting();
  showClock();
  setInterval(showClock, 1000);
  showAge();
  if (document.body.id === "home") {
    setTimeout(function () {
      showToast("Thanks for visiting my website.", "Hi! 💖");
    }, 1000);
  }
})();
