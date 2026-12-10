/*
 * floorplan.js
 * ---------------------------------------------------------------------------
 * مخططات المباني التفاعلية:
 * - توليد مخططات SVG احترافية برمجيًا (تعمل فورًا دون صور خارجية).
 * - تكبير/تصغير وتحريك بالسحب.
 * - دبابيس الأصول الملوّنة حسب الحالة.
 * - التقاط إحداثيات النقر (x% / y%) لاختيار موقع الأصل.
 * ---------------------------------------------------------------------------
 */

(function () {
  'use strict';

  const VIEW_W = 1000;
  const VIEW_H = 620;

  function escapeHTML(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  const ROOM_FILLS = {
    office: '#f4f8fc',
    public: '#f1f8f7',
    meeting: '#f5f3ff',
    tech: '#fff7ed',
    service: '#f8fafc',
    circulation: '#eef3f8',
    wet: '#eff6ff',
    storage: '#f8faf9'
  };

  function room(config) {
    const {
      x,
      y,
      w,
      h,
      label,
      sub = '',
      type = 'office',
      furniture = '',
      labelSize = 15
    } = config;
    const cx = x + w / 2;
    const cy = y + h / 2 + (sub ? -7 : 4);
    const fill = ROOM_FILLS[type] || ROOM_FILLS.office;
    return `
      <g class="fp-room-group">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" class="fp-room-wall" />
        ${furniture}
        <text x="${cx}" y="${cy}" text-anchor="middle" class="fp-room-label" style="font-size:${labelSize}px">${escapeHTML(label)}</text>
        ${
          sub
            ? `<text x="${cx}" y="${cy + 19}" text-anchor="middle" class="fp-room-sub">${escapeHTML(sub)}</text>`
            : ''
        }
      </g>`;
  }

  function door(x, y, direction = 'down') {
    const paths = {
      down: `M ${x - 20} ${y} L ${x} ${y} A 20 20 0 0 0 ${x} ${y + 20}`,
      up: `M ${x - 20} ${y} L ${x} ${y} A 20 20 0 0 1 ${x} ${y - 20}`,
      left: `M ${x} ${y - 20} L ${x} ${y} A 20 20 0 0 0 ${x - 20} ${y}`,
      right: `M ${x} ${y - 20} L ${x} ${y} A 20 20 0 0 1 ${x + 20} ${y}`
    };
    return `<path d="${paths[direction] || paths.down}" class="fp-door" />`;
  }

  function stairs(x, y, w, h) {
    const steps = [];
    const count = 7;
    for (let i = 1; i < count; i += 1) {
      const yy = y + (h / count) * i;
      steps.push(`<line x1="${x + 8}" y1="${yy}" x2="${x + w - 8}" y2="${yy}" class="fp-stair-line" />`);
    }
    return `<g>${steps.join('')}<path d="M ${x + w / 2} ${y + h - 14} V ${y + 16} M ${
      x + w / 2 - 6
    } ${y + 22} L ${x + w / 2} ${y + 16} L ${x + w / 2 + 6} ${y + 22}" class="fp-stair-arrow" /></g>`;
  }

  function elevator(x, y, w, h) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    return `
      <g class="fp-elevator">
        <rect x="${x + 16}" y="${y + 20}" width="${w - 32}" height="${h - 40}" rx="2" />
        <line x1="${cx}" y1="${y + 20}" x2="${cx}" y2="${y + h - 20}" />
        <path d="M ${cx - 12} ${cy} L ${cx - 5} ${cy - 7} L ${cx - 5} ${cy + 7} Z" />
        <path d="M ${cx + 12} ${cy} L ${cx + 5} ${cy - 7} L ${cx + 5} ${cy + 7} Z" />
      </g>`;
  }

  function desk(x, y, w = 52, h = 24, rotation = 0) {
    return `<g transform="rotate(${rotation} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="fp-furniture" /><circle cx="${
      x + w / 2
    }" cy="${y + h / 2}" r="3" class="fp-furniture-dot" /></g>`;
  }

  function floor1Svg() {
    return `
      <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="مخطط الطابق الأرضي" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="fpDots1" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" fill="#dbe6f0" />
          </pattern>
          <filter id="fpShadow1" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.10" />
          </filter>
        </defs>
        <rect width="${VIEW_W}" height="${VIEW_H}" fill="#f7fafc" />
        <rect width="${VIEW_W}" height="${VIEW_H}" fill="url(#fpDots1)" opacity="0.55" />
        <rect x="40" y="30" width="920" height="560" rx="10" fill="#ffffff" class="fp-outer-wall" filter="url(#fpShadow1)" />

        ${room({
          x: 60,
          y: 50,
          w: 230,
          h: 150,
          label: 'الاستقبال',
          sub: 'منطقة الزوار',
          type: 'public',
          furniture:
            desk(112, 125, 96, 26) +
            `<circle cx="180" cy="92" r="10" class="fp-chair" /><circle cx="214" cy="92" r="10" class="fp-chair" />
             <rect x="72" y="62" width="52" height="15" rx="4" class="fp-furniture" />
             <rect x="72" y="84" width="52" height="15" rx="4" class="fp-furniture" />`
        })}
        ${room({
          x: 300,
          y: 50,
          w: 220,
          h: 150,
          label: 'الأمن والمراقبة',
          sub: 'غرفة التحكم',
          type: 'tech',
          furniture:
            desk(328, 112, 70, 22) +
            desk(410, 112, 70, 22) +
            `<rect x="330" y="64" width="150" height="26" rx="3" class="fp-screen" />
             <line x1="346" y1="64" x2="346" y2="90" class="fp-screen-line" />
             <line x1="383" y1="64" x2="383" y2="90" class="fp-screen-line" />
             <line x1="420" y1="64" x2="420" y2="90" class="fp-screen-line" />
             <line x1="457" y1="64" x2="457" y2="90" class="fp-screen-line" />`
        })}
        ${room({
          x: 530,
          y: 50,
          w: 210,
          h: 150,
          label: 'مكاتب إدارية',
          sub: 'قسم العمليات',
          type: 'office',
          furniture:
            desk(552, 74, 56, 22) +
            desk(632, 74, 56, 22) +
            desk(552, 142, 56, 22) +
            desk(632, 142, 56, 22)
        })}
        ${room({
          x: 750,
          y: 50,
          w: 190,
          h: 150,
          label: 'قاعة التدريب',
          sub: '12 مقعدًا',
          type: 'meeting',
          furniture:
            `<ellipse cx="845" cy="128" rx="55" ry="22" class="fp-furniture" />
             <circle cx="800" cy="92" r="8" class="fp-chair" /><circle cx="833" cy="84" r="8" class="fp-chair" />
             <circle cx="866" cy="84" r="8" class="fp-chair" /><circle cx="898" cy="92" r="8" class="fp-chair" />`
        })}
        ${room({
          x: 60,
          y: 210,
          w: 880,
          h: 80,
          label: 'الممر الرئيسي',
          type: 'circulation',
          labelSize: 14,
          furniture: `<line x1="85" y1="250" x2="915" y2="250" stroke="#c9d8e5" stroke-width="2" stroke-dasharray="10 10" />`
        })}
        ${room({
          x: 60,
          y: 300,
          w: 210,
          h: 150,
          label: 'غرفة الكهرباء',
          sub: 'ELEC-01',
          type: 'tech',
          furniture:
            `<rect x="92" y="328" width="38" height="88" rx="3" class="fp-panel" />
             <rect x="148" y="328" width="38" height="88" rx="3" class="fp-panel" />
             <rect x="204" y="328" width="38" height="88" rx="3" class="fp-panel" />
             <line x1="111" y1="344" x2="111" y2="382" class="fp-panel-line" />`
        })}
        ${room({
          x: 280,
          y: 300,
          w: 190,
          h: 150,
          label: 'غرفة المضخات',
          sub: 'FIRE-01',
          type: 'tech',
          furniture:
            `<circle cx="330" cy="376" r="25" class="fp-machine" /><circle cx="330" cy="376" r="9" class="fp-machine-core" />
             <circle cx="410" cy="376" r="19" class="fp-machine" /><circle cx="410" cy="376" r="7" class="fp-machine-core" />
             <line x1="355" y1="376" x2="391" y2="376" class="fp-pipe" />`
        })}
        ${room({
          x: 480,
          y: 300,
          w: 180,
          h: 150,
          label: 'غرفة الخدمات',
          sub: 'مستلزمات النظافة',
          type: 'service',
          furniture:
            `<rect x="506" y="330" width="55" height="62" rx="3" class="fp-furniture" />
             <rect x="576" y="330" width="55" height="62" rx="3" class="fp-furniture" />`
        })}
        ${room({
          x: 670,
          y: 300,
          w: 120,
          h: 150,
          label: 'السلالم',
          type: 'circulation',
          labelSize: 13,
          furniture: stairs(686, 346, 88, 78)
        })}
        ${room({
          x: 800,
          y: 300,
          w: 140,
          h: 150,
          label: 'المصعد',
          sub: 'ELEV-01',
          type: 'tech',
          labelSize: 13,
          furniture: elevator(818, 334, 104, 82)
        })}
        ${room({
          x: 60,
          y: 460,
          w: 350,
          h: 110,
          label: 'الكافتيريا',
          sub: 'منطقة استراحة',
          type: 'public',
          furniture:
            `<circle cx="120" cy="520" r="19" class="fp-furniture" />
             <circle cx="188" cy="520" r="19" class="fp-furniture" />
             <circle cx="256" cy="520" r="19" class="fp-furniture" />
             <circle cx="120" cy="520" r="5" class="fp-furniture-dot" />
             <circle cx="188" cy="520" r="5" class="fp-furniture-dot" />
             <circle cx="256" cy="520" r="5" class="fp-furniture-dot" />`
        })}
        ${room({
          x: 420,
          y: 460,
          w: 250,
          h: 110,
          label: 'دورات المياه',
          sub: 'رجال / نساء',
          type: 'wet',
          furniture:
            `<rect x="448" y="486" width="42" height="55" rx="3" class="fp-furniture" />
             <rect x="504" y="486" width="42" height="55" rx="3" class="fp-furniture" />
             <rect x="560" y="486" width="42" height="55" rx="3" class="fp-furniture" />`
        })}
        ${room({
          x: 680,
          y: 460,
          w: 260,
          h: 110,
          label: 'المستودع',
          sub: 'قطع الغيار',
          type: 'storage',
          furniture:
            `<rect x="708" y="486" width="196" height="18" rx="3" class="fp-furniture" />
             <rect x="708" y="522" width="196" height="18" rx="3" class="fp-furniture" />`
        })}

        ${door(180, 200, 'up')}
        ${door(390, 200, 'up')}
        ${door(620, 200, 'up')}
        ${door(845, 200, 'up')}
        ${door(165, 300, 'down')}
        ${door(375, 300, 'down')}
        ${door(565, 300, 'down')}
        ${door(730, 300, 'down')}
        ${door(870, 300, 'down')}
        ${door(180, 460, 'up')}
        ${door(540, 460, 'up')}
        ${door(800, 460, 'up')}

        <line x1="62" y1="34" x2="190" y2="34" class="fp-window" />
        <line x1="300" y1="34" x2="450" y2="34" class="fp-window" />
        <line x1="530" y1="34" x2="700" y2="34" class="fp-window" />
        <line x1="40" y1="100" x2="40" y2="180" class="fp-window" />
        <line x1="960" y1="100" x2="960" y2="180" class="fp-window" />
        <line x1="40" y1="350" x2="40" y2="420" class="fp-window" />
        <line x1="960" y1="480" x2="960" y2="540" class="fp-window" />

        <g class="fp-scale" transform="translate(55 17)">
          <line x1="0" y1="0" x2="70" y2="0" />
          <line x1="0" y1="-4" x2="0" y2="4" />
          <line x1="70" y1="-4" x2="70" y2="4" />
          <text x="35" y="-6" text-anchor="middle">5 م</text>
        </g>
      </svg>`;
  }

  function floor2Svg() {
    return `
      <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="مخطط الطابق الأول" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="fpDots2" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" fill="#dbe6f0" />
          </pattern>
          <filter id="fpShadow2" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f172a" flood-opacity="0.10" />
          </filter>
        </defs>
        <rect width="${VIEW_W}" height="${VIEW_H}" fill="#f7fafc" />
        <rect width="${VIEW_W}" height="${VIEW_H}" fill="url(#fpDots2)" opacity="0.55" />
        <rect x="40" y="30" width="920" height="560" rx="10" fill="#ffffff" class="fp-outer-wall" filter="url(#fpShadow2)" />

        ${room({
          x: 60,
          y: 50,
          w: 300,
          h: 170,
          label: 'مساحة العمل المفتوحة',
          sub: 'فريق التشغيل',
          type: 'office',
          furniture:
            desk(84, 80, 60, 24) +
            desk(166, 80, 60, 24) +
            desk(248, 80, 60, 24) +
            desk(84, 134, 60, 24) +
            desk(166, 134, 60, 24) +
            desk(248, 134, 60, 24) +
            desk(84, 188, 60, 20) +
            desk(166, 188, 60, 20) +
            desk(248, 188, 60, 20)
        })}
        ${room({
          x: 380,
          y: 50,
          w: 230,
          h: 150,
          label: 'غرفة الاجتماعات',
          sub: 'HVAC-001',
          type: 'meeting',
          furniture:
            `<ellipse cx="495" cy="130" rx="68" ry="28" class="fp-furniture" />
             <circle cx="440" cy="92" r="8" class="fp-chair" /><circle cx="480" cy="84" r="8" class="fp-chair" />
             <circle cx="520" cy="84" r="8" class="fp-chair" /><circle cx="552" cy="92" r="8" class="fp-chair" />`
        })}
        ${room({
          x: 630,
          y: 50,
          w: 180,
          h: 150,
          label: 'مكتب المدير',
          type: 'office',
          furniture: desk(680, 105, 80, 28) + `<circle cx="720" cy="152" r="10" class="fp-chair" />`
        })}
        ${room({
          x: 830,
          y: 50,
          w: 110,
          h: 150,
          label: 'المالية',
          type: 'office',
          labelSize: 13,
          furniture: desk(848, 86, 48, 20) + desk(848, 132, 48, 20)
        })}
        ${room({
          x: 60,
          y: 230,
          w: 880,
          h: 70,
          label: 'الممر الرئيسي',
          type: 'circulation',
          labelSize: 14,
          furniture: `<line x1="85" y1="265" x2="915" y2="265" stroke="#c9d8e5" stroke-width="2" stroke-dasharray="10 10" />`
        })}
        ${room({
          x: 60,
          y: 310,
          w: 210,
          h: 150,
          label: 'غرفة الخوادم',
          sub: 'AHU-02',
          type: 'tech',
          furniture:
            `<rect x="86" y="338" width="34" height="82" rx="3" class="fp-panel" />
             <rect x="136" y="338" width="34" height="82" rx="3" class="fp-panel" />
             <rect x="186" y="338" width="34" height="82" rx="3" class="fp-panel" />
             <line x1="103" y1="354" x2="103" y2="390" class="fp-panel-line" />`
        })}
        ${room({
          x: 290,
          y: 310,
          w: 180,
          h: 150,
          label: 'غرفة المعدات',
          sub: 'AHU / كهرباء',
          type: 'tech',
          furniture:
            `<rect x="320" y="336" width="52" height="80" rx="4" class="fp-machine" />
             <circle cx="346" cy="360" r="14" class="fp-machine-core" />
             <rect x="392" y="336" width="50" height="80" rx="4" class="fp-panel" />`
        })}
        ${room({
          x: 490,
          y: 310,
          w: 200,
          h: 150,
          label: 'صالة الاستراحة',
          sub: 'الموظفون',
          type: 'public',
          furniture:
            `<rect x="520" y="370" width="94" height="30" rx="8" class="fp-furniture" />
             <rect x="520" y="338" width="94" height="20" rx="6" class="fp-furniture" />
             <circle cx="640" cy="360" r="13" class="fp-furniture" />`
        })}
        ${room({
          x: 710,
          y: 310,
          w: 110,
          h: 150,
          label: 'السلالم',
          type: 'circulation',
          labelSize: 13,
          furniture: stairs(724, 356, 82, 78)
        })}
        ${room({
          x: 840,
          y: 310,
          w: 100,
          h: 150,
          label: 'المصعد',
          type: 'tech',
          labelSize: 13,
          furniture: elevator(854, 344, 72, 82)
        })}
        ${room({
          x: 60,
          y: 470,
          w: 310,
          h: 100,
          label: 'الأرشيف',
          sub: 'ملفات إدارية',
          type: 'storage',
          furniture:
            `<rect x="86" y="498" width="258" height="16" rx="3" class="fp-furniture" />
             <rect x="86" y="530" width="258" height="16" rx="3" class="fp-furniture" />`
        })}
        ${room({
          x: 390,
          y: 470,
          w: 220,
          h: 100,
          label: 'دورات المياه',
          type: 'wet',
          furniture:
            `<rect x="416" y="496" width="38" height="50" rx="3" class="fp-furniture" />
             <rect x="468" y="496" width="38" height="50" rx="3" class="fp-furniture" />
             <rect x="520" y="496" width="38" height="50" rx="3" class="fp-furniture" />`
        })}
        ${room({
          x: 630,
          y: 470,
          w: 310,
          h: 100,
          label: 'قاعة اجتماعات صغيرة',
          sub: 'غرفة العروض',
          type: 'meeting',
          furniture:
            `<rect x="676" y="510" width="140" height="28" rx="5" class="fp-furniture" />
             <circle cx="690" cy="486" r="7" class="fp-chair" /><circle cx="740" cy="486" r="7" class="fp-chair" />
             <circle cx="790" cy="486" r="7" class="fp-chair" />`
        })}

        ${door(210, 220, 'up')}
        ${door(495, 200, 'up')}
        ${door(720, 200, 'up')}
        ${door(885, 200, 'up')}
        ${door(165, 310, 'down')}
        ${door(380, 310, 'down')}
        ${door(590, 310, 'down')}
        ${door(765, 310, 'down')}
        ${door(890, 310, 'down')}
        ${door(215, 470, 'up')}
        ${door(500, 470, 'up')}
        ${door(785, 470, 'up')}

        <line x1="62" y1="34" x2="190" y2="34" class="fp-window" />
        <line x1="380" y1="34" x2="560" y2="34" class="fp-window" />
        <line x1="630" y1="34" x2="810" y2="34" class="fp-window" />
        <line x1="40" y1="100" x2="40" y2="180" class="fp-window" />
        <line x1="960" y1="100" x2="960" y2="170" class="fp-window" />
        <line x1="40" y1="360" x2="40" y2="430" class="fp-window" />
        <line x1="960" y1="360" x2="960" y2="430" class="fp-window" />

        <g class="fp-scale" transform="translate(55 17)">
          <line x1="0" y1="0" x2="70" y2="0" />
          <line x1="0" y1="-4" x2="0" y2="4" />
          <line x1="70" y1="-4" x2="70" y2="4" />
          <text x="35" y="-6" text-anchor="middle">5 م</text>
        </g>
      </svg>`;
  }

  function getFloorSvg(planKey) {
    if (String(planKey).includes('floor2')) return floor2Svg();
    if (String(planKey).includes('floor1')) return floor1Svg();
    return genericSvg();
  }

  function genericSvg() {
    return `
      <svg viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="مخطط الطابق" xmlns="http://www.w3.org/2000/svg">
        <rect width="${VIEW_W}" height="${VIEW_H}" fill="#f7fafc" />
        <rect x="40" y="30" width="920" height="560" rx="10" fill="#ffffff" class="fp-outer-wall" />
        ${room({ x: 60, y: 50, w: 420, h: 220, label: 'منطقة مفتوحة', type: 'office' })}
        ${room({ x: 500, y: 50, w: 440, h: 220, label: 'مكاتب', type: 'office' })}
        ${room({ x: 60, y: 290, w: 880, h: 80, label: 'الممر الرئيسي', type: 'circulation' })}
        ${room({ x: 60, y: 390, w: 300, h: 180, label: 'غرفة تقنية', type: 'tech' })}
        ${room({ x: 380, y: 390, w: 260, h: 180, label: 'خدمات', type: 'service' })}
        ${room({ x: 660, y: 390, w: 280, h: 180, label: 'منطقة أخرى', type: 'storage' })}
      </svg>`;
  }

  function statusClass(status) {
    if (status === 'out_of_service') return 'danger';
    if (status === 'needs_maintenance') return 'warn';
    return 'ok';
  }

  function pinHtml(asset, selected) {
    const x = clamp(Number(asset.x) || 50, 1, 99);
    const y = clamp(Number(asset.y) || 50, 1, 99);
    return `
      <button
        type="button"
        class="fp-pin fp-pin--${statusClass(asset.status)} ${selected ? 'is-selected' : ''}"
        style="left:${x}%;top:${y}%"
        data-asset-id="${escapeHTML(asset.id)}"
        aria-label="${escapeHTML(asset.name)} — ${escapeHTML(asset.room || '')}"
        title="${escapeHTML(asset.name)}"
      >
        <span class="fp-pin-marker">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z"/>
          </svg>
        </span>
        <span class="fp-pin-label">${escapeHTML(asset.name)}</span>
      </button>`;
  }

  class InteractiveFloorPlan {
    constructor(container, options = {}) {
      if (!container) throw new Error('حاوية المخطط غير موجودة.');
      this.container = container;
      this.options = options;
      this.assets = [];
      this.selectedId = options.selectedId || null;
      this.scale = 1;
      this.tx = 0;
      this.ty = 0;
      this.drag = null;
      this.suppressClick = false;
      this.abort = new AbortController();

      this.container.classList.add('fp-viewport');
      this.container.innerHTML = `
        <div class="fp-stage">
          <div class="fp-map"></div>
          <div class="fp-pins" role="group" aria-label="أصول الطابق"></div>
        </div>
        <div class="fp-zoom-help">اسحب للتحريك · استخدم العجلة للتكبير</div>`;

      this.stage = this.container.querySelector('.fp-stage');
      this.mapEl = this.container.querySelector('.fp-map');
      this.pinsEl = this.container.querySelector('.fp-pins');

      this.setPlan(options.planKey || 'generated:floor1');
      this.bind();
      this.applyTransform();
    }

    setPlan(planKey) {
      this.planKey = planKey;
      this.mapEl.innerHTML = getFloorSvg(planKey);
      this.reset(false);
    }

    setAssets(assets) {
      this.assets = Array.isArray(assets) ? assets : [];
      this.pinsEl.innerHTML = this.assets.map((asset) => pinHtml(asset, asset.id === this.selectedId)).join('');
    }

    setSelected(assetId) {
      this.selectedId = assetId;
      this.pinsEl.querySelectorAll('.fp-pin').forEach((pin) => {
        pin.classList.toggle('is-selected', pin.dataset.assetId === assetId);
      });
    }

    bind() {
      const { signal } = this.abort;

      this.container.addEventListener(
        'click',
        (event) => {
          if (this.suppressClick) {
            this.suppressClick = false;
            return;
          }
          const pin = event.target.closest('.fp-pin');
          if (pin) {
            event.stopPropagation();
            this.setSelected(pin.dataset.assetId);
            const asset = this.assets.find((item) => item.id === pin.dataset.assetId);
            if (asset && typeof this.options.onAssetClick === 'function') {
              this.options.onAssetClick(asset);
            }
            return;
          }
          if (typeof this.options.onMapClick === 'function' && this.mapEl.contains(event.target)) {
            const coords = this.getCoordinates(event);
            if (coords) this.options.onMapClick(coords);
          }
        },
        { signal }
      );

      this.container.addEventListener(
        'pointerdown',
        (event) => {
          if (event.button !== 0 || event.target.closest('.fp-pin')) return;
          this.drag = {
            startX: event.clientX,
            startY: event.clientY,
            tx: this.tx,
            ty: this.ty,
            moved: false,
            pointerId: event.pointerId
          };
          this.container.classList.add('is-panning');
          try {
            this.container.setPointerCapture(event.pointerId);
          } catch (error) {
            /* ignore */
          }
        },
        { signal }
      );

      this.container.addEventListener(
        'pointermove',
        (event) => {
          if (!this.drag) return;
          const dx = event.clientX - this.drag.startX;
          const dy = event.clientY - this.drag.startY;
          if (Math.abs(dx) + Math.abs(dy) > 3) this.drag.moved = true;
          this.tx = this.drag.tx + dx;
          this.ty = this.drag.ty + dy;
          this.applyTransform();
        },
        { signal }
      );

      const endDrag = (event) => {
        if (!this.drag) return;
        if (this.drag.moved) {
          this.suppressClick = true;
          window.setTimeout(() => {
            this.suppressClick = false;
          }, 50);
        }
        this.drag = null;
        this.container.classList.remove('is-panning');
        try {
          this.container.releasePointerCapture(event.pointerId);
        } catch (error) {
          /* ignore */
        }
      };

      this.container.addEventListener('pointerup', endDrag, { signal });
      this.container.addEventListener('pointercancel', endDrag, { signal });

      this.container.addEventListener(
        'wheel',
        (event) => {
          if (!this.container.contains(event.target)) return;
          event.preventDefault();
          const rect = this.container.getBoundingClientRect();
          const px = event.clientX - rect.left;
          const py = event.clientY - rect.top;
          const factor = event.deltaY < 0 ? 1.12 : 0.89;
          this.zoomAt(px, py, this.scale * factor);
        },
        { passive: false, signal }
      );
    }

    applyTransform() {
      if (!this.stage) return;
      this.stage.style.transform = `translate(${this.tx}px, ${this.ty}px) scale(${this.scale})`;
      this.stage.style.setProperty('--fp-inv', String(1 / this.scale));
    }

    zoomAt(px, py, newScale) {
      const clamped = clamp(newScale, 0.75, 3.5);
      const worldX = (px - this.tx) / this.scale;
      const worldY = (py - this.ty) / this.scale;
      this.scale = clamped;
      this.tx = px - worldX * clamped;
      this.ty = py - worldY * clamped;
      this.applyTransform();
    }

    zoomIn() {
      const rect = this.container.getBoundingClientRect();
      this.zoomAt(rect.width / 2, rect.height / 2, this.scale * 1.25);
    }

    zoomOut() {
      const rect = this.container.getBoundingClientRect();
      this.zoomAt(rect.width / 2, rect.height / 2, this.scale / 1.25);
    }

    reset(animate = true) {
      this.scale = 1;
      this.tx = 0;
      this.ty = 0;
      if (animate) {
        this.stage.style.transition = 'transform 180ms ease';
        window.setTimeout(() => {
          if (this.stage) this.stage.style.transition = '';
        }, 200);
      }
      this.applyTransform();
    }

    getCoordinates(event) {
      const rect = this.mapEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const x = clamp(((event.clientX - rect.left) / rect.width) * 100, 1, 99);
      const y = clamp(((event.clientY - rect.top) / rect.height) * 100, 1, 99);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    }

    destroy() {
      this.abort.abort();
      this.container.classList.remove('fp-viewport', 'is-panning');
      this.container.innerHTML = '';
    }
  }

  function mountPicker(container, planKey, options = {}) {
    if (!container) return null;
    let x = clamp(Number(options.x) || 50, 1, 99);
    let y = clamp(Number(options.y) || 50, 1, 99);

    container.innerHTML = `
      <div class="fp-picker" tabindex="0" role="application" aria-label="اختر موقع الأصل على المخطط">
        <div class="fp-picker-map">${getFloorSvg(planKey)}</div>
        <span class="fp-picker-pin" style="left:${x}%;top:${y}%">
          <span></span>
        </span>
        <div class="fp-picker-hint">انقر على المخطط لتحديد الموقع</div>
      </div>`;

    const picker = container.querySelector('.fp-picker');
    const map = container.querySelector('.fp-picker-map');
    const pin = container.querySelector('.fp-picker-pin');

    function updateMarker() {
      pin.style.left = `${x}%`;
      pin.style.top = `${y}%`;
    }

    function pick(clientX, clientY) {
      const rect = map.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      x = Number(clamp(((clientX - rect.left) / rect.width) * 100, 1, 99).toFixed(1));
      y = Number(clamp(((clientY - rect.top) / rect.height) * 100, 1, 99).toFixed(1));
      updateMarker();
      if (typeof options.onChange === 'function') options.onChange({ x, y });
    }

    const controller = new AbortController();
    picker.addEventListener(
      'click',
      (event) => {
        if (event.target.closest('.fp-picker-pin')) return;
        pick(event.clientX, event.clientY);
      },
      { signal: controller.signal }
    );
    picker.addEventListener(
      'keydown',
      (event) => {
        const step = event.shiftKey ? 5 : 1.5;
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'ArrowLeft') x = clamp(x - step, 1, 99);
        if (event.key === 'ArrowRight') x = clamp(x + step, 1, 99);
        if (event.key === 'ArrowUp') y = clamp(y - step, 1, 99);
        if (event.key === 'ArrowDown') y = clamp(y + step, 1, 99);
        updateMarker();
        if (typeof options.onChange === 'function') options.onChange({ x, y });
      },
      { signal: controller.signal }
    );

    return {
      getPosition: () => ({ x, y }),
      setPosition(nextX, nextY) {
        x = clamp(Number(nextX) || 50, 1, 99);
        y = clamp(Number(nextY) || 50, 1, 99);
        updateMarker();
      },
      destroy() {
        controller.abort();
      }
    };
  }

  function renderStatic(container, planKey, asset = {}) {
    if (!container) return;
    const x = clamp(Number(asset.x) || 50, 1, 99);
    const y = clamp(Number(asset.y) || 50, 1, 99);
    container.innerHTML = `
      <div class="fp-static">
        <div class="fp-static-map">${getFloorSvg(planKey)}</div>
        <span class="fp-static-pin fp-pin--${statusClass(asset.status || 'operational')}" style="left:${x}%;top:${y}%">
          <span class="fp-static-ring"></span>
        </span>
      </div>`;
  }

  window.FloorPlan = {
    Interactive: InteractiveFloorPlan,
    getFloorSvg,
    mountPicker,
    renderStatic
  };
})();
