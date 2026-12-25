/* ==========================================================================
   demos.js — Interactive Learning Demos (Pure Vanilla JavaScript)
   1. HTML & CSS Editable E-Waste Awareness Sandbox
   2. JavaScript EcoPoints Calculator & Collection Request Form
   3. Node.js / Express / MySQL Browser-Only API & SQL Simulator
   4. React & Component Architecture Concept Simulator (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. MODULE 1 — HTML & CSS Live Editable Sandbox (ewaste-guide.html / .css)
     ------------------------------------------------------------------------ */
  var DEFAULT_EWASTE_HTML = [
    '<header class="site-top">',
    '  <h1>E-Waste Awareness</h1>',
    '  <nav aria-label="Guide sections">',
    '    <a href="#categories">Categories</a>',
    '    <a href="#safety">Safety</a>',
    '  </nav>',
    '</header>',
    '',
    '<main class="guide">',
    '  <section class="intro">',
    '    <h2>Why Responsible Disposal Matters</h2>',
    '    <p>Old phones, batteries, and laptops contain recoverable metals as well as hazardous materials that should never enter household bins.</p>',
    '  </section>',
    '',
    '  <section id="categories">',
    '    <h3>Common E-Waste Categories</h3>',
    '    <ul class="cat-list">',
    '      <li>Mobile Devices</li>',
    '      <li>Computing Equipment</li>',
    '      <li>Lithium-Ion Batteries</li>',
    '      <li>Home Appliances</li>',
    '    </ul>',
    '  </section>',
    '',
    '  <article id="safety" class="safety-card">',
    '    <h3>Battery Safety Tip</h3>',
    '    <p>Tape exposed battery terminals and keep swollen cells in a non-combustible container until handed to a recycler.</p>',
    '    <button type="button" id="tip-btn">Show Disposal Recommendation</button>',
    '    <p id="tip-msg" class="tip-msg" aria-live="polite"></p>',
    '  </article>',
    '</main>'
  ].join("\n");

  var DEFAULT_EWASTE_CSS = [
    ':root {',
    '  --eco-green: #1d6b56;',
    '  --eco-dark: #123c31;',
    '  --bg: #f4f8f6;',
    '  --card: #ffffff;',
    '  --text: #1b2a26;',
    '}',
    '* { box-sizing: border-box; }',
    'body {',
    '  margin: 0;',
    '  font-family: "Segoe UI", Arial, sans-serif;',
    '  background: var(--bg);',
    '  color: var(--text);',
    '  line-height: 1.5;',
    '}',
    '.site-top {',
    '  background: var(--eco-dark);',
    '  color: #fff;',
    '  padding: 14px 20px;',
    '  display: flex;',
    '  justify-content: space-between;',
    '  align-items: center;',
    '  flex-wrap: wrap;',
    '  gap: 10px;',
    '}',
    '.site-top h1 { margin: 0; font-size: 1.2rem; }',
    '.site-top nav { display: flex; gap: 14px; }',
    '.site-top a { color: #a7e4d1; text-decoration: none; font-weight: 600; font-size: 0.9rem; }',
    '.guide { max-width: 680px; margin: 20px auto; padding: 0 16px; }',
    '.intro h2 { color: var(--eco-dark); margin: 0 0 6px; font-size: 1.15rem; }',
    '.intro p { margin: 0; color: #445751; font-size: 0.94rem; }',
    '.cat-list {',
    '  display: grid;',
    '  grid-template-columns: repeat(2, 1fr);',
    '  gap: 8px;',
    '  list-style: none;',
    '  padding: 0;',
    '}',
    '.cat-list li {',
    '  background: var(--card);',
    '  border: 1px solid #cce0d9;',
    '  border-radius: 8px;',
    '  padding: 9px 12px;',
    '  font-size: 0.88rem;',
    '  font-weight: 600;',
    '}',
    '.safety-card {',
    '  background: var(--card);',
    '  border-left: 4px solid var(--eco-green);',
    '  border-radius: 10px;',
    '  padding: 16px;',
    '  margin-top: 16px;',
    '  box-shadow: 0 3px 12px rgba(18, 60, 49, 0.08);',
    '}',
    '.safety-card h3 { margin: 0 0 6px; color: var(--eco-green); font-size: 1rem; }',
    '.safety-card p { margin: 0 0 12px; font-size: 0.9rem; color: #3c4f49; }',
    'button {',
    '  background: var(--eco-green);',
    '  color: #fff;',
    '  border: none;',
    '  padding: 9px 16px;',
    '  border-radius: 999px;',
    '  font-weight: 600;',
    '  cursor: pointer;',
    '  transition: background 0.2s;',
    '}',
    'button:hover { background: var(--eco-dark); }',
    '.tip-msg { margin-top: 10px !important; font-weight: 600; color: var(--eco-dark) !important; }',
    '@media (max-width: 480px) {',
    '  .cat-list { grid-template-columns: 1fr; }',
    '}'
  ].join("\n");

  (function initHtmlCssSandbox() {
    var editor = document.getElementById("html-css-editor");
    var iframe = document.getElementById("ewaste-preview");
    if (!editor || !iframe) return;

    var state = {
      tab: "html",
      html: DEFAULT_EWASTE_HTML,
      css: DEFAULT_EWASTE_CSS
    };

    var tabBtns = document.querySelectorAll("[data-editor-tab]");
    var vpBtns = document.querySelectorAll("[data-preview-vp]");
    var frameWrap = document.getElementById("preview-frame-wrap");
    var applyBtn = document.getElementById("apply-preview-btn");
    var resetBtn = document.getElementById("reset-preview-btn");

    function buildDoc() {
      var helperScript = "<script>var b=document.getElementById('tip-btn');if(b){b.addEventListener('click',function(){var m=document.getElementById('tip-msg');if(m){m.textContent='Recommended: Back up data, tape battery terminals, and schedule drop-off with a local e-waste collection centre.';}});}<\/script>";
      return "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><style>" +
        state.css + "</style></head><body>" + state.html + helperScript + "</body></html>";
    }

    function renderPreview() {
      iframe.srcdoc = buildDoc();
    }

    editor.value = state.html;
    renderPreview();

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state[state.tab] = editor.value;
        state.tab = btn.getAttribute("data-editor-tab");
        editor.value = state[state.tab];
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener("click", function () {
        state[state.tab] = editor.value;
        renderPreview();
        if (window.SRBAnnounce) window.SRBAnnounce("Preview updated.");
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.html = DEFAULT_EWASTE_HTML;
        state.css = DEFAULT_EWASTE_CSS;
        editor.value = state[state.tab];
        renderPreview();
        if (window.SRBAnnounce) window.SRBAnnounce("Sandbox reset to default example.");
      });
    }

    vpBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vp = btn.getAttribute("data-preview-vp");
        if (frameWrap) frameWrap.classList.toggle("mobile-view", vp === "mobile");
        vpBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });
  })();

  /* ------------------------------------------------------------------------
     2. MODULE 2 — JavaScript EcoPoints Calculator & Collection Request Form
     ------------------------------------------------------------------------ */
  (function initJsModuleDemo() {
    var calcBtn = document.getElementById("eco-calc-btn");
    var weightInput = document.getElementById("eco-weight");
    var catInput = document.getElementById("eco-category");
    var calcOut = document.getElementById("eco-calc-out");

    function calculateExampleEcoPoints(weightKg) {
      return Math.round(weightKg * 10);
    }

    if (calcBtn && weightInput && calcOut) {
      calcBtn.addEventListener("click", function () {
        var raw = weightInput.value.trim();
        var weight = Number(raw);
        var category = catInput ? catInput.value : "E-Waste";

        calcOut.classList.remove("error", "success");
        if (raw === "" || isNaN(weight) || weight <= 0) {
          calcOut.classList.add("error");
          calcOut.textContent = "Please enter a valid positive weight (greater than 0 kg).";
          return;
        }
        if (weight > 500) {
          calcOut.classList.add("error");
          calcOut.textContent = "For this learning example, please enter a weight of 500 kg or less.";
          return;
        }
        var pts = calculateExampleEcoPoints(weight);
        calcOut.classList.add("success");
        calcOut.textContent = "Illustrative result for " + weight.toFixed(2) + " kg of " + category + ": " + pts + " example EcoPoints (10 pts/kg learning formula).";
      });
    }

    var reqForm = document.getElementById("js-req-form");
    var summaryOut = document.getElementById("req-summary-out");

    if (reqForm && summaryOut) {
      reqForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var item = document.getElementById("req-item").value.trim();
        var category = document.getElementById("req-cat").value;
        var weightRaw = document.getElementById("req-weight").value.trim();
        var method = document.getElementById("req-method").value;
        var weight = Number(weightRaw);

        summaryOut.classList.remove("error", "success");
        summaryOut.textContent = "";

        var errors = [];
        if (item.length < 2) errors.push("Enter an item name (at least 2 characters).");
        if (!category) errors.push("Select an e-waste category.");
        if (weightRaw === "" || isNaN(weight) || weight <= 0 || weight > 500) {
          errors.push("Enter a valid weight between 0.1 and 500 kg.");
        }
        if (!method) errors.push("Select a disposal method.");

        if (errors.length) {
          summaryOut.classList.add("error");
          summaryOut.textContent = "Validation error: " + errors.join(" ");
          return;
        }

        var pts = calculateExampleEcoPoints(weight);
        summaryOut.classList.add("success");

        var title = document.createElement("strong");
        title.textContent = "Sample Request Summary Generated (Browser Demo Only — Not Submitted)";
        summaryOut.appendChild(title);

        var grid = document.createElement("div");
        grid.className = "summary-grid";

        [
          ["Item Name", item],
          ["Category", category],
          ["Weight", weight.toFixed(2) + " kg"],
          ["Disposal Method", method],
          ["Example EcoPoints", pts + " pts (illustrative)"]
        ].forEach(function (pair) {
          var box = document.createElement("div");
          box.className = "summary-item";
          var label = document.createElement("span");
          label.textContent = pair[0];
          var val = document.createElement("strong");
          val.textContent = pair[1];
          box.appendChild(label);
          box.appendChild(val);
          grid.appendChild(box);
        });

        summaryOut.appendChild(grid);
        if (window.SRBAnnounce) window.SRBAnnounce("Sample collection request summary generated.");
      });
    }
  })();

  /* ------------------------------------------------------------------------
     3. MODULE 3 — Node.js, Express.js & MySQL API / SQL Teaching Simulator
     ------------------------------------------------------------------------ */
  (function initApiSqlSimulator() {
    var simRoot = document.getElementById("api-sql-sim");
    if (!simRoot) return;

    var initialRecyclers = [
      { recycler_id: 1, recycler_name: "GreenLoop Recovery Hub", location: "Whitefield, Bengaluru", contact: "080-4100-1122" },
      { recycler_id: 2, recycler_name: "EcoSpark Dismantlers", location: "Indiranagar, Bengaluru", contact: "080-4200-3344" },
      { recycler_id: 3, recycler_name: "SafeCell Collection Point", location: "Koramangala, Bengaluru", contact: "080-4300-5566" }
    ];

    var initialRequests = [
      { request_id: 101, item_name: "Dell Latitude Charger", category: "Accessories", weight: 0.45, status: "Assigned", recycler_id: 1 },
      { request_id: 102, item_name: "Old Li-ion Power Bank", category: "Batteries", weight: 0.30, status: "Submitted", recycler_id: 3 },
      { request_id: 103, item_name: "Broken Wireless Mouse", category: "Computing", weight: 0.12, status: "Completed", recycler_id: 2 }
    ];

    var recyclers = initialRecyclers.slice();
    var requests = initialRequests.map(function (r) { return Object.assign({}, r); });
    var nextId = 104;

    var methodBtns = simRoot.querySelectorAll("[data-sim-method]");
    var panels = simRoot.querySelectorAll("[data-sim-panel]");
    var httpLog = document.getElementById("sim-http-log");
    var sqlLog = document.getElementById("sim-sql-log");
    var jsonOut = document.getElementById("sim-json-out");
    var recBody = document.getElementById("sim-recyclers-body");
    var reqBody = document.getElementById("sim-requests-body");
    var putSelect = document.getElementById("sim-put-id");
    var delSelect = document.getElementById("sim-del-id");

    function findRecyclerName(id) {
      var found = recyclers.find(function (r) { return r.recycler_id === id; });
      return found ? found.recycler_name : "Unknown";
    }

    function escapeSql(str) {
      return String(str).replace(/'/g, "''");
    }

    function renderTables(highlightId) {
      if (recBody) {
        recBody.textContent = "";
        recyclers.forEach(function (r) {
          var tr = recBody.insertRow();
          [r.recycler_id, r.recycler_name, r.location, r.contact].forEach(function (v) {
            tr.insertCell().textContent = v;
          });
        });
      }

      if (reqBody) {
        reqBody.textContent = "";
        requests.forEach(function (req) {
          var tr = reqBody.insertRow();
          if (req.request_id === highlightId) tr.className = "highlight";
          tr.insertCell().textContent = req.request_id;
          tr.insertCell().textContent = req.item_name;
          tr.insertCell().textContent = req.category;
          tr.insertCell().textContent = Number(req.weight).toFixed(2) + " kg";
          var statusCell = tr.insertCell();
          var pill = document.createElement("span");
          pill.className = "status-pill " + req.status.toLowerCase();
          pill.textContent = req.status;
          statusCell.appendChild(pill);
          tr.insertCell().textContent = "#" + req.recycler_id + " (" + findRecyclerName(req.recycler_id) + ")";
        });
      }

      [putSelect, delSelect].forEach(function (sel) {
        if (!sel) return;
        var prev = sel.value;
        sel.textContent = "";
        if (!requests.length) {
          var emptyOpt = document.createElement("option");
          emptyOpt.value = "";
          emptyOpt.textContent = "No requests available";
          sel.appendChild(emptyOpt);
          return;
        }
        requests.forEach(function (req) {
          var opt = document.createElement("option");
          opt.value = String(req.request_id);
          opt.textContent = "#" + req.request_id + " — " + req.item_name + " (" + req.status + ")";
          sel.appendChild(opt);
        });
        if (requests.some(function (r) { return String(r.request_id) === prev; })) {
          sel.value = prev;
        }
      });
    }

    function updateLogs(httpText, sqlText, jsonObj) {
      if (httpLog) httpLog.textContent = httpText;
      if (sqlLog) sqlLog.textContent = sqlText;
      if (jsonOut) jsonOut.textContent = JSON.stringify(jsonObj, null, 2);
    }

    methodBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var m = btn.getAttribute("data-sim-method");
        methodBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute("data-sim-panel") !== m;
        });
      });
    });

    /* GET Actions */
    var getRecBtn = document.getElementById("sim-get-recyclers");
    var getReqBtn = document.getElementById("sim-get-requests");
    var getJoinBtn = document.getElementById("sim-get-join");

    if (getRecBtn) {
      getRecBtn.addEventListener("click", function () {
        updateLogs(
          "GET /api/recyclers  →  200 OK (Simulated)",
          "SELECT recycler_id, recycler_name, location, contact FROM recyclers;",
          { status: 200, simulated: true, count: recyclers.length, data: recyclers }
        );
      });
    }

    if (getReqBtn) {
      getReqBtn.addEventListener("click", function () {
        updateLogs(
          "GET /api/requests  →  200 OK (Simulated)",
          "SELECT request_id, item_name, category, weight, status, recycler_id FROM collection_requests ORDER BY request_id DESC;",
          { status: 200, simulated: true, count: requests.length, data: requests }
        );
      });
    }

    if (getJoinBtn) {
      getJoinBtn.addEventListener("click", function () {
        var joined = requests.map(function (req) {
          return {
            request_id: req.request_id,
            item_name: req.item_name,
            status: req.status,
            recycler_name: findRecyclerName(req.recycler_id)
          };
        });
        updateLogs(
          "GET /api/requests?include=recycler  →  200 OK (Simulated)",
          "SELECT cr.request_id, cr.item_name, cr.status, r.recycler_name\nFROM collection_requests cr\nINNER JOIN recyclers r ON cr.recycler_id = r.recycler_id;",
          { status: 200, simulated: true, count: joined.length, data: joined }
        );
      });
    }

    /* POST Form */
    var postForm = document.getElementById("sim-post-form");
    if (postForm) {
      postForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var item = document.getElementById("sim-post-item").value.trim();
        var cat = document.getElementById("sim-post-cat").value;
        var wtRaw = document.getElementById("sim-post-weight").value.trim();
        var recId = Number(document.getElementById("sim-post-recycler").value);
        var wt = Number(wtRaw);

        if (item.length < 2 || wtRaw === "" || isNaN(wt) || wt <= 0) {
          updateLogs(
            "POST /api/requests  →  400 Bad Request (Simulated)",
            "-- Insert aborted: Express validation failed before SQL query.",
            { status: 400, simulated: true, error: "ValidationError", message: "item_name and positive weight are required." }
          );
          return;
        }

        var record = {
          request_id: nextId++,
          item_name: item,
          category: cat,
          weight: Number(wt.toFixed(2)),
          status: "Submitted",
          recycler_id: recId
        };
        requests.push(record);
        renderTables(record.request_id);
        updateLogs(
          "POST /api/requests  →  201 Created (Simulated)",
          "INSERT INTO collection_requests (item_name, category, weight, status, recycler_id)\nVALUES ('" + escapeSql(item) + "', '" + escapeSql(cat) + "', " + record.weight + ", 'Submitted', " + recId + ");",
          { status: 201, simulated: true, message: "Request created in browser simulation", data: record }
        );
        postForm.reset();
      });
    }

    /* PUT Form */
    var putForm = document.getElementById("sim-put-form");
    if (putForm) {
      putForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var id = Number(putSelect.value);
        var newStatus = document.getElementById("sim-put-status").value;
        var target = requests.find(function (r) { return r.request_id === id; });
        if (!target) {
          updateLogs(
            "PUT /api/requests/" + (id || ":id") + "  →  404 Not Found (Simulated)",
            "-- No row matched request_id.",
            { status: 404, simulated: true, error: "Request not found" }
          );
          return;
        }
        target.status = newStatus;
        renderTables(target.request_id);
        updateLogs(
          "PUT /api/requests/" + id + "  →  200 OK (Simulated)",
          "UPDATE collection_requests\nSET status = '" + escapeSql(newStatus) + "'\nWHERE request_id = " + id + ";",
          { status: 200, simulated: true, message: "Status updated in browser simulation", data: target }
        );
      });
    }

    /* DELETE Form */
    var delForm = document.getElementById("sim-del-form");
    if (delForm) {
      delForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var id = Number(delSelect.value);
        var idx = requests.findIndex(function (r) { return r.request_id === id; });
        if (idx < 0) {
          updateLogs(
            "DELETE /api/requests/" + (id || ":id") + "  →  404 Not Found (Simulated)",
            "-- No row matched request_id.",
            { status: 404, simulated: true, error: "Request not found" }
          );
          return;
        }
        var removed = requests.splice(idx, 1)[0];
        renderTables();
        updateLogs(
          "DELETE /api/requests/" + id + "  →  200 OK (Simulated)",
          "DELETE FROM collection_requests\nWHERE request_id = " + id + ";",
          { status: 200, simulated: true, message: "Request deleted from browser simulation", deleted_id: removed.request_id }
        );
      });
    }

    /* Reset Button */
    var resetDbBtn = document.getElementById("sim-reset-db");
    if (resetDbBtn) {
      resetDbBtn.addEventListener("click", function () {
        requests = initialRequests.map(function (r) { return Object.assign({}, r); });
        nextId = 104;
        renderTables();
        updateLogs(
          "GET /api/requests  →  200 OK (Simulation Reset)",
          "SELECT * FROM collection_requests;",
          { status: 200, simulated: true, message: "Sample database reset", count: requests.length, data: requests }
        );
      });
    }

    renderTables();
    updateLogs(
      "GET /api/requests  →  200 OK (Simulated)",
      "SELECT request_id, item_name, category, weight, status, recycler_id FROM collection_requests;",
      { status: 200, simulated: true, count: requests.length, data: requests }
    );
  })();

  /* ------------------------------------------------------------------------
     4. MODULE 4 — React Concept Simulator (Implemented in Vanilla JS)
     ------------------------------------------------------------------------ */
  (function initReactConceptSimulator() {
    var lab = document.getElementById("rx-concept-lab");
    if (!lab) return;

    var tabBtns = lab.querySelectorAll("[data-rx-tab]");
    var views = lab.querySelectorAll("[data-rx-view]");
    var routeEl = document.getElementById("rx-route-display");

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = btn.getAttribute("data-rx-tab");
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        views.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-rx-view") !== v;
        });
        if (routeEl) {
          var paths = { card: "/recyclers", counter: "/ecopoints", status: "/requests/101" };
          routeEl.textContent = paths[v] || "/";
        }
      });
    });

    /* Tab 1: Reusable RecyclerCard Props Simulator */
    var presets = {
      greenloop: {
        name: "GreenLoop Recovery Hub",
        location: "Whitefield, Bengaluru",
        categories: "Laptops, Mobiles, Accessories",
        available: "Pickup & Drop-off"
      },
      safecell: {
        name: "SafeCell Collection Point",
        location: "Koramangala, Bengaluru",
        categories: "Batteries, Power Banks",
        available: "Drop-off Only"
      }
    };

    var pName = document.getElementById("rx-prop-name");
    var pLoc = document.getElementById("rx-prop-loc");
    var pCats = document.getElementById("rx-prop-cats");
    var pAvail = document.getElementById("rx-prop-avail");
    var prevName = document.getElementById("rx-card-name");
    var prevLoc = document.getElementById("rx-card-loc");
    var prevCats = document.getElementById("rx-card-cats");
    var prevAvail = document.getElementById("rx-card-avail");
    var propJsx = document.getElementById("rx-prop-jsx");

    function syncRecyclerCard() {
      var name = (pName && pName.value.trim()) || "Partner Facility";
      var loc = (pLoc && pLoc.value.trim()) || "Bengaluru";
      var catsRaw = (pCats && pCats.value.trim()) || "General E-Waste";
      var avail = (pAvail && pAvail.value) || "Drop-off Only";
      var cats = catsRaw.split(",").map(function (c) { return c.trim(); }).filter(Boolean);

      if (prevName) prevName.textContent = name;
      if (prevLoc) prevLoc.textContent = loc;
      if (prevAvail) prevAvail.textContent = avail;

      if (prevCats) {
        prevCats.textContent = "";
        cats.forEach(function (c) {
          var s = document.createElement("span");
          s.className = "mini-tag";
          s.textContent = c;
          prevCats.appendChild(s);
        });
      }

      if (propJsx) {
        var catArr = cats.map(function (c) { return '"' + c + '"'; }).join(", ");
        propJsx.textContent = "<RecyclerCard\n  name=\"" + name + "\"\n  location=\"" + loc + "\"\n  categories={[" + catArr + "]}\n  availability=\"" + avail + "\"\n/>";
      }
    }

    [pName, pLoc, pCats, pAvail].forEach(function (el) {
      if (el) el.addEventListener("input", syncRecyclerCard);
    });
    if (pAvail) pAvail.addEventListener("change", syncRecyclerCard);

    lab.querySelectorAll("[data-rx-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = presets[btn.getAttribute("data-rx-preset")];
        if (!d) return;
        pName.value = d.name;
        pLoc.value = d.location;
        pCats.value = d.categories;
        pAvail.value = d.available;
        syncRecyclerCard();
      });
    });
    syncRecyclerCard();

    /* Tab 2: EcoPointsCounter useState Simulator */
    var points = 0;
    var countEl = document.getElementById("rx-points-val");
    var stepSel = document.getElementById("rx-points-step");
    var stateCode = document.getElementById("rx-state-jsx");

    function syncCounter() {
      if (countEl) countEl.textContent = String(points);
      if (stateCode) stateCode.textContent = "const [points, setPoints] = useState(" + points + ");\n// Current rendered value: " + points + " sample EcoPoints";
    }

    lab.querySelectorAll("[data-rx-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-rx-action");
        var step = stepSel ? Number(stepSel.value) : 10;
        if (act === "add") points += step;
        else if (act === "sub") points = Math.max(0, points - step);
        else points = 0;
        syncCounter();
      });
    });
    syncCounter();

    /* Tab 3: RequestStatus Conditional Rendering Simulator */
    var statuses = ["Submitted", "Assigned", "Collected", "Completed"];
    var statusMessages = {
      Submitted: "Your disposal request has been recorded and is waiting for a recycler to accept it.",
      Assigned: "A recycling partner has accepted the request and scheduled the handover.",
      Collected: "The e-waste item has been picked up and is in transit to the facility.",
      Completed: "Recycling is marked complete after the facility logs the processed weight."
    };

    var stBadge = document.getElementById("rx-status-badge");
    var stMsg = document.getElementById("rx-status-msg");
    var stNodes = lab.querySelectorAll("[data-rx-node]");
    var stJsx = document.getElementById("rx-status-jsx");

    function setStatus(status) {
      var activeIdx = statuses.indexOf(status);
      if (activeIdx < 0) activeIdx = 0;

      if (stBadge) {
        stBadge.textContent = status;
        stBadge.className = "status-pill " + status.toLowerCase();
      }
      if (stMsg) {
        stMsg.textContent = statusMessages[status];
      }
      stNodes.forEach(function (node) {
        var nIdx = statuses.indexOf(node.getAttribute("data-rx-node"));
        node.classList.toggle("done", nIdx < activeIdx);
        node.classList.toggle("current", nIdx === activeIdx);
      });
      if (stJsx) {
        stJsx.textContent = "<RequestStatus status=\"" + status + "\" />\n\n// Conditional branch rendered:\n// " + (
          status === "Completed"
            ? "{status === \"Completed\" && <Badge text=\"Recycling Verified\" />}"
            : "{status === \"" + status + "\" && <p>\"" + statusMessages[status] + "\"</p>}"
        );
      }
    }

    lab.querySelectorAll("[data-rx-set-status]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStatus(btn.getAttribute("data-rx-set-status"));
      });
    });
    setStatus("Submitted");
  })();
})();
