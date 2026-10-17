import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test, vi } from "vitest";
import { main } from "../src/cli.js";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("main", () => {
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
