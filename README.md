# Diffkind MCP server

Gives Claude Code, Cursor and other coding agents current facts about third-party APIs: what is being
retired, when, and what to use instead. It can check code for retired AI models, SDK methods, parameters
and endpoints before you ship it.

This repository holds the open-source client and the registry entry. The server is a hosted service at
[diffkind.com](https://diffkind.com); its code and data aren't part of this repository.

## Connect

No account is needed for API facts and docs. In Claude Code:

```bash
claude mcp add --transport http diffkind https://mcp.diffkind.com/public
```

In Cursor's `mcp.json`:

```json
{
  "mcpServers": {
    "diffkind": { "url": "https://mcp.diffkind.com/public" }
  }
}
```

Then ask your agent: *Check this file with Diffkind.*

## Clients that can only start a program

`diffkind-mcp.mjs` passes each message on to the hosted server. It is one file with no dependencies and
needs Node 18 or newer.

```json
{
  "mcpServers": {
    "diffkind": {
      "command": "node",
      "args": ["/absolute/path/to/diffkind-mcp.mjs"]
    }
  }
}
```

## Tools

| Tool | What it does |
| --- | --- |
| `check_code` | Finds deprecated names in a piece of code, with the line, date and replacement |
| `list_deprecations` | Lists what providers are retiring, soonest first |
| `get_provider_docs` | Gives a provider's API version, SDKs and breaking changes, with links |
| `fetch_docs` | Reads a page on a supported provider's own site when you ask, and shows its place in the queue while it waits |
| `docs_queue` | Shows how busy the queue is and, if you're logged in, the pages you asked for |
| `get_setup_guide` | Gives the steps to set up Diffkind |
| `search_docs`, `read_docs` | Search and read Diffkind's docs |

## With a Diffkind account

`https://mcp.diffkind.com` adds tools that read your organization's repositories, issues and members.
Your agent opens a browser to log in. With the script, set `DIFFKIND_KEY` to an access key from
Settings, then Coding agents.

## What leaves your machine

`check_code` sends the code it checks to diffkind.com, so don't pass it anything you can't share.
`fetch_docs` sends a page's address, which Diffkind keeps with the page's text for a day. The other tools
send names and search words. Usage records say which tool was called, not the code or other values sent
to it. See the [privacy policy](https://diffkind.com/privacy).

## License

MIT. It covers the files in this repository, not the hosted service or its data.
