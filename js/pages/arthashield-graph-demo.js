// Moved from arthashield-graph-js/index.html (inline script) for the Content Security Policy.
var levelStyle = {
      risk:  { ring: 'ring-rose-200 dark:ring-rose-500/30',   dot: '#e11d48', tag: 'Risk' },
      watch: { ring: 'ring-amber-200 dark:ring-amber-500/30', dot: '#f59e0b', tag: 'Watch' },
      info:  { ring: 'ring-blue-200 dark:ring-blue-500/30',   dot: '#2563eb', tag: 'Info' }
    };
    var currentScenario = '', currentSegs = [];
    var segColor = { rrb:'#0891b2', ucb:'#7c3aed', nbfc:'#e11d48', fintech:'#2563eb' };
    var segLabel = { rrb:'RRB', ucb:'UCB', nbfc:'NBFC', fintech:'Fintech' };
    function segChips(segs) {
      return (segs || []).map(function (s) {
        return '<span class="text-[9px] font-semibold px-1.5 py-0.5 rounded-full" style="background:' + segColor[s] + '1a;color:' + segColor[s] + '">' + segLabel[s] + '</span>';
      }).join(' ');
    }

    var modeler = new ArthaShieldGraph({ container: '#canvas', onChange: refresh });

    // Palette
    var palette = document.getElementById('palette');
    Object.keys(ArthaShieldGraph.ENTITY_TYPES).forEach(function (type) {
      var meta = ArthaShieldGraph.ENTITY_TYPES[type];
      var b = document.createElement('button');
      b.className = 'flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] font-medium hover:bg-slate-100 dark:hover:bg-slate-700/60 text-left w-40';
      b.innerHTML = '<span style="width:9px;height:9px;border-radius:50%;background:' + meta.color + '"></span>' + type;
      b.onclick = function () { modeler.addNode(type); };
      palette.appendChild(b);
    });

    // Examples menu
    var exMenu = document.getElementById('exMenu');
    ARTHASHIELD_EXAMPLES.forEach(function (ex, i) {
      var a = document.createElement('button');
      a.className = 'block w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700/60 border-b border-slate-100 dark:border-slate-700 last:border-0';
      a.innerHTML = '<div class="text-sm font-semibold">' + ex.name + '</div>' +
                    '<div class="text-xs text-slate-500 dark:text-slate-400 mb-1.5">' + ex.blurb + '</div>' +
                    '<div class="flex flex-wrap gap-1">' + segChips(ex.segs) + '</div>';
      a.onclick = function () { load(ex); exMenu.classList.add('hidden'); };
      exMenu.appendChild(a);
    });
    document.getElementById('exBtn').onclick = function (e) { e.stopPropagation(); exMenu.classList.toggle('hidden'); };
    document.addEventListener('click', function () { exMenu.classList.add('hidden'); });

    // Toolbar
    document.getElementById('btnArrange').onclick = function () { modeler.autoLayout(); };
    document.getElementById('btnFit').onclick = function () { modeler.fit(); };
    document.getElementById('btnIn').onclick = function () { modeler.zoomIn(); };
    document.getElementById('btnOut').onclick = function () { modeler.zoomOut(); };
    document.getElementById('btnExport').onclick = function () {
      var blob = new Blob([JSON.stringify(modeler.getGraph(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'arthashield-graph.json'; a.click(); URL.revokeObjectURL(a.href);
    };
    document.getElementById('btnPanel').onclick = function () {
      document.getElementById('panel').classList.toggle('hidden');
    };

    function load(ex) {
      currentScenario = ex.blurb;
      currentSegs = ex.segs || [];
      modeler.loadGraph(JSON.parse(JSON.stringify(ex.graph)));
    }

    function refresh(graph) {
      var r = ArthaShieldIntelligence.analyze(graph), m = r.metrics;
      document.getElementById('scenario').innerHTML =
        (currentScenario ? '<div class="mb-1.5">' + currentScenario + '</div>' : '') +
        '<div class="flex flex-wrap gap-1">' + segChips(currentSegs) + '</div>';
      document.getElementById('metrics').innerHTML =
        tile(m.entities, 'entities') + tile(m.relationships, 'links') + tile(m.connected, 'connected');
      var box = document.getElementById('insights');
      box.innerHTML = r.insights.length ? r.insights.map(function (ins) {
        var s = levelStyle[ins.level];
        return '<div class="rounded-xl p-3.5 ring-1 ' + s.ring + ' bg-white/70 dark:bg-slate-800/50">' +
          '<div class="flex items-center gap-2 mb-1"><span style="width:8px;height:8px;border-radius:50%;background:' + s.dot + '"></span>' +
          '<span class="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">' + s.tag + '</span></div>' +
          '<p class="text-sm font-semibold mb-1.5">' + ins.title + '</p>' +
          '<p class="text-xs text-slate-500 dark:text-slate-400 mb-1"><b class="text-slate-600 dark:text-slate-300">Why:</b> ' + ins.why + '</p>' +
          '<p class="text-xs text-slate-500 dark:text-slate-400"><b class="text-slate-600 dark:text-slate-300">Next step:</b> ' + ins.action + '</p></div>';
      }).join('') : '<p class="text-sm text-slate-400">Add entities and connect them to generate insights.</p>';
    }
    function tile(v, l) {
      return '<div class="bg-white/60 dark:bg-slate-800/50 rounded-xl py-2">' +
        '<div class="text-xl font-extrabold bg-gradient-to-tr from-blue-600 to-indigo-600 bg-clip-text text-transparent">' + v + '</div>' +
        '<div class="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">' + l + '</div></div>';
    }

    load(ARTHASHIELD_EXAMPLES[0]);
