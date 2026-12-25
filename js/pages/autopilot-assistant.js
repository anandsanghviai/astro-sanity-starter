// Moved from autopilot-assistant.html (inline script) for the Content Security Policy.
function runRAG() {
    document.getElementById('copilotOutput').innerHTML = `
      <div class="highlight">
        <b>✅ Recommendation:</b><br/>
        Not compliant with RBI grievance norms
      </div>
      <div class="text-white/80"><b class="text-white">📜 Regulation:</b><br/>Complaint must be acknowledged &amp; resolved before closure</div>
      <div class="text-white/80"><b class="text-white">⚠️ Risk:</b><br/>Escalation to Ombudsman</div>
      <div class="text-white/80"><b class="text-white">💡 Action:</b><br/>Add acknowledgement + extend SLA beyond 48h</div>
    `;

    document.getElementById('rbiCitations').innerHTML = `
      <div class="citation-card">
        <div class="flex justify-between items-center mb-1">
          <span class="text-xs font-medium text-sky-300">RBI Complaint Management System</span>
          <span class="text-xs text-white/50">Confidence: 91%</span>
        </div>
        <p class="text-white/80">Single window platform for complaint lodging</p>
        <div class="text-xs text-white/50 mt-1">Applies to: Complaint workflows</div>
        <a href="https://cms.rbi.org.in" target="_blank" rel="noopener noreferrer" class="text-sky-300 text-xs hover:underline">🔗 Open CMS</a>
      </div>
      <div class="citation-card">
        <div class="flex justify-between items-center mb-1">
          <span class="text-xs font-medium text-sky-300">RBI Ombudsman Scheme</span>
          <span class="text-xs text-white/50">Confidence: 94%</span>
        </div>
        <p class="text-white/80">Escalation allowed if complaint unresolved within ~30 days</p>
        <div class="text-xs text-white/50 mt-1">Applies to: SLA violations</div>
        <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" class="text-sky-300 text-xs hover:underline">🔗 View Scheme</a>
      </div>
    `;
  }

  function runUseCase(type) {
    const queryInput = document.getElementById('queryInput');
    const product = document.getElementById('productType');
    const workflow = document.getElementById('workflowType');
    let query = "";

    switch (type) {
      case 'predeploy':
        product.value = "Wallet"; workflow.value = "UPI Transactions";
        query = "Check if auto-refund workflow for failed UPI is RBI compliant"; break;
      case 'complaint':
        product.value = "NBFC"; workflow.value = "Complaint Handling";
        query = "Can complaints be auto-closed in 48 hours?"; break;
      case 'upi':
        product.value = "Wallet"; workflow.value = "UPI Transactions";
        query = "What are RBI rules for failed UPI transaction refunds?"; break;
      case 'dpdp':
        product.value = "Bank"; workflow.value = "KYC";
        query = "Is storing Aadhaar data compliant under DPDP?"; break;
      case 'audit':
        product.value = "NBFC"; workflow.value = "Complaint Handling";
        query = "Show compliance gaps in complaint handling system"; break;
    }

    queryInput.value = query;
    document.getElementById('copilot').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => runRAG(), 400);
  }

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-run-rag]'))) { runRAG(); return; }
  if ((el = event.target.closest('[data-use-case]'))) { runUseCase(el.dataset.useCase); return; }
});
