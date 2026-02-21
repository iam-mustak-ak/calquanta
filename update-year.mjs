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

const files = walk("apps/web/app/blog").concat(["apps/web/data/posts.ts"]);

files.forEach((file) => {
    let content = fs.readFileSync(file, "utf8");
    let original = content;

    // Replace datePublished and date
    content = content.replace(/2024-02-19/g, "2026-02-19");
    content = content.replace(/2024-02-20/g, "2026-02-20");

    // Replace textual "2024" with "2026"
    content = content.replace(/2024/g, "2026");

    // Replace "2025" with "2027" just in case there's "2024 - 2025"
    content = content.replace(/2025/g, "2027");

    if (content !== original) {
        fs.writeFileSync(file, content, "utf8");
        console.log(`Updated ${file}`);
    }
});
