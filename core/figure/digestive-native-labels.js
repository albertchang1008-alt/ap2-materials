// The raster already contains the leaders. Lay out labels at those terminals.
(() => {
  'use strict';
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(value, Math.max(lo, hi)));
  const returnedCues = new Set(['d6-l1-q1', 'd7-l1-q1', 'd7-l2-q1']);
  function redState(view) {
    const {questionId} = view.state;
    return !!view.data.r2Red && (!questionId || view.data.r2RedQuestions.includes(questionId));
  }
  function attachment(view, node) {
    return (redState(view) && view.data.r2Red[node.id]) ||
      view.data.r2Variants?.[view.state.questionId]?.[node.id] ||
      view.data.r2Native?.[node.id] || {head:node.labelAnchor || node.marker, side:node.nativeLabelSide};
  }
  function draw(view, create) {
    if (!view.data.r2Native) return;
    const active = new Map([...view.state.nodes, ...(view.state.navLabels || [])].map(node => [node.id,node]));
    const annotations = new Map([...active].map(([id,node]) => [id,attachment(view,node)]));
    if (redState(view)) for (const [id,item] of Object.entries(view.data.r2Red)) annotations.set(id,item);
    if (view.state.ductLabelSides) {
      for (const id of view.state.focus) {
        const path = view.data.printedDuctLeaders?.[id];
        if (path) annotations.set(id, {kind:'red', paths:[path], strokeWidth:7.5});
      }
    }
    const layer = create('g', {'data-r2-leaders':'', 'pointer-events':'none'});
    const hiddenLeaders = view.data.r2HiddenLeaders?.[view.state.questionId];
    for (const [id, spec] of annotations) {
      if (hiddenLeaders?.includes(id)) continue;
      const isRed = spec.kind === 'red';
      const color = isRed ? '#ad2035' : '#163d34';
      for (const line of spec.paths || []) {
        layer.append(create('polyline', {
          points:line.map(point=>point.join(',')).join(' '), fill:'none', stroke:color,
          'stroke-width':spec.strokeWidth ?? (isRed ? 3.6 : 3), 'stroke-linecap':'round','stroke-linejoin':'round',
          [isRed ? 'data-red-leader' : 'data-exception-leader']:id,
        }));
        if (!isRed) {
          const [cx,cy] = line.at(-1);
          layer.append(create('circle',{cx,cy,r:5,fill:color,'data-exception-tip':id}));
        }
      }
    }
    view.svg.append(layer);
  }
  function size(view, ratio, scale) {
    const [left, top, width, height] = view.visibleBox();
    const padding = 6 / ratio;
    const inside = ([x,y]) => x >= left && x <= left+width && y >= top && y <= top+height;
    const fontSize = 14 * scale / ratio;
    const numberFont = (view.data.nativeNumberFont ?? 14) * scale;
    const nodes = new Map([
      ...view.state.nodes, ...(view.state.navLabels || []),
    ].map(node => [node.id, node]));
    const labels = [];
    for (const mark of view.svg.querySelectorAll('[data-number-id]')) {
      const node = nodes.get(mark.dataset.numberId);
      const spec = attachment(view,node);
      if (view.data.r2Native && !inside(spec.head)) {
        mark.dataset.teacherPending = 'outside-frame';
        continue;
      }
      const [x, y] = spec.head;
      const circle = mark.querySelector('circle');
      const text = mark.querySelector('text');
      circle.setAttribute('cx', x);
      circle.setAttribute('cy', y);
      circle.setAttribute('r', (numberFont + 3) / (2 * ratio));
      text.setAttribute('x', x);
      text.setAttribute('y', y);
      text.setAttribute('font-size', numberFont / ratio);
      mark.dataset.originalPlacement = spec.kind || 'native';
    }
    for (const dot of view.svg.querySelectorAll('.focus-tip')) dot.setAttribute('r', 4 / ratio);
    const selector = '[data-nav-label],[data-multi-badge],[data-path-badge],[data-chinese-overlay],[data-question-badge]';
    for (const group of view.svg.querySelectorAll(selector)) {
      const separated = group.hasAttribute('data-question-badge') && returnedCues.has(view.state.questionId);
      const id = group.dataset.navLabel || group.dataset.multiBadge || group.dataset.pathBadge ||
        (separated ? group.dataset.badgeNode : view.state.focus[0]);
      const node = nodes.get(id);
      if (!node) continue;
      const spec = attachment(view,node);
      const [x,y] = spec.head;
      if (view.data.r2Native && !inside(spec.head)) {
        group.dataset.teacherPending = 'outside-frame';
        group.style.display = 'none';
        continue;
      }
      const text = group.querySelector('text');
      const rect = group.querySelector('rect');
      text.setAttribute('font-size', fontSize);
      const ductSides = view.state.ductLabelSides;
      const inline = ductSides && group.hasAttribute('data-path-badge');
      const spans = inline ? [] : [...text.children];
      const maxLength = Math.max(1, ...(spans.length ? spans : [text]).map(line => [...line.textContent].length));
      const actualWidth = spans.length ? 0 : text.getBBox().width;
      const w = (inline ? actualWidth : Math.max(maxLength * fontSize, actualWidth)) + 2 * padding;
      const h = Math.max(group.dataset.navLabel ? 44 / ratio : 0,
        Math.max(1, spans.length) * (fontSize + 1 / ratio) + padding);
      const side = ductSides?.[id] ?? spec.side;
      const upperLeft = side === 'upper-left';
      let cueGap = separated ? 10 / ratio : 0;
      if (ductSides && view.data.printedDuctLeaders?.[id]) {
        cueGap = (side === 'bottom' || upperLeft ? 8 : 2) / ratio;
      }
      if (separated) group.dataset.separatedCue = id;
      const candidates = [0,-.22,.22,-.44,.44].map(offset => {
        const bx = side === 'left' || upperLeft ? x - w - cueGap : side === 'right' ? x + cueGap : x - w / 2 + w * offset;
        const by = upperLeft ? y - h : side === 'top' ? y - h - cueGap : side === 'bottom' ? y + cueGap : y - h / 2 + h * offset;
        return [clamp(bx, left + padding, left + width - w - padding),
          clamp(by, top + padding, top + height - h - padding), w, h];
      });
      labels.push({rect, text, spans, candidates});
    }
    const gap = 2 / ratio;
    const separate = ([x,y,w,h], [a,b,c,d]) => x+w+gap<=a || a+c+gap<=x || y+h+gap<=b || b+d+gap<=y;
    const placed=[];
    let attempts=0;
    function pack(i) {
      if (i === labels.length) return true;
      for (const box of labels[i].candidates) {
        if (++attempts > 10000) return false;
        if (!placed.every(other => separate(box,other))) continue;
        placed.push(box);
        if (pack(i+1)) return true;
        placed.pop();
      }
      return false;
    }
    const packed=pack(0);
    labels.forEach(({rect,text,spans,candidates}, i) => {
      const [x,y,w,h]=packed?placed[i]:candidates[0];
      for (const [key,val] of Object.entries({x,y,width:w,height:h,rx:padding,ry:padding})) rect.setAttribute(key,val);
      text.setAttribute('x',x+w/2);
      text.setAttribute('y',y+h/2);
      spans.forEach((span,j)=>{
        span.setAttribute('x',x+w/2);
        span.setAttribute('y',y+h/2+(j-(spans.length-1)/2)*(fontSize+1/ratio));
      });
    });
  }
  window.TryoutNativeLabels = {size, attachment, draw};
})();
