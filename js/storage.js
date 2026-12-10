/*
 * storage.js
 * ---------------------------------------------------------------------------
 * طبقة التخزين المحلي والنسخ الاحتياطي.
 * - تحميل وحفظ تلقائي في localStorage مع بديل في الذاكرة عند تعطله.
 * - استيراد/تصدير JSON و data.js.
 * - استعادة البيانات الافتراضية.
 * - حماية من ملفات غير صالحة أو تجاوز سعة التخزين.
 * ---------------------------------------------------------------------------
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'cmms_maintenance_v1';
  const CORRUPT_KEY = 'cmms_maintenance_corrupt_backup';
  const REQUIRED_COLLECTIONS = ['assets', 'workOrders', 'parts', 'buildings', 'technicians'];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function createSeed() {
    if (typeof window.createSeedData === 'function') {
      return clone(window.createSeedData());
    }
    if (window.SEED_DATA) return clone(window.SEED_DATA);
    throw new Error('تعذّر العثور على البيانات الابتدائية. تأكد من تحميل ملف data.js.');
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function todayStamp() {
    return new Date().toISOString().slice(0, 10);
  }

  function normalizeData(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      throw new Error('ملف البيانات غير صالح: يجب أن يحتوي على كائن JSON.');
    }

    REQUIRED_COLLECTIONS.forEach((key) => {
      if (!Array.isArray(input[key])) {
        throw new Error(`ملف البيانات غير صالح: الحقل "${key}" مفقود أو ليس قائمة.`);
      }
    });

    if (!Array.isArray(input.buildings) || input.buildings.some((b) => !Array.isArray(b.floors))) {
      throw new Error('ملف البيانات غير صالح: بنية المباني والطوابق غير مكتملة.');
    }

    const data = clone(input);
    data.meta = Object.assign(
      {
        app: 'CMMS',
        name: 'صيانة — إدارة المرافق والأصول',
        version: 1,
        updatedAt: new Date().toISOString()
      },
      data.meta || {}
    );
    data.settings = Object.assign(
      {
        orgName: 'إدارة المرافق والخدمات المساندة',
        currency: 'ر.س',
        pmWarningDays: 14,
        defaultDueDays: 3
      },
      data.settings || {}
    );

    // ضمان اكتمال الحقول المرنة في البيانات المستوردة من إصدارات سابقة.
    data.assets = data.assets.map((asset, index) => ({
      ...asset,
      id: asset.id || `asset-imported-${index + 1}`,
      code: asset.code || `ASSET-${index + 1}`,
      specs: Array.isArray(asset.specs) ? asset.specs : [],
      history: Array.isArray(asset.history) ? asset.history : [],
      x: Number.isFinite(Number(asset.x)) ? Number(asset.x) : 50,
      y: Number.isFinite(Number(asset.y)) ? Number(asset.y) : 50,
      pmIntervalDays: Number(asset.pmIntervalDays) || 0
    }));

    data.workOrders = data.workOrders.map((order, index) => ({
      ...order,
      id: order.id || `wo-imported-${index + 1}`,
      number: order.number || order.id || `WO-${index + 1}`,
      parts: Array.isArray(order.parts) ? order.parts : [],
      notesLog: Array.isArray(order.notesLog) ? order.notesLog : [],
      cost: Number(order.cost) || 0,
      status: order.status || 'open',
      priority: order.priority || 'normal',
      type: order.type || 'corrective'
    }));

    data.parts = data.parts.map((part, index) => ({
      ...part,
      id: part.id || `part-imported-${index + 1}`,
      code: part.code || `PART-${index + 1}`,
      stock: Number(part.stock) || 0,
      minStock: Number(part.minStock) || 0,
      unitCost: Number(part.unitCost) || 0
    }));

    if (!Array.isArray(data.activity)) data.activity = [];
    return data;
  }

  function readLocal(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  const CMMSStorage = {
    key: STORAGE_KEY,
    available: true,
    memory: null,
    lastError: '',

    init() {
      try {
        const probe = `${STORAGE_KEY}_probe`;
        window.localStorage.setItem(probe, '1');
        window.localStorage.removeItem(probe);
        this.available = true;
      } catch (error) {
        this.available = false;
        this.lastError = 'التخزين المحلي غير متاح في هذا المتصفح؛ ستُحفظ البيانات في الذاكرة حتى إغلاق الصفحة.';
      }
      return this.available;
    },

    load() {
      if (!this.available) {
        if (this.memory) return clone(this.memory);
        const seed = createSeed();
        this.memory = clone(seed);
        return seed;
      }

      let raw = null;
      try {
        raw = window.localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        this.available = false;
        this.lastError = 'تعذر الوصول إلى التخزين المحلي.';
      }

      if (!raw) {
        const seed = createSeed();
        this.save(seed, { silent: true });
        return seed;
      }

      try {
        return normalizeData(JSON.parse(raw));
      } catch (error) {
        this.lastError = 'تعذر قراءة البيانات المحفوظة؛ تم الاحتفاظ بنسخة من النص التالف واستعادة البيانات الافتراضية.';
        try {
          window.localStorage.setItem(CORRUPT_KEY, raw);
        } catch (backupError) {
          /* تجاهل فشل نسخة الإنقاذ إذا كانت السعة ممتلئة */
        }
        const seed = createSeed();
        this.save(seed, { silent: true });
        return seed;
      }
    },

    save(data, options = {}) {
      const payload = normalizeData(data);
      payload.meta.updatedAt = new Date().toISOString();

      if (!this.available) {
        this.memory = clone(payload);
        this._emitSaved(payload);
        return { persisted: false, size: 0 };
      }

      let text = '';
      try {
        text = JSON.stringify(payload);
        window.localStorage.setItem(STORAGE_KEY, text);
        this.memory = clone(payload);
      } catch (error) {
        const isQuota =
          error &&
          (error.name === 'QuotaExceededError' ||
            error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
            error.code === 22);
        this.lastError = isQuota
          ? 'مساحة التخزين المحلي ممتلئة. صدّر نسخة احتياطية ثم احذف بيانات قديمة.'
          : 'تعذر حفظ البيانات في المتصفح. تأكد من السماح بالتخزين المحلي.';
        throw new Error(this.lastError);
      }

      const size = new Blob([text]).size;
      this._emitSaved(payload, size);
      if (!options.silent) {
        // لا شيء إضافي: الواجهة تستمع للحدث أعلاه.
      }
      return { persisted: true, size };
    },

    reset() {
      try {
        if (this.available) window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        /* لا شيء */
      }
      const seed = createSeed();
      this.save(seed, { silent: true });
      return this.load();
    },

    getUsage() {
      let raw = '';
      if (this.available) {
        raw = readLocal(STORAGE_KEY) || '';
      } else if (this.memory) {
        raw = JSON.stringify(this.memory);
      }
      const bytes = raw ? new Blob([raw]).size : 0;
      return {
        bytes,
        formatted: formatBytes(bytes),
        available: this.available,
        updatedAt: this._extractUpdatedAt(raw)
      };
    },

    _extractUpdatedAt(raw) {
      if (!raw) return null;
      try {
        return JSON.parse(raw).meta?.updatedAt || null;
      } catch (error) {
        return null;
      }
    },

    _emitSaved(data, size) {
      try {
        window.dispatchEvent(
          new CustomEvent('cmms:saved', {
            detail: {
              bytes: size || 0,
              updatedAt: data.meta?.updatedAt,
              available: this.available
            }
          })
        );
      } catch (error) {
        /* CustomEvent غير مدعوم؟ لا يعطل الحفظ. */
      }
    },

    exportJSON(data) {
      const payload = normalizeData(data);
      const filename = `cmms-backup-${todayStamp()}.json`;
      this._download(filename, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      return filename;
    },

    exportDataJS(data) {
      const payload = normalizeData(data);
      const serialized = JSON.stringify(payload, null, 2);
      const content =
        `/*\n` +
        ` * data.js — نسخة مُصدَّرة من نظام إدارة المرافق\n` +
        ` * تم التوليد في: ${new Date().toLocaleString('ar-EG')}\n` +
        ` * استبدل ملف js/data.js في المستودع بهذا الملف لتحديث البيانات للجميع.\n` +
        ` */\n\n` +
        `(function () {\n` +
        `  'use strict';\n\n` +
        `  const SEED_DATA = ${serialized};\n\n` +
        `  window.SEED_DATA = JSON.parse(JSON.stringify(SEED_DATA));\n` +
        `  window.createSeedData = function () { return JSON.parse(JSON.stringify(SEED_DATA)); };\n` +
        `})();\n`;

      const filename = `data-${todayStamp()}.js`;
      this._download(filename, content, 'text/javascript;charset=utf-8');
      return filename;
    },

    importFile(file) {
      return new Promise((resolve, reject) => {
        if (!file) {
          reject(new Error('لم يتم اختيار ملف.'));
          return;
        }
        if (file.size > 10 * 1024 * 1024) {
          reject(new Error('حجم الملف أكبر من 10 ميجابايت. اختر نسخة احتياطية أصغر.'));
          return;
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error('تعذر قراءة الملف. جرّب ملفًا آخر.'));
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            if (parsed && parsed.data && !parsed.assets) {
              // دعم ملفات مغلفة بالشكل { data: ... }
              resolve(normalizeData(parsed.data));
            } else {
              resolve(normalizeData(parsed));
            }
          } catch (error) {
            reject(
              new Error(
                error && error.message.startsWith('ملف البيانات')
                  ? error.message
                  : 'ملف JSON غير صالح. تأكد من اختيار نسخة احتياطية صحيحة.'
              )
            );
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    },

    _download(filename, content, mime) {
      try {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      } catch (error) {
        throw new Error('تعذر إنشاء ملف التنزيل. تحقق من إعدادات المتصفح.');
      }
    }
  };

  CMMSStorage.init();
  window.CMMSStorage = CMMSStorage;
})();
