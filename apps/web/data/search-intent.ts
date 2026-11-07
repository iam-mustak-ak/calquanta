import profiles from "./tool-search-intent.json";

export interface ToolSearchIntent {
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  description: string;
  heading: string;
  question: string;
  answer: string;
}

// These are editorial intent targets, not measured search-volume or conversion data.
export const toolSearchIntent: Record<string, ToolSearchIntent> = profiles;

export function getToolSearchIntent(path: string) {
  return toolSearchIntent[path.split("/")[2] ?? ""];
}
