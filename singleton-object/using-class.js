class Settings {
  constructor() {
    if (Settings.instance) {
      return Settings.instance; // Return existing instance
    }
    console.log("creating instance");
    this.theme = "dark";
    this.version = "2.0.0";
    Settings.instance = this; // Store instance
  }

  getInfo() {
    console.log(`Theme: ${this.theme}, Version: ${this.version}`);
  }
}

const s1 = new Settings();
const s2 = new Settings();
console.log(s1);
console.log(s1 === s2); // true ✅
s1.getInfo(); // Theme: dark, Version: 2.0.0
