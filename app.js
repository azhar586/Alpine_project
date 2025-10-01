// app.js: Defines appData before Alpine runs (shared across pages)

function appData() {
  return {
    // language & labels
    lang: "en",
    labels: {},

    // small app state used across pages
    employeeSearch: "",
    idType: "",
    settings: {
      displayName: "Admin User",
      email: "admin@example.com",
      defaultCompany: "Company A",
      notifications: true
    },

    // demo employees
    employees: [
      { id: 'e1', name: 'Alice Johnson', email: 'alice@example.com', idType: 'rsa', idTypeLabel: 'RSA ID', idNumber: '8001015009087', company: 'Company A', joined: '2022-02-01' },
      { id: 'e2', name: 'Sibusiso M', email: 'sibusiso@demo.co', idType: 'passport', idTypeLabel: 'Passport', idNumber: 'P1234567', company: 'Company B', joined: '2023-06-10' },
      { id: 'e3', name: 'Fatima Noor', email: 'fatima@demo.co', idType: 'old', idTypeLabel: 'Old ID', idNumber: 'A987654321', company: 'Company A', joined: '2021-11-23' }
    ],

    // translations
    translations: {
      en: {
        newEmployee: "New Employee Details",
        firstName: "First Name *",
        lastName: "Last Name *",
        initials: "Initials",
        rsaId: "RSA ID",
        passport: "Passport",
        oldId: "Old ID",
        idNumber: "ID Number",
        dob: "Date of Birth",
        gender: "Gender",
        age: "Age",
        passportNo: "Passport Number",
        oldIdNo: "Old ID Number",
        dateOfDeath: "Date of Death",
        claimDate: "Claim Date",
        companyNo: "Company Employee Number",
        employer: "Employer/Company",
        next: "Next"
      },
      ar: {
        newEmployee: "تفاصيل الموظف الجديد",
        firstName: "الاسم الأول *",
        lastName: "اسم العائلة *",
        initials: "الأحرف الأولى",
        rsaId: "الهوية",
        passport: "جواز السفر",
        oldId: "الهوية القديمة",
        idNumber: "رقم الهوية",
        dob: "تاريخ الميلاد",
        gender: "الجنس",
        age: "العمر",
        passportNo: "رقم جواز السفر",
        oldIdNo: "رقم الهوية القديمة",
        dateOfDeath: "تاريخ الوفاة",
        claimDate: "تاريخ المطالبة",
        companyNo: "رقم موظف الشركة",
        employer: "صاحب العمل / الشركة",
        next: "التالي"
      }
    },

    // --- lifecycle ---
    init() {
      // restore language preference
      const saved = localStorage.getItem("appLang");
      if (saved && (saved === "en" || saved === "ar")) {
        this.lang = saved;
      }

      // apply labels & dir
      this.switchLang();

      // watch changes to lang
      if (this.$watch) {
        this.$watch('lang', value => {
          this.switchLang();
        });
      }

      // load saved settings if present
      try {
        const s = localStorage.getItem('app_settings');
        if (s) this.settings = JSON.parse(s);
      } catch (e) { /* ignore parse errors */ }
    },

    // --- actions ---
    switchLang() {
      this.labels = this.translations[this.lang] || this.translations.en;
      document.documentElement.dir = this.lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = this.lang;
      localStorage.setItem("appLang", this.lang);
    },

    logout() {
      // small demo logout action
      alert("Logging out (demo)");
    },

    // Employees helpers
    filteredEmployees() {
      const q = (this.employeeSearch || "").toLowerCase().trim();
      if (!q) return this.employees;
      return this.employees.filter(e =>
        e.name.toLowerCase().includes(q) ||
        (e.idNumber || "").toLowerCase().includes(q) ||
        (e.company || "").toLowerCase().includes(q)
      );
    },

    viewEmployee(emp) {
      alert("Open details for: " + emp.name);
    },

    removeEmployee(id) {
      if (!confirm("Delete employee?")) return;
      this.employees = this.employees.filter(e => e.id !== id);
    },

    addRandomEmployee() {
      const id = 'e' + (Math.floor(Math.random()*9000)+1000);
      const name = "Demo " + id;
      this.employees.push({
        id,
        name,
        email: id + "@demo.co",
        idType: 'rsa',
        idTypeLabel: 'RSA ID',
        idNumber: Math.floor(100000000 + Math.random()*900000000).toString(),
        company: 'Company A',
        joined: new Date().toISOString().slice(0,10)
      });
    },

    // Settings
    saveSettings() {
      // demo save: persist displayName & defaultCompany to localStorage
      localStorage.setItem('app_settings', JSON.stringify(this.settings));
      alert("Settings saved.");
    }
  };
}