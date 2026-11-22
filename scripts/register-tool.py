"""Register a new CalQuanta tool in every listing.

Usage: python scripts/register-tool.py spec.json
spec: {slug, title, cardDescription, icon, domain, category, afterHref,
       intent: {...tool-search-intent fields...},
       llms: {section, line, afterLine?}}
Adds the tool to data/tools.ts (after `afterHref`), tool-search-intent.json,
public/llms.txt and the SEO canonical fixture. Existing entries are never changed.
"""
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
web = root / "apps" / "web"
spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
slug = spec["slug"]
href = f"/tools/{slug}"
url = f"https://www.calquanta.com{href}"


def rw(path, fn):
    text = path.read_text(encoding="utf-8")
    new = fn(text)
    path.write_text(new, encoding="utf-8", newline="")


def tools(text):
    if f'href: "{href}"' in text:
        return text
    icon = spec["icon"]
    if not re.search(rf"^\s+{icon},$", text, re.M):
        text = text.replace('} from "lucide-react";', f'    {icon},\n}} from "lucide-react";', 1)
    for kind in ("ToolDomain", "ToolCategory"):
        value = spec["domain" if kind == "ToolDomain" else "category"]
        block = re.search(rf"export type {kind} =([\s\S]*?);", text)
        if f'"{value}"' not in block.group(1):
            text = text.replace(block.group(0), block.group(0)[:-1] + f'\n    | "{value}";', 1)
    entry = (
        "    {\n"
        f'        title: "{spec["title"]}",\n'
        "        description:\n"
        f'            {json.dumps(spec["cardDescription"])},\n'
        f"        icon: {icon},\n"
        f'        domain: "{spec["domain"]}",\n'
        f'        category: "{spec["category"]}",\n'
        f'        href: "{href}",\n'
        "    },\n"
    )
    anchor = re.search(rf'        href: "{re.escape(spec["afterHref"])}",\n(?:        rating: true,\n)?    }},\n', text)
    assert anchor, f"anchor {spec['afterHref']} not found"
    return text[: anchor.end()] + entry + text[anchor.end():]


def intents(text):
    data = json.loads(text)
    if slug in data:
        return text
    data[slug] = spec["intent"]
    return json.dumps(data, indent=2, ensure_ascii=False) + "\n"


def llms(text):
    line = spec["llms"]["line"].replace("{url}", url)
    if url in text:
        return text
    section = f"## {spec['llms']['section']}\n\n"
    if section not in text:
        text = text.replace("## Optional", f"{section}{line}\n\n## Optional", 1)
        return text
    start = text.index(section) + len(section)
    end = text.find("\n\n", start)
    return text[:end] + "\n" + line + text[end:]


def fixture(text):
    data = json.loads(text)
    if url not in data:
        data.insert(data.index("https://www.calquanta.com/tools/internet-speed-test") + 1, url)
    return json.dumps(data, indent=2) + "\n"


rw(web / "data" / "tools.ts", tools)
rw(web / "data" / "tool-search-intent.json", intents)
rw(web / "public" / "llms.txt", llms)
rw(root / "scripts" / "fixtures" / "seo-canonical-urls.json", fixture)
d = spec["intent"]["description"]
print(f"registered {href} (title {len(spec['intent']['title'])} chars, description {len(d)} chars)")
