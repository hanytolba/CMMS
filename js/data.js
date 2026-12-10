/*
 * data.js
 * ---------------------------------------------------------------------------
 * البيانات الابتدائية للتطبيق. تُستخدم عند أول تشغيل أو عند استعادة الإعدادات
 * الافتراضية. جميع التواريخ نسبية ليوم التشغيل حتى تبقى البيانات التجريبية
 * واقعية دائمًا (صيانة قادمة، مهام متأخرة، إلخ).
 * ---------------------------------------------------------------------------
 */

(function () {
  'use strict';

  function dateOnly(offsetDays) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().slice(0, 10);
  }

  function timestamp(offsetDays) {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString();
  }

  function buildSeedData() {
    return {
      meta: {
        app: 'CMMS',
        name: 'صيانة — إدارة المرافق والأصول',
        version: 1,
        createdAt: timestamp(-420),
        updatedAt: timestamp(0)
      },

      settings: {
        orgName: 'إدارة المرافق والخدمات المساندة',
        currency: 'ر.س',
        pmWarningDays: 14,
        defaultDueDays: 3
      },

      buildings: [
        {
          id: 'bld-1',
          name: 'المبنى الإداري',
          code: 'ADM',
          address: 'المقر الرئيسي — طريق الملك عبدالعزيز',
          floors: [
            { id: 'flr-1', name: 'الطابق الأرضي', level: 0, plan: 'generated:floor1' },
            { id: 'flr-2', name: 'الطابق الأول', level: 1, plan: 'generated:floor2' }
          ]
        }
      ],

      technicians: [
        { id: 'tech-1', name: 'أحمد سالم', specialty: 'كهرباء وتحكم', initials: 'أح', color: '#0ea5a4' },
        { id: 'tech-2', name: 'مها خالد', specialty: 'تكييف وتبريد', initials: 'مخ', color: '#f59e0b' },
        { id: 'tech-3', name: 'يوسف علي', specialty: 'ميكانيكا وسباكة', initials: 'يع', color: '#6366f1' }
      ],

      assets: [
        {
          id: 'ast-1',
          code: 'HVAC-001',
          name: 'مكيف سبليت مركزي',
          category: 'تكييف وتبريد',
          buildingId: 'bld-1',
          floorId: 'flr-2',
          room: 'غرفة الاجتماعات',
          status: 'operational',
          x: 49,
          y: 21,
          specs: [
            { key: 'القدرة', value: '3 طن' },
            { key: 'نوع الفريون', value: 'R410A' },
            { key: 'سنة التركيب', value: '2021' }
          ],
          pmIntervalDays: 30,
          lastServiceDate: dateOnly(-12),
          createdAt: timestamp(-400),
          history: [
            {
              id: 'hist-1',
              date: dateOnly(-12),
              workOrderId: 'PM-2201',
              title: 'صيانة وقائية وتنظيف الفلاتر',
              technician: 'مها خالد',
              cost: 120,
              notes: 'تم تنظيف الفلاتر وفحص مستوى الغاز، الجهاز يعمل بكفاءة.',
              parts: []
            }
          ]
        },
        {
          id: 'ast-2',
          code: 'ELEC-001',
          name: 'لوحة التوزيع الكهربائي الرئيسية',
          category: 'كهرباء',
          buildingId: 'bld-1',
          floorId: 'flr-1',
          room: 'غرفة الكهرباء',
          status: 'needs_maintenance',
          x: 18,
          y: 60,
          specs: [
            { key: 'الجهد', value: '400V / 50Hz' },
            { key: 'عدد القواطع', value: '18 قاطع' },
            { key: 'سعة اللوحة', value: '630A' }
          ],
          pmIntervalDays: 60,
          lastServiceDate: dateOnly(-75),
          createdAt: timestamp(-900),
          history: [
            {
              id: 'hist-2',
              date: dateOnly(-75),
              workOrderId: 'PM-2140',
              title: 'فحص دوري للوحة الكهربائية',
              technician: 'أحمد سالم',
              cost: 0,
              notes: 'تم ربط الأطراف وقياس الأحمال. لوحظ ارتفاع بسيط في حرارة القاطع الرئيسي.',
              parts: []
            }
          ]
        },
        {
          id: 'ast-3',
          code: 'FIRE-001',
          name: 'مضخة مياه مكافحة الحريق',
          category: 'مكافحة الحريق',
          buildingId: 'bld-1',
          floorId: 'flr-1',
          room: 'غرفة المضخات',
          status: 'operational',
          x: 39,
          y: 60,
          specs: [
            { key: 'القدرة', value: '45 حصان' },
            { key: 'التدفق', value: '1200 لتر/دقيقة' },
            { key: 'نوع المضخة', value: 'Centrifugal' }
          ],
          pmIntervalDays: 30,
          lastServiceDate: dateOnly(-35),
          createdAt: timestamp(-1100),
          history: [
            {
              id: 'hist-3',
              date: dateOnly(-35),
              workOrderId: 'PM-2188',
              title: 'اختبار تشغيل وصيانة المضخة',
              technician: 'يوسف علي',
              cost: 75,
              notes: 'تم اختبار التشغيل اليدوي والآلي، لا توجد تسريبات.',
              parts: [{ name: 'سير مضخة إطفاء', qty: 1 }]
            }
          ]
        },
        {
          id: 'ast-4',
          code: 'ELEV-001',
          name: 'مصعد الركاب الرئيسي',
          category: 'مصاعد',
          buildingId: 'bld-1',
          floorId: 'flr-1',
          room: 'بهو المصاعد',
          status: 'out_of_service',
          x: 87,
          y: 60,
          specs: [
            { key: 'الحمولة', value: '1000 كجم' },
            { key: 'عدد المحطات', value: '3 محطات' },
            { key: 'الشركة المصنعة', value: 'Otis' }
          ],
          pmIntervalDays: 90,
          lastServiceDate: dateOnly(-45),
          createdAt: timestamp(-1500),
          history: [
            {
              id: 'hist-4',
              date: dateOnly(-45),
              workOrderId: 'WO-1004',
              title: 'استبدال سير المحرك ومعايرة الباب',
              technician: 'أحمد سالم',
              cost: 850,
              notes: 'تم استبدال السير وإعادة معايرة حساس الباب. المصعد عاد للعمل ثم توقف لاحقًا بسبب خلل في وحدة التحكم.',
              parts: [{ name: 'سير مضخة إطفاء', qty: 1 }]
            }
          ]
        },
        {
          id: 'ast-5',
          code: 'HVAC-002',
          name: 'وحدة مناولة الهواء AHU-02',
          category: 'تكييف وتبريد',
          buildingId: 'bld-1',
          floorId: 'flr-2',
          room: 'غرفة الخوادم',
          status: 'operational',
          x: 16,
          y: 61,
          specs: [
            { key: 'سعة التبريد', value: '10 طن' },
            { key: 'عدد المراوح', value: '2' },
            { key: 'الفلاتر', value: 'HEPA' }
          ],
          pmIntervalDays: 45,
          lastServiceDate: dateOnly(-20),
          createdAt: timestamp(-760),
          history: [
            {
              id: 'hist-5',
              date: dateOnly(-20),
              workOrderId: 'PM-2210',
              title: 'تنظيف الملفات وفحص الأحزمة',
              technician: 'مها خالد',
              cost: 60,
              notes: 'تم التنظيف وفحص شد الأحزمة، درجة حرارة الهواء ضمن المعدل.',
              parts: []
            }
          ]
        },
        {
          id: 'ast-6',
          code: 'SEC-001',
          name: 'نظام تسجيل كاميرات المراقبة',
          category: 'أمن وسلامة',
          buildingId: 'bld-1',
          floorId: 'flr-1',
          room: 'غرفة الأمن والمراقبة',
          status: 'needs_maintenance',
          x: 41,
          y: 21,
          specs: [
            { key: 'عدد الكاميرات', value: '16 كاميرا' },
            { key: 'سعة التخزين', value: '4 تيرابايت' },
            { key: 'نظام التشغيل', value: 'NVR-2020' }
          ],
          pmIntervalDays: 90,
          lastServiceDate: dateOnly(-100),
          createdAt: timestamp(-680),
          history: [
            {
              id: 'hist-6',
              date: dateOnly(-100),
              workOrderId: 'PM-2095',
              title: 'فحص دوري لنظام المراقبة',
              technician: 'أحمد سالم',
              cost: 0,
              notes: 'تم فحص التسجيل عن بعد وتنظيف عدسات الكاميرات الخارجية.',
              parts: []
            }
          ]
        }
      ],

      workOrders: [
        {
          id: 'WO-1001',
          number: 'WO-1001',
          title: 'ارتفاع حرارة القاطع الرئيسي في لوحة التوزيع',
          assetId: 'ast-2',
          type: 'corrective',
          priority: 'urgent',
          status: 'open',
          assignedTo: 'tech-1',
          dueDate: dateOnly(1),
          createdAt: timestamp(-4),
          notes: 'تم رصد ارتفاع في درجة حرارة القاطع الرئيسي أثناء الحمل المسائي. مطلوب فحص الأحمال وإحكام الأطراف.',
          parts: [],
          cost: 0,
          completedAt: null,
          resolution: ''
        },
        {
          id: 'WO-1002',
          number: 'WO-1002',
          title: 'اختبار مضخة الحريق بعد انخفاض الضغط',
          assetId: 'ast-3',
          type: 'corrective',
          priority: 'normal',
          status: 'in_progress',
          assignedTo: 'tech-3',
          dueDate: dateOnly(4),
          createdAt: timestamp(-6),
          notes: 'انخفاض مسجل في ضغط خط الإطفاء. جارٍ فحص صمامات الباي باس وتشغيل المضخة يدويًا.',
          parts: [],
          cost: 0,
          completedAt: null,
          resolution: ''
        },
        {
          id: 'WO-1003',
          number: 'WO-1003',
          title: 'انقطاع تغذية كاميرا المدخل الشمالي',
          assetId: 'ast-6',
          type: 'corrective',
          priority: 'urgent',
          status: 'waiting_parts',
          assignedTo: 'tech-2',
          dueDate: dateOnly(-1),
          createdAt: timestamp(-9),
          notes: 'الكاميرا لا تستقبل تغذية. تم التأكد من تلف وحدة التغذية 12V وطلب قطعة بديلة من المخزون.',
          parts: [{ partId: 'part-2', qty: 1 }],
          cost: 0,
          completedAt: null,
          resolution: ''
        },
        {
          id: 'WO-1004',
          number: 'WO-1004',
          title: 'استبدال سير المحرك ومعايرة باب المصعد',
          assetId: 'ast-4',
          type: 'corrective',
          priority: 'normal',
          status: 'completed',
          assignedTo: 'tech-1',
          dueDate: dateOnly(-46),
          createdAt: timestamp(-52),
          completedAt: timestamp(-45),
          notes: 'توقف المصعد بين الطابقين مع سماع صوت صرير من المحرك.',
          parts: [{ partId: 'part-3', qty: 1 }],
          cost: 850,
          resolution: 'تم استبدال السير، إعادة معايرة حساس الباب، واختبار المصعد لعدة دورات. يعمل بشكل طبيعي.',
          notesLog: [
            { at: timestamp(-46), by: 'أحمد سالم', text: 'تم عزل المصعد وتركيب لوحات التحذير قبل بدء العمل.' }
          ]
        }
      ],

      parts: [
        {
          id: 'part-1',
          code: 'FLT-001',
          name: 'فلتر هواء مكيف',
          unit: 'قطعة',
          stock: 2,
          minStock: 4,
          unitCost: 65,
          location: 'رف A-2'
        },
        {
          id: 'part-2',
          code: 'PSU-012',
          name: 'وحدة تغذية كاميرا 12V',
          unit: 'قطعة',
          stock: 3,
          minStock: 2,
          unitCost: 240,
          location: 'رف B-1'
        },
        {
          id: 'part-3',
          code: 'BLT-045',
          name: 'سير مضخة إطفاء',
          unit: 'قطعة',
          stock: 5,
          minStock: 2,
          unitCost: 75,
          location: 'رف C-3'
        },
        {
          id: 'part-4',
          code: 'BRG-028',
          name: 'رولمان بلي 6208',
          unit: 'قطعة',
          stock: 12,
          minStock: 5,
          unitCost: 45,
          location: 'رف C-4'
        },
        {
          id: 'part-5',
          code: 'REF-410',
          name: 'فريون R410A',
          unit: 'كجم',
          stock: 6,
          minStock: 3,
          unitCost: 180,
          location: 'مستودع المواد الكيميائية'
        }
      ],

      activity: [
        {
          id: 'act-1',
          at: timestamp(-1),
          type: 'workorder',
          text: 'أمر الشغل WO-1003 بانتظار وصول قطعة الغيار',
          actor: 'مها خالد'
        },
        {
          id: 'act-2',
          at: timestamp(-4),
          type: 'workorder',
          text: 'تم إنشاء أمر الشغل WO-1001 وإسناده لأحمد سالم',
          actor: 'مدير الصيانة'
        }
      ]
    };
  }

  window.createSeedData = buildSeedData;
  window.SEED_DATA = buildSeedData();
})();
