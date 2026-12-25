// Moved from agentic-use-cases.html (inline script) for the Content Security Policy.
const USE_CASES = [
    { t: "Autonomous KYC & Re-KYC Agent", segs: ["rrb","ucb","nbfc","fintech"],
      d: "Collects and verifies onboarding documents, tracks Re-KYC expiries, and drafts enhanced due-diligence packs for high-risk customers.",
      act: "Flags an expiring KYC → drafts the refresh request → routes for officer approval." },
    { t: "Complaint Resolution Agent", segs: ["rrb","ucb","nbfc","fintech"],
      d: "Triages grievances, classifies root cause, drafts responses and tracks RBI / ombudsman SLA timelines end to end.",
      act: "Clusters repeat complaints → drafts a reply → escalates the systemic issue." },
    { t: "AML & Transaction Monitoring Agent", segs: ["ucb","nbfc","fintech"],
      d: "Watches transaction patterns across accounts and counterparties, builds alert narratives, and prepares STR / CTR drafts.",
      act: "Detects an unusual flow → assembles the case narrative → proposes an STR." },
    { t: "Credit Underwriting Copilot", segs: ["rrb","ucb","nbfc"],
      d: "Assembles borrower context, runs cash-flow and bureau analysis, and drafts an explainable credit memo with rationale.",
      act: "Gathers the borrower's graph → drafts the memo → surfaces the risk flags." },
    { t: "Collections & Early-Warning Agent", segs: ["rrb","ucb","nbfc"],
      d: "Predicts delinquency, sequences borrower outreach across channels, and proposes restructuring or settlement options.",
      act: "Predicts a likely default → sequences outreach → drafts a restructuring plan." },
    { t: "Regulatory Reporting Agent", segs: ["rrb","ucb","nbfc"],
      d: "Compiles RBI returns (priority-sector, NPA, CRAR), reconciles source data, and flags anomalies before filing.",
      act: "Assembles the return → reconciles the numbers → flags a variance for review." },
    { t: "Fraud Investigation Agent", segs: ["ucb","nbfc","fintech"],
      d: "Links accounts, devices and counterparties into a case, builds the network view, and recommends containment actions.",
      act: "Links a shared counterparty → maps the ring → recommends account holds." },
    { t: "Vernacular Customer-Service Agent", segs: ["rrb","ucb","fintech"],
      d: "Handles customer queries in regional languages over chat and voice, resolves routine requests and escalates the rest.",
      act: "Answers in the local language → resolves the query → escalates edge cases." },
    { t: "Loan Origination Agent", segs: ["nbfc","fintech","rrb"],
      d: "Guides applicants through the journey, collects and validates documents, runs eligibility checks and orchestrates disbursement.",
      act: "Validates documents → checks eligibility → triggers the disbursement workflow." },
    { t: "Reconciliation & Settlement Agent", segs: ["ucb","nbfc","fintech"],
      d: "Matches payment and settlement records across rails, flags breaks and exceptions, and drafts resolutions for finance ops.",
      act: "Matches the ledgers → flags a settlement break → drafts the fix for approval." }
  ];

  const segColor = { rrb: "#0891b2", ucb: "#7c3aed", nbfc: "#e11d48", fintech: "#2563eb" };
  const segLabel = { rrb: "RRB", ucb: "UCB", nbfc: "NBFC", fintech: "Fintech" };
  const grid = document.getElementById('grid');

  function render(filter) {
    grid.innerHTML = '';
    let shown = 0;
    USE_CASES.forEach((u, i) => {
      if (filter !== 'all' && !u.segs.includes(filter)) return;
      shown++;
      const chips = u.segs.map(s =>
        `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full" style="background:${segColor[s]}1a;color:${segColor[s]}">${segLabel[s]}</span>`
      ).join('');
      grid.insertAdjacentHTML('beforeend',
        `<article class="surface rounded-2xl p-6 flex flex-col fade-up in-view">
           <div class="flex items-start gap-4 mb-3">
             <div class="text-2xl font-extrabold text-gradient w-8 shrink-0">${String(i + 1).padStart(2, '0')}</div>
             <h3 class="font-bold text-lg leading-tight">${u.t}</h3>
           </div>
           <p class="text-sm muted mb-4">${u.d}</p>
           <div class="mt-auto pt-4 border-t hairline">
             <p class="text-xs mb-3"><b class="accent">Agent loop:</b> <span class="muted">${u.act}</span></p>
             <div class="flex flex-wrap gap-1.5">${chips}</div>
           </div>
         </article>`);
    });
    document.getElementById('empty').classList.toggle('hidden', shown > 0);
  }

  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.getAttribute('data-seg'));
    });
  });
  render('all');
