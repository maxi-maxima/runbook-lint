import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test, vi } from "vitest";
import { main } from "../src/cli.js";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("main", () => {
  test("scans the specified path when --strict comes first", async () => {
    const root = await mkdtemp(join(tmpdir(), "runbook-lint-cli-"));
    await writeFile(join(root, "incident.mdx"), "# Outage");
    const stdout: string[] = [];
    vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
      stdout.push(String(chunk));
      return true;
    });

    const exitCode = await main(["scan", "--strict", root, "--format", "json"]);

    expect(exitCode).toBe(1);
    expect(JSON.parse(stdout.join(""))).toMatchObject({ root, summary: { files: 1 } });
  });

  test("rejects --max-warnings without a value", async () => {
    const root = await mkdtemp(join(tmpdir(), "runbook-lint-cli-"));
    const stderr: string[] = [];
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
      stderr.push(String(chunk));
      return true;
    });

    const exitCode = await main(["scan", root, "--max-warnings"]);

    expect(exitCode).toBe(2);
    expect(stderr.join("")).toContain("Missing value for --max-warnings");
  });
});
