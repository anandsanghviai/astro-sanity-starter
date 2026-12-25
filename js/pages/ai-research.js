// Moved from ai-research.html (inline script) for the Content Security Policy.
// Mobile menu toggle
  const menuButton = document.getElementById("menuButton");
  const mobileMenu = document.getElementById("mobileMenu");
  menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("max-h-0");
    mobileMenu.classList.toggle("max-h-screen");
  });

  // Mobile resources dropdown
  const resBtn = document.getElementById('mobileResourcesBtn');
  const resMenu = document.getElementById('mobileResourcesMenu');
  const resArrow = document.getElementById('mobileResourcesArrow');
  resBtn.addEventListener('click', () => {
    resMenu.classList.toggle('max-h-0');
    resMenu.classList.toggle('max-h-96');
    resArrow.classList.toggle('rotate-180');
  });

  // Desktop resources dropdown
  const desktopBtn = document.getElementById('desktopResourcesBtn');
  const desktopMenu = document.getElementById('desktopResourcesMenu');
  const desktopArrow = document.getElementById('desktopResourcesArrow');
  desktopBtn.addEventListener('click', () => {
    desktopMenu.classList.toggle('max-h-0');
    desktopMenu.classList.toggle('max-h-96');
    desktopArrow.classList.toggle('rotate-180');
  });
  document.addEventListener('click', (e) => {
    if (!desktopBtn.contains(e.target) && !desktopMenu.contains(e.target)) {
      desktopMenu.classList.add('max-h-0');
      desktopMenu.classList.remove('max-h-96');
      desktopArrow.classList.remove('rotate-180');
    }
  });

  // Perplexity AI search
  const khSearchBtn = document.getElementById('khSearchBtn');
  const khResults = document.getElementById('khResults');
  khSearchBtn.addEventListener('click', async () => {
    const query = document.getElementById('khQuery').value.trim();
    if (!query) return alert("Enter a search query!");

    khResults.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500 dark:text-slate-400">Fetching insights...</div>`;

    try {
      const res = await fetch('/api/perplexity-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await res.json();

      if (!data.results || data.results.length === 0) {
        khResults.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500 dark:text-slate-400">No insights found.</div>`;
        return;
      }

      khResults.innerHTML = data.results.map(r => `
        <div class="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex flex-col justify-between">
          <h3 class="font-bold text-lg text-slate-900 dark:text-white mb-2">${r.title || "Untitled Insight"}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 mb-4">${r.snippet || r.summary || "No summary available."}</p>
          ${r.url ? `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 font-medium hover:underline text-sm">Read more →</a>` : ""}
          ${r.source ? `<div class="mt-2 text-xs text-slate-400 dark:text-slate-500">Source: ${r.source}</div>` : ""}
        </div>
      `).join('');

    } catch (err) {
      console.error(err);
      khResults.innerHTML = `<div class="col-span-full text-center py-12 text-red-500">Error fetching insights. Try again later.</div>`;
    }
  });
  
    // -----------------------------
  // Example: Latest AI Research
  // -----------------------------
  async function fetchAIResearch() {
    // Replace with real API endpoint (arXiv, Perplexity, etc.)
    const data = [
      {
        title: "Transformers in Vision: A Survey",
        authors: "A. Smith, B. Doe",
        abstract: "This paper surveys transformer models applied to computer vision...",
        link: "#"
      },
      {
        title: "Large Language Models for Knowledge Graphs",
        authors: "C. Lee, D. Wang",
        abstract: "Exploring LLMs to improve knowledge graph completion tasks...",
        link: "#"
      },
      {
        title: "Reinforcement Learning with Human Feedback",
        authors: "E. Kumar, F. Zhang",
        abstract: "We study RLHF techniques for aligning AI with human preferences...",
        link: "#"
      }
    ];

    const container = document.getElementById('research-cards');
    container.innerHTML = '';

    data.forEach(paper => {
      const card = document.createElement('div');
      card.className = 'bg-white dark:bg-slate-900 p-4 rounded-xl shadow hover:shadow-lg transition';
      card.innerHTML = `
        <h3 class="font-bold text-lg mb-1">${paper.title}</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400 mb-2">${paper.authors}</p>
        <p class="text-sm text-slate-600 dark:text-slate-300 mb-3">${paper.abstract}</p>
        <a href="${paper.link}" class="text-blue-600 dark:text-blue-400 hover:underline">Read More →</a>
      `;
      container.appendChild(card);
    });
  }

  // -----------------------------
  // Example: Curated AI Insights
  // -----------------------------
  async function fetchAIInsights() {
    // Replace with real API / RSS feed
    const insights = [
      {
        title: "Top 5 AI Trends in 2025",
        link: "#",
        summary: "From generative AI to multimodal agents, the AI landscape is evolving rapidly..."
      },
      {
        title: "Integrating AI Agents in Enterprise",
        link: "#",
        summary: "Learn how companies are adopting AI agents for knowledge management..."
      },
      {
        title: "AI Research Breakthroughs You Should Know",
        link: "#",
        summary: "A concise summary of the latest impactful research in NLP and CV..."
      }
    ];

    const container = document.getElementById('insights-cards');
    container.innerHTML = '';

    insights.forEach(insight => {
      const card = document.createElement('div');
      card.className = 'min-w-[250px] bg-white dark:bg-slate-900 p-4 rounded-xl shadow hover:shadow-lg transition';
      card.innerHTML = `
        <h3 class="font-bold text-md mb-2">${insight.title}</h3>
        <p class="text-sm text-slate-600 dark:text-slate-300 mb-2">${insight.summary}</p>
        <a href="${insight.link}" class="text-blue-600 dark:text-blue-400 hover:underline">Explore →</a>
      `;
      container.appendChild(card);
    });
  }

  // -----------------------------
  // Initialize on page load
  // -----------------------------
  document.addEventListener('DOMContentLoaded', () => {
    fetchAIResearch();
    fetchAIInsights();
  });
