/**
 * AMLAACH Personal Site - Core Application Logic
 * Systems & Performance Engineering Portfolio
 * Clean, lightweight vanilla JS handling:
 * - Tri-lingual i18n (Hebrew / English / French)
 * - Dark & Light Theme Switching with Persistence
 * - Computational Grid Background
 * - System Map Visualization
 * - Scroll Spy & Section Animations
 * - Client-Side Prefilled GitHub Issue Contact Flow
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. i18n Translation Dictionaries
  // --------------------------------------------------------------------------
  const translations = {
    he: {
      'page.title': 'AMLAACH (המלאך) — מהנדס תוכנה | מערכות ליבה, אלגוריתמים ו-AI',
      'a11y.skip': 'לתוכן המרכזי',
      'theme.toggle': 'החלפת ערכת נושא (בהיר/כהה)',

      'nav.projects': 'פרויקטים',
      'nav.philosophy': 'עקרונות ליבה',
      'nav.experiments': 'מחקר',
      'nav.tech': 'טכנולוגיות',
      'nav.contact': 'צור קשר',
      'nav.menuToggle': '☰ תפריט',
      'nav.menuClose': '✕ סגור',

      'intro.status': 'זמין לאתגרי מערכות ליבה, ביצועי קצה וארכיטקטורה',
      'intro.role': 'מהנדס תוכנה • מערכות ליבה, אלגוריתמים וביצועי קצה',
      'intro.bio': 'בונה תשתיות קוד ביצועיות ודטרמיניסטיות ב-<bdi dir="ltr">Rust</bdi>, <bdi dir="ltr">Python</bdi> ו-<bdi dir="ltr">C#</bdi>. מתמחה במנועי עימוד דטרמיניסטיים, ארכיטקטורות ללא הקצאות זיכרון (<bdi dir="ltr">Zero-Allocation</bdi>), אודיו בזמן אמת והקשחת מערכות.',
      'intro.ctaProjects': 'סקירת פרויקטים וקוד',
      'intro.githubLink': 'פרופיל GitHub',

      'void.journeyLabel': 'יש לי 14 שניות. תדהים אותי.',
      'void.journeySub': 'חוויה שקטה — מומלץ לא למצמץ',
      'void.skipLabel': 'אין לי זמן. ישר לתוצאות.',
      'void.skipSub': 'דילוג ישיר לפרויקטים וליצירת קשר',

      'proj.activeCount': 'Active Systems: 04',
      'proj.registryMode': 'Deterministic Build',
      'proj.filterAll': 'ALL [04]',
      'proj.leadBadge': 'LEAD ARCHITECTURE',
      'proj.forkContrib': 'תרמתי ופיתחתי בפרויקט המקורי:',
      'proj.toggleSpecsShow': '+ פרטים טכניים ודיאגרמה',
      'proj.toggleSpecsHide': '− הסתר פרטים טכניים',
      'proj.linkGithub': 'צפייה במאגר הקוד ב-GitHub',
      'proj.inquireBtn': 'פתיחת ערוץ בנושא המערכת →',
      'proj.inquireShort': 'ערוץ ישיר →',
      'proj.lblPipeline': 'PIPELINE',
      'proj.lblMemory': 'MEMORY MODEL',
      'proj.lblIsolation': 'ISOLATION',
      'proj.lblInvariant': 'ALLOWLIST GUARD',

      'proj.tokDesc': 'מנוע עימוד שולחני דטרמיניסטי מקצה לקצה עבור טיפוגרפיה עברית מתקדמת, טקסט דו-כיווני (<bdi dir="ltr">Bidi</bdi>), עימוד רב-תזרימי מסונכרן ("צורת הדף" חיה) והפקת קובצי דפוס תקניים (<bdi dir="ltr">ISO 15930-1</bdi>) ללא תלות במנוע הפריסה של הדפדפן.',
      'proj.tokTabPipeline': '01 // DATA PIPELINE',
      'proj.tokTabCrates': '02 // RUST CRATES (7)',
      'proj.tokTabPrepress': '03 // PRE-PRESS & STORAGE',
      'proj.tokTabOutput': '04 // OUTPUT & BENCHMARKS',
      'proj.tokOutTitle': 'LIVE SHAS MULTI-APPARATUS PREVIEW (DTP PT)',
      'proj.tokBench1Lbl': 'DOM VIRTUALIZATION',
      'proj.tokBench1Desc': 'חלון רינדור קבוע ב-<bdi dir="ltr">DOM</bdi> ללא תלות באורך הספר (אלפי עמודים).',
      'proj.tokBench2Lbl': 'CARET & IPC SYNC',
      'proj.tokBench2Desc': 'תקשורת בינארית בין תהליכים לחישוב גיאומטריית עמוד ב-<bdi dir="ltr">Rust</bdi>.',
      'proj.tokBench3Lbl': 'JUSTIFICATION TIERS',
      'proj.tokBench3Desc': 'שייפר <bdi dir="ltr">rustybuzz GPOS</bdi> עם מדרג יישור תלת-שלבי והתרחבות אותיות.',
      'proj.tokInv1Lbl': 'Zero Browser Layout',
      'proj.tokInv1Val': 'אפס ספריות <bdi dir="ltr">Polyfill</bdi> בדפדפן (ללא <bdi dir="ltr">Paged.js/Vivliostyle</bdi>). כל גיאומטריית העמוד מחושבת ב-<bdi dir="ltr">Rust (tok-typeset)</bdi> ביחידות <bdi dir="ltr">DTP Points</bdi> ומוקרנת להיטל <bdi dir="ltr">DOM</bdi> קשיח.',
      'proj.tokInv2Lbl': 'Typographic Kernel',
      'proj.tokInv2Val': 'שבירת שורות גלובלית <bdi dir="ltr">Knuth-Plass</bdi>, פותר אילוצים <bdi dir="ltr">Cassowary</bdi>, שייפר מסורה (<bdi dir="ltr">rustybuzz GPOS</bdi>), ומדרג יישור עברי תלת-שלבי (רווחים ← אהלתר"ם ← מיקרו-טרקינג ±2%).',
      'proj.tokInv3Lbl': 'DOM Virtualization',
      'proj.tokInv3Val': '<bdi dir="ltr">PageDomVirtualizer</bdi> שומר ב-<bdi dir="ltr">DOM</bdi> חלון פעיל של 3 עמודים בלבד (<bdi dir="ltr">[K-1, K, K+1]</bdi>), עם שכבת סמן דו-כיווני בקצב <bdi dir="ltr">120fps</bdi> ותקשורת <bdi dir="ltr">IPC</bdi> בינארית (<bdi dir="ltr">TOKB</bdi>).',
      'proj.crateCore': 'מודל <bdi dir="ltr">TDM</bdi> אי-מוטבילי, <bdi dir="ltr">ropey B-Tree Rope</bdi>, מזהי <bdi dir="ltr">ULID</bdi>, גימטריה עברית (טבלת טאבו) ונרמול ניקוד וטעמים.',
      'proj.crateTypeset': '<bdi dir="ltr">UAX #9 Bidi</bdi>, <bdi dir="ltr">MasoreticShaper</bdi>, <bdi dir="ltr">Knuth-Plass</bdi>, <bdi dir="ltr">Cassowary</bdi>, עימוד 2–4 טורים בש"ס וחיתוך <bdi dir="ltr">Scanline</bdi> לצורת <bdi dir="ltr">L</bdi>.',
      'proj.cratePdf': 'הפקה נייטיבית (<bdi dir="ltr">pdf-writer</bdi>) של <bdi dir="ltr">PDF/X-1a:2001</bdi>, <bdi dir="ltr">DeviceCMYK</bdi>, <bdi dir="ltr">Spot Colors</bdi>, <bdi dir="ltr">TrimBox/BleedBox</bdi> וטבלאות <bdi dir="ltr">/ToUnicode</bdi>.',
      'proj.crateStorage': '<bdi dir="ltr">SQLite WAL</bdi> חסין-קריסות + אריזה אטומית לקובץ <bdi dir="ltr">.tok</bdi> בדחיסת <bdi dir="ltr">Zstandard</bdi> ואימות <bdi dir="ltr">SHA-256</bdi>.',
      'proj.cratePlugin': 'מנוע הרחבות טרנזקציונלי מוגבל משאבים (<bdi dir="ltr">Fuel / Memory / Capabilities</bdi>) לתוספי עימוד.',
      'proj.crateIpc': 'פרוטוקול תקשורת בינארי (<bdi dir="ltr">TOKB Binary Framing</bdi>) להעברת פקודות וגיאומטריה בין תהליכים.',
      'proj.crateCli': 'בינארי ה-<bdi dir="ltr">CLI</bdi> להרצת אצווה (<bdi dir="ltr">Batch/CI</bdi>) וגשר העימוד הראשי עבור מעטפת <bdi dir="ltr">Electron</bdi> המוקשחת.',
      'proj.tokPre1': 'ייצוא ישיר לדפוס אופסט ודיגיטל עם <bdi dir="ltr">DeviceCMYK</bdi>, צבעי ספוט (<bdi dir="ltr">Separation</bdi>), סימני חיתוך ורישום, ובדיקות <bdi dir="ltr">Preflight</bdi> חיות.',
      'proj.tokPre2': 'שמירת סביבת עבודה מיידית ב-<bdi dir="ltr">SQLite WAL</bdi> וגיבוש חבילות <bdi dir="ltr">.tok</bdi> דחוסות ב-<bdi dir="ltr">Zstandard</bdi> עם מניפסט מאומת <bdi dir="ltr">SHA-256</bdi>.',
      'proj.tokPre3': 'מעטפת מבודדת (<bdi dir="ltr">contextIsolation: true, sandbox: true, nodeIntegration: false</bdi>) המאמתת סכמות <bdi dir="ltr">IPC</bdi> וחוסמת ניווט חיצוני.',

      'proj.hddeDesc': 'מנוע החלטות היררכי (<bdi dir="ltr">Hierarchical Distributed Decision Engine</bdi>) מבוסס <bdi dir="ltr">Data-Oriented Design</bdi> ו-<bdi dir="ltr">Utility AI</bdi>, המוטמע במנועי משחק וסימולציות דרך <bdi dir="ltr">C-API</bdi>.',
      'proj.hddePipe': 'צנרת 7 שלבים רציפה: <bdi dir="ltr">Ingestion ← Decay ← A-Life Needs ← Candidates ← Utility ← Commit ← Propagation</bdi>.',
      'proj.hddeMem': 'מערכי <bdi dir="ltr">SoARegistry</bdi> סטטיים מוקצים מראש — 0 הקצאות <bdi dir="ltr">Heap</bdi> בנתיב הריצה הקריטי ושמירה על <bdi dir="ltr">L1/L2 Cache Locality</bdi>.',

      'proj.zerachDesc': 'סייר קבצים מוקשח ומבודד לעמדות מחשב ציבוריות, המבטל וקטורי תקיפה וגישה לא מורשית למערכת ההפעלה.',
      'proj.zerachPipe': 'חסימה מוחלטת של כונן <bdi dir="ltr">C:\\</bdi>, תיקיות וקבצים נסתרים ומחיצות תוכנה מוגנות ברמת הסייר.',
      'proj.zerachMem': 'פתיחה והעתקה רק לסיומות מאושרות (<bdi dir="ltr">docx, xlsx, pdf, txt, csv, one</bdi>) ומניעת זיוף סיומת בעת שינוי שם.',

      'proj.jmDesc': 'נגן אודיו שולחני נייטיבי ב-<bdi dir="ltr">Rust</bdi> טהור עם צנרת שמע חסרת נעילות (<bdi dir="ltr">Lock-Free</bdi>) להשהיה אפסית.',
      'proj.jmTabArch': '01 // ARCHITECTURE',
      'proj.jmTabTelemetry': '02 // AUDIO TELEMETRY',
      'proj.jmPipe': 'פענוח רב-פורמטי (<bdi dir="ltr">MP3, FLAC, WAV, AAC, Opus, ALAC</bdi>) מעל <bdi dir="ltr">Symphonia</bdi> ופלט ישיר דרך <bdi dir="ltr">CPAL</bdi>.',
      'proj.jmMem': '<bdi dir="ltr">Ring Buffer</bdi> ללא הקצאות זיכרון בנתיב האודיו, אקולייזר גרפי מובנה ומנוע פריסה דו-כיווני (<bdi dir="ltr">RTL/LTR</bdi>).',

      'proj.handoffText': 'סיימתם לסקור את המערכות? פתחו ערוץ תקשורת ישיר לארכיטקטורה, שיתוף פעולה או משרות ליבה.',
      'proj.handoffBtn': 'מעבר ישיר ליצירת קשר <bdi dir="ltr">(06 / CHANNEL)</bdi>',

      'phil.p1Title': 'חומרה קודמת לאבסטרקציה',
      'phil.p1Desc': 'אני מתמקד בפרטים שקל לפספס: דפוסי גישה לזיכרון, ניצול <bdi dir="ltr">L1/L2 Cache</bdi>, וקטוריזציה ומחיר ה-<bdi dir="ltr">Context Switching</bdi>. לפני שמוסיפים שרתים או שכבות עקיפה — מבינים בדיוק היכן הקוד נעצר על החומרה הקיימת.',
      'phil.p2Title': 'דטרמיניזם וניהול זיכרון',
      'phil.p2Desc': 'במערכות ביצועים, הקצאות ב-<bdi dir="ltr">Heap</bdi> הן חוב טכני שמביא לפיצול זיכרון והשהיות בלתי צפויות. תכנון בעזרת <bdi dir="ltr">Arena Allocators</bdi>, <bdi dir="ltr">SoA</bdi> וחוצצים רציפים מאפשר תזמון מובטח וביצועים יציבים תחת עומס.',
      'phil.p3Title': 'פשטות רדיקלית (<bdi dir="ltr">Zero Slop</bdi>)',
      'phil.p3Desc': 'כל תלות חיצונית וכל שכבת הפשטה חייבות להצדיק את קיומן מדי יום. קוד נקי, ממוקד ומדויק מייצר פחות שטח פנים לתקלות, קל יותר לאימות ומחזיק מעמד לאורך שנים.',

      'exp.t1': 'הרצת AI על מעבדי CPU',
      'exp.i1': 'וקטוריזציית <bdi dir="ltr">SIMD (AVX2/NEON)</bdi> ומבני זיכרון מותאמים להרצה מהירה של מודלי שפה מקוונטזים על מעבדים ביתיים ללא תלות ב-<bdi dir="ltr">GPU</bdi> ייעודי.',
      'exp.t2': 'רוחב פס ב-MoE',
      'exp.i2': 'חקירת צווארי בקבוק ב-<bdi dir="ltr">RAM</bdi> בעת החלפה דינמית של משקולות מומחים ברשתות <bdi dir="ltr">Mixture-of-Experts</bdi> ואופטימיזציית <bdi dir="ltr">Cache Locality</bdi>.',
      'exp.t3': 'עיצוב טקסט מסורתי ו-Bidi',
      'exp.i3': 'שייפרים דטרמיניסטיים לעברית וטעמי מקרא (<bdi dir="ltr">UAX #9, rustybuzz GPOS</bdi>), חיתוך פוליגונים בצורת <bdi dir="ltr">L</bdi> ונרמול קנוני של ניקוד.',
      'exp.t4': 'מבני נתונים ללא הקצאות',
      'exp.i4': 'תכנון ומימוש של <bdi dir="ltr">Arena Allocators</bdi> ו-<bdi dir="ltr">Slab Buffers</bdi> ב-<bdi dir="ltr">Rust</bdi> לפעולה דטרמיניסטית במערכות ללא מערכת איסוף זבל (<bdi dir="ltr">Garbage Collector</bdi>).',

      'tech.lblCore': 'שפות וליבה',
      'tech.lblSystems': 'מערכות וביצועים',
      'tech.lblAi': 'AI וחיפוש סמנטי',
      'tech.lblTooling': 'אבחון וסביבה',

      'contact.formTitle': 'שליחת פנייה ישירה',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.labelName': 'שם / כינוי',
      'contact.phName': 'שם השולח או הארגון',
      'contact.labelTitle': 'נושא הפנייה',
      'contact.phTitle': 'למשל: הזדמנות תעסוקה / ייעוץ במערכות Rust / פרויקט',
      'contact.labelMessage': 'תוכן ההודעה',
      'contact.phMessage': 'תארו את הפרויקט, האתגר הטכנולוגי או המשרה המוצעת...',
      'contact.githubNotice': 'שליחת הפנייה תפתח דף יצירת <bdi dir="ltr">Issue</bdi> חדש ב-<bdi dir="ltr">GitHub</bdi>. לצורך קבלת תשובות מהמפתח, יש לעקוב אחר ההודעות וההתראות ב-<bdi dir="ltr">GitHub</bdi>.',
      'contact.btn': 'המשך לפתיחת פנייה ב-GitHub',
      'contact.infoTitle': 'זמינות וזמן תגובה',
      'contact.statusText': 'מענה תוך 24–48 שעות בימי עבודה',
      'contact.infoText': 'כל פנייה נקראת ישירות. מתאים לפניות בנושאי הצעות עבודה במערכות ליבה, ייעוץ לביצועים, או שיתופי פעולה טכנולוגיים.',
      'contact.channelsTitle': 'ערוצים נוספים',
      'contact.chGithub': 'פרופיל GitHub',
      'contact.chMitmachim': 'מתמחים טופ (@המלאך)',
      'contact.chBina': 'בינה טופ (@המלאך)',

      'footer.tagline': 'הנדסת מערכות, ביצועים וקוד פתוח.',
      'footer.top': '↑ חזרה לראש הדף'
    },

    en: {
      'page.title': 'AMLAACH (המלאך) — Software Engineer | Systems, Algorithms & AI',
      'a11y.skip': 'Skip to main content',
      'theme.toggle': 'Toggle Theme (Light/Dark)',

      'nav.projects': 'Projects',
      'nav.philosophy': 'Philosophy',
      'nav.experiments': 'Research',
      'nav.tech': 'Tech Stack',
      'nav.contact': 'Contact',
      'nav.menuToggle': '☰ Menu',
      'nav.menuClose': '✕ Close',

      'intro.status': 'Available for systems engineering, performance challenges & architecture',
      'intro.role': 'Software Engineer • Systems, Algorithms & High Performance',
      'intro.bio': 'Building deterministic, high-performance systems in Rust, Python, and C#. Specializing in typesetting kernels, zero-allocation memory architectures, real-time audio, and hardened system tooling.',
      'intro.ctaProjects': 'Explore Projects & Code',
      'intro.githubLink': 'GitHub Profile',

      'void.journeyLabel': 'I have 14 seconds. Impress me.',
      'void.journeySub': 'Silent experience — try not to blink',
      'void.skipLabel': 'No time. Straight to results.',
      'void.skipSub': 'Skip directly to systems & contact',

      'proj.activeCount': 'Active Systems: 04',
      'proj.registryMode': 'Deterministic Build',
      'proj.filterAll': 'ALL [04]',
      'proj.leadBadge': 'LEAD ARCHITECTURE',
      'proj.forkContrib': 'Contributed to the original project:',
      'proj.toggleSpecsShow': '+ Technical Specs & Diagram',
      'proj.toggleSpecsHide': '− Hide Technical Specs',
      'proj.linkGithub': 'View Repository on GitHub',
      'proj.inquireBtn': 'Open Channel About System →',
      'proj.inquireShort': 'Direct Channel →',
      'proj.lblPipeline': 'PIPELINE',
      'proj.lblMemory': 'MEMORY MODEL',
      'proj.lblIsolation': 'ISOLATION',
      'proj.lblInvariant': 'ALLOWLIST GUARD',

      'proj.tokDesc': 'End-to-end deterministic desktop publishing kernel for advanced Hebrew typography, UAX #9 Bidi text, synchronized multi-apparatus layouts, and native ISO 15930-1 (PDF/X-1a:2001) pre-press output with zero browser layout dependency.',
      'proj.tokTabPipeline': '01 // DATA PIPELINE',
      'proj.tokTabCrates': '02 // RUST CRATES (7)',
      'proj.tokTabPrepress': '03 // PRE-PRESS & STORAGE',
      'proj.tokTabOutput': '04 // OUTPUT & BENCHMARKS',
      'proj.tokOutTitle': 'LIVE SHAS MULTI-APPARATUS PREVIEW (DTP PT)',
      'proj.tokBench1Lbl': 'DOM VIRTUALIZATION',
      'proj.tokBench1Desc': 'Fixed 3-page DOM rendering window regardless of book length (thousands of pages).',
      'proj.tokBench2Lbl': 'CARET & IPC SYNC',
      'proj.tokBench2Desc': 'Binary cross-process IPC framing for page geometry computed in Rust.',
      'proj.tokBench3Lbl': 'JUSTIFICATION TIERS',
      'proj.tokBench3Desc': 'rustybuzz GPOS Masoretic shaper with 3-tier justification & letter stretching.',
      'proj.tokInv1Lbl': 'Zero Browser Layout',
      'proj.tokInv1Val': 'Zero browser polyfills (no Paged.js/Vivliostyle). All page geometry is computed in Rust (tok-typeset) in exact DTP points and projected onto a rigid DOM.',
      'proj.tokInv2Lbl': 'Typographic Kernel',
      'proj.tokInv2Val': 'Global Knuth-Plass line breaking, Cassowary linear constraint solver, MasoreticShaper (rustybuzz GPOS), and 3-tier Hebrew justification (spacing → letter stretching → ±2% micro-tracking).',
      'proj.tokInv3Lbl': 'DOM Virtualization',
      'proj.tokInv3Val': 'PageDomVirtualizer keeps only a 3-page active window ([K-1, K, K+1]) in the DOM, paired with a 120fps dual-caret overlay and TOKB binary IPC framing.',
      'proj.crateCore': 'Immutable TDM document tree, ropey B-Tree Rope, ULIDs, Hebrew gematria (taboo table), and canonical niqqud/te\'amim normalizer.',
      'proj.crateTypeset': 'UAX #9 Bidi, MasoreticShaper, Knuth-Plass, Cassowary, 2–4 column Talmudic co-pagination, and Scanline L-shape polygon wrapping.',
      'proj.cratePdf': 'Native pdf-writer generator for PDF/X-1a:2001, DeviceCMYK, Spot Colors, TrimBox/BleedBox, and /ToUnicode CMap tables.',
      'proj.crateStorage': 'Crash-resilient SQLite WAL workspace + atomic Zstandard-compressed .tok archive with SHA-256 manifest verification.',
      'proj.cratePlugin': 'Deterministic transactional plugin host with strict Fuel / Memory / Capabilities resource bounds.',
      'proj.crateIpc': 'TOKB binary framing protocol for cross-process command and geometry transport.',
      'proj.crateCli': 'Headless batch/CI binary and primary layout bridge for the hardened Electron shell.',
      'proj.tokPre1': 'Direct offset/digital pre-press output with DeviceCMYK, Spot Separation colors, crop/registration marks, and live Preflight checks.',
      'proj.tokPre2': 'Instant SQLite WAL workspace persistence and atomic Zstandard .tok packaging with SHA-256 integrity verification.',
      'proj.tokPre3': 'Hardened Electron shell (contextIsolation: true, sandbox: true, nodeIntegration: false) enforcing strict IPC schemas and blocking external navigation.',

      'proj.hddeDesc': 'Data-oriented Hierarchical Distributed Decision Engine (ECS/SoA + Utility AI) written in Rust and embeddable via a zero-overhead C-API.',
      'proj.hddePipe': '7-stage flat-array pipeline: Ingestion → Decay → A-Life Needs → Candidates → Utility → Commit → Propagation.',
      'proj.hddeMem': 'Pre-allocated static SoARegistry arrays — 0 heap allocations in the hot path with strict L1/L2 cache locality.',

      'proj.zerachDesc': 'Hardened, sandboxed C#/.NET file explorer engineered for locked-down public computer stations, eliminating OS traversal vectors.',
      'proj.zerachPipe': 'Hard blocks C:\\ drive access, hidden files/folders, and protected software partitions at the explorer boundary.',
      'proj.zerachMem': 'Strict extension allowlist (docx, xlsx, pdf, txt, csv, one) for open/copy operations and anti-spoofing rename guards.',

      'proj.jmDesc': 'Native Pure Rust desktop audio player engineered around a lock-free, zero-allocation ring buffer pipeline.',
      'proj.jmTabArch': '01 // ARCHITECTURE',
      'proj.jmTabTelemetry': '02 // AUDIO TELEMETRY',
      'proj.jmPipe': 'Multi-format decoding (MP3, FLAC, WAV, AAC, Opus, ALAC) via Symphonia with direct CPAL audio output.',
      'proj.jmMem': 'Zero-allocation lock-free ring buffer in the audio thread, built-in graphic equalizer, and native RTL/LTR bidirectional UI.',

      'proj.handoffText': 'Finished inspecting the systems? Open a direct channel for architecture consulting, open-source collaboration, or core engineering roles.',
      'proj.handoffBtn': 'Proceed to Direct Channel (06 / CHANNEL)',

      'phil.p1Title': 'Hardware Precedes Abstraction',
      'phil.p1Desc': 'I care about the details that are easy to overlook: memory access patterns, L1/L2 cache locality, SIMD utilization, and context-switching overhead. Before throwing more servers or abstraction layers at a problem, understand exactly why code stalls on bare metal.',
      'phil.p2Title': 'Deterministic Memory Management',
      'phil.p2Desc': 'In high-throughput systems, heap allocations are technical debt leading to fragmentation and unpredictable latency. Structuring memory with Arena Allocators, SoA layouts, and slab buffers guarantees predictable runtime timing.',
      'phil.p3Title': 'Radical Simplicity (Zero Slop)',
      'phil.p3Desc': 'Every external dependency and abstraction layer must justify its weight daily. Focused, minimal code has smaller failure surface, is easier to formally audit, and reliably lasts for years.',

      'exp.t1': 'CPU AI Inference & SIMD',
      'exp.i1': 'SIMD (AVX2/NEON) vectorization and memory layouts to run quantized local language models fast on consumer CPUs without dedicated GPUs.',
      'exp.t2': 'MoE Memory Bandwidth',
      'exp.i2': 'Investigating RAM bandwidth bottlenecks during dynamic expert weight switching in Mixture-of-Experts architectures and optimizing cache locality.',
      'exp.t3': 'Masoretic & Bidi Text Shaping',
      'exp.i3': 'Deterministic Hebrew and cantillation shapers (UAX #9, rustybuzz GPOS), L-shape scanline polygon wrapping, and canonical niqqud normalization.',
      'exp.t4': 'Zero-Allocation Data Structures',
      'exp.i4': 'Designing Arena allocators and slab buffers in Rust for deterministic runtime behavior without garbage collection overhead.',

      'tech.lblCore': 'Languages & Core',
      'tech.lblSystems': 'Systems & Architecture',
      'tech.lblAi': 'AI & Semantic Search',
      'tech.lblTooling': 'Diagnostics & Environment',

      'contact.formTitle': 'Direct Contact Inquiry',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.labelName': 'Name / Handle',
      'contact.phName': 'Your name or organization',
      'contact.labelTitle': 'Subject',
      'contact.phTitle': 'e.g., Engineering Role / Rust Systems Consulting / Project',
      'contact.labelMessage': 'Message Content',
      'contact.phMessage': 'Describe the project scope, technical challenge, or opportunity...',
      'contact.githubNotice': 'Submitting opens a new GitHub Issue. To receive replies from the developer, please monitor your GitHub notifications and messages on that issue.',
      'contact.btn': 'Proceed to Open Issue on GitHub',
      'contact.infoTitle': 'Availability & Response',
      'contact.statusText': 'Response within 24–48 hours on business days',
      'contact.infoText': 'Every inquiry is read directly. Ideal for inquiries regarding systems engineering positions, performance consulting, or open-source collaboration.',
      'contact.channelsTitle': 'Alternative Channels',
      'contact.chGithub': 'GitHub Profile',
      'contact.chMitmachim': 'Mitmachim Top (@המלאך)',
      'contact.chBina': 'Bina Top (@המלאך)',

      'footer.tagline': 'Systems engineering, performance, and open source.',
      'footer.top': '↑ Back to Top'
    },

    fr: {
      'page.title': 'AMLAACH (המלאך) — Ingénieur Logiciel | Systèmes, Algorithmes & IA',
      'a11y.skip': 'Passer au contenu principal',
      'theme.toggle': 'Changer de thème (Clair/Sombre)',

      'nav.projects': 'Projets',
      'nav.philosophy': 'Principes',
      'nav.experiments': 'Recherche',
      'nav.tech': 'Stack Tech',
      'nav.contact': 'Contact',
      'nav.menuToggle': '☰ Menu',
      'nav.menuClose': '✕ Fermer',

      'intro.status': 'Disponible pour missions d\'ingénierie système, performance & architecture',
      'intro.role': 'Ingénieur Logiciel • Systèmes, Algorithmes & Haute Performance',
      'intro.bio': 'Conception de systèmes déterministes et haute performance en Rust, Python et C#. Spécialisé dans les moteurs de mise en page, les architectures zéro allocation, l\'audio temps réel et les outils durcis.',
      'intro.ctaProjects': 'Explorer les projets',
      'intro.githubLink': 'Profil GitHub',

      'void.journeyLabel': 'J\'ai 14 secondes. Étonnez-moi.',
      'void.journeySub': 'Expérience silencieuse — ne clignez pas des yeux',
      'void.skipLabel': 'Pas le temps. Directement aux résultats.',
      'void.skipSub': 'Accès direct aux systèmes et au contact',

      'proj.activeCount': 'Active Systems: 04',
      'proj.registryMode': 'Deterministic Build',
      'proj.filterAll': 'ALL [04]',
      'proj.leadBadge': 'ARCHITECTURE PRINCIPALE',
      'proj.forkContrib': 'Contribution au projet original :',
      'proj.toggleSpecsShow': '+ Détails techniques & diagramme',
      'proj.toggleSpecsHide': '− Masquer les détails',
      'proj.linkGithub': 'Voir le dépôt sur GitHub',
      'proj.inquireBtn': 'Ouvrir un canal sur ce système →',
      'proj.inquireShort': 'Canal direct →',
      'proj.lblPipeline': 'PIPELINE',
      'proj.lblMemory': 'MODÈLE MÉMOIRE',
      'proj.lblIsolation': 'ISOLATION',
      'proj.lblInvariant': 'LISTE BLANCHE',

      'proj.tokDesc': 'Moteur de PAO déterministe de bout en bout pour la typographie hébraïque avancée, le texte bidirectionnel UAX #9, la mise en page multi-flux synchronisée et l\'export natif PDF/X-1a:2001 sans moteur de rendu navigateur.',
      'proj.tokTabPipeline': '01 // PIPELINE DE DONNÉES',
      'proj.tokTabCrates': '02 // CRATES RUST (7)',
      'proj.tokTabPrepress': '03 // PRÉ-PRESSE & STOCKAGE',
      'proj.tokTabOutput': '04 // RENDU & BENCHMARKS',
      'proj.tokOutTitle': 'APERÇU MULTI-FLUX SHAS EN DIRECT (DTP PT)',
      'proj.tokBench1Lbl': 'VIRTUALISATION DOM',
      'proj.tokBench1Desc': 'Fenêtre DOM fixe de 3 pages quelle que soit la taille du livre (milliers de pages).',
      'proj.tokBench2Lbl': 'CURSEUR & IPC',
      'proj.tokBench2Desc': 'Protocole binaire IPC pour la géométrie calculée en Rust.',
      'proj.tokBench3Lbl': 'JUSTIFICATION',
      'proj.tokBench3Desc': 'Shaper rustybuzz GPOS avec justification à 3 niveaux et micro-tracking.',
      'proj.tokInv1Lbl': 'Zero Browser Layout',
      'proj.tokInv1Val': 'Zéro polyfill navigateur (sans Paged.js/Vivliostyle). Toute la géométrie est calculée en Rust (tok-typeset) en points DTP exacts.',
      'proj.tokInv2Lbl': 'Typographic Kernel',
      'proj.tokInv2Val': 'Césure globale Knuth-Plass, solveur Cassowary, MasoreticShaper (rustybuzz GPOS) et justification hébraïque à 3 niveaux.',
      'proj.tokInv3Lbl': 'DOM Virtualization',
      'proj.tokInv3Val': 'PageDomVirtualizer maintient uniquement 3 pages actives ([K-1, K, K+1]) dans le DOM avec curseur 120fps et IPC binaire TOKB.',
      'proj.crateCore': 'Arbre TDM immuable, B-Tree Rope (ropey), ULID, gématrie hébraïque et normalisation canonique du niqqud.',
      'proj.crateTypeset': 'UAX #9 Bidi, MasoreticShaper, Knuth-Plass, Cassowary, co-pagination 2–4 colonnes et habillage en L par scanline.',
      'proj.cratePdf': 'Générateur natif pdf-writer pour PDF/X-1a:2001, DeviceCMYK, tons directs, TrimBox/BleedBox et /ToUnicode.',
      'proj.crateStorage': 'SQLite WAL résilient + archive .tok compressée Zstandard avec vérification SHA-256.',
      'proj.cratePlugin': 'Hôte de plugins transactionnel déterministe sous quotas Fuel / Mémoire / Capacités.',
      'proj.crateIpc': 'Protocole binaire TOKB pour le transport inter-processus des commandes et géométries.',
      'proj.crateCli': 'Binaire CLI batch/CI et pont principal pour le shell Electron durci.',
      'proj.tokPre1': 'Sortie pré-presse directe avec DeviceCMYK, séparation de tons directs, traits de coupe et Preflight en direct.',
      'proj.tokPre2': 'Persistance SQLite WAL instantanée et empaquetage atomique .tok Zstandard vérifié par SHA-256.',
      'proj.tokPre3': 'Shell Electron durci (contextIsolation, sandbox, nodeIntegration: false) avec validation stricte des schémas IPC.',

      'proj.hddeDesc': 'Moteur de décision hiérarchique orienté données (ECS/SoA + Utility AI) écrit en Rust et intégrable via C-API.',
      'proj.hddePipe': 'Pipeline plat en 7 étapes : Ingestion → Decay → A-Life Needs → Candidates → Utility → Commit → Propagation.',
      'proj.hddeMem': 'Tableaux statiques SoARegistry pré-alloués — 0 allocation sur le tas dans le chemin critique.',

      'proj.zerachDesc': 'Explorateur de fichiers C#/.NET durci et isolé pour postes publics, éliminant les vecteurs d\'accès système.',
      'proj.zerachPipe': 'Blocage strict du lecteur C:\\, des fichiers cachés et des partitions logicielles protégées.',
      'proj.zerachMem': 'Liste blanche d\'extensions (docx, xlsx, pdf, txt, csv, one) et protection contre l\'usurpation d\'extension.',

      'proj.jmDesc': 'Lecteur audio natif en Rust pur architecturé autour d\'un ring buffer sans verrou ni allocation.',
      'proj.jmTabArch': '01 // ARCHITECTURE',
      'proj.jmTabTelemetry': '02 // TÉLÉMÉTRIE AUDIO',
      'proj.jmPipe': 'Décodage multi-format (MP3, FLAC, WAV, AAC, Opus, ALAC) via Symphonia et sortie directe CPAL.',
      'proj.jmMem': 'Ring Buffer zéro allocation sur le thread audio, égaliseur graphique intégré et interface bidirectionnelle RTL/LTR.',

      'proj.handoffText': 'Inspection terminée ? Ouvrez un canal direct pour architecture, collaboration open-source ou postes systèmes.',
      'proj.handoffBtn': 'Passer au canal de contact (06 / CHANNEL)',

      'phil.p1Title': 'Le Matériel Précède l\'Abstraction',
      'phil.p1Desc': 'Je me focalise sur les points critiques : accès mémoire, cache L1/L2, vectorisation SIMD et coût du changement de contexte. Avant d\'ajouter des serveurs ou des couches d\'abstraction, il faut comprendre précisément où le code bute sur le matériel.',
      'phil.p2Title': 'Gestion Déterministe de la Mémoire',
      'phil.p2Desc': 'Dans les systèmes intensifs, les allocations sur le tas constituent une dette technique imprévisible. Structurer la mémoire avec des Arena Allocators et des structures SoA garantit une exécution régulière sous forte charge.',
      'phil.p3Title': 'Simplicité Radicale (Zéro Slop)',
      'phil.p3Desc': 'Chaque dépendance externe et chaque niveau d\'abstraction doivent justifier leur présence. Un code sobre et ciblé offre une surface d\'erreurs réduite et reste pérenne dans le temps.',

      'exp.t1': 'Inférence IA sur CPU & SIMD',
      'exp.i1': 'Vectorisation SIMD (AVX2/NEON) et agencement mémoire pour exécuter des modèles quantifiés sur processeurs standards sans GPU dédié.',
      'exp.t2': 'Bande Passante RAM en MoE',
      'exp.i2': 'Étude des goulets d\'étranglement lors de la permutation dynamique des experts dans les modèles Mixture-of-Experts.',
      'exp.t3': 'Mise en Forme Masorétique & Bidi',
      'exp.i3': 'Moteurs déterministes pour l\'hébreu et les cantillations (UAX #9, rustybuzz GPOS), habillage polygonal en L et normalisation canonique.',
      'exp.t4': 'Structures Zéro Allocation',
      'exp.i4': 'Conception d\'allocateurs Arena et de buffers Slab en Rust pour un comportement déterministe sans ramasse-miettes.',

      'tech.lblCore': 'Langages & Cœur',
      'tech.lblSystems': 'Systèmes & Architecture',
      'tech.lblAi': 'IA & Recherche Sémantique',
      'tech.lblTooling': 'Outils & Environnement',

      'contact.formTitle': 'Envoyer un Message Direct',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.labelName': 'Nom / Pseudo',
      'contact.phName': 'Votre nom ou organisation',
      'contact.labelTitle': 'Objet',
      'contact.phTitle': 'ex. Offre d\'emploi / Conseil systèmes Rust / Projet',
      'contact.labelMessage': 'Message',
      'contact.phMessage': 'Décrivez le projet, le défi technique ou l\'opportunité...',
      'contact.githubNotice': 'L\'envoi ouvre une nouvelle Issue sur GitHub. Pour recevoir les réponses du développeur, veuillez suivre les notifications et messages sur GitHub.',
      'contact.btn': 'Continuer vers GitHub Issue',
      'contact.infoTitle': 'Disponibilité & Réponses',
      'contact.statusText': 'Réponse sous 24 à 48 heures ouvrées',
      'contact.infoText': 'Chaque message est lu personnellement. Idéal pour échanger sur des projets systèmes, de l\'optimisation de code ou de l\'open source.',
      'contact.channelsTitle': 'Autres Canaux',
      'contact.chGithub': 'Profil GitHub',
      'contact.chMitmachim': 'Mitmachim Top (@המלאך)',
      'contact.chBina': 'Bina Top (@המלאך)',

      'footer.tagline': 'Ingénierie système, performance et open source.',
      'footer.top': '↑ Haut de page'
    }
  };

  const supportedLangs = ['he', 'en', 'fr'];
  const langLabels = { he: 'עברית', en: 'EN', fr: 'FR' };

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem('amlaach_lang');
      if (supportedLangs.includes(saved)) return saved;
    } catch (e) {}
    const navLang = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    if (navLang.startsWith('he') || navLang.startsWith('iw')) return 'he';
    if (navLang.startsWith('fr')) return 'fr';
    return 'en';
  }

  let currentLang = detectInitialLanguage();
  let currentTheme = localStorage.getItem('amlaach_theme') || 'dark';

  // DOM Elements
  const langSelector = document.getElementById('lang-selector');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');
  const contactForm = document.getElementById('contact-form');
  const backToTopBtn = document.getElementById('back-to-top');

  // --------------------------------------------------------------------------
  // 2. Year & Copyright
  // --------------------------------------------------------------------------
  function initYear() {
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // --------------------------------------------------------------------------
  // 3. Language & i18n Logic
  // --------------------------------------------------------------------------
  function updateLangSelectorUI() {
    if (!langSelector) return;
    langSelector.innerHTML = '';

    supportedLangs.forEach(lang => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lang-btn ${lang === currentLang ? 'active' : ''}`;
      btn.textContent = langLabels[lang];
      btn.setAttribute('aria-label', `Switch to ${langLabels[lang]}`);
      btn.setAttribute('aria-pressed', lang === currentLang ? 'true' : 'false');
      btn.addEventListener('click', () => setLanguage(lang));
      langSelector.appendChild(btn);
    });
  }

  function setLanguage(lang, persist = true) {
    if (!supportedLangs.includes(lang)) lang = 'en';
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem('amlaach_lang', lang);
      } catch (e) {}
    }

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';

    updateLangSelectorUI();

    if (translations[lang] && translations[lang]['page.title']) {
      document.title = translations[lang]['page.title'];
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        const val = translations[lang][key];
        if (val.indexOf('<bdi') !== -1) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn && translations[lang]) {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.textContent = translations[lang][isOpen ? 'nav.menuClose' : 'nav.menuToggle'] || mobileMenuBtn.textContent;
    }

    document.querySelectorAll('.unit-specs-toggle').forEach(btn => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const labelEl = btn.querySelector('[data-i18n]');
      if (labelEl && translations[lang]) {
        const key = isExpanded ? 'proj.toggleSpecsHide' : 'proj.toggleSpecsShow';
        labelEl.textContent = translations[lang][key] || labelEl.textContent;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang] && translations[lang][key]) {
        el.placeholder = translations[lang][key];
      }
    });

    if (themeToggleBtn && translations[lang] && translations[lang]['theme.toggle']) {
      themeToggleBtn.setAttribute('aria-label', translations[lang]['theme.toggle']);
    }
  }

  // --------------------------------------------------------------------------
  // 4. Theme Management
  // --------------------------------------------------------------------------
  function updateThemeToggleUI(theme) {
    if (!themeToggleBtn) return;
    const iconSpan = themeToggleBtn.querySelector('.theme-icon') || themeToggleBtn;
    if (iconSpan) {
      iconSpan.textContent = theme === 'dark' ? '◐' : '☼';
    }
  }

  let redrawStaticGrid = null;

  function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('amlaach_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#060a12' : '#eef2f7');
    }
    updateThemeToggleUI(theme);
    if (typeof redrawStaticGrid === 'function') {
      redrawStaticGrid();
    }
  }

  // --------------------------------------------------------------------------
  // 5. Computational Grid Background
  // --------------------------------------------------------------------------
  function initGrid() {
    const canvas = document.getElementById('grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width, height, dpr;
    let nodes = [];
    let activeNodes = [];
    let connections = [];
    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    let rafId = null;

    function isAnimated() {
      return !prefersReducedMotion && width >= 768;
    }

    function buildStaticLayer() {
      if (!staticCtx || !width || !height) return;
      staticCanvas.width = Math.floor(width * dpr);
      staticCanvas.height = Math.floor(height * dpr);
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      staticCtx.clearRect(0, 0, width, height);

      const spacing = width < 480 ? 100 : (width < 768 ? 80 : 60);
      const gridColor = currentTheme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      const accentRgb = currentTheme === 'dark' ? '100,180,255' : '0,100,200';

      staticCtx.strokeStyle = gridColor;
      staticCtx.lineWidth = 0.5;
      staticCtx.beginPath();
      for (let x = 0; x <= width; x += spacing) {
        staticCtx.moveTo(x, 0); staticCtx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += spacing) {
        staticCtx.moveTo(0, y); staticCtx.lineTo(width, y);
      }
      staticCtx.stroke();

      nodes.forEach(n => {
        if (n.active && isAnimated()) return;
        staticCtx.fillStyle = n.active
          ? `rgba(${accentRgb},${(n.baseOpacity * 2).toFixed(3)})`
          : (currentTheme === 'dark' ? `rgba(255,255,255,${n.baseOpacity})` : `rgba(0,0,0,${n.baseOpacity})`);
        staticCtx.beginPath();
        staticCtx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        staticCtx.fill();
      });

      if (isAnimated()) {
        staticCtx.strokeStyle = gridColor;
        staticCtx.lineWidth = 0.5;
        connections.forEach(c => {
          staticCtx.beginPath();
          staticCtx.moveTo(c.n1.x, c.n1.y);
          staticCtx.lineTo(c.n2.x, c.n2.y);
          staticCtx.stroke();
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      buildStaticLayer();
      renderFrame(performance.now());
      syncLoop();
    }

    function initNodes() {
      nodes = [];
      activeNodes = [];
      connections = [];
      const spacing = width < 480 ? 100 : (width < 768 ? 80 : 60);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          if (Math.random() > 0.7) {
            const node = {
              x: i * spacing,
              y: j * spacing,
              baseOpacity: Math.random() * 0.07 + 0.08,
              pulsePhase: Math.random() * Math.PI * 2,
              active: Math.random() > 0.9
            };
            nodes.push(node);
            if (node.active) activeNodes.push(node);
          }
        }
      }

      const numConnections = width < 768 ? 0 : 3;
      for (let i = 0; i < numConnections; i++) {
        if (nodes.length > 2) {
          const n1 = nodes[Math.floor(Math.random() * nodes.length)];
          const n2 = nodes[Math.floor(Math.random() * nodes.length)];
          connections.push({ n1, n2, progress: 0 });
        }
      }
    }

    let lastTime = 0;
    const fpsInterval = 1000 / 20; // 20fps

    function renderFrame(time) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(staticCanvas, 0, 0, width, height);

      if (!isAnimated()) return;

      const accentRgb = currentTheme === 'dark' ? '100,180,255' : '0,100,200';
      const accentColor = `rgba(${accentRgb},0.8)`;

      activeNodes.forEach(n => {
        const op = n.baseOpacity + Math.sin(time / 1000 + n.pulsePhase) * 0.07;
        ctx.fillStyle = `rgba(${accentRgb},${(op * 2).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      connections.forEach(c => {
        c.progress += (fpsInterval / 8000);
        if (c.progress > 1) c.progress = 0;

        const px = c.n1.x + (c.n2.x - c.n1.x) * c.progress;
        const py = c.n1.y + (c.n2.y - c.n1.y) * c.progress;

        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function draw(time) {
      if (!isAnimated()) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(draw);
      if (time - lastTime < fpsInterval) return;
      lastTime = time - (time % fpsInterval);
      renderFrame(time);
    }

    function syncLoop() {
      if (isAnimated() && rafId === null) {
        rafId = requestAnimationFrame(draw);
      } else if (!isAnimated() && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    redrawStaticGrid = () => {
      buildStaticLayer();
      if (!isAnimated()) {
        renderFrame(performance.now());
      }
    };

    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', (e) => {
        prefersReducedMotion = e.matches;
        renderFrame(performance.now());
        syncLoop();
      });
    }

    window.addEventListener('resize', resize);
    resize();
  }

  // --------------------------------------------------------------------------
  // 6. System Map (Hero section)
  // --------------------------------------------------------------------------
  function initSystemMap() {
    const container = document.getElementById('system-map');
    if (!container) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '30 35 740 335');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'AMLAACH System Map connecting domain areas to projects');
    
    const nodesData = [
      { id: 'center', label: 'AMLAACH', x: 400, y: 200, r: 12, isCenter: true },
      { id: 'sys', label: 'SYSTEMS', x: 250, y: 120, r: 8 },
      { id: 'typo', label: 'TYPOGRAPHY', x: 250, y: 280, r: 8 },
      { id: 'sec', label: 'SECURITY', x: 550, y: 120, r: 8 },
      { id: 'perf', label: 'RUNTIME', x: 550, y: 280, r: 8 },
      { id: 'hdde', label: 'HDDE', x: 100, y: 80, r: 6, link: '#project-hdde' },
      { id: 'tok', label: 'TYPESETOK', x: 100, y: 320, r: 7, link: '#project-typesetok' },
      { id: 'zerach', label: 'ZERACH', x: 700, y: 80, r: 6, link: '#project-zerach' },
      { id: 'jm', label: 'JUST MUSIC', x: 700, y: 320, r: 6, link: '#project-jm' }
    ];
    
    const linksData = [
      { source: 'center', target: 'sys' },
      { source: 'center', target: 'typo' },
      { source: 'center', target: 'sec' },
      { source: 'center', target: 'perf' },
      { source: 'sys', target: 'hdde' },
      { source: 'typo', target: 'tok' },
      { source: 'sec', target: 'zerach' },
      { source: 'perf', target: 'jm' },
      { source: 'perf', target: 'sys' },
      { source: 'perf', target: 'typo' },
      { source: 'sys', target: 'sec' }
    ];
    
    const linesGroup = document.createElementNS(svgNS, 'g');
    linksData.forEach(l => {
      const src = nodesData.find(n => n.id === l.source);
      const tgt = nodesData.find(n => n.id === l.target);
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', src.x);
      line.setAttribute('y1', src.y);
      line.setAttribute('x2', tgt.x);
      line.setAttribute('y2', tgt.y);
      line.setAttribute('stroke', 'currentColor');
      line.setAttribute('stroke-width', '1');
      line.setAttribute('stroke-opacity', '0.2');
      line.dataset.source = l.source;
      line.dataset.target = l.target;
      line.style.transition = 'stroke-opacity 0.3s, stroke 0.3s';
      
      const length = Math.hypot(tgt.x - src.x, tgt.y - src.y);
      line.style.strokeDasharray = length;
      line.style.strokeDashoffset = length;
      linesGroup.appendChild(line);
      
      setTimeout(() => {
        line.style.transition = 'stroke-dashoffset 1.5s ease-out, stroke-opacity 0.3s';
        line.style.strokeDashoffset = '0';
      }, 100);
    });
    svg.appendChild(linesGroup);
    
    const nodesGroup = document.createElementNS(svgNS, 'g');
    nodesData.forEach((n, i) => {
      const g = document.createElementNS(svgNS, 'g');
      g.style.cursor = n.link ? 'pointer' : 'default';
      g.style.opacity = '0';
      g.style.transition = 'opacity 0.5s ease-out';
      
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', n.x);
      circle.setAttribute('cy', n.y);
      circle.setAttribute('r', n.r);
      circle.setAttribute('fill', 'currentColor');
      circle.setAttribute('fill-opacity', '0.8');
      
      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', n.x);
      text.setAttribute('y', n.y + n.r + 15);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', 'currentColor');
      text.setAttribute('font-size', n.isCenter ? '17px' : '14px');
      text.setAttribute('font-weight', '600');
      text.setAttribute('font-family', 'monospace');
      text.style.paintOrder = 'stroke';
      text.style.stroke = 'var(--bg-deep)';
      text.style.strokeWidth = '4px';
      text.style.strokeLinejoin = 'round';
      text.textContent = n.label;
      
      if (n.link) {
        const hitArea = document.createElementNS(svgNS, 'circle');
        hitArea.setAttribute('cx', n.x);
        hitArea.setAttribute('cy', n.y);
        hitArea.setAttribute('r', '26');
        hitArea.setAttribute('fill', 'transparent');
        g.appendChild(hitArea);
      }

      g.appendChild(circle);
      g.appendChild(text);
      nodesGroup.appendChild(g);
      
      const highlightNode = (active) => {
        circle.setAttribute('fill', active ? 'var(--accent, #38bdf8)' : 'currentColor');
        circle.setAttribute('fill-opacity', active ? '1' : '0.8');
        Array.from(linesGroup.children).forEach(line => {
          if (line.dataset.source === n.id || line.dataset.target === n.id) {
            line.setAttribute('stroke', active ? 'var(--accent, #38bdf8)' : 'currentColor');
            line.setAttribute('stroke-opacity', active ? '0.8' : '0.2');
          }
        });
      };

      g.addEventListener('mouseenter', () => highlightNode(true));
      g.addEventListener('mouseleave', () => highlightNode(false));

      if (n.link) {
        const navigate = () => {
          const targetSection = document.querySelector(n.link);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
          }
        };

        g.classList.add('system-map-node');
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'link');
        g.setAttribute('aria-label', `Jump to ${n.label}`);
        g.addEventListener('focus', () => highlightNode(true));
        g.addEventListener('blur', () => highlightNode(false));
        g.addEventListener('click', (e) => {
          e.preventDefault();
          navigate();
        });
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate();
          }
        });
      }
      
      setTimeout(() => {
        g.style.opacity = '1';
      }, 200 + i * 100);
    });
    
    svg.appendChild(nodesGroup);
    container.innerHTML = '';
    container.appendChild(svg);
  }

  // --------------------------------------------------------------------------
  // 7. Scroll Spy Navigation Highlighting
  // --------------------------------------------------------------------------
  function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-links .nav-item');
    const sections = document.querySelectorAll('main section[id]');
    const layerDots = document.querySelectorAll('.layer-progress .dot');

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    function setActiveSection(currentId) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
      layerDots.forEach(item => {
        const target = item.getAttribute('href') ? item.getAttribute('href').replace('#', '') : '';
        item.classList.toggle('active', target === currentId);
      });
    }

    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      if (window.scrollY < 100) {
        setActiveSection(sections[0].getAttribute('id'));
        return;
      }
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.getAttribute('id'));
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    const lastSectionId = sections[sections.length - 1].getAttribute('id');
    window.addEventListener('scroll', () => {
      if (window.scrollY < 100) {
        setActiveSection(sections[0].getAttribute('id'));
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(lastSectionId);
      }
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 8. Section Entrance Animations
  // --------------------------------------------------------------------------
  function initSectionAnimations() {
    const sections = document.querySelectorAll('section');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach(s => s.classList.add('visible'));
      return;
    }

    document.documentElement.classList.add('js-anim');

    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.classList.add('visible');
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    sections.forEach(s => {
      if (s.id === 'projects') return;
      observer.observe(s);
    });
  }

  // --------------------------------------------------------------------------
  // 9. Project Micro-Diagrams (Data-Flow Pipelines)
  // --------------------------------------------------------------------------
  function initProjectDiagrams() {
    const diagrams = {
      'typesetok': ['STORY_UI', 'TOKB_IPC', 'TOK-CORE', 'TOK-TYPESET', 'BOX [pt]', 'PDF/X-1a'],
      'hdde': ['INGEST', 'DECAY', 'A-LIFE', 'UTILITY', 'COMMIT', 'PROPAGATE'],
      'zerach': ['PATH_REQ', 'DRIVE_GUARD', 'ALLOWLIST_FS', 'ANTI_SPOOF', 'SAFE_IO'],
      'jm': ['SYMPHONIA', 'DECODE', 'LOCKFREE_RING', 'EQ_DSP', 'CPAL_OUT']
    };
    
    Object.keys(diagrams).forEach(key => {
      const containers = document.querySelectorAll(`.project-diagram[data-diagram="${key}"]`);
      containers.forEach(container => {
        const steps = diagrams[key];
        const flow = document.createElement('div');
        flow.className = 'diagram-flow';
        flow.setAttribute('dir', 'ltr');

        steps.forEach((step, i) => {
          const node = document.createElement('span');
          node.className = 'diagram-node';
          node.textContent = step;
          flow.appendChild(node);

          if (i < steps.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'diagram-arrow';
            arrow.setAttribute('aria-hidden', 'true');
            arrow.textContent = '→';
            flow.appendChild(arrow);
          }
        });

        container.innerHTML = '';
        container.appendChild(flow);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. Contact Form Logic — Prefilled GitHub Issue
  // --------------------------------------------------------------------------
  function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const titleInput = document.getElementById('contact-title');
      const msgInput = document.getElementById('contact-message');

      const senderName = nameInput ? nameInput.value.trim() : '';
      const subject = titleInput ? titleInput.value.trim() : '';
      const messageContent = msgInput ? msgInput.value.trim() : '';

      if (!subject || !messageContent) return;

      const issueTitle = `[Contact]: ${subject}`;
      const issueBody = [
        '### Portfolio Contact Inquiry',
        '',
        `**From:** ${senderName || 'Anonymous'}`,
        `**Subject:** ${subject}`,
        `**Date:** ${new Date().toISOString()}`,
        '',
        '---',
        '',
        messageContent
      ].join('\n');

      const githubUrl = `https://github.com/AMLAACH/personal-site/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;

      window.open(githubUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // --------------------------------------------------------------------------
  // 11. Smooth Back to Top
  // --------------------------------------------------------------------------
  function initBackToTop() {
    if (!backToTopBtn) return;
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11.5. Magnetic Void Gateway & Deterministic Timeline Engine
  // --------------------------------------------------------------------------
  function initMagneticVoid() {
    const stage = document.getElementById('void-stage');
    const gateway = document.getElementById('void-gateway');
    const narrativeSection = document.getElementById('void-narrative');
    const narrativeLine = document.getElementById('narrative-line');
    const btnJourney = document.getElementById('btn-journey');
    const btnSkip = document.getElementById('btn-skip');
    const mainContent = document.getElementById('main-content');
    const projectsSection = document.getElementById('projects');

    if (!stage || !gateway || !narrativeSection || !narrativeLine) return;

    const VOID_SEEN_KEY = 'amlaach_void_entered';
    let hasEnteredVoid = false;
    try {
      hasEnteredVoid = sessionStorage.getItem(VOID_SEEN_KEY) === '1';
    } catch (e) {}

    if (hasEnteredVoid || (window.location.hash && document.querySelector(window.location.hash))) {
      stage.remove();
      document.body.classList.remove('is-void-locked');
      if (mainContent) mainContent.removeAttribute('inert');
      return;
    }

    function markVoidEntered() {
      try {
        sessionStorage.setItem(VOID_SEEN_KEY, '1');
      } catch (e) {}
    }

    document.body.classList.add('is-void-locked');
    if (mainContent) mainContent.setAttribute('inert', '');

    const SCRIPTS = {
      he: [
        { text: 'חושבים שראיתם הכל?', mode: 'rise', fadeIn: 650, hold: 1150, fadeOut: 450, gap: 300 },
        { text: 'עוד לא ראיתם כלום.', mode: 'focus', fadeIn: 480, hold: 1050, fadeOut: 400, gap: 380 },
        { text: 'רוב האתרים נבנו כדי שתגללו.', mode: 'sweep', fadeIn: 580, hold: 1200, fadeOut: 420, gap: 260 },
        { text: 'המערכות שלי נבנו כדי שלא תוכלו להוריד את העיניים.', mode: 'focus', fadeIn: 620, hold: 1450, fadeOut: 450, gap: 350 },
        { text: 'אפס הקצאות מיותרות. אפס רעש. הנדסה טהורה.', mode: 'sweep', fadeIn: 560, hold: 1450, fadeOut: 450, gap: 450 },
        { text: 'תנשמו.', mode: 'breath', fadeIn: 480, hold: 820, fadeOut: 380, gap: 820 },
        { text: 'ברוכים הבאים למוח שלי.', mode: 'breath', fadeIn: 680, hold: 1350, fadeOut: 550, gap: 200 }
      ],
      en: [
        { text: 'Think you have seen it all?', mode: 'rise', fadeIn: 650, hold: 1150, fadeOut: 450, gap: 300 },
        { text: 'You haven\'t seen anything yet.', mode: 'focus', fadeIn: 480, hold: 1050, fadeOut: 400, gap: 380 },
        { text: 'Most sites are built for scrolling.', mode: 'sweep', fadeIn: 580, hold: 1200, fadeOut: 420, gap: 260 },
        { text: 'My systems are built so you cannot look away.', mode: 'focus', fadeIn: 620, hold: 1450, fadeOut: 450, gap: 350 },
        { text: 'Zero wasted allocations. Zero noise. Pure engineering.', mode: 'sweep', fadeIn: 560, hold: 1450, fadeOut: 450, gap: 450 },
        { text: 'Breathe.', mode: 'breath', fadeIn: 480, hold: 820, fadeOut: 380, gap: 820 },
        { text: 'Welcome to my mind.', mode: 'breath', fadeIn: 680, hold: 1350, fadeOut: 550, gap: 200 }
      ],
      fr: [
        { text: 'Vous pensez avoir tout vu ?', mode: 'rise', fadeIn: 650, hold: 1150, fadeOut: 450, gap: 300 },
        { text: 'Vous n\'avez encore rien vu.', mode: 'focus', fadeIn: 480, hold: 1050, fadeOut: 400, gap: 380 },
        { text: 'La plupart des sites sont faits pour défiler.', mode: 'sweep', fadeIn: 580, hold: 1200, fadeOut: 420, gap: 260 },
        { text: 'Mes systèmes sont conçus pour captiver votre regard.', mode: 'focus', fadeIn: 620, hold: 1450, fadeOut: 450, gap: 350 },
        { text: 'Zéro allocation superflue. Zéro bruit. Ingénierie pure.', mode: 'sweep', fadeIn: 560, hold: 1450, fadeOut: 450, gap: 450 },
        { text: 'Respirez.', mode: 'breath', fadeIn: 480, hold: 820, fadeOut: 380, gap: 820 },
        { text: 'Bienvenue dans mon esprit.', mode: 'breath', fadeIn: 680, hold: 1350, fadeOut: 550, gap: 200 }
      ]
    };

    let beats = [];
    let TOTAL_DURATION = 0;

    function buildBeats(lang) {
      const script = SCRIPTS[lang] || SCRIPTS.en;
      let cursor = 0;
      beats = script.map((item) => {
        const start = cursor;
        const end = start + item.fadeIn + item.hold + item.fadeOut;
        cursor = end + item.gap;
        return { ...item, start, end };
      });
      TOTAL_DURATION = cursor;
    }

    const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const easeInCubic = (t) => t * t * t;
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const state = {
      active: false,
      paused: false,
      elapsedMs: 0,
      lastTs: null,
      rafId: null,
      renderedIndex: -1
    };

    function stopTimeline() {
      state.active = false;
      if (state.rafId !== null) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    }

    function releaseOverlay(targetSection, instant) {
      stopTimeline();
      document.body.classList.remove('is-void-locked');
      if (mainContent) mainContent.removeAttribute('inert');

      stage.classList.add('is-exiting');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      window.setTimeout(() => stage.remove(), 750);
    }

    function renderAt(elapsed) {
      if (elapsed >= TOTAL_DURATION) {
        releaseOverlay(null, false);
        return;
      }

      const idx = beats.findIndex((b) => elapsed >= b.start && elapsed <= b.end);
      if (idx === -1) {
        narrativeLine.style.opacity = '0';
        return;
      }

      const beat = beats[idx];
      if (state.renderedIndex !== idx) {
        narrativeLine.textContent = beat.text;
        state.renderedIndex = idx;
      }

      const local = elapsed - beat.start;
      let opacity = 1;
      let transform = 'translate3d(0, 0, 0)';
      let filter = 'none';
      let clipPath = 'inset(0 0% 0 0%)';
      let spacingEm = 0;

      if (prefersReducedMotion) {
        if (local < beat.fadeIn) opacity = clamp01(local / beat.fadeIn);
        else if (local >= beat.fadeIn + beat.hold) {
          opacity = 1 - clamp01((local - beat.fadeIn - beat.hold) / beat.fadeOut);
        }
      } else if (beat.mode === 'focus') {
        if (local < beat.fadeIn) {
          const p = easeOutExpo(clamp01(local / beat.fadeIn));
          opacity = p;
          transform = `scale(${(1.07 - p * 0.07).toFixed(4)})`;
          filter = `blur(${((1 - p) * 8).toFixed(2)}px)`;
        } else if (local < beat.fadeIn + beat.hold) {
          const p = clamp01((local - beat.fadeIn) / beat.hold);
          transform = `scale(${(1 - p * 0.01).toFixed(4)})`;
        } else {
          const p = easeInCubic(clamp01((local - beat.fadeIn - beat.hold) / beat.fadeOut));
          opacity = 1 - p;
          transform = `scale(${(0.99 - p * 0.04).toFixed(4)})`;
          filter = `blur(${(p * 4).toFixed(2)}px)`;
        }
      } else if (beat.mode === 'sweep') {
        if (local < beat.fadeIn) {
          const p = easeOutExpo(clamp01(local / beat.fadeIn));
          opacity = Math.min(1, p * 1.4);
          const insetX = ((1 - p) * 48).toFixed(2);
          clipPath = `inset(0 ${insetX}% 0 ${insetX}%)`;
          spacingEm = (1 - p) * 0.04;
        } else if (local < beat.fadeIn + beat.hold) {
          const p = clamp01((local - beat.fadeIn) / beat.hold);
          spacingEm = p * 0.012;
        } else {
          const p = easeInCubic(clamp01((local - beat.fadeIn - beat.hold) / beat.fadeOut));
          opacity = 1 - p;
          const insetX = (p * 46).toFixed(2);
          clipPath = `inset(0 ${insetX}% 0 ${insetX}%)`;
          spacingEm = 0.012 + p * 0.02;
        }
      } else if (beat.mode === 'breath') {
        if (local < beat.fadeIn) {
          const p = easeOutExpo(clamp01(local / beat.fadeIn));
          opacity = p;
          transform = `scale(${(0.97 + p * 0.03).toFixed(4)})`;
        } else if (local < beat.fadeIn + beat.hold) {
          const p = clamp01((local - beat.fadeIn) / beat.hold);
          transform = `scale(${(1 + Math.sin(p * Math.PI) * 0.018).toFixed(4)})`;
        } else {
          const p = easeInCubic(clamp01((local - beat.fadeIn - beat.hold) / beat.fadeOut));
          opacity = 1 - p;
          transform = `scale(${(1 + p * 0.025).toFixed(4)})`;
          filter = `blur(${(p * 3).toFixed(2)}px)`;
        }
      } else {
        // Default: 'rise'
        if (local < beat.fadeIn) {
          const p = easeOutExpo(clamp01(local / beat.fadeIn));
          opacity = p;
          transform = `translate3d(0, ${((1 - p) * 18).toFixed(2)}px, 0)`;
          filter = `blur(${((1 - p) * 5).toFixed(2)}px)`;
          spacingEm = (1 - p) * -0.02;
        } else if (local < beat.fadeIn + beat.hold) {
          const p = clamp01((local - beat.fadeIn) / beat.hold);
          spacingEm = p * 0.016;
        } else {
          const p = easeInCubic(clamp01((local - beat.fadeIn - beat.hold) / beat.fadeOut));
          opacity = 1 - p;
          transform = `translate3d(0, ${(-p * 12).toFixed(2)}px, 0)`;
          spacingEm = 0.016 + p * 0.01;
        }
      }

      narrativeLine.style.opacity = opacity.toFixed(4);
      narrativeLine.style.transform = transform;
      narrativeLine.style.filter = filter;
      narrativeLine.style.clipPath = clipPath;
      narrativeLine.style.letterSpacing = `${spacingEm.toFixed(4)}em`;
    }

    function tick(now) {
      if (!state.active || state.paused) return;

      if (state.lastTs !== null) {
        const dt = Math.min(now - state.lastTs, 100);
        state.elapsedMs += dt;
      }
      state.lastTs = now;

      renderAt(state.elapsedMs);

      if (state.active && !state.paused) {
        state.rafId = window.requestAnimationFrame(tick);
      }
    }

    function startTimeline() {
      buildBeats(currentLang);
      state.active = true;
      state.paused = document.visibilityState !== 'visible';
      state.elapsedMs = 0;
      state.lastTs = null;
      state.renderedIndex = -1;
      if (!state.paused) {
        state.rafId = window.requestAnimationFrame(tick);
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!state.active) return;

      if (document.visibilityState !== 'visible') {
        state.paused = true;
        state.lastTs = null;
        if (state.rafId !== null) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
      } else if (state.paused) {
        state.paused = false;
        state.lastTs = null;
        state.rafId = window.requestAnimationFrame(tick);
      }
    });

    if (btnSkip) {
      btnSkip.addEventListener('click', () => {
        markVoidEntered();
        releaseOverlay(projectsSection, true);
      });
    }

    if (btnJourney) {
      btnJourney.addEventListener('click', () => {
        markVoidEntered();
        gateway.classList.add('is-dissolving');
        window.setTimeout(() => {
          gateway.hidden = true;
          narrativeSection.hidden = false;
          startTimeline();
        }, 420);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 11.6. Systems Registry Interactions (Filters, Inspector Tabs, Contact Handoff)
  // --------------------------------------------------------------------------
  function initProjectsRegistry() {
    // Domain filter chips
    const filterChips = document.querySelectorAll('.registry-filters .filter-chip');
    const systemItems = document.querySelectorAll('#projects [data-domain]');

    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter');
        filterChips.forEach((c) => c.classList.toggle('active', c === chip));

        systemItems.forEach((item) => {
          const domain = item.getAttribute('data-domain');
          item.hidden = !(filter === 'all' || domain === filter);
        });
      });
    });

    // TypesetOK interactive subsystem tabs
    const bpTabs = document.querySelectorAll('.blueprint-tabs .bp-tab');
    const bpPanels = document.querySelectorAll('.sys-blueprint .blueprint-panel');

    bpTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        bpTabs.forEach((t) => {
          const isMatch = t === tab;
          t.classList.toggle('active', isMatch);
          t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });
        bpPanels.forEach((panel) => {
          const isMatch = panel.getAttribute('data-panel') === target;
          panel.classList.toggle('active', isMatch);
          panel.hidden = !isMatch;
        });
      });
    });

    // Seamless handoff from any system or handoff bar to #contact
    const contactSection = document.getElementById('contact');
    const contactTitle = document.getElementById('contact-title');
    const contactMsg = document.getElementById('contact-message');

    document.querySelectorAll('.sys-inquire-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sysName = btn.getAttribute('data-system') || '';
        if (contactTitle && sysName) {
          contactTitle.value = `[Architecture]: ${sysName}`;
        }
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.setTimeout(() => {
            if (contactMsg) contactMsg.focus();
          }, 480);
        }
      });
    });

    const handoffBtn = document.getElementById('btn-handoff-contact');
    if (handoffBtn && contactSection) {
      handoffBtn.addEventListener('click', (e) => {
        e.preventDefault();
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(() => {
          const nameInput = document.getElementById('contact-name');
          if (nameInput) nameInput.focus();
        }, 480);
      });
    }

    // Mobile accordion for secondary system cards (SYS-02..SYS-04)
    document.querySelectorAll('.unit-specs-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.sys-spec-unit');
        const body = card ? card.querySelector('.unit-accordion-body') : null;
        if (!body) return;

        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !isExpanded;
        btn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        body.classList.toggle('is-collapsed', !nextExpanded);

        const labelEl = btn.querySelector('[data-i18n]');
        if (labelEl && translations[currentLang]) {
          const key = nextExpanded ? 'proj.toggleSpecsHide' : 'proj.toggleSpecsShow';
          labelEl.setAttribute('data-i18n', key);
          labelEl.textContent = translations[currentLang][key] || labelEl.textContent;
        }
      });
    });

    // Just Music compact unit tabs
    document.querySelectorAll('.unit-tabs').forEach((tabGroup) => {
      const card = tabGroup.closest('.sys-spec-unit');
      const tabs = tabGroup.querySelectorAll('.unit-tab');
      const panels = card ? card.querySelectorAll('.unit-panel') : [];

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-unit-tab');
          tabs.forEach((t) => {
            const isMatch = t === tab;
            t.classList.toggle('active', isMatch);
            t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
          });
          panels.forEach((panel) => {
            const isMatch = panel.getAttribute('data-unit-panel') === target;
            panel.classList.toggle('active', isMatch);
            panel.hidden = !isMatch;
          });
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11.7. Collapsible Mobile Header Drawer
  // --------------------------------------------------------------------------
  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('header-drawer');
    if (!menuBtn || !drawer) return;

    function setOpen(open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
      if (translations[currentLang]) {
        menuBtn.textContent = translations[currentLang][open ? 'nav.menuClose' : 'nav.menuToggle'] || menuBtn.textContent;
      }
    }

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('.nav-item').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 12. Initialization
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang, false);
    initMagneticVoid();
    initMobileMenu();
    initYear();
    setTheme(currentTheme);
    initGrid();
    initSystemMap();
    initScrollSpy();
    initSectionAnimations();
    initProjectDiagrams();
    initProjectsRegistry();
    initContactForm();
    initBackToTop();
    
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }
  });

})();
