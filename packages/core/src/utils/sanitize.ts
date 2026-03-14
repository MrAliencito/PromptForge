export function sanitizeText(input: string) {
  const withoutControlCharacters = Array.from(input, (character) => {
    const code = character.charCodeAt(0);
    return code < 32 || code === 127 ? " " : character;
  }).join("");

  return withoutControlCharacters
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/\s{3,}/g, " ")
    .trim();
}

export function sanitizeTags(tags: string[]) {
  return tags
    .map((tag) =>
      tag
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "")
        .slice(0, 20)
    )
    .filter(Boolean)
    .slice(0, 8);
}
