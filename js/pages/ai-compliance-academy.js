// Moved from ai-compliance-academy.html (inline script) for the Content Security Policy.
const chatContainer = document.getElementById("chatContainer");
    const userInput = document.getElementById("userInput");
    const sendBtn = document.getElementById("sendBtn");
    const topics = document.querySelectorAll(".topic-btn");

    const aiResponses = {
      fairness: "Fairness ensures your AI treats all demographic groups equitably. We assess data representativeness, outcome balance, and disparate impact tests — powered by ArthaShield’s fairness scanner.",
      bias: "Bias evaluation detects hidden skew in your model’s logic. Using AIF360 and Fairlearn, our tools visualize how features influence outcomes, helping you mitigate bias before launch.",
      regulations: "ArthaShield maps your model’s data flows and decisions against global standards like GDPR, CCPA, RBI, and EU AI Act. Full compliance reporting and audit logs are built in.",
      explainability: "We integrate LIME and SHAP explainers so each prediction is interpretable. Regulators and internal teams can trace 'why' a model made a decision — ensuring transparency and trust."
    };

    function addMessage(text, sender = "ai") {
      const bubble = document.createElement("div");
      bubble.classList.add("chat-bubble", sender);
      bubble.innerHTML = text;
      chatContainer.appendChild(bubble);
      chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    }

    function handleInput(value) {
      const msg = value.trim().toLowerCase();
      if (!msg) return;
      addMessage(value, "user");
      userInput.value = "";

      let response = "I can help you explore fairness, bias, regulations, and explainability in AI deployment.";
      if (msg.includes("fairness")) response = aiResponses.fairness;
      else if (msg.includes("bias")) response = aiResponses.bias;
      else if (msg.includes("regul")) response = aiResponses.regulations;
      else if (msg.includes("explain")) response = aiResponses.explainability;
      else if (msg.includes("help")) response = "Try asking about Fairness, Bias, Regulations, or Explainability.";

      setTimeout(() => addMessage(response), 700);
    }

    sendBtn.addEventListener("click", () => handleInput(userInput.value));
    userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") handleInput(userInput.value); });
    topics.forEach(btn => btn.addEventListener("click", () => handleInput(btn.textContent)));

    // Theme toggle

    document.getElementById("themeToggle").addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
    });
	
	  const content = {
    systems: `
      <div class="p-6 rounded-2xl glass dark:glass-dark shadow-lg">
        <h3 class="font-semibold text-lg mb-2">Credit Scoring Model</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Last audited: 5 days ago</p>
        <div class="flex justify-between text-sm"><span>Fairness</span><span class="text-green-500 font-semibold">92%</span></div>
        <div class="flex justify-between text-sm"><span>Explainability</span><span class="text-yellow-500 font-semibold">76%</span></div>
        <div class="flex justify-between text-sm"><span>Compliance Coverage</span><span class="text-blue-500 font-semibold">88%</span></div>
      </div>
      <div class="p-6 rounded-2xl glass dark:glass-dark shadow-lg">
        <h3 class="font-semibold text-lg mb-2">Loan Eligibility Classifier</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Last audited: 10 days ago</p>
        <div class="flex justify-between text-sm"><span>Fairness</span><span class="text-red-500 font-semibold">68%</span></div>
        <div class="flex justify-between text-sm"><span>Explainability</span><span class="text-green-500 font-semibold">90%</span></div>
        <div class="flex justify-between text-sm"><span>Compliance Coverage</span><span class="text-yellow-500 font-semibold">70%</span></div>
      </div>
      <div class="p-6 rounded-2xl glass dark:glass-dark shadow-lg">
        <h3 class="font-semibold text-lg mb-2">Chatbot Feedback Analyzer</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-2">Last audited: 2 days ago</p>
        <div class="flex justify-between text-sm"><span>Fairness</span><span class="text-green-500 font-semibold">95%</span></div>
        <div class="flex justify-between text-sm"><span>Explainability</span><span class="text-green-500 font-semibold">89%</span></div>
        <div class="flex justify-between text-sm"><span>Compliance Coverage</span><span class="text-blue-500 font-semibold">92%</span></div>
      </div>
    `,
    risk: `
      <div class="p-6 rounded-2xl glass dark:glass-dark shadow-lg col-span-3">
        <h3 class="font-semibold text-lg mb-4">Active Risk Flags</h3>
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th class="py-2">Model</th>
              <th>Flag</th>
              <th>Severity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-slate-100 dark:border-slate-800">
              <td class="py-2">Loan Eligibility Classifier</td>
              <td>Gender Bias Detected</td>
              <td><span class="text-red-500 font-semibold">High</span></td>
              <td><button class="text-blue-500 underline">View Audit</button></td>
            </tr>
            <tr class="border-b border-slate-100 dark:border-slate-800">
              <td class="py-2">Credit Scoring Model</td>
              <td>Explainability Gap</td>
              <td><span class="text-yellow-500 font-semibold">Medium</span></td>
              <td><button class="text-blue-500 underline">Generate XAI Report</button></td>
            </tr>
            <tr>
              <td class="py-2">Chatbot Feedback Analyzer</td>
              <td>Data Drift Detected</td>
              <td><span class="text-yellow-500 font-semibold">Medium</span></td>
              <td><button class="text-blue-500 underline">Recheck Data</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    fairness: `
      <div class="p-6 rounded-2xl glass dark:glass-dark shadow-lg col-span-3">
        <h3 class="font-semibold text-lg mb-4">Fairness Overview</h3>
        <div class="grid md:grid-cols-3 gap-6 text-sm">
          <div class="p-4 rounded-xl bg-green-50 dark:bg-green-900/30">
            <p class="font-semibold">Credit Scoring Model</p>
            <p>Disparate Impact Ratio: <span class="font-semibold text-green-500">0.89</span></p>
            <p>Protected Groups Balanced</p>
          </div>
          <div class="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/30">
            <p class="font-semibold">Loan Eligibility Classifier</p>
            <p>Disparate Impact Ratio: <span class="font-semibold text-yellow-500">0.72</span></p>
            <p>Retraining Recommended</p>
          </div>
          <div class="p-4 rounded-xl bg-green-50 dark:bg-green-900/30">
            <p class="font-semibold">Chatbot Feedback Analyzer</p>
            <p>Disparate Impact Ratio: <span class="font-semibold text-green-500">0.93</span></p>
            <p>All groups stable</p>
          </div>
        </div>
      </div>
    `
  };

  const viewButtons = document.querySelectorAll('.view-btn');
  const dashboard = document.getElementById('dashboardContent');

  viewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      dashboard.innerHTML = content[view];
    });
  });
