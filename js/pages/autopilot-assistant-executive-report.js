// Moved from autopilot-assistant-executive-report.html (inline script) for the Content Security Policy.
const recommendationsData = {
    fraud: [
      {step:"Immediate Containment", rec:"Hold suspicious transactions & flag for manual review.", ref:"ISO 42001 - 8.3"},
      {step:"Root Cause", rec:"Analyze transaction clusters, retrain anomaly detection models.", ref:"ISO 42001 - 6.1.2"},
      {step:"Regulatory", rec:"Report systemic anomalies to RBI CMS.", ref:"RBI Guidelines"}
    ],
    bias: [
      {step:"Audit Model", rec:"Check for feature bias and disparate impact.", ref:"ISO 42001 - 7.2"},
      {step:"Remediation", rec:"Adjust training dataset and monitor outputs.", ref:"ISO 42001 - 9.1"}
    ],
    complaints: [
      {step:"Investigate", rec:"Identify root causes of complaint cluster.", ref:"ISO 42001 - 8.3"},
      {step:"Preventive", rec:"Adjust workflow and AI monitoring KPIs.", ref:"ISO 42001 - 9.1"}
    ],
    model_drift: [
      {step:"Retrain", rec:"Update model with recent data to correct drift.", ref:"ISO 42001 - 6.1.2"},
      {step:"Monitor", rec:"Set continuous monitoring of model performance.", ref:"ISO 42001 - 9.1"}
    ],
    iso_gap: [
      {step:"Gap Analysis", rec:"Review governance and AI compliance policies.", ref:"ISO 42001 - 5.3"},
      {step:"Mitigation", rec:"Assign AI Risk Officer & update compliance registers.", ref:"ISO 42001 - 9.1"}
    ]
  };

  function showTriggerDetail(trigger){
    const section = document.getElementById('trigger-detail');
    const title = document.getElementById('trigger-title');
    const container = document.getElementById('trigger-recommendations');
    section.classList.remove('hidden');
    title.innerText = "🔎 Details: " + trigger.replace("_"," ").toUpperCase();
    let html = "<table class='min-w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden'><thead><tr class='bg-slate-100 dark:bg-slate-800'><th class='px-4 py-2'>Step</th><th class='px-4 py-2'>Recommendation</th><th class='px-4 py-2'>Reference</th></tr></thead><tbody class='divide-y divide-slate-200 dark:divide-slate-700'>";
    recommendationsData[trigger].forEach(r=>{
      html+=`<tr><td class='px-4 py-2'>${r.step}</td><td class='px-4 py-2'>${r.rec}</td><td class='px-4 py-2'>${r.ref}</td></tr>`;
    });
    html+="</tbody></table>";
    container.innerHTML = html;
  }

  function hideTriggerDetail(){
    document.getElementById('trigger-detail').classList.add('hidden');
  }

  function addBubble(output, text, tone){
    const row = document.createElement('div');
    const bubble = document.createElement('div');
    bubble.className = "bubble px-4 py-2 rounded-lg text-slate-900 dark:text-slate-100 " + tone;
    bubble.textContent = text;
    row.appendChild(bubble);
    output.appendChild(row);
  }

  function sendChat(){
    const input = document.getElementById('chat-input');
    const output = document.getElementById('chat-output');
    const question = input.value.trim();
    if(question==="") return;
    addBubble(output, "You: " + question, "bg-blue-100 dark:bg-blue-800");
    // Simulate AI response
    addBubble(output, "Co-Pilot (simulated reply): select an alert above to see its recommended steps and references.", "bg-slate-200 dark:bg-slate-800");
    input.value = "";
  }

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-trigger-detail]'))) { showTriggerDetail(el.dataset.triggerDetail); return; }
  if ((el = event.target.closest('[data-hide-trigger-detail]'))) { hideTriggerDetail(); return; }
  if ((el = event.target.closest('[data-send-chat]'))) { sendChat(); return; }
});
