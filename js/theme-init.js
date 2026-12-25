(function () {
      var root = document.documentElement;
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (e) {}
      var isDark = saved === 'dark';
      root.classList.toggle('dark', isDark);
      root.classList.add('js');
    })();
