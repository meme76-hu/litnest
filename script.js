(() => {
  const STORAGE_KEY = "litnest_frontend_v2";
  const DAY_MS = 24 * 60 * 60 * 1000;
  const NOW = new Date("2026-11-26T12:00:00Z").getTime();

  const dOffset = (days) => new Date(NOW + days * DAY_MS).toISOString();
  const fmtDate = (iso, lang) => {
    if (!iso) return "—";
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleDateString(lang === "ar" ? "ar-IQ" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const INITIAL_STATE = {
    lang: "en",
    activeTab: "catalog",
    sessionUserId: null, // null = Guest
    search: "",
    selectedCategoryKey: "all",
    subcat: "all",
    avail: "all",

    accounts: {
      reader1: {
        id: "reader1",
        nameEn: "Reader 1",
        nameAr: "قارئ 1",
        role: "reader",
        email: "reader1@litnest.local",
        password: "123",
        active: true
      },
      reader2: {
        id: "reader2",
        nameEn: "Reader 2",
        nameAr: "قارئ 2",
        role: "reader",
        email: "reader2@litnest.local",
        password: "123",
        active: true
      },
      reader3: {
        id: "reader3",
        nameEn: "Reader 3",
        nameAr: "قارئ 3",
        role: "reader",
        email: "reader3@litnest.local",
        password: "123",
        active: false
      },
      librarian: {
        id: "librarian",
        nameEn: "Librarian",
        nameAr: "أمين المكتبة",
        role: "librarian",
        email: "librarian@litnest.local",
        password: "123",
        active: true
      },
      admin: {
        id: "admin",
        nameEn: "Admin",
        nameAr: "المدير",
        role: "admin",
        email: "admin@litnest.local",
        password: "123",
        active: true
      }
    },

    books: [
      {
        id: "b1",
        cover: "covers/morisaki.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Contemporary & Slice of Life", subcatAr: "معاصرة وشرائح من الحياة",
        titleEn: "Days at the Morisaki Bookshop", titleAr: "أيام في مكتبة موريساكي",
        authorEn: "Satoshi Yagisawa", authorAr: "ساتوشي ياجيساوا",
        year: 2009, pages: 176, totalCopies: 3, loanDays: 21,
        descEn: "A quiet Tokyo bookshop tucked into Jimbocho becomes a sanctuary of healing, slow mornings, and second chances.",
        descAr: "مكتبة هادئة في حي جينبوتشو بطوكيو تتحول إلى ملاذ للسكينة والتعافي والبدايات الجديدة.",
        quoteEn: "Books are not just paper and ink; they are quiet companions waiting when life feels heavy.",
        quoteAr: "الكتب ليست مجرد ورق وحبر، بل رفقاء هادئون ينتظرون حين يثقلنا الطريق.",
        tocEn: ["Jimbocho Mornings", "The Second-Floor Room", "Sabourō's Shelf", "Autumn in the Bookshop"],
        tocAr: ["صباحات جينبوتشو", "غرفة الطابق الثاني", "رف سابورو", "خريف في المكتبة"]
      },
      {
        id: "b2",
        cover: "covers/deadpoets.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Drama & Coming of Age", subcatAr: "دراما ونضج الشباب",
        titleEn: "Dead Poets Society", titleAr: "مجتمع الشعراء الأموات",
        authorEn: "N. H. Kleinbaum", authorAr: "إن. إتش. كلاينباوم",
        year: 1989, pages: 192, totalCopies: 2, loanDays: 21,
        descEn: "At a tradition-bound boarding school, an unconventional literature teacher urges students to read poetry with heart and courage.",
        descAr: "في مدرسة داخلية صارمة التقاليد، يحفّز أستاذ أدب غير تقليدي طلابه على تذوق الشعر بصدق وشجاعة.",
        quoteEn: "Carpe diem. Seize the day, boys. Make your lives extraordinary.",
        quoteAr: "اغتنموا اليوم واجعلوا حياتكم استثنائية.",
        tocEn: ["Welton Traditions", "Mr. Keating's Classroom", "The Cave Meetings", "A Different Voice"],
        tocAr: ["تقاليد ويلتون", "صف الأستاذ كيتنغ", "لقاءات الكهف", "صوت مختلف"]
      },
      {
        id: "b3",
        cover: "covers/harrypotter.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Fantasy & Adventure", subcatAr: "فانتازيا ومغامرة",
        titleEn: "Harry Potter and the Chamber of Secrets", titleAr: "هاري بوتر وحجرة الأسرار",
        authorEn: "J. K. Rowling", authorAr: "جي. كي. رولينغ",
        year: 1998, pages: 251, totalCopies: 3, loanDays: 21,
        descEn: "A mysterious warning appears on the castle walls as Harry returns to Hogwarts for a second year full of riddles and hidden danger.",
        descAr: "تظهر رسالة غامضة على جدران القلعة مع عودة هاري إلى هوجورتس في عام دراسي مليء بالألغاز والمخاطر.",
        quoteEn: "It is our choices, Harry, that show what we truly are, far more than our abilities.",
        quoteAr: "خياراتنا هي التي تُظهر حقيقتنا أكثر بكثير من قدراتنا.",
        tocEn: ["The Worst Birthday", "Dobby's Warning", "The Polyjuice Potion", "The Heir of Slytherin"],
        tocAr: ["أسوأ عيد ميلاد", "تحذير دوبي", "جرعة متعددة العصارة", "وريث سليذرين"]
      },
      {
        id: "b4",
        cover: "covers/fireblood.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Fantasy & Adventure", subcatAr: "فانتازيا ومغامرة",
        titleEn: "Fire & Blood", titleAr: "نار ودم",
        authorEn: "George R. R. Martin", authorAr: "جورج ر. ر. مارتن",
        year: 2018, pages: 736, totalCopies: 2, loanDays: 21,
        descEn: "Chronicling centuries of Targaryen rule, dragon riders, royal alliances, and civil strife across Westeros.",
        descAr: "توثيق لقرون من حكم آل تارجيريان، وفرسان التنانين، والتحالفات الملكية، والصراعات في ويستروس.",
        quoteEn: "Fire and blood: a legacy forged in ambition, crown, and dragonflame.",
        quoteAr: "نار ودم: إرث صيغ بين الطموح والتاج ولهب التنانين.",
        tocEn: ["Aegon's Conquest", "The Reign of Jaehaerys", "Heirs of the Dragon", "The Dance of the Dragons"],
        tocAr: ["فتح إيغون", "عهد جاهيريس", "ورثة التنين", "رقصة التنانين"]
      },
      {
        id: "b5",
        cover: "covers/odyssey.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Mythology & Classics", subcatAr: "أساطير وكلاسيكيات",
        titleEn: "The Odyssey", titleAr: "الأوديسة",
        authorEn: "Homer", authorAr: "هوميروس",
        year: -800, pages: 541, totalCopies: 2, loanDays: 21,
        descEn: "Odysseus braves storms, monsters, and trials across ten years of wandering to return home to Ithaca.",
        descAr: "يواجه أوديسيوس العواصف والأهوال والاختبارات خلال عشر سنوات من الترحال ليعود إلى إيثاكا.",
        quoteEn: "Tell me, Muse, of the man of many turns who wandered far and wide.",
        quoteAr: "حدّثني أيتها الملهمة عن الرجل كثير الأسفار الذي جاب الآفاق.",
        tocEn: ["Telemachus Sets Sail", "Calypso & Phaeacia", "Tales of Wandering", "Return to Ithaca"],
        tocAr: ["إبحار تليماخوس", "كاليبسو وفاياسيا", "حكايات الترحال", "العودة إلى إيثاكا"]
      },
      {
        id: "b6",
        cover: "covers/agatha.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Mystery & Detective", subcatAr: "غموض وتحقيق",
        titleEn: "The Body in the Library", titleAr: "الجثة في المكتبة",
        authorEn: "Agatha Christie", authorAr: "أغاثا كريستي",
        year: 1942, pages: 186, totalCopies: 2, loanDays: 21,
        descEn: "A glamorous stranger is found in Colonel Bantry's library, drawing Miss Marple into a web of alibis and hidden motives.",
        descAr: "يُعثر على غريبة في مكتبة الكولونيل بانتري، لتدخل الآنسة ماربل في متاهة من الأعذار والدوافع الخفية.",
        quoteEn: "Nothing is so unlikely but that it may be true, if you have the right clue.",
        quoteAr: "لا شيء مستبعد ما دام الدليل الصحيح يقود إلى الحقيقة.",
        tocEn: ["Morning at Gossington Hall", "An Unidentified Guest", "Clues and Alibis", "Miss Marple's Deduction"],
        tocAr: ["صباح في قصر غوسينغتون", "ضيفة مجهولة", "الأدلة والأعذار", "استنتاج الآنسة ماربل"]
      },
      {
        id: "b7",
        cover: "covers/majdouline.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Arabic Classics & Romance", subcatAr: "كلاسيكيات عربية ورومانسية",
        titleEn: "Magdoline (Under the Shade of Lindens)", titleAr: "ماجدولين (تحت ظلال الزيزفون)",
        authorEn: "Mustafa Lutfi al-Manfaluti", authorAr: "مصطفى لطفي المنفلوطي",
        year: 1908, pages: 224, totalCopies: 2, loanDays: 21,
        descEn: "Adapted from Alphonse Karr's Sous les tilleuls, rendered in eloquent Arabic prose exploring love, honor, and sacrifice.",
        descAr: "معرّبة عن رواية ألفونس كار بأسلوب أدبي عربي رفيع يتناول الحب والوفاء والتضحية.",
        quoteEn: "True love lingers in memory even when separation alters every outer path.",
        quoteAr: "يبقى الحب الصادق حياً في الذاكرة وإن فرّقت بينهما دروب الحياة.",
        tocEn: ["Letters from the Countryside", "Beneath the Lindens", "Trials of Pride", "Final Farewell"],
        tocAr: ["رسائل من الريف", "تحت ظلال الزيزفون", "امتحان الكبرياء", "الوداع الأخير"]
      },
      {
        id: "b8",
        cover: "covers/crime.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Psychological Fiction", subcatAr: "أدب نفسي",
        titleEn: "Crime and Punishment (Part II)", titleAr: "الجريمة والعقاب (الجزء الثاني)",
        authorEn: "Fyodor Dostoevsky", authorAr: "فيودور دوستويفسكي",
        year: 1866, pages: 310, totalCopies: 2, loanDays: 21,
        descEn: "Conscience, paranoia, and moral reckoning intensify as Raskolnikov navigates Petersburg streets and psychological tension.",
        descAr: "يتصاعد الصراع الداخلي والقلق النفسي وتأنيب الضمير بينما يواجه راسكولنيكوف تبعات فعله.",
        quoteEn: "Pain and suffering are always inevitable for a large intelligence and a deep heart.",
        quoteAr: "الألم والمعاناة رفيقان لا مفر منهما لعقل عميق وقلب نابض.",
        tocEn: ["Fever and Suspicion", "Porfiry's Inquiry", "Confession on the Bridge", "Toward Redemption"],
        tocAr: ["الحمى والشكوك", "تحقيق بورفيري", "اعتراف على الجسر", "نحو الخلاص"]
      },
      {
        id: "b9",
        cover: "covers/granada.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Historical Fiction", subcatAr: "رواية تاريخية",
        titleEn: "The Granada Trilogy", titleAr: "ثلاثية غرناطة",
        authorEn: "Radwa Ashour", authorAr: "رضوى عاشور",
        year: 1994, pages: 680, totalCopies: 2, loanDays: 21,
        descEn: "An intimate family chronicle following generations in Granada as history shifts and memory holds onto home.",
        descAr: "سيرة عائلية إنسانية تتابع أجيالاً في غرناطة وسط تحولات التاريخ وبقاء الحنين للوطن.",
        quoteEn: "Places stay within us long after their walls are reshaped by time.",
        quoteAr: "تبقى الأمكنة فينا طويلاً حتى بعد أن تبدّلها الأيام.",
        tocEn: ["Granada", "The Monks", "The Departure"],
        tocAr: ["غرناطة", "مريمة", "الرحيل"]
      },
      {
        id: "b10",
        cover: "covers/caucasus.jpg",
        categoryKey: "novels",
        categoryEn: "Novels", categoryAr: "الروايات",
        subcatEn: "Historical Fiction", subcatAr: "رواية تاريخية",
        titleEn: "The Triple Conspiracy (The Century Trilogy, Book 3)", titleAr: "المؤامرة الثلاثية (الجزء الثالث من ثلاثية القفقاس)",
        authorEn: "Banine", authorAr: "بانين",
        year: 1948, pages: 296, totalCopies: 2, loanDays: 21,
        descEn: "Set against shifting geopolitical fault lines in the Caucasus, tracing intrigue, exile, and human resilience.",
        descAr: "تدور أحداثها وسط تحولات سياسية حادة في القفقاس، وتتابع المكائد والمنفى وصلابة الإنسان.",
        quoteEn: "History moves in sweeping currents, yet choices belong to each individual.",
        quoteAr: "تمضي أمواج التاريخ عاتية، وتبقى الاختيارات مسؤولية كل إنسان.",
        tocEn: ["Shadows in the Caucasus", "Diplomacy and Intrigue", "Exile & Memory", "A Closing Chapter"],
        tocAr: ["ظلال في القفقاس", "الدبلوماسية والمكائد", "المنفى والذاكرة", "فصل الختام"]
      },
      {
        id: "b11",
        cover: null,
        categoryKey: "engineering",
        categoryEn: "Computer Engineering", categoryAr: "هندسة الحاسوب",
        subcatEn: "Data Structures & Algorithms", subcatAr: "هياكل البيانات والخوارزميات",
        titleEn: "Data Structures & Problem Solving in C++", titleAr: "هياكل البيانات وحل المسائل بلغة C++",
        authorEn: "Mark Allen Weiss", authorAr: "مارك ألين فايس",
        year: 2014, pages: 960, totalCopies: 3, loanDays: 14,
        descEn: "Core reference covering arrays, linked lists, stacks, queues, trees, graphs, hashing, and asymptotic complexity analysis.",
        descAr: "مرجع أساسي يغطي المصفوفات والقوائم المترابطة والأكداس والطوابير والأشجار والرسوم البيانية وتحليل التعقيد.",
        quoteEn: "Clean abstractions and disciplined complexity analysis turn hard problems into structured solutions.",
        quoteAr: "التجريد المنضبط وتحليل التعقيد يحوّلان المسائل الصعبة إلى حلول منظمة.",
        tocEn: ["Algorithm Analysis", "Lists, Stacks, and Queues", "Trees and Heaps", "Graphs and Shortest Paths"],
        tocAr: ["تحليل الخوارزميات", "القوائم والأكداس والطوابير", "الأشجار والأكوام", "الرسوم البيانية وأقصر المسارات"]
      },
      {
        id: "b12",
        cover: null,
        categoryKey: "engineering",
        categoryEn: "Computer Engineering", categoryAr: "هندسة الحاسوب",
        subcatEn: "Software Engineering & Systems", subcatAr: "هندسة البرمجيات والأنظمة",
        titleEn: "Software Engineering: Principles & Practice", titleAr: "هندسة البرمجيات: المبادئ والتطبيق",
        authorEn: "Ian Sommerville", authorAr: "إيان سومرفيل",
        year: 2016, pages: 816, totalCopies: 2, loanDays: 14,
        descEn: "Covers software process models, requirements engineering, system architecture, testing, and maintainable design.",
        descAr: "يغطي نماذج العمليات البرمجية، وهندسة المتطلبات، ومعمارية الأنظمة، والاختبار، والتصميم القابل للصيانة.",
        quoteEn: "Good software architecture separates concerns so systems can evolve safely over time.",
        quoteAr: "المعمارية البرمجية الجيدة تفصل الاهتمامات لكي يتطور النظام بأمان.",
        tocEn: ["Software Processes", "Requirements Engineering", "Architectural Design", "Verification & Validation"],
        tocAr: ["العمليات البرمجية", "هندسة المتطلبات", "التصميم المعماري", "التحقق والمصادقة"]
      }
    ],

    loans: [
      {
        id: "l1",
        bookId: "b3",
        userId: "reader1",
        status: "borrowed",
        borrowedAt: dOffset(-24),
        dueAt: dOffset(-3),
        returnedAt: null
      },
      {
        id: "l2",
        bookId: "b11",
        userId: "reader2",
        status: "borrowed",
        borrowedAt: dOffset(-5),
        dueAt: dOffset(9),
        returnedAt: null
      }
    ],

    reservations: [
      {
        id: "r1",
        bookId: "b11",
        userId: "reader1",
        status: "queued",
        createdAt: dOffset(-1),
        readyAt: null,
        expiresAt: null
      }
    ],

    emails: [
      {
        id: "e1",
        to: "reader1@litnest.local",
        subjectEn: "Loan Due Reminder: Harry Potter and the Chamber of Secrets",
        subjectAr: "تذكير بموعد إرجاع: هاري بوتر وحجرة الأسرار",
        bodyEn: "Your loan is past due. A 72-hour grace window applies before the $1/day overdue fine starts.",
        bodyAr: "تجاوزت إعارتك موعد الإرجاع؛ تسري فترة سماح 72 ساعة قبل احتساب غرامة 1$ لليوم الواحد.",
        sentAt: dOffset(-1)
      }
    ]
  };

  const I18N = {
    en: {
      brandSub: "Bilingual Shelf & Reference Hub",
      tabs: {
        catalog: "Catalog",
        shelf: "My Shelf",
        policies: "Policies",
        desk: "Admin Desk"
      },
      guestBadge: "Guest View",
      memberLoginBtn: "Member Login",
      adminLoginBtn: "Admin Login",
      logoutBtn: "Logout",
      resetBtn: "Reset",
      catAll: "All Books",
      catNovels: "Novels",
      catEng: "Computer Engineering",
      searchPlaceholder: "Search by title, author, or topic...",
      allSubcats: "All Subcategories",
      allAvail: "All Availability",
      availAvail: "Available",
      availBorrowed: "Borrowed",
      availReserved: "Reserved",
      resultsCount: (shown, total) => `${shown} of ${total} books`,
      detailsBtn: "Details",
      previewBtn: "Preview",
      borrowBtn: "Borrow",
      reserveBtn: "Hold",
      returnBtn: "Return",
      guestNotice: "Guest mode: browse books, inspect details, and preview 10% of pages. Use Member Login to borrow or reserve.",
      activeLoansTitle: "Active Loans & Overdue Fines",
      noLoans: "No active loans for this account.",
      holdsTitle: "Holds & Queue",
      noHolds: "No active holds or queue entries.",
      emailLogTitle: "Email Notification Log (Admin)",
      bookCol: "Book",
      borrowedCol: "Borrowed",
      dueCol: "Due Date",
      fineCol: "Fine",
      statusCol: "Status",
      actionCol: "Action",
      graceNote: (daysLeft) => `Grace (${daysLeft}d left)`,
      overdueFine: (days, amt) => `${amt}$ (${days}d late)`,
      onTime: "0$ (On time)",
      queuedStatus: "Queued",
      readyStatus: (exp) => `Ready (${exp})`,
      cancelHoldBtn: "Cancel",
      addBookTitle: "Add New Book",
      titleEnLbl: "Title (English)",
      titleArLbl: "Title (Arabic)",
      authorEnLbl: "Author (English)",
      authorArLbl: "Author (Arabic)",
      catLbl: "Category",
      subcatEnLbl: "Subcategory (English)",
      subcatArLbl: "Subcategory (Arabic)",
      pagesLbl: "Pages",
      copiesLbl: "Copies",
      coverLbl: "Cover Path (optional)",
      descEnLbl: "Summary (English)",
      descArLbl: "Summary (Arabic)",
      addBookBtn: "Add Book",
      adminAccountsTitle: "Member Accounts",
      userCol: "Member",
      emailCol: "Email",
      accountStateCol: "Status",
      activeState: "Active",
      suspendedState: "Suspended",
      toggleAccountBtn: "Toggle",
      policiesData: [
        { val: "3 Books", title: "Borrowing Limit", desc: "Each registered member can hold up to 3 active borrowed books at a time." },
        { val: "21 / 14 Days", title: "Loan Durations", desc: "Novels borrow for 21 days; Computer Engineering references borrow for 14 days." },
        { val: "48 Hours", title: "Hold Pickup Window", desc: "When a held copy becomes ready, the member has 48 hours to claim it." },
        { val: "72h + $1/day", title: "Grace & Overdue Fine", desc: "A 72-hour grace period applies after due date, followed by $1 per overdue day." },
        { val: "10% Sample", title: "Sample Page Preview", desc: "Visitors and members can inspect a 10% sample preview before borrowing." }
      ],
      login: {
        memberTitle: "Member Login",
        memberDesc: "Sign in with a reader account to borrow books, manage holds, and view your shelf.",
        adminTitle: "Admin & Librarian Login",
        adminDesc: "Sign in with an administrator or librarian account to manage books, members, and email logs.",
        emailLbl: "Email",
        passLbl: "Password",
        submitBtn: "Sign In",
        hintMember: "Demo members: reader1@litnest.local / reader2@litnest.local — Password: 123",
        hintAdmin: "Demo admin/librarian: admin@litnest.local / librarian@litnest.local — Password: 123",
        invalidCreds: "Invalid email or password for this portal."
      },
      modal: {
        author: "Author",
        category: "Category",
        pages: "Pages",
        copies: "Copies",
        loanPeriod: "Loan Period",
        toc: "Table of Contents",
        samplePages: (n) => `Sample Preview — First ${n} pages (10%)`
      }
    },
    ar: {
      brandSub: "منصة الكتب والمصادر ثنائية اللغة",
      tabs: {
        catalog: "الفهرس",
        shelf: "رفّي",
        policies: "السياسات",
        desk: "لوحة الأدمن"
      },
      guestBadge: "وضع الزائر",
      memberLoginBtn: "دخول الأعضاء",
      adminLoginBtn: "دخول الأدمن",
      logoutBtn: "خروج",
      resetBtn: "إعادة ضبط",
      catAll: "كل الكتب",
      catNovels: "الروايات",
      catEng: "هندسة الحاسوب",
      searchPlaceholder: "ابحث بالعنوان، المؤلف، أو الموضوع...",
      allSubcats: "كل التصنيفات الفرعية",
      allAvail: "كل الحالات",
      availAvail: "متاح",
      availBorrowed: "مستعار",
      availReserved: "محجوز",
      resultsCount: (shown, total) => `${shown} من ${total} كتاب`,
      detailsBtn: "التفاصيل",
      previewBtn: "معاينة",
      borrowBtn: "استعارة",
      reserveBtn: "حجز",
      returnBtn: "إرجاع",
      guestNotice: "وضع الزائر: يمكنك تصفح الكتب وقراءة التفاصيل ومعاينة 10% من الصفحات. استخدم دخول الأعضاء للاستعارة أو الحجز.",
      activeLoansTitle: "الإعارات النشطة والغرامات",
      noLoans: "لا توجد إعارات نشطة لهذا الحساب.",
      holdsTitle: "الحجوزات وقائمة الانتظار",
      noHolds: "لا توجد حجوزات أو طلبات انتظار حالياً.",
      emailLogTitle: "سجل الإشعارات البريدية (الأدمن)",
      bookCol: "الكتاب",
      borrowedCol: "الاستعارة",
      dueCol: "الإرجاع",
      fineCol: "الغرامة",
      statusCol: "الحالة",
      actionCol: "الإجراء",
      graceNote: (daysLeft) => `سماح (${daysLeft}ي متبقية)`,
      overdueFine: (days, amt) => `${amt}$ (${days}ي تأخير)`,
      onTime: "0$ (ضمن المدة)",
      queuedStatus: "في الانتظار",
      readyStatus: (exp) => `جاهز (${exp})`,
      cancelHoldBtn: "إلغاء",
      addBookTitle: "إضافة كتاب جديد",
      titleEnLbl: "العنوان (إنجليزي)",
      titleArLbl: "العنوان (عربي)",
      authorEnLbl: "المؤلف (إنجليزي)",
      authorArLbl: "المؤلف (عربي)",
      catLbl: "التصنيف",
      subcatEnLbl: "التصنيف الفرعي (إنجليزي)",
      subcatArLbl: "التصنيف الفرعي (عربي)",
      pagesLbl: "عدد الصفحات",
      copiesLbl: "عدد النسخ",
      coverLbl: "مسار الغلاف (اختياري)",
      descEnLbl: "النبذة (إنجليزي)",
      descArLbl: "النبذة (عربي)",
      addBookBtn: "إضافة الكتاب",
      adminAccountsTitle: "حسابات الأعضاء",
      userCol: "العضو",
      emailCol: "البريد الإلكتروني",
      accountStateCol: "الحالة",
      activeState: "نشط",
      suspendedState: "موقوف",
      toggleAccountBtn: "تبديل",
      policiesData: [
        { val: "3 كتب", title: "حد الاستعارة", desc: "يمكن لكل عضو مسجل استعارة ما يصل إلى 3 كتب نشطة في الوقت نفسه." },
        { val: "21 / 14 يوم", title: "مدة الإعارة", desc: "مدة إعارة الروايات 21 يوماً، ومصادر هندسة الحاسوب 14 يوماً." },
        { val: "48 ساعة", title: "مهلة استلام الحجز", desc: "عند توفر نسخة محجوزة، أمام العضو 48 ساعة لاستلامها." },
        { val: "72س + 1$/يوم", title: "السماح وغرامة التأخير", desc: "فترة سماح 72 ساعة بعد موعد الإرجاع، ثم 1$ عن كل يوم تأخير." },
        { val: "عينة 10%", title: "معاينة الصفحات", desc: "يمكن تصفح عينة تعادل 10% من صفحات الكتاب قبل الاستعارة." }
      ],
      login: {
        memberTitle: "تسجيل دخول الأعضاء",
        memberDesc: "سجّل دخولك بحساب عضو لاستعارة الكتب وإدارة الحجوزات ومتابعة رفّك.",
        adminTitle: "تسجيل دخول الأدمن",
        adminDesc: "بوابة دخول خاصة بالأدمن وأمين المكتبة لإدارة الكتب والحسابات وسجل الإيميلات.",
        emailLbl: "البريد الإلكتروني",
        passLbl: "كلمة المرور",
        submitBtn: "دخول",
        hintMember: "حسابات أعضاء تجريبية: reader1@litnest.local / reader2@litnest.local — كلمة المرور: 123",
        hintAdmin: "حسابات إدارة تجريبية: admin@litnest.local / librarian@litnest.local — كلمة المرور: 123",
        invalidCreds: "البريد الإلكتروني أو كلمة المرور غير صحيحة لهذه البوابة."
      },
      modal: {
        author: "المؤلف",
        category: "التصنيف",
        pages: "الصفحات",
        copies: "النسخ",
        loanPeriod: "مدة الإعارة",
        toc: "الفهرس",
        samplePages: (n) => `معاينة العينة — أول ${n} صفحات (10%)`
      }
    }
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(INITIAL_STATE);
      return { ...structuredClone(INITIAL_STATE), ...JSON.parse(raw) };
    } catch {
      return structuredClone(INITIAL_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 4000);
  }

  function currentAccount() {
    return state.sessionUserId ? state.accounts[state.sessionUserId] || null : null;
  }

  function isMemberLoggedIn() {
    const acc = currentAccount();
    return acc && acc.role === "reader";
  }

  function isAdminOrStaffLoggedIn() {
    const acc = currentAccount();
    return acc && (acc.role === "admin" || acc.role === "librarian");
  }

  function bookTitle(b) { return state.lang === "ar" ? b.titleAr : b.titleEn; }
  function bookAuthor(b) { return state.lang === "ar" ? b.authorAr : b.authorEn; }
  function bookCat(b) { return state.lang === "ar" ? b.categoryAr : b.categoryEn; }
  function bookSubcat(b) { return state.lang === "ar" ? b.subcatAr : b.subcatEn; }
  function bookDesc(b) { return state.lang === "ar" ? b.descAr : b.descEn; }
  function bookQuote(b) { return state.lang === "ar" ? b.quoteAr : b.quoteEn; }
  function bookToc(b) { return state.lang === "ar" ? b.tocAr : b.tocEn; }
  function accountName(u) { return state.lang === "ar" ? u.nameAr : u.nameEn; }

  // Build candidate paths so minor extension differences (.jpg vs .jpeg vs .png) still work
  function coverCandidates(coverPath) {
    if (!coverPath) return [];
    const clean = coverPath.trim();
    const dotIdx = clean.lastIndexOf(".");
    if (dotIdx === -1) return [clean];
    const base = clean.slice(0, dotIdx);
    const ext = clean.slice(dotIdx).toLowerCase();
    const exts = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"];
    return [...new Set([clean, ...exts.filter((e) => e !== ext).map((e) => base + e)])];
  }

  function renderCoverImg(coverPath, altText, fallbackTitle, fallbackAuthor, fallbackTag) {
    const candidates = coverCandidates(coverPath);
    const fallbackHtml = `
      <div class="cover-fallback ${candidates.length ? "hidden" : ""}">
        <span class="fb-tag">${escapeHtml(fallbackTag)}</span>
        <span class="fb-title">${escapeHtml(fallbackTitle)}</span>
        <span class="fb-author">${escapeHtml(fallbackAuthor)}</span>
      </div>`;

    if (!candidates.length) return fallbackHtml;

    const listJson = escapeAttr(JSON.stringify(candidates));
    return `
      <img
        src="${escapeAttr(candidates[0])}"
        alt="${escapeAttr(altText)}"
        data-candidates="${listJson}"
        data-cand-idx="0"
        onerror="
          const cands = JSON.parse(this.dataset.candidates || '[]');
          const next = Number(this.dataset.candIdx || '0') + 1;
          if (next < cands.length) {
            this.dataset.candIdx = String(next);
            this.src = cands[next];
          } else {
            this.style.display = 'none';
            if (this.nextElementSibling) this.nextElementSibling.classList.remove('hidden');
          }
        "
      />
      ${fallbackHtml}
    `;
  }

  function activeLoansForBook(bookId) {
    return state.loans.filter((l) => l.bookId === bookId && l.status === "borrowed");
  }

  function readyHoldsForBook(bookId) {
    return state.reservations.filter((r) => r.bookId === bookId && r.status === "ready");
  }

  function availableCopies(book) {
    const busy = activeLoansForBook(book.id).length + readyHoldsForBook(book.id).length;
    return Math.max(0, book.totalCopies - busy);
  }

  function bookAvailStatus(book) {
    if (availableCopies(book) > 0) return "available";
    if (activeLoansForBook(book.id).length > 0) return "borrowed";
    return "reserved";
  }

  function calcFine(loan) {
    if (loan.status !== "borrowed") return { daysLate: 0, graceLeft: 0, fine: 0 };
    const dueMs = new Date(loan.dueAt).getTime();
    const diffMs = NOW - dueMs;
    if (diffMs <= 0) return { daysLate: 0, graceLeft: 3, fine: 0 };
    const hoursLate = diffMs / (60 * 60 * 1000);
    if (hoursLate <= 72) {
      const graceLeft = Math.max(1, Math.ceil((72 - hoursLate) / 24));
      return { daysLate: 0, graceLeft, fine: 0 };
    }
    const chargeableMs = diffMs - 72 * 60 * 60 * 1000;
    const daysLate = Math.max(1, Math.ceil(chargeableMs / DAY_MS));
    return { daysLate, graceLeft: 0, fine: daysLate * 1 };
  }

  function applyDirectionAndLang() {
    const isAr = state.lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.getElementById("langLabel").textContent = isAr ? "English" : "العربية";
  }

  function renderAll() {
    applyDirectionAndLang();
    const t = I18N[state.lang];

    document.getElementById("brandSub").textContent = t.brandSub;
    document.getElementById("resetDemoBtn").textContent = t.resetBtn;

    renderAuthControls(t);

    const navEl = document.getElementById("navTabs");
    const tabEntries = [
      ["catalog", t.tabs.catalog],
      ["shelf", t.tabs.shelf],
      ["policies", t.tabs.policies]
    ];
    if (isAdminOrStaffLoggedIn()) {
      tabEntries.push(["desk", t.tabs.desk]);
    } else if (state.activeTab === "desk") {
      state.activeTab = "catalog";
    }

    navEl.innerHTML = tabEntries
      .map(([key, label]) => `<button class="nav-tab ${state.activeTab === key ? "active" : ""}" data-tab="${key}" type="button">${label}</button>`)
      .join("");

    navEl.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${state.activeTab}`).classList.add("active");

    renderCategoryStrip(t);
    renderCatalog(t);
    renderShelf(t);
    renderPolicies(t);
    if (isAdminOrStaffLoggedIn()) renderDesk(t);
  }

  function renderAuthControls(t) {
    const authEl = document.getElementById("authControls");
    const acc = currentAccount();

    if (!acc) {
      authEl.innerHTML = `
        <span class="auth-badge">${t.guestBadge}</span>
        <button class="btn btn-primary btn-sm" id="openMemberLoginBtn" type="button">${t.memberLoginBtn}</button>
        <button class="btn btn-accent btn-sm" id="openAdminLoginBtn" type="button">${t.adminLoginBtn}</button>
      `;
      document.getElementById("openMemberLoginBtn").addEventListener("click", () => openLoginModal("member"));
      document.getElementById("openAdminLoginBtn").addEventListener("click", () => openLoginModal("admin"));
    } else {
      authEl.innerHTML = `
        <span class="auth-badge">${escapeHtml(accountName(acc))}</span>
        <button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">${t.logoutBtn}</button>
      `;
      document.getElementById("logoutBtn").addEventListener("click", () => {
        state.sessionUserId = null;
        if (state.activeTab === "desk") state.activeTab = "catalog";
        saveState();
        renderAll();
      });
    }
  }

  function openLoginModal(portalType) {
    const t = I18N[state.lang];
    const isAdminPortal = portalType === "admin";
    const modal = document.getElementById("loginModal");
    const body = document.getElementById("loginModalBody");

    body.innerHTML = `
      <h3 id="loginModalTitle" style="font-size:1.3rem; color:var(--rich-bordeaux); margin-bottom:0.35rem;">
        ${isAdminPortal ? t.login.adminTitle : t.login.memberTitle}
      </h3>
      <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:0.85rem;">
        ${isAdminPortal ? t.login.adminDesc : t.login.memberDesc}
      </p>
      <div class="login-hint">${isAdminPortal ? t.login.hintAdmin : t.login.hintMember}</div>
      <form id="portalLoginForm">
        <div class="login-field">
          <label>${t.login.emailLbl}</label>
          <input type="email" name="email" required value="${isAdminPortal ? "admin@litnest.local" : "reader1@litnest.local"}" />
        </div>
        <div class="login-field">
          <label>${t.login.passLbl}</label>
          <input type="password" name="password" required value="123" />
        </div>
        <div id="loginError" style="color:var(--rich-bordeaux); font-size:0.84rem; font-weight:700; margin-bottom:0.65rem;"></div>
        <button class="btn btn-primary" type="submit" style="width:100%;">${t.login.submitBtn}</button>
      </form>
    `;

    modal.classList.remove("hidden");

    document.getElementById("portalLoginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const pass = String(fd.get("password") || "");

      const matched = Object.values(state.accounts).find(
        (u) => u.email.toLowerCase() === email && u.password === pass
      );

      const allowedRole = matched && (
        isAdminPortal
          ? (matched.role === "admin" || matched.role === "librarian")
          : matched.role === "reader"
      );

      if (!matched || !allowedRole) {
        document.getElementById("loginError").textContent = t.login.invalidCreds;
        return;
      }

      state.sessionUserId = matched.id;
      if (isAdminPortal) state.activeTab = "desk";
      saveState();
      modal.classList.add("hidden");
      renderAll();
      showToast(state.lang === "ar" ? `مرحباً ${matched.nameAr}` : `Welcome, ${matched.nameEn}`);
    });
  }

  function renderCategoryStrip(t) {
    const tiles = [
      { key: "all", label: t.catAll, thumbBook: state.books[0] },
      { key: "novels", label: t.catNovels, thumbBook: state.books.find((b) => b.categoryKey === "novels") },
      { key: "engineering", label: t.catEng, thumbBook: state.books.find((b) => b.categoryKey === "engineering") },
      ...[...new Map(
        state.books.map((b) => [b.subcatEn, { key: `sub:${b.subcatEn}`, label: bookSubcat(b), thumbBook: b }])
      ).values()]
    ];

    const strip = document.getElementById("categoryStrip");
    strip.innerHTML = tiles.map((item) => {
      const isActive = state.selectedCategoryKey === item.key;
      const thumbImg = item.thumbBook && item.thumbBook.cover
        ? renderCoverImg(item.thumbBook.cover, item.label, item.label, "", "")
        : `<span class="cat-thumb-label">${escapeHtml(item.label.slice(0, 8))}</span>`;
      return `
        <button class="cat-tile ${isActive ? "active" : ""}" data-cat-key="${escapeAttr(item.key)}" type="button">
          <div class="cat-thumb-stack">${thumbImg}</div>
          <span class="cat-tile-name">${escapeHtml(item.label)}</span>
        </button>
      `;
    }).join("");

    strip.querySelectorAll(".cat-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategoryKey = btn.dataset.catKey;
        state.subcat = "all";
        saveState();
        renderAll();
      });
    });
  }

  function renderCatalog(t) {
    const searchInp = document.getElementById("searchInput");
    searchInp.placeholder = t.searchPlaceholder;
    searchInp.value = state.search;

    const subSel = document.getElementById("subcatFilter");
    const subs = [...new Set(state.books.map(bookSubcat))];
    subSel.innerHTML = `<option value="all">${t.allSubcats}</option>` + subs.map((s) => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`).join("");
    subSel.value = subs.includes(state.subcat) ? state.subcat : "all";

    const avSel = document.getElementById("availFilter");
    avSel.innerHTML = `
      <option value="all">${t.allAvail}</option>
      <option value="available">${t.availAvail}</option>
      <option value="borrowed">${t.availBorrowed}</option>
      <option value="reserved">${t.availReserved}</option>
    `;
    avSel.value = state.avail;

    let headingLabel = t.catAll;
    if (state.selectedCategoryKey === "novels") headingLabel = t.catNovels;
    else if (state.selectedCategoryKey === "engineering") headingLabel = t.catEng;
    else if (state.selectedCategoryKey.startsWith("sub:")) {
      const targetSubEn = state.selectedCategoryKey.slice(4);
      const sample = state.books.find((b) => b.subcatEn === targetSubEn);
      headingLabel = sample ? bookSubcat(sample) : targetSubEn;
    }
    document.getElementById("activeShelfHeading").textContent = headingLabel;

    const q = state.search.trim().toLowerCase();
    const filtered = state.books.filter((b) => {
      let tileMatch = true;
      if (state.selectedCategoryKey === "novels") tileMatch = b.categoryKey === "novels";
      else if (state.selectedCategoryKey === "engineering") tileMatch = b.categoryKey === "engineering";
      else if (state.selectedCategoryKey.startsWith("sub:")) {
        tileMatch = b.subcatEn === state.selectedCategoryKey.slice(4);
      }

      const sMatch = state.subcat === "all" || bookSubcat(b) === state.subcat;
      const aMatch = state.avail === "all" || bookAvailStatus(b) === state.avail;
      const qMatch =
        !q ||
        b.titleEn.toLowerCase().includes(q) ||
        b.titleAr.toLowerCase().includes(q) ||
        b.authorEn.toLowerCase().includes(q) ||
        b.authorAr.toLowerCase().includes(q) ||
        bookCat(b).toLowerCase().includes(q) ||
        bookSubcat(b).toLowerCase().includes(q);
      return tileMatch && sMatch && aMatch && qMatch;
    });

    document.getElementById("resultsMeta").textContent = t.resultsCount(filtered.length, state.books.length);

    const strip = document.getElementById("bookStrip");
    strip.innerHTML = filtered.map((b) => {
      const availCount = availableCopies(b);
      const isAvail = availCount > 0;
      const badgeClass = isAvail ? "badge-avail" : "badge-busy";
      const badgeText = isAvail ? t.availAvail : t.availBorrowed;

      let primaryBtn = `<button class="btn btn-ghost btn-sm" data-preview="${b.id}" type="button">${t.previewBtn}</button>`;
      if (isMemberLoggedIn()) {
        primaryBtn = isAvail
          ? `<button class="btn btn-primary btn-sm" data-borrow="${b.id}" type="button">${t.borrowBtn}</button>`
          : `<button class="btn btn-secondary btn-sm" data-reserve="${b.id}" type="button">${t.reserveBtn}</button>`;
      }

      return `
        <article class="book-card">
          <div class="cover-frame" data-details="${b.id}">
            ${renderCoverImg(b.cover, bookTitle(b), bookTitle(b), bookAuthor(b), bookCat(b))}
            <span class="corner-badge ${badgeClass}">${badgeText}</span>
          </div>
          <h4 class="book-title-compact" title="${escapeAttr(bookTitle(b))}">${escapeHtml(bookTitle(b))}</h4>
          <div class="book-author-compact" title="${escapeAttr(bookAuthor(b))}">${escapeHtml(bookAuthor(b))}</div>
          <div class="book-card-actions">
            <button class="btn btn-ghost btn-sm" data-details="${b.id}" type="button">${t.detailsBtn}</button>
            ${primaryBtn}
          </div>
        </article>
      `;
    }).join("");

    strip.querySelectorAll("[data-details]").forEach((el) => el.addEventListener("click", () => openBookModal(el.dataset.details)));
    strip.querySelectorAll("[data-preview]").forEach((btn) => btn.addEventListener("click", () => openPreviewModal(btn.dataset.preview)));
    strip.querySelectorAll("[data-borrow]").forEach((btn) => btn.addEventListener("click", () => handleBorrow(btn.dataset.borrow)));
    strip.querySelectorAll("[data-reserve]").forEach((btn) => btn.addEventListener("click", () => handleReserve(btn.dataset.reserve)));
  }

  function renderShelf(t) {
    document.getElementById("shelfHeading").textContent = t.tabs.shelf;
    const acc = currentAccount();
    document.getElementById("shelfSubheading").textContent = isMemberLoggedIn()
      ? `${accountName(acc)} (${acc.email})`
      : t.guestNotice;

    const container = document.getElementById("shelfContent");
    const targetUserId = isMemberLoggedIn() ? acc.id : "reader1";
    const myLoans = state.loans.filter((l) => l.userId === targetUserId && l.status === "borrowed");
    const myHolds = state.reservations.filter((r) => r.userId === targetUserId && (r.status === "queued" || r.status === "ready"));

    const loansRows = myLoans.length
      ? myLoans.map((l) => {
          const b = state.books.find((x) => x.id === l.bookId);
          const f = calcFine(l);
          const fineLabel = f.fine > 0
            ? t.overdueFine(f.daysLate, f.fine)
            : f.daysLate === 0 && new Date(l.dueAt).getTime() < NOW
              ? t.graceNote(f.graceLeft)
              : t.onTime;
          return `
            <tr>
              <td>${escapeHtml(b ? bookTitle(b) : l.bookId)}</td>
              <td>${fmtDate(l.borrowedAt, state.lang)}</td>
              <td>${fmtDate(l.dueAt, state.lang)}</td>
              <td>${escapeHtml(fineLabel)}</td>
              <td>${isMemberLoggedIn() ? `<button class="btn btn-primary btn-sm" data-return="${l.id}" type="button">${t.returnBtn}</button>` : "—"}</td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="5">${t.noLoans}</td></tr>`;

    const holdsRows = myHolds.length
      ? myHolds.map((r) => {
          const b = state.books.find((x) => x.id === r.bookId);
          const stLabel = r.status === "ready" ? t.readyStatus(fmtDate(r.expiresAt, state.lang)) : t.queuedStatus;
          return `
            <tr>
              <td>${escapeHtml(b ? bookTitle(b) : r.bookId)}</td>
              <td>${fmtDate(r.createdAt, state.lang)}</td>
              <td>${escapeHtml(stLabel)}</td>
              <td>${isMemberLoggedIn() ? `<button class="btn btn-danger-soft btn-sm" data-cancel-hold="${r.id}" type="button">${t.cancelHoldBtn}</button>` : "—"}</td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="4">${t.noHolds}</td></tr>`;

    container.innerHTML = `
      <div class="panel">
        <h4>${t.activeLoansTitle}</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${t.bookCol}</th><th>${t.borrowedCol}</th><th>${t.dueCol}</th><th>${t.fineCol}</th><th>${t.actionCol}</th></tr></thead>
            <tbody>${loansRows}</tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <h4>${t.holdsTitle}</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${t.bookCol}</th><th>${t.borrowedCol}</th><th>${t.statusCol}</th><th>${t.actionCol}</th></tr></thead>
            <tbody>${holdsRows}</tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-return]").forEach((btn) => btn.addEventListener("click", () => handleReturn(btn.dataset.return)));
    container.querySelectorAll("[data-cancel-hold]").forEach((btn) => btn.addEventListener("click", () => handleCancelHold(btn.dataset.cancelHold)));
  }

  function renderPolicies(t) {
    document.getElementById("policiesHeading").textContent = t.tabs.policies;
    document.getElementById("policiesSubheading").textContent = t.brandSub;
    document.getElementById("policyGrid").innerHTML = t.policiesData.map((p) => `
      <div class="policy-card">
        <h4>${escapeHtml(p.title)}</h4>
        <div class="policy-val">${escapeHtml(p.val)}</div>
        <p>${escapeHtml(p.desc)}</p>
      </div>
    `).join("");
  }

  function renderDesk(t) {
    const acc = currentAccount();
    document.getElementById("deskHeading").textContent = t.tabs.desk;
    document.getElementById("deskSubheading").textContent = acc ? `${accountName(acc)} (${acc.email})` : "";

    const deskEl = document.getElementById("deskContent");
    const isAdmin = acc && acc.role === "admin";

    const emailRows = state.emails.map((em) => `
      <tr>
        <td>${escapeHtml(em.to)}</td>
        <td>${escapeHtml(state.lang === "ar" ? em.subjectAr : em.subjectEn)}</td>
        <td>${escapeHtml(state.lang === "ar" ? em.bodyAr : em.bodyEn)}</td>
        <td>${fmtDate(em.sentAt, state.lang)}</td>
      </tr>
    `).join("");

    const adminOnlySections = isAdmin
      ? `<div class="panel">
           <h4>${t.adminAccountsTitle}</h4>
           <div class="table-wrap">
             <table>
               <thead><tr><th>${t.userCol}</th><th>${t.emailCol}</th><th>${t.accountStateCol}</th><th>${t.actionCol}</th></tr></thead>
               <tbody>
                 ${Object.values(state.accounts).filter((u) => u.role === "reader").map((u) => `
                   <tr>
                     <td>${escapeHtml(accountName(u))}</td>
                     <td>${escapeHtml(u.email)}</td>
                     <td>${u.active ? t.activeState : t.suspendedState}</td>
                     <td><button class="btn btn-ghost btn-sm" data-toggle-user="${u.id}" type="button">${t.toggleAccountBtn}</button></td>
                   </tr>
                 `).join("")}
               </tbody>
             </table>
           </div>
         </div>
         <div class="panel">
           <h4>${t.emailLogTitle}</h4>
           <div class="table-wrap">
             <table>
               <thead><tr><th>${t.emailCol}</th><th>Subject</th><th>Message</th><th>Date</th></tr></thead>
               <tbody>${emailRows}</tbody>
             </table>
           </div>
         </div>`
      : "";

    deskEl.innerHTML = `
      <div class="panel">
        <h4>${t.addBookTitle}</h4>
        <form class="form-grid" id="addBookForm">
          <div><label>${t.titleEnLbl}</label><input name="titleEn" required /></div>
          <div><label>${t.titleArLbl}</label><input name="titleAr" required /></div>
          <div><label>${t.authorEnLbl}</label><input name="authorEn" required /></div>
          <div><label>${t.authorArLbl}</label><input name="authorAr" required /></div>
          <div>
            <label>${t.catLbl}</label>
            <select name="catKey">
              <option value="novels">${state.lang === "ar" ? "الروايات" : "Novels"}</option>
              <option value="engineering">${state.lang === "ar" ? "هندسة الحاسوب" : "Computer Engineering"}</option>
            </select>
          </div>
          <div><label>${t.subcatEnLbl}</label><input name="subcatEn" value="General" required /></div>
          <div><label>${t.subcatArLbl}</label><input name="subcatAr" value="عام" required /></div>
          <div><label>${t.pagesLbl}</label><input type="number" name="pages" min="20" value="200" required /></div>
          <div><label>${t.copiesLbl}</label><input type="number" name="copies" min="1" value="2" required /></div>
          <div><label>${t.coverLbl}</label><input name="cover" placeholder="covers/example.jpg" /></div>
          <div class="full-span"><label>${t.descEnLbl}</label><textarea name="descEn" rows="2"></textarea></div>
          <div class="full-span"><label>${t.descArLbl}</label><textarea name="descAr" rows="2"></textarea></div>
          <div class="full-span"><button class="btn btn-primary" type="submit">${t.addBookBtn}</button></div>
        </form>
      </div>
      ${adminOnlySections}
    `;

    document.getElementById("addBookForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const isEng = fd.get("catKey") === "engineering";
      const pages = Math.max(20, Number(fd.get("pages")) || 200);
      const copies = Math.max(1, Number(fd.get("copies")) || 1);
      const coverVal = (fd.get("cover") || "").toString().trim();

      state.books.unshift({
        id: `b_${Date.now()}`,
        cover: coverVal || null,
        categoryKey: isEng ? "engineering" : "novels",
        categoryEn: isEng ? "Computer Engineering" : "Novels",
        categoryAr: isEng ? "هندسة الحاسوب" : "الروايات",
        subcatEn: (fd.get("subcatEn") || "General").toString().trim(),
        subcatAr: (fd.get("subcatAr") || "عام").toString().trim(),
        titleEn: (fd.get("titleEn") || "").toString().trim(),
        titleAr: (fd.get("titleAr") || "").toString().trim(),
        authorEn: (fd.get("authorEn") || "").toString().trim(),
        authorAr: (fd.get("authorAr") || "").toString().trim(),
        year: 2026,
        pages,
        totalCopies: copies,
        loanDays: isEng ? 14 : 21,
        descEn: (fd.get("descEn") || "Added via Admin Desk.").toString().trim(),
        descAr: (fd.get("descAr") || "أُضيف عبر لوحة الأدمن.").toString().trim(),
        quoteEn: "Knowledge grows when shared and organized.",
        quoteAr: "تنمو المعرفة كلما نُظّمت وتُودِلت.",
        tocEn: ["Introduction", "Core Concepts", "Practice & Summary"],
        tocAr: ["مقدمة", "المفاهيم الأساسية", "التطبيق والملخص"]
      });

      saveState();
      renderAll();
      showToast(state.lang === "ar" ? "تمت إضافة الكتاب." : "Book added.");
    });

    deskEl.querySelectorAll("[data-toggle-user]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.toggleUser;
        if (state.accounts[uid]) {
          state.accounts[uid].active = !state.accounts[uid].active;
          saveState();
          renderAll();
        }
      });
    });
  }

  function handleBorrow(bookId) {
    if (!isMemberLoggedIn()) return;
    const u = currentAccount();
    if (!u.active) {
      showToast(state.lang === "ar" ? "هذا الحساب موقوف حالياً." : "This account is suspended.");
      return;
    }
    const myLoans = state.loans.filter((l) => l.userId === u.id && l.status === "borrowed");
    if (myLoans.length >= 3) {
      showToast(state.lang === "ar" ? "وصلت للحد الأقصى (3 كتب)." : "Borrowing limit reached (3 books).");
      return;
    }
    const book = state.books.find((b) => b.id === bookId);
    if (!book || availableCopies(book) <= 0) return;

    state.loans.push({
      id: `l_${Date.now()}`,
      bookId,
      userId: u.id,
      status: "borrowed",
      borrowedAt: new Date(NOW).toISOString(),
      dueAt: dOffset(book.loanDays),
      returnedAt: null
    });

    state.emails.unshift({
      id: `e_${Date.now()}`,
      to: u.email,
      subjectEn: `Borrowed: ${book.titleEn}`,
      subjectAr: `تمت الاستعارة: ${book.titleAr}`,
      bodyEn: `Due in ${book.loanDays} days (${fmtDate(dOffset(book.loanDays), "en")}).`,
      bodyAr: `موعد الإرجاع خلال ${book.loanDays} يوماً (${fmtDate(dOffset(book.loanDays), "ar")}).`,
      sentAt: new Date(NOW).toISOString()
    });

    saveState();
    renderAll();
    showToast(state.lang === "ar" ? `تمت استعارة "${book.titleAr}".` : `Borrowed "${book.titleEn}".`);
  }

  function handleReserve(bookId) {
    if (!isMemberLoggedIn()) return;
    const u = currentAccount();
    const book = state.books.find((b) => b.id === bookId);
    if (!book) return;
    const exists = state.reservations.some((r) => r.bookId === bookId && r.userId === u.id && (r.status === "queued" || r.status === "ready"));
    if (exists) {
      showToast(state.lang === "ar" ? "لديك حجز نشط مسبقاً." : "You already have an active hold.");
      return;
    }
    state.reservations.push({
      id: `r_${Date.now()}`,
      bookId,
      userId: u.id,
      status: "queued",
      createdAt: new Date(NOW).toISOString(),
      readyAt: null,
      expiresAt: null
    });
    saveState();
    renderAll();
    showToast(state.lang === "ar" ? `تمت إضافتك لقائمة الانتظار.` : `Added to queue.`);
  }

  function handleReturn(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan) return;
    loan.status = "returned";
    loan.returnedAt = new Date(NOW).toISOString();

    const nextHold = state.reservations.find((r) => r.bookId === loan.bookId && r.status === "queued");
    if (nextHold) {
      nextHold.status = "ready";
      nextHold.readyAt = new Date(NOW).toISOString();
      nextHold.expiresAt = new Date(NOW + 48 * 60 * 60 * 1000).toISOString();
      const holdUser = state.accounts[nextHold.userId];
      const book = state.books.find((b) => b.id === loan.bookId);
      if (holdUser && book) {
        state.emails.unshift({
          id: `e_${Date.now()}`,
          to: holdUser.email,
          subjectEn: `Hold Ready: ${book.titleEn}`,
          subjectAr: `نسختك جاهزة: ${book.titleAr}`,
          bodyEn: "Your held copy is ready. Please pick it up within 48 hours.",
          bodyAr: "أصبحت نسختك المحجوزة جاهزة؛ يرجى استلامها خلال 48 ساعة.",
          sentAt: new Date(NOW).toISOString()
        });
      }
    }

    saveState();
    renderAll();
    showToast(state.lang === "ar" ? "تم إرجاع الكتاب." : "Book returned.");
  }

  function handleCancelHold(holdId) {
    state.reservations = state.reservations.filter((r) => r.id !== holdId);
    saveState();
    renderAll();
    showToast(state.lang === "ar" ? "تم إلغاء الحجز." : "Hold cancelled.");
  }

  function openBookModal(bookId) {
    const b = state.books.find((x) => x.id === bookId);
    if (!b) return;
    const t = I18N[state.lang];
    const modal = document.getElementById("bookModal");
    const body = document.getElementById("bookModalBody");

    body.innerHTML = `
      <div class="modal-detail-top">
        <div class="modal-detail-cover">
          ${renderCoverImg(b.cover, bookTitle(b), bookTitle(b), bookAuthor(b), bookCat(b))}
        </div>
        <div>
          <div class="book-cat">${escapeHtml(bookCat(b))} • ${escapeHtml(bookSubcat(b))}</div>
          <h3 id="modalBookTitle" style="font-size:1.3rem; margin-bottom:0.35rem;">${escapeHtml(bookTitle(b))}</h3>
          <p style="margin-bottom:0.45rem;"><strong>${t.modal.author}:</strong> ${escapeHtml(bookAuthor(b))}</p>
          <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:0.6rem;">
            <strong>${t.modal.pages}:</strong> ${b.pages} •
            <strong>${t.modal.copies}:</strong> ${availableCopies(b)}/${b.totalCopies} •
            <strong>${t.modal.loanPeriod}:</strong> ${b.loanDays}d
          </p>
          <p style="font-size:0.9rem;">${escapeHtml(bookDesc(b))}</p>
        </div>
      </div>
      <div class="quote-box">“${escapeHtml(bookQuote(b))}”</div>
      <h4 style="margin-bottom:0.4rem;">${t.modal.toc}</h4>
      <ol class="toc-list">${bookToc(b).map((ch) => `<li>${escapeHtml(ch)}</li>`).join("")}</ol>
    `;
    modal.classList.remove("hidden");
  }

  function openPreviewModal(bookId) {
    const b = state.books.find((x) => x.id === bookId);
    if (!b) return;
    const t = I18N[state.lang];
    const samplePages = Math.max(1, Math.round(b.pages * 0.1));
    const chapters = bookToc(b);

    const pagesHtml = Array.from({ length: Math.min(4, samplePages) }, (_, idx) => {
      const ch = chapters[idx % chapters.length] || bookTitle(b);
      return `
        <div class="preview-page">
          <strong>${state.lang === "ar" ? `صفحة ${idx + 1}` : `Page ${idx + 1}`} — ${escapeHtml(ch)}</strong>
          <p style="margin-top:0.4rem; font-size:0.88rem; color:var(--text-muted);">${escapeHtml(bookDesc(b))} ${escapeHtml(bookQuote(b))}</p>
        </div>
      `;
    }).join("");

    document.getElementById("previewModalBody").innerHTML = `
      <h3 id="previewTitle" style="margin-bottom:0.3rem;">${escapeHtml(bookTitle(b))}</h3>
      <p style="font-size:0.86rem; color:var(--blue-gray); font-weight:700; margin-bottom:0.9rem;">${escapeHtml(t.modal.samplePages(samplePages))}</p>
      ${pagesHtml}
    `;
    document.getElementById("previewModal").classList.remove("hidden");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function bindEvents() {
    document.getElementById("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "ar" : "en";
      saveState();
      renderAll();
    });

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(INITIAL_STATE);
      saveState();
      renderAll();
      showToast(state.lang === "ar" ? "تمت إعادة الضبط." : "Reset complete.");
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      saveState();
      renderCatalog(I18N[state.lang]);
    });

    document.getElementById("subcatFilter").addEventListener("change", (e) => {
      state.subcat = e.target.value;
      saveState();
      renderCatalog(I18N[state.lang]);
    });

    document.getElementById("availFilter").addEventListener("change", (e) => {
      state.avail = e.target.value;
      saveState();
      renderCatalog(I18N[state.lang]);
    });

    document.getElementById("catArrowBtn").addEventListener("click", () => {
      const strip = document.getElementById("categoryStrip");
      const dir = document.documentElement.dir === "rtl" ? -1 : 1;
      strip.scrollBy({ left: dir * 240, behavior: "smooth" });
    });

    document.getElementById("bookArrowBtn").addEventListener("click", () => {
      const strip = document.getElementById("bookStrip");
      const dir = document.documentElement.dir === "rtl" ? -1 : 1;
      strip.scrollBy({ left: dir * 380, behavior: "smooth" });
    });

    ["closeLoginModal", "closeBookModal", "closePreviewModal"].forEach((btnId) => {
      document.getElementById(btnId).addEventListener("click", () => {
        document.getElementById(btnId.replace("close", "").replace(/^./, (c) => c.toLowerCase())).classList.add("hidden");
      });
    });

    ["loginModal", "bookModal", "previewModal"].forEach((id) => {
      document.getElementById(id).addEventListener("click", (e) => {
        if (e.target.id === id) e.currentTarget.classList.add("hidden");
      });
    });
  }
try {
  const CUSTOM_BOOKS_BACKUP_KEY = "litnest_permanent_added_books";
  let editingLitNestBookId = null;

  const isLitNestAdmin = () => {
    try {
      if (typeof currentAccount === "function") {
        const acc = currentAccount();
        return Boolean(acc && acc.role === "admin");
      }
      if (typeof state !== "undefined" && state.sessionUserId && state.accounts) {
        const acc = state.accounts[state.sessionUserId];
        return Boolean(acc && acc.role === "admin");
      }
    } catch (_) {}
    return false;
  };

  const getLitNestLang = () => {
    try {
      return typeof state !== "undefined" && state.lang === "en" ? "en" : "ar";
    } catch (_) {
      return "ar";
    }
  };

  const normalizeCoverPath = (rawPath) => {
    const val = (rawPath || "").toString().trim();
    if (!val) return null;
    if (/^(https?:|data:|blob:|\/|\.\/|\.\.\/|covers\/)/i.test(val)) return val;
    const withExt = /\.[a-z0-9]{2,5}$/i.test(val) ? val : `${val}.jpg`;
    return `covers/${withExt}`;
  };

  const getBookDisplayName = (book, lang) => {
    if (!book) return "";
    if (typeof bookTitle === "function") {
      try {
        return bookTitle(book);
      } catch (_) {}
    }
    return lang === "en"
      ? book.titleEn || book.titleAr || book.title || ""
      : book.titleAr || book.titleEn || book.title || "";
  };

  const getPermanentBooks = () => {
    try {
      const raw = localStorage.getItem(CUSTOM_BOOKS_BACKUP_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  };

  const savePermanentBook = (bookObj) => {
    try {
      if (!bookObj || !bookObj.id) return;
      const list = getPermanentBooks().filter((b) => String(b.id) !== String(bookObj.id));
      list.unshift({ ...bookObj, cover: normalizeCoverPath(bookObj.cover) });
      localStorage.setItem(CUSTOM_BOOKS_BACKUP_KEY, JSON.stringify(list));
    } catch (_) {}
  };

  const removePermanentBook = (bookId) => {
    try {
      const list = getPermanentBooks().filter((b) => String(b.id) !== String(bookId));
      localStorage.setItem(CUSTOM_BOOKS_BACKUP_KEY, JSON.stringify(list));
    } catch (_) {}
  };

  const syncPermanentBooksIntoState = () => {
    try {
      if (typeof state === "undefined" || !Array.isArray(state.books)) return;
      const savedBooks = getPermanentBooks();
      if (!savedBooks.length) return;

      let changed = false;
      savedBooks.forEach((sb) => {
        const normalizedCover = normalizeCoverPath(sb.cover);
        const existingIdx = state.books.findIndex((b) => String(b.id) === String(sb.id));
        if (existingIdx === -1) {
          state.books.unshift({ ...sb, cover: normalizedCover });
          changed = true;
        } else if (normalizedCover && state.books[existingIdx].cover !== normalizedCover) {
          state.books[existingIdx] = { ...state.books[existingIdx], cover: normalizedCover };
          changed = true;
        }
      });

      if (changed && typeof saveState === "function") {
        saveState();
      }
    } catch (err) {
      console.error("syncPermanentBooksIntoState error:", err);
    }
  };

  const ensureLitNestEditModal = () => {
    let modal = document.getElementById("litnestEditBookModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "litnestEditBookModal";
    modal.className = "modal-backdrop hidden";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.55);padding:16px;";

    modal.innerHTML = `
      <div class="modal-card" style="width:100%;max-width:520px;background:var(--surface, #fff);color:var(--text, #111827);border-radius:16px;padding:20px;box-shadow:0 20px 45px rgba(0,0,0,0.25);max-height:90vh;overflow:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
          <h3 id="lnEditTitle" style="margin:0;font-size:1.1rem;font-weight:700;"></h3>
          <button type="button" id="lnEditCloseBtn" class="btn btn-ghost btn-sm" aria-label="Close">✕</button>
        </div>
        <form id="lnEditBookForm" style="display:grid;gap:12px;">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblTitleEn"></span>
              <input type="text" id="lnInpTitleEn" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" required />
            </label>
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblTitleAr"></span>
              <input type="text" id="lnInpTitleAr" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" required />
            </label>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblAuthorEn"></span>
              <input type="text" id="lnInpAuthorEn" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" required />
            </label>
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblAuthorAr"></span>
              <input type="text" id="lnInpAuthorAr" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" required />
            </label>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblCopies"></span>
              <input type="number" min="1" id="lnInpCopies" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" required />
            </label>
            <label style="display:grid;gap:4px;font-size:0.85rem;">
              <span id="lnLblCover"></span>
              <input type="text" id="lnInpCover" placeholder="covers/secret.jpg" style="padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;" />
            </label>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">
            <button type="button" id="lnEditCancelBtn" class="btn btn-ghost btn-sm"></button>
            <button type="submit" id="lnEditSaveBtn" class="btn btn-primary btn-sm"></button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    const hideModal = () => {
      editingLitNestBookId = null;
      modal.classList.add("hidden");
      modal.style.display = "none";
    };

    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideModal();
    });
    modal.querySelector("#lnEditCloseBtn").addEventListener("click", hideModal);
    modal.querySelector("#lnEditCancelBtn").addEventListener("click", hideModal);

    modal.querySelector("#lnEditBookForm").addEventListener("submit", (e) => {
      e.preventDefault();
      try {
        if (!editingLitNestBookId || typeof state === "undefined" || !Array.isArray(state.books)) {
          hideModal();
          return;
        }
        const idx = state.books.findIndex((b) => String(b.id) === String(editingLitNestBookId));
        if (idx === -1) {
          hideModal();
          return;
        }

        const lang = getLitNestLang();
        const b = state.books[idx];
        const nextCopies = Math.max(
          1,
          parseInt(modal.querySelector("#lnInpCopies").value, 10) || Number(b.totalCopies) || 1
        );
        const rawCover = modal.querySelector("#lnInpCover").value.trim();
        const nextCover = rawCover ? normalizeCoverPath(rawCover) : b.cover || null;

        const updatedBook = {
          ...b,
          titleEn: modal.querySelector("#lnInpTitleEn").value.trim() || b.titleEn || "",
          titleAr: modal.querySelector("#lnInpTitleAr").value.trim() || b.titleAr || "",
          authorEn: modal.querySelector("#lnInpAuthorEn").value.trim() || b.authorEn || "",
          authorAr: modal.querySelector("#lnInpAuthorAr").value.trim() || b.authorAr || "",
          totalCopies: nextCopies,
          cover: nextCover
        };

        state.books[idx] = updatedBook;

        if (getPermanentBooks().some((pb) => String(pb.id) === String(updatedBook.id))) {
          savePermanentBook(updatedBook);
        }

        if (typeof saveState === "function") saveState();
        if (typeof renderAll === "function") renderAll();
        if (typeof showToast === "function") {
          showToast(lang === "ar" ? "تم تعديل بيانات الكتاب." : "Book updated.");
        }
        hideModal();
      } catch (err) {
        console.error("save edited book error:", err);
      }
    });

    return modal;
  };

  const editLitNestBook = (bookId) => {
    try {
      const lang = getLitNestLang();
      if (!isLitNestAdmin()) {
        alert(
          lang === "ar"
            ? "التعديل متاح لحساب الأدمن فقط."
            : "Edit is available for Admin accounts only."
        );
        return;
      }

      if (typeof state === "undefined" || !Array.isArray(state.books)) return;
      const b = state.books.find((item) => String(item.id) === String(bookId));
      if (!b) return;

      const modal = ensureLitNestEditModal();
      editingLitNestBookId = b.id;

      modal.dir = lang === "ar" ? "rtl" : "ltr";
      modal.querySelector("#lnEditTitle").textContent =
        lang === "ar" ? "تعديل بيانات الكتاب" : "Edit Book Details";
      modal.querySelector("#lnLblTitleEn").textContent =
        lang === "ar" ? "العنوان (English)" : "Title (English)";
      modal.querySelector("#lnLblTitleAr").textContent =
        lang === "ar" ? "العنوان (عربي)" : "Title (Arabic)";
      modal.querySelector("#lnLblAuthorEn").textContent =
        lang === "ar" ? "المؤلف (English)" : "Author (English)";
      modal.querySelector("#lnLblAuthorAr").textContent =
        lang === "ar" ? "المؤلف (عربي)" : "Author (Arabic)";
      modal.querySelector("#lnLblCopies").textContent =
        lang === "ar" ? "عدد النسخ الكلي" : "Total Copies";
      modal.querySelector("#lnLblCover").textContent =
        lang === "ar" ? "مسار الغلاف" : "Cover Path";
      modal.querySelector("#lnEditCancelBtn").textContent =
        lang === "ar" ? "إلغاء" : "Cancel";
      modal.querySelector("#lnEditSaveBtn").textContent =
        lang === "ar" ? "حفظ التعديلات" : "Save Changes";

      modal.querySelector("#lnInpTitleEn").value = b.titleEn || "";
      modal.querySelector("#lnInpTitleAr").value = b.titleAr || "";
      modal.querySelector("#lnInpAuthorEn").value = b.authorEn || "";
      modal.querySelector("#lnInpAuthorAr").value = b.authorAr || "";
      modal.querySelector("#lnInpCopies").value = b.totalCopies ?? 1;
      modal.querySelector("#lnInpCover").value = b.cover || "";

      modal.classList.remove("hidden");
      modal.style.display = "flex";
    } catch (err) {
      console.error("editLitNestBook error:", err);
    }
  };

  const deleteLitNestBook = (bookId) => {
    try {
      const lang = getLitNestLang();
      if (!isLitNestAdmin()) {
        alert(
          lang === "ar"
            ? "الحذف متاح لحساب الأدمن فقط."
            : "Delete is available for Admin accounts only."
        );
        return;
      }

      if (typeof state === "undefined" || !Array.isArray(state.books)) return;
      const idx = state.books.findIndex((b) => String(b.id) === String(bookId));
      if (idx === -1) return;

      const book = state.books[idx];
      const name = getBookDisplayName(book, lang) || (lang === "ar" ? "هذا الكتاب" : "this book");
      const ok = confirm(
        lang === "ar"
          ? `هل أنت متأكد من حذف "${name}"؟`
          : `Are you sure you want to delete "${name}"?`
      );
      if (!ok) return;

      state.books.splice(idx, 1);
      removePermanentBook(bookId);

      if (typeof saveState === "function") saveState();
      if (typeof renderAll === "function") renderAll();
      if (typeof showToast === "function") {
        showToast(lang === "ar" ? "تم حذف الكتاب." : "Book deleted.");
      }
    } catch (err) {
      console.error("deleteLitNestBook error:", err);
    }
  };

  const injectLitNestCardActions = () => {
    try {
      const strip = document.getElementById("bookStrip");
      if (!strip) return;

      const lang = getLitNestLang();
      const admin = isLitNestAdmin();
      const cards = strip.querySelectorAll("article.book-card");

      cards.forEach((card) => {
        const actionsBox = card.querySelector(".book-card-actions");
        if (!actionsBox) return;

        actionsBox.querySelectorAll(".litnest-extra-btn").forEach((el) => el.remove());
        if (!admin) return;

        const idSource = card.querySelector("[data-details], [data-borrow], [data-reserve], [data-preview]");
        const bookId =
          idSource?.dataset?.details ||
          idSource?.dataset?.borrow ||
          idSource?.dataset?.reserve ||
          idSource?.dataset?.preview;
        if (!bookId) return;

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-ghost btn-sm litnest-extra-btn";
        editBtn.textContent = lang === "ar" ? "تعديل" : "Edit";
        editBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          editLitNestBook(bookId);
        });
        actionsBox.appendChild(editBtn);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-ghost btn-sm litnest-extra-btn";
        delBtn.textContent = lang === "ar" ? "حذف" : "Delete";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          deleteLitNestBook(bookId);
        });
        actionsBox.appendChild(delBtn);
      });
    } catch (err) {
      console.error("injectLitNestCardActions error:", err);
    }
  };

  const pushBorrowAdminNotification = (bookId) => {
    try {
      if (typeof state === "undefined") return;
      if (!Array.isArray(state.emails)) state.emails = [];

      const book = Array.isArray(state.books)
        ? state.books.find((b) => String(b.id) === String(bookId))
        : null;

      const acc =
        typeof currentAccount === "function"
          ? currentAccount()
          : state.sessionUserId && state.accounts
            ? state.accounts[state.sessionUserId]
            : null;

      const readerName =
        acc?.nameAr || acc?.nameEn || acc?.email || (getLitNestLang() === "ar" ? "قارئ" : "Reader");
      const titleAr = book?.titleAr || book?.titleEn || bookId || "كتاب";
      const titleEn = book?.titleEn || book?.titleAr || bookId || "Book";

      let adminEmail = "admin@litnest.local";
      if (state.accounts) {
        const adminAcc = Object.values(state.accounts).find((u) => u && u.role === "admin");
        if (adminAcc?.email) adminEmail = adminAcc.email;
      }

      const nowIso = typeof dOffset === "function" ? dOffset(0) : new Date().toISOString();

      state.emails.unshift({
        id: "em_" + Date.now(),
        to: adminEmail,
        subjectAr: `إشعار طلب استعارة: ${titleAr}`,
        subjectEn: `Borrow Request Notification: ${titleEn}`,
        bodyAr: `قام المستخدم (${readerName}) بطلب استعارة الكتاب "${titleAr}".`,
        bodyEn: `User (${readerName}) requested to borrow "${titleEn}".`,
        sentAt: nowIso
      });

      if (typeof saveState === "function") saveState();
      if (typeof renderAll === "function") renderAll();
    } catch (err) {
      console.error("pushBorrowAdminNotification error:", err);
    }
  };

  document.addEventListener(
    "submit",
    (e) => {
      try {
        if (!e.target || e.target.id !== "addBookForm") return;
        const coverInput = e.target.querySelector('[name="cover"]');
        if (coverInput && coverInput.value.trim()) {
          coverInput.value = normalizeCoverPath(coverInput.value);
        }

        setTimeout(() => {
          try {
            if (typeof state !== "undefined" && Array.isArray(state.books) && state.books[0]) {
              const newest = state.books[0];
              if (String(newest.id).startsWith("b_")) {
                newest.cover = normalizeCoverPath(newest.cover);
                savePermanentBook(newest);
                if (typeof saveState === "function") saveState();
                if (typeof renderAll === "function") renderAll();
              }
            }
          } catch (_) {}
        }, 40);
      } catch (_) {}
    },
    true
  );

  document.addEventListener("click", (e) => {
    try {
      const borrowBtn = e.target.closest("[data-borrow]");
      if (!borrowBtn) return;
      const bookId = borrowBtn.dataset.borrow;
      if (!bookId) return;
      setTimeout(() => pushBorrowAdminNotification(bookId), 50);
    } catch (err) {
      console.error("borrow listener error:", err);
    }
  });

  if (typeof renderAll === "function" && !window.__litnestRenderWrapped) {
    window.__litnestRenderWrapped = true;
    const origRenderAll = renderAll;
    renderAll = function (...args) {
      syncPermanentBooksIntoState();
      const res = origRenderAll.apply(this, args);
      injectLitNestCardActions();
      return res;
    };
  }
} catch (err) {
  console.error("LitNest add-on outer error:", err);
}
  bindEvents();
  renderAll();
})(); 
