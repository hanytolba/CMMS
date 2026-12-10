/*
 * app.js
 * ---------------------------------------------------------------------------
 * المنطق الرئيسي لنظام إدارة صيانة المباني والمرافق.
 * تنقّل SPA، بحث وفلترة، إدارة الأصول وأوامر الشغل والمخزون،
 * حساب الصيانة الوقائية، النسخ الاحتياطي، ووضع المدير/الفني.
 * ---------------------------------------------------------------------------
 */

(function () {
  'use strict';

  /* ========================================================================
     1) الأيقونات والثوابت
     ===================================================================== */
  const ICONS = {
    dashboard:
      '<rect x="3" y="3" width="7.4" height="7.4" rx="1.8"/><rect x="13.6" y="3" width="7.4" height="7.4" rx="1.8"/><rect x="3" y="13.6" width="7.4" height="7.4" rx="1.8"/><rect x="13.6" y="13.6" width="7.4" height="7.4" rx="1.8"/>',
    assets:
      '<path d="M4 21V8.2L12 3l8 5.2V21"/><path d="M4 21h16"/><path d="M9 21v-6.5h6V21"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    orders:
      '<rect x="5" y="4" width="14" height="17" rx="2.2"/><path d="M9 4.5V3h6v1.5"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',
    inventory:
      '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/>',
    settings:
      '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    manager:
      '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M4 21h16"/>',
    wrench:
      '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z"/>',
    bell:
      '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    checkCircle:
      '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.7 2.7L16.5 9"/>',
    alertTriangle:
      '<path d="M10.3 4.2 2.8 18a1.8 1.8 0 0 0 1.6 2.6h15.2a1.8 1.8 0 0 0 1.6-2.6L13.7 4.2a1.9 1.9 0 0 0-3.4 0Z"/><path d="M12 9v4.5M12 17.2h.01"/>',
    alertCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13M12 16.5h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.4 2"/>',
    calendar:
      '<rect x="3.5" y="5" width="17" height="16" rx="2.2"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    mapPin:
      '<path d="M20 10c0 5.2-8 11-8 11s-8-5.8-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
    edit: '<path d="M13.5 5.5 18.5 10.5M4 20l1-5L16.8 3.2a2.2 2.2 0 0 1 3.1 0l.9.9a2.2 2.2 0 0 1 0 3.1L9 19l-5 1Z"/>',
    trash:
      '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/>',
    download: '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5"/><path d="M4 20h16"/>',
    upload: '<path d="M12 16V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 20h16"/>',
    reset:
      '<path d="M20 11a8 8 0 1 0-2.3 6.2"/><path d="M20 4v7h-7"/>',
    database:
      '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    chevronLeft: '<path d="m15 5-7 7 7 7"/>',
    arrowLeft: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    zoomIn: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.2-4.2M10.5 7.5v6M7.5 10.5h6"/>',
    zoomOut: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.2-4.2M7.5 10.5h6"/>',
    play: '<path d="M7 4.5 19 12 7 19.5v-15Z" fill="currentColor" stroke="none"/>',
    package:
      '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/><path d="M8 5.2 16 9.7"/>',
    history:
      '<path d="M3.5 12a8.5 8.5 0 1 0 2.4-6"/><path d="M3 4v6h6"/><path d="M12 8v4.5l3 1.8"/>',
    building:
      '<path d="M4 21V5.5L12 2l8 3.5V21"/><path d="M2.5 21h19"/><path d="M8.5 9h.01M12 9h.01M15.5 9h.01M8.5 13h.01M12 13h.01M15.5 13h.01M9 21v-4h6v4"/>',
    layers:
      '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.5-4 3.2-6 7-6s6.5 2 7 6"/>',
    users:
      '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.5-3.4 2.9-5.2 6.5-5.2s6 1.8 6.5 5.2"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1M18 14.8c2 .6 3.2 2.2 3.5 4.7"/>',
    zap: '<path d="m13 2-8 12h6l-1 8 9-13h-6l1-7Z"/>',
    snow:
      '<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5l-15.6 11"/><path d="m9 4 3 3 3-3M9 20l3-3 3 3M3.8 10.5l4.2-1.1-1.1-4.2M20.2 13.5 16 14.6l1.1 4.2M20.2 10.5 16 9.4l1.1-4.2M3.8 13.5 8 14.6l-1.1 4.2"/>',
    shield:
      '<path d="M12 3 20 6v5.5c0 4.8-3.4 8-8 9.5-4.6-1.5-8-4.7-8-9.5V6l8-3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/>',
    droplet: '<path d="M12 3s6.5 6.5 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.5 12 3 12 3Z"/>',
    flame: '<path d="M12 22c4 0 7-2.8 7-6.8 0-3.2-2-5.9-4-8.2-.3 2-1.2 3.2-2.3 4.2.2-3.6-1-6.3-2.7-8.2-.3 3.6-2 5.2-3.2 7.2a8 8 0 0 0-1.8 5c0 4 3 6.8 7 6.8Z"/>',
    updown: '<path d="M8 4v16M5 7l3-3 3 3M16 20V4M13 17l3 3 3-3"/>',
    filter: '<path d="M3 5h18l-7 8.5V20l-4 2v-8.5L3 5Z"/>',
    file: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    sparkles:
      '<path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/><path d="m5 13 .7 1.8L7.5 15l-1.8.7L5 17.5l-.7-1.8L2.5 15l1.8-.2L5 13Z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/>',
    wallet:
      '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 14h2"/><path d="M6 6V4.5A1.5 1.5 0 0 1 7.5 3H18"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };

  function icon(name, size) {
    const body = ICONS[name] || ICONS.info;
    const px = size || 20;
    return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  const AR_MONTHS = [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر'
  ];
  const AR_WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  const ASSET_STATUS = {
    operational: {
      label: 'يعمل بكفاءة',
      short: 'سليم',
      cls: 'status-operational',
      tone: 'ok',
      color: '#10b981',
      icon: 'checkCircle'
    },
    needs_maintenance: {
      label: 'يحتاج صيانة',
      short: 'صيانة مجدولة',
      cls: 'status-needs_maintenance',
      tone: 'warn',
      color: '#f59e0b',
      icon: 'wrench'
    },
    out_of_service: {
      label: 'خارج الخدمة',
      short: 'عطل طارئ',
      cls: 'status-out_of_service',
      tone: 'danger',
      color: '#ef4444',
      icon: 'alertTriangle'
    }
  };

  const PRIORITY = {
    normal: { label: 'عادي', cls: 'priority-normal', weight: 2, tone: 'normal' },
    urgent: { label: 'عاجل', cls: 'priority-urgent', weight: 1, tone: 'urgent' },
    emergency: { label: 'طارئ', cls: 'priority-emergency', weight: 0, tone: 'emergency' }
  };

  const WO_STATUS = {
    open: { label: 'مفتوح', color: '#3b82f6', icon: 'clipboard', cls: 'wo-status-open' },
    in_progress: { label: 'قيد التنفيذ', color: '#f59e0b', icon: 'play', cls: 'wo-status-in_progress' },
    waiting_parts: { label: 'بانتظار قطع غيار', color: '#8b5cf6', icon: 'package', cls: 'wo-status-waiting_parts' },
    completed: { label: 'مكتمل', color: '#10b981', icon: 'checkCircle', cls: 'wo-status-completed' }
  };

  const OPEN_STATUSES = ['open', 'in_progress', 'waiting_parts'];

  const VIEW_META = {
    dashboard: { title: 'لوحة المعلومات', crumb: 'مساحة العمل / لوحة المعلومات' },
    assets: { title: 'الأصول والمعدات', crumb: 'مساحة العمل / إدارة الأصول' },
    floorplan: { title: 'المخطط التفاعلي', crumb: 'مساحة العمل / مخطط المبنى' },
    workorders: { title: 'أوامر الشغل', crumb: 'مساحة العمل / أوامر الشغل' },
    inventory: { title: 'المخزون وقطع الغيار', crumb: 'مساحة العمل / المخزون' },
    settings: { title: 'النسخ الاحتياطي والإعدادات', crumb: 'النظام / النسخ الاحتياطي' }
  };

  const ROLE_KEY = 'cmms_active_role';
  const TECH_KEY = 'cmms_active_technician';

  const state = {
    db: null,
    role: 'manager',
    activeTechId: 'tech-1',
    view: 'dashboard',
    filters: {
      assets: { search: '', status: 'all', category: 'all', building: 'all', floor: 'all' },
      orders: { search: '', priority: 'all', tech: 'all' },
      inventory: { search: '' }
    },
    floorplan: { buildingId: '', floorId: '', selectedAssetId: null },
    currentPlan: null
  };

  let els = {};
  let activeModalClose = null;
  let modalSerial = 0;

  /* ========================================================================
     2) أدوات مساعدة عامة
     ===================================================================== */
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function normalizeSearch(value) {
    return String(value == null ? '' : value)
      .toLocaleLowerCase('ar')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function uid(prefix) {
    let random = '';
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        random = window.crypto.randomUUID().slice(0, 8);
      }
    } catch (error) {
      random = '';
    }
    if (!random) random = Math.random().toString(36).slice(2, 10);
    return `${prefix}-${Date.now()}-${random}`;
  }

  function number(value) {
    return Number(value) || 0;
  }

  function formatNumber(value) {
    return Number(value || 0).toLocaleString('en-US');
  }

  function formatCurrency(value, withCurrency) {
    const amount = number(value).toLocaleString('en-US', { maximumFractionDigits: 2 });
    return withCurrency === false ? amount : `${amount} ${state.db?.settings?.currency || 'ر.س'}`;
  }

  function parseDateValue(value) {
    if (!value) return null;
    let date;
    if (value instanceof Date) {
      date = new Date(value.getTime());
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
      date = new Date(`${value}T12:00:00`);
    } else {
      date = new Date(value);
    }
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function toISODate(date) {
    const d = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function todayISO() {
    return toISODate(new Date());
  }

  function addDaysISO(value, days) {
    const date = parseDateValue(value) || new Date();
    date.setDate(date.getDate() + number(days));
    return toISODate(date);
  }

  function diffDays(value) {
    const target = parseDateValue(value);
    if (!target) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }

  function formatDate(value, options) {
    const date = parseDateValue(value);
    if (!date) return '—';
    const opts = options || {};
    if (opts.short) return `${date.getDate()} ${AR_MONTHS[date.getMonth()]}`;
    return `${date.getDate()} ${AR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatDateTime(value) {
    const date = parseDateValue(value);
    if (!date) return '—';
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${formatDate(date)} · ${hours}:${minutes}`;
  }

  function formatRelativeTime(value) {
    const date = parseDateValue(value);
    if (!date) return '—';
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'الآن';
    if (minutes < 60) return `قبل ${minutes} دقيقة`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `قبل ${hours} ساعة`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'أمس';
    if (days < 30) return `قبل ${days} يوم`;
    return formatDate(date);
  }

  function longArabicDate(date) {
    const d = date instanceof Date ? date : new Date();
    return `${AR_WEEKDAYS[d.getDay()]}، ${d.getDate()} ${AR_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  function greeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'صباح الخير';
    if (hour < 17) return 'مساء الخير';
    return 'مساء الخير';
  }

  function dueLabel(value) {
    const days = diffDays(value);
    if (days == null) return 'بدون تاريخ';
    if (days < 0) return `متأخرة ${Math.abs(days)} يوم`;
    if (days === 0) return 'تستحق اليوم';
    if (days === 1) return 'تستحق غدًا';
    return `بعد ${days} يوم`;
  }

  function dueClass(value) {
    const days = diffDays(value);
    if (days == null) return '';
    if (days < 0) return 'is-overdue';
    if (days <= 3) return 'is-soon';
    return '';
  }

  function isOpenOrder(order) {
    return !!order && OPEN_STATUSES.includes(order.status);
  }

  function isOverdueOrder(order) {
    if (!isOpenOrder(order) || !order.dueDate) return false;
    const days = diffDays(order.dueDate);
    return days != null && days < 0;
  }

  function getTech(id) {
    return state.db.technicians.find((tech) => tech.id === id) || null;
  }

  function getAsset(id) {
    return state.db.assets.find((asset) => asset.id === id) || null;
  }

  function getPart(id) {
    return state.db.parts.find((part) => part.id === id) || null;
  }

  function getBuilding(id) {
    return state.db.buildings.find((building) => building.id === id) || null;
  }

  function getFloor(floorId) {
    for (const building of state.db.buildings) {
      const floor = building.floors.find((item) => item.id === floorId);
      if (floor) return { building, floor };
    }
    return null;
  }

  function assetLocation(asset) {
    if (!asset) return 'موقع غير محدد';
    const context = getFloor(asset.floorId);
    if (!context) return asset.room || 'موقع غير محدد';
    return `${context.building.name} · ${context.floor.name}${asset.room ? ` · ${asset.room}` : ''}`;
  }

  function getNextPM(asset) {
    if (!asset || !asset.pmIntervalDays || !asset.lastServiceDate) return null;
    return addDaysISO(asset.lastServiceDate, asset.pmIntervalDays);
  }

  function getPMInfo(asset) {
    const date = getNextPM(asset);
    if (!date) return null;
    const days = diffDays(date);
    const warning = number(state.db.settings.pmWarningDays) || 14;
    return {
      date,
      days,
      overdue: days < 0,
      soon: days <= warning,
      label: days < 0 ? `متأخرة ${Math.abs(days)} يوم` : days === 0 ? 'مستحقة اليوم' : `بعد ${days} يوم`
    };
  }

  function currentTech() {
    return getTech(state.activeTechId) || state.db.technicians[0] || null;
  }

  function currentUser() {
    if (state.role === 'technician') {
      const tech = currentTech();
      return tech
        ? { name: tech.name, role: tech.specialty, initials: tech.initials || tech.name.slice(0, 2) }
        : { name: 'فني', role: 'فني صيانة', initials: 'ف' };
    }
    return { name: 'مدير الصيانة', role: 'إدارة المرافق', initials: 'م' };
  }

  function isTechnician() {
    return state.role === 'technician';
  }

  function getCategoryIcon(category) {
    const value = String(category || '');
    if (/تكييف|تبريد/.test(value)) return 'snow';
    if (/كهرب/.test(value)) return 'zap';
    if (/حريق|سلامة/.test(value)) return 'shield';
    if (/مصعد/.test(value)) return 'updown';
    if (/أمن|كاميرا/.test(value)) return 'shield';
    if (/سباك|مياه/.test(value)) return 'droplet';
    if (/تكييف/.test(value)) return 'snow';
    return 'wrench';
  }

  function assetStatusPill(status) {
    const meta = ASSET_STATUS[status] || ASSET_STATUS.operational;
    return `<span class="status-pill ${meta.cls}">${meta.label}</span>`;
  }

  function woStatusPill(status) {
    const meta = WO_STATUS[status] || WO_STATUS.open;
    return `<span class="status-pill ${meta.cls}">${meta.label}</span>`;
  }

  function priorityPill(priority) {
    const meta = PRIORITY[priority] || PRIORITY.normal;
    return `<span class="priority-badge ${meta.cls}">${meta.label}</span>`;
  }

  function techAvatar(tech, extraClass) {
    if (!tech) return '';
    return `<span class="wo-tech-avatar ${extraClass || ''}" style="--tech-color:${escapeHTML(
      tech.color || '#0d7f7a'
    )}">${escapeHTML(tech.initials || tech.name.slice(0, 2))}</span>`;
  }

  function getOpenOrders() {
    return state.db.workOrders.filter(isOpenOrder);
  }

  function getVisibleOrders() {
    if (isTechnician()) {
      return state.db.workOrders.filter((order) => order.assignedTo === state.activeTechId);
    }
    return state.db.workOrders.slice();
  }

  function sortByDue(orders) {
    return orders.slice().sort((a, b) => {
      const aOver = isOverdueOrder(a) ? -1 : 0;
      const bOver = isOverdueOrder(b) ? -1 : 0;
      if (aOver !== bOver) return aOver - bOver;
      const pa = (PRIORITY[a.priority] || PRIORITY.normal).weight;
      const pb = (PRIORITY[b.priority] || PRIORITY.normal).weight;
      if (pa !== pb) return pa - pb;
      return String(a.dueDate || '').localeCompare(String(b.dueDate || ''));
    });
  }

  function getLowStockParts() {
    return state.db.parts.filter((part) => number(part.stock) <= number(part.minStock));
  }

  function getCategories() {
    return Array.from(new Set(state.db.assets.map((asset) => asset.category).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b, 'ar')
    );
  }

  function nextWONumber() {
    let max = 1000;
    state.db.workOrders.forEach((order) => {
      const matches = String(order.number || order.id || '').match(/\d+/g);
      if (matches) {
        matches.forEach((part) => {
          const value = Number(part);
          if (value > max) max = value;
        });
      }
    });
    return `WO-${max + 1}`;
  }

  function pushActivity(type, text, actor) {
    if (!Array.isArray(state.db.activity)) state.db.activity = [];
    state.db.activity.unshift({
      id: uid('act'),
      at: new Date().toISOString(),
      type,
      text,
      actor: actor || currentUser().name
    });
    state.db.activity = state.db.activity.slice(0, 200);
  }

  function persist(options) {
    const opts = Object.assign({ render: true, message: '', type: 'success' }, options || {});
    try {
      window.CMMSStorage.save(state.db);
    } catch (error) {
      toast(error.message || 'تعذر حفظ البيانات.', 'error');
      return false;
    }
    if (opts.render) renderCurrentView();
    else updateChrome();
    if (opts.message) toast(opts.message, opts.type);
    return true;
  }

  function setPreference(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* التخزين المحلي قد يكون معطلاً */
    }
  }

  function getPreference(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function ensureFloorSelection() {
    if (!state.db.buildings.length) {
      state.floorplan.buildingId = '';
      state.floorplan.floorId = '';
      state.floorplan.selectedAssetId = null;
      return;
    }
    let building = getBuilding(state.floorplan.buildingId) || state.db.buildings[0];
    state.floorplan.buildingId = building.id;
    let floor = building.floors.find((item) => item.id === state.floorplan.floorId) || building.floors[0];
    state.floorplan.floorId = floor ? floor.id : '';
    if (state.floorplan.selectedAssetId) {
      const asset = getAsset(state.floorplan.selectedAssetId);
      if (!asset || asset.floorId !== state.floorplan.floorId) {
        state.floorplan.selectedAssetId = null;
      }
    }
  }

  function resetFilters() {
    state.filters = {
      assets: { search: '', status: 'all', category: 'all', building: 'all', floor: 'all' },
      orders: { search: '', priority: 'all', tech: 'all' },
      inventory: { search: '' }
    };
    state.floorplan.selectedAssetId = null;
    ensureFloorSelection();
  }

  /* ========================================================================
     3) الهيكل العام، التنقل، والأدوار
     ===================================================================== */
  function updateStorageIndicator() {
    if (!els.storageStatus) return;
    const usage = window.CMMSStorage.getUsage();
    const capacity = 5 * 1024 * 1024;
    const pct = Math.min(100, Math.max(2, Math.round((usage.bytes / capacity) * 100)));
    const warning = !usage.available || pct >= 85;

    els.storageStatus.textContent = usage.available ? 'حفظ محلي تلقائي' : 'تخزين مؤقت فقط';
    els.storageSize.textContent = usage.formatted;
    els.storageUpdated.textContent = usage.updatedAt ? `آخر حفظ ${formatRelativeTime(usage.updatedAt)}` : 'بانتظار الحفظ';
    els.storageBar.style.width = `${pct}%`;
    els.storageDot.classList.toggle('is-warning', warning);
    els.storageDot.title = warning
      ? usage.available
        ? 'مساحة التخزين على وشك الامتلاء'
        : 'التخزين المحلي غير متاح'
      : 'التخزين المحلي يعمل';
  }

  function techOptionsHTML(selectedId) {
    return state.db.technicians
      .map(
        (tech) =>
          `<option value="${escapeHTML(tech.id)}" ${tech.id === selectedId ? 'selected' : ''}>${escapeHTML(
            tech.name
          )} — ${escapeHTML(tech.specialty || '')}</option>`
      )
      .join('');
  }

  function updateChrome() {
    const techMode = isTechnician();
    const tech = currentTech();
    const user = currentUser();
    const allowedForTech = ['dashboard', 'workorders'];
    document.body.classList.toggle('tech-mode', techMode);

    $$('.nav-item[data-view]').forEach((item) => {
      const view = item.dataset.view;
      item.hidden = techMode && !allowedForTech.includes(view);
      item.classList.toggle('active', view === state.view);
    });

    if (techMode && !allowedForTech.includes(state.view)) {
      state.view = 'workorders';
    }

    if (els.pageTitle) {
      const meta = VIEW_META[state.view] || VIEW_META.dashboard;
      els.pageTitle.textContent = meta.title;
      els.breadcrumb.textContent = meta.crumb;
    }

    if (els.navAssetsCount) els.navAssetsCount.textContent = String(state.db.assets.length);
    if (els.navOrdersCount) {
      const count = techMode
        ? getVisibleOrders().filter(isOpenOrder).length
        : getOpenOrders().length;
      els.navOrdersCount.textContent = count ? String(count) : '';
      els.navOrdersCount.hidden = !count;
    }
    if (els.navPartsCount) {
      const low = getLowStockParts().length;
      els.navPartsCount.textContent = low ? String(low) : '';
      els.navPartsCount.hidden = !low;
    }

    $$('#role-switch .role-btn').forEach((button) => {
      const active = button.dataset.role === state.role;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (els.techPicker) {
      els.techPicker.hidden = !techMode;
      if (els.activeTechSelect) {
        const currentValue = els.activeTechSelect.value;
        if (els.activeTechSelect.dataset.signature !== state.db.technicians.map((t) => t.id).join('|')) {
          els.activeTechSelect.innerHTML = techOptionsHTML(state.activeTechId);
          els.activeTechSelect.dataset.signature = state.db.technicians.map((t) => t.id).join('|');
        }
        if (currentValue && getTech(currentValue) && currentValue !== state.activeTechId) {
          els.activeTechSelect.value = state.activeTechId;
        } else if (getTech(state.activeTechId)) {
          els.activeTechSelect.value = state.activeTechId;
        }
      }
    }

    if (els.quickAdd) els.quickAdd.hidden = techMode;

    if (els.sidebarUserName) els.sidebarUserName.textContent = user.name;
    if (els.sidebarUserRole) els.sidebarUserRole.textContent = techMode ? user.role : user.role;
    if (els.sidebarAvatar) els.sidebarAvatar.textContent = user.initials;
    if (els.sidebarAvatar && tech && tech.color) {
      els.sidebarAvatar.style.background =
        `linear-gradient(145deg, ${tech.color}55, ${tech.color}22)`;
      els.sidebarAvatar.style.borderColor = `${tech.color}55`;
    } else if (els.sidebarAvatar) {
      els.sidebarAvatar.style.background = '';
      els.sidebarAvatar.style.borderColor = '';
    }

    const alertCount = getAlertCount();
    if (els.notificationBadge) {
      els.notificationBadge.hidden = alertCount === 0;
      els.notificationBadge.textContent = alertCount > 99 ? '99+' : String(alertCount);
    }
    if (els.notificationsBtn) {
      els.notificationsBtn.setAttribute(
        'aria-label',
        alertCount ? `التنبيهات، ${alertCount} تنبيه` : 'التنبيهات، لا توجد تنبيهات'
      );
    }

    updateStorageIndicator();
  }

  function setRole(role) {
    if (!['manager', 'technician'].includes(role) || role === state.role) return;
    state.role = role;
    setPreference(ROLE_KEY, role);
    if (role === 'technician') {
      if (!state.db.technicians.some((tech) => tech.id === state.activeTechId)) {
        state.activeTechId = state.db.technicians[0]?.id || '';
      }
      if (!['dashboard', 'workorders'].includes(state.view)) state.view = 'workorders';
      toast(`تم التبديل إلى وضع الفني — ${currentTech()?.name || ''}`, 'success');
    } else {
      toast('تم التبديل إلى وضع المدير', 'success');
    }
    renderCurrentView();
    updateChrome();
  }

  function switchTechnician(id) {
    if (!getTech(id)) return;
    state.activeTechId = id;
    setPreference(TECH_KEY, id);
    renderCurrentView();
    toast(`تم عرض مهام ${getTech(id).name}`, 'success');
  }

  function navigate(view) {
    if (isTechnician() && !['dashboard', 'workorders'].includes(view)) {
      view = 'workorders';
    }
    if (!VIEW_META[view]) return;
    state.view = view;
    closeSidebar();
    renderCurrentView();
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${view}`);
    } catch (error) {
      /* ignored */
    }
  }

  function renderCurrentView() {
    if (state.currentPlan) {
      try {
        state.currentPlan.destroy();
      } catch (error) {
        /* ignore */
      }
      state.currentPlan = null;
    }

    const techMode = isTechnician();
    if (techMode && !['dashboard', 'workorders'].includes(state.view)) {
      state.view = 'workorders';
    }

    const meta = VIEW_META[state.view] || VIEW_META.dashboard;
    if (els.pageTitle) els.pageTitle.textContent = meta.title;
    if (els.breadcrumb) els.breadcrumb.textContent = meta.crumb;

    try {
      switch (state.view) {
        case 'dashboard':
          els.content.innerHTML = renderDashboard();
          break;
        case 'assets':
          els.content.innerHTML = renderAssetsView();
          break;
        case 'floorplan':
          els.content.innerHTML = renderFloorplanView();
          initFloorplan();
          break;
        case 'workorders':
          els.content.innerHTML = renderWorkordersView();
          break;
        case 'inventory':
          els.content.innerHTML = renderInventoryView();
          break;
        case 'settings':
          els.content.innerHTML = renderSettingsView();
          break;
        default:
          els.content.innerHTML = renderDashboard();
      }
    } catch (error) {
      console.error(error);
      els.content.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${icon('alertTriangle', 26)}</div>
          <h3>تعذر عرض هذه الشاشة</h3>
          <p>حدث خطأ غير متوقع أثناء تجهيز البيانات. يمكنك تحديث الصفحة أو العودة للوحة المعلومات.</p>
          <button class="btn btn-primary" type="button" data-action="goto-dashboard">العودة للوحة المعلومات</button>
        </div>`;
    }

    updateChrome();
  }

  function emptyState(iconName, title, text, action) {
    return `
      <div class="empty-state">
        <div class="empty-icon">${icon(iconName, 26)}</div>
        <h3>${escapeHTML(title)}</h3>
        <p>${escapeHTML(text)}</p>
        ${action || ''}
      </div>`;
  }

  function kpiCard(tone, iconName, label, value, note, noteClass) {
    return `
      <article class="kpi-card tone-${tone}">
        <div class="kpi-icon">${icon(iconName, 21)}</div>
        <div class="kpi-body">
          <div class="kpi-label">${escapeHTML(label)}</div>
          <div class="kpi-value">${value}</div>
          <div class="kpi-note ${noteClass || ''}">${note}</div>
        </div>
      </article>`;
  }

  function openSidebar() {
    if (!els.sidebar) return;
    els.sidebar.classList.add('is-open');
    els.sidebarScrim.hidden = false;
  }

  function closeSidebar() {
    if (!els.sidebar) return;
    els.sidebar.classList.remove('is-open');
    if (els.sidebarScrim) els.sidebarScrim.hidden = true;
  }

  function techContextBar() {
    const tech = currentTech();
    if (!tech) return '';
    return `
      <div class="tech-context">
        <div class="tech-context-avatar" style="--tech-color:${escapeHTML(tech.color || '#0d7f7a')}">${escapeHTML(
      tech.initials || tech.name.slice(0, 2)
    )}</div>
        <div class="tech-context-copy">
          <strong>وضع الفني</strong>
          <span>تعرض الشاشة المهام المسندة إلى ${escapeHTML(tech.name)} فقط</span>
        </div>
        <label class="tech-context-select">
          <span>الفني الحالي</span>
          <select data-tech-switch aria-label="تبديل الفني الحالي">${techOptionsHTML(tech.id)}</select>
        </label>
      </div>`;
  }

  /* ========================================================================
     4) لوحة المعلومات والرسوم البيانية
     ===================================================================== */
  function renderDashboard() {
    return isTechnician() ? renderTechDashboard() : renderManagerDashboard();
  }

  function renderManagerDashboard() {
    const user = currentUser();
    const openOrders = getOpenOrders();
    const overdue = openOrders.filter(isOverdueOrder);
    const lowStock = getLowStockParts();
    const inProgress = openOrders.filter((order) => order.status === 'in_progress').length;
    const waiting = openOrders.filter((order) => order.status === 'waiting_parts').length;
    const completed = state.db.workOrders.filter((order) => order.status === 'completed').length;
    const operational = state.db.assets.filter((asset) => asset.status === 'operational').length;
    const needs = state.db.assets.filter((asset) => asset.status === 'needs_maintenance').length;
    const health =
      state.db.assets.length > 0
        ? Math.round(((operational + needs * 0.55) / state.db.assets.length) * 100)
        : 0;
    const floors = state.db.buildings.reduce((total, building) => total + building.floors.length, 0);

    const statusItems = Object.keys(WO_STATUS).map((key) => ({
      key,
      label: WO_STATUS[key].label,
      value: state.db.workOrders.filter((order) => order.status === key).length,
      color: WO_STATUS[key].color
    }));

    const categoryMap = new Map();
    state.db.assets.forEach((asset) => {
      const category = asset.category || 'غير مصنف';
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    });
    const categoryItems = Array.from(categoryMap.entries())
      .map(([label, value], index) => ({
        label,
        value,
        color: ['#0d7f7a', '#3b82f6', '#f59e0b', '#8b5cf6', '#10b981', '#ef4444'][index % 6]
      }))
      .sort((a, b) => b.value - a.value);

    const recent = sortByDue(openOrders).slice(0, 5);
    const pmAssets = state.db.assets
      .map((asset) => ({ asset, info: getPMInfo(asset) }))
      .filter((item) => item.info)
      .sort((a, b) => a.info.days - b.info.days)
      .slice(0, 5);

    return `
      <section class="hero-panel">
        <div class="hero-copy">
          <div class="hero-eyebrow">${escapeHTML(longArabicDate(new Date()))}</div>
          <h2 class="hero-title">${escapeHTML(greeting())}، ${escapeHTML(user.name)} 👋</h2>
          <p class="hero-text">
            لديك <strong>${formatNumber(openOrders.length)}</strong> أوامر شغل نشطة، و
            <strong>${formatNumber(overdue.length)}</strong> مهام متأخرة تحتاج إلى انتباهك اليوم.
            تغطي عمليات الصيانة ${formatNumber(state.db.assets.length)} أصلًا في ${formatNumber(floors)} طوابق.
          </p>
          <div class="hero-actions">
            <button class="hero-btn hero-btn--primary" type="button" data-action="new-workorder">
              ${icon('plus', 16)} إنشاء أمر شغل
            </button>
            <button class="hero-btn" type="button" data-action="new-asset">
              ${icon('assets', 16)} إضافة أصل
            </button>
            <button class="hero-btn" type="button" data-action="goto-floorplan">
              ${icon('map', 16)} فتح المخطط
            </button>
          </div>
        </div>
        <div class="hero-health" style="--health:${health}" title="مؤشر جاهزية الأصول">
          <div class="hero-health-inner">
            <strong>${health}%</strong>
            <span>جاهزية الأصول</span>
          </div>
        </div>
      </section>

      <div class="kpi-grid">
        ${kpiCard(
          'teal',
          'assets',
          'إجمالي الأصول',
          formatNumber(state.db.assets.length),
          `${formatNumber(state.db.buildings.length)} مبنى · ${formatNumber(floors)} طابق`,
          ''
        )}
        ${kpiCard(
          'blue',
          'orders',
          'أوامر الشغل المفتوحة',
          formatNumber(openOrders.length),
          `${formatNumber(inProgress)} قيد التنفيذ · ${formatNumber(waiting)} بانتظار قطع`,
          'is-ok'
        )}
        ${kpiCard(
          'amber',
          'clock',
          'المهام المتأخرة',
          formatNumber(overdue.length),
          overdue.length ? 'تحتاج متابعة عاجلة اليوم' : 'لا توجد مهام متأخرة',
          overdue.length ? 'is-danger' : 'is-ok'
        )}
        ${kpiCard(
          'red',
          'alertTriangle',
          'تنبيهات المخزون',
          formatNumber(lowStock.length),
          lowStock.length ? 'أصناف وصلت للحد الأدنى' : 'المخزون ضمن الحدود الآمنة',
          lowStock.length ? 'is-warn' : 'is-ok'
        )}
      </div>

      <div class="dashboard-grid">
        <article class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">${icon('dashboard', 17)} توزيع أوامر الشغل</h3>
              <p class="card-sub">نظرة سريعة على حالة جميع الأوامر المسجلة</p>
            </div>
            <button class="card-link" type="button" data-action="goto-workorders">
              عرض الكل ${icon('chevronLeft', 14)}
            </button>
          </div>
          <div class="donut-card-body">
            ${donutChartHTML(statusItems, state.db.workOrders.length)}
          </div>
        </article>

        <article class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">${icon('layers', 17)} الأصول حسب الفئة</h3>
              <p class="card-sub">توزيع المعدات على التخصصات التشغيلية</p>
            </div>
            <span class="days-chip">${formatNumber(state.db.assets.length)} أصل</span>
          </div>
          ${barDistributionHTML(categoryItems)}
        </article>
      </div>

      <div class="dashboard-grid equal">
        <article class="card">
          <div class="card-head with-border">
            <div>
              <h3 class="card-title">${icon('orders', 17)} أوامر تحتاج انتباهك</h3>
              <p class="card-sub">مرتبة حسب التأخير والأولوية</p>
            </div>
            <button class="card-link" type="button" data-action="goto-workorders">
              عرض الكل ${icon('chevronLeft', 14)}
            </button>
          </div>
          ${
            recent.length
              ? `<div class="wo-mini-list">${recent.map(miniWorkOrderHTML).join('')}</div>`
              : emptyState('checkCircle', 'لا توجد أوامر مفتوحة', 'كل أوامر الشغل مكتملة حاليًا. عمل رائع!')
          }
        </article>

        <article class="card">
          <div class="card-head with-border">
            <div>
              <h3 class="card-title">${icon('calendar', 17)} الصيانة الوقائية القادمة</h3>
              <p class="card-sub">مواعيد محسوبة من دورية الفحص وآخر صيانة</p>
            </div>
            <span class="days-chip">${formatNumber(pmAssets.length)} موعد</span>
          </div>
          ${
            pmAssets.length
              ? `<div class="pm-list">${pmAssets.map((item) => pmRowHTML(item.asset, item.info)).join('')}</div>`
              : emptyState('calendar', 'لا توجد دوريات محددة', 'أضف فترة صيانة وقائية لأصولك ليتابع النظام المواعيد تلقائيًا.')
          }
        </article>
      </div>

      ${
        lowStock.length
          ? `<div class="stock-alert-strip">
              ${icon('alertTriangle', 17)}
              <span>يوجد <strong>${formatNumber(lowStock.length)}</strong> صنفًا من قطع الغيار تحت الحد الأدنى:
                ${escapeHTML(lowStock.slice(0, 3).map((part) => part.name).join('، '))}
                ${lowStock.length > 3 ? ' وغيرها' : ''}
              </span>
              <button class="card-link" type="button" data-action="goto-inventory" style="margin-inline-start:auto">عرض المخزون ${icon('chevronLeft', 14)}</button>
            </div>`
          : ''
      }`;
  }

  function renderTechDashboard() {
    const assigned = getVisibleOrders();
    const active = sortByDue(assigned.filter(isOpenOrder));
    const overdue = active.filter(isOverdueOrder);
    const inProgress = active.filter((order) => order.status === 'in_progress');
    const waiting = active.filter((order) => order.status === 'waiting_parts');
    const now = new Date();
    const completedMonth = assigned.filter((order) => {
      if (order.status !== 'completed' || !order.completedAt) return false;
      const d = parseDateValue(order.completedAt);
      return d && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    return `
      ${techContextBar()}
      <section class="hero-panel">
        <div class="hero-copy">
          <div class="hero-eyebrow">${escapeHTML(longArabicDate(new Date()))}</div>
          <h2 class="hero-title">${escapeHTML(greeting())}، ${escapeHTML(
      (currentTech()?.name || 'فني').split(' ')[0]
    )} 👋</h2>
          <p class="hero-text">
            لديك <strong>${formatNumber(active.length)}</strong> مهمة نشطة و
            <strong>${formatNumber(overdue.length)}</strong> مهمة متأخرة.
            ${waiting.length ? `هناك ${formatNumber(waiting.length)} مهمة بانتظار قطع غيار.` : 'جميع المستلزمات متوفرة لمهامك الحالية.'}
          </p>
          <div class="hero-actions">
            <button class="hero-btn hero-btn--primary" type="button" data-action="goto-workorders">
              ${icon('orders', 16)} عرض جميع مهامي
            </button>
            <button class="hero-btn" type="button" data-action="goto-workorders">
              ${icon('clock', 16)} متابعة المهام المتأخرة
            </button>
          </div>
        </div>
        <div class="hero-health" style="--health:${active.length ? Math.max(20, 100 - overdue.length * 18) : 100}" title="انضباط المهام">
          <div class="hero-health-inner">
            <strong>${active.length ? Math.max(20, 100 - overdue.length * 18) : 100}%</strong>
            <span>انضباط المهام</span>
          </div>
        </div>
      </section>

      <div class="kpi-grid">
        ${kpiCard('blue', 'orders', 'مهامي النشطة', formatNumber(active.length), 'مسندة إليك حاليًا')}
        ${kpiCard('amber', 'play', 'قيد التنفيذ', formatNumber(inProgress.length), 'مهام بدأت بالفعل')}
        ${kpiCard(
          'red',
          'clock',
          'مهام متأخرة',
          formatNumber(overdue.length),
          overdue.length ? 'تحتاج إجراءً فوريًا' : 'لا يوجد تأخير',
          overdue.length ? 'is-danger' : 'is-ok'
        )}
        ${kpiCard('teal', 'checkCircle', 'مكتملة هذا الشهر', formatNumber(completedMonth.length), 'إنجازاتك خلال الشهر الحالي', 'is-ok')}
      </div>

      <div class="dashboard-grid equal tech-dashboard-grid">
        <article class="card">
          <div class="card-head with-border">
            <div>
              <h3 class="card-title">${icon('wrench', 17)} مهامي النشطة</h3>
              <p class="card-sub">ابدأ العمل أو حدّث الحالة من هنا مباشرة</p>
            </div>
            <span class="days-chip">${formatNumber(active.length)} مهمة</span>
          </div>
          ${
            active.length
              ? `<div class="tech-task-list">${active.map(techTaskRowHTML).join('')}</div>`
              : emptyState('checkCircle', 'لا توجد مهام نشطة', 'جميع المهام المسندة إليك مكتملة أو بانتظار إسناد جديد.')
          }
        </article>

        <article class="card">
          <div class="card-head with-border">
            <div>
              <h3 class="card-title">${icon('history', 17)} مكتملة مؤخرًا</h3>
              <p class="card-sub">آخر الأعمال التي أنهيتها</p>
            </div>
            <button class="card-link" type="button" data-action="goto-workorders">
              الكل ${icon('chevronLeft', 14)}
            </button>
          </div>
          ${
            assigned.filter((order) => order.status === 'completed').length
              ? `<div class="wo-mini-list">${assigned
                  .filter((order) => order.status === 'completed')
                  .sort((a, b) => String(b.completedAt).localeCompare(String(a.completedAt)))
                  .slice(0, 5)
                  .map(miniWorkOrderHTML)
                  .join('')}</div>`
              : emptyState('history', 'لا توجد مهام مكتملة', 'ستظهر هنا الأعمال المكتملة مع تكلفتها وقطع الغيار المستخدمة.')
          }
        </article>
      </div>`;
  }

  function miniWorkOrderHTML(order) {
    const asset = getAsset(order.assetId);
    const tech = getTech(order.assignedTo);
    const priority = PRIORITY[order.priority] || PRIORITY.normal;
    return `
      <button class="wo-mini-row" type="button" data-action="open-wo" data-id="${escapeHTML(order.id)}">
        <span class="wo-mini-icon ${priority.tone === 'normal' ? '' : `is-${priority.tone}`}">
          ${icon(priority.tone === 'emergency' ? 'alertTriangle' : 'wrench', 17)}
        </span>
        <span class="wo-mini-main">
          <span class="wo-mini-title">${escapeHTML(order.title)}</span>
          <span class="wo-mini-meta">
            <span>${icon('assets', 11)} ${escapeHTML(asset ? asset.name : 'أصل محذوف')}</span>
            <span>·</span>
            <span>${escapeHTML(tech ? tech.name : 'بدون إسناد')}</span>
          </span>
        </span>
        <span class="wo-mini-side">
          ${woStatusPill(order.status)}
          <span class="days-chip ${dueClass(order.dueDate)}">${escapeHTML(dueLabel(order.dueDate))}</span>
        </span>
      </button>`;
  }

  function techTaskRowHTML(order) {
    const asset = getAsset(order.assetId);
    const priority = PRIORITY[order.priority] || PRIORITY.normal;
    let action = '';
    if (order.status === 'open') {
      action = `<button class="btn btn-primary" type="button" data-action="wo-start" data-id="${escapeHTML(
        order.id
      )}">${icon('play', 14)} بدء العمل</button>`;
    } else if (order.status === 'in_progress') {
      action = `<button class="btn btn-primary" type="button" data-action="wo-complete" data-id="${escapeHTML(
        order.id
      )}">${icon('check', 14)} تم الإصلاح</button>`;
    } else if (order.status === 'waiting_parts') {
      action = `<button class="btn btn-amber" type="button" data-action="wo-resume" data-id="${escapeHTML(
        order.id
      )}">${icon('play', 14)} استئناف</button>`;
    }
    return `
      <div class="tech-task-row">
        <span class="wo-mini-icon ${priority.tone === 'normal' ? '' : `is-${priority.tone}`}">
          ${icon(priority.tone === 'emergency' ? 'alertTriangle' : 'wrench', 17)}
        </span>
        <div class="wo-mini-main">
          <button class="tech-task-title" type="button" data-action="open-wo" data-id="${escapeHTML(order.id)}">${escapeHTML(
      order.title
    )}</button>
          <div class="wo-mini-meta">
            <span>${icon('assets', 11)} ${escapeHTML(asset ? asset.name : 'أصل محذوف')}</span>
            <span class="days-chip ${dueClass(order.dueDate)}">${escapeHTML(dueLabel(order.dueDate))}</span>
          </div>
        </div>
        <div class="tech-task-action">${action}</div>
      </div>`;
  }

  function pmRowHTML(asset, info) {
    const date = parseDateValue(info.date);
    const day = date ? date.getDate() : '—';
    const month = date ? AR_MONTHS[date.getMonth()].slice(0, 4) : '';
    const toneClass = info.overdue ? 'is-overdue' : info.soon ? 'is-soon' : '';
    return `
      <div class="pm-row">
        <div class="pm-date ${toneClass}">
          <strong>${day}</strong>
          <span>${escapeHTML(month)}</span>
        </div>
        <div class="pm-main">
          <div class="pm-name">${escapeHTML(asset.name)}</div>
          <div class="pm-meta">${escapeHTML(assetLocation(asset))} · ${escapeHTML(info.label)}</div>
        </div>
        <button class="btn btn-soft btn-sm" type="button" data-action="create-pm" data-id="${escapeHTML(asset.id)}">
          ${icon('plus', 13)} أمر شغل
        </button>
      </div>`;
  }

  function donutChartHTML(items, total) {
    const radius = 57;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const segments = items
      .filter((item) => item.value > 0)
      .map((item) => {
        const length = (item.value / Math.max(1, total)) * circumference;
        const gap = Math.min(2.5, length / 4);
        const circle = `<circle cx="75" cy="75" r="${radius}" fill="none" stroke="${item.color}" stroke-width="15" stroke-dasharray="${Math.max(
          0,
          length - gap
        )} ${circumference - Math.max(0, length - gap)}" stroke-dashoffset="${-offset}"></circle>`;
        offset += length;
        return circle;
      })
      .join('');

    return `
      <div class="donut-wrap">
        <svg class="donut-chart" viewBox="0 0 150 150" role="img" aria-label="توزيع أوامر الشغل">
          <circle class="donut-track" cx="75" cy="75" r="${radius}"></circle>
          ${segments}
        </svg>
        <div class="donut-center">
          <strong>${formatNumber(total)}</strong>
          <span>أمر شغل</span>
        </div>
      </div>
      <div class="donut-legend">
        ${items
          .map((item) => {
            const pct = total ? Math.round((item.value / total) * 100) : 0;
            return `<div class="legend-row">
              <span class="legend-dot" style="--legend-color:${item.color}"></span>
              <span class="legend-label">${escapeHTML(item.label)}</span>
              <span class="legend-value">${formatNumber(item.value)}</span>
              <span class="legend-pct">${pct}%</span>
            </div>`;
          })
          .join('')}
      </div>`;
  }

  function barDistributionHTML(items) {
    if (!items.length) {
      return emptyState('layers', 'لا توجد فئات بعد', 'أضف أصولًا وحدد فئتها لعرض التوزيع.');
    }
    const max = Math.max.apply(
      null,
      items.map((item) => item.value)
    );
    return `<div class="bar-distribution">
      ${items
        .map(
          (item) => `
          <div class="bar-row">
            <span class="bar-label">${escapeHTML(item.label)}</span>
            <span class="bar-track">
              <span class="bar-fill" style="--bar-color:${item.color};width:${Math.max(
            4,
            (item.value / Math.max(1, max)) * 100
          )}%"></span>
            </span>
            <span class="bar-value">${formatNumber(item.value)}</span>
          </div>`
        )
        .join('')}
    </div>`;
  }

  /* ========================================================================
     5) شاشة الأصول
     ===================================================================== */
  function renderAssetsView() {
    const filters = state.filters.assets;
    const categories = getCategories();
    const filtered = getFilteredAssets();
    const statusOptions = Object.entries(ASSET_STATUS)
      .map(
        ([key, meta]) =>
          `<option value="${key}" ${filters.status === key ? 'selected' : ''}>${escapeHTML(meta.label)}</option>`
      )
      .join('');
    const categoryOptions = categories
      .map(
        (category) =>
          `<option value="${escapeHTML(category)}" ${filters.category === category ? 'selected' : ''}>${escapeHTML(
            category
          )}</option>`
      )
      .join('');

    return `
      <h2 class="sr-only">قائمة الأصول والمعدات</h2>
      <div class="view-toolbar">
        <div class="toolbar-group">
          <label class="search-field">
            ${icon('search', 17)}
            <input type="search" placeholder="ابحث بالاسم، الكود، الموقع أو المواصفات…"
              value="${escapeHTML(filters.search)}" data-filter="assets-search" aria-label="البحث في الأصول" />
          </label>
          <select class="filter-select" data-filter="assets-status" aria-label="تصفية حسب الحالة">
            <option value="all" ${filters.status === 'all' ? 'selected' : ''}>كل الحالات</option>
            ${statusOptions}
          </select>
          <select class="filter-select" data-filter="assets-category" aria-label="تصفية حسب الفئة">
            <option value="all" ${filters.category === 'all' ? 'selected' : ''}>كل الفئات</option>
            ${categoryOptions}
          </select>
        </div>
        <button class="btn btn-primary" type="button" data-action="new-asset">
          ${icon('plus', 16)} إضافة أصل
        </button>
      </div>

      <div class="assets-layout">
        <aside class="location-panel">
          <div class="panel-title">${icon('building', 16)} هيكل المواقع</div>
          <div id="location-tree">${renderLocationTree()}</div>
          <div class="legend-box">
            <div class="legend-box-title">دليل الحالات</div>
            <div class="legend-item"><span class="legend-dot-sm" style="--dot:#10b981"></span> يعمل بكفاءة</div>
            <div class="legend-item"><span class="legend-dot-sm" style="--dot:#f59e0b"></span> يحتاج صيانة</div>
            <div class="legend-item"><span class="legend-dot-sm" style="--dot:#ef4444"></span> خارج الخدمة</div>
          </div>
        </aside>

        <section class="assets-main">
          <div class="list-meta">
            <span>عرض <strong id="asset-count-label">${formatNumber(filtered.length)}</strong> من أصل ${formatNumber(
      state.db.assets.length
    )} أصل</span>
            <span>${icon('filter', 13)} مرتبة حسب الحالة</span>
          </div>
          <div class="asset-grid" id="asset-grid">${renderAssetGrid()}</div>
        </section>
      </div>`;
  }

  function renderLocationTree() {
    const filters = state.filters.assets;
    const allActive = filters.building === 'all' && filters.floor === 'all';
    let html = `
      <button class="location-all ${allActive ? 'active' : ''}" type="button"
        data-action="asset-location-filter" data-building="all" data-floor="all">
        ${icon('layers', 15)} كل المواقع
        <span class="tree-count">${formatNumber(state.db.assets.length)}</span>
      </button>`;

    state.db.buildings.forEach((building) => {
      const buildingAssets = state.db.assets.filter((asset) => asset.buildingId === building.id);
      const buildingActive = filters.building === building.id && filters.floor === 'all';
      html += `
        <div class="tree-building">
          <button class="tree-building-head ${buildingActive ? 'active' : ''}" type="button"
            data-action="asset-location-filter" data-building="${escapeHTML(building.id)}" data-floor="all">
            ${icon('building', 15)} ${escapeHTML(building.name)}
            <span class="tree-count">${formatNumber(buildingAssets.length)}</span>
          </button>
          <div class="tree-floors">
            ${building.floors
              .map((floor) => {
                const count = buildingAssets.filter((asset) => asset.floorId === floor.id).length;
                const active = filters.floor === floor.id;
                return `<button class="tree-floor ${active ? 'active' : ''}" type="button"
                  data-action="asset-location-filter" data-building="${escapeHTML(building.id)}"
                  data-floor="${escapeHTML(floor.id)}">
                  ${icon('layers', 14)} ${escapeHTML(floor.name)}
                  <span class="tree-count">${formatNumber(count)}</span>
                </button>`;
              })
              .join('')}
          </div>
        </div>`;
    });
    return html;
  }

  function getFilteredAssets() {
    const filters = state.filters.assets;
    const query = normalizeSearch(filters.search);
    const statusWeight = { out_of_service: 0, needs_maintenance: 1, operational: 2 };
    return state.db.assets
      .filter((asset) => {
        if (filters.building !== 'all' && asset.buildingId !== filters.building) return false;
        if (filters.floor !== 'all' && asset.floorId !== filters.floor) return false;
        if (filters.status !== 'all' && asset.status !== filters.status) return false;
        if (filters.category !== 'all' && asset.category !== filters.category) return false;
        if (!query) return true;
        const haystack = normalizeSearch(
          [
            asset.name,
            asset.code,
            asset.category,
            asset.room,
            assetLocation(asset),
            ...(asset.specs || []).map((spec) => `${spec.key} ${spec.value}`)
          ].join(' ')
        );
        return haystack.includes(query);
      })
      .sort((a, b) => {
        const wa = statusWeight[a.status] == null ? 3 : statusWeight[a.status];
        const wb = statusWeight[b.status] == null ? 3 : statusWeight[b.status];
        if (wa !== wb) return wa - wb;
        return String(a.name).localeCompare(String(b.name), 'ar');
      });
  }

  function renderAssetGrid() {
    const assets = getFilteredAssets();
    if (!assets.length) {
      return emptyState(
        'search',
        'لا توجد أصول مطابقة',
        'جرّب تغيير كلمات البحث أو الفلاتر، أو أضف أصلًا جديدًا إلى السجل.',
        `<button class="btn btn-primary btn-sm" type="button" data-action="new-asset">${icon('plus', 14)} إضافة أصل</button>`
      );
    }
    return assets.map(assetCardHTML).join('');
  }

  function assetCardHTML(asset) {
    const meta = ASSET_STATUS[asset.status] || ASSET_STATUS.operational;
    const toneClass = meta.tone === 'ok' ? 'ok' : meta.tone === 'warn' ? 'needs' : 'out';
    const pm = getPMInfo(asset);
    const specs = (asset.specs || []).slice(0, 2);
    return `
      <article class="asset-card asset-card--${toneClass}" role="button" tabindex="0"
        data-action="open-asset" data-id="${escapeHTML(asset.id)}"
        aria-label="فتح تفاصيل ${escapeHTML(asset.name)}">
        <div class="asset-card-head">
          <div class="asset-avatar">${icon(getCategoryIcon(asset.category), 20)}</div>
          <div style="display:flex;align-items:center;gap:5px">
            ${assetStatusPill(asset.status)}
            <button class="asset-card-more" type="button" data-action="edit-asset" data-id="${escapeHTML(
              asset.id
            )}" aria-label="تعديل الأصل" title="تعديل">
              ${icon('more', 16)}
            </button>
          </div>
        </div>
        <div class="asset-card-body">
          <h3 class="asset-name">${escapeHTML(asset.name)}</h3>
          <div class="asset-code">${escapeHTML(asset.code)}</div>
          <div class="asset-location">${icon('mapPin', 13)} ${escapeHTML(assetLocation(asset))}</div>
          <div class="spec-chips">
            ${specs
              .map(
                (spec) =>
                  `<span class="spec-chip"><span>${escapeHTML(spec.key)}:</span> ${escapeHTML(spec.value)}</span>`
              )
              .join('')}
            ${!specs.length ? `<span class="spec-chip">لا توجد مواصفات مسجلة</span>` : ''}
          </div>
        </div>
        <div class="asset-card-foot">
          <span class="asset-pm">
            ${pm ? `${icon('calendar', 11)} الصيانة القادمة: ${escapeHTML(formatDate(pm.date, { short: true }))}` : 'دورية الصيانة غير محددة'}
          </span>
          <span class="asset-actions">
            <button class="icon-btn" type="button" data-action="edit-asset" data-id="${escapeHTML(
              asset.id
            )}" aria-label="تعديل الأصل" title="تعديل">${icon('edit', 14)}</button>
            <button class="icon-btn" type="button" data-action="create-wo-asset" data-id="${escapeHTML(
              asset.id
            )}" aria-label="إنشاء أمر شغل" title="أمر شغل">${icon('plus', 15)}</button>
          </span>
        </div>
      </article>`;
  }

  function refreshAssetsView() {
    const tree = $('#location-tree');
    const grid = $('#asset-grid');
    const count = $('#asset-count-label');
    if (tree) tree.innerHTML = renderLocationTree();
    if (grid) grid.innerHTML = renderAssetGrid();
    if (count) count.textContent = formatNumber(getFilteredAssets().length);
  }

  /* ========================================================================
     6) المخطط التفاعلي
     ===================================================================== */
  function renderFloorplanView() {
    ensureFloorSelection();
    const building = getBuilding(state.floorplan.buildingId);
    if (!building || !building.floors.length) {
      return emptyState(
        'map',
        'لا يوجد مبنى أو طابق',
        'أضف أصلًا وحدد موقعه أولًا لتتمكن من عرض المخطط التفاعلي.',
        `<button class="btn btn-primary btn-sm" type="button" data-action="new-asset">${icon('plus', 14)} إضافة أصل</button>`
      );
    }

    const floor = building.floors.find((item) => item.id === state.floorplan.floorId) || building.floors[0];
    state.floorplan.floorId = floor.id;
    const floorAssets = state.db.assets.filter(
      (asset) => asset.buildingId === building.id && asset.floorId === floor.id
    );

    if (state.floorplan.selectedAssetId) {
      const selected = getAsset(state.floorplan.selectedAssetId);
      if (!selected || selected.floorId !== floor.id) state.floorplan.selectedAssetId = null;
    }

    const buildingOptions = state.db.buildings
      .map(
        (item) =>
          `<option value="${escapeHTML(item.id)}" ${item.id === building.id ? 'selected' : ''}>${escapeHTML(
            item.name
          )}</option>`
      )
      .join('');

    const floorTabs = building.floors
      .map(
        (item) =>
          `<button class="floor-tab ${item.id === floor.id ? 'active' : ''}" type="button"
            data-action="set-floor" data-floor="${escapeHTML(item.id)}">${escapeHTML(item.name)}</button>`
      )
      .join('');

    const statusCounts = {
      operational: floorAssets.filter((asset) => asset.status === 'operational').length,
      needs_maintenance: floorAssets.filter((asset) => asset.status === 'needs_maintenance').length,
      out_of_service: floorAssets.filter((asset) => asset.status === 'out_of_service').length
    };

    return `
      <h2 class="sr-only">المخطط التفاعلي للأصول</h2>
      <div class="floorplan-toolbar">
        <div class="toolbar-group">
          ${
            state.db.buildings.length > 1
              ? `<select class="filter-select" id="floor-building-select" aria-label="اختيار المبنى">
                  ${buildingOptions}
                </select>`
              : `<span class="days-chip">${icon('building', 13)} ${escapeHTML(building.name)}</span>`
          }
          <div class="floor-tabs">${floorTabs}</div>
        </div>
        <button class="btn btn-primary" type="button" data-action="new-asset-floor">
          ${icon('plus', 16)} إضافة أصل على المخطط
        </button>
      </div>

      <div class="plan-layout">
        <section class="plan-card">
          <div class="plan-card-head">
            <div class="plan-title">
              <span class="plan-title-icon">${icon('map', 17)}</span>
              <div>
                <strong>${escapeHTML(floor.name)} — ${escapeHTML(building.name)}</strong>
                <span>${formatNumber(floorAssets.length)} أصل على هذا الطابق</span>
              </div>
            </div>
            <div class="plan-controls">
              <div class="zoom-group">
                <button class="zoom-btn" type="button" data-action="plan-zoom-in" aria-label="تكبير" title="تكبير">${icon('zoomIn', 15)}</button>
                <button class="zoom-btn" type="button" data-action="plan-zoom-out" aria-label="تصغير" title="تصغير">${icon('zoomOut', 15)}</button>
                <button class="zoom-btn" type="button" data-action="plan-reset" aria-label="إعادة ضبط" title="إعادة ضبط">${icon('reset', 15)}</button>
              </div>
            </div>
          </div>
          <div class="plan-stage-wrap">
            <div id="floor-viewport"></div>
          </div>
          <div class="plan-footer">
            <div class="legend-inline">
              <span class="legend-item"><span class="legend-dot-sm" style="--dot:#10b981"></span> سليم (${formatNumber(
      statusCounts.operational
    )})</span>
              <span class="legend-item"><span class="legend-dot-sm" style="--dot:#f59e0b"></span> صيانة (${formatNumber(
      statusCounts.needs_maintenance
    )})</span>
              <span class="legend-item"><span class="legend-dot-sm" style="--dot:#ef4444"></span> عطل (${formatNumber(
      statusCounts.out_of_service
    )})</span>
            </div>
            <span class="plan-hint">${icon('info', 12)} انقر على دبوس لعرض بطاقة الأصل وسجله</span>
          </div>
        </section>

        <aside class="floor-side" id="floor-side">
          ${renderFloorSideHTML()}
        </aside>
      </div>`;
  }

  function initFloorplan() {
    const container = $('#floor-viewport');
    if (!container) return;
    const floorContext = getFloor(state.floorplan.floorId);
    if (!floorContext) return;
    const floorAssets = state.db.assets.filter(
      (asset) =>
        asset.buildingId === state.floorplan.buildingId && asset.floorId === state.floorplan.floorId
    );

    state.currentPlan = new window.FloorPlan.Interactive(container, {
      planKey: floorContext.floor.plan,
      onAssetClick: (asset) => {
        state.floorplan.selectedAssetId = asset.id;
        state.currentPlan?.setSelected(asset.id);
        refreshFloorSide();
      }
    });
    state.currentPlan.setAssets(floorAssets);
    if (state.floorplan.selectedAssetId) {
      state.currentPlan.setSelected(state.floorplan.selectedAssetId);
    }
  }

  function renderFloorSideHTML() {
    const asset = state.floorplan.selectedAssetId ? getAsset(state.floorplan.selectedAssetId) : null;
    if (!asset) {
      return `
        <div class="side-empty">
          <div class="side-empty-icon">${icon('mapPin', 24)}</div>
          <h3>اختر أصلًا من المخطط</h3>
          <p>انقر على أي دبوس ملوّن لعرض بيانات الأصل، سجل الصيانة، وإنشاء أمر شغل مباشرة.</p>
        </div>
        <div class="side-tip">
          ${icon('info', 16)}
          <span>الأخضر يعني أن الأصل سليم، الأصفر يحتاج صيانة، والأحمر خارج الخدمة. استخدم أدوات التكبير أعلى المخطط لفحص المواقع بدقة.</span>
        </div>`;
    }

    const status = ASSET_STATUS[asset.status] || ASSET_STATUS.operational;
    const pm = getPMInfo(asset);
    const history = (asset.history || []).slice(0, 3);

    return `
      <div class="side-asset-card">
        <div class="side-asset-head">
          <div class="side-asset-icon">${icon(getCategoryIcon(asset.category), 20)}</div>
          <div class="side-asset-copy">
            <h3>${escapeHTML(asset.name)}</h3>
            <span>${escapeHTML(asset.code)}</span>
          </div>
          <span class="status-pill ${status.cls}">${status.short}</span>
        </div>
        <div class="side-detail-list">
          <div class="side-detail-row"><span>الموقع</span><strong>${escapeHTML(asset.room || assetLocation(asset))}</strong></div>
          <div class="side-detail-row"><span>الفئة</span><strong>${escapeHTML(asset.category || '—')}</strong></div>
          <div class="side-detail-row"><span>الصيانة القادمة</span><strong>${pm ? escapeHTML(formatDate(pm.date)) : 'غير محددة'}</strong></div>
          <div class="side-detail-row"><span>الحالة</span><strong>${escapeHTML(status.label)}</strong></div>
        </div>
        <div class="side-asset-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-action="open-asset" data-id="${escapeHTML(
            asset.id
          )}">${icon('file', 13)} ملف الأصل</button>
          <button class="btn btn-primary btn-sm" type="button" data-action="create-wo-asset" data-id="${escapeHTML(
            asset.id
          )}">${icon('plus', 13)} أمر شغل</button>
        </div>
      </div>

      <div class="side-asset-card">
        <div class="card-title" style="font-size:11px;margin-bottom:10px">${icon('history', 15)} آخر سجل صيانة</div>
        ${
          history.length
            ? `<div class="mini-history">${history
                .map(
                  (entry) => `<div class="mini-history-item">
                    <div class="mini-history-date">${escapeHTML(formatDate(entry.date))} · ${escapeHTML(
                    entry.workOrderId || ''
                  )}</div>
                    <div class="mini-history-title">${escapeHTML(entry.title)}</div>
                  </div>`
                )
                .join('')}</div>`
            : `<p class="small muted">لا يوجد سجل صيانة مسجل لهذا الأصل بعد.</p>`
        }
      </div>

      <div class="side-tip">
        ${icon('sparkles', 16)}
        <span>هل تعرف موقع الأصل بدقة؟ يظهر موقعه على المخطط بنسبة ${formatNumber(Math.round(asset.x))}% أفقيًا و${formatNumber(
      Math.round(asset.y)
    )}% رأسيًا، ويمكن تعديله من ملف الأصل.</span>
      </div>`;
  }

  function refreshFloorSide() {
    const side = $('#floor-side');
    if (side) side.innerHTML = renderFloorSideHTML();
  }

  /* ========================================================================
     7) أوامر الشغل والتنبيهات
     ===================================================================== */
  function renderWorkordersView() {
    const filters = state.filters.orders;
    const techOptions = state.db.technicians
      .map(
        (tech) =>
          `<option value="${escapeHTML(tech.id)}" ${filters.tech === tech.id ? 'selected' : ''}>${escapeHTML(
            tech.name
          )}</option>`
      )
      .join('');
    const priorityOptions = Object.entries(PRIORITY)
      .map(
        ([key, meta]) =>
          `<option value="${key}" ${filters.priority === key ? 'selected' : ''}>${escapeHTML(meta.label)}</option>`
      )
      .join('');

    return `
      <h2 class="sr-only">لوحة أوامر الشغل</h2>
      ${isTechnician() ? techContextBar() : ''}
      <div class="view-toolbar">
        <div class="toolbar-group">
          <label class="search-field">
            ${icon('search', 17)}
            <input type="search" placeholder="ابحث برقم الأمر، العنوان، الأصل أو الفني…"
              value="${escapeHTML(filters.search)}" data-filter="orders-search" aria-label="البحث في أوامر الشغل" />
          </label>
          <select class="filter-select" data-filter="orders-priority" aria-label="تصفية حسب الأولوية">
            <option value="all" ${filters.priority === 'all' ? 'selected' : ''}>كل الأولويات</option>
            ${priorityOptions}
          </select>
          ${
            !isTechnician()
              ? `<select class="filter-select" data-filter="orders-tech" aria-label="تصفية حسب الفني">
                  <option value="all" ${filters.tech === 'all' ? 'selected' : ''}>كل الفنيين</option>
                  ${techOptions}
                </select>`
              : ''
          }
        </div>
        ${
          !isTechnician()
            ? `<button class="btn btn-primary" type="button" data-action="new-workorder">
                ${icon('plus', 16)} أمر شغل جديد
              </button>`
            : ''
        }
      </div>
      <div class="list-meta" id="orders-summary">${ordersSummaryHTML()}</div>
      <div class="kanban" id="kanban">${kanbanHTML()}</div>`;
  }

  function getFilteredOrdersForView() {
    const filters = state.filters.orders;
    const query = normalizeSearch(filters.search);
    return getVisibleOrders().filter((order) => {
      if (filters.priority !== 'all' && order.priority !== filters.priority) return false;
      if (!isTechnician() && filters.tech !== 'all' && order.assignedTo !== filters.tech) return false;
      if (!query) return true;
      const asset = getAsset(order.assetId);
      const tech = getTech(order.assignedTo);
      return normalizeSearch(
        [order.number, order.title, order.notes, asset?.name, asset?.code, tech?.name].join(' ')
      ).includes(query);
    });
  }

  function ordersSummaryHTML() {
    const orders = getFilteredOrdersForView();
    const active = orders.filter(isOpenOrder).length;
    const overdue = orders.filter(isOverdueOrder).length;
    const techName = currentTech()?.name;
    return `
      <span>عرض <strong>${formatNumber(orders.length)}</strong> أمر شغل${
      isTechnician() && techName ? ` · المسندة إلى ${escapeHTML(techName)}` : ''
    }</span>
      <span>${formatNumber(active)} نشط · <strong style="color:${overdue ? '#d92d2d' : '#07865c'}">${formatNumber(
      overdue
    )} متأخر</strong></span>`;
  }

  function kanbanHTML() {
    const orders = getFilteredOrdersForView();
    const columns = ['open', 'in_progress', 'waiting_parts', 'completed'];
    return columns
      .map((status) => {
        const meta = WO_STATUS[status];
        let items = orders.filter((order) => order.status === status);
        if (status === 'completed') {
          items = items.sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')));
        } else {
          items = sortByDue(items);
        }
        return `
          <section class="kanban-col" data-status="${status}" style="--col-color:${meta.color}">
            <div class="kanban-head">
              <span class="kanban-status-dot"></span>
              <h3>${escapeHTML(meta.label)}</h3>
              <span class="kanban-count">${formatNumber(items.length)}</span>
            </div>
            <div class="kanban-body">
              ${
                items.length
                  ? items.map(woCardHTML).join('')
                  : `<div class="kanban-empty">لا توجد أوامر في هذه الحالة</div>`
              }
            </div>
          </section>`;
      })
      .join('');
  }

  function woCardHTML(order) {
    const asset = getAsset(order.assetId);
    const tech = getTech(order.assignedTo);
    const priority = PRIORITY[order.priority] || PRIORITY.normal;
    const partsCount = (order.parts || []).reduce((total, part) => total + number(part.qty), 0);
    return `
      <article class="wo-card wo-card--${priority.tone} ${isOverdueOrder(order) ? 'is-overdue' : ''}"
        role="button" tabindex="0" data-action="open-wo" data-id="${escapeHTML(order.id)}"
        aria-label="فتح أمر الشغل ${escapeHTML(order.number)}">
        <div class="wo-card-topline">
          <span class="wo-number">${escapeHTML(order.number || order.id)}</span>
          ${priorityPill(order.priority)}
        </div>
        <h4 class="wo-card-title">${escapeHTML(order.title)}</h4>
        <div class="wo-asset-link">${icon('assets', 12)} ${escapeHTML(asset ? asset.name : 'أصل محذوف')}</div>
        ${
          partsCount
            ? `<div class="wo-parts">${icon('package', 11)} ${formatNumber(partsCount)} قطعة مطلوبة من المخزون</div>`
            : ''
        }
        <div class="wo-tech">${techAvatar(tech)} ${escapeHTML(tech ? tech.name : 'بدون إسناد')}</div>
        <div class="wo-meta">
          <span class="wo-meta-item">${icon('calendar', 11)} ${escapeHTML(formatDate(order.dueDate, { short: true }))}</span>
          <span class="wo-meta-item ${isOverdueOrder(order) ? 'is-danger' : ''}">
            ${icon('clock', 11)} ${escapeHTML(
      order.status === 'completed' ? `أُغلق ${formatDate(order.completedAt, { short: true })}` : dueLabel(order.dueDate)
    )}
          </span>
        </div>
        ${woCardActionsHTML(order)}
      </article>`;
  }

  function woCardActionsHTML(order) {
    if (order.status === 'completed') {
      return `<div class="wo-actions">
        <button class="btn btn-secondary" type="button" data-action="open-wo" data-id="${escapeHTML(
          order.id
        )}">${icon('eye', 12)} عرض التفاصيل</button>
      </div>`;
    }
    let primary = '';
    if (order.status === 'open') {
      primary = `<button class="btn btn-primary" type="button" data-action="wo-start" data-id="${escapeHTML(
        order.id
      )}">${icon('play', 12)} بدء العمل</button>`;
    } else if (order.status === 'in_progress') {
      primary = `<button class="btn btn-primary" type="button" data-action="wo-complete" data-id="${escapeHTML(
        order.id
      )}">${icon('check', 12)} تم الإصلاح</button>`;
    } else if (order.status === 'waiting_parts') {
      primary = `<button class="btn btn-amber" type="button" data-action="wo-resume" data-id="${escapeHTML(
        order.id
      )}">${icon('play', 12)} استئناف</button>`;
    }
    const waitingButton =
      order.status === 'open' || order.status === 'in_progress'
        ? `<button class="btn btn-ghost btn-icon-only" type="button" data-action="wo-waiting" data-id="${escapeHTML(
            order.id
          )}" title="بانتظار قطع غيار" aria-label="نقل إلى بانتظار قطع غيار">${icon('package', 12)}</button>`
        : '';
    return `<div class="wo-actions">
      ${primary}
      ${waitingButton}
      <button class="btn btn-secondary btn-icon-only" type="button" data-action="open-wo" data-id="${escapeHTML(
        order.id
      )}" title="التفاصيل" aria-label="عرض التفاصيل">${icon('eye', 12)}</button>
    </div>`;
  }

  function refreshKanban() {
    const kanban = $('#kanban');
    const summary = $('#orders-summary');
    if (kanban) kanban.innerHTML = kanbanHTML();
    if (summary) summary.innerHTML = ordersSummaryHTML();
  }

  function getAlertGroups() {
    const visible = getVisibleOrders();
    const overdueOrders = sortByDue(visible.filter(isOverdueOrder));
    const waitingOrders = sortByDue(visible.filter((order) => order.status === 'waiting_parts'));
    const pmAssets = [];
    const lowStock = [];

    if (!isTechnician()) {
      state.db.assets.forEach((asset) => {
        const info = getPMInfo(asset);
        if (info && info.soon) pmAssets.push({ asset, info });
      });
      pmAssets.sort((a, b) => a.info.days - b.info.days);
      lowStock.push(...getLowStockParts());
    }

    return { overdueOrders, waitingOrders, pmAssets, lowStock };
  }

  function getAlertCount() {
    const groups = getAlertGroups();
    return (
      groups.overdueOrders.length +
      groups.waitingOrders.length +
      groups.pmAssets.length +
      groups.lowStock.length
    );
  }

  function openNotifications() {
    const groups = getAlertGroups();
    const total =
      groups.overdueOrders.length +
      groups.waitingOrders.length +
      groups.pmAssets.length +
      groups.lowStock.length;

    const section = (title, items, iconName, tone, renderItem) => {
      if (!items.length) return '';
      return `
        <div class="alert-group-title">${escapeHTML(title)}</div>
        <div class="alert-list">
          ${items
            .slice(0, 5)
            .map(
              (item) => `
              <div class="alert-item">
                <span class="alert-item-icon ${tone}">${icon(iconName, 15)}</span>
                <div class="alert-item-copy">${renderItem(item)}</div>
              </div>`
            )
            .join('')}
        </div>`;
    };

    const body = total
      ? `
        ${section(
          'أوامر متأخرة',
          groups.overdueOrders,
          'clock',
          'is-danger',
          (order) =>
            `<strong>${escapeHTML(order.title)}</strong><span>${escapeHTML(
              order.number
            )} · ${escapeHTML(dueLabel(order.dueDate))}</span>`
        )}
        ${section(
          'بانتظار قطع غيار',
          groups.waitingOrders,
          'package',
          '',
          (order) =>
            `<strong>${escapeHTML(order.title)}</strong><span>${escapeHTML(
              order.number
            )} · ${escapeHTML(order.assignedTo ? getTech(order.assignedTo)?.name || '' : '')}</span>`
        )}
        ${section(
          'صيانة وقائية مستحقة',
          groups.pmAssets,
          'calendar',
          '',
          (item) =>
            `<strong>${escapeHTML(item.asset.name)}</strong><span>${escapeHTML(
              formatDate(item.info.date)
            )} · ${escapeHTML(item.info.label)}</span>`
        )}
        ${section(
          'قطع غيار تحت الحد الأدنى',
          groups.lowStock,
          'alertTriangle',
          'is-danger',
          (part) =>
            `<strong>${escapeHTML(part.name)}</strong><span>المتوفر ${formatNumber(
              part.stock
            )} ${escapeHTML(part.unit || '')} · الحد الأدنى ${formatNumber(part.minStock)}</span>`
        )}`
      : emptyState('checkCircle', 'لا توجد تنبيهات', 'كل المهام والمخزون ومواعيد الصيانة ضمن الحدود الطبيعية.');

    showModal({
      eyebrow: 'مركز التنبيهات',
      title: total ? `لديك ${formatNumber(total)} تنبيه يحتاج المتابعة` : 'كل شيء تحت السيطرة',
      sub: 'ملخص فوري للمهام المتأخرة، قطع الغيار، ومواعيد الصيانة الوقائية.',
      size: 'md',
      body,
      footer: `
        <button class="btn btn-secondary" type="button" data-notify-target="workorders">${icon(
          'orders',
          15
        )} عرض أوامر الشغل</button>
        ${
          !isTechnician()
            ? `<button class="btn btn-ghost" type="button" data-notify-target="inventory">${icon(
                'inventory',
                15
              )} المخزون</button>`
            : ''
        }
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إغلاق</button>`,
      onMount({ modal, close }) {
        modal.querySelectorAll('[data-notify-target]').forEach((button) => {
          button.addEventListener('click', () => {
            const target = button.dataset.notifyTarget;
            close();
            navigate(target);
          });
        });
      }
    });
  }

  /* ========================================================================
     8) المخزون والإعدادات
     ===================================================================== */
  function renderInventoryView() {
    const search = normalizeSearch(state.filters.inventory.search);
    const filtered = state.db.parts.filter((part) => {
      if (!search) return true;
      return normalizeSearch([part.name, part.code, part.location, part.unit].join(' ')).includes(search);
    });
    const low = getLowStockParts();
    const totalValue = state.db.parts.reduce(
      (total, part) => total + number(part.stock) * number(part.unitCost),
      0
    );
    const totalUnits = state.db.parts.reduce((total, part) => total + number(part.stock), 0);

    return `
      <div class="inventory-summary">
        <div class="mini-stat">
          <span class="mini-stat-icon">${icon('package', 19)}</span>
          <div>
            <div class="mini-stat-label">أصناف قطع الغيار</div>
            <div class="mini-stat-value">${formatNumber(state.db.parts.length)} <small>صنف</small></div>
          </div>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-icon" style="color:#b37700;background:#fff4d6">${icon('alertTriangle', 19)}</span>
          <div>
            <div class="mini-stat-label">تحت الحد الأدنى</div>
            <div class="mini-stat-value">${formatNumber(low.length)} <small>صنف</small></div>
          </div>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-icon" style="color:#2563eb;background:#eaf2ff">${icon('wallet', 19)}</span>
          <div>
            <div class="mini-stat-label">قيمة المخزون</div>
            <div class="mini-stat-value">${formatCurrency(totalValue)}</div>
          </div>
        </div>
      </div>

      <div class="view-toolbar">
        <div class="toolbar-group">
          <label class="search-field">
            ${icon('search', 17)}
            <input type="search" placeholder="ابحث باسم القطعة، الكود أو موقع التخزين…"
              value="${escapeHTML(state.filters.inventory.search)}" data-filter="inventory-search" aria-label="البحث في المخزون" />
          </label>
          <span class="days-chip">${icon('inventory', 13)} ${formatNumber(totalUnits)} وحدة متوفرة</span>
        </div>
        <button class="btn btn-primary" type="button" data-action="new-part">
          ${icon('plus', 16)} إضافة قطعة غيار
        </button>
      </div>

      <div id="inventory-table-wrap">${inventoryTableHTML(filtered)}</div>`;
  }

  function inventoryTableHTML(parts) {
    const rows = parts || [];
    return `
      <div class="table-card">
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>قطعة الغيار</th>
                <th>الكمية المتاحة</th>
                <th>الحد الأدنى</th>
                <th>تكلفة الوحدة</th>
                <th>القيمة الإجمالية</th>
                <th>الحالة</th>
                <th style="text-align:left">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .map((part) => {
                        const low = number(part.stock) <= number(part.minStock);
                        const empty = number(part.stock) === 0;
                        const ratio = Math.min(
                          100,
                          Math.max(4, (number(part.stock) / Math.max(1, number(part.minStock) * 3)) * 100)
                        );
                        const tone = empty ? 'status-out_of_service' : low ? 'status-needs_maintenance' : 'status-operational';
                        const label = empty ? 'نفد المخزون' : low ? 'تحت الحد' : 'متوفر';
                        return `
                          <tr>
                            <td>
                              <div class="part-cell">
                                <span class="part-avatar">${icon(
                                  /فريون|فلتر/.test(part.name) ? 'snow' : 'package',
                                  17
                                )}</span>
                                <div>
                                  <div class="part-name">${escapeHTML(part.name)}</div>
                                  <div class="part-code">${escapeHTML(part.code)}${part.location ? ` · ${escapeHTML(part.location)}` : ''}</div>
                                </div>
                              </div>
                            </td>
                            <td class="stock-cell">
                              <div class="stock-line">
                                <span class="stock-number">${formatNumber(part.stock)}</span>
                                <span class="stock-unit">${escapeHTML(part.unit || '')}</span>
                              </div>
                              <div class="stock-bar">
                                <span class="stock-bar-fill ${empty || low ? 'is-low' : ratio < 45 ? 'is-mid' : ''}" style="width:${ratio}%"></span>
                              </div>
                            </td>
                            <td><span class="min-stock">${formatNumber(part.minStock)} ${escapeHTML(part.unit || '')}</span></td>
                            <td>${formatCurrency(part.unitCost)}</td>
                            <td><strong>${formatCurrency(number(part.stock) * number(part.unitCost))}</strong></td>
                            <td><span class="status-pill ${tone}">${label}</span></td>
                            <td>
                              <div class="table-actions">
                                <div class="stock-adjust" aria-label="تعديل الكمية">
                                  <button type="button" data-action="stock-minus" data-id="${escapeHTML(
                                    part.id
                                  )}" aria-label="إنقاص الكمية">−</button>
                                  <button type="button" data-action="stock-plus" data-id="${escapeHTML(
                                    part.id
                                  )}" aria-label="زيادة الكمية">+</button>
                                </div>
                                <button class="icon-btn" type="button" data-action="edit-part" data-id="${escapeHTML(
                                  part.id
                                )}" aria-label="تعديل القطعة" title="تعديل">${icon('edit', 14)}</button>
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join('')
                  : `<tr><td colspan="7">${emptyState(
                      'search',
                      'لا توجد قطع غيار مطابقة',
                      'جرّب كلمة بحث أخرى أو أضف قطعة غيار جديدة إلى المخزون.',
                      `<button class="btn btn-primary btn-sm" type="button" data-action="new-part">${icon('plus', 14)} إضافة قطعة</button>`
                    )}</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function refreshInventoryView() {
    const wrap = $('#inventory-table-wrap');
    if (!wrap) return;
    const search = normalizeSearch(state.filters.inventory.search);
    const filtered = state.db.parts.filter((part) => {
      if (!search) return true;
      return normalizeSearch([part.name, part.code, part.location, part.unit].join(' ')).includes(search);
    });
    wrap.innerHTML = inventoryTableHTML(filtered);
  }

  function renderSettingsView() {
    const usage = window.CMMSStorage.getUsage();
    const capacity = 5 * 1024 * 1024;
    const pct = Math.min(100, Math.max(2, Math.round((usage.bytes / capacity) * 100)));
    const user = currentUser();
    return `
      <h2 class="sr-only">خيارات النسخ الاحتياطي والإعدادات</h2>
      <div class="settings-grid">
        <section class="settings-card">
          <div class="settings-card-head">
            <div class="settings-icon">${icon('download', 21)}</div>
            <div>
              <h3>تصدير البيانات</h3>
              <p>احتفظ بنسخة كاملة من الأصول وأوامر الشغل والمخزون، أو حدّث ملف البيانات المنشور على GitHub.</p>
            </div>
          </div>
          <div class="backup-actions">
            <button class="backup-action" type="button" data-action="export-json">
              <span class="backup-action-icon">${icon('file', 16)}</span>
              <span class="backup-action-copy">
                <strong>نسخة احتياطية JSON</strong>
                <span>ملف كامل لاستعادته على أي جهاز أو متصفح آخر</span>
              </span>
              ${icon('download', 15)}
            </button>
            <button class="backup-action" type="button" data-action="export-datajs">
              <span class="backup-action-icon">${icon('database', 16)}</span>
              <span class="backup-action-copy">
                <strong>ملف data.js للمستودع</strong>
                <span>استبدل js/data.js في GitHub Pages لتحديث البيانات للجميع</span>
              </span>
              ${icon('download', 15)}
            </button>
          </div>
        </section>

        <section class="settings-card">
          <div class="settings-card-head">
            <div class="settings-icon">${icon('database', 21)}</div>
            <div>
              <h3>مساحة التخزين المحلي</h3>
              <p>تُحفظ كل التغييرات فورًا في هذا المتصفح دون الحاجة إلى خادم خلفي.</p>
            </div>
          </div>
          <div class="usage-panel">
            <div class="usage-head">
              <span>${usage.available ? 'التخزين المحلي يعمل' : 'التخزين غير متاح — وضع الذاكرة المؤقتة'}</span>
              <strong style="color:${usage.available ? '#07865c' : '#d92d2d'}">${usage.formatted}</strong>
            </div>
            <div class="usage-track"><span style="width:${pct}%"></span></div>
            <div class="usage-note">${pct}% من المساحة التقديرية (~5 ميجابايت) · آخر حفظ: ${escapeHTML(
      usage.updatedAt ? formatRelativeTime(usage.updatedAt) : 'لم يتم بعد'
    )}</div>
          </div>
          <div class="info-list" style="margin-top:12px">
            <div class="info-row"><span>إجمالي الأصول</span><strong>${formatNumber(state.db.assets.length)}</strong></div>
            <div class="info-row"><span>أوامر الشغل</span><strong>${formatNumber(state.db.workOrders.length)}</strong></div>
            <div class="info-row"><span>قطع الغيار</span><strong>${formatNumber(state.db.parts.length)}</strong></div>
            <div class="info-row"><span>آخر تحديث للبيانات</span><strong class="ar">${escapeHTML(
              formatDateTime(state.db.meta.updatedAt)
            )}</strong></div>
          </div>
        </section>

        <section class="settings-card">
          <div class="settings-card-head">
            <div class="settings-icon">${icon('upload', 21)}</div>
            <div>
              <h3>استيراد نسخة احتياطية</h3>
              <p>اختر ملف backup.json صادرًا من هذا النظام. سيتم استبدال البيانات الحالية بعد تأكيدك.</p>
            </div>
          </div>
          <button class="backup-action" type="button" data-action="import-data">
            <span class="backup-action-icon">${icon('upload', 16)}</span>
            <span class="backup-action-copy">
              <strong>اختيار ملف JSON</strong>
              <span>دعم الملفات حتى 10 ميجابايت مع التحقق من البنية</span>
            </span>
            ${icon('chevronLeft', 15)}
          </button>
          <div class="backup-actions" style="margin-top:10px">
            <div class="note-box" style="font-size:9px">
              عند الاستيراد تتم مطابقة الحقول الناقصة تلقائيًا، وتُحفظ البيانات في localStorage فورًا.
            </div>
          </div>
        </section>

        <section class="settings-card danger-zone">
          <div class="settings-card-head">
            <div class="settings-icon">${icon('reset', 21)}</div>
            <div>
              <h3>استعادة البيانات الافتراضية</h3>
              <p>امسح البيانات المحفوظة في المتصفح وارجع إلى البيانات التجريبية الأصلية في data.js.</p>
            </div>
          </div>
          <button class="backup-action" type="button" data-action="reset-data">
            <span class="backup-action-icon">${icon('reset', 16)}</span>
            <span class="backup-action-copy">
              <strong>استعادة الافتراضي</strong>
              <span>سيتم حذف جميع التعديلات المحلية الحالية</span>
            </span>
            ${icon('chevronLeft', 15)}
          </button>
        </section>

        <section class="settings-card settings-full">
          <div class="settings-card-head">
            <div class="settings-icon">${icon('info', 21)}</div>
            <div>
              <h3>عن النظام وطريقة النشر</h3>
              <p>نسخة ويب مستقلة تعمل بالكامل من جهة العميل — بدون خادم أو قاعدة بيانات أو خطوة بناء.</p>
            </div>
          </div>
          <div class="info-list">
            <div class="info-row"><span>اسم النظام</span><strong class="ar">صيانة — إدارة المرافق والأصول</strong></div>
            <div class="info-row"><span>المستخدم الحالي</span><strong class="ar">${escapeHTML(
              user.name
            )} · ${escapeHTML(user.role)}</strong></div>
            <div class="info-row"><span>وضع العرض</span><strong class="ar">${
              isTechnician() ? 'فني صيانة' : 'مدير الصيانة'
            }</strong></div>
            <div class="info-row"><span>إصدار البيانات</span><strong>v${escapeHTML(state.db.meta.version || 1)}</strong></div>
            <div class="info-row"><span>التقنيات</span><strong>HTML5 · CSS3 · Vanilla JS · SVG</strong></div>
          </div>
          <div class="note-box" style="margin-top:12px;font-size:9.5px;line-height:1.9">
            <strong>النشر على GitHub Pages:</strong><br />
            ارفع مجلد التطبيق إلى مستودع GitHub، ثم فعّل Pages من Settings ← Pages ← Deploy from a branch.
            يعمل التطبيق فور فتح index.html. لنشر تحديثات البيانات للجميع، صدّر ملف data.js من الأعلى واستبدل
            به ملف js/data.js في المستودع.
          </div>
        </section>
      </div>`;
  }

  function exportBackupJSON() {
    try {
      const filename = window.CMMSStorage.exportJSON(state.db);
      toast(`تم تنزيل النسخة الاحتياطية: ${filename}`, 'success');
    } catch (error) {
      toast(error.message || 'تعذر تصدير البيانات.', 'error');
    }
  }

  function exportBackupDataJS() {
    try {
      const filename = window.CMMSStorage.exportDataJS(state.db);
      toast(`تم تنزيل ${filename} — استبدل به ملف js/data.js في المستودع.`, 'success');
    } catch (error) {
      toast(error.message || 'تعذر تصدير ملف data.js.', 'error');
    }
  }

  /* ========================================================================
     9) النوافذ المنبثقة والإشعارات
     ===================================================================== */
  function toast(message, type) {
    if (!els.toastRoot) return;
    const tone = type || 'success';
    const iconName = tone === 'error' ? 'alertCircle' : tone === 'warning' ? 'alertTriangle' : 'checkCircle';
    const element = document.createElement('div');
    element.className = `toast is-${tone}`;
    element.innerHTML = `
      <span class="toast-icon">${icon(iconName, 14)}</span>
      <span class="toast-copy">${escapeHTML(message)}</span>
      <button class="toast-close" type="button" aria-label="إغلاق">${icon('close', 13)}</button>`;
    const remove = () => {
      if (!element.isConnected) return;
      element.classList.add('is-leaving');
      window.setTimeout(() => element.remove(), 200);
    };
    element.querySelector('.toast-close').addEventListener('click', remove);
    els.toastRoot.appendChild(element);
    window.setTimeout(remove, 4800);
  }

  function showModal(config) {
    if (activeModalClose) {
      try {
        activeModalClose();
      } catch (error) {
        /* ignore */
      }
      activeModalClose = null;
    }

    const serial = ++modalSerial;
    const titleId = `modal-title-${serial}`;
    const size = config.size || 'md';
    const footer = config.footer
      ? `<div class="modal-footer">${config.footer}</div>`
      : '';

    els.modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop>
        <div class="modal modal-${size}" role="dialog" aria-modal="true" aria-labelledby="${titleId}">
          <div class="modal-head">
            <div>
              ${config.eyebrow ? `<div class="modal-eyebrow">${escapeHTML(config.eyebrow)}</div>` : ''}
              <h2 class="modal-title" id="${titleId}">${escapeHTML(config.title || '')}</h2>
              ${config.sub ? `<p class="modal-sub">${escapeHTML(config.sub)}</p>` : ''}
            </div>
            <button class="modal-close" type="button" data-modal-close aria-label="إغلاق النافذة">
              ${icon('close', 17)}
            </button>
          </div>
          <div class="modal-body">${config.body || ''}</div>
          ${footer}
        </div>
      </div>`;

    const backdrop = $('[data-modal-backdrop]', els.modalRoot);
    const modal = $('.modal', backdrop);
    let closed = false;

    const close = () => {
      if (closed) return;
      closed = true;
      if (activeModalClose === close) activeModalClose = null;
      els.modalRoot.innerHTML = '';
      document.body.classList.remove('modal-open');
      if (typeof config.onClose === 'function') config.onClose();
    };

    activeModalClose = close;
    document.body.classList.add('modal-open');

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) close();
    });
    modal.querySelectorAll('[data-modal-close]').forEach((button) => {
      button.addEventListener('click', close);
    });
    const firstFocusable = modal.querySelector(
      'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'
    );
    window.setTimeout(() => {
      if (firstFocusable && firstFocusable.isConnected) {
        try {
          firstFocusable.focus({ preventScroll: true });
        } catch (error) {
          /* ignore */
        }
      }
    }, 80);
    window.requestAnimationFrame(() => backdrop.classList.add('is-open'));

    if (typeof config.onMount === 'function') {
      config.onMount({ modal, close, backdrop });
    }

    return { modal, close };
  }

  function confirmAction(options) {
    return new Promise((resolve) => {
      let confirmed = false;
      const danger = !!options.danger;
      showModal({
        eyebrow: options.eyebrow || 'تأكيد الإجراء',
        title: options.title || 'هل أنت متأكد؟',
        size: 'sm',
        body: `
          <div class="confirm-body">
            <div class="confirm-icon ${danger ? 'is-danger' : ''}">${icon(
          danger ? 'alertTriangle' : 'info',
          24
        )}</div>
            <p>${escapeHTML(options.message || '').replace(/\n/g, '<br>')}</p>
          </div>`,
        footer: `
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="button" id="confirm-yes">${escapeHTML(
          options.confirmText || 'تأكيد'
        )}</button>
          <button class="btn btn-secondary" type="button" data-modal-close>${escapeHTML(
            options.cancelText || 'إلغاء'
          )}</button>`,
        onMount({ modal, close }) {
          const yes = $('#confirm-yes', modal);
          yes.addEventListener('click', () => {
            confirmed = true;
            close();
          });
        },
        onClose() {
          resolve(confirmed);
        }
      });
    });
  }

  function showFormError(form, message) {
    const box = form.querySelector('.form-error');
    if (!box) {
      toast(message, 'error');
      return;
    }
    box.textContent = message;
    box.classList.add('is-visible');
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearFormError(form) {
    const box = form.querySelector('.form-error');
    if (box) {
      box.textContent = '';
      box.classList.remove('is-visible');
    }
  }

  /* ========================================================================
     10) ملف الأصل
     ===================================================================== */
  function openAssetDetail(assetId) {
    const asset = getAsset(assetId);
    if (!asset) {
      toast('لم يعد هذا الأصل موجودًا.', 'error');
      return;
    }
    const status = ASSET_STATUS[asset.status] || ASSET_STATUS.operational;
    const pm = getPMInfo(asset);
    const floorContext = getFloor(asset.floorId);
    const history = (asset.history || [])
      .slice()
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const body = `
      <div class="wo-detail-status">
        ${assetStatusPill(asset.status)}
        <span class="days-chip">${escapeHTML(asset.code)}</span>
        <span class="days-chip">${escapeHTML(asset.category || 'غير مصنف')}</span>
      </div>
      <h3 class="wo-detail-title">${escapeHTML(asset.name)}</h3>
      <div class="asset-location" style="margin-top:5px;font-size:10px">${icon(
        'mapPin',
        14
      )} ${escapeHTML(assetLocation(asset))}</div>

      <div class="wo-detail-grid">
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('calendar', 12)} آخر صيانة</div>
          <div class="detail-tile-value">${escapeHTML(formatDate(asset.lastServiceDate) || '—')}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('clock', 12)} الصيانة القادمة</div>
          <div class="detail-tile-value">${pm ? escapeHTML(formatDate(pm.date)) : 'غير محددة'}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('history', 12)} دورية الصيانة</div>
          <div class="detail-tile-value">${asset.pmIntervalDays ? `كل ${formatNumber(asset.pmIntervalDays)} يوم` : 'غير محددة'}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('wrench', 12)} الحالة التشغيلية</div>
          <div class="detail-tile-value">${escapeHTML(status.label)}</div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('layers', 15)} المواصفات الفنية</div>
        ${
          (asset.specs || []).length
            ? `<div class="spec-chips" style="margin-top:0">${asset.specs
                .map(
                  (spec) =>
                    `<span class="spec-chip"><span>${escapeHTML(spec.key)}:</span> ${escapeHTML(spec.value)}</span>`
                )
                .join('')}</div>`
            : `<div class="note-box">لم تُسجل مواصفات فنية لهذا الأصل بعد.</div>`
        }
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('map', 15)} موقعه على المخطط</div>
        <div id="asset-detail-map"></div>
        <div class="location-coords" style="margin-top:7px">
          <span>${escapeHTML(floorContext ? `${floorContext.building.name} · ${floorContext.floor.name}` : 'موقع غير محدد')}</span>
          <strong>X: ${formatNumber(Math.round(asset.x))}% · Y: ${formatNumber(Math.round(asset.y))}%</strong>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('history', 15)} سجل الصيانة (${formatNumber(history.length)})</div>
        ${
          history.length
            ? `<div class="mini-history">${history
                .map(
                  (entry) => `
                  <div class="mini-history-item">
                    <div class="mini-history-date">${escapeHTML(formatDate(entry.date))} · ${escapeHTML(
                    entry.workOrderId || ''
                  )} · ${escapeHTML(entry.technician || '')}</div>
                    <div class="mini-history-title">${escapeHTML(entry.title)}</div>
                    <div class="small muted" style="margin-top:2px">${escapeHTML(entry.notes || '')}</div>
                    ${
                      number(entry.cost) > 0 || (entry.parts || []).length
                        ? `<div class="small" style="margin-top:3px;color:#07865c">${formatCurrency(
                            entry.cost
                          )}${(entry.parts || []).length ? ` · ${escapeHTML(entry.parts.map((p) => `${p.name} ×${p.qty}`).join('، '))}` : ''}</div>`
                        : ''
                    }
                  </div>`
                )
                .join('')}</div>`
            : `<div class="note-box">لا يوجد سجل صيانة مسجل لهذا الأصل بعد.</div>`
        }
      </div>`;

    showModal({
      eyebrow: 'ملف الأصل',
      title: asset.name,
      sub: `${asset.code} · ${assetLocation(asset)}`,
      size: 'lg',
      body,
      footer: `
        <button class="btn btn-primary" type="button" id="asset-detail-wo">${icon('plus', 15)} إنشاء أمر شغل</button>
        <button class="btn btn-secondary" type="button" id="asset-detail-edit">${icon('edit', 15)} تعديل الأصل</button>
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إغلاق</button>`,
      onMount({ modal, close }) {
        const mapContainer = $('#asset-detail-map', modal);
        if (mapContainer && floorContext) {
          window.FloorPlan.renderStatic(mapContainer, floorContext.floor.plan, asset);
        }
        $('#asset-detail-edit', modal).addEventListener('click', () => {
          close();
          openAssetModal(asset.id);
        });
        $('#asset-detail-wo', modal).addEventListener('click', () => {
          close();
          openWorkOrderModal({ assetId: asset.id });
        });
      }
    });
  }

  /* ========================================================================
     11) النماذج المساعدة
     ===================================================================== */
  const WO_TYPE_LABELS = {
    corrective: 'إصلاحي',
    preventive: 'صيانة وقائية',
    inspection: 'فحص دوري'
  };

  const CATEGORY_SUGGESTIONS = [
    'تكييف وتبريد',
    'كهرباء',
    'سباكة ومياه',
    'مكافحة الحريق',
    'مصاعد',
    'أمن وسلامة',
    'مبانٍ وأعمال مدنية',
    'نظافة'
  ];

  function getOrder(id) {
    return state.db.workOrders.find((order) => order.id === id) || null;
  }

  function roundQty(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }

  function inputValue(form, name) {
    const field = form.querySelector(`[name="${name}"]`);
    return field ? String(field.value || '') : '';
  }

  function floorOptionsHTML(buildingId, selectedId) {
    const building = getBuilding(buildingId);
    if (!building || !building.floors.length) return '';
    return building.floors
      .map(
        (floor) =>
          `<option value="${escapeHTML(floor.id)}" ${floor.id === selectedId ? 'selected' : ''}>${escapeHTML(
            floor.name
          )}</option>`
      )
      .join('');
  }

  function buildingOptionsHTML(selectedId) {
    return state.db.buildings
      .map(
        (building) =>
          `<option value="${escapeHTML(building.id)}" ${
            building.id === selectedId ? 'selected' : ''
          }>${escapeHTML(building.name)}</option>`
      )
      .join('');
  }

  function assetOptionsHTML(selectedId) {
    return state.db.assets
      .map(
        (asset) =>
          `<option value="${escapeHTML(asset.id)}" ${asset.id === selectedId ? 'selected' : ''}>${escapeHTML(
            `${asset.code} — ${asset.name}`
          )}</option>`
      )
      .join('');
  }

  function technicianOptionsHTML(selectedId, includeEmpty) {
    const empty = includeEmpty
      ? `<option value="" ${!selectedId ? 'selected' : ''}>بدون إسناد</option>`
      : '';
    return (
      empty +
      state.db.technicians
        .map(
          (tech) =>
            `<option value="${escapeHTML(tech.id)}" ${
              tech.id === selectedId ? 'selected' : ''
            }>${escapeHTML(tech.name)} — ${escapeHTML(tech.specialty || '')}</option>`
        )
        .join('')
    );
  }

  function assetStatusOptionsHTML(selected) {
    return Object.entries(ASSET_STATUS)
      .map(
        ([key, meta]) =>
          `<option value="${key}" ${key === selected ? 'selected' : ''}>${escapeHTML(meta.label)}</option>`
      )
      .join('');
  }

  function priorityOptionsHTML(selected) {
    return Object.entries(PRIORITY)
      .map(
        ([key, meta]) =>
          `<option value="${key}" ${key === selected ? 'selected' : ''}>${escapeHTML(meta.label)}</option>`
      )
      .join('');
  }

  function woTypeOptionsHTML(selected) {
    return Object.entries(WO_TYPE_LABELS)
      .map(
        ([key, label]) =>
          `<option value="${key}" ${key === selected ? 'selected' : ''}>${escapeHTML(label)}</option>`
      )
      .join('');
  }

  function categorySuggestionsHTML() {
    const unique = Array.from(new Set([...getCategories(), ...CATEGORY_SUGGESTIONS]));
    return `<datalist id="asset-category-options">${unique
      .map((category) => `<option value="${escapeHTML(category)}"></option>`)
      .join('')}</datalist>`;
  }

  function specRowHTML(spec) {
    const item = spec || {};
    return `
      <div class="spec-row">
        <input type="text" data-spec-key value="${escapeHTML(item.key || '')}" placeholder="الخاصية مثل: القدرة" aria-label="اسم المواصفة" />
        <input type="text" data-spec-value value="${escapeHTML(item.value || '')}" placeholder="القيمة مثل: 3 طن" aria-label="قيمة المواصفة" />
        <button class="spec-remove" type="button" data-spec-remove aria-label="حذف المواصفة">${icon('close', 13)}</button>
      </div>`;
  }

  function readSpecs(form) {
    return $$('.spec-row', form)
      .map((row) => {
        const key = row.querySelector('[data-spec-key]').value.trim();
        const value = row.querySelector('[data-spec-value]').value.trim();
        return key && value ? { key, value } : null;
      })
      .filter(Boolean);
  }

  function partEditorRowHTML(item) {
    const source = item || {};
    const selectedId = source.partId || '';
    const qty = source.qty == null ? '' : source.qty;
    const options = state.db.parts
      .map((part) => {
        const out = number(part.stock) <= 0;
        return `<option value="${escapeHTML(part.id)}" ${
          part.id === selectedId ? 'selected' : ''
        }>${escapeHTML(part.name)} — ${escapeHTML(part.code)}${out ? ' (نفد)' : ` (${formatNumber(part.stock)})`}</option>`;
      })
      .join('');
    return `
      <div class="part-editor-row">
        <select data-part-select aria-label="قطعة الغيار">
          <option value="" ${!selectedId ? 'selected' : ''}>— اختر قطعة غيار —</option>
          ${options}
        </select>
        <input type="number" data-part-qty min="0" step="any" value="${escapeHTML(qty)}" placeholder="الكمية" aria-label="الكمية المستخدمة" />
        <button class="spec-remove" type="button" data-part-remove aria-label="حذف القطعة">${icon('close', 13)}</button>
      </div>`;
  }

  function collectPartRows(form) {
    const totals = new Map();
    $$('.part-editor-row', form).forEach((row) => {
      const select = row.querySelector('[data-part-select]');
      const qtyInput = row.querySelector('[data-part-qty]');
      const partId = select.value;
      const rawQty = qtyInput.value;
      if (!partId && !rawQty) return;
      if (!partId) throw new Error('اختر قطعة الغيار لكل سطر، أو احذف السطور الفارغة.');
      const qty = Number(rawQty);
      if (!Number.isFinite(qty) || qty <= 0) {
        throw new Error('أدخل كمية صحيحة أكبر من صفر لكل قطعة غيار.');
      }
      totals.set(partId, roundQty((totals.get(partId) || 0) + qty));
    });

    return Array.from(totals.entries()).map(([partId, qty]) => {
      const part = getPart(partId);
      if (!part) throw new Error('إحدى قطع الغيار المحددة لم تعد موجودة في المخزون.');
      return { partId, qty, part };
    });
  }

  /* ========================================================================
     12) نموذج الأصل
     ===================================================================== */
  function openAssetModal(assetId, options) {
    const opts = options || {};
    const asset = assetId ? getAsset(assetId) : null;
    if (assetId && !asset) {
      toast('لم يعد هذا الأصل موجودًا.', 'error');
      return;
    }
    if (!state.db.buildings.length) {
      toast('لا توجد مبانٍ مسجلة. أضف مبنى إلى بيانات النظام أولًا.', 'error');
      return;
    }

    ensureFloorSelection();
    const preferredFloorId = asset ? asset.floorId : opts.floorId || state.floorplan.floorId;
    const preferredContext = getFloor(preferredFloorId);
    const defaultBuildingId = preferredContext
      ? preferredContext.building.id
      : state.db.buildings[0].id;
    const defaultBuilding = getBuilding(defaultBuildingId) || state.db.buildings[0];
    const defaultFloorId =
      preferredContext && preferredContext.building.id === defaultBuilding.id
        ? preferredContext.floor.id
        : defaultBuilding.floors[0]?.id || '';

    const coords = {
      x: asset ? number(asset.x) || 50 : 50,
      y: asset ? number(asset.y) || 50 : 50
    };

    const body = `
      <form class="form-grid" id="asset-form" novalidate>
        <div class="form-error" role="alert"></div>

        <div class="field">
          <label for="asset-name">اسم الأصل <span class="req">*</span></label>
          <input id="asset-name" name="name" type="text" required maxlength="120"
            value="${escapeHTML(asset ? asset.name : '')}" placeholder="مثال: وحدة مناولة الهواء AHU-03" />
        </div>
        <div class="field">
          <label for="asset-code">الرمز التعريفي <span class="req">*</span></label>
          <input id="asset-code" name="code" type="text" required maxlength="40"
            value="${escapeHTML(asset ? asset.code : '')}" placeholder="مثال: HVAC-003" dir="ltr" />
        </div>

        <div class="field">
          <label for="asset-category">الفئة</label>
          <input id="asset-category" name="category" type="text" list="asset-category-options" maxlength="60"
            value="${escapeHTML(asset ? asset.category || '' : '')}" placeholder="تكييف وتبريد" />
          ${categorySuggestionsHTML()}
        </div>
        <div class="field">
          <label for="asset-status">الحالة التشغيلية</label>
          <select id="asset-status" name="status">${assetStatusOptionsHTML(
            asset ? asset.status : 'operational'
          )}</select>
        </div>

        <div class="field">
          <label for="asset-building">المبنى</label>
          <select id="asset-building" name="buildingId">${buildingOptionsHTML(defaultBuilding.id)}</select>
        </div>
        <div class="field">
          <label for="asset-floor">الطابق</label>
          <select id="asset-floor" name="floorId">${floorOptionsHTML(
            defaultBuilding.id,
            defaultFloorId
          )}</select>
        </div>

        <div class="field">
          <label for="asset-room">الغرفة / الموقع الفرعي</label>
          <input id="asset-room" name="room" type="text" maxlength="80"
            value="${escapeHTML(asset ? asset.room || '' : '')}" placeholder="مثال: غرفة الخوادم" />
        </div>
        <div class="field">
          <label for="asset-last-service">آخر صيانة</label>
          <input id="asset-last-service" name="lastServiceDate" type="date"
            value="${escapeHTML(asset ? asset.lastServiceDate || '' : '')}" />
        </div>

        <div class="field">
          <label for="asset-pm">دورية الصيانة الوقائية (بالأيام)</label>
          <input id="asset-pm" name="pmIntervalDays" type="number" min="0" step="1"
            value="${escapeHTML(asset ? asset.pmIntervalDays || '' : '')}" placeholder="30" />
          <span class="help-text">اتركه فارغًا أو صفرًا إذا لم تكن هناك صيانة دورية.</span>
        </div>
        <div class="field">
          <label>الموقع الجغرافي</label>
          <div class="location-coords" id="asset-map-coords">
            <span>اختر الطابق ثم انقر على المخطط</span>
            <strong>X: ${formatNumber(Math.round(coords.x))}% · Y: ${formatNumber(
      Math.round(coords.y)
    )}%</strong>
          </div>
          <span class="help-text">يمكنك أيضًا استخدام الأسهم بعد التركيز على المخطط لتحديد الموقع بدقة.</span>
        </div>

        <div class="form-section-head">
          <span class="form-section-title">${icon('layers', 15)} المواصفات الفنية</span>
          <button class="btn btn-soft btn-sm" type="button" data-spec-add>${icon('plus', 13)} إضافة مواصفة</button>
        </div>
        <div class="field full">
          <div class="specs-editor" id="asset-specs">
            ${
              (asset && asset.specs && asset.specs.length
                ? asset.specs
                : [{ key: '', value: '' }]
              )
                .map(specRowHTML)
                .join('')
            }
          </div>
        </div>

        <div class="field full">
          <label>موقع الأصل على مخطط الطابق</label>
          <div id="asset-map-picker"></div>
        </div>
      </form>`;

    showModal({
      eyebrow: asset ? 'تعديل أصل' : 'أصل جديد',
      title: asset ? asset.name : 'إضافة أصل إلى السجل',
      sub: asset ? `${asset.code} · ${assetLocation(asset)}` : 'سجّل بيانات الأصل وحدد موقعه على المخطط.',
      size: 'lg',
      body,
      footer: `
        <button class="btn btn-primary" type="submit" form="asset-form">${icon(
          asset ? 'check' : 'plus',
          15
        )} ${asset ? 'حفظ التعديلات' : 'إضافة الأصل'}</button>
        ${asset ? `<button class="btn btn-danger" type="button" id="asset-delete">${icon('trash', 15)} حذف</button>` : ''}
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إلغاء</button>`,
      onMount({ modal, close }) {
        const form = $('#asset-form', modal);
        const pickerHost = $('#asset-map-picker', modal);
        const coordsBox = $('#asset-map-coords', modal);
        const specsHost = $('#asset-specs', modal);
        const buildingSelect = form.querySelector('[name="buildingId"]');
        const floorSelect = form.querySelector('[name="floorId"]');
        let picker = null;

        const currentContext = () => getFloor(floorSelect.value);

        const updateCoords = () => {
          const context = currentContext();
          const position = picker ? picker.getPosition() : coords;
          coords.x = position.x;
          coords.y = position.y;
          coordsBox.innerHTML = `
            <span>${escapeHTML(
              context ? `${context.building.name} · ${context.floor.name}` : 'لم يتم تحديد طابق'
            )}</span>
            <strong>X: ${formatNumber(Math.round(coords.x))}% · Y: ${formatNumber(
            Math.round(coords.y)
          )}%</strong>`;
        };

        const rebuildPicker = () => {
          if (picker) {
            picker.destroy();
            picker = null;
          }
          const context = currentContext();
          if (!context) {
            pickerHost.innerHTML = `<div class="note-box">لا توجد طوابق متاحة لهذا المبنى.</div>`;
            updateCoords();
            return;
          }
          picker = window.FloorPlan.mountPicker(pickerHost, context.floor.plan, {
            x: coords.x,
            y: coords.y,
            onChange(position) {
              coords.x = position.x;
              coords.y = position.y;
              updateCoords();
            }
          });
          updateCoords();
        };

        buildingSelect.addEventListener('change', () => {
          const building = getBuilding(buildingSelect.value);
          const firstFloorId = building && building.floors[0] ? building.floors[0].id : '';
          floorSelect.innerHTML = floorOptionsHTML(buildingSelect.value, firstFloorId);
          rebuildPicker();
        });
        floorSelect.addEventListener('change', rebuildPicker);

        specsHost.addEventListener('click', (event) => {
          const remove = event.target.closest('[data-spec-remove]');
          if (!remove) return;
          const row = remove.closest('.spec-row');
          if (row) row.remove();
        });
        $('[data-spec-add]', modal).addEventListener('click', () => {
          specsHost.insertAdjacentHTML('beforeend', specRowHTML({}));
          const inputs = specsHost.querySelectorAll('.spec-row:last-child input');
          if (inputs[0]) inputs[0].focus();
        });

        form.addEventListener('submit', (event) => {
          event.preventDefault();
          clearFormError(form);

          const name = inputValue(form, 'name').trim();
          const code = inputValue(form, 'code').trim();
          const category = inputValue(form, 'category').trim();
          const status = inputValue(form, 'status');
          const buildingId = inputValue(form, 'buildingId');
          const floorId = inputValue(form, 'floorId');
          const room = inputValue(form, 'room').trim();
          const lastServiceDate = inputValue(form, 'lastServiceDate');
          const pmRaw = inputValue(form, 'pmIntervalDays');
          const pmIntervalDays = pmRaw === '' ? 0 : Number(pmRaw);
          const floorContext = getFloor(floorId);

          if (!name) {
            showFormError(form, 'يرجى إدخال اسم الأصل.');
            return;
          }
          if (!code) {
            showFormError(form, 'يرجى إدخال الرمز التعريفي للأصل.');
            return;
          }
          const duplicate = state.db.assets.find(
            (item) =>
              item.code.trim().toLocaleLowerCase('en') === code.toLocaleLowerCase('en') &&
              (!asset || item.id !== asset.id)
          );
          if (duplicate) {
            showFormError(form, `الرمز "${code}" مستخدم بالفعل من قبل "${duplicate.name}".`);
            return;
          }
          if (!floorContext) {
            showFormError(form, 'يرجى اختيار مبنى وطابق صالحين.');
            return;
          }
          if (!Number.isFinite(pmIntervalDays) || pmIntervalDays < 0) {
            showFormError(form, 'دورية الصيانة يجب أن تكون رقمًا غير سالب.');
            return;
          }

          const payload = {
            name,
            code,
            category,
            status: ASSET_STATUS[status] ? status : 'operational',
            buildingId: floorContext.building.id,
            floorId: floorContext.floor.id,
            room,
            lastServiceDate,
            pmIntervalDays: Math.round(pmIntervalDays),
            specs: readSpecs(form),
            x: coords.x,
            y: coords.y
          };

          if (asset) {
            Object.assign(asset, payload);
            pushActivity('asset', `تم تحديث بيانات الأصل ${asset.code} — ${asset.name}`);
          } else {
            const created = {
              id: uid('ast'),
              ...payload,
              createdAt: new Date().toISOString(),
              history: []
            };
            state.db.assets.push(created);
            state.floorplan.selectedAssetId = created.id;
            pushActivity('asset', `تمت إضافة الأصل ${created.code} — ${created.name}`);
          }

          if (persist({ message: asset ? 'تم حفظ تعديلات الأصل.' : 'تمت إضافة الأصل بنجاح.' })) {
            close();
          }
        });

        const deleteButton = $('#asset-delete', modal);
        if (deleteButton && asset) {
          deleteButton.addEventListener('click', () => {
            void deleteAsset(asset.id);
          });
        }

        rebuildPicker();
      }
    });
  }

  async function deleteAsset(assetId) {
    const asset = getAsset(assetId);
    if (!asset) return;
    const linked = state.db.workOrders.filter(
      (order) => order.assetId === asset.id && isOpenOrder(order)
    );
    const ok = await confirmAction({
      eyebrow: 'حذف أصل',
      title: 'حذف الأصل نهائيًا؟',
      message:
        `سيتم حذف "${asset.name}" من سجل الأصول.` +
        (linked.length
          ? `\nيوجد ${linked.length} أمر شغل نشط مرتبط بهذا الأصل وسيظهر على أنه "أصل محذوف".`
          : '') +
        '\nلا يمكن التراجع عن هذا الإجراء.',
      confirmText: 'حذف الأصل',
      danger: true
    });
    if (!ok) return;
    state.db.assets = state.db.assets.filter((item) => item.id !== asset.id);
    if (state.floorplan.selectedAssetId === asset.id) state.floorplan.selectedAssetId = null;
    pushActivity('asset', `تم حذف الأصل ${asset.code} — ${asset.name}`);
    persist({ message: 'تم حذف الأصل.' });
  }

  /* ========================================================================
     13) أوامر الشغل
     ===================================================================== */
  function openWorkOrderModal(options) {
    const opts = options || {};
    const order = opts.orderId ? getOrder(opts.orderId) : null;
    if (opts.orderId && !order) {
      toast('لم يعد أمر الشغل موجودًا.', 'error');
      return;
    }
    if (!state.db.assets.length) {
      toast('أضف أصلًا واحدًا على الأقل قبل إنشاء أمر شغل.', 'warning');
      openAssetModal();
      return;
    }

    const type = order ? order.type : opts.type || 'corrective';
    const presetAssetId = order ? order.assetId : opts.assetId || '';
    const presetAsset = getAsset(presetAssetId);
    const techId = order ? order.assignedTo : state.activeTechId || state.db.technicians[0]?.id || '';
    const dueDate = order ? order.dueDate || '' : addDaysISO(todayISO(), state.db.settings.defaultDueDays || 3);
    const defaultTitle =
      order?.title ||
      (type === 'preventive' && presetAsset ? `صيانة وقائية — ${presetAsset.name}` : '');

    const body = `
      <form class="form-grid" id="wo-form" novalidate>
        <div class="form-error" role="alert"></div>

        <div class="field full">
          <label for="wo-title">عنوان أمر الشغل <span class="req">*</span></label>
          <input id="wo-title" name="title" type="text" required maxlength="150"
            value="${escapeHTML(defaultTitle)}" placeholder="مثال: فحص انخفاض ضغط مضخة الحريق" />
        </div>

        <div class="field">
          <label for="wo-asset">الأصل <span class="req">*</span></label>
          <select id="wo-asset" name="assetId" required>${assetOptionsHTML(presetAssetId)}</select>
        </div>
        <div class="field">
          <label for="wo-type">نوع العمل</label>
          <select id="wo-type" name="type">${woTypeOptionsHTML(type)}</select>
        </div>

        <div class="field">
          <label for="wo-priority">الأولوية</label>
          <select id="wo-priority" name="priority">${priorityOptionsHTML(
            order ? order.priority : 'normal'
          )}</select>
        </div>
        <div class="field">
          <label for="wo-tech">الفني المسؤول</label>
          <select id="wo-tech" name="assignedTo">${technicianOptionsHTML(techId, true)}</select>
        </div>

        <div class="field">
          <label for="wo-due">تاريخ الاستحقاق</label>
          <input id="wo-due" name="dueDate" type="date" value="${escapeHTML(dueDate)}" />
        </div>
        <div class="field">
          <label>رقم أمر الشغل</label>
          <input type="text" value="${escapeHTML(order ? order.number : nextWONumber())}" disabled dir="ltr" />
          <span class="help-text">${order ? 'رقم ثابت لا يمكن تعديله.' : 'سيتم توليده تلقائيًا عند الحفظ.'}</span>
        </div>

        <div class="field full">
          <label for="wo-notes">الوصف والملاحظات</label>
          <textarea id="wo-notes" name="notes" maxlength="2000" placeholder="صف المشكلة، الموقع، والخطوات المطلوبة…">${escapeHTML(
            order ? order.notes || '' : ''
          )}</textarea>
        </div>
      </form>`;

    showModal({
      eyebrow: order ? 'تعديل أمر شغل' : 'أمر شغل جديد',
      title: order ? order.number : 'إنشاء أمر شغل',
      sub: order
        ? `${order.title} · ${assetLocation(getAsset(order.assetId))}`
        : 'حدد الأصل والفني والأولوية، ثم ابدأ المتابعة من لوحة أوامر الشغل.',
      size: 'lg',
      body,
      footer: `
        <button class="btn btn-primary" type="submit" form="wo-form">${icon(
          order ? 'check' : 'plus',
          15
        )} ${order ? 'حفظ التعديلات' : 'إنشاء أمر الشغل'}</button>
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إلغاء</button>`,
      onMount({ modal, close }) {
        const form = $('#wo-form', modal);
        const assetSelect = form.querySelector('[name="assetId"]');
        const titleInput = form.querySelector('[name="title"]');
        const typeSelect = form.querySelector('[name="type"]');

        assetSelect.addEventListener('change', () => {
          if (!order && !titleInput.value.trim()) {
            const selected = getAsset(assetSelect.value);
            if (selected && typeSelect.value === 'preventive') {
              titleInput.value = `صيانة وقائية — ${selected.name}`;
            }
          }
        });

        form.addEventListener('submit', (event) => {
          event.preventDefault();
          clearFormError(form);

          const title = inputValue(form, 'title').trim();
          const assetId = inputValue(form, 'assetId');
          const asset = getAsset(assetId);
          const selectedType = inputValue(form, 'type');
          const priority = inputValue(form, 'priority');
          const assignedTo = inputValue(form, 'assignedTo');
          const due = inputValue(form, 'dueDate');
          const notes = inputValue(form, 'notes').trim();

          if (!title) {
            showFormError(form, 'يرجى إدخال عنوان واضح لأمر الشغل.');
            return;
          }
          if (!asset) {
            showFormError(form, 'يرجى اختيار أصل صالح من القائمة.');
            return;
          }
          if (assignedTo && !getTech(assignedTo)) {
            showFormError(form, 'الفني المحدد لم يعد موجودًا. اختر فنيًا آخر.');
            return;
          }

          const payload = {
            title,
            assetId,
            type: WO_TYPE_LABELS[selectedType] ? selectedType : 'corrective',
            priority: PRIORITY[priority] ? priority : 'normal',
            assignedTo,
            dueDate: due,
            notes
          };

          if (order) {
            Object.assign(order, payload);
            pushActivity('workorder', `تم تحديث أمر الشغل ${order.number}`);
            if (persist({ message: 'تم حفظ تعديلات أمر الشغل.' })) close();
            return;
          }

          const number = nextWONumber();
          const created = {
            id: number,
            number,
            ...payload,
            status: 'open',
            createdAt: new Date().toISOString(),
            parts: [],
            cost: 0,
            completedAt: null,
            resolution: '',
            notesLog: []
          };
          state.db.workOrders.push(created);
          pushActivity(
            'workorder',
            `تم إنشاء أمر الشغل ${created.number} وإسناده إلى ${
              getTech(created.assignedTo)?.name || 'بدون إسناد'
            }`
          );
          if (persist({ message: `تم إنشاء أمر الشغل ${created.number}.` })) close();
        });
      }
    });
  }

  function openWorkOrderDetail(orderId) {
    const order = getOrder(orderId);
    if (!order) {
      toast('لم يعد أمر الشغل موجودًا.', 'error');
      return;
    }

    const asset = getAsset(order.assetId);
    const tech = getTech(order.assignedTo);
    const priority = PRIORITY[order.priority] || PRIORITY.normal;
    const parts = order.parts || [];
    const notesLog = (order.notesLog || [])
      .slice()
      .sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));

    const partsHTML = parts.length
      ? `<div class="info-list">${parts
          .map((entry) => {
            const part = getPart(entry.partId);
            const name = part ? part.name : entry.name || 'قطعة غيار';
            const unit = part ? part.unit : entry.unit || '';
            return `<div class="info-row"><span>${escapeHTML(name)}${
              part ? ` <small class="muted">${escapeHTML(part.code)}</small>` : ''
            }</span><strong>${formatNumber(entry.qty)} ${escapeHTML(unit)}</strong></div>`;
          })
          .join('')}</div>`
      : `<div class="note-box">لم تُسجل قطع غيار على هذا الأمر.</div>`;

    const notesHTML = notesLog.length
      ? `<div class="mini-history">${notesLog
          .map(
            (note) => `
            <div class="mini-history-item">
              <div class="mini-history-date">${escapeHTML(formatDateTime(note.at))} · ${escapeHTML(
              note.by || ''
            )}</div>
              <div class="mini-history-title">${escapeHTML(note.text || '')}</div>
            </div>`
          )
          .join('')}</div>`
      : `<div class="note-box">لا توجد ملاحظات إضافية على هذا الأمر.</div>`;

    const body = `
      <div class="wo-detail-status">
        ${woStatusPill(order.status)}
        ${priorityPill(order.priority)}
        <span class="days-chip">${escapeHTML(order.number)}</span>
        <span class="days-chip">${escapeHTML(WO_TYPE_LABELS[order.type] || 'إصلاحي')}</span>
      </div>
      <h3 class="wo-detail-title">${escapeHTML(order.title)}</h3>
      <div class="asset-location" style="margin-top:5px;font-size:10px">${icon('mapPin', 14)} ${escapeHTML(
      asset ? assetLocation(asset) : 'أصل محذوف من السجل'
    )}</div>

      <div class="wo-detail-grid">
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('assets', 12)} الأصل</div>
          <div class="detail-tile-value">${escapeHTML(asset ? asset.name : 'أصل محذوف')}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('user', 12)} الفني المسؤول</div>
          <div class="detail-tile-value">${escapeHTML(tech ? tech.name : 'بدون إسناد')}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('calendar', 12)} الاستحقاق</div>
          <div class="detail-tile-value">${escapeHTML(formatDate(order.dueDate))} · ${escapeHTML(
      order.status === 'completed' ? 'مكتمل' : dueLabel(order.dueDate)
    )}</div>
        </div>
        <div class="detail-tile">
          <div class="detail-tile-label">${icon('wallet', 12)} التكلفة المسجلة</div>
          <div class="detail-tile-value">${escapeHTML(formatCurrency(order.cost))}</div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('file', 15)} الوصف والملاحظات</div>
        <div class="note-box">${escapeHTML(order.notes || 'لا يوجد وصف مسجل لهذا الأمر.')}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('package', 15)} قطع الغيار المستخدمة</div>
        ${partsHTML}
      </div>

      ${
        order.status === 'completed'
          ? `<div class="detail-section">
              <div class="detail-section-title">${icon('checkCircle', 15)} نتيجة الإصلاح</div>
              <div class="note-box" style="border-color:#d5efe4;background:#f3fbf7">${escapeHTML(
                order.resolution || 'لم تُسجل نتيجة الإصلاح.'
              )}</div>
              <div class="location-coords" style="margin-top:8px">
                <span>تاريخ الإغلاق</span>
                <strong>${escapeHTML(formatDateTime(order.completedAt))}</strong>
              </div>
            </div>`
          : ''
      }

      <div class="detail-section">
        <div class="detail-section-title">${icon('history', 15)} سجل المتابعة (${formatNumber(
      notesLog.length
    )})</div>
        ${notesHTML}
      </div>

      <div class="detail-section">
        <div class="detail-section-title">${icon('clock', 15)} التواريخ</div>
        <div class="info-list">
          <div class="info-row"><span>تاريخ الإنشاء</span><strong>${escapeHTML(
            formatDateTime(order.createdAt)
          )}</strong></div>
          <div class="info-row"><span>آخر تحديث</span><strong>${escapeHTML(
            formatDateTime(order.updatedAt || order.completedAt || order.createdAt)
          )}</strong></div>
          ${
            order.completedAt
              ? `<div class="info-row"><span>تاريخ الإكمال</span><strong>${escapeHTML(
                  formatDateTime(order.completedAt)
                )}</strong></div>`
              : ''
          }
        </div>
      </div>`;

    const actionButtons = [];
    if (order.status === 'open') {
      actionButtons.push(
        `<button class="btn btn-primary" type="button" id="wo-detail-start">${icon(
          'play',
          15
        )} بدء العمل</button>`
      );
      actionButtons.push(
        `<button class="btn btn-secondary" type="button" id="wo-detail-waiting">${icon(
          'package',
          15
        )} بانتظار قطع</button>`
      );
    } else if (order.status === 'in_progress') {
      actionButtons.push(
        `<button class="btn btn-primary" type="button" id="wo-detail-complete">${icon(
          'check',
          15
        )} تم الإصلاح</button>`
      );
      actionButtons.push(
        `<button class="btn btn-secondary" type="button" id="wo-detail-waiting">${icon(
          'package',
          15
        )} بانتظار قطع</button>`
      );
    } else if (order.status === 'waiting_parts') {
      actionButtons.push(
        `<button class="btn btn-amber" type="button" id="wo-detail-resume">${icon(
          'play',
          15
        )} استئناف العمل</button>`
      );
    }
    if (order.status !== 'completed') {
      actionButtons.push(
        `<button class="btn btn-secondary" type="button" id="wo-detail-note">${icon(
          'edit',
          15
        )} إضافة ملاحظة</button>`
      );
    }
    if (!isTechnician() && order.status !== 'completed') {
      actionButtons.push(
        `<button class="btn btn-ghost" type="button" id="wo-detail-edit">${icon(
          'edit',
          15
        )} تعديل</button>`
      );
      actionButtons.push(
        `<button class="btn btn-ghost" type="button" id="wo-detail-delete">${icon(
          'trash',
          15
        )} حذف</button>`
      );
    }
    if (asset) {
      actionButtons.push(
        `<button class="btn btn-ghost" type="button" id="wo-detail-asset">${icon(
          'assets',
          15
        )} ملف الأصل</button>`
      );
    }

    showModal({
      eyebrow: 'تفاصيل أمر الشغل',
      title: order.number,
      sub: `${order.title} · ${asset ? assetLocation(asset) : 'أصل محذوف'}`,
      size: 'lg',
      body,
      footer: `
        ${actionButtons.join('')}
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إغلاق</button>`,
      onMount({ modal, close }) {
        const reopen = () => {
          close();
          openWorkOrderDetail(order.id);
        };

        $('#wo-detail-start', modal)?.addEventListener('click', () => {
          if (startWorkOrder(order.id)) reopen();
        });
        $('#wo-detail-waiting', modal)?.addEventListener('click', () => {
          if (markWorkOrderWaiting(order.id)) reopen();
        });
        $('#wo-detail-resume', modal)?.addEventListener('click', () => {
          if (resumeWorkOrder(order.id)) reopen();
        });
        $('#wo-detail-complete', modal)?.addEventListener('click', () => {
          openCompletionModal(order.id);
        });
        $('#wo-detail-note', modal)?.addEventListener('click', () => {
          openNoteModal(order.id);
        });
        $('#wo-detail-edit', modal)?.addEventListener('click', () => {
          openWorkOrderModal({ orderId: order.id });
        });
        $('#wo-detail-delete', modal)?.addEventListener('click', () => {
          void deleteWorkOrder(order.id);
        });
        $('#wo-detail-asset', modal)?.addEventListener('click', () => {
          openAssetDetail(order.assetId);
        });
      }
    });
  }

  function startWorkOrder(orderId) {
    const order = getOrder(orderId);
    if (!order) return false;
    if (order.status !== 'open') {
      toast('لا يمكن بدء هذا الأمر من حالته الحالية.', 'warning');
      return false;
    }
    order.status = 'in_progress';
    order.startedAt = new Date().toISOString();
    order.updatedAt = order.startedAt;
    pushActivity('workorder', `بدأ العمل على أمر الشغل ${order.number}`);
    return persist({ message: 'تم نقل أمر الشغل إلى قيد التنفيذ.' });
  }

  function markWorkOrderWaiting(orderId) {
    const order = getOrder(orderId);
    if (!order) return false;
    if (!['open', 'in_progress'].includes(order.status)) {
      toast('لا يمكن تحويل هذا الأمر إلى انتظار القطع.', 'warning');
      return false;
    }
    order.status = 'waiting_parts';
    order.updatedAt = new Date().toISOString();
    pushActivity('workorder', `أمر الشغل ${order.number} بانتظار قطع غيار`);
    return persist({ message: 'تم تحويل الأمر إلى بانتظار قطع الغيار.' });
  }

  function resumeWorkOrder(orderId) {
    const order = getOrder(orderId);
    if (!order) return false;
    if (order.status !== 'waiting_parts') {
      toast('هذا الأمر ليس بانتظار قطع غيار.', 'warning');
      return false;
    }
    order.status = 'in_progress';
    order.updatedAt = new Date().toISOString();
    pushActivity('workorder', `تم استئناف العمل على أمر الشغل ${order.number}`);
    return persist({ message: 'تم استئناف العمل على أمر الشغل.' });
  }

  async function deleteWorkOrder(orderId) {
    const order = getOrder(orderId);
    if (!order) return;
    const ok = await confirmAction({
      eyebrow: 'حذف أمر شغل',
      title: `حذف ${order.number}؟`,
      message:
        'سيتم حذف أمر الشغل من السجل. لن تتم استعادة قطع الغيار التي خُصمت عند الإكمال، ولن يُحذف سجل صيانة الأصل.' +
        '\nلا يمكن التراجع عن هذا الإجراء.',
      confirmText: 'حذف الأمر',
      danger: true
    });
    if (!ok) return;
    state.db.workOrders = state.db.workOrders.filter((item) => item.id !== order.id);
    pushActivity('workorder', `تم حذف أمر الشغل ${order.number}`);
    persist({ message: 'تم حذف أمر الشغل.' });
  }

  function openNoteModal(orderId) {
    const order = getOrder(orderId);
    if (!order) {
      toast('لم يعد أمر الشغل موجودًا.', 'error');
      return;
    }
    showModal({
      eyebrow: 'متابعة أمر شغل',
      title: `إضافة ملاحظة على ${order.number}`,
      sub: order.title,
      size: 'md',
      body: `
        <form class="form-grid" id="note-form" novalidate>
          <div class="form-error" role="alert"></div>
          <div class="field full">
            <label for="note-text">نص الملاحظة <span class="req">*</span></label>
            <textarea id="note-text" name="text" required maxlength="1500" placeholder="سجّل ما تم إنجازه، العوائق، أو القطع المطلوبة…"></textarea>
            <span class="help-text">تُحفظ الملاحظة باسم ${escapeHTML(
              currentUser().name
            )} مع التاريخ والوقت.</span>
          </div>
        </form>`,
      footer: `
        <button class="btn btn-primary" type="submit" form="note-form">${icon(
          'check',
          15
        )} حفظ الملاحظة</button>
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إلغاء</button>`,
      onMount({ modal }) {
        const form = $('#note-form', modal);
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          clearFormError(form);
          const text = inputValue(form, 'text').trim();
          if (text.length < 2) {
            showFormError(form, 'اكتب ملاحظة واضحة قبل الحفظ.');
            return;
          }
          if (!Array.isArray(order.notesLog)) order.notesLog = [];
          order.notesLog.unshift({
            at: new Date().toISOString(),
            by: currentUser().name,
            text
          });
          order.updatedAt = new Date().toISOString();
          pushActivity('workorder', `تمت إضافة ملاحظة على أمر الشغل ${order.number}`);
          persist({ message: 'تمت إضافة الملاحظة.' });
          openWorkOrderDetail(order.id);
        });
      }
    });
  }

  function openCompletionModal(orderId) {
    const order = getOrder(orderId);
    if (!order) {
      toast('لم يعد أمر الشغل موجودًا.', 'error');
      return;
    }
    if (order.status === 'completed') {
      toast('هذا الأمر مكتمل بالفعل.', 'warning');
      return;
    }

    const requestedParts = (order.parts || []).length ? order.parts : [{}];
    const body = `
      <form class="form-grid" id="complete-form" novalidate>
        <div class="form-error" role="alert"></div>

        <div class="field full">
          <label for="complete-resolution">نتيجة الإصلاح <span class="req">*</span></label>
          <textarea id="complete-resolution" name="resolution" required maxlength="2000"
            placeholder="ماذا تم إصلاحه؟ وما الاختبارات التي أجريتها للتأكد من عودة الأصل للعمل؟"></textarea>
        </div>

        <div class="field">
          <label for="complete-cost">تكلفة العمالة</label>
          <input id="complete-cost" name="cost" type="number" min="0" step="0.01"
            value="${escapeHTML(order.cost || '')}" placeholder="0" />
          <span class="help-text">لا تشمل قيمة قطع الغيار، فهي تُحسب من المخزون.</span>
        </div>
        <div class="field">
          <label>تاريخ الإكمال</label>
          <input type="text" value="${escapeHTML(formatDate(todayISO()))}" disabled />
          <span class="help-text">سيُسجل اليوم كآخر صيانة للأصل ويُحدّث موعد الصيانة القادمة.</span>
        </div>

        <div class="form-section-head">
          <span class="form-section-title">${icon('package', 15)} قطع الغيار المستخدمة</span>
          <button class="btn btn-soft btn-sm" type="button" data-part-add>${icon(
            'plus',
            13
          )} إضافة قطعة</button>
        </div>
        <div class="field full">
          <div class="parts-editor" id="complete-parts">
            ${requestedParts.map(partEditorRowHTML).join('')}
          </div>
          <div class="part-cost-note">${icon('info', 12)} تُخصم الكميات من المخزون تلقائيًا عند حفظ الإكمال.</div>
        </div>
      </form>`;

    showModal({
      eyebrow: 'إغلاق أمر شغل',
      title: `إكمال ${order.number}`,
      sub: order.title,
      size: 'lg',
      body,
      footer: `
        <button class="btn btn-primary" type="submit" form="complete-form">${icon(
          'checkCircle',
          15
        )} تأكيد الإكمال</button>
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إلغاء</button>`,
      onMount({ modal, close }) {
        const form = $('#complete-form', modal);
        const partsHost = $('#complete-parts', modal);

        $('[data-part-add]', modal).addEventListener('click', () => {
          partsHost.insertAdjacentHTML('beforeend', partEditorRowHTML({}));
          const selects = partsHost.querySelectorAll('.part-editor-row:last-child select');
          if (selects[0]) selects[0].focus();
        });

        partsHost.addEventListener('click', (event) => {
          const remove = event.target.closest('[data-part-remove]');
          if (!remove) return;
          const row = remove.closest('.part-editor-row');
          if (row) row.remove();
        });

        partsHost.addEventListener('change', (event) => {
          const select = event.target.closest('[data-part-select]');
          if (!select) return;
          const row = select.closest('.part-editor-row');
          const qtyInput = row.querySelector('[data-part-qty]');
          if (select.value && qtyInput && !qtyInput.value) qtyInput.value = '1';
        });

        form.addEventListener('submit', (event) => {
          event.preventDefault();
          clearFormError(form);

          const resolution = inputValue(form, 'resolution').trim();
          const costRaw = inputValue(form, 'cost');
          const cost = costRaw === '' ? 0 : Number(costRaw);

          if (resolution.length < 3) {
            showFormError(form, 'يرجى كتابة نتيجة الإصلاح قبل إغلاق الأمر.');
            return;
          }
          if (!Number.isFinite(cost) || cost < 0) {
            showFormError(form, 'تكلفة العمالة يجب أن تكون رقمًا غير سالب.');
            return;
          }

          let used;
          try {
            used = collectPartRows(form);
          } catch (error) {
            showFormError(form, error.message);
            return;
          }

          const shortage = used.find((item) => item.qty > number(item.part.stock));
          if (shortage) {
            showFormError(
              form,
              `الكمية المطلوبة من "${shortage.part.name}" أكبر من المتوفر (${formatNumber(
                shortage.part.stock
              )} ${shortage.part.unit || ''}).`
            );
            return;
          }

          used.forEach((item) => {
            item.part.stock = roundQty(Math.max(0, number(item.part.stock) - item.qty));
          });

          order.parts = used.map((item) => ({
            partId: item.partId,
            name: item.part.name,
            unit: item.part.unit || '',
            qty: item.qty
          }));
          order.cost = cost;
          order.status = 'completed';
          order.completedAt = new Date().toISOString();
          order.updatedAt = order.completedAt;
          order.resolution = resolution;

          const asset = getAsset(order.assetId);
          if (asset) {
            asset.status = 'operational';
            asset.lastServiceDate = todayISO();
            if (!Array.isArray(asset.history)) asset.history = [];
            asset.history.unshift({
              id: uid('hist'),
              date: asset.lastServiceDate,
              workOrderId: order.number,
              title: order.title,
              technician: getTech(order.assignedTo)?.name || currentUser().name,
              cost,
              notes: resolution,
              parts: used.map((item) => ({ name: item.part.name, qty: item.qty }))
            });
          }

          pushActivity(
            'workorder',
            `اكتمل أمر الشغل ${order.number}: ${order.title}`,
            currentUser().name
          );

          if (
            persist({
              message: used.length
                ? 'تم إكمال أمر الشغل وخصم قطع الغيار من المخزون.'
                : 'تم إكمال أمر الشغل وتحديث سجل الأصل.'
            })
          ) {
            close();
          }
        });
      }
    });
  }

  /* ========================================================================
     14) المخزون
     ===================================================================== */
  function openPartModal(partId) {
    const part = partId ? getPart(partId) : null;
    if (partId && !part) {
      toast('لم تعد قطعة الغيار موجودة.', 'error');
      return;
    }

    const body = `
      <form class="form-grid" id="part-form" novalidate>
        <div class="form-error" role="alert"></div>

        <div class="field">
          <label for="part-name">اسم قطعة الغيار <span class="req">*</span></label>
          <input id="part-name" name="name" type="text" required maxlength="120"
            value="${escapeHTML(part ? part.name : '')}" placeholder="مثال: فلتر هواء مكيف" />
        </div>
        <div class="field">
          <label for="part-code">الكود <span class="req">*</span></label>
          <input id="part-code" name="code" type="text" required maxlength="40"
            value="${escapeHTML(part ? part.code : '')}" placeholder="FLT-002" dir="ltr" />
        </div>

        <div class="field">
          <label for="part-unit">وحدة القياس</label>
          <input id="part-unit" name="unit" type="text" maxlength="24"
            value="${escapeHTML(part ? part.unit || '' : 'قطعة')}" placeholder="قطعة / كجم / متر" />
        </div>
        <div class="field">
          <label for="part-location">موقع التخزين</label>
          <input id="part-location" name="location" type="text" maxlength="80"
            value="${escapeHTML(part ? part.location || '' : '')}" placeholder="رف A-2" />
        </div>

        <div class="field">
          <label for="part-stock">الكمية المتاحة</label>
          <input id="part-stock" name="stock" type="number" min="0" step="any"
            value="${escapeHTML(part ? part.stock : 0)}" />
        </div>
        <div class="field">
          <label for="part-min">الحد الأدنى</label>
          <input id="part-min" name="minStock" type="number" min="0" step="any"
            value="${escapeHTML(part ? part.minStock : 0)}" />
        </div>

        <div class="field">
          <label for="part-cost">تكلفة الوحدة</label>
          <input id="part-cost" name="unitCost" type="number" min="0" step="0.01"
            value="${escapeHTML(part ? part.unitCost : 0)}" />
        </div>
        <div class="field">
          <label>القيمة الإجمالية</label>
          <input type="text" value="${escapeHTML(
            formatCurrency(number(part ? part.stock : 0) * number(part ? part.unitCost : 0))
          )}" disabled />
          <span class="help-text">تُحدّث تلقائيًا من الكمية والتكلفة.</span>
        </div>
      </form>`;

    showModal({
      eyebrow: part ? 'تعديل قطعة غيار' : 'قطعة غيار جديدة',
      title: part ? part.name : 'إضافة صنف إلى المخزون',
      sub: part ? `${part.code} · ${part.location || 'بدون موقع تخزين'}` : 'أضف بيانات الصنف والكمية والحد الأدنى.',
      size: 'md',
      body,
      footer: `
        <button class="btn btn-primary" type="submit" form="part-form">${icon(
          part ? 'check' : 'plus',
          15
        )} ${part ? 'حفظ التعديلات' : 'إضافة الصنف'}</button>
        ${part ? `<button class="btn btn-danger" type="button" id="part-delete">${icon('trash', 15)} حذف</button>` : ''}
        <span class="spacer"></span>
        <button class="btn btn-ghost" type="button" data-modal-close>إلغاء</button>`,
      onMount({ modal, close }) {
        const form = $('#part-form', modal);

        form.addEventListener('submit', (event) => {
          event.preventDefault();
          clearFormError(form);

          const name = inputValue(form, 'name').trim();
          const code = inputValue(form, 'code').trim();
          const unit = inputValue(form, 'unit').trim() || 'قطعة';
          const location = inputValue(form, 'location').trim();
          const stock = Number(inputValue(form, 'stock'));
          const minStock = Number(inputValue(form, 'minStock'));
          const unitCost = Number(inputValue(form, 'unitCost'));

          if (!name) {
            showFormError(form, 'يرجى إدخال اسم قطعة الغيار.');
            return;
          }
          if (!code) {
            showFormError(form, 'يرجى إدخال كود الصنف.');
            return;
          }
          const duplicate = state.db.parts.find(
            (item) =>
              item.code.trim().toLocaleLowerCase('en') === code.toLocaleLowerCase('en') &&
              (!part || item.id !== part.id)
          );
          if (duplicate) {
            showFormError(form, `الكود "${code}" مستخدم بالفعل من قبل "${duplicate.name}".`);
            return;
          }
          if (![stock, minStock, unitCost].every((value) => Number.isFinite(value) && value >= 0)) {
            showFormError(form, 'الكميات والتكلفة يجب أن تكون أرقامًا غير سالبة.');
            return;
          }

          const payload = {
            name,
            code,
            unit,
            location,
            stock: roundQty(stock),
            minStock: roundQty(minStock),
            unitCost: roundQty(unitCost)
          };

          if (part) {
            Object.assign(part, payload);
            pushActivity('inventory', `تم تحديث قطعة الغيار ${part.code} — ${part.name}`);
          } else {
            state.db.parts.push({ id: uid('part'), ...payload });
            pushActivity('inventory', `تمت إضافة قطعة الغيار ${code} — ${name}`);
          }

          if (persist({ message: part ? 'تم حفظ تعديلات قطعة الغيار.' : 'تمت إضافة قطعة الغيار.' })) {
            close();
          }
        });

        const deleteButton = $('#part-delete', modal);
        if (deleteButton && part) {
          deleteButton.addEventListener('click', () => {
            void deletePart(part.id);
          });
        }
      }
    });
  }

  async function deletePart(partId) {
    const part = getPart(partId);
    if (!part) return;
    const inUse = state.db.workOrders.some(
      (order) =>
        isOpenOrder(order) &&
        (order.parts || []).some((entry) => entry.partId === part.id)
    );
    if (inUse) {
      toast('لا يمكن حذف قطعة مرتبطة بأمر شغل نشط. أغلق الأمر أو أزل القطعة منه أولًا.', 'error');
      return;
    }
    const ok = await confirmAction({
      eyebrow: 'حذف قطعة غيار',
      title: `حذف "${part.name}"؟`,
      message: 'سيتم حذف الصنف من المخزون الحالي. ستبقى أسماؤه في سجلات الصيانة السابقة.',
      confirmText: 'حذف الصنف',
      danger: true
    });
    if (!ok) return;
    state.db.parts = state.db.parts.filter((item) => item.id !== part.id);
    pushActivity('inventory', `تم حذف قطعة الغيار ${part.code} — ${part.name}`);
    persist({ message: 'تم حذف قطعة الغيار.' });
  }

  function adjustStock(partId, delta) {
    const part = getPart(partId);
    if (!part) return;
    const next = roundQty(Math.max(0, number(part.stock) + number(delta)));
    if (next === number(part.stock)) {
      if (delta < 0) toast('لا يمكن أن تقل الكمية عن صفر.', 'warning');
      return;
    }
    part.stock = next;
    persist({ render: true });
  }

  /* ========================================================================
     15) الاستيراد والتصدير والاستعادة
     ===================================================================== */
  async function handleImportFile(file) {
    if (!file) return;
    try {
      const data = await window.CMMSStorage.importFile(file);
      const summary = `${formatNumber(data.assets.length)} أصل، ${formatNumber(
        data.workOrders.length
      )} أمر شغل، ${formatNumber(data.parts.length)} قطعة غيار`;
      const ok = await confirmAction({
        eyebrow: 'استيراد نسخة احتياطية',
        title: 'استبدال البيانات الحالية؟',
        message: `تم التحقق من الملف بنجاح ويحتوي على:\n${summary}.\n\nسيتم استبدال جميع البيانات المحفوظة حاليًا في هذا المتصفح.`,
        confirmText: 'استيراد واستبدال',
        danger: true
      });
      if (!ok) return;

      state.db = data;
      resetFilters();
      ensureFloorSelection();
      if (!getTech(state.activeTechId)) {
        state.activeTechId = state.db.technicians[0]?.id || '';
      }
      if (state.role === 'technician' && !state.activeTechId) {
        state.role = 'manager';
      }
      persist({
        message: 'تم استيراد النسخة الاحتياطية بنجاح.',
        render: true
      });
    } catch (error) {
      toast(error.message || 'تعذر استيراد الملف.', 'error');
    } finally {
      if (els.importFile) els.importFile.value = '';
    }
  }

  async function handleResetData() {
    const ok = await confirmAction({
      eyebrow: 'استعادة البيانات الافتراضية',
      title: 'مسح كل التعديلات المحلية؟',
      message:
        'سيتم حذف الأصول وأوامر الشغل والمخزون المضافة أو المعدلة في هذا المتصفح، واستعادة البيانات التجريبية من ملف data.js.\nلا يمكن التراجع عن هذا الإجراء.',
      confirmText: 'استعادة الافتراضي',
      danger: true
    });
    if (!ok) return;

    try {
      const data = window.CMMSStorage.reset();
      state.db = data;
      resetFilters();
      ensureFloorSelection();
      if (!getTech(state.activeTechId)) {
        state.activeTechId = state.db.technicians[0]?.id || '';
      }
      if (state.role === 'technician' && !state.activeTechId) {
        state.role = 'manager';
      }
      renderCurrentView();
      toast('تمت استعادة البيانات الافتراضية.', 'success');
    } catch (error) {
      toast(error.message || 'تعذر استعادة البيانات الافتراضية.', 'error');
    }
  }

  /* ========================================================================
     16) الأحداث والتنقل
     ===================================================================== */
  function handleContentAction(action, id, element) {
    switch (action) {
      case 'new-asset':
        openAssetModal();
        return true;
      case 'new-asset-floor':
        ensureFloorSelection();
        openAssetModal(null, { floorId: state.floorplan.floorId });
        return true;
      case 'open-asset':
        openAssetDetail(id);
        return true;
      case 'edit-asset':
        openAssetModal(id);
        return true;
      case 'create-wo-asset':
        openWorkOrderModal({ assetId: id });
        return true;
      case 'create-pm':
        openWorkOrderModal({ assetId: id, type: 'preventive' });
        return true;
      case 'new-workorder':
        openWorkOrderModal();
        return true;
      case 'open-wo':
        openWorkOrderDetail(id);
        return true;
      case 'wo-start':
        startWorkOrder(id);
        return true;
      case 'wo-waiting':
        markWorkOrderWaiting(id);
        return true;
      case 'wo-resume':
        resumeWorkOrder(id);
        return true;
      case 'wo-complete':
        openCompletionModal(id);
        return true;
      case 'new-part':
        openPartModal();
        return true;
      case 'edit-part':
        openPartModal(id);
        return true;
      case 'stock-plus':
        adjustStock(id, 1);
        return true;
      case 'stock-minus':
        adjustStock(id, -1);
        return true;
      case 'asset-location-filter':
        state.filters.assets.building = element.dataset.building || 'all';
        state.filters.assets.floor = element.dataset.floor || 'all';
        refreshAssetsView();
        return true;
      case 'set-floor':
        state.floorplan.floorId = element.dataset.floor || '';
        state.floorplan.selectedAssetId = null;
        renderCurrentView();
        return true;
      case 'plan-zoom-in':
        state.currentPlan?.zoomIn();
        return true;
      case 'plan-zoom-out':
        state.currentPlan?.zoomOut();
        return true;
      case 'plan-reset':
        state.currentPlan?.reset();
        return true;
      case 'goto-dashboard':
        navigate('dashboard');
        return true;
      case 'goto-workorders':
        navigate('workorders');
        return true;
      case 'goto-floorplan':
        navigate('floorplan');
        return true;
      case 'goto-inventory':
        navigate('inventory');
        return true;
      case 'export-json':
        exportBackupJSON();
        return true;
      case 'export-datajs':
        exportBackupDataJS();
        return true;
      case 'import-data':
        els.importFile?.click();
        return true;
      case 'reset-data':
        void handleResetData();
        return true;
      default:
        return false;
    }
  }

  function handleFilterInput(event) {
    const target = event.target.closest('[data-filter]');
    if (!target) return;
    const filter = target.dataset.filter;
    const value = target.value;

    switch (filter) {
      case 'assets-search':
        state.filters.assets.search = value;
        refreshAssetsView();
        break;
      case 'assets-status':
        state.filters.assets.status = value;
        refreshAssetsView();
        break;
      case 'assets-category':
        state.filters.assets.category = value;
        refreshAssetsView();
        break;
      case 'orders-search':
        state.filters.orders.search = value;
        refreshKanban();
        break;
      case 'orders-priority':
        state.filters.orders.priority = value;
        refreshKanban();
        break;
      case 'orders-tech':
        state.filters.orders.tech = value;
        refreshKanban();
        break;
      case 'inventory-search':
        state.filters.inventory.search = value;
        refreshInventoryView();
        break;
      default:
        break;
    }
  }

  function handleContentChange(event) {
    const techSwitch = event.target.closest('[data-tech-switch]');
    if (techSwitch) {
      switchTechnician(techSwitch.value);
      return;
    }

    const buildingSelect = event.target.closest('#floor-building-select');
    if (buildingSelect) {
      const building = getBuilding(buildingSelect.value);
      if (!building) return;
      state.floorplan.buildingId = building.id;
      state.floorplan.floorId = building.floors[0]?.id || '';
      state.floorplan.selectedAssetId = null;
      renderCurrentView();
      return;
    }

    if (event.target.closest('[data-filter]')) handleFilterInput(event);
  }

  function cacheElements() {
    const byId = (id) => document.getElementById(id);
    els = {
      content: byId('main-content'),
      pageTitle: byId('page-title'),
      breadcrumb: byId('breadcrumb'),
      mainNav: byId('main-nav'),
      roleSwitch: byId('role-switch'),
      techPicker: byId('tech-picker'),
      activeTechSelect: byId('active-tech-select'),
      sidebar: byId('sidebar'),
      sidebarScrim: byId('sidebar-scrim'),
      menuToggle: byId('menu-toggle'),
      notificationsBtn: byId('notifications-btn'),
      notificationBadge: byId('notification-badge'),
      quickAdd: byId('quick-add-btn'),
      storageDot: byId('storage-dot'),
      storageStatus: byId('storage-status'),
      storageBar: byId('storage-bar'),
      storageSize: byId('storage-size'),
      storageUpdated: byId('storage-updated'),
      sidebarAvatar: byId('sidebar-avatar'),
      sidebarUserName: byId('sidebar-user-name'),
      sidebarUserRole: byId('sidebar-user-role'),
      navAssetsCount: byId('nav-assets-count'),
      navOrdersCount: byId('nav-orders-count'),
      navPartsCount: byId('nav-parts-count'),
      modalRoot: byId('modal-root'),
      toastRoot: byId('toast-root'),
      importFile: byId('import-file')
    };
  }

  function bindEvents() {
    document.querySelectorAll('.sidebar .main-nav').forEach((nav) => {
      nav.addEventListener('click', (event) => {
        const item = event.target.closest('.nav-item[data-view]');
        if (!item) return;
        navigate(item.dataset.view);
      });
    });

    document.querySelectorAll('[data-icon-slot]').forEach((slot) => {
      slot.innerHTML = icon(slot.dataset.iconSlot, 17);
    });

    els.roleSwitch?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-role]');
      if (!button) return;
      setRole(button.dataset.role);
    });

    els.activeTechSelect?.addEventListener('change', () => {
      switchTechnician(els.activeTechSelect.value);
    });

    els.notificationsBtn?.addEventListener('click', openNotifications);
    els.quickAdd?.addEventListener('click', () => openWorkOrderModal());

    els.menuToggle?.addEventListener('click', () => {
      if (els.sidebar?.classList.contains('is-open')) closeSidebar();
      else openSidebar();
    });
    els.sidebarScrim?.addEventListener('click', closeSidebar);

    $('.brand', els.sidebar)?.addEventListener('click', () => navigate('dashboard'));

    els.content.addEventListener('click', (event) => {
      const element = event.target.closest('[data-action]');
      if (!element) return;
      handleContentAction(element.dataset.action, element.dataset.id, element);
    });

    els.content.addEventListener('input', handleFilterInput);
    els.content.addEventListener('change', handleContentChange);

    els.content.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target;
      if (target.matches('input, select, textarea, button, a')) return;
      const clickable = target.closest('[role="button"][data-action]');
      if (!clickable) return;
      event.preventDefault();
      clickable.click();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (activeModalClose) {
        activeModalClose();
        return;
      }
      closeSidebar();
    });

    els.importFile?.addEventListener('change', () => {
      const file = els.importFile.files && els.importFile.files[0];
      void handleImportFile(file);
    });

    window.addEventListener('cmms:saved', updateStorageIndicator);
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace(/^#/, '').split('?')[0];
      if (VIEW_META[hash] && hash !== state.view) navigate(hash);
    });
  }

  function init() {
    cacheElements();
    bindEvents();

    const storedRole = getPreference(ROLE_KEY);
    state.role = ['manager', 'technician'].includes(storedRole) ? storedRole : 'manager';

    try {
      state.db = window.CMMSStorage.load();
    } catch (error) {
      console.error(error);
      if (typeof window.createSeedData === 'function') state.db = window.createSeedData();
    }

    if (!state.db || typeof state.db !== 'object') {
      els.content.innerHTML = emptyState(
        'alertTriangle',
        'تعذر تحميل البيانات',
        'حدث خطأ أثناء قراءة بيانات النظام. حدّث الصفحة أو استعد البيانات الافتراضية من الإعدادات.'
      );
      return;
    }

    if (!Array.isArray(state.db.technicians)) state.db.technicians = [];
    if (!Array.isArray(state.db.activity)) state.db.activity = [];

    const storedTech = getPreference(TECH_KEY);
    state.activeTechId = getTech(storedTech)
      ? storedTech
      : state.db.technicians[0]?.id || '';

    if (state.role === 'technician' && !state.activeTechId) state.role = 'manager';

    const hash = window.location.hash.replace(/^#/, '').split('?')[0];
    if (VIEW_META[hash]) {
      state.view = hash;
    } else {
      state.view = 'dashboard';
    }
    if (state.role === 'technician' && !['dashboard', 'workorders'].includes(state.view)) {
      state.view = 'workorders';
    }

    ensureFloorSelection();
    renderCurrentView();

    if (window.CMMSStorage.lastError) {
      window.setTimeout(() => toast(window.CMMSStorage.lastError, 'warning'), 500);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
