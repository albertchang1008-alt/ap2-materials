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

  const FIGURE_OVERLAYS = {
  "figures/male-reproductive-overview.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        303.4,
        389.0
      ],
      "center": [
        202,
        400
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        332.6,
        396.2
      ],
      "center": [
        202,
        500
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        313.3,
        212.2
      ],
      "center": [
        202,
        240
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        471.1,
        172.1
      ],
      "center": [
        595,
        230
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        448.1,
        225.7
      ],
      "center": [
        595,
        323
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        412.8,
        235.9
      ],
      "center": [
        595,
        417
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        453.2,
        281.1
      ],
      "center": [
        595,
        511
      ]
    },
    {
      "id": "pin-8",
      "num": 8,
      "tip": [
        407.3,
        164.8
      ],
      "center": [
        202,
        153
      ]
    },
    {
      "id": "pin-9",
      "num": 9,
      "tip": [
        514.8,
        183.1
      ],
      "center": [
        595,
        137
      ]
    }
  ],
  "figures/male-reproductive-overview-quiz.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        303.4,
        389.0
      ],
      "center": [
        202,
        400
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        332.6,
        396.2
      ],
      "center": [
        202,
        500
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        313.3,
        212.2
      ],
      "center": [
        202,
        240
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        471.1,
        172.1
      ],
      "center": [
        595,
        230
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        448.1,
        225.7
      ],
      "center": [
        595,
        323
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        412.8,
        235.9
      ],
      "center": [
        595,
        417
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        453.2,
        281.1
      ],
      "center": [
        595,
        511
      ]
    },
    {
      "id": "pin-8",
      "num": 8,
      "tip": [
        407.3,
        164.8
      ],
      "center": [
        202,
        153
      ]
    },
    {
      "id": "pin-9",
      "num": 9,
      "tip": [
        514.8,
        183.1
      ],
      "center": [
        595,
        137
      ]
    }
  ],
  "figures/male-reproductive-testis.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        396.1,
        430.3
      ],
      "center": [
        598,
        533
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        441.5,
        352.7
      ],
      "center": [
        598,
        430
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        448.8,
        305.5
      ],
      "center": [
        598,
        323
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        355.5,
        355.8
      ],
      "center": [
        202,
        505
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        364.6,
        327.9
      ],
      "center": [
        202,
        410
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        385.5,
        293.4
      ],
      "center": [
        202,
        315
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        468.7,
        267.9
      ],
      "center": [
        598,
        210
      ]
    },
    {
      "id": "pin-8",
      "num": 8,
      "tip": [
        298.6,
        306.7
      ],
      "center": [
        202,
        220
      ]
    }
  ],
  "figures/male-reproductive-testis-quiz.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        396.1,
        430.3
      ],
      "center": [
        598,
        533
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        441.5,
        352.7
      ],
      "center": [
        598,
        430
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        448.8,
        305.5
      ],
      "center": [
        598,
        323
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        355.5,
        355.8
      ],
      "center": [
        202,
        505
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        364.6,
        327.9
      ],
      "center": [
        202,
        410
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        385.5,
        293.4
      ],
      "center": [
        202,
        315
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        468.7,
        267.9
      ],
      "center": [
        598,
        210
      ]
    },
    {
      "id": "pin-8",
      "num": 8,
      "tip": [
        298.6,
        306.7
      ],
      "center": [
        202,
        220
      ]
    }
  ],
  "figures/male-reproductive-urethra.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        404.8,
        223.1
      ],
      "center": [
        196,
        270
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        400.6,
        258.7
      ],
      "center": [
        552,
        305
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        318.2,
        266.0
      ],
      "center": [
        196,
        435
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        390.2,
        205.8
      ],
      "center": [
        196,
        140
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        433.2,
        258.7
      ],
      "center": [
        552,
        200
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        421.7,
        275.6
      ],
      "center": [
        552,
        410
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        401.7,
        292.1
      ],
      "center": [
        552,
        510
      ]
    }
  ],
  "figures/male-reproductive-penis.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        611.5,
        278.5
      ],
      "center": [
        485,
        145
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        628.2,
        390.8
      ],
      "center": [
        485,
        435
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        625.3,
        376.1
      ],
      "center": [
        485,
        290
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        95.8,
        212.4
      ],
      "center": [
        112,
        100
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        239.8,
        364.2
      ],
      "center": [
        112,
        495
      ]
    }
  ],
  "figures/male-reproductive-scrotum.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        118.0,
        300.0
      ],
      "center": [
        115,
        462
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        422.0,
        340.0
      ],
      "center": [
        465,
        462
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        328.0,
        300.0
      ],
      "center": [
        300,
        462
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        655.0,
        237.0
      ],
      "center": [
        652,
        118
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        605.0,
        237.0
      ],
      "center": [
        425,
        118
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        671.0,
        257.0
      ],
      "center": [
        655,
        462
      ]
    },
    {
      "id": "pin-7",
      "num": 7,
      "tip": [
        655.0,
        146.0
      ],
      "center": [
        588,
        54
      ]
    }
  ]
};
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

    const MECHANISM_SVGS = {"figures/male-reproductive-erection.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <rect x=\"14\" y=\"14\" width=\"498\" height=\"516\" rx=\"18\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n  <text x=\"263\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"25\" font-weight=\"700\" fill=\"#0369a1\">勃起（Erection）</text>\n  <rect x=\"524\" y=\"14\" width=\"262\" height=\"516\" rx=\"18\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n  <text x=\"655\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"25\" font-weight=\"700\" fill=\"#b45309\">射精（Ejaculation）</text>\n\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"28\" y=\"66\" width=\"248\" height=\"86\" rx=\"14\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"152\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"25\" font-weight=\"700\" fill=\"#14532d\">1 副交感神經</text>\n    <text x=\"152\" y=\"129\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" fill=\"#334155\">parasympathetic nerve</text>\n  </g>\n  <path d=\"M 152 154 L 152 180\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"28\" y=\"184\" width=\"248\" height=\"86\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"152\" y=\"213\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#0c4a6e\">2 一氧化氮（NO）</text>\n    <text x=\"152\" y=\"247\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" fill=\"#334155\">nitric oxide (NO)</text>\n  </g>\n  <path d=\"M 152 272 L 152 298\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"28\" y=\"302\" width=\"248\" height=\"96\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"152\" y=\"328\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0c4a6e\">3 環鳥苷單磷酸</text>\n    <text x=\"152\" y=\"354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0c4a6e\">（cGMP）</text>\n    <text x=\"152\" y=\"381\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" fill=\"#334155\">cyclic GMP (cGMP)</text>\n  </g>\n  <path d=\"M 152 400 L 152 426\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"28\" y=\"430\" width=\"468\" height=\"86\" rx=\"14\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"262\" y=\"458\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"23\" font-weight=\"700\" fill=\"#14532d\">5 海綿體平滑肌放鬆 → 小動脈擴張充血</text>\n    <text x=\"262\" y=\"492\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" fill=\"#334155\">cavernous smooth muscle relaxation → engorgement</text>\n  </g>\n\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"318\" y=\"294\" width=\"178\" height=\"114\" rx=\"14\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"407\" y=\"324\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#991b1b\">4 PDE5 分解</text>\n    <text x=\"407\" y=\"355\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"15\" fill=\"#334155\">phosphodiesterase-5</text>\n    <text x=\"407\" y=\"384\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"18\" font-weight=\"600\" fill=\"#991b1b\">（藥物抑制此處）</text>\n  </g>\n  <path d=\"M 316 352 L 280 352\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-dasharray=\"8 5\" marker-end=\"url(#arr-neg)\"/>\n  <circle cx=\"298\" cy=\"326\" r=\"14\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <line x1=\"290\" y1=\"326\" x2=\"306\" y2=\"326\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"540\" y=\"96\" width=\"230\" height=\"112\" rx=\"14\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"655\" y=\"132\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"25\" font-weight=\"700\" fill=\"#78350f\">6 交感神經</text>\n    <text x=\"655\" y=\"168\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" fill=\"#334155\">sympathetic nerve</text>\n  </g>\n  <path d=\"M 655 210 L 655 252\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"540\" y=\"256\" width=\"230\" height=\"122\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\"/>\n    <text x=\"655\" y=\"294\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"22\" font-weight=\"700\" fill=\"#0f172a\">輸精管與附屬腺</text>\n    <text x=\"655\" y=\"328\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"21\" font-weight=\"600\" fill=\"#0f172a\">平滑肌收縮（排精）</text>\n    <text x=\"655\" y=\"358\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Helvetica,Arial,sans-serif\" font-size=\"16\" fill=\"#475569\">emission</text>\n  </g>\n  <path d=\"M 655 380 L 655 416\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"540\" y=\"420\" width=\"230\" height=\"96\" rx=\"14\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"655\" y=\"454\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"21\" font-weight=\"700\" fill=\"#78350f\">陰莖海綿體肌收縮</text>\n    <text x=\"655\" y=\"488\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"21\" font-weight=\"600\" fill=\"#0f172a\">精液排出（射精）</text>\n  </g>\n\n  <rect x=\"14\" y=\"540\" width=\"772\" height=\"46\" rx=\"10\" fill=\"#ffffff\" stroke=\"#e2e8f0\" stroke-width=\"2\"/>\n  <line x1=\"40\" y1=\"563\" x2=\"92\" y2=\"563\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arr-pos)\"/>\n  <text x=\"108\" y=\"563\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"22\" font-weight=\"600\" fill=\"#0f172a\">實線箭頭：促進／引起</text>\n  <line x1=\"395\" y1=\"563\" x2=\"450\" y2=\"563\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-dasharray=\"8 5\" marker-end=\"url(#arr-neg)\"/>\n  <circle cx=\"420\" cy=\"563\" r=\"11\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <line x1=\"414\" y1=\"563\" x2=\"426\" y2=\"563\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <text x=\"466\" y=\"563\" dominant-baseline=\"central\" font-family=\"PingFang TC,Noto Sans CJK TC,sans-serif\" font-size=\"22\" font-weight=\"600\" fill=\"#0f172a\">虛線＋⊖：分解／抑制</text>\n</svg>"};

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
  "figures/male-reproductive-overview.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.2(c) Male Reproductive System: lateral view, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：自 2180×2553 原圖裁切 (c) 側面觀（1180×1023 JPEG 90），逐線修補移除原英文標字與引線且不遮蓋構造，加中英雙語標示與外殼動態編號 1–9。"
  },
  "figures/male-reproductive-overview-quiz.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.2(c) Male Reproductive System: lateral view, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：同教學版潔淨底圖與構圖，僅遮除選項 2、4、6、7 名稱，保留 1、3、5、8、9 名稱作為定位線索，編號由外殼動態疊加。"
  },
  "figures/male-reproductive-testis.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.4 Anatomy of the Testis, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：自原圖（743×686 JPEG 90，維持原寬不放大）逐線清除英文標字與引線且無缺口，於睪丸縱隔補繪網狀互通之睪丸網（rete testis）管道網以符合課本構造，保留頂端往腹股溝管箭頭，加中英雙語標示與外殼動態編號 1–8。"
  },
  "figures/male-reproductive-testis-quiz.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.4 Anatomy of the Testis, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：同教學版潔淨底圖與構圖，僅遮除選項 3、4、5、6 名稱，保留 1、2、7、8 名稱作為定位線索，編號由外殼動態疊加。"
  },
  "figures/male-reproductive-urethra.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.2(c) Male Reproductive System: lateral view（尿道區放大）, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：自 2180×2553 原圖潔淨裁切尿道與附屬腺區（960×720 JPEG 90），逐線修補移除原圖引線，加中英雙語標示與外殼動態編號 1–7。"
  },
  "figures/male-reproductive-penis.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.7 Cross-Sectional Anatomy of the Penis, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：自原圖（781×280 裁切區 JPEG 90，維持原寬不放大）逐線清除英文標字與引線，保留鬆弛側面觀與橫切面，重定尿道與尿道海綿體指點並補標 4 陰莖球與 5 龜頭。"
  },
  "figures/male-reproductive-scrotum.svg": {
    "source": "OpenStax, Anatomy and Physiology (1e), Fig. 27.3 The Scrotum and Testes, https://openstax.org/books/anatomy-and-physiology/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
    "license": "CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
    "modified": "已修改：自原圖（704×220 裁切區 JPEG 90，維持原寬不放大）逐線清除英文標字與引線，重定精索／輸精管／睪丸動脈指點於構造內，精索上方補向量箭頭標 7 往腹股溝管。"
  },
  "figures/male-reproductive-erection.svg": {
    "source": "Antigravity（Hydrogen）依生殖教案包 R2 圖稿說明原創純向量 SVG 流程圖（教案用途）",
    "license": "教案包教學用",
    "modified": "原創純向量流程圖，以實線箭頭示促進、虛線加 ⊖ 示抑制，標示中英名稱與狀態高亮區。"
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
