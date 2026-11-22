// Text statistics for the Word Counter. Everything runs locally in the browser.

export const READING_WPM = 238; // Average silent reading rate for adult non-fiction (Brysbaert, 2019).
export const SPEAKING_WPM = 140; // Typical presentation pace.

export interface KeywordCount {
    word: string;
    count: number;
    density: number; // percent of all words
}

export interface TextStats {
    words: number;
    characters: number;
    charactersNoSpaces: number;
    sentences: number;
    paragraphs: number;
    lines: number;
    uniqueWords: number;
    averageWordLength: number;
    longestWord: string;
    readingSeconds: number;
    speakingSeconds: number;
    keywords: KeywordCount[];
}

const STOP_WORDS = new Set(
    (
        "a about above after again against all am an and any are as at be because been before being below between both but by " +
        "can could did do does doing down during each few for from further had has have having he her here hers herself him " +
        "himself his how i if in into is it its itself just me more most my myself no nor not now of off on once only or other " +
        "our ours ourselves out over own same she should so some such than that the their theirs them themselves then there " +
        "these they this those through to too under until up very was we were what when where which while who whom why will " +
        "with would you your yours yourself yourselves it's i'm don't can't won't isn't aren't wasn't weren't you're we're they're"
    ).split(" "),
);

type Segmenter = {
    segment(input: string): Iterable<{ segment: string; isWordLike?: boolean }>;
};

function makeSegmenter(granularity: "word" | "sentence" | "grapheme"): Segmenter | null {
    const Ctor = (Intl as unknown as { Segmenter?: new (locale: string | undefined, options: { granularity: string }) => Segmenter }).Segmenter;
    return Ctor ? new Ctor(undefined, { granularity }) : null;
}

const wordSegmenter = makeSegmenter("word");
const sentenceSegmenter = makeSegmenter("sentence");
const graphemeSegmenter = makeSegmenter("grapheme");

// Letters or digits, optionally joined by apostrophes or hyphens ("don't", "well-known").
const WORD_RE = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

export function splitWords(text: string): string[] {
    if (!wordSegmenter) return text.match(WORD_RE) ?? [];
    const words: string[] = [];
    let pending = "";
    // Join hyphenated compounds the segmenter splits apart, so "well-known" counts once.
    for (const { segment, isWordLike } of wordSegmenter.segment(text)) {
        if (isWordLike) {
            // Adjacent word segments (e.g. Chinese or Japanese) are separate words unless joined by a hyphen.
            if (pending && !pending.endsWith("-")) {
                words.push(pending);
                pending = "";
            }
            pending += segment;
        } else if (segment === "-" && pending) {
            pending += segment;
        } else {
            if (pending) words.push(pending.replace(/-+$/, ""));
            pending = "";
        }
    }
    if (pending) words.push(pending.replace(/-+$/, ""));
    return words.filter(Boolean);
}

function countGraphemes(text: string): number {
    if (!graphemeSegmenter) return Array.from(text).length;
    let count = 0;
    for (const segment of graphemeSegmenter.segment(text)) if (segment) count++;
    return count;
}

function countSentences(text: string): number {
    const hasWord = /[\p{L}\p{N}]/u;
    if (!sentenceSegmenter) {
        return text.split(/[.!?…]+(?=\s|$)/u).filter((part) => hasWord.test(part)).length;
    }
    let count = 0;
    for (const { segment } of sentenceSegmenter.segment(text)) {
        if (hasWord.test(segment)) count++;
    }
    return count;
}

export function analyzeText(text: string, keywordLimit = 10): TextStats {
    const words = splitWords(text);
    const totalWords = words.length;
    const lowered = words.map((word) => word.toLocaleLowerCase().replace(/’/g, "'"));

    const frequency = new Map<string, number>();
    for (const word of lowered) {
        if (STOP_WORDS.has(word) || /^\d+$/.test(word) || word.length < 2) continue;
        frequency.set(word, (frequency.get(word) ?? 0) + 1);
    }

    const keywords = [...frequency.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, keywordLimit)
        .map(([word, count]) => ({ word, count, density: totalWords ? (count / totalWords) * 100 : 0 }));

    const letters = words.reduce((sum, word) => sum + countGraphemes(word.replace(/['’-]/g, "")), 0);
    const longestWord = words.reduce((longest, word) => (word.length > longest.length ? word : longest), "");
    const trimmed = text.trim();

    return {
        words: totalWords,
        characters: countGraphemes(text),
        charactersNoSpaces: countGraphemes(text.replace(/\s/g, "")),
        sentences: countSentences(text),
        paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0,
        lines: trimmed ? text.split(/\r\n|\r|\n/).filter((line) => line.trim()).length : 0,
        uniqueWords: new Set(lowered).size,
        averageWordLength: totalWords ? letters / totalWords : 0,
        longestWord,
        readingSeconds: Math.ceil((totalWords / READING_WPM) * 60),
        speakingSeconds: Math.ceil((totalWords / SPEAKING_WPM) * 60),
        keywords,
    };
}

export function formatDuration(seconds: number): string {
    if (seconds <= 0) return "0 sec";
    if (seconds < 60) return `${seconds} sec`;
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    if (minutes < 60) return rest ? `${minutes} min ${rest} sec` : `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hr ${minutes % 60} min`;
}
