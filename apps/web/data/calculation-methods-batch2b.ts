// "How it works" sections for technology tools, Phase 4 Batch 2b (server-only). Same rules:
// behaviour transcribed from each tool's own code (cited per entry); examples computed by
// that code where it is importable, otherwise by the same standard algorithm, noted inline.
import { binaryToHex, calculateSubnet, calculateTransferTime, decimalToBinary, formatTime, textToBinary } from "@workspace/computing-engines";
import { contrastRatio, parseColor, rgbToHsl } from "@/lib/color";
import { markdownToHtml, markdownToText } from "@/lib/markdown";
import { analyzeText } from "@/lib/word-count";
import type { CalculationMethodData } from "./calculation-methods";

const num = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });

/** EAN/UPC check digit (GS1 mod-10): weights 1 and 3 alternate from the left on 12 digits. */
function ean13CheckDigit(twelve: string) {
    const sum = [...twelve].reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
    return (10 - (sum % 10)) % 10;
}

export const batch2bMethods: Record<string, () => CalculationMethodData> = {
    // packages/computing-engines/src/bandwidth.ts
    "/tools/bandwidth-calculator": () => {
        const seconds = calculateTransferTime(1, "gb", 100, "mbps");
        return {
            title: "How download time is calculated",
            intro: "Download time is the file size in bits divided by the connection speed in bits per second. Speeds and file sizes use different unit systems, which is the main source of confusion.",
            formulas: [
                { label: "Transfer time", expression: "seconds = file size (bits) ÷ speed (bits per second)" },
                { label: "Speed units (decimal)", expression: "1 kbps = 1,000 bits/s;  1 Mbps = 1,000,000 bits/s;  1 Gbps = 10⁹ bits/s" },
                { label: "File size units in this calculator (binary)", expression: "1 KB = 1,024 bytes;  1 MB = 1,024² bytes;  1 GB = 1,024³ bytes;  1 byte = 8 bits" },
            ],
            variables: [],
            example: {
                scenario: "Downloading a 1 GB file on a 100 Mbps connection.",
                steps: [
                    "1 GB = 1,024³ bytes × 8 = 8,589,934,592 bits.",
                    "100 Mbps = 100,000,000 bits per second.",
                    `8,589,934,592 ÷ 100,000,000 = ${num(seconds, 1)} seconds (${formatTime(seconds)}).`,
                ],
                result: `About ${num(seconds, 1)} seconds at the full rated speed.`,
            },
            notes: [
                "File sizes here use binary multiples (as Windows reports them). Storage makers and macOS use decimal units (1 GB = 10⁹ bytes), which makes the same file look about 7% smaller.",
                "This is the ideal time at the full rated speed. Real downloads are slower because of protocol overhead, Wi-Fi conditions, network congestion and server limits.",
            ],
        };
    },

    // packages/computing-engines/src/binary.ts
    "/tools/binary-converter": () => ({
        title: "How binary conversion works",
        intro: "Binary is base 2: each digit is a power of two. The converter translates text one character at a time, and numbers between bases using exact integer arithmetic (BigInt), so very large integers stay precise.",
        formulas: [
            { label: "Text to binary", expression: "each character → its character code in base 2, padded to at least 8 digits, separated by spaces" },
            { label: "Number to binary", expression: "value = Σ digitₖ × 2ᵏ  (rightmost digit k = 0)" },
            { label: "Binary to hexadecimal", expression: "each group of 4 bits → one hex digit (0–9, A–F)" },
        ],
        variables: [],
        example: {
            scenario: "Converting the text “Hi” and the number 10.",
            steps: [
                `“H” has code 72 and “i” has code 105, so “Hi” → ${textToBinary("Hi")}.`,
                `10 = 8 + 2 = 1×2³ + 0×2² + 1×2¹ + 0×2⁰ → ${decimalToBinary("10")}.`,
                `11111111 in hexadecimal is ${binaryToHex("11111111")} (255).`,
            ],
            result: `“Hi” = ${textToBinary("Hi")}.`,
        },
        notes: [
            "Text is converted using each character's JavaScript (UTF-16) code, not UTF-8 bytes. Basic Latin letters give the usual 8-bit groups; other characters (é, emoji) give longer groups.",
            "Number conversion handles whole numbers only, not fractions.",
        ],
    }),

    // packages/computing-engines/src/ip-subnet.ts (calculateSubnetV4)
    "/tools/ip-subnet-calculator": () => {
        const s = calculateSubnet("192.168.10.37", 26)!;
        return {
            title: "How subnet values are calculated",
            intro: "A CIDR prefix such as /26 says how many leading bits of the address identify the network. The calculator applies bitwise operations to the 32-bit address to find the network, broadcast and usable host range.",
            formulas: [
                { label: "Subnet mask", expression: "prefix length n → n one-bits followed by (32 − n) zero-bits" },
                { label: "Network and broadcast", expression: "network = address AND mask;  broadcast = network OR (NOT mask)" },
                { label: "Hosts", expression: "total = 2^(32 − n);  usable = total − 2  (/31 → 2 usable, RFC 3021; /32 → 1)" },
            ],
            variables: [],
            example: {
                scenario: "The address 192.168.10.37 with a /26 prefix.",
                steps: [
                    `/26 → mask ${s.subnetMask} (the last octet is 11000000 = 192).`,
                    `37 AND 192 = 0, so the network is ${s.networkAddress}; broadcast = ${s.broadcastAddress}.`,
                    `2^(32 − 26) = ${s.totalHosts} addresses, so ${s.usableHosts} usable hosts: ${s.firstHost} to ${s.lastHost}.`,
                ],
                result: `${s.networkAddress}/26 with ${s.usableHosts} usable hosts.`,
            },
            notes: [
                "The network and broadcast addresses can't be assigned to hosts, except on /31 point-to-point links (RFC 3021) and /32 single-host routes.",
                "IPv6 is supported. IPv6 has no broadcast address, and host counts can be astronomically large.",
                "Address classes (A, B, C) are shown for reference only; modern routing uses CIDR.",
            ],
        };
    },

    // apps/web/components/calculators/UnixTimestampConverter.tsx (timestampToMs)
    "/tools/unix-timestamp-converter": () => ({
        title: "How Unix timestamps are converted",
        intro: "A Unix timestamp counts the seconds since 00:00:00 UTC on January 1, 1970 (the Unix epoch), ignoring leap seconds. The converter recognises the unit from the size of the number.",
        formulas: [
            { label: "Unit detection", expression: "< 10¹¹ → seconds;  ≥ 10¹¹ → milliseconds;  ≥ 10¹⁴ → microseconds;  ≥ 10¹⁷ → nanoseconds" },
            { label: "Timestamp to date", expression: "date = epoch + timestamp (converted to milliseconds)" },
        ],
        variables: [],
        example: {
            scenario: "Converting 1700000000.",
            steps: [
                "It is below 10¹¹, so it is read as seconds: 1,700,000,000 × 1,000 milliseconds.",
                `That is ${new Date(1700000000 * 1000).toUTCString().replace("GMT", "UTC")}.`,
                "The same moment in milliseconds is 1700000000000, which the converter recognises automatically.",
            ],
            result: `1700000000 = ${new Date(1700000000 * 1000).toISOString().replace(".000Z", "Z")}.`,
        },
        notes: [
            "Unix time is always UTC. “Local time” uses your device's time zone, including daylight-saving rules.",
            "Seconds-based values from 10¹¹ upwards (after the year 5138) are interpreted as milliseconds.",
            "Systems that store timestamps as signed 32-bit seconds overflow on January 19, 2038.",
        ],
    }),

    // apps/web/components/calculators/JsonFormatter.tsx
    "/tools/json-formatter": () => {
        const input = '{"b":2,"a":[1,true,null]}';
        return {
            title: "How the JSON formatter works",
            intro: "Your text is parsed with the browser's standard JSON parser (RFC 8259 / ECMA-404), then written out again with the indentation you choose. Nothing is sent to a server.",
            formulas: [
                { label: "Format", expression: "output = JSON.stringify(JSON.parse(input), null, indent)" },
                { label: "Sort keys", expression: "object keys reordered A–Z at every level before output (array order is kept)" },
            ],
            variables: [],
            example: {
                scenario: `Formatting ${input} with 2-space indentation and keys sorted.`,
                steps: [
                    "Parsing succeeds: an object with keys b and a.",
                    "Sorting puts a before b; the array keeps its order.",
                    `Minified, the sorted result is ${JSON.stringify({ a: [1, true, null], b: 2 })}.`,
                ],
                result: "Invalid JSON instead shows the parser's error with its line and column.",
            },
            notes: [
                "Strict JSON only: comments, trailing commas and single-quoted strings are errors.",
                "Numbers beyond JavaScript's safe integer range (2⁵³ − 1) lose precision when reformatted.",
                "If an object repeats a key, only the last value is kept.",
            ],
        };
    },

    // apps/web/components/calculators/Base64Tool.tsx (encodeBase64 / decode)
    "/tools/base64-encoder-decoder": () => {
        const text = "Hello, World!";
        const b64 = Buffer.from(text, "utf8").toString("base64");
        const euro = Buffer.from("€", "utf8");
        return {
            title: "How Base64 encoding works",
            intro: "Text is first converted to bytes with UTF-8, then every 3 bytes (24 bits) are split into four 6-bit groups, each written as one of 64 characters (RFC 4648).",
            formulas: [
                { label: "Encoding", expression: "3 bytes = 24 bits → 4 characters from A–Z a–z 0–9 + /" },
                { label: "Padding", expression: "a final group of 1 or 2 bytes is padded with “==” or “=”" },
                { label: "URL-safe variant", expression: "+ → -,  / → _,  padding removed" },
            ],
            variables: [],
            example: {
                scenario: "Encoding “Hello, World!” and the euro sign.",
                steps: [
                    "“Hello, World!” is 13 bytes: four full 3-byte groups plus 1 left over.",
                    `Result: ${b64} (the trailing “==” is padding for the last byte).`,
                    `“€” is 3 bytes in UTF-8 (${[...euro].map((b) => b.toString(16).toUpperCase()).join(" ")}), so it encodes to ${euro.toString("base64")}.`,
                ],
                result: `“Hello, World!” → ${b64}`,
            },
            notes: [
                "Base64 is an encoding, not encryption: anyone can decode it.",
                "Encoded text is about 33% larger than the original bytes.",
                "When decoding, whitespace is ignored and both standard and URL-safe alphabets are accepted.",
            ],
        };
    },

    // apps/web/components/calculators/UuidGenerator.tsx (uuidV4 / uuidV7)
    "/tools/uuid-generator": () => ({
        title: "How the UUIDs are generated",
        intro: "UUIDs are 128-bit identifiers written as 32 hexadecimal digits. The generator follows RFC 9562 and uses your browser's cryptographically secure random number generator.",
        formulas: [
            { label: "Version 4 (random)", expression: "122 random bits; version nibble = 4; variant bits = 10" },
            { label: "Version 7 (time-ordered)", expression: "48-bit Unix timestamp in milliseconds, then random bits; version nibble = 7; variant bits = 10" },
            { label: "Layout", expression: "xxxxxxxx-xxxx-Vxxx-Nxxx-xxxxxxxxxxxx  (V = version, N = 8, 9, a or b)" },
        ],
        variables: [],
        example: {
            scenario: "Reading a version 7 UUID that starts with 018bcfe5-6800.",
            steps: [
                "The first 12 hex digits, 018bcfe56800, are the timestamp: 0x018bcfe56800 = 1,700,000,000,000 ms.",
                `That is ${new Date(1700000000000).toISOString().replace(".000Z", "Z")}, so v7 UUIDs sort in creation order.`,
                "The 13th digit is always 7 (the version) and the 17th is 8, 9, a or b (the variant).",
            ],
            result: "A v4 UUID has 122 random bits, so accidental duplicates are vanishingly unlikely.",
        },
        notes: [
            "Version 7 reveals roughly when an ID was created. Use version 4 if that matters.",
            "Uppercase, hyphen-free and braced formats are the same value written differently.",
            "UUIDs are generated in your browser and are not stored or sent anywhere.",
        ],
    }),

    // apps/web/lib/color.ts
    "/tools/color-converter": () => {
        const c = parseColor("#3159A5")!;
        const hsl = rgbToHsl(c);
        const white = { r: 255, g: 255, b: 255 };
        return {
            title: "How colours are converted",
            intro: "Every format describes the same sRGB colour. HEX is the three 0–255 channel values written in base 16; HSL and HSV re-describe them as hue, saturation and lightness (or value). Contrast follows WCAG 2.",
            formulas: [
                { label: "HEX ↔ RGB", expression: "#RRGGBB: each pair is a channel from 00 (0) to FF (255)" },
                { label: "Lightness and saturation (HSL)", expression: "L = (max + min) ÷ 2;  S = (max − min) ÷ (1 − |2L − 1|)  (channels scaled to 0–1)" },
                { label: "WCAG contrast ratio", expression: "(L₁ + 0.05) ÷ (L₂ + 0.05), with L = 0.2126 R + 0.7152 G + 0.0722 B on linearised channels" },
            ],
            variables: [],
            example: {
                scenario: "The colour #3159A5 against white.",
                steps: [
                    `31, 59, A5 in hex = ${c.r}, ${c.g}, ${c.b} → rgb(${c.r}, ${c.g}, ${c.b}).`,
                    `As HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%).`,
                    `Contrast with white = ${num(contrastRatio(c, white))}:1, which passes WCAG AA for normal text (4.5:1 required).`,
                ],
                result: `#3159A5 = rgb(${c.r}, ${c.g}, ${c.b}) = hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%).`,
            },
            notes: [
                "HSL, HSV and CMYK values are rounded to whole numbers, so converting back can be off by one channel step.",
                "CMYK here is a simple formula without a colour profile. Printers use profiles, so printed colours can differ.",
            ],
        };
    },

    // apps/web/lib/markdown.ts (markdownToHtml)
    "/tools/markdown-to-html": () => {
        const md = "# Notes\n\nSome **bold** text and a [link](https://example.com).";
        const html = markdownToHtml(md, { breaks: false, fullDocument: false });
        return {
            title: "How Markdown is converted to HTML",
            intro: "The converter uses the marked library with GitHub Flavored Markdown (GFM) enabled, so tables, task lists, strikethrough and autolinks work as they do on GitHub.",
            formulas: [
                { label: "Conversion", expression: "HTML = marked(markdown, GFM on, line breaks optional)" },
                { label: "“Line breaks become <br>”", expression: "on: a single newline becomes <br>;  off: it joins the paragraph (standard Markdown)" },
            ],
            variables: [],
            example: {
                scenario: "Converting a heading and a paragraph with bold text and a link.",
                steps: ["Input: # Notes, a blank line, then Some **bold** text and a [link](https://example.com).", `Output: ${html.replace(/\n/g, " ")}`],
                result: "A full HTML document (doctype, charset, viewport and title) can be produced instead of a fragment.",
            },
            notes: [
                "Raw HTML in your Markdown is passed through unchanged. If you publish the output on a site that accepts untrusted content, sanitise it first.",
                "The preview runs in a sandboxed frame, so scripts in your HTML don't run on this page.",
            ],
        };
    },

    // apps/web/lib/markdown.ts (markdownToText)
    "/tools/markdown-to-text": () => {
        const md = "## Shopping\n\n- **Milk**\n- [Bread](https://example.com/bread)";
        const withUrls = markdownToText(md, { keepListMarkers: true, includeLinkUrls: true });
        const plain = markdownToText(md, { keepListMarkers: false, includeLinkUrls: false });
        return {
            title: "How Markdown is converted to plain text",
            intro: "The text is parsed with the same Markdown parser as the HTML converter, then written back out without any formatting syntax.",
            formulas: [{ label: "Conversion", expression: "headings, emphasis, code marks and links → their text;  options keep list markers and show link URLs" }],
            variables: [],
            example: {
                scenario: "A heading and a two-item list, one item a link.",
                steps: [`With list markers and link URLs: ${withUrls.replace(/\n+/g, " / ")}`, `With both options off: ${plain.replace(/\n+/g, " / ")}`],
                result: "Formatting is removed; the words and their order are kept.",
            },
            notes: ["Images are replaced by their alt text. Tables become tab-separated rows, which paste cleanly into a spreadsheet."],
        };
    },

    // apps/web/components/calculators/CronJobScheduler.tsx (matchesCron, getNextRuns)
    "/tools/cron-job-scheduler": () => ({
        title: "How cron expressions are read",
        intro: "A standard cron expression has five fields: minute, hour, day of month, month and day of week. The scheduler checks each upcoming minute against all five to list the next run times.",
        formulas: [
            { label: "Field syntax", expression: "*  any value;  5  one value;  1-5  a range;  1,15  a list;  */15  every 15th value;  0-30/10  a stepped range" },
            { label: "Day matching", expression: "if both day of month and day of week are set, a day matches if EITHER matches (standard cron behaviour)" },
        ],
        variables: [{ symbol: "day of week", meaning: "0–7, where both 0 and 7 mean Sunday" }],
        example: {
            scenario: "The expression */15 9-17 * * 1-5.",
            steps: [
                "Minute */15 → 0, 15, 30 and 45.",
                "Hour 9-17 → 9 AM to 5 PM, inclusive, so the last run each day is 5:45 PM.",
                "Day of week 1-5 → Monday to Friday; day of month and month are unrestricted.",
            ],
            result: "Runs every 15 minutes from 9:00 AM to 5:45 PM, Monday to Friday: 36 runs a day.",
        },
        notes: [
            "Next run times are shown in your device's time zone. Servers often run cron in UTC, so check your server's time zone.",
            "This is the classic 5-field format. Seconds fields, @reboot and other special strings, L, W and # are not supported.",
            "Around daylight-saving changes, a scheduled time can be skipped or happen twice, depending on the cron implementation.",
        ],
    }),

    // apps/web/components/calculators/PasswordGenerator.tsx
    "/tools/password-generator": () => {
        const size = 26 + 26 + 10 + 26;
        return {
            title: "How passwords are generated",
            intro: "Each character is picked independently from the character sets you select, using your browser's cryptographically secure random number generator (crypto.getRandomValues). Nothing leaves your device.",
            formulas: [
                { label: "Character choice", expression: "character = set[random 32-bit number mod set size]" },
                { label: "Strength (entropy)", expression: "bits = length × log₂(set size)" },
            ],
            variables: [{ symbol: "set size", meaning: "26 uppercase + 26 lowercase + 10 digits + 26 symbols = 88; excluding look-alikes (0, O, 1, I, l) removes 5" }],
            example: {
                scenario: "A 16-character password using all four character sets.",
                steps: [
                    `Set size = ${size} characters.`,
                    `Entropy = 16 × log₂(${size}) = 16 × ${num(Math.log2(size), 3)} ≈ ${num(16 * Math.log2(size), 0)} bits.`,
                    `Excluding the 5 look-alike characters: 16 × log₂(${size - 5}) ≈ ${num(16 * Math.log2(size - 5), 0)} bits.`,
                ],
                result: `About ${num(16 * Math.log2(size), 0)} bits of entropy, far beyond practical brute-force guessing.`,
            },
            notes: [
                "Using a 32-bit random number modulo the set size introduces a bias of less than one in 48 million per character, which is negligible.",
                "The generator doesn't force at least one character from each selected set, so a short password may, by chance, contain no digits or no symbols. Regenerate if a site requires them.",
                "Use a different password for every account, ideally stored in a password manager.",
            ],
        };
    },

    // apps/web/components/calculators/QrCodeGenerator.tsx (qrcode library)
    "/tools/qr-code-generator": () => ({
        title: "How the QR code is built",
        intro: "Your content is turned into a standard payload string, then encoded by the qrcode library into a QR symbol (ISO/IEC 18004) with the error-correction level you choose.",
        formulas: [
            { label: "Payload formats", expression: "URL or text as typed;  Wi-Fi: WIFI:S:<name>;T:<security>;P:<password>;H:<hidden>;;  email: mailto:…;  SMS: SMSTO:<number>:<message>" },
            { label: "Error correction", expression: "L ≈ 7%,  M ≈ 15%,  Q ≈ 25%,  H ≈ 30% of the code can be damaged or covered and still read" },
        ],
        variables: [],
        example: {
            scenario: "Adding a logo to the centre of the code.",
            steps: [
                "A logo covers part of the symbol, so it needs spare error correction.",
                "The design templates use level H (about 30% recovery), which leaves room for a small centred logo.",
                "Higher error correction makes the code denser, so keep long URLs short or print the code larger.",
            ],
            result: "Use level H when adding a logo and test the printed code with several phones.",
        },
        notes: [
            "In Wi-Fi codes, the special characters \\ ; , : and \" in the network name or password are escaped with a backslash, as the Wi-Fi QR format requires, so phones read them correctly.",
            "Low-contrast or inverted colours, gradients and heavy styling can make codes harder to scan. Dark modules on a light background are most reliable.",
            "These are static QR codes: the content is in the image itself and can't be edited after printing.",
        ],
    }),

    // apps/web/components/calculators/BarcodeGenerator.tsx (JsBarcode)
    "/tools/barcode-generator": () => {
        const twelve = "400638133393";
        const check = ean13CheckDigit(twelve);
        return {
            title: "How barcodes are generated",
            intro: "The value is validated against the rules of the chosen symbology, then drawn by the JsBarcode library. Retail codes (EAN-13, EAN-8, UPC-A) end with a check digit that scanners use to catch misreads.",
            formulas: [
                { label: "Check digit (EAN-13, UPC-A, EAN-8)", expression: "sum the digits with weights alternating so the digit next to the check digit gets ×3; check = (10 − sum mod 10) mod 10" },
                { label: "Accepted input", expression: "EAN-13: 12 or 13 digits;  EAN-8: 7 or 8;  UPC-A: 11 or 12;  ITF-14: 13, or 14 with a valid check digit;  CODE39: 0–9, A–Z, - . $ / + % space" },
            ],
            variables: [],
            example: {
                scenario: "Creating an EAN-13 from the 12 digits 400638133393.",
                steps: [
                    "Weights alternate 1, 3, 1, 3… from the left on the 12 digits.",
                    "4×1 + 0×3 + 0×1 + 6×3 + 3×1 + 8×3 + 1×1 + 3×3 + 3×1 + 3×3 + 9×1 + 3×3 = 89.",
                    `Check digit = (10 − 89 mod 10) mod 10 = ${check}, giving ${twelve}${check}.`,
                ],
                result: `If you enter 12 digits, the 13th (${check}) is added automatically.`,
            },
            notes: [
                "Retail barcodes (EAN/UPC) must use numbers assigned through GS1 to be valid in shops. Invented numbers are only suitable for internal use.",
                "ITF-14 shipping codes are 14 digits. Enter 13 and the check digit is added; if you enter 14, the last digit is checked (weights 3 and 1 alternating over the first 13).",
                "Print at sufficient size and contrast, keep the quiet zones clear, and test with your scanner before printing a batch.",
            ],
        };
    },

    // apps/web/lib/word-count.ts (analyzeText)
    "/tools/word-counter": () => {
        const text = "Calculators help people decide. Well-chosen tools explain their formulas!";
        const s = analyzeText(text);
        return {
            title: "How words, characters and reading time are counted",
            intro: "Words and sentences are found with the browser's language-aware text segmentation (Intl.Segmenter), so punctuation, apostrophes and many non-English scripts are handled correctly.",
            formulas: [
                { label: "Words", expression: "word-like segments; hyphenated words count once (“well-chosen” = 1)" },
                { label: "Characters", expression: "user-perceived characters (an emoji with modifiers counts as 1), with and without spaces" },
                { label: "Reading and speaking time", expression: "reading = words ÷ 238 per minute;  speaking = words ÷ 140 per minute (rounded up to the second)" },
                { label: "Keyword density", expression: "density = keyword count ÷ total words × 100%  (common stop words and numbers excluded)" },
            ],
            variables: [],
            example: {
                scenario: `The text “${text}”`,
                steps: [
                    `Words: ${s.words} (“Well-chosen” counts once). Sentences: ${s.sentences}.`,
                    `Characters: ${s.characters} including spaces, ${s.charactersNoSpaces} without.`,
                    `Reading time: ${s.words} ÷ 238 × 60 = ${num((s.words / 238) * 60, 1)}, rounded up to ${s.readingSeconds} seconds.`,
                ],
                result: `${s.words} words, ${s.sentences} sentences, about ${s.readingSeconds} seconds to read.`,
            },
            notes: [
                "238 words per minute is a published average for adult silent reading of non-fiction (Brysbaert, 2019). Individual speeds vary widely.",
                "Different tools count hyphenated words, numbers and URLs differently, so totals can differ slightly from other word counters.",
            ],
        };
    },
};
