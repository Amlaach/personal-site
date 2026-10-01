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

      'intro.status': 'זמין לאתגרי מערכות ליבה, ביצועי קצה וארכיטקטורה',
      'intro.role': 'מהנדס תוכנה • מערכות ליבה, אלגוריתמים וביצועי קצה',
      'intro.bio': 'בונה תשתיות קוד ביצועיות ודטרמיניסטיות ב-Rust ו-Python. מתמחה בתכנון מערכות ללא הקצאות זיכרון (Zero-Allocation), מנועי חיפוש סמנטי היברידיים והרצת מודלי שפה מקומיים על חומרה צרכנית ללא תלות בענן.',
      'intro.ctaProjects': 'סקירת פרויקטים וקוד ↓',
      'intro.ctaContact': 'יצירת קשר ישירה',
      'intro.githubLink': 'פרופיל GitHub',

      'pillar.zeroAlloc.title': 'Zero-Allocation Systems',
      'pillar.zeroAlloc.desc': 'ארכיטקטורות מבוססות SoA/ECS לביטול הקצאות ב-Heap ומניעת השהיות בלתי צפויות.',
      'pillar.localAi.title': 'AI & Local Retrieval',
      'pillar.localAi.desc': 'חיפוש היברידי (BM25 + Dense Vectors) ואינדוקס מקומי של מעל 594,000 רשומות ללא GPU.',
      'pillar.hardware.title': 'Hardware-First Code',
      'pillar.hardware.desc': 'ניצול ישיר של L1/L2 Cache, וקטוריזציית SIMD ומניעת שכבות הפשטה (bloat) מיותרות.',

      'proj.heading': 'פרויקטים נבחרים',
      'proj.badge': 'מערכות ליבה וקוד',
      'proj.subtext': 'קוד ומערכות שפיתחתי — ביצועים, דטרמיניזם וחיפוש סמנטי',
      'proj.flagship': 'פרויקט דגל',
      'proj.tagProduction': 'Production',
      'proj.tagTool': 'Zero Dependency',
      'proj.lblWhy': 'אתגר ארכיטקטוני',
      'proj.lblHow': 'פתרון הנדסי',
      'proj.lblOutcome': 'תוצאה בביצועים',
      'proj.linkGithub': 'צפייה במאגר הקוד ב-GitHub',

      'proj.hddeDesc': 'מנוע החלטות דינמי ללא הקצאות זיכרון (Zero-allocation hierarchical utility & decision engine) המיועד למערכות זמן-אמת בעלות ביצועים קריטיים.',
      'proj.hddeWhy': 'ביטול מוחלט של הקצאות זיכרון דינמיות ב-Heap ומניעת פיצול זיכרון בזמן הערכת עצי החלטה.',
      'proj.hddeHow': 'ייצוג הצומתים בחוצצי זיכרון רציפים (מבנה SoA/ECS) השומר על המידע ב-L1/L2 Cache ומצמצם Latency.',
      'proj.hddeOutcome': '0 הקצאות בנתיב הריצה הקריטי (Hot Path), תזמון דטרמיניסטי ועמידה בעומסים ללא GC pauses.',

      'proj.otzariaDesc': 'מנוע חיפוש סמנטי היברידי לספריית "אוצריא" המשלב התאמה לקסיקלית מדויקת (BM25) עם הטמעות וקטוריות צפופות (Dense Embeddings).',
      'proj.otzariaWhy': 'אפשרות לחיפוש עמוק לפי משמעות והקשר במאות אלפי טקסטים תורניים, היכן שחיפוש מילים רגיל נכשל.',
      'proj.otzariaHow': 'שימוש במודל Qwen3 0.6B שעבר התאמה למורפולוגיה עברית, עם איחוד תוצאות מבוסס Reciprocal Rank Fusion.',
      'proj.otzariaOutcome': 'שליפה מהירה מעל 594,000 קישורים באופן מקומי לחלוטין (On-device) על מחשב אישי רגיל ללא GPU.',

      'proj.jmDesc': 'נגן אודיו קל משקל ומהיר במיוחד הבנוי על תקני רשת טהורים ללא פרימוורקים כבדים או חבילות צד-שלישי.',
      'proj.jmWhy': 'נגני אודיו מודרניים סובלים מ-Bloat של 50MB-100MB של פרימוורקים עבור משימת ניגון בסיסית.',
      'proj.jmHow': 'מימוש מבוסס Web Audio API ישיר ב-Vanilla JS ללא תלות בספריות חיצוניות ועם ניהול זיכרון הדוק.',
      'proj.jmOutcome': 'פתיחה וטעינה מיידית (< 50ms), צריכת RAM אפסית וניגון שמע נטול השהיות.',

      'phil.heading': 'עקרונות הנדסיים',
      'phil.badge': 'איך אני חושב',
      'phil.subtext': 'עקרונות מנחים בתכנון מערכות, אופטימיזציה וכתיבת קוד ליבה',
      'phil.p1Title': 'חומרה קודמת לאבסטרקציה',
      'phil.p1Desc': 'אני מתמקד בפרטים שקל לפספס: דפוסי גישה לזיכרון, ניצול L1/L2 Cache, וקטוריזציה ומחיר ה-Context Switching. לפני שמוסיפים שרתים או שכבות עקיפה — מבינים בדיוק היכן הקוד נעצר על החומרה הקיימת.',
      'phil.p2Title': 'דטרמיניזם וניהול זיכרון',
      'phil.p2Desc': 'במערכות ביצועים, הקצאות ב-Heap הן חוב טכני שמביא לפיצול זיכרון והשהיות בלתי צפויות. תכנון בעזרת Arena Allocators, SoA וחוצצים רציפים מאפשר תזמון מובטח וביצועים יציבים תחת עומס.',
      'phil.p3Title': 'פשטות רדיקלית (Zero Slop)',
      'phil.p3Desc': 'כל תלות חיצונית וכל שכבת הפשטה חייבות להצדיק את קיומן מדי יום. קוד נקי, ממוקד ומדויק מייצר פחות שטח פנים לתקלות, קל יותר לאימות ומחזיק מעמד לאורך שנים.',

      'exp.heading': 'מחקר וניסויים פעילים',
      'exp.badge': 'R&D',
      'exp.subtext': 'חקירה מעשית של אלגוריתמים, ביצועי חומרה ומבני נתונים',
      'exp.t1': 'הרצת AI על מעבדי CPU',
      'exp.i1': 'וקטוריזציית SIMD (AVX2/NEON) ומבני זיכרון מותאמים להרצה מהירה של מודלי שפה מקוונטזים על מעבדים ביתיים ללא תלות ב-GPU ייעודי.',
      'exp.t2': 'רוחב פס ב-MoE',
      'exp.i2': 'חקירת צווארי בקבוק ב-RAM בעת החלפה דינמית של משקולות מומחים ברשתות Mixture-of-Experts ואופטימיזציית Cache Locality.',
      'exp.t3': 'חיפוש וקטורי בעברית',
      'exp.i3': 'בדיקת טוקנייזרים מורפולוגיים ייעודיים לעברית והטמעות מקוונטזות (INT4/INT8) לשליפה מדויקת ממאגרי טקסט היסטוריים ותורניים.',
      'exp.t4': 'מבני נתונים ללא הקצאות',
      'exp.i4': 'תכנון ומימוש של Arena Allocators ו-Slab Buffers ב-Rust לפעולה דטרמיניסטית במערכות ללא מערכת איסוף זבל (Garbage Collector).',

      'tech.heading': 'ארגז כלים טכנולוגי',
      'tech.badge': 'Stack',
      'tech.subtext': 'טכנולוגיות, שפות ותחומי התמחות מעשיים',
      'tech.lblCore': 'שפות וליבה',
      'tech.lblSystems': 'מערכות וביצועים',
      'tech.lblAi': 'AI וחיפוש סמנטי',
      'tech.lblTooling': 'אבחון וסביבה',

      'contact.heading': 'יצירת קשר ושיתוף פעולה',
      'contact.badge': 'Get in Touch',
      'contact.subtext': 'פתוח להצעות עבודה במערכות ליבה, אתגרי ביצועים וייעוץ ארכיטקטוני',
      'contact.formTitle': 'שליחת פנייה ישירה',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.formDesc': 'מלאו את הפרטים מטה. לחיצה על הכפתור תפתח עמוד פנייה מסודר ב-GitHub עם התוכן מוכן לשליחה.',
      'contact.labelName': 'שם / כינוי',
      'contact.phName': 'שם השולח או הארגון',
      'contact.labelTitle': 'נושא הפנייה',
      'contact.phTitle': 'למשל: הזדמנות תעסוקה / ייעוץ במערכות Rust / פרויקט',
      'contact.labelMessage': 'תוכן ההודעה',
      'contact.phMessage': 'תארו את הפרויקט, האתגר הטכנולוגי או המשרה המוצעת...',
      'contact.btn': 'המשך לפתיחת פנייה ב-GitHub',
      'contact.note': 'הטופס אינו שומר מידע בשרת צד-שלישי — הנתונים מועברים ישירות לדפדפן שלכם לפתיחת ה-Issue.',
      'contact.infoTitle': 'זמינות וזמן תגובה',
      'contact.statusText': 'מענה תוך 24–48 שעות בימי עבודה',
      'contact.infoText': 'כל פנייה נקראת ישירות. מתאים לפניות בנושאי הצעות עבודה במערכות ליבה, ייעוץ לביצועים, או שיתופי פעולה טכנולוגיים.',
      'contact.channelsTitle': 'ערוצים נוספים',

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

      'intro.status': 'Available for systems engineering, performance challenges & architecture',
      'intro.role': 'Software Engineer • Systems, Algorithms & High Performance',
      'intro.bio': 'Building deterministic, high-performance systems in Rust and Python. Specializing in zero-allocation memory architectures, hybrid semantic search engines, and efficient on-device AI inference without cloud dependencies.',
      'intro.ctaProjects': 'Explore Projects & Code ↓',
      'intro.ctaContact': 'Get in Touch',
      'intro.githubLink': 'GitHub Profile',

      'pillar.zeroAlloc.title': 'Zero-Allocation Systems',
      'pillar.zeroAlloc.desc': 'SoA / ECS patterns eliminating heap allocations and unpredictable latency in real-time execution.',
      'pillar.localAi.title': 'AI & Local Retrieval',
      'pillar.localAi.desc': 'Hybrid search (BM25 + Dense Vectors) indexing 594K+ items locally on consumer CPUs without GPU.',
      'pillar.hardware.title': 'Hardware-First Code',
      'pillar.hardware.desc': 'Direct L1/L2 cache locality, SIMD vectorization, and eliminating redundant abstraction bloat.',

      'proj.heading': 'Featured Projects',
      'proj.badge': 'Core Systems & Code',
      'proj.subtext': 'Open-source systems and architectures I have designed and built',
      'proj.flagship': 'Flagship Project',
      'proj.tagProduction': 'Production',
      'proj.tagTool': 'Zero Dependency',
      'proj.lblWhy': 'Architectural Challenge',
      'proj.lblHow': 'Engineering Solution',
      'proj.lblOutcome': 'Performance Outcome',
      'proj.linkGithub': 'View Repository on GitHub',

      'proj.hddeDesc': 'Zero-allocation hierarchical utility & dynamic decision engine designed for real-time, performance-critical systems.',
      'proj.hddeWhy': 'Completely eliminate heap memory allocations and fragmentation during dynamic decision tree evaluation.',
      'proj.hddeHow': 'Contiguous memory buffer representation (SoA/ECS layout) keeping nodes inside L1/L2 cache and slashing latency.',
      'proj.hddeOutcome': 'Zero allocations in the hot path, deterministic execution timing, and sustained throughput without GC pauses.',

      'proj.otzariaDesc': 'Hybrid semantic search engine for the Otzaria library combining exact lexical matching (BM25) with dense vector embeddings.',
      'proj.otzariaWhy': 'Enable deep semantic and conceptual search across hundreds of thousands of historical Hebrew texts where lexical search falls short.',
      'proj.otzariaHow': 'Fine-tuned Qwen3 0.6B for Hebrew morphology, merging results via Reciprocal Rank Fusion.',
      'proj.otzariaOutcome': 'Fast on-device retrieval across 594,000+ indexed cross-references running on standard consumer hardware without a GPU.',

      'proj.jmDesc': 'Ultra-lightweight, high-speed audio player built strictly on pure web standards without heavy frameworks or bundles.',
      'proj.jmWhy': 'Modern audio apps ship 50MB-100MB of framework bloat for straightforward audio playback.',
      'proj.jmHow': 'Direct Web Audio API implementation in vanilla JS with zero third-party packages and tight memory management.',
      'proj.jmOutcome': 'Instant cold start (< 50ms), near-zero RAM footprint, and completely stutter-free audio streaming.',

      'phil.heading': 'Engineering Philosophy',
      'phil.badge': 'How I Think',
      'phil.subtext': 'Guiding principles in system design, optimization, and low-level code',
      'phil.p1Title': 'Hardware Precedes Abstraction',
      'phil.p1Desc': 'I care about the details that are easy to overlook: memory access patterns, L1/L2 cache locality, SIMD utilization, and context-switching overhead. Before throwing more servers or abstraction layers at a problem, understand exactly why code stalls on bare metal.',
      'phil.p2Title': 'Deterministic Memory Management',
      'phil.p2Desc': 'In high-throughput systems, heap allocations are technical debt leading to fragmentation and unpredictable latency. Structuring memory with Arena Allocators, SoA layouts, and slab buffers guarantees predictable runtime timing.',
      'phil.p3Title': 'Radical Simplicity (Zero Slop)',
      'phil.p3Desc': 'Every external dependency and abstraction layer must justify its weight daily. Focused, minimal code has smaller failure surface, is easier to formally audit, and reliably lasts for years.',

      'exp.heading': 'Active Research & Experiments',
      'exp.badge': 'R&D',
      'exp.subtext': 'Hands-on exploration of algorithms, hardware limits, and data structures',
      'exp.t1': 'CPU AI Inference & SIMD',
      'exp.i1': 'SIMD (AVX2/NEON) vectorization and memory layouts to run quantized local language models fast on consumer CPUs without dedicated GPUs.',
      'exp.t2': 'MoE Memory Bandwidth',
      'exp.i2': 'Investigating RAM bandwidth bottlenecks during dynamic expert weight switching in Mixture-of-Experts architectures and optimizing cache locality.',
      'exp.t3': 'Hebrew Vector Retrieval',
      'exp.i3': 'Benchmarking morphological tokenizers and quantized embeddings (INT4/INT8) for precise semantic retrieval over complex historical texts.',
      'exp.t4': 'Zero-Allocation Data Structures',
      'exp.i4': 'Designing Arena allocators and slab buffers in Rust for deterministic runtime behavior without garbage collection overhead.',

      'tech.heading': 'Technical Tooling',
      'tech.badge': 'Stack',
      'tech.subtext': 'Core languages, systems primitives, and specialized domains',
      'tech.lblCore': 'Languages & Core',
      'tech.lblSystems': 'Systems & Architecture',
      'tech.lblAi': 'AI & Semantic Search',
      'tech.lblTooling': 'Diagnostics & Environment',

      'contact.heading': 'Contact & Collaboration',
      'contact.badge': 'Get in Touch',
      'contact.subtext': 'Open to core systems engineering roles, high-performance consulting, and architecture reviews',
      'contact.formTitle': 'Direct Contact Inquiry',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.formDesc': 'Fill out the details below. Clicking submit will open a structured GitHub Issue ready to review and send.',
      'contact.labelName': 'Name / Handle',
      'contact.phName': 'Your name or organization',
      'contact.labelTitle': 'Subject',
      'contact.phTitle': 'e.g., Engineering Role / Rust Systems Consulting / Project',
      'contact.labelMessage': 'Message Content',
      'contact.phMessage': 'Describe the project scope, technical challenge, or opportunity...',
      'contact.btn': 'Proceed to Open Issue on GitHub',
      'contact.note': 'This form stores no data on third-party servers — your input is processed locally to pre-populate the GitHub Issue.',
      'contact.infoTitle': 'Availability & Response',
      'contact.statusText': 'Response within 24–48 hours on business days',
      'contact.infoText': 'Every inquiry is read directly. Ideal for inquiries regarding systems engineering positions, performance consulting, or open-source collaboration.',
      'contact.channelsTitle': 'Alternative Channels',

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

      'intro.status': 'Disponible pour missions d\'ingénierie système, performance & architecture',
      'intro.role': 'Ingénieur Logiciel • Systèmes, Algorithmes & Haute Performance',
      'intro.bio': 'Conception de systèmes déterministes et haute performance en Rust et Python. Spécialisé dans les architectures mémoire zéro allocation, les moteurs de recherche sémantique hybrides et l\'inférence IA locale sur matériel grand public.',
      'intro.ctaProjects': 'Explorer les projets ↓',
      'intro.ctaContact': 'Me contacter',
      'intro.githubLink': 'Profil GitHub',

      'pillar.zeroAlloc.title': 'Systèmes Zéro Allocation',
      'pillar.zeroAlloc.desc': 'Structures SoA / ECS éliminant l\'allocation dynamique sur le tas et les temps de pause imprévisibles.',
      'pillar.localAi.title': 'IA & Recherche Locale',
      'pillar.localAi.desc': 'Recherche hybride (BM25 + Vecteurs denses) indexant plus de 594 000 références en local sur CPU.',
      'pillar.hardware.title': 'Code Axé Matériel',
      'pillar.hardware.desc': 'Localité de cache L1/L2, vectorisation SIMD et suppression de l\'abstraction superflue.',

      'proj.heading': 'Projets Sélectionnés',
      'proj.badge': 'Systèmes & Code',
      'proj.subtext': 'Code et architectures open source conçus et développés',
      'proj.flagship': 'Projet Phare',
      'proj.tagProduction': 'Production',
      'proj.tagTool': 'Zéro Dépendance',
      'proj.lblWhy': 'Défi Architectural',
      'proj.lblHow': 'Solution Ingénierie',
      'proj.lblOutcome': 'Résultat Performance',
      'proj.linkGithub': 'Voir le dépôt sur GitHub',

      'proj.hddeDesc': 'Moteur de décision hiérarchique dynamique zéro allocation conçu pour les systèmes temps réel critiques.',
      'proj.hddeWhy': 'Élimination totale de l\'allocation dynamique sur le tas (heap) et de la fragmentation mémoire lors de l\'évaluation des arbres de décision.',
      'proj.hddeHow': 'Disposition contiguë en mémoire (pattern SoA/ECS) maintenant les nœuds dans le cache CPU L1/L2 pour réduire la latence.',
      'proj.hddeOutcome': 'Zéro allocation sur le chemin critique (Hot Path), timing déterministe et exécution continue sans pauses GC.',

      'proj.otzariaDesc': 'Moteur de recherche sémantique hybride pour la bibliothèque Otzaria combinant précision lexicale (BM25) et plongements vectoriels.',
      'proj.otzariaWhy': 'Permettre une recherche conceptuelle et sémantique profonde dans des centaines de milliers de textes en hébreu ancien.',
      'proj.otzariaHow': 'Modèle Qwen3 0.6B adapté à la morphologie hébraïque avec fusion des rangs réciproques (RRF).',
      'proj.otzariaOutcome': 'Recherche locale rapide sur plus de 594 000 liens indexés sur un ordinateur ordinaire sans carte graphique dédiée.',

      'proj.jmDesc': 'Lecteur audio ultra léger et rapide conçu sur les standards web purs sans framework lourd.',
      'proj.jmWhy': 'Les lecteurs modernes embarquent 50 à 100 Mo de frameworks pour une tâche de lecture audio basique.',
      'proj.jmHow': 'Implémentation directe Web Audio API en Vanilla JS sans dépendance tierce et avec gestion stricte de la mémoire.',
      'proj.jmOutcome': 'Démarrage instantané (< 50ms), empreinte RAM minime et streaming audio sans aucune saccade.',

      'phil.heading': 'Principes d\'Ingénierie',
      'phil.badge': 'Ma Vision',
      'phil.subtext': 'Principes directeurs dans la conception système et le code bas niveau',
      'phil.p1Title': 'Le Matériel Précède l\'Abstraction',
      'phil.p1Desc': 'Je me focalise sur les points critiques : accès mémoire, cache L1/L2, vectorisation SIMD et coût du changement de contexte. Avant d\'ajouter des serveurs ou des couches d\'abstraction, il faut comprendre précisément où le code bute sur le matériel.',
      'phil.p2Title': 'Gestion Déterministe de la Mémoire',
      'phil.p2Desc': 'Dans les systèmes intensifs, les allocations sur le tas constituent une dette technique imprévisible. Structurer la mémoire avec des Arena Allocators et des structures SoA garantit une exécution régulière sous forte charge.',
      'phil.p3Title': 'Simplicité Radicale (Zéro Slop)',
      'phil.p3Desc': 'Chaque dépendance externe et chaque niveau d\'abstraction doivent justifier leur présence. Un code sobre et ciblé offre une surface d\'erreurs réduite et reste pérenne dans le temps.',

      'exp.heading': 'Recherche & Expérimentations',
      'exp.badge': 'R&D',
      'exp.subtext': 'Exploration pratique des algorithmes et des limites du matériel',
      'exp.t1': 'Inférence IA sur CPU & SIMD',
      'exp.i1': 'Vectorisation SIMD (AVX2/NEON) et agencement mémoire pour exécuter des modèles quantifiés sur processeurs standards sans GPU dédié.',
      'exp.t2': 'Bande Passante RAM en MoE',
      'exp.i2': 'Étude des goulets d\'étranglement lors de la permutation dynamique des experts dans les modèles Mixture-of-Experts.',
      'exp.t3': 'Recherche Vectorielle Hébreu',
      'exp.i3': 'Évaluation de tokeniseurs morphologiques et d\'embeddings quantifiés (INT4/INT8) pour la recherche sur corpus historiques.',
      'exp.t4': 'Structures Zéro Allocation',
      'exp.i4': 'Conception d\'allocateurs Arena et de buffers Slab en Rust pour un comportement déterministe sans ramasse-miettes.',

      'tech.heading': 'Boîte à Outils Technique',
      'tech.badge': 'Stack',
      'tech.subtext': 'Langages, concepts système et environnements de travail',
      'tech.lblCore': 'Langages & Cœur',
      'tech.lblSystems': 'Systèmes & Architecture',
      'tech.lblAi': 'IA & Recherche Sémantique',
      'tech.lblTooling': 'Outils & Environnement',

      'contact.heading': 'Contact & Collaboration',
      'contact.badge': 'Get in Touch',
      'contact.subtext': 'Ouvert aux opportunités en ingénierie système, optimisation de performance et revue d\'architecture',
      'contact.formTitle': 'Envoyer un Message Direct',
      'contact.formBadge': 'GitHub Issue Prefill',
      'contact.formDesc': 'Remplissez le formulaire ci-dessous. Le bouton préparera un Issue GitHub structuré prêt à être envoyé.',
      'contact.labelName': 'Nom / Pseudo',
      'contact.phName': 'Votre nom ou organisation',
      'contact.labelTitle': 'Objet',
      'contact.phTitle': 'ex. Offre d\'emploi / Conseil systèmes Rust / Projet',
      'contact.labelMessage': 'Message',
      'contact.phMessage': 'Décrivez le projet, le défi technique ou l\'opportunité...',
      'contact.btn': 'Continuer vers GitHub Issue',
      'contact.note': 'Ce formulaire ne stocke aucune donnée sur un serveur tiers — le traitement est entièrement local.',
      'contact.infoTitle': 'Disponibilité & Réponses',
      'contact.statusText': 'Réponse sous 24 à 48 heures ouvrées',
      'contact.infoText': 'Chaque message est lu personnellement. Idéal pour échanger sur des projets systèmes, de l\'optimisation de code ou de l\'open source.',
      'contact.channelsTitle': 'Autres Canaux',

      'footer.tagline': 'Ingénierie système, performance et open source.',
      'footer.top': '↑ Haut de page'
    }
  };

  const supportedLangs = ['he', 'en', 'fr'];
  const langLabels = { he: 'עברית', en: 'EN', fr: 'FR' };

  let currentLang = localStorage.getItem('amlaach_lang') || 'he';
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

  function setLanguage(lang) {
    if (!supportedLangs.includes(lang)) lang = 'he';
    currentLang = lang;
    localStorage.setItem('amlaach_lang', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';

    updateLangSelectorUI();

    if (translations[lang] && translations[lang]['page.title']) {
      document.title = translations[lang]['page.title'];
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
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

  function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('amlaach_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeToggleUI(theme);
  }

  // --------------------------------------------------------------------------
  // 5. Computational Grid Background
  // --------------------------------------------------------------------------
  function initGrid() {
    const canvas = document.getElementById('grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let nodes = [];
    let connections = [];
    let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initNodes();
    }
    
    function initNodes() {
      nodes = [];
      connections = [];
      const spacing = width < 480 ? 100 : (width < 768 ? 80 : 60);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      
      for(let i=0; i<=cols; i++) {
        for(let j=0; j<=rows; j++) {
          if(Math.random() > 0.7) {
            nodes.push({
              x: i * spacing,
              y: j * spacing,
              baseOpacity: Math.random() * 0.07 + 0.08,
              pulsePhase: Math.random() * Math.PI * 2,
              active: Math.random() > 0.9
            });
          }
        }
      }
      
      const numConnections = width < 768 ? 0 : 3;
      for(let i=0; i<numConnections; i++) {
        if(nodes.length > 2) {
          let n1 = nodes[Math.floor(Math.random() * nodes.length)];
          let n2 = nodes[Math.floor(Math.random() * nodes.length)];
          connections.push({ n1, n2, progress: 0, length: Math.hypot(n1.x - n2.x, n1.y - n2.y) });
        }
      }
    }
    
    let lastTime = 0;
    const fpsInterval = 1000 / 20; // 20fps
    
    function draw(time) {
      requestAnimationFrame(draw);
      if(time - lastTime < fpsInterval) return;
      lastTime = time - (time % fpsInterval);
      
      ctx.clearRect(0, 0, width, height);
      
      const spacing = width < 480 ? 100 : (width < 768 ? 80 : 60);
      const isMobile = width < 768;
      const animate = !prefersReducedMotion && !isMobile;
      
      const gridColor = currentTheme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      const accentColor = currentTheme === 'dark' ? 'rgba(100,180,255,0.8)' : 'rgba(0,100,200,0.8)';
      
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for(let x=0; x<=width; x+=spacing) {
        ctx.moveTo(x, 0); ctx.lineTo(x, height);
      }
      for(let y=0; y<=height; y+=spacing) {
        ctx.moveTo(0, y); ctx.lineTo(width, y);
      }
      ctx.stroke();
      
      nodes.forEach(n => {
        let op = n.baseOpacity;
        if (animate && n.active) {
          op = n.baseOpacity + Math.sin(time / 1000 + n.pulsePhase) * 0.07;
        }
        ctx.fillStyle = currentTheme === 'dark' ? `rgba(255,255,255,${op})` : `rgba(0,0,0,${op})`;
        if (n.active) {
          ctx.fillStyle = accentColor.replace('0.8', (op * 2).toString());
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      
      if(animate) {
        connections.forEach(c => {
          ctx.strokeStyle = gridColor;
          ctx.beginPath();
          ctx.moveTo(c.n1.x, c.n1.y);
          ctx.lineTo(c.n2.x, c.n2.y);
          ctx.stroke();
          
          c.progress += (fpsInterval / 8000); // 8 seconds to travel
          if (c.progress > 1) c.progress = 0;
          
          let px = c.n1.x + (c.n2.x - c.n1.x) * c.progress;
          let py = c.n1.y + (c.n2.y - c.n1.y) * c.progress;
          
          ctx.fillStyle = accentColor;
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI*2);
          ctx.fill();
        });
      }
    }
    
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
  }

  // --------------------------------------------------------------------------
  // 6. System Map (Hero section)
  // --------------------------------------------------------------------------
  function initSystemMap() {
    const container = document.getElementById('system-map');
    if (!container) return;
    
    const isMobile = window.innerWidth < 768;
    if (isMobile) return; // Wait for resize or rely on CSS hiding
    
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 800 400');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'AMLAACH System Map connecting domain areas to projects');
    
    const nodesData = [
      { id: 'center', label: 'AMLAACH', x: 400, y: 200, r: 12, isCenter: true },
      { id: 'sys', label: 'SYSTEMS', x: 250, y: 120, r: 8 },
      { id: 'search', label: 'SEARCH', x: 250, y: 280, r: 8 },
      { id: 'ai', label: 'AI', x: 550, y: 120, r: 8 },
      { id: 'perf', label: 'PERFORMANCE', x: 550, y: 280, r: 8 },
      { id: 'hdde', label: 'HDDE', x: 100, y: 80, r: 6, link: '#project-hdde' },
      { id: 'otz', label: 'OTZARIA', x: 100, y: 320, r: 6, link: '#project-otzaria' },
      { id: 'jm', label: 'JUST MUSIC', x: 700, y: 80, r: 6, link: '#project-jm' },
      { id: 'res', label: 'RESEARCH', x: 700, y: 320, r: 6, link: '#experiments' }
    ];
    
    const linksData = [
      { source: 'center', target: 'sys' },
      { source: 'center', target: 'search' },
      { source: 'center', target: 'ai' },
      { source: 'center', target: 'perf' },
      { source: 'sys', target: 'hdde' },
      { source: 'search', target: 'otz' },
      { source: 'perf', target: 'jm' },
      { source: 'ai', target: 'res' },
      { source: 'perf', target: 'sys' },
      { source: 'perf', target: 'search' },
      { source: 'perf', target: 'ai' }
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
      text.setAttribute('font-size', n.isCenter ? '14px' : '10px');
      text.setAttribute('font-family', 'monospace');
      text.textContent = n.label;
      
      g.appendChild(circle);
      g.appendChild(text);
      nodesGroup.appendChild(g);
      
      g.addEventListener('mouseenter', () => {
        circle.setAttribute('fill', 'var(--accent-color, #007acc)');
        circle.setAttribute('fill-opacity', '1');
        Array.from(linesGroup.children).forEach(line => {
          if (line.dataset.source === n.id || line.dataset.target === n.id) {
            line.setAttribute('stroke', 'var(--accent-color, #007acc)');
            line.setAttribute('stroke-opacity', '0.8');
          }
        });
      });
      g.addEventListener('mouseleave', () => {
        circle.setAttribute('fill', 'currentColor');
        circle.setAttribute('fill-opacity', '0.8');
        Array.from(linesGroup.children).forEach(line => {
          if (line.dataset.source === n.id || line.dataset.target === n.id) {
            line.setAttribute('stroke', 'currentColor');
            line.setAttribute('stroke-opacity', '0.2');
          }
        });
      });
      
      if (n.link) {
        g.addEventListener('click', (e) => {
          e.preventDefault();
          const targetSection = document.querySelector(n.link);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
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
    const layerDots = document.querySelectorAll('.layer-progress .dot, .layer-progress .layer-item');

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '-15% 0px -65% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
          layerDots.forEach(item => {
            const target = item.getAttribute('data-target') || (item.getAttribute('href') ? item.getAttribute('href').replace('#', '') : '');
            if (target === currentId) {
              item.classList.add('active');
            } else {
              item.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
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
    
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    sections.forEach(s => {
      observer.observe(s);
    });
  }

  // --------------------------------------------------------------------------
  // 9. Project Micro-Diagrams
  // --------------------------------------------------------------------------
  function initProjectDiagrams() {
    const diagrams = {
      'hdde': ['INPUT', 'EVALUATION', 'UTILITY', 'DECISION', 'OUTPUT'],
      'otzaria': ['QUERY', 'BM25 + EMBEDDING', 'RANKING', 'RESULT'],
      'jm': ['AUDIO', 'DECODE', 'PROCESS', 'OUTPUT']
    };
    
    Object.keys(diagrams).forEach(key => {
      const containers = document.querySelectorAll(`.project-diagram[data-diagram="${key}"]`);
      containers.forEach(container => {
        const steps = diagrams[key];
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '40');
        svg.setAttribute('viewBox', `0 0 ${steps.length * 120} 40`);
        
        steps.forEach((step, i) => {
          const x = i * 120;
          
          const rect = document.createElementNS(svgNS, 'rect');
          rect.setAttribute('x', x.toString());
          rect.setAttribute('y', '5');
          rect.setAttribute('width', '100');
          rect.setAttribute('height', '30');
          rect.setAttribute('fill', 'none');
          rect.setAttribute('stroke', 'currentColor');
          rect.setAttribute('stroke-opacity', '0.3');
          rect.setAttribute('rx', '4');
          
          const text = document.createElementNS(svgNS, 'text');
          text.setAttribute('x', (x + 50).toString());
          text.setAttribute('y', '23');
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('fill', 'currentColor');
          text.setAttribute('font-size', '10px');
          text.setAttribute('font-family', 'monospace');
          text.textContent = step;
          
          svg.appendChild(rect);
          svg.appendChild(text);
          
          if (i < steps.length - 1) {
            const arrow = document.createElementNS(svgNS, 'path');
            arrow.setAttribute('d', `M ${x + 100} 20 L ${x + 115} 20 L ${x + 110} 15 M ${x + 115} 20 L ${x + 110} 25`);
            arrow.setAttribute('fill', 'none');
            arrow.setAttribute('stroke', 'currentColor');
            arrow.setAttribute('stroke-opacity', '0.5');
            svg.appendChild(arrow);
          }
        });
        container.innerHTML = '';
        container.appendChild(svg);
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

      const githubUrl = `https://github.com/Amlaach/personal-site/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;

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
  // 12. Initialization
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initYear();
    setLanguage(currentLang);
    setTheme(currentTheme);
    initGrid();
    initSystemMap();
    initScrollSpy();
    initSectionAnimations();
    initProjectDiagrams();
    initContactForm();
    initBackToTop();
    
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }
  });

})();
