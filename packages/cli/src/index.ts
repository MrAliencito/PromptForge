#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

import { bundleToMarkdown, markdownToBundle } from "@promptforge/core";

function printHelp() {
  process.stdout.write(`PromptForge CLI

Usage:
  promptforge export-markdown <bundle.json> [output.md]
  promptforge export-json <prompt.md> [output.json]
`);
}

function readFile(filePath: string) {
  return fs.readFileSync(path.resolve(process.cwd(), filePath), "utf8");
}

function writeFile(filePath: string, content: string) {
  fs.writeFileSync(path.resolve(process.cwd(), filePath), content, "utf8");
}

const [command, inputPath, outputPath] = process.argv.slice(2);

if (!command) {
  printHelp();
  process.exit(0);
}

if (command === "export-markdown" && inputPath) {
  const bundle = JSON.parse(readFile(inputPath));
  const markdown = bundleToMarkdown(bundle);

  if (outputPath) {
    writeFile(outputPath, markdown);
  } else {
    process.stdout.write(markdown);
  }

  process.exit(0);
}

if (command === "export-json" && inputPath) {
  const markdown = readFile(inputPath);
  const bundle = markdownToBundle(markdown);
  const serialized = `${JSON.stringify(bundle, null, 2)}\n`;

  if (outputPath) {
    writeFile(outputPath, serialized);
  } else {
    process.stdout.write(serialized);
  }

  process.exit(0);
}

printHelp();
process.exit(1);
