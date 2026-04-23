#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const packageRoot = path.resolve(__dirname, "..");
const manifestPath = path.join(packageRoot, "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

function printUsage() {
  console.log(`darwin-web3ai-pack

Usage:
  darwin-web3ai-pack list
  darwin-web3ai-pack install [targetDir]

Examples:
  darwin-web3ai-pack list
  darwin-web3ai-pack install
  darwin-web3ai-pack install /path/to/project
`);
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDir(sourceDir, targetDir) {
  ensureDir(targetDir);
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
}

function listSkills() {
  for (const skill of manifest.skills) {
    console.log(`${skill.name}: ${skill.purpose}`);
  }
}

function installSkills(rawTargetDir) {
  const targetRoot = rawTargetDir
    ? path.resolve(process.cwd(), rawTargetDir)
    : process.cwd();
  const installRoot = path.join(targetRoot, manifest.install_target);

  ensureDir(installRoot);

  for (const skill of manifest.skills) {
    const sourceDir = path.join(packageRoot, skill.path);
    const targetDir = path.join(installRoot, skill.name);
    copyDir(sourceDir, targetDir);
    console.log(`installed ${skill.name} -> ${targetDir}`);
  }
}

const command = process.argv[2];

if (!command || command === "--help" || command === "-h") {
  printUsage();
  process.exit(0);
}

if (command === "list") {
  listSkills();
  process.exit(0);
}

if (command === "install") {
  installSkills(process.argv[3]);
  process.exit(0);
}

console.error(`Unknown command: ${command}`);
printUsage();
process.exit(1);
