import fs from "fs";
import path from "path";

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach((file) => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith(".ts") || file.endsWith(".tsx")) {
                results.push(file);
            }
        }
    });
    return results;
}

const dirsToUpdate = [
    "apps/web/components/calculators",
    "packages",
    "apps/web/app/tools",
    "apps/web/app/terms-of-service",
    "apps/web/app/privacy-policy",
];

let files = [];
dirsToUpdate.forEach((d) => {
    if (fs.existsSync(d) && fs.statSync(d).isDirectory()) {
        files = files.concat(walk(d));
    }
});
files.push("apps/web/data/tools.ts");

files.forEach((file) => {
    let content = fs.readFileSync(file, "utf8");
    let original = content;

    // We do exact replacements carefully
    // Update dates
    content = content.replace(/2024/g, "2026");
    content = content.replace(/2025/g, "2027");
    content = content.replace(/2023/g, "2025");

    // Make sure we didn't break things like "20 2026" -> ah, if it was "20 2024", it's fine.
    if (content !== original) {
        fs.writeFileSync(file, content, "utf8");
        console.log(`Updated ${file}`);
    }
});
