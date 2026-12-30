/* ═══════════════════════════════════════════════════════════════════════════
   main.js — 全部依赖原生 API，无第三方库。
   每一项都是渐进增强：脚本没加载时页面依然完整可读。
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* ── 1. 移动端导航 ─────────────────────────────────────────────────────
     先给 <html> 打上 data-nav-ready，CSS 才会把导航收起来；
     这样在没有 JS 的情况下导航保持展开，不会变成打不开的菜单。 */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");

  if (toggle && nav) {
    document.documentElement.setAttribute("data-nav-ready", "");

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    // 视口变宽后复位，避免残留的 is-open 与桌面端规则打架
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1180) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  var languages = document.querySelector("[data-language-menu]");
  // On the homepage, the language links share the Explore disclosure.
  if (languages && languages.closest("[data-explore-menu]")) {
    languages.closest("[data-explore-menu]").addEventListener("toggle", function () {
      languages.querySelectorAll("a").forEach(function (link) { link.hash = location.hash; });
    });
  } else if (languages) {
    document.addEventListener("click", function (event) {
      if (!languages.contains(event.target)) languages.open = false;
    });
    languages.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        languages.open = false;
        languages.querySelector("summary").focus();
      }
    });
    languages.addEventListener("toggle", function () {
      if (languages.open && nav && toggle) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // The exploration menu also works without JavaScript; these handlers add dismissal.
  var explore = document.querySelector("[data-explore-menu]");
  if (explore) {
    document.addEventListener("click", function (event) {
      if (explore.open && !explore.contains(event.target)) explore.open = false;
    });
    explore.addEventListener("click", function (event) {
      if (!event.target.closest("a")) return;
      explore.open = false;
      if (nav && toggle) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && explore.open) {
        explore.open = false;
        explore.querySelector("summary").focus();
      }
    });
  }

  /* ── 2. 文章 / 项目即时搜索 ─────────────────────────────────────────── */
  var search = document.querySelector("[data-site-search]");
  var searchStatus = document.querySelector("[data-search-status]");
  var searchEmpty = document.querySelector("[data-search-empty]");
  var searchCards = Array.prototype.slice.call(document.querySelectorAll("[data-search-card]"));

  if (search) {
    var runSearch = function () {
      var query = search.value.trim().toLocaleLowerCase();
      var visible = 0;

      searchCards.forEach(function (card) {
        var haystack = (card.getAttribute("data-search") || card.innerText).toLocaleLowerCase();
        var match = !query || haystack.indexOf(query) !== -1;
        card.hidden = !match;
        if (match) visible += 1;
      });

      if (searchEmpty) searchEmpty.hidden = !query || visible !== 0;
      if (searchStatus && searchCards.length) {
        searchStatus.textContent = query ? searchStatus.dataset.count.replace("{n}", visible) : searchStatus.dataset.all;
      }
    };

    var initialQuery = new URLSearchParams(window.location.search).get("search");
    if (initialQuery) {
      search.value = initialQuery;
      runSearch();
    }

    search.addEventListener("input", runSearch);
    search.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && searchCards.length && document.querySelector("[data-home-results]")) {
        event.preventDefault();
        document.querySelector("[data-home-results]").scrollIntoView();
      } else if (event.key === "Enter" && !searchCards.length && search.value.trim()) {
        event.preventDefault();
        var target = search.getAttribute("data-search-url");
        window.location.href = target + "?search=" + encodeURIComponent(search.value.trim());
      }
    });
  }

  /* ── 3. 阅读进度条 ─────────────────────────────────────────────────── */
  var progress = document.querySelector("[data-scroll-progress]");

  if (progress) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  /* ── 4. 代码块复制按钮 ─────────────────────────────────────────────── */
  Array.prototype.forEach.call(document.querySelectorAll(".prose .highlight"), function (block) {
    var code = block.querySelector("pre");
    if (!code) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-btn svg-button";
    button.innerHTML = '<svg class="button-frame button-frame-cream" viewBox="0 0 224 64" preserveAspectRatio="none" aria-hidden="true"><path class="button-frame-shadow" d="M14 6H206Q210 6 213 9L216 12Q219 15 219 19V52Q219 55 216 58L214 60Q212 62 209 62H14Q10 62 8 60L6 58Q5 56 5 53V15Q5 12 7 10L10 7Q11 6 14 6Z"/><path class="button-frame-face" d="M12 2H204Q207 2 209 4L213 8Q215 10 215 13V48Q215 51 213 53L209 57Q207 59 204 59H12Q9 59 7 57L3 53Q1 51 1 48V13Q1 10 3 8L7 4Q9 2 12 2Z"/><path class="button-frame-highlight" d="M12 5H203Q206 5 208 7L210 9"/><path class="button-frame-shade" d="M212 15V47Q212 49 210 51L207 54Q205 56 202 56H13"/></svg><span class="button-content"><span class="copy-btn-label"></span></span>';
    var label = button.querySelector(".copy-btn-label");
    var messages = document.getElementById("main").dataset;
    label.textContent = messages.copy;

    button.addEventListener("click", function () {
      var text = code.innerText;

      var done = function (ok) {
        label.textContent = ok ? messages.copied : messages.failed;
        button.classList.toggle("is-done", ok);
        window.setTimeout(function () {
          label.textContent = messages.copy;
          button.classList.remove("is-done");
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          }
        );
      } else {
        // 老浏览器 / 非安全上下文的后备路径
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (e) {
          ok = false;
        }
        document.body.removeChild(area);
        done(ok);
      }
    });

    block.appendChild(button);
  });

  /* ── 5. 目录滚动高亮 ───────────────────────────────────────────────── */
  var toc = document.querySelector(".toc");

  if (toc && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var byId = {};

    links.forEach(function (link) {
      var id = decodeURIComponent(link.getAttribute("href").slice(1));
      byId[id] = link;
    });

    var headings = Object.keys(byId)
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (headings.length) {
      var setCurrent = function (id) {
        links.forEach(function (link) {
          link.classList.remove("is-current");
        });
        if (byId[id]) byId[id].classList.add("is-current");
      };

      var visible = {};

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              visible[entry.target.id] = true;
            } else {
              delete visible[entry.target.id];
            }
          });

          // 取当前可见标题中在文档里最靠前的那个
          for (var i = 0; i < headings.length; i += 1) {
            if (visible[headings[i].id]) {
              setCurrent(headings[i].id);
              return;
            }
          }
        },
        { rootMargin: "-" + (64 + 20) + "px 0px -70% 0px", threshold: 0 }
      );

      headings.forEach(function (heading) {
        observer.observe(heading);
      });
    }
  }

  /* ── 6. 404 页显示真实请求路径 ────────────────────────────────────── */
  var pathSlot = document.querySelector("[data-404-path]");

  if (pathSlot) {
    pathSlot.textContent = window.location.pathname;
  }

  // Visitors can open the original welcome artwork without blocking first paint.
  var welcome = document.querySelector("[data-welcome-overlay]");
  var opener = document.querySelector("[data-open-welcome]");
  if (welcome && opener) {
    opener.hidden = false;
    opener.addEventListener("click", function () {
      welcome.hidden = false;
      welcome.classList.add("is-visible");
      document.documentElement.setAttribute("data-welcome-open", "");
      welcome.querySelector("[data-welcome-close]").focus({ preventScroll: true });
    });
    var dismiss = function () {
      welcome.hidden = true;
      welcome.classList.remove("is-visible");
      document.documentElement.removeAttribute("data-welcome-open");
      opener.focus({ preventScroll: true });
    };
    welcome.addEventListener("click", dismiss);
    welcome.addEventListener("keydown", function (e) {
      if (e.key === "Escape") dismiss();
      if (e.key === "Tab") e.preventDefault();
    });
  }

  var tour = document.querySelector("[data-cottage-tour]");
  if (tour) {
    var scenes = tour.querySelectorAll("[data-destination]");
    var showScene = function (link) {
      scenes.forEach(function (item) {
        if (item === link) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });
      tour.querySelectorAll("[data-map-stop]").forEach(function (marker) {
        marker.classList.toggle("is-selected", marker.dataset.mapStop === link.dataset.destination);
      });
      tour.querySelector("[data-scene-description]").textContent = link.dataset.description;
      tour.querySelector("[data-scene-name]").textContent = link.dataset.enterLabel;
      tour.querySelectorAll("[data-enter-scene]").forEach(function (a) {
        a.href = link.href;
        a.setAttribute("aria-label", link.dataset.enterLabel);
      });
    };
    scenes.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showScene(link);
      });
    });
    var syncJournal = function () {
      var records;
      try { records = JSON.parse(localStorage.getItem("koibunny-lakeside-journal-v1") || "{}"); } catch (e) {}
      var count = 0;
      tour.querySelectorAll("[data-stamp]").forEach(function (item) {
        var id = item.dataset.stamp;
        var n = records && records[id];
        var done = Number.isSafeInteger(n) && n >= 0 && (id !== "bridge" || (n >= 3 && n <= 5));
        item.classList.toggle("has-stamp", done);
        tour.querySelector('[data-dot="' + id + '"]').classList.toggle("filled", done);
        if (done) count++;
      });
      tour.querySelector("[data-stamp-count]").textContent = count + " / 3";
      var note = tour.querySelector("[data-stamp-note]");
      note.textContent = count === 3 ? note.dataset.unlocked : note.dataset.locked;
    };
    syncJournal();
    window.addEventListener("pageshow", syncJournal);
    window.addEventListener("storage", syncJournal);
  }

  /* ── 8. 首页电影感动效 ──────────────────────────────────────────────
     只增强首页：指针驱动工作室轻视差，卡片进入视口时依次“发牌”落位。
     所有隐藏态都由 data-motion-ready 开启，JS 失败时内容仍然完整可见。 */
  var homeHero = document.querySelector(".is-home .hero");
  var motionCards = Array.prototype.slice.call(document.querySelectorAll(".is-home [data-motion-card]"));
  var motionSections = Array.prototype.slice.call(document.querySelectorAll(".is-home [data-motion-section]"));
  var motionRailLinks = Array.prototype.slice.call(document.querySelectorAll(".is-home [data-motion-link]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window && (motionCards.length || motionSections.length)) {
    document.documentElement.setAttribute("data-motion-ready", "");
  }

  if (!reduceMotion && homeHero) {
    var heroFrame = 0;
    var heroX = 0;
    var heroY = 0;

    var paintHeroDepth = function () {
      homeHero.style.setProperty("--hero-x", heroX.toFixed(2) + "px");
      homeHero.style.setProperty("--hero-y", heroY.toFixed(2) + "px");
      heroFrame = 0;
    };

    homeHero.addEventListener("pointermove", function (event) {
      var rect = homeHero.getBoundingClientRect();
      heroX = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
      heroY = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
      if (!heroFrame) heroFrame = window.requestAnimationFrame(paintHeroDepth);
    });

    homeHero.addEventListener("pointerleave", function () {
      heroX = 0;
      heroY = 0;
      if (!heroFrame) heroFrame = window.requestAnimationFrame(paintHeroDepth);
    });
  }

  if (!reduceMotion && motionCards.length && "IntersectionObserver" in window) {
    var cardObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-motion-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.12 }
    );

    motionCards.forEach(function (card) {
      cardObserver.observe(card);

      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", (-y * 3.2).toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", (x * 4.2).toFixed(2) + "deg");
      });

      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      });
    });
  }

  if (!reduceMotion && motionSections.length && "IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-section-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    motionSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  if (homeHero || motionRailLinks.length) {
    var scrollFrame = 0;

    var paintHomepageScroll = function () {
      if (!reduceMotion && homeHero) {
        var heroRect = homeHero.getBoundingClientRect();
        var heroProgress = Math.min(1, Math.max(0, -heroRect.top / Math.max(heroRect.height, 1)));
        homeHero.style.setProperty("--hero-scroll-y", (heroProgress * 12).toFixed(2) + "px");
      }

      if (motionRailLinks.length) {
        var guideY = window.innerHeight * 0.38;
        if (homeHero) motionRailLinks[0].parentElement.classList.toggle('over-art', homeHero.getBoundingClientRect().bottom > window.innerHeight * .36);
        var currentId = motionRailLinks[0].getAttribute("data-motion-link");

        motionRailLinks.forEach(function (link) {
          var id = link.getAttribute("data-motion-link");
          var section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= guideY) currentId = id;
        });

        motionRailLinks.forEach(function (link) {
          var isCurrent = link.getAttribute("data-motion-link") === currentId;
          link.classList.toggle("is-current", isCurrent);
          if (isCurrent) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }

      scrollFrame = 0;
    };

    var requestHomepageScrollPaint = function () {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(paintHomepageScroll);
    };

    window.addEventListener("scroll", requestHomepageScrollPaint, { passive: true });
    window.addEventListener("resize", requestHomepageScrollPaint);
    requestHomepageScrollPaint();
  }

  /* ── 9. 小游戏预览：只在首次交互时请求视频，同一时间只播一款。 */
  var previews = document.querySelectorAll("[data-game-preview]");
  if (previews.length) {
    var activePreview = null;

    function stopPreview() {
      if (!activePreview) return;
      var preview = activePreview;
      activePreview = null;
      preview.button.classList.remove("is-playing");
      preview.button.setAttribute("aria-pressed", "false");
      preview.video.pause();
      if (preview.video.readyState >= 1) preview.video.currentTime = 0;
    }

    function playPreview(button) {
      if (activePreview && activePreview.button === button) return;
      stopPreview();
      var video = button.querySelector("video");
      var preview = { button: button, video: video };
      activePreview = preview;
      button.setAttribute("aria-pressed", "true");
      video.muted = true;
      if (!video.src || video.error) video.src = video.dataset.src;
      // 快速划过或来回移入时，忽略上一轮播放请求的结果。
      video.play().then(function () {
        if (activePreview === preview) button.classList.add("is-playing");
      }, function () {
        if (activePreview === preview) stopPreview();
      });
    }

    var previewObserver = "IntersectionObserver" in window && new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting && activePreview && entry.target === activePreview.button) stopPreview();
      });
    });

    previews.forEach(function (button) {
      function stopIfActive() {
        if (activePreview && activePreview.button === button) stopPreview();
      }
      button.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse" && !reduceMotion) playPreview(button);
      });
      button.addEventListener("pointerleave", function (event) {
        if (event.pointerType === "mouse") stopIfActive();
      });
      button.addEventListener("click", function () {
        if (activePreview && activePreview.button === button) stopPreview();
        else playPreview(button);
      });
      button.addEventListener("blur", stopIfActive);
      button.querySelector("video").addEventListener("error", stopIfActive);
      if (previewObserver) previewObserver.observe(button);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") stopPreview();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopPreview();
    });
    window.addEventListener("pagehide", stopPreview);
  }
})();
