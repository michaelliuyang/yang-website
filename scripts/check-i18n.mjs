import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const localesDir = path.join(rootDir, "src", "i18n", "locales");

const localeFiles = ["zh.ts", "en.ts"];

function loadLocale(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });

  const module = { exports: {} };
  const sandbox = { module, exports: module.exports };

  vm.runInNewContext(outputText, sandbox, { filename: filePath });

  return module.exports.default ?? module.exports;
}

function collectKeys(obj, prefix = "") {
  const keys = [];

  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    if (value && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...collectKeys(value, fullKey));
    } else {
      keys.push(fullKey);
    }
  }

  return keys;
}

const locales = Object.fromEntries(
  localeFiles.map((file) => {
    const localeKey = path.basename(file, ".ts");
    const localePath = path.join(localesDir, file);
    return [localeKey, loadLocale(localePath)];
  }),
);

const zhKeys = new Set(collectKeys(locales.zh));
const enKeys = new Set(collectKeys(locales.en));

const missingInEn = [...zhKeys].filter((key) => !enKeys.has(key)).sort();
const missingInZh = [...enKeys].filter((key) => !zhKeys.has(key)).sort();

if (missingInEn.length === 0 && missingInZh.length === 0) {
  process.stdout.write("i18n check: OK (zh/en keys are aligned).\n");
  process.exit(0);
}

if (missingInEn.length > 0) {
  process.stderr.write("Missing keys in en:\n");
  missingInEn.forEach((key) => process.stderr.write(`- ${key}\n`));
}

if (missingInZh.length > 0) {
  process.stderr.write("Missing keys in zh:\n");
  missingInZh.forEach((key) => process.stderr.write(`- ${key}\n`));
}

process.exit(1);
