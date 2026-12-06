/**
 * ============================================================================
 * ORIN Construction — Projects & Credentials Data
 * To add a new photo:
 *   1. Drop the image inside the matching folder in /images/...
 *   2. Add a new object inside the corresponding "projects" array below.
 * ============================================================================
 */

// Official Credential Document Scans (stored in images/credentials/)
window.ORIN_CREDENTIALS = {
  cr: 'images/credentials/commercial-registration.jpg',
  est: 'images/credentials/establishment-card.jpg'
};

// Service Categories & Project Portfolio Items
window.ORIN_SERVICES = [
  {
    id: 'residential',
    serviceGroup: 'service01',
    serviceOption: 'Residential & Fit-Out',
    kickerEn: 'SERVICE 01',
    kickerAr: 'الخدمة 01',
    titleEn: 'Residential & Fit-Out',
    titleAr: 'المشاريع السكنية والتشطيبات الداخلية',
    descEn: 'Spaces finished to live in, not just to hand over. From structural handover to move-in ready, we deliver residential interiors and villa fit-outs with precision finishing, custom joinery, and design-led detailing throughout.',
    descAr: 'مساحات مشطبة لتُعاش براحة، وليس لمجرد التسليم. من مرحلة الهيكل الخرساني وحتى الجاهزية الكاملة للسكن، نقدم تشطيبات داخلية للفلل بدقة عالية وأعمال نجارة وتفاصيل تصميمية متكاملة.',
    projects: [
      {
        img: 'images/residential/residential-1.jpg',
        titleEn: 'Villa Majlis & Dining Area Fit-Out',
        titleAr: 'تشطيب مجلس وصالة طعام فيلا',
        descEn: 'Turnkey dining and lounge finishing with concealed warm LED cove lighting, fluted wall cladding, and porcelain wood-tone flooring.',
        descAr: 'تشطيب متكامل لمجلس وصالة طعام بإضاءة مخفية دافئة وتجاليد جدارية وأرضيات عالية الدقة.'
      },
      {
        img: 'images/residential/residential-2.jpg',
        titleEn: 'Gypsum Ceiling & Chandelier Detailing',
        titleAr: 'أسقف جبسية وتفاصيل الثريات',
        descEn: 'Multi-level recessed gypsum ceiling with crown molding, balanced spotlights, and crystal chandelier structural support.',
        descAr: 'أسقف جبسية متعددة المستويات مع كرانيش وإضاءة سبوت لايت متوازنة وتأسيس للثريات.'
      },
      {
        img: 'images/residential/residential-3.jpg',
        titleEn: 'Feature Media Wall & Fluted Cladding',
        titleAr: 'جدار تلفاز وتجاليد خشبية',
        descEn: 'Custom floating TV console, dark metal vertical trims, decorative wall sconces, and integrated fluted panel detailing.',
        descAr: 'وحدة تلفاز معلقة وفواصل معدنية داكنة وإضاءة جدارية مع تجاليد شرائح متناسقة.'
      },
      {
        img: 'images/residential/residential-4.jpg',
        titleEn: 'Custom Joinery & Accent Mirror Wall',
        titleAr: 'نجارة مخصصة وجدار مرآة ديكورية',
        descEn: 'Extended floating cabinetry, fluted pillar detailing, and full-height bronze mirror accents for seamless residential flow.',
        descAr: 'خزائن معلقة ممتدة وعمود ديكوري مضلع ومرآة بارتفاع كامل بتشطيب متقن.'
      },
      {
        img: 'images/residential/residential-5.jpg',
        titleEn: 'Contemporary Majlis & Custom Cabinetry',
        titleAr: 'مجلس عصري وخزائن جدارية مخصصة',
        descEn: 'Complete interior execution including perimeter cove lighting, full-height matte cabinetry, and wall-mounted ambient fixtures.',
        descAr: 'تنفيذ داخلي متكامل يشمل الإضاءة المخفية المحيطية والخزائن الكاملة والإضاءة الجدارية.'
      },
      {
        img: 'images/residential/residential-6.jpg',
        titleEn: 'Classical Gypsum Niches & Pilasters',
        titleAr: 'تجاويف وأعمدة جبسية كلاسيكية',
        descEn: 'Symmetrical backlit gypsum display niches framed by fluted pilasters and classical cornice molding.',
        descAr: 'تجاويف عرض جبسية متماثلة بإضاءة داخلية تحيط بها أعمدة مضلعة وكرانيش كلاسيكية.'
      }
    ]
  },
  {
    id: 'facade',
    serviceGroup: 'service01',
    serviceOption: 'Facades',
    kickerEn: 'SERVICE 01 (CONTINUED)',
    kickerAr: 'الخدمة 01 (تابع)',
    titleEn: 'Facade',
    titleAr: 'الواجهات المعمارية',
    descEn: 'Structural stonework and column detailing through to finished, fully lit classical facades — full-scope execution from build to final lighting.',
    descAr: 'أعمال الحجر الإنشائي وتفاصيل الأعمدة وصولاً إلى واجهات كلاسيكية مكتملة ومضاءة بالكامل — تنفيذ شامل من البناء حتى الإضاءة النهائية.',
    projects: [
      {
        img: 'images/facades/facade-1.jpg',
        titleEn: 'Illuminated Classical Villa Facade',
        titleAr: 'واجهة فيلا كلاسيكية مضاءة ليلاً',
        descEn: 'Full-scope classical stonework facade featuring double-height columns, arched central rotunda, pediments, and architectural night lighting.',
        descAr: 'واجهة حجرية كلاسيكية متكاملة بأعمدة مزدوجة الارتفاع ومدخل مقوس وإضاءة ليلية معمارية.'
      },
      {
        img: 'images/facades/facade-2.jpg',
        titleEn: 'Grand Stone Entrance & Marble Steps',
        titleAr: 'مدخل حجري كلاسيكي ودرج رخامي',
        descEn: 'Precision-carved classical entrance surround with square pilasters, cornice entablature, and dark granite/marble steps.',
        descAr: 'إطار مدخل كلاسيكي منحوت بدقة مع أعمدة مربعة وتيجان ودرج خارجي من الرخام الداكن.'
      },
      {
        img: 'images/facades/facade-3.jpg',
        titleEn: 'Structural Stone Cladding Execution',
        titleAr: 'تنفيذ أعمال تكسية الحجر الإنشائي',
        descEn: 'Active site scaffolding and precision exterior stonework installation with strict safety and alignment control.',
        descAr: 'أعمال السقالات الميدانية وتثبيت الحجر الخارجي بدقة هندسية والتزام بمعايير السلامة.'
      },
      {
        img: 'images/facades/facade-4.jpg',
        titleEn: 'Classical Entrance Portico Construction',
        titleAr: 'إنشاء مظلة ومدخل أعمدة كلاسيكية',
        descEn: 'Structural concrete and stonework portico columns engineered to frame the main villa drop-off entrance.',
        descAr: 'أعمدة خرسانية وحجرية لمدخل الفيلا الرئيسي بتفاصيل معمارية متقنة.'
      },
      {
        img: 'images/facades/facade-5.jpg',
        titleEn: 'Completed Villa & Perimeter Wall Lighting',
        titleAr: 'واجهة فيلا وسور خارجي مكتمل الإضاءة',
        descEn: 'Finished residential exterior and perimeter boundary wall with coordinated linear LED and architectural uplighting.',
        descAr: 'تشطيب نهائي لواجهة فيلا وسور خارجي مع تنسيق الإضاءة الخطية وإضاءة الواجهات.'
      }
    ]
  },
  {
    id: 'infrastructure',
    serviceGroup: 'service02',
    serviceOption: 'Infrastructure',
    kickerEn: 'SERVICE 02',
    kickerAr: 'الخدمة 02',
    titleEn: 'Infrastructure',
    titleAr: 'مشاريع البنية التحتية',
    descEn: 'The groundwork that holds everything else up. From asphalt paving and road works to precast drainage and utility installations, we build the infrastructure that keeps communities and sites running.',
    descAr: 'الأساس الذي يقوم عليه كل شيء. من أعمال السفلتة ورصف الطرق إلى شبكات الصرف مسبقة الصب وتمديدات المرافق، نبني البنية التحتية التي تضمن كفاءة المجتمعات والمواقع.',
    projects: [
      {
        img: 'images/infrastructure/infrastructure-1.jpg',
        titleEn: 'Compound Internal Road Asphalt Paving',
        titleAr: 'سفلتة الطرق الداخلية للمجمعات',
        descEn: 'Smooth hot-mix asphalt paving and painted kerbstone alignment across newly developed residential compounds.',
        descAr: 'رصف الأسفلت الساخن وتنفيذ البردورات بدقة داخل المجمعات السكنية الجديدة.'
      },
      {
        img: 'images/infrastructure/infrastructure-2.jpg',
        titleEn: 'Heavy Compaction & Road Works',
        titleAr: 'أعمال الدمك الثقيل ورصف الطرق',
        descEn: 'Pneumatic roller compaction and surface grading ensuring long-term load durability and drainage slope accuracy.',
        descAr: 'دمك الطبقات الأسفلتية بالمداحل الثقيلة وضبط الميول لضمان المتانة وتصريف المياه.'
      },
      {
        img: 'images/infrastructure/infrastructure-3.jpg',
        titleEn: 'Finished Site Roadways & Access Lanes',
        titleAr: 'طرق وممرات مواقع مكتملة التشطيب',
        descEn: 'Completed wide-span asphalt surface linking residential plots, boundary walls, and utility access points.',
        descAr: 'تجهيز وتسليم مسطحات الأسفلت والممرات الرابطة بين الوحدات السكنية والمرافق.'
      },
      {
        img: 'images/infrastructure/infrastructure-4.jpg',
        titleEn: 'Asphalt Saw-Cutting & Utility Access',
        titleAr: 'قص الأسفلت وتمديدات المرافق',
        descEn: 'Precision road saw-cutting and excavation for underground service connections and municipal utility tie-ins.',
        descAr: 'أعمال القص الدقيق للأسفلت والحفر لتوصيلات المرافق الأرضية والخدمات.'
      },
      {
        img: 'images/infrastructure/infrastructure-5.jpg',
        titleEn: 'Precast Concrete Manhole Rings',
        titleAr: 'حلقات غرف التفتيش الخرسانية مسبقة الصب',
        descEn: 'Heavy-duty reinforced precast concrete rings supplied and staged for stormwater and foul drainage networks.',
        descAr: 'توريد وتجهيز حلقات غرف التفتيش الخرسانية المسلحة لشبكات الصرف وتصريف الأمطار.'
      },
      {
        img: 'images/infrastructure/infrastructure-6.jpg',
        titleEn: 'Underground Drainage & Attenuation Tanks',
        titleAr: 'خزانات التصريف وغرف الصرف الأرضية',
        descEn: 'Installation of wrapped precast drainage chambers and modular underground stormwater attenuation crates.',
        descAr: 'تركيب غرف الصرف المعزولة وخزانات تجميع وتصريف مياه الأمطار تحت الأرض.'
      }
    ]
  },
  {
    id: 'steel',
    serviceGroup: 'service03',
    serviceOption: 'Warehouse Steel Structures',
    kickerEn: 'SERVICE 03',
    kickerAr: 'الخدمة 03',
    titleEn: 'Steel Structures & Shading Solutions — Warehouse Steel Structures',
    titleAr: 'الهياكل المعدنية وحلول التظليل — هياكل المستودعات',
    descEn: 'Engineered to span, built to shade. From warehouse steel frames and mezzanine floors to custom-fabricated parking shades and canopies, we deliver structural and shading solutions for residential, commercial, and industrial sites.',
    descAr: 'مهندسة للبحور الواسعة ومصممة للحماية. من هياكل المستودعات الفولاذية وأسقف الميزانين إلى مظلات السيارات المخصصة، نقدم حلولاً إنشائية وتظليلية للمواقع السكنية والتجارية والصناعية.',
    projects: [
      {
        img: 'images/steel/steel-1.jpg',
        titleEn: 'Warehouse Steel Portal Frame & Fire MEP',
        titleAr: 'هيكل فولاذي لمستودع وشبكة الحريق',
        descEn: 'Wide-span structural I-beam portal frames with X-bracing, insulated sandwich panels, and red overhead firefighting piping.',
        descAr: 'هياكل فولاذية واسعة البحور مع ألواح الساندوتش بانل المعزولة وتنسيق شبكات إطفاء الحريق.'
      },
      {
        img: 'images/steel/steel-2.jpg',
        titleEn: 'Galvanized Steel Mezzanine Decking',
        titleAr: 'أسقف ميزانين معدنية مجلفنة',
        descEn: 'Corrugated galvanized steel deck flooring with structural guardrails and MEP conduit preparation for industrial logistics.',
        descAr: 'تركيب ألواح الصاج المجلفن المموج مع حواجز السلامة وتأسيس التمديدات للمستودعات.'
      },
      {
        img: 'images/steel/steel-3.jpg',
        titleEn: 'Steel Mezzanine & Office Enclosure Build',
        titleAr: 'ميزانين فولاذي وتنفيذ مكاتب داخلية',
        descEn: 'Multi-level steel-supported concrete mezzanine slab integrated with elevated warehouse office partitions.',
        descAr: 'إنشاء طابق ميزانين مدعوم بأعمدة فولاذية مع قواطع مكاتب علوية متكاملة داخل المستودع.'
      }
    ]
  },
  {
    id: 'shades',
    serviceGroup: 'service03',
    serviceOption: 'Parking Shades & Canopies',
    kickerEn: 'SERVICE 03 (CONTINUED)',
    kickerAr: 'الخدمة 03 (تابع)',
    titleEn: 'Parking Shades & Canopies',
    titleAr: 'مظلات السيارات والهياكل المشدودة',
    descEn: 'Custom steel and tensile-fabric carport structures — fabricated and installed for villas and residential compounds across Qatar.',
    descAr: 'هياكل مظلات سيارات مخصصة من الحديد والأقمشة المشدودة — يتم تصنيعها وتركيبها للفلل والمجمعات السكنية في جميع أنحاء قطر.',
    projects: [
      {
        img: 'images/shades/shades-1.jpg',
        titleEn: 'Arched Tensile-Fabric Carport Canopy',
        titleAr: 'مظلة سيارات مقوسة بقماش شد معماري',
        descEn: 'Heavy black structural steel columns with decorative laser-cut side trusses and UV-resistant architectural tensile membrane.',
        descAr: 'أعمدة فولاذية سوداء ثقيلة مع زخارف معدنية مقصوصة بالليزر وغشاء شد معماري مقاوم للشمس.'
      },
      {
        img: 'images/shades/shades-2.jpg',
        titleEn: 'Cantilever Villa Tensile Parking Shade',
        titleAr: 'مظلة سيارات كابولية للفلل',
        descEn: 'Clean wall-adjacent cantilever steel shading system with high-tension beige fabric tailored for Qatari residential plots.',
        descAr: 'مظلة كابولية جانبية بقماش شد عالي التحمل مصممة خصيصاً لمواقف الفلل السكنية في قطر.'
      },
      {
        img: 'images/shades/shades-3.jpg',
        titleEn: 'Curved Compound Multi-Bay Shade',
        titleAr: 'مظلة مقوسة متعددة المواقف',
        descEn: 'Continuous curved structural canopy with ribbed soffit cladding built for street-side and compound vehicle protection.',
        descAr: 'مظلة مقوسة متصلة بتكسية سفلية مضلعة لحماية المركبات أمام الفلل والمجمعات.'
      },
      {
        img: 'images/shades/shades-4.jpg',
        titleEn: 'White Powder-Coated Ribbed Carport',
        titleAr: 'مظلة سيارات فولاذية بيضاء مضلعة',
        descEn: 'Curved white powder-coated steel frame with insulated ribbed roof panels integrated cleanly along the villa boundary.',
        descAr: 'هيكل فولاذي مطلي باللون الأبيض مع ألواح سقف معزولة متكاملة مع سور الفيلا.'
      },
      {
        img: 'images/shades/shades-5.jpg',
        titleEn: 'Modern Wood-Soffit Structural Canopy',
        titleAr: 'مظلة حديثة بتكسية سفلية خشبية',
        descEn: 'Wide-span portal steel carport featuring dark wood-tone insulated soffit ceiling and transom architectural detailing.',
        descAr: 'مظلة سيارات واسعة البحور بسقف سفلي معزول بدرجة الخشب الداكن وتفاصيل معمارية عصرية.'
      },
      {
        img: 'images/shades/shades-6.jpg',
        titleEn: 'Custom Dark-Frame Courtyard Shade',
        titleAr: 'مظلة فناء بإطار معدني داكن مخصص',
        descEn: 'Precision-welded dark steel courtyard canopy with decorative corner brackets and smooth light-toned underside finishing.',
        descAr: 'مظلة فناء من الحديد الداكن الملحوم بدقة مع زوايا زخرفية وتشطيب سفلي أنيق.'
      }
    ]
  }
];
