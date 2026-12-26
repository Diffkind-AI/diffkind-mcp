#!/usr/bin/env node
/**
 * Diffkind MCP server for clients that can only start a program. It passes each message on to the server at
 * https://diffkind.com/mcp, so both have the same tools. A client that takes an address doesn't need this file.
 *
 *   node diffkind-mcp.mjs                 API facts and Diffkind's docs, no account
 *   DIFFKIND_KEY=dk_… (optional)          adds the organization's tools
 *   DIFFKIND_URL=http://localhost:3000    another Diffkind site
 *
 * Reads and writes newline-delimited JSON-RPC 2.0. No dependencies. See README.md.
 */
import { createInterface } from "node:readline";

const BASE = (process.env.DIFFKIND_URL ?? "https://diffkind.com").replace(/\/+$/, "");
const KEY = (process.env.DIFFKIND_KEY ?? "").trim();
const VERSION_KEY = "io.modelcontextprotocol/protocolVersion";

/** Newer versions repeat these in headers. Anything but plain ASCII is encoded. */
const header = (value) => (/^[!-~](?:[ -~]*[!-~])?$/.test(value) && !value.startsWith("=?base64?") ? value : `=?base64?${Buffer.from(value).toString("base64")}?=`);

function headers({ method, params }) {
  const version = params?._meta?.[VERSION_KEY];
  const target = method === "resources/read" ? params?.uri : ["tools/call", "prompts/get"].includes(method) ? params?.name : undefined;
  return {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    ...(KEY ? { Authorization: `Bearer ${KEY}` } : {}),
    ...(version ? { "MCP-Protocol-Version": String(version), "Mcp-Method": String(method) } : {}),
    ...(version && target !== undefined ? { "Mcp-Name": header(String(target)) } : {}),
  };
}

async function pass(message) {
  // A key is never carried to wherever a redirect points.
  const res = await fetch(`${BASE}/mcp${KEY ? "" : "/public"}`, { method: "POST", headers: headers(message), body: JSON.stringify(message), redirect: "error" });
  if (res.status === 202) return null;
  const body = await res.json().catch(() => null);
  if (body?.jsonrpc || Array.isArray(body)) return body;
  throw new Error(res.status === 401 ? "This access key doesn't work. It may have been removed." : (body?.error ?? `Diffkind answered ${res.status}`));
}

const send = (message) => process.stdout.write(`${JSON.stringify(message)}\n`);

createInterface({ input: process.stdin }).on("line", async (line) => {
  if (!line.trim()) return;
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  try {
    const answer = await pass(message);
    if (answer) send(answer);
  } catch (error) {
    if (message?.id === undefined) return;
    const reason = error.cause ? `${BASE} can't be reached.` : error.message;
    send({ jsonrpc: "2.0", id: message.id, error: { code: -32603, message: `Diffkind: ${reason}` } });
  }
});
