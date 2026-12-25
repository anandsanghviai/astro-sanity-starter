// Moved from integration-agent.html (inline script) for the Content Security Policy.
// Drag logic for nodes
    const nodes = document.querySelectorAll('.node');
    nodes.forEach(node => {
      let isDragging = false;
      let offsetX, offsetY;

      node.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - node.offsetLeft;
        offsetY = e.clientY - node.offsetTop;
        node.style.zIndex = 10;
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        node.style.left = (e.clientX - offsetX) + 'px';
        node.style.top = (e.clientY - offsetY) + 'px';
      });

      document.addEventListener('mouseup', () => {
        isDragging = false;
        node.style.zIndex = 5;
      });
    });
