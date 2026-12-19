/* =====================================================================
   ΟΛΟ ΤΟ ΠΕΡΙΕΧΟΜΕΝΟ ΤΟΥ SITE ΒΡΙΣΚΕΤΑΙ ΕΔΩ
   ---------------------------------------------------------------------
   • Κάθε κείμενο έχει δύο εκδοχές: { el: "Ελληνικά", en: "English" }.
   • Η αρχική σελίδα ΚΑΙ το βιογραφικό (cv.html) διαβάζουν αυτό το αρχείο,
     οπότε μια αλλαγή εδώ ενημερώνει και τα δύο.
   • Αν ένα πεδίο επικοινωνίας είναι κενό (""), απλώς δεν εμφανίζεται.
   ===================================================================== */

window.SITE = {
  /* Ημερομηνία τελευταίας ενημέρωσης: εμφανίζεται στην πινακίδα και στο CV */
  updated: "2026-12",

  /* Η διεύθυνση του site (για κοινοποίηση, vCard και QR) */
  url: "https://grigorislagoudakis.github.io/portfolio/",

  person: {
    name: { el: "Γρηγόριος Λαγουδάκης", en: "Grigorios Lagoudakis" },
    firstName: { el: "Γρηγόριος", en: "Grigorios" },
    lastName: { el: "Λαγουδάκης", en: "Lagoudakis" },
    shortName: { el: "Γ. Λαγουδάκης", en: "G. Lagoudakis" },
    role: {
      el: "Φοιτητής Ηλεκτρολόγος Μηχανικός & Μηχανικός Υπολογιστών",
      en: "Electrical & Computer Engineering student"
    },
    school: {
      el: "Εθνικό Μετσόβιο Πολυτεχνείο, Σχολή ΗΜΜΥ",
      en: "National Technical University of Athens, School of ECE"
    },
    schoolShort: { el: "ΕΜΠ, ΣΗΜΜΥ", en: "NTUA, ECE" },
    track: { el: "Ενέργεια & Ηλεκτρομηχανική", en: "Energy & Electromechanics" },
    degree: {
      el: "Δίπλωμα Ηλεκτρολόγου Μηχανικού & Μηχανικού Υπολογιστών (5ετές, ενιαίο μεταπτυχιακό)",
      en: "Diploma in Electrical & Computer Engineering (5-year integrated master's)"
    },
    /* Έτη σπουδών για το βιογραφικό, π.χ. { el: "2021 – σήμερα", en: "2021 – present" } */
    studyPeriod: { el: "2019 – σήμερα", en: "2019 – present" },
    intro: {
      el: "Με ενδιαφέρουν τα συστήματα ηλεκτρικής ενέργειας, οι ηλεκτρικές μηχανές και η ανάλυση κυκλωμάτων. Εδώ θα βρεις τι σπουδάζω, τι έχω φτιάξει και πώς να επικοινωνήσεις μαζί μου.",
      en: "I'm interested in power systems, electrical machines and circuit analysis. Here you'll find what I study, what I've built and how to reach me."
    },
    profile: {
      el: "Φοιτητής ΗΜΜΥ στο Εθνικό Μετσόβιο Πολυτεχνείο με κατεύθυνση Ενέργεια & Ηλεκτρομηχανική. Χτίζω υπόβαθρο σε ηλεκτρικά κυκλώματα, ηλεκτρικές μηχανές και συστήματα ενέργειας, με βάσεις στον προγραμματισμό (C++, MIPS Assembly). Στόχος μου είναι να εξελιχθώ ως μηχανικός στον τομέα της ενέργειας.",
      en: "Electrical & Computer Engineering student at the National Technical University of Athens, specialising in Energy & Electromechanics. Building a foundation in electrical circuits, electrical machines and power systems, with a programming background in C++ and MIPS Assembly. My goal is to grow as an engineer in the energy sector."
    },
    goal: {
      el: "Να εξελιχθώ ως μηχανικός στην ενέργεια και την ηλεκτρομηχανική, μέσα από τις σπουδές, τις εργασίες και τα projects μου.",
      en: "To grow as an engineer in energy and electromechanics through my studies, coursework and projects."
    },
    /* Φωτογραφίες: η πρώτη στο site, η δεύτερη (πιο επίσημη) στο βιογραφικό */
    photo: "assets/img/photo-site.jpg",
    cvPhoto: "assets/img/photo-cv.jpg",

    /* ---- ΕΠΙΚΟΙΝΩΝΙΑ: συμπλήρωσε ό,τι θέλεις να φαίνεται ---- */
    email: "grigoris3lagoudakis@gmail.com",
    phone: "+30 698 434 4009",
    linkedin: "https://www.linkedin.com/in/grigorios-lagoudakis/",
    github: "https://github.com/grigorislagoudakis",
    location: { el: "Αθήνα", en: "Athens, Greece" }
  },

  /* Θεματικές περιοχές: χρησιμοποιούνται για φίλτρα και χρώματα */
  areas: {
    energy:   { el: "Ενέργεια & μηχανές",          en: "Energy & machines",          color: "#D9A400" },
    circuits: { el: "Κυκλώματα & ηλεκτρονική",     en: "Circuits & electronics",     color: "#2F7377" },
    computing:{ el: "Υπολογιστές & προγραμματισμός", en: "Computing & programming",  color: "#4B5FA8" },
    signals:  { el: "Σήματα, έλεγχος & τηλεπικοινωνίες", en: "Signals, control & comms", color: "#8E4E8C" },
    science:  { el: "Μαθηματικά & φυσική",         en: "Maths & physics",            color: "#8D96A0" },
    business: { el: "Διοίκηση, οικονομία & γενικά", en: "Management, economics & general", color: "#6B8F3E" }
  },

  /* ---- ΜΑΘΗΜΑΤΑ ΚΟΡΜΟΥ ανά εξάμηνο ---- */
  semesters: [
    { label: { el: "1ο εξάμηνο", en: "Semester 1" }, courses: [
      { el: "Μαθηματική Ανάλυση Ι", en: "Mathematical Analysis I", area: "science" },
      { el: "Φυσική Ι", en: "Physics I", area: "science" },
      { el: "Λογική Σχεδίαση Ψηφιακών Συστημάτων", en: "Digital Systems Logic Design", area: "computing" },
      { el: "Γραμμική Άλγεβρα", en: "Linear Algebra", area: "science" },
      { el: "Προγραμματισμός Ηλεκτρονικών Υπολογιστών", en: "Computer Programming", area: "computing" },
      { el: "Ιστορία Επιστημονικών και Φιλοσοφικών Ιδεών", en: "History of Scientific and Philosophical Ideas", area: "business" }
    ]},
    { label: { el: "2ο εξάμηνο", en: "Semester 2" }, courses: [
      { el: "Μαθηματική Ανάλυση ΙΙ", en: "Mathematical Analysis II", area: "science" },
      { el: "Προγραμματιστικές Τεχνικές", en: "Programming Techniques", area: "computing" },
      { el: "Ανάλυση Γραμμικών Κυκλωμάτων", en: "Analysis of Linear Circuits", area: "circuits" },
      { el: "Διαφορικές Εξισώσεις", en: "Differential Equations", area: "science" },
      { el: "Δομή και Ηλεκτρικές Ιδιότητες Υλικών", en: "Structure and Electrical Properties of Materials", area: "science" },
      { el: "Τεχνική Μηχανική", en: "Technical Mechanics", area: "science" }
    ]},
    { label: { el: "3ο εξάμηνο", en: "Semester 3" }, courses: [
      { el: "Ηλεκτρικές Μετρήσεις", en: "Electrical Measurements", area: "circuits" },
      { el: "Σήματα και Συστήματα", en: "Signals and Systems", area: "signals" },
      { el: "Θεμελιώδη Θέματα Επιστήμης Υπολογιστών", en: "Foundations of Computer Science", area: "computing" },
      { el: "Εργαστήριο Ηλεκτρονικής και Τηλεπικοινωνιών", en: "Electronics and Communications Laboratory", area: "circuits" },
      { el: "Θεωρία Πιθανοτήτων και Στατιστική", en: "Probability and Statistics", area: "science" },
      { el: "Οργάνωση και Διοίκηση", en: "Organization and Management", area: "business" }
    ]},
    { label: { el: "4ο εξάμηνο", en: "Semester 4" }, courses: [
      { el: "Στατικά Ηλεκτρομαγνητικά Πεδία", en: "Static Electromagnetic Fields", area: "science" },
      { el: "Στοχαστικά Συστήματα και Επικοινωνίες", en: "Stochastic Systems and Communications", area: "signals" },
      { el: "Δίκτυα Επικοινωνιών", en: "Communication Networks", area: "signals" },
      { el: "Κυματική και Κβαντική Φυσική", en: "Wave and Quantum Physics", area: "science" },
      { el: "Ηλεκτρονική Ι", en: "Electronics I", area: "circuits" },
      { el: "Αριθμητική Ανάλυση", en: "Numerical Analysis", area: "science" },
      { el: "Αγγλική Γλώσσα", en: "English Language", area: "business" }
    ]},
    { label: { el: "5ο εξάμηνο", en: "Semester 5" }, courses: [
      { el: "Εισαγωγή στις Τηλεπικοινωνίες", en: "Introduction to Communications", area: "signals" },
      { el: "Βιομηχανική Ηλεκτρονική", en: "Industrial Electronics", area: "circuits" },
      { el: "Αρχιτεκτονική Υπολογιστών", en: "Computer Architecture", area: "computing" },
      { el: "Δυναμικά Ηλεκτρομαγνητικά Πεδία", en: "Dynamic Electromagnetic Fields", area: "science" },
      { el: "Εισαγωγή στα Συστήματα Ηλεκτρικής Ενέργειας (ΣΗΕ)", en: "Introduction to Electric Power Systems", area: "energy" },
      { el: "Εισαγωγή στον Αυτόματο Έλεγχο", en: "Introduction to Automatic Control", area: "signals" }
    ]},
    { label: { el: "6ο–10ο εξάμηνο", en: "Semesters 6–10" }, courses: [
      { el: "Θεωρία Δικτύων και Κυκλωμάτων", en: "Network and Circuit Theory", area: "circuits" },
      { el: "Ηλεκτρολογικό Σχέδιο", en: "Electrical Design", area: "energy" },
      { el: "Μηχανική Μάθηση", en: "Machine Learning", area: "computing" }
    ]}
  ],

  /* ---- ΜΑΘΗΜΑΤΑ ΚΑΤΕΥΘΥΝΣΗΣ ---- */
  trackCourses: [
    { el: "Ηλεκτρική Οικονομία", en: "Electricity Economics", area: "energy" },
    { el: "Παραγωγή Ηλεκτρικής Ενέργειας", en: "Electric Power Generation", area: "energy" },
    { el: "Ανάλυση ΣΗΕ (μόνιμη κατάσταση λειτουργίας)", en: "Power System Analysis (steady state)", area: "energy" },
    { el: "Ανάλυση ΣΗΕ (ασύμμετρες και μεταβατικές καταστάσεις)", en: "Power System Analysis (unbalanced and transient states)", area: "energy" },
    { el: "Ηλεκτρικές Μηχανές Ι", en: "Electrical Machines I", area: "energy" },
    { el: "Ηλεκτρικές Μηχανές ΙΙ", en: "Electrical Machines II", area: "energy" },
    { el: "Ηλεκτρονική Ισχύος Ι", en: "Power Electronics I", area: "energy" },
    { el: "Παραγωγή Υψηλών Τάσεων", en: "High Voltage Generation", area: "energy" },
    { el: "Ανανεώσιμες Πηγές Ενέργειας", en: "Renewable Energy Sources", area: "energy" },
    { el: "Ενεργειακή Οικονομία", en: "Energy Economics", area: "energy" },
    { el: "Ευέλικτα Συστήματα Μεταφοράς Ηλεκτρικής Ενέργειας", en: "Flexible AC Transmission Systems", area: "energy" },
    { el: "Τεχνολογία Φωτισμού", en: "Lighting Technology", area: "energy" },
    { el: "Βιομηχανικές-Κτιριακές Ηλεκτρομηχανολογικές Εγκαταστάσεις", en: "Industrial and Building Electromechanical Installations", area: "energy" },
    { el: "Ποιοτικός Έλεγχος Εξοπλισμού Βιομηχανικών Εγκαταστάσεων και Υλικών", en: "Quality Control of Industrial Equipment and Materials", area: "energy" },
    { el: "Συστήματα Διοίκησης", en: "Management Systems", area: "business" },
    { el: "Οικονομική Ανάλυση Επιχειρήσεων", en: "Financial Analysis of Enterprises", area: "business" },
    { el: "Συστήματα Αποφάσεων", en: "Decision Support Systems", area: "business" },
    { el: "Πολυκριτήρια Ανάλυση Αποφάσεων", en: "Multi-Criteria Decision Analysis", area: "business" }
  ],

  /* ---- ΕΠΙΛΕΓΜΕΝΑ ΜΑΘΗΜΑΤΑ ΓΙΑ ΤΟ ΒΙΟΓΡΑΦΙΚΟ ----
     Το CV πρέπει να χωράει σε μία σελίδα, γι' αυτό δείχνει μόνο αυτά. */
  cvCourses: [
    { el: "Ανάλυση ΣΗΕ", en: "Power System Analysis" },
    { el: "Ηλεκτρικές Μηχανές Ι & ΙΙ", en: "Electrical Machines I & II" },
    { el: "Ηλεκτρονική Ισχύος", en: "Power Electronics" },
    { el: "Παραγωγή Ηλεκτρικής Ενέργειας", en: "Electric Power Generation" },
    { el: "Ανανεώσιμες Πηγές Ενέργειας", en: "Renewable Energy Sources" },
    { el: "Παραγωγή Υψηλών Τάσεων", en: "High Voltage Generation" },
    { el: "Βιομηχανικές-Κτιριακές Εγκαταστάσεις", en: "Industrial & Building Installations" }
  ],

  /* ---- PROJECTS ----
     Για νέο project, αντέγραψε ένα μπλοκ { ... } και άλλαξε τα πεδία.
     links: [{ label: {el,en}, url: "..." }] — π.χ. αναφορά PDF ή κώδικας στο GitHub.
     tool: "power" | "pfc" | "motor" — συνδέει το project με εργαλείο της σελίδας (προαιρετικό). */
  projects: [
    {
      id: "dc-circuit",
      title: { el: "Ανάλυση κυκλώματος συνεχούς ρεύματος", en: "DC circuit analysis" },
      course: { el: "Ανάλυση Γραμμικών Κυκλωμάτων", en: "Analysis of Linear Circuits" },
      semester: { el: "2ο εξάμηνο", en: "Semester 2" },
      area: "circuits",
      summary: {
        el: "Ανάλυση κυκλώματος DC με τους νόμους του Kirchhoff και υπολογισμός ρευμάτων και τάσεων κόμβων.",
        en: "Analysis of a DC circuit using Kirchhoff's laws, calculating branch currents and node voltages."
      },
      did: [
        { el: "Εφαρμογή των νόμων ρευμάτων (KCL) και τάσεων (KVL) του Kirchhoff", en: "Applied Kirchhoff's current (KCL) and voltage (KVL) laws" },
        { el: "Σύνταξη και επίλυση του συστήματος εξισώσεων του κυκλώματος", en: "Set up and solved the circuit's system of equations" },
        { el: "Υπολογισμός τάσεων κόμβων και ρευμάτων κλάδων", en: "Calculated node voltages and branch currents" }
      ],
      skills: ["Kirchhoff", { el: "Κομβική ανάλυση", en: "Nodal analysis" }],
      links: []
    },
    {
      id: "motor",
      title: { el: "Ροπή & απόδοση ηλεκτρικής μηχανής", en: "Torque & efficiency of an electrical machine" },
      course: { el: "Ηλεκτρικές Μηχανές Ι", en: "Electrical Machines I" },
      semester: { el: "6ο εξάμηνο", en: "Semester 6" },
      area: "energy",
      summary: {
        el: "Μελέτη ηλεκτρικής μηχανής με υπολογισμό ροπής, μηχανικής ισχύος και απόδοσης σε διαφορετικά σημεία λειτουργίας.",
        en: "Study of an electrical machine, calculating torque, mechanical power and efficiency at different operating points."
      },
      did: [
        { el: "Υπολογισμός ροπής και μηχανικής ισχύος εξόδου", en: "Calculated torque and mechanical output power" },
        { el: "Υπολογισμός απόδοσης και απωλειών", en: "Calculated efficiency and losses" },
        { el: "Σύγκριση της λειτουργίας σε διαφορετικά σημεία φόρτισης", en: "Compared behaviour across different load points" }
      ],
      skills: [{ el: "Ηλεκτρικές μηχανές", en: "Electrical machines" }, { el: "Ενεργειακοί υπολογισμοί", en: "Energy calculations" }],
      tool: "motor",
      links: []
    },
    {
      id: "mips",
      title: { el: "Έλεγχος ιδιοτήτων πίνακα σε MIPS Assembly", en: "Array property checks in MIPS Assembly" },
      course: { el: "Αρχιτεκτονική Υπολογιστών", en: "Computer Architecture" },
      semester: { el: "5ο εξάμηνο", en: "Semester 5" },
      area: "computing",
      summary: {
        el: "Πρόγραμμα σε MIPS Assembly που ελέγχει ιδιότητες ενός πίνακα, στο πλαίσιο του μαθήματος αρχιτεκτονικής.",
        en: "A MIPS Assembly program that checks properties of an array, written for the computer architecture course."
      },
      did: [
        { el: "Διάσχιση πίνακα στη μνήμη με χρήση καταχωρητών και διευθύνσεων", en: "Traversed an array in memory using registers and addressing" },
        { el: "Υλοποίηση ελέγχων με εντολές διακλάδωσης και βρόχους", en: "Implemented the checks with branch instructions and loops" }
      ],
      skills: ["MIPS Assembly", { el: "Αρχιτεκτονική υπολογιστών", en: "Computer architecture" }],
      links: []
    }
  ],

  /* ---- ΕΜΠΕΙΡΙΑ (πιο πρόσφατη πρώτη) ----
     kind: "work" | "sport" — καθορίζει την ετικέτα στο site */
  experience: [
    {
      role: { el: "Καλαθοσφαιριστής", en: "Basketball player" },
      org: { el: "Ομάδες Β' και Γ' Εθνικής, Αθήνα", en: "B and C National league clubs, Athens" },
      period: { el: "2018 – 2024", en: "2018 – 2024" },
      desc: { el: "Αγωνιστικό μπάσκετ παράλληλα με τις σπουδές στο ΕΜΠ.", en: "Competitive basketball alongside my studies at NTUA." },
      kind: "sport"
    },
    {
      role: { el: "Υπεύθυνος εξυπηρέτησης (supervisor)", en: "Service supervisor" },
      org: { el: "Εστιατόρια και ξενοδοχεία, Κρήτη (εποχικά)", en: "Restaurants and hotels, Crete (seasonal)" },
      period: { el: "Ιούν 2019 – Αύγ 2022", en: "Jun 2019 – Aug 2022" },
      desc: { el: "Επίβλεψη και συντονισμός της ομάδας εξυπηρέτησης σε απαιτητικό περιβάλλον, με υψηλά πρότυπα εξυπηρέτησης.", en: "Supervised and coordinated the service team in fast-paced environments, maintaining high service standards." },
      kind: "work"
    },
    {
      role: { el: "Καλαθοσφαιριστής", en: "Basketball player" },
      org: { el: "Ρέθυμνο Cretan Kings, Α1 Εθνική", en: "Rethymno Cretan Kings, Greek A1 division" },
      period: { el: "2015 – 2017", en: "2015 – 2017" },
      desc: { el: "Δύο σεζόν στην κορυφαία κατηγορία του ελληνικού μπάσκετ.", en: "Two seasons in the top tier of Greek basketball." },
      kind: "sport"
    }
  ],

  /* ---- ΕΘΕΛΟΝΤΙΣΜΟΣ (πιο πρόσφατος πρώτος) ---- */
  volunteering: [
    {
      role: { el: "Γραμματέας εφορευτικής επιτροπής", en: "Polling station secretary" },
      org: { el: "Εθνικές και αυτοδιοικητικές εκλογές, Ρέθυμνο", en: "National and local elections, Rethymno" },
      period: { el: "2023", en: "2023" },
      desc: { el: "Υποστήριξη της ψηφοφορίας, τήρηση πρακτικών και καταμέτρηση.", en: "Supported the voting process, record-keeping and ballot counting." }
    },
    {
      role: { el: "Εθελοντής προπονητής μπάσκετ", en: "Volunteer basketball coach" },
      org: { el: "Ρέθυμνο Cretan Kings", en: "Rethymno Cretan Kings" },
      period: { el: "Μάι – Ιούν 2017", en: "May – Jun 2017" },
      desc: { el: "Προπόνηση μικρών παιδιών στα βασικά του μπάσκετ, στην ομαδικότητα και στο ευ αγωνίζεσθαι.", en: "Coached young children in basketball fundamentals, teamwork and sportsmanship." }
    }
  ],

  /* ---- ΔΕΞΙΟΤΗΤΕΣ ---- */
  skills: [
    { group: { el: "Ηλεκτρολογία & ενέργεια", en: "Electrical & energy" }, items: [
      { el: "Ανανεώσιμες πηγές ενέργειας", en: "Renewable energy sources" },
      { el: "Ηλεκτρικές μηχανές (βασικές γνώσεις)", en: "Electrical machines (fundamentals)" },
      { el: "Συστήματα ηλεκτρικής ενέργειας (βασικές γνώσεις)", en: "Electric power systems (fundamentals)" }
    ]},
    { group: { el: "Προγραμματισμός", en: "Programming" }, items: [
      { el: "C++", en: "C++" },
      { el: "MIPS Assembly", en: "MIPS Assembly" }
    ], note: { el: "σε ακαδημαϊκό πλαίσιο", en: "academic context" } },
    /* cv: false → εμφανίζεται μόνο στο site, όχι στο βιογραφικό */
    { group: { el: "Τρόπος δουλειάς", en: "How I work" }, cv: false, items: [
      { el: "Τεχνική και αναλυτική σκέψη μηχανικού", en: "Technical, analytical engineering thinking" },
      { el: "Τεχνική τεκμηρίωση", en: "Technical documentation" }
    ]}
  ],

  languages: [
    { name: { el: "Ελληνικά", en: "Greek" }, level: { el: "Μητρική", en: "Native" } },
    { name: { el: "Αγγλικά", en: "English" }, level: { el: "C2, άριστη γνώση", en: "C2, full professional proficiency" } }
  ]
};
