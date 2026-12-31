export type Lang = "th" | "en";

export type ServiceItem = {
  id: string;
  index: string;
  category: "digital" | "energy";
  icon: "globe" | "shield" | "sun" | "zap" | "box";
  image: string;
  theme: "light" | "crimson" | "slate" | "rose";
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  summary: Record<Lang, string>;
  pills: Record<Lang, string[]>;
  deliverables: Record<Lang, string[]>;
  idealFor: Record<Lang, string>;
  metricLabel: Record<Lang, string>;
  metricValue: string;
};

export type ProjectItem = {
  id: string;
  category: "digital" | "energy";
  tag: Record<Lang, string>;
  metric: string;
  metricSub: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  image: string;
  link?: string;
};

export const siteContent = {
  brand: {
    name: "XO Develop",
    tagline: {
      th: "Digital Solutions • Solar Energy • Certified Electrical",
      en: "Digital Solutions • Solar Energy • Certified Electrical",
    },
    logo: "/images/XO-Develop.png",
    domain: "xodevelop.com",
    location: {
      th: "เลขที่ 73 หมู่ 7 ต.เนินทราย อ.เมือง จ.ตราด 23000 (ให้บริการตราด เกาะช้าง ภาคตะวันออก และออนไลน์)",
      en: "73 Moo 7, Noen Sai, Mueang Trat, Trat 23000 (Trat, Koh Chang, Eastern Thailand & Remote)",
    },
    phone: "092-697-1441",
    lineId: "@xodevelop",
    email: "xodevelop@gmail.com",
    coordinates: "12°15'19.98\"N 102°33'51.61\"E",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=12.25555,102.564336",
  },
  nav: {
    home: { th: "หน้าแรก", en: "Home" },
    services: { th: "บริการ", en: "Services" },
    workflow: { th: "ขั้นตอนงาน", en: "Process" },
    showcase: { th: "ผลงาน", en: "Showcase" },
    faq: { th: "คำถามที่พบบ่อย", en: "FAQ" },
    contact: { th: "ติดต่อเรา", en: "Contact" },
    cta: { th: "ปรึกษาฟรี โทร. 0926971441", en: "Free Consult · 0926971441" },
  },
  hero: {
    badge: {
      th: "XO Develop • ตราด เกาะช้าง & ภาคตะวันออก",
      en: "XO Develop • Trat, Koh Chang & Eastern Thailand",
    },
    titleDark: {
      th: "โซลาร์เซลล์ & งานไฟฟ้ามาตรฐาน",
      en: "Certified Solar & Electrical,",
    },
    titleMuted: {
      th: "ควบคู่เว็บไซต์และระบบดิจิทัลสำหรับธุรกิจ",
      en: "paired with modern business web systems.",
    },
    description: {
      th: "ครบจบในทีมเดียว — ทั้งงานติดตั้งโซลาร์เซลล์ชุดนอนนาเพื่อชาวสวน งานไฟฟ้าภายในอาคารระดับ 1 ในพื้นที่ตราด–ภาคตะวันออก และบริการออกแบบเว็บไซต์รีสอร์ท–ธุรกิจที่โหลดไว ปลอดภัย ดูแลง่าย",
      en: "Practical engineering and digital craft under one roof—field-ready off-grid solar and Level-1 certified electrical across Trat & Eastern Thailand, alongside fast, secure websites for resorts and local businesses.",
    },
    primaryCta: { th: "⚡ ดูบริการโซลาร์ & ไฟฟ้า", en: "⚡ Solar & Electrical" },
    secondaryCta: { th: "🌐 ดูบริการเว็บไซต์ & IT", en: "🌐 Web & Digital" },
    presenterLabel: {
      th: "ซัน (Sun) • ผู้ช่วยแนะนำบริการ",
      en: "Sun • Brand Presenter",
    },
    liveCard: {
      title: { th: "มาตรฐานการส่งมอบ XO", en: "XO Quality Standard" },
      subtitle: { th: "Koh Chang Resort & Solar", en: "Koh Chang Resort & Solar" },
      status: { th: "ผ่านการตรวจสอบ", en: "QA Verified" },
      checks: {
        th: [
          "เว็บไซต์โหลดไว ปลอดภัย ไร้ปัญหาปลั๊กอิน",
          "รองรับมือถือ & สลับภาษาไทย–อังกฤษได้ทันที",
          "ระบบไฟ & โซลาร์ทดสอบจ่ายโหลดจริง 100%",
        ],
        en: [
          "Fast, hardened architecture with zero plugin bloat",
          "Mobile-first responsive & instant TH / EN switching",
          "Electrical & solar systems load-tested prior to handover",
        ],
      },
    },
    trustStripLabel: {
      th: "ไว้วางใจโดยผู้ประกอบการและเจ้าของพื้นที่",
      en: "Trusted by businesses & landowners across",
    },
    trustChips: [
      { th: "รีสอร์ทเกาะช้าง", en: "Koh Chang Resorts" },
      { th: "สวนทุเรียน & เกษตร", en: "Orchards & Farms" },
      { th: "ร้านอาหาร & คาเฟ่", en: "Cafés & Dining" },
      { th: "บ้านพักอาศัย", en: "Private Residences" },
    ],
  },
  servicesSection: {
    eyebrow: { th: "OUR SERVICES", en: "OUR SERVICES" },
    titleDark: {
      th: "บริการครบวงจรจากทีมมืออาชีพ",
      en: "Specialized engineering & digital craft,",
    },
    titleMuted: {
      th: "ทั้งงานพลังงานและระบบดิจิทัล",
      en: "built for real-world reliability.",
    },
    divisionTabs: [
      { id: "energy", label: { th: "⚡ โซลาร์เซลล์ & งานไฟฟ้า", en: "⚡ Solar & Electrical" } },
      { id: "digital", label: { th: "🌐 เว็บไซต์ & ระบบดิจิทัล", en: "🌐 Web & Digital" } },
      { id: "all", label: { th: "บริการทั้งหมด", en: "All Services" } },
    ],
    viewDetails: { th: "ดูขอบเขตงานทั้งหมด", en: "Explore Service Scope" },
    items: [
      {
        id: "web-resort",
        index: "01",
        category: "digital",
        icon: "globe",
        image: "/images/service-web.jpg",
        theme: "light",
        tag: { th: "01 · WEB & RESORT", en: "01 · WEB & RESORT" },
        title: {
          th: "เว็บไซต์ธุรกิจ & รีสอร์ท (เกาะช้าง)",
          en: "Business & Resort Websites",
        },
        subtitle: {
          th: "เร็ว ปลอดภัย รองรับมือถือ 2 ภาษา",
          en: "Fast, Secure, Mobile-First & Bilingual",
        },
        summary: {
          th: "ออกแบบและพัฒนาเว็บไซต์สำหรับรีสอร์ท โรงแรม ร้านอาหาร และธุรกิจท้องถิ่น โหลดไวบน 4G/5G ไม่มีปัญหาปลั๊กอินโดนแฮ็ก และประหยัดค่า Hosting",
          en: "Modern, fast-loading websites for resorts, hospitality, and local businesses—hardened against plugin hacks and optimized for shared hosting.",
        },
        pills: {
          th: ["รองรับ 2 ภาษา TH/EN", "Static + PHP API", "PageSpeed สูง", "SEO พื้นฐาน"],
          en: ["Bilingual TH/EN", "Static + PHP API", "High PageSpeed", "Clean SEO"],
        },
        deliverables: {
          th: [
            "ดีไซน์พรีเมียม รองรับมือถือและแท็บเล็ต 100%",
            "ระบบสลับภาษา ไทย / อังกฤษ สำหรับรับนักท่องเที่ยวต่างชาติ",
            "ฟอร์มสอบถาม / จองห้องพักที่เชื่อมต่อ MySQL อย่างปลอดภัย",
            "วางบน Shared Hosting เดิมของลูกค้าได้ ไม่ต้องเช่า VPS แพง",
          ],
          en: [
            "Premium responsive design across mobile & desktop",
            "Instant TH / EN switcher for international guests",
            "Secure inquiry & booking forms connected to MySQL",
            "Deploys cleanly on affordable shared hosting",
          ],
        },
        idealFor: {
          th: "รีสอร์ทในเกาะช้าง โรงแรมบูติก ร้านอาหาร และธุรกิจที่ต้องการเว็บไซต์ภาพลักษณ์มืออาชีพ",
          en: "Koh Chang resorts, boutique hotels, restaurants, and local businesses.",
        },
        metricLabel: { th: "PageSpeed เป้าหมาย", en: "Target PageSpeed" },
        metricValue: "98/100",
      },
      {
        id: "qa-pmo-support",
        index: "02",
        category: "digital",
        icon: "shield",
        image: "/images/service-web.jpg",
        theme: "crimson",
        tag: { th: "02 · QA, PMO & SUPPORT", en: "02 · QA, PMO & SUPPORT" },
        title: {
          th: "วางระบบ ตรวจสอบคุณภาพ & ดูแล IT",
          en: "IT Consulting, QA & Support",
        },
        subtitle: {
          th: "วางแผนโปรเจกต์ • ตรวจรับงาน • แก้ปัญหา",
          en: "Planning • Quality Assurance • Tech Support",
        },
        summary: {
          th: "ช่วยวางขอบเขตงานไอที ตรวจรับงานระบบก่อนขึ้นใช้งานจริง (QA) และดูแลแก้ไขปัญหาหน้างาน ทั้งเว็บไซต์และระบบสำนักงาน",
          en: "Structured project scoping, pre-launch QA verification, and responsive IT troubleshooting for web systems and office setups.",
        },
        pills: {
          th: ["Requirement Scope", "QA Checklist", "Tech Support", "IT Consulting"],
          en: ["Requirement Scope", "QA Checklist", "Tech Support", "IT Consulting"],
        },
        deliverables: {
          th: [
            "จัดทำขอบเขตงาน (Scope) และแผนโปรเจกต์ที่ชัดเจน เพื่อสื่อสารกับทีมพัฒนาและผู้รับเหมาได้อย่างตรงจุด",
            "ทดสอบระบบ ตรวจบั๊ก และตรวจสอบความปลอดภัยก่อนส่งมอบ (QA)",
            "ดูแลแก้ปัญหาเว็บไซต์ ระบบคอมพิวเตอร์ และอุปกรณ์สำนักงาน",
            "ให้คำปรึกษาการเลือกใช้อุปกรณ์ไอทีและระบบเครือข่ายที่เหมาะกับธุรกิจ",
          ],
          en: [
            "Clear requirement scoping and milestone tracking",
            "Pre-launch QA, usability, and security verification",
            "Ongoing technical support for web systems and office IT",
            "Practical consulting on IT hardware and office/resort network setups",
          ],
        },
        idealFor: {
          th: "ผู้ประกอบการที่ต้องการคนช่วยคุมคุณภาพงานไอที ตรวจรับงาน หรือผู้ดูแลระบบที่ไว้ใจได้",
          en: "Business owners needing reliable IT oversight, QA verification, or tech support.",
        },
        metricLabel: { th: "ตรวจเช็กก่อนส่งมอบ", en: "Pre-launch QA" },
        metricValue: "100%",
      },
      {
        id: "solar-offgrid",
        index: "03",
        category: "energy",
        icon: "sun",
        image: "/images/service-solar.jpg",
        theme: "slate",
        tag: { th: "03 · SOLAR OFF-GRID", en: "03 · SOLAR OFF-GRID" },
        title: {
          th: "โซลาร์เซลล์ & ชุดนอนนาเพื่อชาวสวน",
          en: "Solar Cell & Off-Grid Orchard Kits",
        },
        subtitle: {
          th: "พลังงานสะอาด สำหรับบ้านสวนและรีสอร์ท",
          en: "Clean Off-Grid & Backup Power",
        },
        summary: {
          th: "คำนวณโหลดและประกอบชุดโซลาร์เซลล์แบบ Off-Grid / ชุดนอนนา พร้อมอุปกรณ์ป้องกันครบชุด ใช้งานจริงในสวนทุเรียนและพื้นที่ห่างไกล",
          en: "Load-sized off-grid solar kits and backup power boxes with full DC/AC protection, field-tested in orchards and remote sites.",
        },
        pills: {
          th: ["คำนวณโหลดจริง", "ชุดนอนนาพร้อมใช้", "เบรกเกอร์ DC/AC", "กันไฟกระชาก"],
          en: ["Load Sizing", "Portable Power Box", "DC/AC Breakers", "Surge Protection"],
        },
        deliverables: {
          th: [
            "คำนวณขนาดแผง อินเวอร์เตอร์ และแบตเตอรี่ให้ตรงกับการใช้งานจริง",
            "ประกอบตู้ชุดนอนนาพร้อมเบรกเกอร์ DC/AC และกันฟ้าผ่า/ไฟกระชาก",
            "เดินสายเป็นระเบียบ ทดสอบจ่ายโหลดจริงก่อนส่งมอบ",
            "แนะนำวิธีดูแลแบตเตอรี่เพื่อยืดอายุการใช้งาน",
          ],
          en: [
            "Accurate sizing for panels, inverters, and batteries",
            "Cleanly wired power boxes with DC/AC breakers and surge arresters",
            "Tidy conduit routing and full load testing prior to handover",
            "Practical maintenance guidance for battery longevity",
          ],
        },
        idealFor: {
          th: "สวนทุเรียน/บ้านสวน, แคมป์ปิ้ง, รีสอร์ทพื้นที่ห่างไกล, หรือบ้านที่ต้องการระบบไฟสำรอง",
          en: "Durian orchards, farm cabins, eco-resorts, and backup power setups.",
        },
        metricLabel: { th: "ทดสอบโหลดจริง", en: "Load Verified" },
        metricValue: "24/7",
      },
      {
        id: "electrical-building",
        index: "04",
        category: "energy",
        icon: "zap",
        image: "/images/service-electrical.jpg",
        theme: "rose",
        tag: { th: "04 · CERTIFIED ELECTRICAL", en: "04 · CERTIFIED ELECTRICAL" },
        title: {
          th: "งานไฟฟ้าภายในอาคาร (ระดับ 1)",
          en: "Certified Building Electrical",
        },
        subtitle: {
          th: "ตู้ Consumer • รีโนเวทระบบไฟ • มาตรฐานปลอดภัย",
          en: "Consumer Units • Rewiring • Safety Upgrades",
        },
        summary: {
          th: "รีโนเวทระบบไฟฟ้าอาคารเก่า เปลี่ยนตู้ Consumer Unit พร้อมกันดูด RCBO และจัดระเบียบวงจรโดยช่างไฟฟ้าภายในอาคารที่ได้รับใบรับรองระดับ 1",
          en: "Certified Level-1 building electrical upgrades, RCBO consumer unit installations, and safe rewiring for older buildings and shops.",
        },
        pills: {
          th: ["ช่างไฟระดับ 1", "ตู้ Consumer + RCBO", "แยกวงจรชัดเจน", "วัดค่ามาตรฐาน"],
          en: ["Level-1 Certified", "RCBO Protection", "Labeled Circuits", "Meter Tested"],
        },
        deliverables: {
          th: [
            "เปลี่ยนและจัดระเบียบตู้ Consumer Unit พร้อมอุปกรณ์ตัดไฟรั่ว (RCBO)",
            "รีโนเวทสายไฟเก่าที่เสื่อมสภาพให้รองรับโหลดเครื่องใช้ไฟฟ้าสมัยใหม่",
            "แยกวงจรแสงสว่าง ปลั๊ก และแอร์อย่างชัดเจน พร้อมป้ายกำกับทุกเบรกเกอร์",
            "ตรวจวัดกราวด์และทดสอบความปลอดภัยด้วยเครื่องมือวัดมาตรฐาน",
          ],
          en: [
            "Consumer unit upgrades with RCBO earth-leakage protection",
            "Safe rewiring for aging residences and commercial shops",
            "Clear circuit separation and breaker labeling",
            "Grounding and safety verification with calibrated meters",
          ],
        },
        idealFor: {
          th: "บ้านพักอาศัยเก่า ร้านอาหาร/คาเฟ่ และห้องพักรีสอร์ทที่ต้องการอัปเกรดความปลอดภัย",
          en: "Older residences, restaurants, cafés, and resort rooms upgrading electrical safety.",
        },
        metricLabel: { th: "มาตรฐานช่างไฟ", en: "Certification" },
        metricValue: "Lv.1",
      },
      {
        id: "3d-printing",
        index: "05",
        category: "digital",
        icon: "box",
        image: "/images/service-3dprint.jpg",
        theme: "light",
        tag: { th: "05 · 3D PRINTING & PROTOTYPES", en: "05 · 3D PRINTING & PROTOTYPES" },
        title: {
          th: "งานพิมพ์ 3 มิติ (3D Printing)",
          en: "3D Printing & Prototyping",
        },
        subtitle: {
          th: "Bambu Lab & Creality • พิมพ์จากไฟล์โมเดล & AI Model",
          en: "Bambu Lab & Creality • STL/3MF & AI Models",
        },
        summary: {
          th: "บริการพิมพ์ชิ้นงาน 3 มิติ ชิ้นส่วนอะไหล่ กล่องใส่อุปกรณ์ หรือโมเดลต้นแบบจากไฟล์ STL/3MF หรือโมเดลที่สร้างด้วย AI ด้วยเครื่องพิมพ์ความละเอียดสูง",
          en: "High-precision 3D printing for functional enclosures, spare parts, and prototypes from existing STL/3MF files or AI-generated models.",
        },
        pills: {
          th: ["Bambu Lab / Creality", "พิมพ์จากไฟล์ STL/3MF", "AI-Generated Model", "ชิ้นส่วนต้นแบบ"],
          en: ["Bambu Lab / Creality", "STL / 3MF Ready", "AI-Generated Models", "Rapid Prototypes"],
        },
        deliverables: {
          th: [
            "พิมพ์ชิ้นงานจากไฟล์โมเดลของลูกค้า (STL / 3MF / OBJ) ด้วยเครื่อง Bambu Lab & Creality",
            "ช่วยสร้างและปรับขนาดโมเดลเบื้องต้นด้วยเครื่องมือ AI ก่อนสั่งพิมพ์",
            "ผลิตกล่องใส่วงจรไฟฟ้า/โซลาร์ ขายึดอุปกรณ์ และชิ้นส่วนทดลองใช้งานจริง",
            "ให้คำปรึกษาเรื่องวัสดุและความละเอียดที่เหมาะสมก่อนเริ่มพิมพ์ทุกชิ้นงาน",
          ],
          en: [
            "Precision printing from client STL / 3MF / OBJ files on Bambu Lab & Creality printers",
            "AI-assisted model generation and sizing prior to printing",
            "Custom sensor/electrical enclosures, mounting brackets, and functional test parts",
            "Material and resolution guidance before every print so parts fit your real-world use",
          ],
        },
        idealFor: {
          th: "งานต้นแบบ, กล่องใส่อุปกรณ์ IoT/โซลาร์, อะไหล่ขนาดเล็ก, และโมเดลพรีเซนต์งาน",
          en: "Prototypes, IoT/solar enclosures, small brackets, and presentation models.",
        },
        metricLabel: { th: "เครื่องพิมพ์ที่ใช้", en: "Printers" },
        metricValue: "3D",
      },
    ] as ServiceItem[],
  },
  workflowSection: {
    eyebrow: { th: "HOW WE WORK", en: "HOW WE WORK" },
    titleDark: {
      th: "ขั้นตอนการทำงานที่เป็นระบบ",
      en: "Watch one project run,",
    },
    titleMuted: {
      th: "ตรวจสอบได้ตั้งแต่ต้นจนส่งมอบ",
      en: "from brief to verified handover.",
    },
    tabs: [
      {
        id: "web",
        label: { th: "เว็บไซต์รีสอร์ท & ธุรกิจ", en: "Resort & Business Web" },
        steps: {
          th: [
            { title: "01. รับโจทย์", desc: "สรุปเป้าหมาย & กลุ่มลูกค้า" },
            { title: "02. Mockup", desc: "ออกแบบหน้าตาให้ดูก่อน" },
            { title: "03. พัฒนา", desc: "Next.js + PHP API ปลอดภัย" },
            { title: "04. QA Test", desc: "ทดสอบมือถือ ความเร็ว & ความปลอดภัย" },
            { title: "05. ส่งมอบ", desc: "ขึ้น Hosting จริง พร้อมคู่มือ" },
          ],
          en: [
            { title: "01. Brief", desc: "Define goals & target guests" },
            { title: "02. Mockup", desc: "Interactive preview first" },
            { title: "03. Build", desc: "Next.js + hardened PHP API" },
            { title: "04. QA Gate", desc: "Mobile, speed & security checks" },
            { title: "05. Launch", desc: "Deploy to hosting & handover guide" },
          ],
        },
        telemetry: [
          { label: { th: "ระยะเวลา Mockup", en: "MOCKUP TURNAROUND" }, value: "2–3 Days" },
          { label: { th: "ความปลอดภัย", en: "SECURITY" }, value: "PDO + .htaccess" },
          { label: { th: "Hosting & Domain*", en: "HOSTING & DOMAIN*" }, value: "Shared / Vercel*" },
        ],
        telemetryNote: {
          th: "* ไม่รวมค่าจดโดเมนเนม และค่า Hosting ขึ้นอยู่กับแผนที่ลูกค้าเลือก (ใช้ Shared Hosting เดิมได้ หรือใช้ Vercel แผนฟรีสำหรับเว็บทั่วไปตามเงื่อนไขผู้ให้บริการ)",
          en: "* Excludes domain registration; hosting cost depends on your chosen plan (works on existing shared hosting or Vercel's free tier subject to provider terms).",
        },
      },
      {
        id: "solar",
        label: { th: "โซลาร์เซลล์ & ชุดนอนนาเพื่อชาวสวน", en: "Solar & Off-Grid Orchard Kit" },
        steps: {
          th: [
            { title: "01. คำนวณโหลด", desc: "เช็กเครื่องใช้ไฟฟ้า & ชั่วโมงใช้" },
            { title: "02. จัดสเปก", desc: "เลือกแผง อินเวอร์เตอร์ แบต" },
            { title: "03. ประกอบตู้", desc: "ใส่เบรกเกอร์ DC/AC & กันกระชาก" },
            { title: "04. ทดสอบโหลด", desc: "รันทดสอบจริงก่อนส่งมอบ" },
            { title: "05. ติดตั้ง", desc: "พร้อมแนะนำวิธีดูแลรักษา" },
          ],
          en: [
            { title: "01. Load Audit", desc: "Calculate wattage & hours" },
            { title: "02. Spec", desc: "Match panels, inverter & battery" },
            { title: "03. Assemble", desc: "Wire DC/AC breakers & surge protection" },
            { title: "04. Load Test", desc: "Verify real output stability" },
            { title: "05. Handover", desc: "Install & maintenance guide" },
          ],
        },
        telemetry: [
          { label: { th: "ระบบป้องกัน", en: "PROTECTION" }, value: "DC + AC + Surge" },
          { label: { th: "เหมาะกับ", en: "IDEAL FOR" }, value: "Farm / Resort" },
          { label: { th: "ทดสอบก่อนส่ง", en: "PRE-DELIVERY TEST" }, value: "100% Load" },
        ],
      },
      {
        id: "electrical",
        label: { th: "งานไฟฟ้าภายในอาคาร", en: "Building Electrical" },
        steps: {
          th: [
            { title: "01. สำรวจหน้างาน", desc: "ตรวจสายเก่า & จุดเสี่ยง" },
            { title: "02. วางวงจร", desc: "ออกแบบตู้ Consumer & คุมงบ" },
            { title: "03. เดินสาย/ติดตั้ง", desc: "เข้าหัวสายเรียบร้อย แยกวงจร" },
            { title: "04. วัดค่าปลอดภัย", desc: "ทดสอบกราวด์ & ระบบกันดูด RCBO" },
            { title: "05. ส่งมอบ", desc: "ติดป้ายกำกับทุกเบรกเกอร์" },
          ],
          en: [
            { title: "01. Inspect", desc: "Audit legacy wiring & risks" },
            { title: "02. Plan", desc: "Design consumer unit & budget" },
            { title: "03. Install", desc: "Clean routing & circuit split" },
            { title: "04. Meter Test", desc: "Verify ground & RCBO trip" },
            { title: "05. Label", desc: "Clear breaker directory" },
          ],
        },
        telemetry: [
          { label: { th: "ใบรับรอง", en: "CERTIFICATION" }, value: "Level 1" },
          { label: { th: "ระบบตัดไฟ", en: "SAFETY" }, value: "RCBO / Ground" },
          { label: { th: "ความโปร่งใส", en: "BUDGET" }, value: "Itemized" },
        ],
      },
    ],
  },
  bentoSection: {
    eyebrow: { th: "MEASURED IMPACT", en: "MEASURED IMPACT" },
    titleDark: {
      th: "ความแตกต่างที่สัมผัสได้จริง",
      en: "Measurable upgrades,",
    },
    titleMuted: {
      th: "ทั้งความเสถียรของระบบไฟและความเร็วของเว็บไซต์",
      en: "from field power to page speed.",
    },
    beforeLabel: { th: "ระบบเดิม / ทั่วไป", en: "Legacy Setup" },
    afterLabel: { th: "มาตรฐาน XO Develop", en: "With XO Develop" },
    energyCards: [
      {
        label: { th: "กำลังไฟชุดนอนนา", en: "Off-Grid Inverter Output" },
        before: "No Power",
        after: "5000W",
        note: {
          th: "Pure Sine Wave + MPPT พร้อมเบรกเกอร์ DC/AC ครบชุด ยกไปใช้งานในสวนได้ทันที",
          en: "Pure Sine Wave + MPPT with full DC/AC breakers, ready for orchard deployment",
        },
      },
      {
        label: { th: "ความปลอดภัยระบบไฟ", en: "Electrical Safety" },
        before: "Old Fuse",
        after: "RCBO Lv.1",
        note: {
          th: "อัปเกรดตู้ Consumer แยกวงจรชัดเจน พร้อมอุปกรณ์ตัดไฟรั่วอัตโนมัติ",
          en: "Modern consumer unit with labeled circuits and automatic RCBO protection",
        },
      },
      {
        label: { th: "การป้องกันไฟกระชาก", en: "Surge Protection" },
        before: "Unprotected",
        after: "DC SPD",
        note: {
          th: "ติดตั้ง Surge Protection ป้องกันฟ้าผ่าและไฟกระชากสำหรับอุปกรณ์หน้างาน",
          en: "Dedicated DC/AC surge arresters protecting sensitive field equipment",
        },
      },
      {
        label: { th: "ความต่อเนื่องพลังงาน", en: "Power Availability" },
        before: "Grid Only",
        after: "24/7 Solar",
        note: {
          th: "มีระบบโซลาร์เซลล์สำรองไฟ หมดกังวลเรื่องไฟดับในบ้านสวนและรีสอร์ทห่างไกล",
          en: "Dependable off-grid solar backup for orchards and remote stays",
        },
      },
    ],
    digitalCards: [
      {
        label: { th: "ความเร็วเปิดเว็บ (มือถือ)", en: "Mobile Page Load" },
        before: "4.8 s",
        after: "0.9 s",
        note: {
          th: "เปิดหน้าเว็บได้ทันทีบนมือถือ 4G/5G ลูกค้าไม่ต้องรอโหลดนาน",
          en: "Instant mobile loading on 4G/5G without sluggish database queries",
        },
      },
      {
        label: { th: "ความเสี่ยงช่องโหว่เว็บ", en: "Plugin Attack Surface" },
        before: "High",
        after: "0 Plugins",
        note: {
          th: "ไร้ปลั๊กอินส่วนเกินที่เสี่ยงโดนแฮ็ก มั่นใจได้ตลอดปี",
          en: "Zero third-party plugins or exposed admin login paths to exploit",
        },
      },
      {
        label: { th: "รองรับลูกค้าต่างชาติ", en: "Bilingual Support" },
        before: "TH Only",
        after: "TH / EN",
        note: {
          th: "สลับภาษาไทย–อังกฤษได้ทันที ช่วยปิดการจองจากนักท่องเที่ยวต่างชาติ",
          en: "Instant Thai/English switching tailored for Koh Chang hospitality",
        },
      },
      {
        label: { th: "ความพร้อมก่อนเปิดใช้งาน", en: "Pre-Launch Quality" },
        before: "Ad-hoc",
        after: "100% QA",
        note: {
          th: "ทดสอบการแสดงผลมือถือ ความเร็ว และความปลอดภัยครบถ้วนก่อนส่งมอบ",
          en: "Full mobile, speed, and security verification prior to launch",
        },
      },
    ],
  },
  durilandSection: {
    eyebrow: { th: "FEATURED CASE STUDY · DURILAND.COM", en: "FEATURED CASE STUDY · DURILAND.COM" },
    titleDark: {
      th: "จากปัญหาหน้าสวนทุเรียนจริง",
      en: "From real orchard challenges",
    },
    titleMuted: {
      th: "สู่ระบบจัดการออนไลน์ Duriland.com",
      en: "to the live Duriland.com platform.",
    },
    description: {
      th: "ระบบจัดการสวนทุเรียนออนไลน์ที่พัฒนาขึ้นจากประสบการณ์หน้าสวนจริง ช่วยให้เจ้าของสวนติดตามข้อมูลรายต้น รอบการดูแล และต้นทุนได้ครบในที่เดียว",
      en: "A live orchard management platform born from real field experience—helping growers track every tree, care cycle, and seasonal cost in one place.",
    },
    visitCta: { th: "เยี่ยมชม Duriland.com", en: "Visit Duriland.com" },
    cards: [
      {
        chapter: "01",
        tag: { th: "CHAPTER 01 · ORCHARD RECORDS", en: "CHAPTER 01 · ORCHARD RECORDS" },
        theme: "white",
        title: {
          th: "เก็บข้อมูลแปลงและต้นทุเรียนอย่างเป็นระบบ",
          en: "Structured Plot & Tree Registry",
        },
        story: {
          th: "ปัญหาเดิมของการทำสวนคือจดบันทึกใส่สมุดหรือจำเอาเอง ทำให้ตามประวัติย้อนหลังยาก — Duriland เริ่มต้นจากการจัดโครงสร้างข้อมูลแปลง พันธุ์ทุเรียน และสถานะรายต้นให้อยู่ในระบบเดียว",
          en: "Paper notebooks get lost and memory fades. Duriland starts by organizing orchard plots, durian varieties, and tree-level history in one structured system.",
        },
        pills: {
          th: ["แยกโซน/แปลงชัดเจน", "บันทึกสายพันธุ์ & อายุต้น", "ค้นหาประวัติย้อนหลังได้"],
          en: ["Plot & Zone Mapping", "Variety & Tree Age", "Instant History Lookup"],
        },
        mockStatLabel: { th: "การจัดการข้อมูล", en: "DATA STRUCTURE" },
        mockStatValue: "Plot → Tree",
      },
      {
        chapter: "02",
        tag: { th: "CHAPTER 02 · FIELD OPERATIONS", en: "CHAPTER 02 · FIELD OPERATIONS" },
        theme: "emerald",
        title: {
          th: "ติดตามรอบการใส่ปุ๋ย รดน้ำ และดูแลผลผลิต",
          en: "Care, Fertilizer & Harvest Tracking",
        },
        story: {
          th: "ทุเรียนต้องการความสม่ำเสมอในแต่ละช่วงวัย ระบบช่วยบันทึกกิจกรรมหน้างาน รอบการให้ปุ๋ย–พ่นยา และแจ้งเตือนงานที่ต้องทำ เพื่อไม่ให้พลาดช่วงสำคัญของฤดูกาล",
          en: "Durian care depends on timing. Log field activities, fertilizer and spray cycles, and upcoming tasks so critical seasonal windows are never missed.",
        },
        pills: {
          th: ["บันทึกกิจกรรมหน้าสวน", "ติดตามรอบการดูแล", "ลดความผิดพลาดซ้ำซ้อน"],
          en: ["Field Activity Logs", "Cycle Tracking", "Fewer Missed Tasks"],
        },
        mockStatLabel: { th: "การทำงานหน้าสวน", en: "FIELD WORKFLOW" },
        mockStatValue: "100% Tracked",
      },
      {
        chapter: "03",
        tag: { th: "CHAPTER 03 · MOBILE & OFF-GRID READY", en: "CHAPTER 03 · MOBILE & OFF-GRID READY" },
        theme: "crimson",
        title: {
          th: "ออกแบบเพื่อใช้งานจริงกลางสวนผ่านมือถือ",
          en: "Built for Mobile Use in the Orchard",
        },
        story: {
          th: "หน้าจอถูกออกแบบด้วยแนวคิด Mobile-First ให้เปิดกรอกข้อมูลกลางสวนได้ไวแม้สัญญาณอินเทอร์เน็ตอ่อน และทำงานร่วมกับระบบไฟโซลาร์เซลล์ชุดนอนนาในสวนได้ลงตัว",
          en: "Designed mobile-first for fast input out in the orchard even on weak rural connections, complementing off-grid solar setups on-site.",
        },
        pills: {
          th: ["เปิดไวบนมือถือ", "กรอกข้อมูลง่ายกลางสวน", "รองรับการใช้งานหน้างานจริง"],
          en: ["Fast Mobile UI", "Quick Field Entry", "Real-World Ready"],
        },
        mockStatLabel: { th: "ประสบการณ์ผู้ใช้", en: "MOBILE UX" },
        mockStatValue: "Mobile-First",
      },
      {
        chapter: "04",
        tag: { th: "CHAPTER 04 · OWNER INSIGHTS", en: "CHAPTER 04 · OWNER INSIGHTS" },
        theme: "indigo",
        title: {
          th: "สรุปต้นทุนและภาพรวมให้เจ้าของสวนตัดสินใจแม่นยำ",
          en: "Cost & Yield Overview for Owners",
        },
        story: {
          th: "เมื่อข้อมูลหน้างานถูกเก็บอย่างต่อเนื่อง เจ้าของสวนสามารถดูภาพรวมค่าใช้จ่าย สถานะงาน และผลผลิตในแต่ละรอบได้ทันที — นี่คือตัวอย่างวิธีคิดแบบ QA/PMO ที่เรานำมาสร้างระบบให้ลูกค้า",
          en: "With consistent field logs, orchard owners see costs, task progress, and harvest summaries at a glance—reflecting the same QA/PMO discipline we bring to client projects.",
        },
        pills: {
          th: ["สรุปต้นทุนต่อรอบ", "Dashboard ภาพรวม", "ออนไลน์ใช้งานจริงแล้ว"],
          en: ["Cycle Cost Summary", "Owner Dashboard", "Live in Production"],
        },
        mockStatLabel: { th: "สถานะระบบ", en: "LIVE STATUS" },
        mockStatValue: "duriland.com",
      },
    ],
  },
  showcaseSection: {
    eyebrow: { th: "CASE STUDIES & PROTOTYPES", en: "CASE STUDIES & PROTOTYPES" },
    titleDark: {
      th: "ผลงานและต้นแบบที่ใช้งานจริง",
      en: "Results you can see",
    },
    titleMuted: {
      th: "ทั้งงานดิจิทัลและงานหน้างาน",
      en: "across web & field work.",
    },
    items: [
      {
        id: "proj-resort-template",
        category: "digital",
        tag: { th: "Koh Chang Web Template", en: "Koh Chang Web Template" },
        metric: "0.9s",
        metricSub: { th: "โหลดไวบนมือถือ 2 ภาษา", en: "Fast Bilingual Mobile Load" },
        title: {
          th: "ต้นแบบเว็บไซต์รีสอร์ท & ธุรกิจท่องเที่ยว (เกาะช้าง)",
          en: "Koh Chang Resort & Hospitality Web Template",
        },
        description: {
          th: "โครงสร้างเว็บไซต์ 2 ภาษา โหลดเร็วบนมือถือ พร้อมระบบฟอร์มสอบถามห้องพักที่ปลอดภัยและประหยัดค่า Hosting",
          en: "Bilingual, mobile-optimized static web architecture with secure inquiry forms built for cost-effective hosting.",
        },
        highlights: {
          th: [
            "รองรับภาษาไทย / อังกฤษ สลับได้ทันที",
            "ไม่มีช่องโหว่จาก Plugin WordPress",
            "เชื่อมต่อฟอร์มสอบถามเข้า MySQL ผ่าน API ที่ปลอดภัย",
          ],
          en: [
            "Instant TH / EN language switching",
            "Zero WordPress plugin vulnerabilities",
            "Hardened form submission to MySQL via isolated API",
          ],
        },
        image: "/images/service-web.jpg",
      },
      {
        id: "proj-duriland",
        category: "digital",
        tag: { th: "Live Web App", en: "Live Web App" },
        metric: "Live",
        metricSub: { th: "ออนไลน์ใช้งานจริง (duriland.com)", en: "Online in Production" },
        title: {
          th: "ผู้ช่วยเกษตรกรยุคใหม่ จัดการและบริหารสวนอย่างมืออาชีพ (Duriland)",
          en: "Modern Orchard Assistant for Professional Farm Management (Duriland)",
        },
        description: {
          th: "เว็บแอปพลิเคชันสำหรับบันทึกและติดตามข้อมูลการดูแลสวนทุเรียนออนไลน์ พัฒนาและเปิดใช้งานจริง",
          en: "Live online web application for tracking and managing durian orchard operations.",
        },
        highlights: {
          th: [
            "พัฒนาด้วย Next.js โหลดไว ใช้งานผ่านมือถือในสวนได้สะดวก",
            "ออกแบบโครงสร้างข้อมูลให้ใช้งานง่ายสำหรับเกษตรกร",
          ],
          en: [
            "Built with modern Next.js for mobile field use",
            "Streamlined data entry tailored for orchard workflows",
          ],
        },
        image: "/images/hero-sun.jpg",
        link: "https://duriland.com",
      },
      {
        id: "proj-solar-kit",
        category: "energy",
        tag: { th: "Solar Off-Grid", en: "Solar Off-Grid" },
        metric: "Off-Grid",
        metricSub: { th: "ประกอบและทดสอบใช้งานจริง", en: "Field-Tested Power Kit" },
        title: {
          th: "ชุดนอนนา & ระบบโซลาร์เซลล์ใช้งานจริง",
          en: "Custom Off-Grid Solar & Portable Power Box",
        },
        description: {
          th: "ประกอบและทดสอบระบบโซลาร์เซลล์แบบพึ่งพาตนเองสำหรับพื้นที่สวนและระบบไฟสำรอง",
          en: "Engineered and field-tested off-grid solar kit for agricultural plots and backup power.",
        },
        highlights: {
          th: [
            "ติดตั้งอุปกรณ์ป้องกันครบชุด (DC/AC Breaker & Surge)",
            "เดินสายเป็นระเบียบ ตรวจสอบแรงดันและโหลดจริง",
          ],
          en: [
            "Full DC/AC breaker and surge protection",
            "Tidy wiring and verified real-world load testing",
          ],
        },
        image: "/images/service-solar.jpg",
      },
      {
        id: "proj-electrical-renovation",
        category: "energy",
        tag: { th: "Electrical Safety", en: "Electrical Safety" },
        metric: "Lv.1",
        metricSub: { th: "มาตรฐานช่างไฟฟ้าภายในอาคาร", en: "Certified Safety Standard" },
        title: {
          th: "รีโนเวทระบบไฟฟ้าและตู้ Consumer ตามมาตรฐาน",
          en: "Building Electrical & Consumer Unit Upgrade",
        },
        description: {
          th: "ปรับปรุงระบบไฟฟ้าอาคารเก่าและร้านอาหาร เปลี่ยนสู่ตู้ Consumer ที่ปลอดภัยภายใต้งบประมาณที่เหมาะสม",
          en: "Upgraded legacy building and shop wiring to modern consumer units within practical budgets.",
        },
        highlights: {
          th: [
            "แยกวงจรและติดตั้งอุปกรณ์ตัดไฟรั่ว (RCBO) ได้มาตรฐาน",
            "ทำงานโดยช่างไฟฟ้าภายในอาคารที่ได้รับใบรับรองระดับ 1",
          ],
          en: [
            "Proper circuit separation with earth-leakage protection",
            "Executed by a Certified Level-1 Building Electrician",
          ],
        },
        image: "/images/service-electrical.jpg",
      },
    ] as ProjectItem[],
  },
  trustSection: {
    eyebrow: { th: "TRUST & QUALITY", en: "TRUST & QUALITY" },
    titleDark: {
      th: "ใส่ใจความปลอดภัยและคุณภาพ",
      en: "Built for reliability,",
    },
    titleMuted: {
      th: "โปร่งใสตรวจสอบได้ในทุกขั้นตอน",
      en: "safety, and peace of mind.",
    },
    energyChips: ["Level-1 Certified", "RCBO Safety", "DC/AC Surge", "Load Tested"],
    digitalChips: ["Static + API", "PDO Prepared", "PageSpeed 98+", "TH / EN Ready"],
    energyItems: [
      {
        index: "01",
        title: { th: "มาตรฐานช่างไฟฟ้าภายในอาคาร ระดับ 1", en: "Level-1 Certified Electrical" },
        desc: {
          th: "ปฏิบัติงานตามมาตรฐานความปลอดภัยอย่างเคร่งครัด เพื่อความอุ่นใจของเจ้าของบ้านและธุรกิจ",
          en: "Strict adherence to certified residential and commercial electrical safety standards.",
        },
      },
      {
        index: "02",
        title: { th: "อุปกรณ์ป้องกันครบชุด (RCBO & SPD)", en: "Full Protection (RCBO & SPD)" },
        desc: {
          th: "ติดตั้งเบรกเกอร์ DC/AC กันดูด RCBO และกันฟ้าผ่า Surge Protection ป้องกันความเสียหายหน้างาน",
          en: "Dedicated DC/AC breakers, RCBO earth-leakage, and surge protection on every build.",
        },
      },
      {
        index: "03",
        title: { th: "คำนวณโหลดจริงก่อนประกอบ", en: "Accurate Load Sizing" },
        desc: {
          th: "ประเมินกำลังไฟและชั่วโมงการใช้งานจริงของสวนหรือบ้านพัก เพื่อให้ระบบทำงานเสถียรและคุ้มค่า",
          en: "Tailored sizing for panels, inverters, and batteries based on real daily usage.",
        },
      },
      {
        index: "04",
        title: { th: "เดินสายเป็นระเบียบ แยกวงจรชัดเจน", en: "Tidy Wiring & Labeled Circuits" },
        desc: {
          th: "จัดระเบียบสายไฟภายในตู้ Consumer และติดป้ายกำกับทุกเบรกเกอร์เพื่อง่ายต่อการดูแลในอนาคต",
          en: "Clean conduit routing and clearly labeled breakers for effortless future maintenance.",
        },
      },
      {
        index: "05",
        title: { th: "ทดสอบจ่ายโหลดและวัดค่าก่อนส่งมอบ", en: "Meter & Load Verified" },
        desc: {
          th: "ตรวจวัดแรงดัน กราวด์ และทดสอบการจ่ายไฟจริง 100% ก่อนส่งมอบให้ลูกค้าใช้งาน",
          en: "Every system undergoes grounding checks and full load testing prior to handover.",
        },
      },
      {
        index: "06",
        title: { th: "ดูแลใกล้ชิดในพื้นที่ตราด–ภาคตะวันออก", en: "Local Support in Trat & East" },
        desc: {
          th: "พูดคุยตรงไปตรงมา คุมงบประมาณได้ และพร้อมเข้าตรวจสอบดูแลหน้างานได้อย่างรวดเร็ว",
          en: "Transparent pricing and responsive on-site support across Trat and Eastern Thailand.",
        },
      },
    ],
    digitalItems: [
      {
        index: "01",
        title: { th: "เห็นดีไซน์จริงก่อนเริ่มพัฒนา", en: "Interactive Preview First" },
        desc: {
          th: "ออกแบบหน้าตาเว็บไซต์ให้ลองกดดูและปรับแก้จนลงตัว ก่อนเริ่มเชื่อมระบบหลังบ้าน",
          en: "Review and refine an interactive UI preview before any backend integration begins.",
        },
      },
      {
        index: "02",
        title: { th: "โครงสร้างเว็บปลอดภัยไร้ปลั๊กอิน", en: "Hardened Web Architecture" },
        desc: {
          th: "แยกหน้าเว็บ Static ออกจาก API และฐานข้อมูล ป้องกันช่องโหว่และการโจมตีอัตโนมัติ",
          en: "Isolated static frontend with a hardened PHP PDO API—zero plugin vulnerabilities.",
        },
      },
      {
        index: "03",
        title: { th: "ป้องกัน SQL Injection & สแปม", en: "PDO & Anti-Spam Protection" },
        desc: {
          th: "ใช้ PDO Prepared Statements และระบบกรองบอทในฟอร์มติดต่อ เพื่อให้ข้อมูลลูกค้าปลอดภัย",
          en: "Uses PDO prepared statements, origin checks, and honeypot filtering on all forms.",
        },
      },
      {
        index: "04",
        title: { th: "ตรวจเช็กคุณภาพ QA ครบทุกอุปกรณ์", en: "QA-Driven Handover" },
        desc: {
          th: "ทดสอบการแสดงผลบนมือถือ แท็บเล็ต ความเร็วการโหลด และความถูกต้องของ 2 ภาษา",
          en: "Verified across mobile, desktop, PageSpeed, and bilingual TH/EN flows.",
        },
      },
      {
        index: "05",
        title: { th: "ประหยัดค่า Hosting ระยะยาว", en: "Cost-Effective Hosting" },
        desc: {
          th: "ใช้งานบน Shared Hosting ทั่วไปได้อย่างลื่นไหล ไม่ต้องแบกรับค่าเช่า Server ราคาแพง",
          en: "Runs smoothly on affordable shared hosting without costly VPS or server plans.",
        },
      },
      {
        index: "06",
        title: { th: "ดูแลต่อเนื่องทั้งออนไลน์และพื้นที่เกาะช้าง", en: "Dedicated Ongoing Support" },
        desc: {
          th: "ปรับแก้ข้อมูล เพิ่มรูปภาพ หรือให้คำปรึกษาด้านระบบไอทีได้อย่างรวดเร็วและเป็นกันเอง",
          en: "Fast, accessible support for content updates and IT consulting.",
        },
      },
    ],
  },
  faqSection: {
    eyebrow: { th: "FAQ", en: "FAQ" },
    titleDark: {
      th: "คำถามที่พบบ่อย",
      en: "Common questions,",
    },
    titleMuted: {
      th: "ก่อนเริ่มร่วมงานกับเรา",
      en: "answered clearly.",
    },
    cardTitle: { th: "คุยรายละเอียดโดยตรง", en: "Talk Directly With Us" },
    cardDesc: {
      th: "ยังไม่แน่ใจว่าควรเริ่มจากจุดไหน? ส่งรายละเอียดคร่าวๆ เพื่อรับคำแนะนำเบื้องต้นฟรี",
      en: "Not sure where to start? Share your goals for a free initial recommendation.",
    },
    items: [
      {
        id: "01",
        q: {
          th: "ทำไมต้องใช้ Next.js แทน WordPress สำหรับเว็บริสอร์ทหรือธุรกิจ?",
          en: "Why choose Next.js over WordPress for a resort or business site?",
        },
        a: {
          th: "เว็บไซต์ Next.js แบบ Static โหลดเร็วกว่า WordPress มากบนมือถือ ไม่มีปัญหาปลั๊กอินตีกันหรือโดนแฮ็กจากช่องโหว่ปลั๊กอิน และยังสามารถอัปโหลดขึ้น Shared Hosting ราคาประหยัดได้ทันที",
          en: "Static Next.js loads significantly faster on mobile, eliminates WordPress plugin vulnerabilities and maintenance headaches, and deploys cleanly onto affordable shared hosting.",
        },
      },
      {
        id: "02",
        q: {
          th: "ถ้าอยากให้เว็บเก็บข้อมูลลูกค้าที่ติดต่อเข้ามา ต้องเช่า Server แพงๆ ไหม?",
          en: "Do I need an expensive server to store customer inquiries?",
        },
        a: {
          th: "ไม่จำเป็นครับ เราใช้โครงสร้าง Static คู่กับ PHP API ขนาดเล็ก 1 ไฟล์เพื่อบันทึกลง MySQL บน Shared Hosting เดิมได้เลย ปลอดภัยและประหยัดค่าใช้จ่ายครับ",
          en: "No. We pair the static frontend with a lightweight, hardened PHP API that writes directly to MySQL on standard shared hosting.",
        },
      },
      {
        id: "03",
        q: {
          th: "รับงานโซลาร์เซลล์และงานไฟฟ้าในพื้นที่ไหนบ้าง?",
          en: "Which areas do you cover for solar and electrical work?",
        },
        a: {
          th: "ให้บริการหลักในพื้นที่จังหวัดตราด เกาะช้าง และจังหวัดใกล้เคียงในภาคตะวันออก ส่วนงานออกแบบและพัฒนาเว็บไซต์ให้บริการได้ทั่วประเทศ",
          en: "On-site solar and electrical services cover Trat, Koh Chang, and nearby Eastern provinces. Web development services are available nationwide.",
        },
      },
      {
        id: "04",
        q: {
          th: "สามารถปรับแต่งเว็บไซต์ให้เป็นแบรนด์ของรีสอร์ทเราเองได้ไหม?",
          en: "Can the website be customized to match our resort's brand?",
        },
        a: {
          th: "ได้ 100% ครับ โครงสร้างถูกออกแบบมาให้ปรับสี โลโก้ รูปภาพห้องพัก เมนู และเนื้อหา 2 ภาษา (TH/EN) ให้เข้ากับเอกลักษณ์ของแต่ละรีสอร์ทได้อย่างรวดเร็ว",
          en: "Yes, 100%. The architecture is modular so colors, logos, room showcases, and bilingual content can be tailored specifically to your resort.",
        },
      },
    ],
  },
  contactSection: {
    eyebrow: { th: "CONTACT US", en: "CONTACT US" },
    titleDark: {
      th: "พร้อมเริ่มต้นโปรเจกต์ของคุณแล้วหรือยัง?",
      en: "Ready to start your project?",
    },
    titleMuted: {
      th: "พูดคุยกับทีมงานได้โดยตรง",
      en: "Let's talk about what you need.",
    },
    description: {
      th: "ไม่ว่าจะเป็นเว็บไซต์รีสอร์ท–ธุรกิจ ระบบโซลาร์เซลล์ชุดนอนนา หรือปรับปรุงระบบไฟฟ้าอาคาร ส่งรายละเอียดเพื่อให้เราช่วยประเมินและแนะนำแนวทางที่คุ้มค่าที่สุดได้เลยครับ",
      en: "Whether you need a resort website, an off-grid solar kit, or a certified electrical upgrade, share your goals for a practical recommendation.",
    },
    mockupBadge: {
      th: "ให้คำปรึกษาและประเมินเบื้องต้นฟรี • ตอบกลับภายใน 24 ชั่วโมง",
      en: "Free initial consultation & estimate • We respond within 24 hours",
    },
    form: {
      name: { th: "ชื่อ - นามสกุล / ชื่อธุรกิจ", en: "Name / Business Name" },
      namePlaceholder: {
        th: "เช่น คุณสมชาย / รีสอร์ทเกาะช้าง",
        en: "e.g. Somchai / Koh Chang Resort",
      },
      contact: { th: "เบอร์โทรศัพท์ หรือ Line ID", en: "Phone Number or Line ID" },
      contactPlaceholder: {
        th: "เช่น 081-234-5678 / @lineid",
        en: "e.g. +66 81 234 5678",
      },
      service: { th: "บริการที่สนใจ", en: "Service of Interest" },
      message: { th: "รายละเอียดเพิ่มเติม", en: "Project Details" },
      messagePlaceholder: {
        th: "เล่าคร่าวๆ เช่น อยากทำเว็บแนะนำรีสอร์ท 2 ภาษา หรืออยากปรึกษาเรื่องตู้ Consumer / โซลาร์เซลล์...",
        en: "Briefly describe your website, solar, or electrical needs...",
      },
      submit: {
        th: "ปรึกษาฟรี โทร. 0926971441",
        en: "Free Consultation · Call 0926971441",
      },
      successTitle: {
        th: "ส่งข้อความเรียบร้อยแล้ว",
        en: "Message Received",
      },
      successBody: {
        th: "ขอบคุณที่ติดต่อ XO Develop ทีมงานได้รับข้อมูลของคุณแล้ว และจะรีบติดต่อกลับโดยเร็วที่สุดครับ",
        en: "Thank you for reaching out to XO Develop. Our team has received your inquiry and will get back to you shortly.",
      },
      sendAnother: { th: "ส่งข้อความเพิ่มเติม", en: "Send Another Message" },
    },
  },
  footer: {
    summary: {
      th: "บริการออกแบบเว็บไซต์รีสอร์ทและธุรกิจ งานพิมพ์ 3 มิติ พร้อมติดตั้งโซลาร์เซลล์และระบบไฟฟ้าภายในอาคารที่ได้มาตรฐานในพื้นที่ตราด เกาะช้าง และภาคตะวันออก",
      en: "Resort & business web development, 3D prototyping, off-grid solar kits, and certified building electrical services across Trat, Koh Chang & Eastern Thailand.",
    },
    statusText: {
      th: "เปิดให้บริการ • ตราด เกาะช้าง ภาคตะวันออก และออนไลน์",
      en: "Available • Trat, Koh Chang, Eastern Thailand & Remote",
    },
    quickLinks: { th: "เมนูหลัก", en: "Navigation" },
    servicesTitle: { th: "บริการของเรา", en: "Services" },
    contactTitle: { th: "ติดต่อ", en: "Contact" },
    copyright: {
      th: "© 2026 XO Develop. สงวนลิขสิทธิ์",
      en: "© 2026 XO Develop. All rights reserved.",
    },
  },
};
