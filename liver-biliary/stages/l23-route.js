/* L23 presentation only. The revealed route and its coordinates come from the core SVG. */
(() => {
  'use strict';

  const frame = document.querySelector('.d6-lobule .figure-frame');
  const source = frame?.querySelector('svg');
  if (!source) return;

  const phone = matchMedia('(max-width: 600px)');
  const ns = 'http://www.w3.org/2000/svg';

  function svgElement(name, attributes) {
    const node = document.createElementNS(ns, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  const overlay = svgElement('svg', { class: 'l23-route-overlay', 'aria-hidden': 'true' });
  overlay.style.display = 'none';
  frame.append(overlay);

  function render() {
    const routeLines = [...source.querySelectorAll('[data-route] .route-line')];
    const active = phone.matches && window.PilotApp?.question()?.id === 'd6-l2-q3';
    const revealed = active && routeLines.length === 3;
    frame.classList.toggle('l23-route-revealed', revealed);
    overlay.style.display = revealed ? '' : 'none';

    if (!revealed) {
      const badges = source.querySelector('[data-path-badges]');
      const tips = source.querySelector('[data-outlines]');
      const tipsBehindBadges = tips && badges &&
        Boolean(badges.compareDocumentPosition(tips) & Node.DOCUMENT_POSITION_PRECEDING);
      if (active && tipsBehindBadges) {
        // Preserve the live circle nodes so core text scaling still sizes them.
        badges.after(tips);
      }
      return;
    }

    const rect = overlay.getBoundingClientRect();
    const transform = source.getScreenCTM();
    if (!transform || !rect.width || !rect.height) return;

    const toOverlay = point => {
      const screen = point.matrixTransform(transform);
      return { x: screen.x - rect.left, y: screen.y - rect.top };
    };
    const points = [
      toOverlay(routeLines[0].getPointAtLength(0)),
      ...routeLines.map(line => toOverlay(line.getPointAtLength(line.getTotalLength()))),
    ];
    const edges = points.slice(1).map((end, index) => {
      const start = points[index];
      return { start, end, d: `M ${start.x} ${start.y} L ${end.x} ${end.y}` };
    });
    const outlines = edges.map(({ d }) => svgElement('path', { d, class: 'l23-route-outline' }));
    const colored = edges.map(({ d }) => svgElement('path', { d, class: 'l23-route-edge' }));
    const arrows = edges.map(({ start, end }) => {
      const x = (start.x + end.x) / 2;
      const y = (start.y + end.y) / 2;
      const angle = Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI;
      return svgElement('path', {
        d: 'M -3 -3 L 0 0 L -3 3',
        transform: `translate(${x} ${y}) rotate(${angle})`,
        class: 'l23-route-arrow',
      });
    });
    const dots = points.map(({ x, y }, index) => {
      const group = svgElement('g', { class: 'l23-route-point' });
      const circle = svgElement('circle', { cx: x, cy: y, r: 11 });
      const numeral = svgElement('text', { x, y });
      numeral.textContent = String(index + 1);
      group.append(circle, numeral);
      return group;
    });
    overlay.replaceChildren(...outlines, ...colored, ...arrows, ...dots);
  }

  let pending = 0;
  function schedule() {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      render();
    });
  }

  // Only the source SVG is observed. The decoration never feeds back into the core.
  new MutationObserver(schedule).observe(source, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['style', 'viewBox'],
  });
  new ResizeObserver(schedule).observe(frame);
  phone.addEventListener('change', schedule);
  schedule();
})();
