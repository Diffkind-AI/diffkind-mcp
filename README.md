<p align="center">
  <a href="https://diffkind.com"><img src="assets/banner.png" alt="Diffkind: catch retired API calls before you ship them. An example replaces gpt-4o-mini, which has a sunset date of 2027-01-14, with gpt-6-luna." width="100%"></a>
</p>

<h1 align="center">Diffkind MCP server</h1>

<p align="center">
  Your coding agent learned its APIs before some of them were retired.<br>
  Diffkind gives it the shutdown dates and replacements, from the providers' own docs.<br>
  With an account, it also knows how your own code fits together and what a change would break.
</p>

<p align="center">
  <a href="https://cursor.com/en/install-mcp?name=diffkind&config=eyJ1cmwiOiJodHRwczovL21jcC5kaWZma2luZC5jb20vcHVibGljIn0="><img src="https://img.shields.io/badge/Install_in-Cursor-171918?style=for-the-badge&logo=cursor&logoColor=white" alt="Install in Cursor"></a>
  <a href="https://vscode.dev/redirect/mcp/install?name=diffkind&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.diffkind.com%2Fpublic%22%7D"><img src="https://img.shields.io/badge/Install_in-VS_Code-0065A9?style=for-the-badge" alt="Install in VS Code"></a>
</p>

<p align="center">
  <a href="https://diffkind.com/docs/mcp">Docs</a> ·
  <a href="https://diffkind.com/deprecations">Upcoming API shutdowns</a> ·
  <a href="https://diffkind.com/scan">Scan a public repository</a> ·
  <a href="https://registry.modelcontextprotocol.io/?q=com.diffkind">MCP Registry</a>
</p>

## Install

Free, with no account or API key. In Claude Code:

```bash
claude mcp add --transport http diffkind https://mcp.diffkind.com/public
```

Then ask your agent:

```text
Check this project for retired API calls with Diffkind.
```

To let it read your own repositories too, [connect it to your account](#connect-your-own-code).

<details>
<summary><b>Cursor</b></summary>

Use the button above, or add this to `mcp.json`:

```json
{
  "mcpServers": {
    "diffkind": { "url": "https://mcp.diffkind.com/public" }
  }
}
```

</details>

<details>
<summary><b>VS Code</b></summary>

Use the button above, or add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "diffkind": { "type": "http", "url": "https://mcp.diffkind.com/public" }
  }
}
```

</details>

<details>
<summary><b>Codex</b></summary>

```bash
codex mcp add diffkind --url https://mcp.diffkind.com/public
```

</details>

<details>
<summary><b>Claude</b></summary>

In Claude's settings, open **Connectors**, add a custom connector and enter `https://mcp.diffkind.com/public`.

</details>

<details>
<summary><b>Clients that can only start a program</b></summary>

[`diffkind-mcp.mjs`](diffkind-mcp.mjs) passes each message on to the hosted server. It is one file with no
dependencies and needs Node 18 or newer. Download it, then add:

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

</details>

## What it finds

Give `check_code` this:

```js
const reply = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "Hello" }],
});
```

It answers with the line, the date, the replacement and the source:

```text
- OpenAI: GPT-4o and GPT-4 series models (deprecated, sunset 2027-01-14)
  Use instead: gpt-6-luna
  line 2: model: "gpt-4o-mini",
  Source: https://developers.openai.com/api/docs/deprecations.md
```

It looks for retired AI models, SDK methods, parameters and endpoints, and for settings that a current OpenAI
or Claude model rejects.

## Connect your own code

With a [Diffkind](https://diffkind.com) account, use this address instead. Your agent opens a browser, and you choose
the organization it may read:

```bash
claude mcp add --transport http diffkind https://mcp.diffkind.com
```

If you added the address without an account before, run `claude mcp remove diffkind` first.

Then type `/mcp` in Claude Code, choose **diffkind** and log in. The [docs](https://diffkind.com/docs/mcp) have the
steps for Cursor, VS Code, Codex and Claude. Your agent can then use:

- **Canopy**, a knowledge base of your repositories: what each part does, which endpoints there are and who calls them.
  A short answer takes an agent [10 times fewer tokens](https://diffkind.com/product/canopy#tokens) than opening the
  file. It was at least 10 times for 129 of the 134 endpoints we measured.
- **Impact checks**: what uses a file, function or endpoint, in your other repositories too, before the agent changes it.
- **VIPER**, which runs your code in a sandbox against APIs that are busy, slow or failing, and says what broke.
- **Issues**: the calls in your repositories that stop working first, with the lines and the steps to fix them.

## Things to ask

Without an account:

- *Check my changes for retired API calls before I commit.*
- *Which OpenAI models shut down next, and what replaces them?*
- *What is Stripe's current API version, and what broke recently?*
- *Read Twilio's docs on sending a message, then write the call.*

With one:

- *Which of our repositories break first?*
- *Where do we validate webhooks?*
- *What would break in acme/web if I change the refund function?*
- *Which calls in acme/web go to an endpoint that doesn't exist?*
- *Run VIPER on pull request 12 and fix what broke.*

## Providers

Anthropic, AWS, Cloudflare, Discord, EasyPost, Firebase, GitHub, Google Gemini, Groq, HubSpot, Mailgun, Meta,
Mistral AI, OpenAI, OpenRouter, PostHog, Postmark, Razorpay, Resend, SendGrid, Shopify, Slack, Stripe, Supabase
and Twilio.

Missing one? [Open an issue](https://github.com/Diffkind-AI/diffkind-mcp/issues/new) with a link to its changelog.

## Tools

These need no account, and only read.

| Tool | What it does |
| --- | --- |
| `check_code` | Finds deprecated API usage in a piece of code, with the line, date and replacement |
| `list_deprecations` | Lists what providers are retiring, soonest first |
| `get_provider_docs` | Gives a provider's API version, SDKs and breaking changes, with links |
| `fetch_docs` | Reads a page on a supported provider's own site when you ask, and shows its place in the queue while it waits |
| `docs_queue` | Shows how busy that queue is |
| `get_setup_guide` | Gives the steps to set up Diffkind |
| `search_docs`, `read_docs` | Search and read Diffkind's docs |

### With a Diffkind account

`https://mcp.diffkind.com` has these as well, and leaves out `fetch_docs` and `docs_queue`. All of them only read,
except `run_viper`.

| Tool | What it does |
| --- | --- |
| `list_repositories` | Lists your repositories, the APIs they use and how many issues are open |
| `list_issues` | Lists what Diffkind found, soonest to break first, with files, lines, replacements and steps |
| `list_members` | Lists who is in the organization, with their email and role |
| `read_canopy` | Explains how your repositories work together, or one repository, page, file or external API |
| `search_canopy` | Answers a question such as "where do we validate webhooks" with the files, functions, endpoints and pages that match best |
| `check_impact` | Shows what a change to a file, function or endpoint reaches, and the tests to run |
| `list_internal_apis` | Lists the endpoints a repository serves and what calls them, or the calls that no endpoint answers |
| `get_viper_results` | Gives what VIPER found: the line, what happened and what to change |
| `run_viper` | Starts VIPER on a repository or pull request. It uses 5 credits, and is only there when you allowed it while connecting |

An agent that can't open a browser can send an [access key](https://diffkind.com/docs/access-keys). With the script,
set `DIFFKIND_KEY` to it.

## Privacy

- `check_code` sends the code it checks to diffkind.com, so don't pass it anything you can't share.
- `fetch_docs` sends a page's address, which Diffkind keeps with the page's text for a day.
- The other tools send names and search words, such as a repository or a question.
- An agent connected to your account sees what you see in the organization you chose. Remove it any time in Settings, then Coding agents.
- Usage records say which tool was called, not the code or other values sent to it.

See the [privacy policy](https://diffkind.com/privacy).

## What's in this repository

The open-source client, `diffkind-mcp.mjs`, and the [MCP Registry](https://registry.modelcontextprotocol.io/?q=com.diffkind)
entry, `server.json`. The server is hosted at [diffkind.com](https://diffkind.com), and its code and data aren't
part of this repository.

If Diffkind catches something for you, a star helps other people find it.

## License

[MIT](LICENSE), for the files in this repository. It doesn't cover the hosted service or its data.
