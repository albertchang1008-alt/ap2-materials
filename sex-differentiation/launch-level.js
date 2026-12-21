(() => {
  'use strict';
  // The shared shell submits the answer and stops its timer before calling this hook.
  // Let students read the explanation before the existing progression resumes.
  addEventListener('load', () => {
    const app = window.App;
    const advance = app.advanceAssessment;
    const dialog = document.getElementById('msg-dialog');
    app.advanceAssessment = function() {
      const { assStage, assIdx } = this.state;
      const question = this.data.assessment[assStage][assIdx];
      const text = question?.feedbackCorrect;
      if (!text || text === this.ui.correct) return advance.call(this);
      const keepOpen = event => event.preventDefault();
      dialog.addEventListener('cancel', keepOpen);
      this.showMsgDialog(text, () => {
        dialog.removeEventListener('cancel', keepOpen);
        advance.call(this);
      });
    };
  }, { once: true });
})();

/* Overlay fixed-screen-pixel number badges and white-haloed leader lines anchored to teacher-calibrated endpoints. */
(() => {
  'use strict';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FONT_PX = 15;
  const CIRCLE_R_PX = 11.5;
  const CIRCLE_STROKE_PX = 2;
  const LEADER_WIDTH_PX = 2.2;
  const TIP_R_PX = 4.5;
  const TIP_STROKE_PX = 1.5;

  const FIGURE_OVERLAYS = {};
  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  }

  function sizeOverlay(svg) {
    if (!svg?.isConnected) return;
    const m = svg.getScreenCTM();
    if (!m) return;
    const zoom = svg.closest('.assessment-zoom') ? 1.35 : 1;
    const ratio = Math.hypot(m.a, m.b) / zoom;
    if (!ratio) return;
    const fontSize = FONT_PX / ratio;
    const circleR = CIRCLE_R_PX / ratio;
    const circleStroke = CIRCLE_STROKE_PX / ratio;
    const leaderWidth = LEADER_WIDTH_PX / ratio;
    const haloWidth = (LEADER_WIDTH_PX + 3) / ratio;
    const tipR = TIP_R_PX / ratio;
    const tipStroke = TIP_STROKE_PX / ratio;
    for (const node of svg.querySelectorAll('[data-leader-halo]')) {
      node.setAttribute('stroke-width', String(haloWidth));
    }
    for (const node of svg.querySelectorAll('[data-leader-id]')) {
      node.setAttribute('stroke-width', String(leaderWidth));
    }
    for (const node of svg.querySelectorAll('.focus-tip')) {
      node.setAttribute('r', String(tipR));
      node.setAttribute('stroke-width', String(tipStroke));
    }
    for (const g of svg.querySelectorAll('[data-number-id]')) {
      g.querySelector('circle').setAttribute('r', String(circleR));
      g.querySelector('circle').setAttribute('stroke-width', String(circleStroke));
      g.querySelector('text').setAttribute('font-size', String(fontSize));
    }
  }

  function buildOverlaySvg(points, highlightNums) {
    const highlighted = Array.isArray(highlightNums) && highlightNums.length ? new Set(highlightNums.map(String)) : null;
    const svg = el('svg', {
      class: 'figure-overlay-svg',
      viewBox: '0 0 800 600',
      preserveAspectRatio: 'xMidYMid meet',
      'aria-hidden': 'true',
    });
    const leaders = el('g', { 'data-figure-overlay-leaders': '', 'pointer-events': 'none' });
    const tips = el('g', { 'data-outlines': '', 'pointer-events': 'none' });
    const numbers = el('g', { 'data-numbers': '', 'pointer-events': 'none' });

    for (const pt of points) {
      const pathPts = `${pt.center[0]},${pt.center[1]} ${pt.tip[0]},${pt.tip[1]}`;
      const active = !highlighted || highlighted.has(String(pt.num));
      const opacity = active ? 1 : 0.32;
      leaders.append(
        el('polyline', {
          'data-leader-halo': pt.id, opacity,
          points: pathPts,
          fill: 'none',
          stroke: '#ffffff',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        el('polyline', {
          'data-leader-id': pt.id, opacity,
          points: pathPts,
          fill: 'none',
          stroke: '#283b35',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      );
      const fill = active ? '#0369a1' : '#475569';
      tips.append(
        el('circle', {
          class: 'focus-tip',
          'data-focus-tip': pt.id, opacity,
          cx: pt.tip[0],
          cy: pt.tip[1],
          r: 12,
          fill,
          stroke: '#ffffff',
        }),
      );
      const g = el('g', { 'data-number-id': pt.id, opacity });
      const text = el('text', {
        x: pt.center[0],
        y: pt.center[1],
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': 'system-ui, -apple-system, sans-serif',
        'font-weight': '700',
        fill: '#ffffff',
        'data-diagram-text': '',
      });
      text.textContent = String(pt.num);
      g.append(
        el('circle', {
          cx: pt.center[0],
          cy: pt.center[1],
          r: 30,
          fill,
          stroke: '#ffffff',
        }),
        text,
      );
      numbers.append(g);
    }
    svg.append(leaders, tips, numbers);
    return svg;
  }

  let activeObserver = null;
  function attachOverlay(container, img, highlightNums) {
    if (!container || !img) return null;
    const points = FIGURE_OVERLAYS[img.getAttribute('src')];
    if (!points?.length) return null;
    container.querySelector('.figure-overlay-svg')?.remove();
    const svg = buildOverlaySvg(points, highlightNums);
    container.append(svg);
    const resize = () => sizeOverlay(svg);
    activeObserver?.disconnect();
    activeObserver = new ResizeObserver(resize);
    activeObserver.observe(container);
    if (!img.complete) img.addEventListener('load', resize, { once: true });
    resize();
    return svg;
  }

  addEventListener('load', () => {
    const app = window.App;
    const dialog = document.createElement('dialog');
    dialog.className = 'modal-sheet assessment-zoom';
    dialog.setAttribute('aria-label', app.ui.zoom);
    const body = document.createElement('div');
    body.className = 'modal-body';
    const diagram = document.createElement('div');
    diagram.className = 'assessment-zoom-diagram';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn btn-primary btn-block';
    close.textContent = app.ui.close;
    close.onclick = () => dialog.close();
    body.append(diagram, close);
    dialog.append(body);
    document.body.append(dialog);

    function showZoom(art, explore = false) {
      diagram.classList.toggle('explore-zoom', explore);
      diagram.replaceChildren(art);
      dialog.showModal();
      diagram.scrollTo(0, 0);
      const overlay = art.querySelector('.figure-overlay-svg');
      if (overlay) sizeOverlay(overlay);
    }

    function decorateQuestionFigure(original) {
      if (!original) return;
      const region = original.closest('.node-figure');
      let layers = original.closest('.assessment-image-layers');
      if (!layers) {
        layers = document.createElement('div');
        layers.className = 'assessment-image-layers';
        original.replaceWith(layers);
        layers.append(original);
      }
      attachOverlay(layers, original, null);
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'btn btn-block assessment-zoom-button';
      open.textContent = app.ui.zoom;
      open.onclick = () => {
        if (!original.naturalWidth) return;
        const enlarged = layers.cloneNode(true);
        enlarged.querySelector('[data-assessment-figure]')?.removeAttribute('data-assessment-figure');
        showZoom(enlarged);
      };
      region.append(open);
    }

    const MECHANISM_SVGS = {"figures/sex-differentiation-ducts.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <title>生殖管道與外生殖器的分化</title>\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arr-gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.28; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .card { stroke: #0369a1; stroke-width: 5; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .badge { fill: #b45309; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n<rect x=\"210\" y=\"10\" width=\"380\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"400\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#475569\">未分化時：兩套管道都在</text>  <g class=\"mech-box\" data-box=\"1\"><polyline points=\"300,50 300,120\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"badge\" cx=\"270\" cy=\"62\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"270\" y=\"62.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">1</text><text x=\"318\" y=\"72\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#075985\">中腎管</text><text x=\"318\" y=\"98\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">Wolffian duct</text></g>\n  <g class=\"mech-box\" data-box=\"2\"><polyline points=\"456,50 456,120\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"badge\" cx=\"426\" cy=\"62\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"426\" y=\"62.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">2</text><text x=\"474\" y=\"72\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#9d174d\">副中腎管</text><text x=\"474\" y=\"98\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">Müllerian duct</text></g>\n<rect x=\"10\" y=\"140\" width=\"384\" height=\"250\" rx=\"16\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><text x=\"202\" y=\"162\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">男性（有睪丸）</text>  <g class=\"mech-box\" data-box=\"5\">  <g class=\"mech-box\"><rect class=\"card\" x=\"24\" y=\"196\" width=\"150\" height=\"70\" rx=\"14\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"99\" y=\"221.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#14532d\">睪固酮</text><text x=\"99\" y=\"245.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">testosterone</text></g>\n<polyline points=\"176,231 232,231\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-pos)\"/><circle class=\"badge\" cx=\"26\" cy=\"198\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"26\" y=\"198.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">5</text></g>\n  <g class=\"mech-box\" data-box=\"6\">  <g class=\"mech-box\"><rect class=\"card\" x=\"24\" y=\"296\" width=\"150\" height=\"78\" rx=\"14\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"99\" y=\"323.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#991b1b\">密勒氏管</text><text x=\"99\" y=\"346.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#991b1b\">抑制因子（MIF）</text></g>\n<polyline points=\"176,335 226,335\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"8 5\"/><circle cx=\"206\" cy=\"335\" r=\"13\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><line x1=\"198.8\" y1=\"335\" x2=\"213.2\" y2=\"335\" stroke=\"#dc2626\" stroke-width=\"3\"/><line x1=\"230\" y1=\"318\" x2=\"230\" y2=\"352\" stroke=\"#dc2626\" stroke-width=\"4\"/><circle class=\"badge\" cx=\"26\" cy=\"298\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"26\" y=\"298.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">6</text></g>\n  <g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"238\" y=\"192\" width=\"148\" height=\"84\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"312\" y=\"216\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#0c4a6e\">附睪、輸精管</text><text x=\"312\" y=\"240\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#0c4a6e\">及精囊</text><text x=\"312\" y=\"262\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#334155\">Wolffian derivatives</text><circle class=\"badge\" cx=\"240\" cy=\"194\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"240\" y=\"194.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">3</text></g>\n<rect x=\"238\" y=\"296\" width=\"148\" height=\"78\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"312\" y=\"322\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#64748b\">副中腎管</text><text x=\"312\" y=\"348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#64748b\">退化</text><rect x=\"406\" y=\"140\" width=\"384\" height=\"250\" rx=\"16\" fill=\"#ffffff\" stroke=\"#f9a8d4\" stroke-width=\"2\"/><text x=\"598\" y=\"162\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#be185d\">女性（無睪丸）</text><rect x=\"420\" y=\"184\" width=\"360\" height=\"70\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"600\" y=\"207\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#64748b\">無睪固酮：中腎管退化</text><text x=\"600\" y=\"233\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#64748b\">no testosterone</text><text x=\"495\" y=\"296\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#475569\">無 MIF</text><polyline points=\"430,320 560,320\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/>  <g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"570\" y=\"276\" width=\"210\" height=\"98\" rx=\"14\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"3\"/><text x=\"675\" y=\"306\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#831843\">輸卵管、子宮</text><text x=\"675\" y=\"332\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">uterine tube, uterus</text><text x=\"675\" y=\"356\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9d174d\">副中腎管衍生</text><circle class=\"badge\" cx=\"572\" cy=\"278\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"572\" y=\"278.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">4</text></g>\n<text x=\"400\" y=\"414\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0f172a\">外生殖器與腺體的同源配對（男／女）</text>  <g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"14\" y=\"436\" width=\"248\" height=\"112\" rx=\"14\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"3\"/><text x=\"146\" y=\"482.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#713f12\">陰莖／陰蒂</text><text x=\"146\" y=\"506.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">penis / clitoris</text><circle class=\"badge\" cx=\"18\" cy=\"440\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"18\" y=\"440.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">7</text></g>\n  <g class=\"mech-box\" data-box=\"8\"><rect class=\"card\" x=\"276\" y=\"436\" width=\"248\" height=\"112\" rx=\"14\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"3\"/><text x=\"408\" y=\"482.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#713f12\">陰囊／大陰唇</text><text x=\"408\" y=\"506.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">scrotum / labia majora</text><circle class=\"badge\" cx=\"280\" cy=\"440\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"280\" y=\"440.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">8</text></g>\n  <g class=\"mech-box\" data-box=\"9\"><rect class=\"card\" x=\"538\" y=\"436\" width=\"248\" height=\"112\" rx=\"14\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"3\"/><text x=\"670\" y=\"459.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#713f12\">尿道球腺／</text><text x=\"670\" y=\"488\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#713f12\">前庭大腺</text><text x=\"670\" y=\"511.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">bulbourethral /</text><text x=\"670\" y=\"529.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">greater vestibular gland</text><circle class=\"badge\" cx=\"542\" cy=\"440\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"542\" y=\"440.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">9</text></g>\n<polyline points=\"150,578 196,578\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"206\" y=\"578\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#0f172a\">實線箭頭：支持</text><polyline points=\"420,578 466,578\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"8 5\"/><circle cx=\"443\" cy=\"578\" r=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><line x1=\"437.5\" y1=\"578\" x2=\"448.5\" y2=\"578\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"476\" y=\"578\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#0f172a\">虛線＋⊖：使退化</text></svg>\n", "figures/sex-differentiation-gonad.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <title>原始性腺的分化</title>\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arr-gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.28; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .card { stroke: #0369a1; stroke-width: 5; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .badge { fill: #b45309; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"16\" y=\"240\" width=\"170\" height=\"120\" rx=\"14\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"109\" y=\"280.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#0f172a\">生殖脊</text><text x=\"109\" y=\"306.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">genital ridge</text><text x=\"109\" y=\"326.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">原始性腺起源</text><circle class=\"badge\" cx=\"20\" cy=\"244\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"20\" y=\"244.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">1</text></g>\n<polyline points=\"190,300 232,300\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><ellipse cx=\"330\" cy=\"300\" rx=\"92\" ry=\"120\" fill=\"#fbcfe8\" stroke=\"#be185d\" stroke-width=\"3\"/><ellipse cx=\"330\" cy=\"300\" rx=\"56\" ry=\"78\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"3\"/><text x=\"330\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#0f172a\">原始性腺</text><text x=\"422\" y=\"160\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\"></text>  <g class=\"mech-box\" data-box=\"2\"><polyline points=\"260,230 180,140\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"260,230 180,140\" fill=\"none\" stroke=\"#be185d\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"260\" cy=\"230\" r=\"5\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"180\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#9d174d\">皮質</text><text x=\"180\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">cortex</text><circle class=\"badge\" cx=\"134\" cy=\"104\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"134\" y=\"104.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">2</text></g>\n  <g class=\"mech-box\" data-box=\"3\"><polyline points=\"330,340 210,475\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"330,340 210,475\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"330\" cy=\"340\" r=\"5\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"190\" y=\"500\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#075985\">髓質</text><text x=\"190\" y=\"524\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">medulla</text><circle class=\"badge\" cx=\"144\" cy=\"500\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"144\" y=\"500.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">3</text></g>\n<polyline points=\"425,260 560,150\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-pos)\"/><polyline points=\"425,340 560,450\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/>  <g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"392\" y=\"70\" width=\"210\" height=\"128\" rx=\"14\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"497\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#14532d\">睪丸決定因子</text><text x=\"497\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#14532d\">（TDF）</text><text x=\"497\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"13\" font-weight=\"500\" fill=\"#334155\">testis-determining factor</text><text x=\"497\" y=\"178\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#14532d\">位在Y染色體</text><circle class=\"badge\" cx=\"396\" cy=\"74\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"396\" y=\"74.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">6</text></g>\n<text x=\"540\" y=\"388\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">無 TDF</text>  <g class=\"mech-box\" data-box=\"4\"><ellipse class=\"card\" cx=\"690\" cy=\"150\" rx=\"70\" ry=\"96\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"3\"/><path d=\"M 660 100 q 12 50 0 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M 675 100 q 12 50 0 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M 690 100 q 12 50 0 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M 705 100 q 12 50 0 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M 720 100 q 12 50 0 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"690\" y=\"270\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#0f172a\">睪丸</text><text x=\"690\" y=\"294\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#334155\">testis（髓質發育）</text><circle class=\"badge\" cx=\"632\" cy=\"70\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"632\" y=\"70.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">4</text></g>\n  <g class=\"mech-box\" data-box=\"5\"><ellipse class=\"card\" cx=\"670\" cy=\"450\" rx=\"88\" ry=\"66\" fill=\"#fbcfe8\" stroke=\"#be185d\" stroke-width=\"3\"/><circle cx=\"612\" cy=\"430\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"640\" cy=\"400\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"690\" cy=\"396\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"726\" cy=\"426\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"720\" cy=\"476\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"668\" cy=\"500\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><circle cx=\"620\" cy=\"480\" r=\"9\" fill=\"#fff1f2\" stroke=\"#be185d\" stroke-width=\"2\"/><text x=\"670\" y=\"544\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#0f172a\">卵巢</text><text x=\"670\" y=\"568\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#334155\">ovary（皮質發育）</text><circle class=\"badge\" cx=\"598\" cy=\"396\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"598\" y=\"396.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">5</text></g>\n</svg>\n", "figures/sex-differentiation-karyotype.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <title>性染色體與巴氏體</title>\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arr-gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.28; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .card { stroke: #0369a1; stroke-width: 5; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .badge { fill: #b45309; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"20\" y=\"10\" width=\"760\" height=\"72\" rx=\"14\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"408\" y=\"35.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"28\" font-weight=\"700\" fill=\"#0f172a\">體細胞染色體：一般 46 條</text><text x=\"408\" y=\"62.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" font-weight=\"500\" fill=\"#334155\">somatic chromosomes: 46 in a typical body cell</text><circle class=\"badge\" cx=\"24\" cy=\"14\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"24\" y=\"14.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">1</text></g>\n  <g class=\"mech-box\" data-box=\"2\"><circle class=\"card\" cx=\"150\" cy=\"190\" r=\"85\" fill=\"#eef2ff\" stroke=\"#6366f1\" stroke-width=\"3\"/><ellipse cx=\"200\" cy=\"248\" rx=\"13\" ry=\"9\" fill=\"#4338ca\" transform=\"rotate(35 200 248)\"/><text x=\"150\" y=\"176\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#1e1b4b\">46,XX</text><text x=\"150\" y=\"220\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#312e81\">典型女性</text><circle class=\"badge\" cx=\"84\" cy=\"130\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"84\" y=\"130.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">2</text></g>\n  <g class=\"mech-box\" data-box=\"3\"><circle class=\"card\" cx=\"400\" cy=\"190\" r=\"85\" fill=\"#eef2ff\" stroke=\"#6366f1\" stroke-width=\"3\"/><text x=\"400\" y=\"176\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#1e1b4b\">46,XY</text><text x=\"400\" y=\"220\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#312e81\">典型男性</text><circle class=\"badge\" cx=\"334\" cy=\"130\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"334\" y=\"130.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">3</text></g>\n  <g class=\"mech-box\" data-box=\"5\"><circle class=\"card\" cx=\"150\" cy=\"440\" r=\"85\" fill=\"#eef2ff\" stroke=\"#6366f1\" stroke-width=\"3\"/><ellipse cx=\"196\" cy=\"378\" rx=\"13\" ry=\"9\" fill=\"#4338ca\" transform=\"rotate(35 196 378)\"/><text x=\"150\" y=\"440\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#1e1b4b\">47,XXY</text><text x=\"150\" y=\"549\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#0f172a\">克林菲爾特氏症</text><text x=\"150\" y=\"573\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">Klinefelter syndrome</text><circle class=\"badge\" cx=\"84\" cy=\"380\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"84\" y=\"380.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">5</text></g>\n  <g class=\"mech-box\" data-box=\"6\"><circle class=\"card\" cx=\"400\" cy=\"440\" r=\"85\" fill=\"#eef2ff\" stroke=\"#6366f1\" stroke-width=\"3\"/><text x=\"400\" y=\"440\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#1e1b4b\">45,XO</text><text x=\"400\" y=\"549\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#0f172a\">透納氏症</text><text x=\"400\" y=\"573\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">Turner syndrome</text><circle class=\"badge\" cx=\"334\" cy=\"380\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"334\" y=\"380.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">6</text></g>\n  <g class=\"mech-box\" data-box=\"7\"><circle class=\"card\" cx=\"650\" cy=\"440\" r=\"85\" fill=\"#eef2ff\" stroke=\"#6366f1\" stroke-width=\"3\"/><ellipse cx=\"612\" cy=\"378\" rx=\"13\" ry=\"9\" fill=\"#4338ca\" transform=\"rotate(35 612 378)\"/><ellipse cx=\"690\" cy=\"378\" rx=\"13\" ry=\"9\" fill=\"#4338ca\" transform=\"rotate(35 690 378)\"/><text x=\"650\" y=\"440\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#1e1b4b\">47,XXX</text><text x=\"650\" y=\"549\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#0f172a\">三染色體X</text><text x=\"650\" y=\"573\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#334155\">triple X</text><circle class=\"badge\" cx=\"584\" cy=\"380\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"584\" y=\"380.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">7</text></g>\n  <g class=\"mech-box\" data-box=\"4\"><polyline points=\"650,232 650,318\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"650,232 650,318\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,318 690,318\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,318 690,318\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,318 200,258\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,318 200,258\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"196,318 196,368\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"196,318 196,368\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"612,318 612,368\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"612,318 612,368\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"690,318 690,368\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"690,318 690,368\" fill=\"none\" stroke=\"#4338ca\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect class=\"card\" x=\"560\" y=\"112\" width=\"220\" height=\"120\" rx=\"14\" fill=\"#ffffff\" stroke=\"#4338ca\" stroke-width=\"3\"/><text x=\"680\" y=\"150\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"30\" font-weight=\"700\" fill=\"#0f172a\">巴氏體</text><text x=\"680\" y=\"182\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"17\" font-weight=\"500\" fill=\"#334155\">Barr body</text><text x=\"680\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#312e81\">不活化並濃縮的X</text><circle class=\"badge\" cx=\"564\" cy=\"116\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"564\" y=\"116.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">4</text></g>\n</svg>\n", "figures/sex-differentiation-meiosis.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <title>男女減數分裂的時程</title>\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker>\n    <marker id=\"arr-gray\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.28; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .card { stroke: #0369a1; stroke-width: 5; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl .badge { fill: #b45309; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n<rect x=\"10\" y=\"10\" width=\"780\" height=\"262\" rx=\"18\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><rect x=\"10\" y=\"282\" width=\"780\" height=\"308\" rx=\"18\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"22\" y=\"34\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#0369a1\">男性：精子生成</text><text x=\"206\" y=\"34\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#475569\">male</text><text x=\"22\" y=\"306\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#be185d\">女性：卵子生成</text><text x=\"206\" y=\"306\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"500\" fill=\"#475569\">female</text><polyline points=\"112,128 160,128\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><polyline points=\"250,128 318,128\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><polyline points=\"430,128 520,128\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><text x=\"284\" y=\"102\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#475569\">減數分裂I</text><text x=\"475\" y=\"102\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#475569\">減數分裂II</text><polyline points=\"112,400 160,400\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><polyline points=\"254,400 330,400\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><polyline points=\"456,400 552,400\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linejoin=\"round\" marker-end=\"url(#arr-gray)\"/><text x=\"286\" y=\"366\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#475569\">減數分裂I</text><text x=\"286\" y=\"386\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#475569\">排卵前完成</text><text x=\"500\" y=\"366\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#475569\">減數分裂II</text><text x=\"500\" y=\"386\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#475569\">受精後完成</text>  <g class=\"mech-box\" data-box=\"1\"><circle class=\"card\" cx=\"76\" cy=\"128\" r=\"30\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"76\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0c4a6e\">2n</text><circle class=\"card\" cx=\"76\" cy=\"400\" r=\"30\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"3\"/><text x=\"76\" y=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0c4a6e\">2n</text><circle class=\"badge\" cx=\"50\" cy=\"96\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"50\" y=\"96.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">1</text><circle class=\"badge\" cx=\"50\" cy=\"368\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"50\" y=\"368.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">1</text><text x=\"76\" y=\"182\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">精原細胞</text><text x=\"76\" y=\"204\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">spermatogonium</text><text x=\"76\" y=\"454\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">卵原細胞</text><text x=\"76\" y=\"476\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">oogonium</text></g>\n  <g class=\"mech-box\" data-box=\"2\"><circle class=\"card\" cx=\"205\" cy=\"128\" r=\"40\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"205\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"30\" font-weight=\"700\" fill=\"#0c4a6e\">2n</text><circle class=\"card\" cx=\"205\" cy=\"400\" r=\"44\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"3\"/><text x=\"205\" y=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">2n</text><circle class=\"badge\" cx=\"172\" cy=\"88\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"172\" y=\"88.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">2</text><circle class=\"badge\" cx=\"170\" cy=\"356\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"170\" y=\"356.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">2</text><text x=\"205\" y=\"192\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">初級精母細胞</text><text x=\"205\" y=\"214\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">primary spermatocyte</text><text x=\"205\" y=\"470\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">初級卵母細胞</text><text x=\"205\" y=\"492\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">primary oocyte</text></g>\n  <g class=\"mech-box\" data-box=\"3\"><circle class=\"card\" cx=\"372\" cy=\"94\" r=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"372\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"card\" cx=\"372\" cy=\"162\" r=\"28\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"372\" y=\"162\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"card\" cx=\"376\" cy=\"400\" r=\"40\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"3\"/><text x=\"376\" y=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"30\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"badge\" cx=\"340\" cy=\"64\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"340\" y=\"64.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">3</text><circle class=\"badge\" cx=\"344\" cy=\"358\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"344\" y=\"358.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">3</text><text x=\"372\" y=\"216\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">次級精母細胞</text><text x=\"372\" y=\"238\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">secondary spermatocyte</text><text x=\"380\" y=\"466\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">次級卵母細胞</text><text x=\"380\" y=\"488\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">secondary oocyte</text></g>\n  <g class=\"mech-box\" data-box=\"4\"><circle class=\"card\" cx=\"566\" cy=\"82\" r=\"20\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"566\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"card\" cx=\"626\" cy=\"82\" r=\"20\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"626\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"card\" cx=\"566\" cy=\"134\" r=\"20\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"566\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"card\" cx=\"626\" cy=\"134\" r=\"20\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><text x=\"626\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"badge\" cx=\"664\" cy=\"64\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"664\" y=\"64.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">4</text><text x=\"596\" y=\"180\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">精細胞（四個）</text><text x=\"596\" y=\"202\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">spermatids</text></g>\n  <g class=\"mech-box\" data-box=\"5\"><circle class=\"card\" cx=\"600\" cy=\"400\" r=\"40\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"3\"/><text x=\"600\" y=\"400\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"30\" font-weight=\"700\" fill=\"#0c4a6e\">1n</text><circle class=\"badge\" cx=\"566\" cy=\"360\" r=\"17\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"566\" y=\"360.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#ffffff\">5</text><text x=\"600\" y=\"466\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#0f172a\">卵（一個）</text><text x=\"600\" y=\"488\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"500\" fill=\"#334155\">ovum</text></g>\n  <g class=\"mech-box\" data-box=\"6\"><circle class=\"card\" cx=\"436\" cy=\"440\" r=\"12\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"436\" y=\"440\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0c4a6e\"></text><text x=\"456\" y=\"440\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">極體</text><circle class=\"card\" cx=\"668\" cy=\"426\" r=\"12\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"668\" y=\"426\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0c4a6e\"></text><circle class=\"card\" cx=\"698\" cy=\"402\" r=\"12\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"698\" y=\"402\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0c4a6e\"></text><text x=\"686\" y=\"446\" text-anchor=\"start\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">極體</text><circle class=\"badge\" cx=\"512\" cy=\"440\" r=\"14\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"512\" y=\"440.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#ffffff\">6</text><circle class=\"badge\" cx=\"744\" cy=\"406\" r=\"14\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"744\" y=\"406.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#ffffff\">6</text><text x=\"736\" y=\"470\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"13\" font-weight=\"500\" fill=\"#334155\">polar body</text></g>\n  <g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"120\" y=\"512\" width=\"170\" height=\"62\" rx=\"14\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"3\"/><text x=\"205\" y=\"532\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#9a3412\">停在前期I</text><text x=\"205\" y=\"556\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9a3412\">胎兒期起</text><circle class=\"badge\" cx=\"122\" cy=\"514\" r=\"14\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"122\" y=\"514.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#ffffff\">7</text></g>\n  <g class=\"mech-box\" data-box=\"8\"><rect class=\"card\" x=\"296\" y=\"512\" width=\"176\" height=\"62\" rx=\"14\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"3\"/><text x=\"384\" y=\"532\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"20\" font-weight=\"700\" fill=\"#9a3412\">停在中期II</text><text x=\"384\" y=\"556\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,Microsoft JhengHei,sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#9a3412\">排卵時，等待受精</text><circle class=\"badge\" cx=\"298\" cy=\"514\" r=\"14\" fill=\"#0369a1\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"298\" y=\"514.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"17\" font-weight=\"700\" fill=\"#ffffff\">8</text></g>\n</svg>\n"};

    function applyBoxHighlights(svg, highlightNums) {
      if (!svg) return;
      const boxes = svg.querySelectorAll('[data-box]');
      const activeSet = Array.isArray(highlightNums) && highlightNums.length
        ? new Set(highlightNums.map(String))
        : null;
      if (activeSet) {
        svg.dataset.hasHl = '1';
      } else {
        delete svg.dataset.hasHl;
      }
      for (const box of boxes) {
        box.classList.toggle('is-hl', Boolean(activeSet && activeSet.has(box.getAttribute('data-box'))));
      }
    }

    function mountInlineMechanismSvg(vp, img, markup, highlightNums) {
      if (!vp || !img || !vp.isConnected || !markup) return;
      const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
      const parsed = doc.documentElement;
      if (!parsed || parsed.tagName.toLowerCase() !== 'svg') return;
      const inlineSvg = document.importNode(parsed, true);
      inlineSvg.classList.add('figure-inline-svg');
      inlineSvg.setAttribute('aria-hidden', 'true');
      vp.querySelector('.figure-inline-svg')?.remove();
      applyBoxHighlights(inlineSvg, highlightNums);
      vp.append(inlineSvg);
      img.classList.add('figure-hidden-backing');
    }

    dialog.addEventListener('close', () => {
      if (!dialog.open) diagram.replaceChildren();
    });

    function openExploreZoom(vp, img) {
      const inlineSvg = vp?.querySelector('.figure-inline-svg');
      if (inlineSvg) {
        showZoom(inlineSvg.cloneNode(true), true);
        return;
      }
      if (!img || !img.naturalWidth) return;
      const layers = document.createElement('div');
      layers.className = 'assessment-image-layers';
      layers.append(img.cloneNode(true));
      const ov = vp.querySelector('.figure-overlay-svg');
      if (ov) layers.append(ov.cloneNode(true));
      showZoom(layers, true);
    }

    const renderTeach = app.renderTeach;
    app.renderTeach = function(view, level) {
      renderTeach.call(this, view, level);
      const vp = view.querySelector('.diagram-viewport');
      const img = vp?.querySelector('img');
      if (!vp || !img) return;
      const src = img.getAttribute('src');
      const currentState = level?.states?.[this.state.stateIdx];
      vp.tabIndex = 0;
      vp.setAttribute('role', 'button');
      vp.setAttribute('aria-label', app.ui.zoom || '放大檢視圖片');
      vp.onclick = event => {
        if (event.target.closest('button')) return;
        openExploreZoom(vp, img);
      };
      vp.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openExploreZoom(vp, img);
        }
      };
      if (Object.hasOwn(MECHANISM_SVGS, src)) {
        mountInlineMechanismSvg(vp, img, MECHANISM_SVGS[src], currentState?.highlightNums);
      } else {
        attachOverlay(vp, img, currentState?.highlightNums);
      }
    };

    const renderQuiz = app.renderQuiz;
    app.renderQuiz = function(view, level) {
      renderQuiz.call(this, view, level);
      decorateQuestionFigure(view.querySelector('.node-figure img'));
    };

    const renderAssessment = app.renderAssessment;
    app.renderAssessment = function(view, question) {
      renderAssessment.call(this, view, question);
      decorateQuestionFigure(view.querySelector('[data-assessment-figure]'));
    };
  }, { once: true });
})();

/* Keep the last explanation above the sticky action and sticky figure flush below #app-header. */
addEventListener('load', () => {
  const app = window.App;
  const view = document.getElementById('app-view');
  const header = document.getElementById('app-header');
  const syncHeaderHeight = () => {
    if (header) view.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  };
  if (header) {
    syncHeaderHeight();
    new ResizeObserver(syncHeaderHeight).observe(header);
  }
  const observer = new ResizeObserver(([entry]) => {
    view.style.setProperty('--guide-action-clearance', (entry.target.getBoundingClientRect().height + 8) + 'px');
  });
  const render = app.render;
  let entryId;
  app.render = function() {
    const { phase, levelIdx, questionIdx, assStage, assIdx } = this.state;
    const next = phase === 'QUIZ' ? `quiz-${levelIdx}-${questionIdx}` :
      phase === 'ASSESSMENT' ? `assessment-${assStage}-${assIdx}` : undefined;
    observer.disconnect();
    const result = render.call(this);
    syncHeaderHeight();
    const bar = view.querySelector('.actions-bar:has(#btn-start-quiz)');
    if (bar) {
      view.style.setProperty('--guide-action-clearance', (bar.getBoundingClientRect().height + 8) + 'px');
      observer.observe(bar);
    } else view.style.removeProperty('--guide-action-clearance');
    if (next && next !== entryId) window.scrollTo({top:0, behavior:'instant'});
    entryId = next;
    return result;
  };
}, {once:true});

/* Display figure attribution and license in student view, synced with figures-attribution.json. */
(() => {
  'use strict';
  const FIGURE_ATTRIBUTIONS = {
  "figures/sex-differentiation-karyotype.svg": {
    "source": "Claude 依教案包圖稿說明繪製之原創向量圖（參考課本 生理 CH11 p.2 表11-1）",
    "license": "教案包教學用",
    "modified": "原創示意圖，非原圖轉載；中英並呈，號圈 1–7 內建於圖中，反白時其餘淡化。"
  },
  "figures/sex-differentiation-meiosis.svg": {
    "source": "Claude 依教案包圖稿說明繪製之原創向量圖（參考課本 生理 CH11 p.8、p.17）",
    "license": "教案包教學用",
    "modified": "原創示意圖，非原圖轉載；中英並呈，號圈 1–8 內建於圖中，反白時其餘淡化。"
  },
  "figures/sex-differentiation-gonad.svg": {
    "source": "Claude 依教案包圖稿說明繪製之原創向量圖（參考課本 生理 CH11 p.3）",
    "license": "教案包教學用",
    "modified": "原創示意圖，非原圖轉載；中英並呈，號圈 1–6 內建於圖中，反白時其餘淡化。"
  },
  "figures/sex-differentiation-ducts.svg": {
    "source": "Claude 依教案包圖稿說明繪製之原創向量圖（參考課本 生理 CH11 p.4–5）",
    "license": "教案包教學用",
    "modified": "原創示意圖，非原圖轉載；中英並呈，號圈 1–9 內建於圖中，反白時其餘淡化。"
  }
};

  function ensureCreditFooter() {
    const app = document.getElementById('app');
    if (!app) return null;
    let footer = app.querySelector('footer.figure-credit-footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.className = 'figure-credit-footer';
      const details = document.createElement('details');
      details.className = 'figure-credit';
      const summary = document.createElement('summary');
      summary.textContent = '圖的出處與授權';
      const body = document.createElement('div');
      body.className = 'figure-credit-body';
      details.append(summary, body);
      footer.append(details);
      app.append(footer);
    }
    return footer;
  }

  function renderCredit() {
    const footer = ensureCreditFooter();
    if (!footer) return;
    const body = footer.querySelector('.figure-credit-body');
    const view = document.getElementById('app-view');
    const imgs = [...(view?.querySelectorAll('img') || [])]
      .map(img => img.getAttribute('src'))
      .filter(Boolean);
    const uniqueSrcs = [...new Set(imgs)];
    body.replaceChildren();
    if (!uniqueSrcs.length) {
      const p = document.createElement('p');
      p.textContent = '本畫面未顯示圖片。';
      body.append(p);
      return;
    }
    for (const src of uniqueSrcs) {
      const row = FIGURE_ATTRIBUTIONS[src];
      if (!row) continue;
      for (const line of [
        `來源：${row.source}`,
        `授權：${row.license}`,
        `說明：${row.modified === false ? '未修改原圖' : row.modified}`,
      ]) {
        const p = document.createElement('p');
        const re = /https:\/\/[^\s；;]+/g;
        let lastIdx = 0;
        let m;
        while ((m = re.exec(line)) !== null) {
          if (m.index > lastIdx) p.append(line.slice(lastIdx, m.index));
          const link = document.createElement('a');
          link.href = m[0];
          link.style.cssText = "display:inline-flex;align-items:center;min-height:44px;";
          link.textContent = line.startsWith('授權') ? '授權條款' : '原圖頁';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          p.append(link);
          lastIdx = m.index + m[0].length;
        }
        if (lastIdx === 0) {
          p.textContent = line;
        } else if (lastIdx < line.length) {
          p.append(line.slice(lastIdx));
        }
        body.append(p);
      }
    }
  }

  addEventListener('load', () => {
    const app = window.App;
    if (!app) return;
    const origRender = app.render;
    app.render = function() {
      const res = origRender.call(this);
      renderCredit();
      return res;
    };
    renderCredit();
  }, { once: true });
})();
