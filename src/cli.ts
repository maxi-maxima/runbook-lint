#!/usr/bin/env node
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createDemo } from "./demo.js";
import { parseFormat, runExplain, runScan } from "./commands.js";

export async function main(argv: string[]): Promise<number> {
  const parsed = parseArgs(argv);
  if (parsed.command === "help" || parsed.flags.has("help")) {
    process.stdout.write(helpText());
    return 0;
  }
  if (parsed.flags.has("version")) {
    process.stdout.write("0.2.0\n");
    return 0;
  }
  try {
    if (parsed.command === "scan") {
      const result = await runScan({
        root: parsed.positionals[0] ?? ".",
        format: parseFormat(stringFlag(parsed.flags, "format")),
        out: stringFlag(parsed.flags, "out"),
        strict: parsed.flags.has("strict"),
        maxWarnings: numberFlag(parsed.flags, "max-warnings")
      });
      process.stdout.write(result.stdout);
      process.stderr.write(result.stderr ? `${result.stderr}\n` : "");
      return result.exitCode;
    }
    if (parsed.command === "demo") {
      const out = stringFlag(parsed.flags, "out") ?? parsed.positionals[0] ?? "reports/demo";
      const result = await createDemo(out);
      process.stdout.write(`Wrote demo workspace and reports to ${result.workspace}\n`);
      return 0;
    }
    if (parsed.command === "explain") {
      const ruleId = parsed.positionals[0];
      if (!ruleId) {
        process.stderr.write("Missing rule id\n");
        return 2;
      }
      const result = await runExplain({ ruleId, root: parsed.positionals[1] ?? "." });
      process.stdout.write(result.stdout);
      process.stderr.write(result.stderr ? `${result.stderr}\n` : "");
      return result.exitCode;
    }
    process.stderr.write(`Unknown command: ${parsed.command}\n`);
    return 2;
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    return 2;
  }
}

function parseArgs(argv: string[]): { command: string; positionals: string[]; flags: Map<string, string | boolean> } {
  const [command = "help", ...rest] = argv;
  const flags = new Map<string, string | boolean>();
  const positionals: string[] = [];
  for (let index = 0; index < rest.length; index += 1) {
    const arg = rest[index] ?? "";
    if (!arg.startsWith("--")) {
      positionals.push(arg);
      continue;
    }
    const key = arg.slice(2);
    const next = rest[index + 1];
    if (key !== "strict" && next && !next.startsWith("--")) {
      flags.set(key, next);
      index += 1;
    } else {
      flags.set(key, true);
    }
  }
  return { command, positionals, flags };
}

function stringFlag(flags: Map<string, string | boolean>, key: string): string | undefined {
  const value = flags.get(key);
  return typeof value === "string" ? value : undefined;
}

function numberFlag(flags: Map<string, string | boolean>, key: string): number | undefined {
  const value = flags.get(key);
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== "string") {
    throw new Error(`Missing value for --${key}`);
  }
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`Invalid --${key}: ${value}`);
  }
  return parsed;
}

function helpText(): string {
  return `runbook-lint

Usage:
  runbook-lint scan [path] [--format markdown|json|sarif] [--out file] [--strict] [--max-warnings count]
  runbook-lint demo --out reports/demo
  runbook-lint explain <rule-id> [path]

  --strict  Exit 2 if no .md or .mdx files are found or a file cannot be read or parsed.
`;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
