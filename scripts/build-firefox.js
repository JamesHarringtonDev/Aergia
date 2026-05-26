const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "dist", "firefox");

// Files to copy as-is from the project root
const FILES = ["background.js", "content.js"];

// Ensure the output directory exists
fs.mkdirSync(OUT, { recursive: true });

// Copy the icons folder
const iconsOut = path.join(OUT, "icons");
fs.mkdirSync(iconsOut, { recursive: true });
for (const file of fs.readdirSync(path.join(ROOT, "icons"))) {
  fs.copyFileSync(path.join(ROOT, "icons", file), path.join(iconsOut, file));
}

// Copy shared JS files
for (const file of FILES) {
  fs.copyFileSync(path.join(ROOT, file), path.join(OUT, file));
}

// Read the base manifest and adapt it for Firefox
const manifest = JSON.parse(
  fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8")
);

// Firefox MV3 uses background.scripts instead of background.service_worker
delete manifest.background.service_worker;
manifest.background.scripts = ["background.js"];

// Firefox requires a gecko ID for temporary addon installs
manifest.browser_specific_settings = {
  gecko: {
    id: "aergia@aergia",
  },
};

fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 2)
);

console.log(`Firefox build written to dist/firefox/`);
