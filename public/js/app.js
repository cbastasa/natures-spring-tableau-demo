(function () {
  const D = window.NS, Ch = window.Charts, C = Ch.C;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const peso = v => '₱' + v.toLocaleString('en-PH', { maximumFractionDigits: 1, minimumFractionDigits: v < 10 ? 2 : 0 });
  const pct = v => (+v).toFixed(1) + '%';
  const L = v => v.toFixed(1) + 'M L';
  const fillOct = { Luzon: 94.6, Visayas: 86.8, Mindanao: 93.1, All: 91.9 };
  const stSeries = [93.8, 93.8, 93.7, 93.8, 93.7, 93.7, 93.6, 93.6, 93.5, 93.4];
  const IMG = { tab: 'assets/logos/tableau.png', slack: 'assets/img/slack-mark.png', ns: 'assets/img/ns-logo.png', sf: 'assets/logos/salesforce.png' };
  const PEOPLE = {
    marco: { n: 'Marco Villanueva', i: 'MV', c: '#0176D3' },
    joy: { n: 'Joy Dela Cruz', i: 'JD', c: '#06A59A' },
    paolo: { n: 'Paolo Cruz', i: 'PC', c: '#8402AD' },
    dist: { n: 'Rina Gomez · Central Visayas Supply', i: 'RG', c: '#DA9F01' },
    pulse: { n: 'Tableau Pulse', img: IMG.tab, app: true },
    agent: { n: 'Tableau Agent', img: IMG.tab, app: true },
    afx: { n: 'Agentforce', img: IMG.sf, app: true }
  };

  let toastT;
  function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

  /* ---------------- Navigation ---------------- */
  let current = 'intro';
  function go(sec) {
    current = sec;
    $$('.section').forEach(s => s.classList.toggle('active', s.id === 'sec-' + sec));
    $$('.nav-links button[data-go]').forEach(b => b.classList.toggle('active', b.dataset.go === sec));
    window.scrollTo(0, 0);
    if (sec === 'demo') renderScene(sceneIdx);
    if (sec === 'outcome') renderOutcome();
    updateNotes();
    history.replaceState(null, '', '#' + sec + (sec === 'demo' ? '-' + (sceneIdx + 1) : ''));
  }
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });

  /* ---------------- Intro ---------------- */
  $('#heroSpark').innerHTML = Ch.spark(D.fillRate.slice(0, 10), { w: 220, h: 44, color: C.pink });
  $('#arch').innerHTML = `
    <div class="arch-col"><h5>Systems of record</h5>
      <div class="arch-n"><img src="${IMG.sf}" alt=""/>Salesforce CRM<small>Accounts, distributors, orders</small></div>
      <div class="arch-n"><b class="mono">ERP</b>ERP<small>Production, stock, freight</small></div>
      <div class="arch-n"><b class="mono">DMS</b>Distributor sell-out<small>Sell-in / sell-out feeds</small></div></div>
    <div class="arch-arrow">›</div>
    <div class="arch-col core"><h5>Data 360 + Tableau Semantics</h5>
      <div class="arch-n big"><img src="${IMG.tab}" alt=""/>Governed Sales &amp; Supply model<small>Certified metrics · business Knowledge · row-level security</small></div>
      <div class="chips center"><span class="chip ok">✓ Revenue</span><span class="chip ok">✓ Sell-through %</span><span class="chip ok">✓ Fill Rate</span><span class="chip ok">✓ Output vs Plan</span><span class="chip ok">✓ Cost per Litre</span></div></div>
    <div class="arch-arrow">›</div>
    <div class="arch-col"><h5>Experiences</h5>
      <div class="arch-n"><img src="${IMG.tab}" alt=""/>Tableau Pulse<small>Proactive metric alerts</small></div>
      <div class="arch-n"><img src="${IMG.tab}" alt=""/>Tableau Agent and Concierge<small>Ask in plain language</small></div>
      <div class="arch-n"><img src="${IMG.tab}" alt=""/>Tableau Next and Desktop<small>Dashboards and deep analysis</small></div>
      <div class="arch-n slk"><img src="${IMG.slack}" alt=""/>Slack<small>Where Nature's Spring acts</small></div></div>`;

  /* ---------------- Team ---------------- */
  const cast = [
    { p: 'marco', role: 'Regional Sales Manager · Visayas', loc: 'Cebu City', quote: '"I hear about supply problems from my distributors before I see them in a report."', uses: ['Pulse in Slack', 'Tableau Agent', 'Tableau Next'] },
    { p: 'joy', role: 'Plant & Supply Manager', loc: 'Cebu Plant, Mandaue', quote: '"Downtime data sits in the plant. Sales never sees it in time."', uses: ['Slack', 'Pulse goals'] },
    { p: 'paolo', role: 'BI Analyst', loc: 'Head Office, Manila', quote: '"I spend Mondays rebuilding the same numbers for five different people."', uses: ['Tableau Desktop', 'Tableau Agent', 'Tableau Semantics'] }
  ];
  $('#cast').innerHTML = cast.map(c => { const P = PEOPLE[c.p]; return `
    <div class="person"><div class="av xl" style="background:${P.c}">${P.i}</div><h4>${P.n}</h4><p class="role">${c.role}</p><p class="muted sm">${c.loc}</p>
    <p class="quote">${c.quote}</p><div class="chips center">${c.uses.map(u => `<span class="chip">${u}</span>`).join('')}</div></div>`; }).join('');

  /* ---------------- Scenes ---------------- */
  const scenes = [
    { time: '7:30 AM', title: 'Pulse finds the problem first', sub: 'Before his first coffee, Marco gets a Tableau Pulse digest in Slack.', prods: ['Tableau Pulse', 'Slack'], who: 'marco', render: scenePulse,
      notes: ['Marco does not have to open a dashboard. Pulse watches the certified metrics he follows and sends him a digest in Slack.', 'Point out the "Unusual change" flag. Pulse detected that the fill rate has fallen three months in a row and is now below the 95% target.', 'Click "Why did this happen?". Pulse uses AI to rank the drivers, and Cebu Plant comes out on top.', 'Key message: insight comes to the user, not the other way round.'] },
    { time: '7:45 AM', title: 'Ask Tableau Agent, right in Slack', sub: 'Marco asks follow-up questions in plain English in the #visayas-sales thread.', prods: ['Tableau Agent', 'Agentforce in Slack'], who: 'marco', render: sceneAgent,
      notes: ['Tableau Agent answers in the thread with charts, using the same governed metrics as Pulse.', 'Click each suggested question, or type your own (try "freight cost" or "distributors").', 'Every answer shows its sources, including which certified metrics it used. That is how trust is built.', 'Key message: anyone can do analysis, with no SQL and no waiting for the BI team.'] },
    { time: '8:15 AM', title: 'Explore in Tableau Next', sub: 'Marco opens the Command Center dashboard on Tableau Next, built on Data 360.', prods: ['Tableau Next', 'Data 360'], who: 'marco', render: sceneNext,
      notes: ['This is Tableau Next, analytics that runs natively on the Salesforce platform.', 'Click Visayas on the map or the filter chips. Every tile, the map and the charts filter together.', 'Visayas has the lowest sell-through and the lowest fill rate, depends on Cebu Plant, and carries the costliest freight routes.', 'Key message: one click from a Slack alert to a governed, interactive dashboard.'] },
    { time: '8:40 AM', title: 'Ask Concierge anything', sub: 'Marco uses Concierge to ask questions the dashboard does not answer yet, and saves the answers.', prods: ['Tableau Next Concierge'], who: 'marco', render: sceneConcierge,
      notes: ['Concierge is natural-language Q&A inside Tableau Next.', 'Ask a question. Concierge shows the chart, a written summary and "How I got this": the exact metric, dimension and filters from the semantic model.', 'Click "Save to dashboard" to show that ad-hoc answers can become shared assets.', 'Key message: self-service you can explain and audit.'] },
    { time: '9:00 AM', title: 'Trusted by design: Tableau Semantics and Knowledge', sub: 'Why every answer matches: one governed definition of every metric, plus business context.', prods: ['Tableau Semantics', 'Knowledge'], who: 'paolo', render: sceneSemantics,
      notes: ['This is what sits underneath everything we have shown.', 'Pick a metric. It has one definition, one formula, an owner and synonyms ("ST", "sell thru"), and it is used by Pulse, Agent, Concierge, Next and Desktop.', 'Use the Grounding toggle to compare an AI answer without the semantic layer and Knowledge against one grounded in them.', 'Key message: AI is only as good as the context it is grounded in.'] },
    { time: '10:00 AM', title: 'Paolo goes deep in Tableau Desktop', sub: 'The analyst refines the NaturesSpring workbook with Tableau Agent, then publishes it.', prods: ['Tableau Desktop', 'Tableau Agent'], who: 'paolo', render: sceneDesktop,
      notes: ['These are Nature\'s Spring\'s real dashboards: Executive Overview, Channel Performance, and Plant and Supply.', 'Tableau Agent in authoring helps Paolo work faster. Ask it to fix the scorecard number format, create a freight-premium calculation, or add the target line.', 'Then publish as a certified data source, which feeds the same semantic layer that Pulse and Concierge use.', 'Key message: analysts stay in flow, and governance comes built in.'] },
    { time: '11:00 AM', title: 'Act in Slack, close the loop', sub: 'Marco brings Joy, Paolo and the distributor together. Agentforce turns the insight into actions.', prods: ['Slack', 'Agentforce', 'Tableau Pulse'], who: 'marco', render: sceneAct,
      notes: ['The insight does not stop at a chart. Marco shares the finding in #visayas-supply-war-room.', 'Agentforce recommends four actions. Click each one: rebalance stock, alert the distributor through Slack Connect, escalate to the plant, and set a Pulse goal.', 'Joy replies with the root cause. The team agrees on the fix in minutes, not days.', 'Then go to Outcome to show the November recovery in the real data.'] }
  ];
  let sceneIdx = 0;

  function renderStepper() {
    $('#stepper').innerHTML = `<p class="eyebrow">Monday, 3 Nov 2025</p>` + scenes.map((s, i) => `
      <button class="step ${i === sceneIdx ? 'on' : ''} ${i < sceneIdx ? 'done' : ''}" data-i="${i}"><span class="step-n">${i + 1}</span><span><small>${s.time}</small><b>${s.title}</b></span></button>`).join('');
    $$('.step', $('#stepper')).forEach(b => b.addEventListener('click', () => renderScene(+b.dataset.i)));
  }
  function renderScene(i) {
    sceneIdx = Math.max(0, Math.min(scenes.length - 1, i));
    const s = scenes[sceneIdx];
    $('#stageTime').textContent = `Scene ${sceneIdx + 1} of ${scenes.length} · ${s.time}`;
    $('#stageTitle').textContent = s.title; $('#stageSub').textContent = s.sub;
    $('#stageProd').innerHTML = s.prods.map(p => `<span class="chip prod">${p}</span>`).join('');
    $('#prevBtn').disabled = sceneIdx === 0;
    $('#nextBtn').textContent = sceneIdx === scenes.length - 1 ? 'See the outcome ›' : 'Next ›';
    renderStepper();
    const st = $('#stage'); st.innerHTML = ''; st.className = 'stage fade-in';
    s.render(st);
    updateNotes();
    if (current === 'demo') history.replaceState(null, '', '#demo-' + (sceneIdx + 1));
  }
  $('#prevBtn').onclick = () => renderScene(sceneIdx - 1);
  $('#nextBtn').onclick = () => sceneIdx === scenes.length - 1 ? go('outcome') : renderScene(sceneIdx + 1);

  /* ---------- shared UI ---------- */
  function avatar(p, size = '') { const P = PEOPLE[p]; return P.img ? `<img class="av img ${size}" src="${P.img}" alt=""/>` : `<div class="av ${size}" style="background:${P.c}">${P.i}</div>`; }
  function msgHTML(p, body, time = '') { const P = PEOPLE[p]; return `<div class="msg">${avatar(p)}<div class="msg-b"><div class="msg-h"><b>${P.n}</b>${P.app ? '<span class="app">APP</span>' : ''}<span class="t">${time}</span></div>${body}</div></div>`; }
  async function post(list, p, body, time, opts = {}) {
    const ty = document.createElement('div'); ty.className = 'msg typing'; ty.innerHTML = `${avatar(p)}<div class="msg-b"><div class="dots"><i></i><i></i><i></i></div></div>`;
    if (opts.typing !== false) { list.appendChild(ty); list.scrollTop = list.scrollHeight; await sleep(opts.delay || 900); ty.remove(); }
    const w = document.createElement('div'); w.innerHTML = msgHTML(p, body, time); const m = w.firstElementChild; m.classList.add('pop'); list.appendChild(m);
    if (opts.after) opts.after(m);
    list.scrollTop = list.scrollHeight; return m;
  }
  function slackShell(o) {
    const ch = ['visayas-sales', 'visayas-supply-war-room', 'cebu-plant-ops', 'exec-pulse', 'general'];
    return `<div class="slack">
      <div class="sl-side"><div class="sl-ws"><img src="${IMG.ns}" alt=""/><b>Nature's Spring</b></div>
        <div class="sl-sec">Channels</div>${ch.map(c => `<div class="sl-it ${o.active === '#' + c ? 'on' : ''}"># ${c}</div>`).join('')}
        <div class="sl-sec">Direct messages</div>
        <div class="sl-it ${o.active === 'pulse' ? 'on' : ''}"><img src="${IMG.tab}" alt=""/>Tableau Pulse</div>
        <div class="sl-it"><span class="dot-on"></span>Joy Dela Cruz</div><div class="sl-it"><span class="dot-on"></span>Paolo Cruz</div>
        <div class="sl-sec">Apps</div><div class="sl-it"><img src="${IMG.tab}" alt=""/>Tableau</div><div class="sl-it"><img src="${IMG.sf}" alt=""/>Agentforce</div></div>
      <div class="sl-main"><div class="sl-top"><b>${o.title}</b><span>${o.meta || ''}</span></div>
        <div class="sl-msgs" id="slMsgs"></div>
        ${o.chips ? `<div class="sugg" id="sugg"></div>` : ''}
        <form class="sl-comp" id="slComp"><input id="slIn" placeholder="${o.placeholder || 'Message'}" autocomplete="off"/><button type="submit">➤</button></form>
      </div></div>`;
  }
  function nextShell(inner, tab) {
    return `<div class="tnext">
      <div class="tn-top"><div class="tn-l"><span class="waffle">⋮⋮⋮</span><img src="${IMG.tab}" alt=""/><b>Tableau Next</b><span class="tn-ws">Nature's Spring · Sales &amp; Supply</span></div>
        <div class="tn-tabs"><span class="${tab === 'dash' ? 'on' : ''}">Command Center</span><span class="${tab === 'conc' ? 'on' : ''}">Concierge</span><span class="${tab === 'sem' ? 'on' : ''}">Semantic Model</span><span>Metrics</span></div>
        <div class="tn-r"><span class="av sm" style="background:${PEOPLE.marco.c}">MV</span></div></div>
      ${inner}</div>`;
  }
  function answerBlock(a) {
    return `<div class="ans">${a.text}${a.chart ? '<div class="ans-chart"></div>' : ''}${a.src ? `<div class="src"><img src="${IMG.tab}" alt=""/>Grounded in <b>Governed Sales &amp; Supply</b> · ${a.src}</div>` : ''}</div>`;
  }
  function match(lib, q) {
    const t = q.toLowerCase(); let best = null, bs = 0;
    lib.forEach(x => { const s = x.k.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0); if (s > bs) { bs = s; best = x; } });
    return best;
  }

  /* ---------- Scene 1: Pulse in Slack ---------- */
  function scenePulse(st) {
    st.innerHTML = slackShell({ active: 'pulse', title: 'Tableau Pulse', meta: 'App · Your metrics digest', placeholder: 'Message Tableau Pulse' });
    const list = $('#slMsgs', st);
    const cards = [
      { k: 'Fill Rate', s: 'All depots · Oct 2025', v: '91.9%', d: '▼ 1.3 pts vs Sep', dn: true, sp: D.fillRate.slice(0, 10), tag: 'Unusual change · below 95% target', col: C.pink },
      { k: 'Sell-through %', s: 'Visayas depots · Oct 2025', v: '93.4%', d: '▼ 0.2 pts · lowest island group', dn: true, sp: stSeries, tag: 'Below the 93.5% review threshold', col: C.pink },
      { k: 'Output vs Plan %', s: 'Cebu Plant · YTD', v: '89.9%', d: 'Lowest of 5 plants', dn: true, sp: [94.1, 93.6, 93.2, 92.8, 92.1, 91.6, 91.0, 90.4, 90.1, 89.9], col: C.amber },
      { k: 'Revenue', s: 'National · Oct 2025', v: '₱347M', d: '▲ 3.0% vs Sep · YTD ₱3,843M', dn: false, sp: D.revenueByMonth.slice(0, 10), col: C.teal }
    ];
    const body = `<p>Good morning, Marco. Here's your Monday digest. <b>2 metrics changed unusually</b> since last week.</p>
      <div class="pulse-grid">${cards.map(c => `<div class="pcard ${c.tag ? 'alert' : ''}"><div class="pc-k">${c.k}</div><div class="pc-s">${c.s}</div><div class="pc-v">${c.v}</div><div class="pc-d ${c.dn ? 'down' : 'up'}">${c.d}</div>${Ch.spark(c.sp, { w: 150, h: 34, color: c.col })}${c.tag ? `<div class="pc-tag">${c.tag}</div>` : ''}</div>`).join('')}</div>
      <div class="btnrow"><button class="sbtn primary" id="whyBtn">Why did this happen?</button><button class="sbtn" id="askBtn">Ask Tableau Agent</button><button class="sbtn" id="openBtn">Open in Tableau Next ↗</button></div>`;
    (async () => {
      await sleep(250);
      await post(list, 'pulse', body, '7:30 AM', { delay: 700, after: m => {
        $('#whyBtn', m).onclick = async e => {
          e.target.disabled = true;
          await post(list, 'pulse', `<div class="insight"><div class="ins-h"><span class="spark-ic">✦</span> AI insight summary · Fill Rate</div>
            <p>Fill rate fell for the <b>3rd month in a row</b> to <b>91.9%</b>, below the 95% target. Visayas depots account for most of the drop.</p>
            <div class="ins-chart" id="insChart"></div>
            <ul class="drivers"><li><b>Top driver: Cebu Plant.</b> Output is at 89.9% of plan, with <b>1,208 h</b> unplanned downtime (20% more than the next plant).</li>
            <li><b>Knock-on effect:</b> Visayas depots are topped up via inter-island routes costing <b>₱2.13–2.23/L</b>, compared with ₱1.35–1.38/L for urban routes.</li>
            <li><b>Seasonality:</b> Typhoon season (Aug–Oct) disrupts RoRo shipping.</li></ul>
            <div class="btnrow"><button class="sbtn" id="followBtn">Follow "Fill Rate · Visayas"</button><button class="sbtn primary" id="askBtn2">Ask a follow-up ›</button></div></div>`, '7:31 AM', { delay: 1300, after: m2 => {
              Ch.hbar($('#insChart', m2), { items: [{ label: 'Luzon', value: fillOct.Luzon, color: C.luzon }, { label: 'Mindanao', value: fillOct.Mindanao, color: C.mindanao }, { label: 'Visayas', value: fillOct.Visayas, color: C.pink, hot: true }], min: 80, max: 100, fmt: pct });
              $('#followBtn', m2).onclick = ev => { ev.target.textContent = '✓ Following'; ev.target.disabled = true; toast('You\'ll get Pulse alerts for <b>Fill Rate · Visayas</b> in Slack'); };
              $('#askBtn2', m2).onclick = () => renderScene(1);
            } });
        };
        $('#askBtn', m).onclick = () => renderScene(1);
        $('#openBtn', m).onclick = () => renderScene(2);
      } });
    })();
    $('#slComp', st).onsubmit = e => { e.preventDefault(); const v = $('#slIn', st).value.trim(); if (!v) return; $('#slIn', st).value = ''; post(list, 'marco', `<p>${v.replace(/</g, '&lt;')}</p>`, 'now', { typing: false }).then(() => post(list, 'pulse', '<p>To ask questions, mention <b>@Tableau Agent</b> in any channel, or click <b>Ask Tableau Agent</b> above.</p>', 'now')); };
  }

  /* ---------- Scene 2: Tableau Agent in Slack ---------- */
  const agentLib = [
    { q: 'Why is our fill rate down?', k: ['why', 'fill', 'down', 'drop', 'service'], a: { text: `<p>National fill rate fell to <b>91.9%</b> in October, the third straight monthly decline and below the 95% target. Visayas depots are at <b>86.8%</b>, compared with 94.6% in Luzon and 93.1% in Mindanao.</p><p>The main driver is <b>Cebu Plant</b>, which supplies most Visayas depots.</p>`, chart: el => Ch.line(el, { labels: D.months.slice(0, 10), series: [{ values: D.fillRate.slice(0, 10), color: C.blue, area: true }], target: 95, yMin: 88, yMax: 100, fmt: v => v.toFixed(1) + '%', highlight: [7, 8, 9], h: 220 }), src: 'Metric: Fill Rate · Jan–Oct 2025' } },
    { q: 'Which plant is behind plan?', k: ['plant', 'plan', 'output', 'downtime', 'cebu', 'production'], a: { text: `<p><b>Cebu Plant</b> is furthest behind, at <b>89.9%</b> of plan, with the most unplanned downtime: <b>1,208 hours</b>. Bulacan (95.1%) and Laguna (94.0%) have spare capacity.</p>`, chart: el => Ch.hbar(el, { items: D.plants.slice().sort((a, b) => b.output - a.output).map(p => ({ label: p.name, value: p.output, color: p.name.startsWith('Cebu') ? C.pink : C.navy, hot: p.name.startsWith('Cebu') })), min: 80, max: 100, fmt: pct }), src: 'Metrics: Output vs Plan % · Downtime Hours' } },
    { q: 'What is it costing us in freight?', k: ['cost', 'freight', 'delivery', 'route', 'litre', 'peso', 'money'], a: { text: `<p>Visayas <b>inter-island routes</b> are the 5 costliest in the network at <b>₱2.13–2.23 per litre</b>. Urban routes in the same cities cost ₱1.35–1.38. That is a premium of up to <b>₱0.88/L (+65%)</b> for every litre that can't come from Cebu Plant.</p>`, chart: el => Ch.hbar(el, { items: D.routes.slice(0, 8).map(r => ({ label: r.name, value: r.cost, color: r.name.includes('Inter') ? C.pink : C.blue })), max: 2.5, fmt: v => '₱' + v.toFixed(2) }), src: 'Metric: Delivery Cost per Litre · by Route' } },
    { q: 'Which distributors should I call?', k: ['distributor', 'call', 'who', 'partner', 'sell-through', 'sell through', 'st'], a: { text: `<p>Three distributors are below the <b>93.5%</b> sell-through review threshold: <b>Metro Aqua (92.6%)</b>, <b>Central Visayas Supply (93.2%)</b> and Mindanao Fresh (93.4%). In your region, start with <b>Central Visayas Supply</b> (₱554.4M revenue, 26.8M L sell-in).</p>`, chart: el => Ch.hbar(el, { items: D.distributors.slice().sort((a, b) => a.st - b.st).map(d => ({ label: d.name, value: d.st, color: d.st < 93.5 ? C.pink : C.teal, hot: d.name.startsWith('Central') })), min: 90, max: 95.5, fmt: pct }), src: 'Metric: Sell-through % · by Distributor' } }
  ];
  function sceneAgent(st) {
    st.innerHTML = slackShell({ active: '#visayas-sales', title: '# visayas-sales', meta: '12 members · Sales team for Cebu, Panay, Negros and Leyte', chips: true, placeholder: 'Ask @Tableau Agent a question…' });
    const list = $('#slMsgs', st), sugg = $('#sugg', st);
    list.innerHTML = msgHTML('pulse', `<div class="mini-pulse"><b>Pulse alert shared by Marco</b> · Fill Rate 91.9% ▼ 1.3 pts (unusual change)</div>`, '7:44 AM');
    const asked = new Set();
    function chips() { sugg.innerHTML = agentLib.filter(x => !asked.has(x.q)).map(x => `<button class="chip-btn">${x.q}</button>`).join('') || '<span class="muted sm">All questions asked. Try typing your own, or click Next.</span>'; $$('.chip-btn', sugg).forEach(b => b.onclick = () => ask(b.textContent)); }
    let busy = false;
    async function ask(q) {
      if (busy) return; busy = true;
      const item = agentLib.find(x => x.q === q) || match(agentLib, q);
      if (item) asked.add(item.q); chips();
      await post(list, 'marco', `<p><span class="mention">@Tableau Agent</span> ${q.replace(/</g, '&lt;')}</p>`, 'now', { typing: false });
      const a = item ? item.a : { text: '<p>I can answer questions about <b>revenue, sell-through, fill rate, plant output, downtime, delivery cost and distributors</b> from the governed Sales &amp; Supply model. Try one of the suggestions below.</p>' };
      await post(list, 'agent', answerBlock(a), 'now', { delay: 1500, after: m => { if (a.chart) a.chart($('.ans-chart', m)); } });
      busy = false;
    }
    chips();
    $('#slComp', st).onsubmit = e => { e.preventDefault(); const v = $('#slIn', st).value.trim(); if (v) { $('#slIn', st).value = ''; ask(v); } };
  }

  /* ---------- Scene 3: Tableau Next dashboard ---------- */
  function sceneNext(st) {
    let filt = 'All';
    st.innerHTML = nextShell(`<div class="tn-body"><div class="tn-dh"><div><h4>Nature's Spring Command Center</h4><p class="muted sm">FY 2025 · Certified data source: Governed Sales &amp; Supply · Refreshed 6:00 AM</p></div>
      <div class="seg" id="seg">${['All', 'Luzon', 'Visayas', 'Mindanao'].map(x => `<button data-f="${x}" class="${x === 'All' ? 'on' : ''}">${x}</button>`).join('')}</div>
      <button class="sbtn primary" id="concBtn">✦ Ask Concierge</button></div>
      <div class="tn-kpis" id="tnK"></div>
      <div class="tn-grid">
        <div class="tile map-tile"><h5>Revenue by depot</h5><p class="muted xs">Bubble = revenue · colour = island group · click to filter</p><div id="tnMap"></div></div>
        <div class="tile"><h5>Month-over-month revenue (₱M)</h5><div id="tnRev"></div><h5 style="margin-top:14px">Depot sell-through</h5><div id="tnDep" class="scroll"></div></div>
        <div class="tile"><h5>Output vs plan by plant</h5><div id="tnPl"></div><h5 style="margin-top:14px">Delivery cost per litre</h5><div id="tnRt" class="scroll"></div></div>
      </div></div>`, 'dash');
    function draw() {
      const deps = D.depots.filter(d => filt === 'All' || d.island === filt);
      const rev = deps.reduce((s, d) => s + d.rev, 0), revAll = D.depots.reduce((s, d) => s + d.rev, 0);
      const vol = filt === 'All' ? 208.4 : 208.4 * rev / revAll;
      const stv = filt === 'All' ? 93.6 : deps.reduce((s, d) => s + d.st, 0) / deps.length;
      const k = [
        { k: 'Revenue', v: filt === 'All' ? '₱4,673.9M' : peso(rev) + 'M', d: '▲ 7.2% MoM', up: true, sp: D.revenueByMonth },
        { k: 'Volume · Sell-out', v: vol.toFixed(1) + 'M L', d: '▲ 6.9% MoM', up: true, sp: D.revenueByMonth.map(v => v * .045) },
        { k: 'Sell-through %', v: pct(stv), d: stv < 93.5 ? '▼ Below 93.5% threshold' : '▼ 0.2 pts', up: false, sp: stSeries },
        { k: 'Fill Rate · Oct', v: pct(fillOct[filt]), d: fillOct[filt] < 95 ? '▼ Below 95% target' : '▲ On target', up: fillOct[filt] >= 95, sp: D.fillRate.slice(0, 10) }
      ];
      $('#tnK', st).innerHTML = k.map(x => `<div class="tkpi ${x.up ? '' : 'bad'}"><div class="tk-k">${x.k}</div><div class="tk-v">${x.v}</div><div class="tk-d">${x.d}</div>${Ch.spark(x.sp, { w: 110, h: 28, color: x.up ? C.teal : C.pink })}</div>`).join('');
      Ch.map($('#tnMap', st), { depots: D.depots, filter: filt, onClick: isl => setF(filt === isl ? 'All' : isl), labels: [{ t: 'LUZON', lat: 17.6, lon: 121.9 }, { t: 'VISAYAS', lat: 11.9, lon: 123.2 }, { t: 'MINDANAO', lat: 8.0, lon: 123.3 }], hot: filt === 'Visayas' ? deps.map(d => d.name) : [] });
      Ch.line($('#tnRev', st), { labels: D.months.map(m => m[0]), series: [{ values: D.revenueByMonth.map(v => filt === 'All' ? v : v * rev / revAll), color: C.blue, area: true }], fmt: v => Math.round(v), h: 180 });
      Ch.hbar($('#tnDep', st), { items: deps.slice().sort((a, b) => a.st - b.st).map(d => ({ label: d.name.replace(' Depot', ''), value: d.st, color: C[d.island.toLowerCase()], hot: d.st < 93.5 })), min: 92, max: 94.2, fmt: pct });
      Ch.hbar($('#tnPl', st), { items: D.plants.filter(p => filt === 'All' || p.island === filt).map(p => ({ label: p.name.replace(' Plant', ''), value: p.output, color: p.output < 90 ? C.pink : C.navy, hot: p.output < 90 })), min: 80, max: 100, fmt: pct });
      Ch.hbar($('#tnRt', st), { items: D.routes.filter(r => filt === 'All' || r.island === filt).map(r => ({ label: r.name, value: r.cost, color: r.name.includes('Inter') ? C.pink : C.blue })), max: 2.5, fmt: v => '₱' + v.toFixed(2) });
    }
    function setF(f) { filt = f; $$('#seg button', st).forEach(b => b.classList.toggle('on', b.dataset.f === f)); draw(); if (f === 'Visayas') toast('Filtered to <b>Visayas</b>: lowest sell-through and fill rate, and the costliest routes'); }
    $$('#seg button', st).forEach(b => b.onclick = () => setF(b.dataset.f));
    $('#concBtn', st).onclick = () => renderScene(3);
    draw();
  }

  /* ---------- Scene 4: Concierge ---------- */
  const concLib = [
    { q: 'Show fill rate by month against the 95% target', k: ['fill', 'month', 'target', 'trend'], sem: { m: 'Fill Rate', d: 'Month', f: 'Year = 2025', v: 'Line + target reference' },
      a: { text: '<p>Fill rate stayed between 96.6% and 96.9% through July, then fell for three months to a low of <b>91.9% in October</b>. That is <b>3.1 points below</b> the 95% target. August to October overlaps with typhoon season and the Cebu Plant downtime.</p>', chart: el => Ch.line(el, { labels: D.months.slice(0, 10), series: [{ values: D.fillRate.slice(0, 10), color: C.blue, area: true }], target: 95, yMin: 88, yMax: 100, fmt: v => v.toFixed(1) + '%', showValues: true, highlight: [7, 8, 9], band: [7, 9] }) } },
    { q: 'Which delivery routes cost the most per litre?', k: ['route', 'cost', 'freight', 'delivery', 'litre'], sem: { m: 'Delivery Cost per Litre', d: 'Route', f: 'Top 10 · Descending', v: 'Bar' },
      a: { text: '<p>The five costliest routes are all <b>Visayas inter-island</b> routes, led by <b>Mandaue Inter-Island at ₱2.23/L</b>. The costliest Mindanao provincial route is ₱1.65/L, and urban Visayas routes are ₱1.35–1.38/L.</p>', chart: el => Ch.hbar(el, { items: D.routes.slice(0, 10).map(r => ({ label: r.name, value: r.cost, color: r.name.includes('Inter') ? C.pink : C.blue })), max: 2.5, fmt: v => '₱' + v.toFixed(2) }) } },
    { q: 'Compare sell-in vs sell-out by channel', k: ['channel', 'sell-in', 'sell in', 'sell-out', 'sell out', 'sari'], sem: { m: 'Sell-in Volume, Volume – Sell-out', d: 'Channel', f: 'FY 2025', v: 'Paired bar' },
      a: { text: '<p><b>Sari-sari stores</b> are the largest channel (66.3M L sell-in, 63.9M L sell-out). <b>HoReCa</b> has the widest gap: 89.6% sell-through, which suggests stock building up in hotels and restaurants.</p>', chart: el => Ch.pairbar(el, { items: D.channels.map(c => ({ label: c.name, a: c.sellIn, b: c.sellOut })), aLabel: 'Sell-in (M L)', bLabel: 'Sell-out (M L)', fmt: v => v.toFixed(1) + 'M' }) } },
    { q: 'Which distributors are below 93.5% sell-through?', k: ['distributor', 'below', 'sell-through', 'threshold', 'partner'], sem: { m: 'Sell-through %', d: 'Distributor', f: 'Sell-through % < 93.5', v: 'Bar · highlighted' },
      a: { text: '<p>Three of six distributors are below the review threshold: <b>Metro Aqua Distributors (92.6%)</b>, <b>Central Visayas Supply (93.2%)</b> and <b>Mindanao Fresh Distribution (93.4%)</b>. Together they account for ₱1,934.3M of revenue.</p>', chart: el => Ch.hbar(el, { items: D.distributors.slice().sort((a, b) => a.st - b.st).map(d => ({ label: d.name, value: d.st, color: d.st < 93.5 ? C.pink : C.teal })), min: 90, max: 95.5, fmt: pct }) } }
  ];
  function sceneConcierge(st) {
    st.innerHTML = nextShell(`<div class="conc"><div class="conc-main"><div class="conc-hello"><span class="spark-ic big">✦</span><h4>Hi Marco, what would you like to know?</h4><p class="muted sm">Concierge answers from the certified <b>Governed Sales &amp; Supply</b> semantic model.</p></div>
      <div class="conc-out" id="cOut"></div>
      <div class="conc-sugg" id="cSugg"></div>
      <form class="conc-in" id="cForm"><span class="spark-ic">✦</span><input id="cIn" placeholder="Ask a question about your data…" autocomplete="off"/><button class="sbtn primary">Ask</button></form></div>
      <aside class="conc-side"><h5>How I got this</h5><div id="cSem" class="muted sm">Ask a question to see the semantic query behind the answer.</div></aside></div>`, 'conc');
    const out = $('#cOut', st);
    $('#cSugg', st).innerHTML = concLib.map(x => `<button class="chip-btn">${x.q}</button>`).join('');
    $$('#cSugg .chip-btn', st).forEach(b => b.onclick = () => ask(b.textContent));
    async function ask(q) {
      const item = concLib.find(x => x.q === q) || match(concLib, q);
      $('.conc-hello', st).style.display = 'none';
      out.innerHTML = `<div class="cq">${q.replace(/</g, '&lt;')}</div><div class="thinking"><div class="dots"><i></i><i></i><i></i></div> Finding metrics in the semantic model…</div>`;
      await sleep(1200);
      if (!item) { out.innerHTML = `<div class="cq">${q.replace(/</g, '&lt;')}</div><div class="ca"><p>I couldn't map that to a certified metric. Try asking about fill rate, routes, channels or distributors.</p></div>`; return; }
      out.innerHTML = `<div class="cq">${q.replace(/</g, '&lt;')}</div><div class="ca"><div class="ca-chart"></div>${item.a.text}<div class="btnrow"><button class="sbtn" id="saveBtn">+ Save to dashboard</button><button class="sbtn" id="shareBtn">Share to Slack</button><button class="sbtn" id="followM">Follow metric in Pulse</button></div></div>`;
      item.a.chart($('.ca-chart', out));
      $('#cSem', st).innerHTML = `<div class="sem-q"><div><span>Metric</span><b>${item.sem.m}</b><em class="chip ok">✓ Certified</em></div><div><span>Dimension</span><b>${item.sem.d}</b></div><div><span>Filter</span><b>${item.sem.f}</b></div><div><span>Visual</span><b>${item.sem.v}</b></div><div><span>Source</span><b>Governed Sales &amp; Supply</b></div><div><span>Security</span><b>Row-level: Marco sees all regions</b></div></div>`;
      $('#saveBtn', out).onclick = e => { e.target.textContent = '✓ Saved to Command Center'; toast('Visualization saved to <b>Command Center</b>'); };
      $('#shareBtn', out).onclick = e => { e.target.textContent = '✓ Shared to #visayas-sales'; toast('Shared to <b>#visayas-sales</b> in Slack'); };
      $('#followM', out).onclick = e => { e.target.textContent = '✓ Following'; toast(`Pulse will alert you about <b>${item.sem.m}</b>`); };
    }
    $('#cForm', st).onsubmit = e => { e.preventDefault(); const v = $('#cIn', st).value.trim(); if (v) { $('#cIn', st).value = ''; ask(v); } };
  }

  /* ---------- Scene 5: Semantics & Knowledge ---------- */
  function sceneSemantics(st) {
    let sel = 'st', grounded = true;
    st.innerHTML = nextShell(`<div class="sem"><aside class="sem-list"><h5>Governed Sales &amp; Supply</h5><p class="muted xs">Semantic model · 7 certified metrics · 5 Knowledge articles</p><div id="mList"></div></aside>
      <div class="sem-detail" id="mDet"></div>
      <aside class="sem-know"><div class="ground"><div class="gr-h"><b>Grounding test</b><label class="sw"><input type="checkbox" id="grT" checked/><span></span></label><span id="grL">Grounded</span></div>
        <p class="muted xs">Question: "Why is ST down in Visayas?"</p><div id="grA"></div></div><h5 style="margin-top:8px">Knowledge · business context</h5><div id="kList"></div></aside></div>`, 'sem');
    const used = ['Tableau Pulse', 'Tableau Agent', 'Concierge', 'Command Center', 'NaturesSpring.twbx'];
    function draw() {
      $('#mList', st).innerHTML = D.metrics.map(m => `<button class="mi ${m.id === sel ? 'on' : ''}" data-id="${m.id}"><span class="mi-u">${m.unit}</span><span>${m.name}</span><em>✓</em></button>`).join('');
      $$('.mi', st).forEach(b => b.onclick = () => { sel = b.dataset.id; draw(); });
      const m = D.metrics.find(x => x.id === sel);
      $('#mDet', st).innerHTML = `<div class="md-h"><h4>${m.name}</h4><span class="chip ok">✓ Certified</span>${m.target ? `<span class="chip">Target ${m.target}</span>` : ''}</div>
        <p>${m.desc}</p>
        <div class="kv"><div><span>Formula</span><code>${m.formula}</code></div><div><span>Owner</span><b>${m.owner}</b></div><div><span>Grain</span><b>${m.grain}</b></div>
        <div><span>Synonyms</span><b>${m.synonyms.map(s => `<em class="chip">${s}</em>`).join(' ')}</b></div></div>
        <h5>Used by. One definition everywhere.</h5><div class="usedby">${used.map(u => `<div class="ub"><img src="${u.includes('Slack') ? IMG.slack : IMG.tab}" alt=""/>${u}</div>`).join('')}</div>
        <div class="lineage"><span>ERP + DMS feeds</span>›<span>Data 360 DMOs</span>›<span class="on">${m.name}</span>›<span>Pulse · Agent · Next · Desktop</span></div>`;
    }
    $('#kList', st).innerHTML = D.knowledge.map(k => `<div class="kn"><b>${k.t}</b><p>${k.d}</p></div>`).join('');
    function ground() {
      $('#grL', st).textContent = grounded ? 'Grounded' : 'Not grounded';
      $('#grA', st).innerHTML = grounded
        ? `<div class="gr-a good"><b>With semantics and Knowledge</b><p>"ST" is <b>Sell-through %</b> (certified). Visayas is at <b>93.4%</b>, below the 93.5% review threshold. The likely cause is Cebu Plant downtime (1,208 h): fill rate drops, and depots are replenished via costly inter-island routes. The impact was worst in Aug–Oct (typhoon season).</p></div>`
        : `<div class="gr-a bad"><b>Without a semantic layer</b><p>I found 4 columns containing "ST": <i>ST_CODE, STATUS, STORE_TYPE, ST_PCT_V2</i>. Average ST_PCT_V2 for region "VIS" is 0.934. I can't tell why it changed.</p></div>`;
    }
    $('#grT', st).onchange = e => { grounded = e.target.checked; ground(); };
    draw(); ground();
  }

  /* ---------- Scene 6: Desktop + Agent ---------- */
  function sceneDesktop(st) {
    const tabs = ['Executive Overview', 'Channel Performance', 'Plant and Supply'];
    let tab = 0;
    st.innerHTML = `<div class="desk"><div class="dk-title"><span class="tl"><i></i><i></i><i></i></span>Tableau Desktop · NaturesSpring.twbx<span class="dk-pub" id="pubState">Local draft</span></div>
      <div class="dk-tool"><span>File</span><span>Data</span><span>Worksheet</span><span>Dashboard</span><span>Story</span><span>Analysis</span><span>Server</span><span class="dk-ag on">✦ Tableau Agent</span></div>
      <div class="dk-body"><div class="dk-canvas"><div class="dk-img" id="dkImg"></div></div>
      <aside class="dk-agent"><div class="dka-h"><img src="${IMG.tab}" alt=""/><b>Tableau Agent</b><span class="muted xs">Authoring assistant</span></div><div class="dka-msgs" id="dkMsgs"><div class="dka-m bot">Hi Paolo. I can build calculations and visualizations, fix formatting, and explain fields in this workbook. What do you need?</div></div><div class="dka-sugg" id="dkSugg"></div></aside></div>
      <div class="dk-tabs" id="dkTabs"></div></div>`;
    function drawTabs() {
      $('#dkTabs', st).innerHTML = `<span class="ds">Data Source</span>` + tabs.map((t, i) => `<button class="${i === tab ? 'on' : ''}" data-i="${i}">${t}</button>`).join('');
      $$('#dkTabs button', st).forEach(b => b.onclick = () => { tab = +b.dataset.i; drawTabs(); drawImg(); });
    }
    const overlays = {};
    function drawImg() {
      $('#dkImg', st).innerHTML = `<img src="assets/dash/${encodeURIComponent(tabs[tab])}.png" alt="${tabs[tab]}"/>${(overlays[tab] || []).join('')}`;
    }
    const msgs = $('#dkMsgs', st);
    const add = (cls, html) => { const d = document.createElement('div'); d.className = 'dka-m ' + cls; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; };
    const lib = [
      { q: 'Fix the revenue number format on the distributor scorecard', tab: 1, run: () => { overlays[1] = [['₱554.4M',25],['₱771.0M',38.2],['₱608.9M',51],['₱363.9M',65],['₱1,396.5M',78],['₱979.1M',90.7]].map(([v,t]) => `<div class="ov ov-fix" style="left:61.2%;top:${t - 2.3}%;width:9.6%;height:4.6%"><span>${v}</span></div>`); return `I found a double-scaled format on <b>Revenue (PHP)</b>: the values were already in millions, and a "M" suffix scaled them again.<div class="ba"><div><small>Before</small><code>₱554,433,298.8M</code></div><div><small>After</small><code>₱554.4M</code></div></div>I applied <code>₱#,##0.0,,"M"</code> to Revenue and the same fix to the volume columns.`; } },
      { q: 'Create a calc for the inter-island freight premium', tab: 2, run: () => `Here's a new calculated field, <b>Inter-Island Premium (₱/L)</b>:<pre>[Delivery Cost per Litre]\n - { FIXED [City] :\n     MIN(IF CONTAINS([Route],"Urban")\n         THEN [Delivery Cost per Litre] END) }</pre>Result: Mandaue <b>₱0.88</b>, Tacloban <b>₱0.77</b>, Bacolod <b>₱0.78</b> per litre. I added it to the tooltip on <i>Delivery cost per litre by route</i>.` },
      { q: 'Highlight the months below the 95% fill-rate target', tab: 2, run: () => { overlays[2] = [`<div class="ov ov-band" style="left:31%;top:62.5%;width:10%;height:8%"><span>Below target · Aug–Oct</span></div>`]; return 'Done. I added a <b>95% target reference line</b> to <i>Fill rate by month</i> and highlighted <b>Aug–Oct (94.7%, 93.2%, 91.9%)</b> in red.'; } },
      { q: 'Publish as a certified data source to Tableau Next', tab: null, run: async d => {
          d.innerHTML = 'Publishing to <b>Tableau Next · Sales &amp; Supply</b>…<div class="prog"><i></i></div>'; await sleep(1800);
          $('#pubState', st).textContent = '✓ Published · Certified'; $('#pubState', st).classList.add('ok');
          return '✓ Published <b>Governed Sales &amp; Supply</b> as a <b>certified</b> data source. The new <i>Inter-Island Premium</i> field is now in the semantic model. <b>Pulse, Tableau Agent and Concierge</b> can use it straight away.'; } }
    ];
    const done = new Set();
    function chips() { $('#dkSugg', st).innerHTML = lib.filter(x => !done.has(x.q)).map(x => `<button class="chip-btn">${x.q}</button>`).join(''); $$('#dkSugg .chip-btn', st).forEach(b => b.onclick = () => run(lib.find(x => x.q === b.textContent))); }
    async function run(x) {
      done.add(x.q); chips(); add('me', x.q);
      if (x.tab != null) { tab = x.tab; drawTabs(); drawImg(); }
      const d = add('bot', '<div class="dots"><i></i><i></i><i></i></div>'); await sleep(1100);
      d.innerHTML = await x.run(d); if (x.tab != null) drawImg(); msgs.scrollTop = msgs.scrollHeight;
    }
    drawTabs(); drawImg(); chips();
  }

  /* ---------- Scene 7: Act in Slack ---------- */
  function sceneAct(st) {
    st.innerHTML = slackShell({ active: '#visayas-supply-war-room', title: '# visayas-supply-war-room', meta: 'Marco, Joy, Paolo + Central Visayas Supply (Slack Connect)', placeholder: 'Message #visayas-supply-war-room' });
    const list = $('#slMsgs', st);
    const acts = [
      { id: 'a1', t: 'Rebalance 1.2M L from Bulacan & Laguna to Cebu depots', run: async () => { await post(list, 'afx', '<p>✓ Draft stock transfer <b>TO-2025-1103</b> created in ERP: <b>1.2M L</b> from Bulacan and Laguna (spare capacity at 95.1% and 94.0% of plan) to Cebu North and Cebu South depots. ETA Thursday, 6 Nov via Batangas–Cebu RoRo. <a>Approve in Salesforce ›</a></p>', '11:04 AM'); } },
      { id: 'a2', t: 'Alert Central Visayas Supply (Slack Connect)', run: async () => { await post(list, 'afx', '<p>✓ Sent to <b>Rina Gomez (Central Visayas Supply)</b>: replenishment ETA, a temporary allocation for sari-sari accounts, and their sell-through (93.2%) against the 93.5% threshold.</p>', '11:05 AM'); await post(list, 'dist', '<p>Thanks Marco! We\'ll hold HoReCa orders for 3 days and prioritise sari-sari routes in Mandaue and Talisay.</p>', '11:07 AM', { delay: 1400 }); } },
      { id: 'a3', t: 'Escalate Cebu Plant downtime to Joy', run: async () => { await post(list, 'afx', '<p>✓ Escalated to <span class="mention">@Joy Dela Cruz</span> with a Pulse snapshot: Cebu Plant output at 89.9% of plan, 1,208 h unplanned downtime.</p>', '11:08 AM'); await post(list, 'joy', '<p>On it. Most of the downtime is from the <b>Line 3 filler</b>. Parts arrived Friday, and I\'ve booked a 12-hour maintenance window on Wednesday night. We should be back above 94% of plan next week.</p>', '11:10 AM', { delay: 1600 }); } },
      { id: 'a4', t: 'Set a Pulse goal: Visayas fill rate ≥ 95%', run: async () => { await post(list, 'pulse', `<div class="goal"><div class="pc-k">Goal created · Fill Rate (Visayas)</div><div class="goal-bar"><i style="width:${(86.8 / 95 * 100).toFixed(0)}%"></i><b style="left:100%"></b></div><div class="goal-l"><span>Now 86.8%</span><span>Goal ≥ 95% by 30 Nov</span></div><p class="muted xs">Followers: Marco, Joy, Paolo · alerts post to #visayas-supply-war-room</p></div>`, '11:11 AM'); } }
    ];
    (async () => {
      await post(list, 'marco', '<p>Team, Pulse flagged that Visayas fill rate is at <b>86.8%</b>. Tableau Agent traced it to <b>Cebu Plant downtime</b>, and it\'s pushing stock onto the ₱2.23/L inter-island routes. <span class="mention">@Joy Dela Cruz</span> <span class="mention">@Paolo Cruz</span> <span class="mention">@Agentforce</span> what can we do today?</p>', '11:02 AM', { delay: 500 });
      await post(list, 'afx', `<p>Based on the governed Sales &amp; Supply data, here are 4 recommended actions:</p><div class="actions">${acts.map(a => `<button class="act" data-id="${a.id}"><span class="ck"></span>${a.t}</button>`).join('')}</div>`, '11:03 AM', { delay: 1500, after: m => {
        $$('.act', m).forEach(b => b.onclick = async () => {
          if (b.classList.contains('done') || b.classList.contains('busy')) return;
          b.classList.add('busy'); await acts.find(a => a.id === b.dataset.id).run(); b.classList.remove('busy'); b.classList.add('done');
          if ($$('.act.done', m).length === acts.length) { await post(list, 'paolo', '<p>Nice. I\'ve published the new <b>Inter-Island Premium</b> metric, so we can track the freight savings in Pulse too.</p>', '11:14 AM', { delay: 1200 }); toast('All actions complete. Click <b>See the outcome ›</b>'); }
        });
      } });
    })();
    $('#slComp', st).onsubmit = e => { e.preventDefault(); const v = $('#slIn', st).value.trim(); if (v) { $('#slIn', st).value = ''; post(list, 'marco', `<p>${v.replace(/</g, '&lt;')}</p>`, 'now', { typing: false }); } };
  }

  /* ---------------- Outcome ---------------- */
  let outDone = false;
  function renderOutcome() {
    $('#outcomeKpis').innerHTML = [
      { k: 'Fill rate · Nov', v: '96.8%', d: '▲ 4.9 pts vs Oct · back above target', up: true },
      { k: 'Revenue · Nov', v: '₱402M', d: '▲ 15.9% vs Oct', up: true },
      { k: 'FY 2025 revenue', v: '₱4,673.9M', d: '▲ 7.2% Dec vs Nov', up: true },
      { k: 'Time to root cause', v: '~4 hrs', d: 'from Pulse alert to agreed action (illustrative)', up: true }
    ].map(x => `<div class="kpi"><div class="kpi-v">${x.v}</div><div class="kpi-k">${x.k}</div><div class="kpi-d up">${x.d}</div></div>`).join('');
    Ch.line($('#outcomeFill'), { labels: D.months, series: [{ values: D.fillRate, color: C.blue, area: true }], target: 95, yMin: 88, yMax: 100, fmt: v => v.toFixed(1) + '%', showValues: true, highlight: [7, 8, 9], band: [7, 9] });
    Ch.line($('#outcomeRev'), { labels: D.months, series: [{ values: D.revenueByMonth, color: C.navy, area: true }], yMin: 250, yMax: 500, fmt: v => Math.round(v), showValues: true });
    if (outDone) return; outDone = true;
    $('#pillars').innerHTML = [
      ['Tableau Pulse', 'Spotted the change before anyone asked, and sent it to Slack.'],
      ['Tableau Agent', 'Explained the drivers in plain language, right in the thread.'],
      ['Tableau Next and Concierge', 'Interactive, governed analysis on Data 360, with ad-hoc Q&A.'],
      ['Tableau Semantics and Knowledge', 'One definition of every metric, plus business context that grounds the AI.'],
      ['Tableau Desktop', 'Deep authoring with an AI assistant, published as certified data.'],
      ['Slack + Agentforce', 'Turned insight into coordinated action with plant and distributor.']
    ].map(p => `<div class="pillar"><img src="${p[0].startsWith('Slack') ? IMG.slack : IMG.tab}" alt=""/><h5>${p[0]}</h5><p>${p[1]}</p></div>`).join('');
  }

  /* ---------------- More use cases ---------------- */
  const uc = [
    ['Executive Pulse digest', 'Leadership', 'Every Monday the leadership team gets revenue, volume, sell-through and fill rate in #exec-pulse, with AI summaries of what changed and why.', ['Pulse', 'Slack']],
    ['Distributor stock review', 'Commercial', 'When a distributor drops below 93.5% sell-through, Agentforce opens a review, shares the scorecard over Slack Connect, and tracks the agreed actions.', ['Pulse', 'Agentforce', 'Slack Connect']],
    ['Cost-to-serve and route optimisation', 'Logistics', 'Concierge compares inter-island and provincial routes. The Inter-Island Premium metric tracks the savings from producing locally.', ['Concierge', 'Semantics']],
    ['Summer peak planning (Mar–May)', 'Demand planning', 'Tableau Next forecasts demand by channel and depot before the hot-dry season. Pulse watches actuals against the plan.', ['Tableau Next', 'Pulse']],
    ['Typhoon-season supply risk', 'Supply chain', 'Knowledge captures typhoon-season rules. Tableau Agent flags depots at risk and suggests where to pre-position stock.', ['Tableau Agent', 'Knowledge']],
    ['Sari-sari outlet coverage', 'Field sales', 'Reps ask Tableau Agent in Slack which outlets in their route have declining sell-out, before every visit.', ['Tableau Agent', 'Slack', 'Sales Cloud']]
  ];
  $('#usecases').innerHTML = uc.map((u, i) => `<div class="uc" data-i="${i}"><p class="eyebrow">${u[1]}</p><h4>${u[0]}</h4><p class="uc-d">${u[2]}</p><div class="chips">${u[3].map(c => `<span class="chip">${c}</span>`).join('')}</div></div>`).join('');

  /* ---------------- Team timeline ---------------- */
  $('#timeline').innerHTML = scenes.map((s, i) => `<button class="tl-i" data-i="${i}"><span class="tl-t">${s.time}</span><span class="tl-dot"></span><b>${s.title}</b><small>${s.prods.join(' · ')}</small></button>`).join('');
  $$('.tl-i').forEach(b => b.onclick = () => { sceneIdx = +b.dataset.i; go('demo'); });

  /* ---------------- Notes & keys ---------------- */
  const sectionNotes = {
    intro: ['Open by saying that Nature\'s Spring already has great dashboards. The opportunity is to get trusted insight to people where they work, before they ask for it.', 'Walk through the architecture: systems of record, then Data 360 and Tableau Semantics, then Pulse, Agent, Next and Desktop, then Slack.'],
    team: ['Introduce Marco, Joy and Paolo. Each of them has a real pain point today.', 'Use the timeline: everything happens in a single morning.'],
    outcome: ['This is the real data from the dashboards: fill rate recovered to 96.8% in November and revenue grew 15.9%.', 'Recap the six capabilities, and stress that they all run on one semantic layer.'],
    more: ['Ask the customer which of these moments matters most to them, and use it to plan the next workshop.']
  };
  function updateNotes() {
    const n = current === 'demo' ? scenes[sceneIdx].notes : (sectionNotes[current] || []);
    $('#notesBody').innerHTML = `<p class="eyebrow">${current === 'demo' ? 'Scene ' + (sceneIdx + 1) + ' · ' + scenes[sceneIdx].title : current}</p><ol>${n.map(x => `<li>${x}</li>`).join('')}</ol>`;
  }
  const toggleNotes = () => $('#notes').classList.toggle('open');
  $('#notesToggle').onclick = toggleNotes; $('#notesClose').onclick = toggleNotes;
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'n' || e.key === 'N') toggleNotes();
    if (current === 'demo') { if (e.key === 'ArrowRight') $('#nextBtn').click(); if (e.key === 'ArrowLeft') renderScene(sceneIdx - 1); }
  });

  /* deep links */
  const h = location.hash.slice(1);
  if (h.startsWith('demo-')) { sceneIdx = (+h.split('-')[1] || 1) - 1; go('demo'); }
  else if (['intro', 'team', 'demo', 'outcome', 'more'].includes(h)) go(h);
  else updateNotes();
})();
