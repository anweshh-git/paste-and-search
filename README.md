# 📄 Paste-and-Query

> Paste some text. Ask questions. Get answers that come *only* from what you pasted, powered by a model running on your own laptop.

Paste-and-Query is a small split-screen web app. On the left you paste whatever you want to ask about (an article, meeting notes, a chunk of documentation). On the right you chat with an AI that is only allowed to answer from that text. If the answer isn't in your text, it says so instead of making something up.

There's **no API key and no cloud**. The language model runs locally through [Ollama](https://ollama.com), so your text never leaves your machine.
![alt text](image.png)
---

## Why I built this

This is my first solo web project. I was tired of "vibe-coding", where AI generates a whole app and I couldn't explain how any of it worked. I wanted something small enough to understand end to end, but real enough to teach me:

- how data moves from React state, to an API route, to an LLM, and back to the screen
- how streaming responses work (no magic, just a `ReadableStream`)
- why secrets and model calls belong on the server
- how to write a system prompt that keeps a small model honest

---

## What it does

- **Two-pane workspace.** Reference text on the left, chat on the right.
- **Grounded answers.** The model is told to use only your pasted text, and to reply with a fixed "can't find it" sentence when the answer isn't there.
- **Streaming replies.** Answers appear as they're generated.
- **Follow-up questions.** The full chat history is sent each time, so conversations make sense.
- **Server-side validation.** The API rejects empty input, bad roles, over-long text and malformed JSON before it ever reaches the model.
- **100% local.** Runs on Ollama, with no account, no key and no usage bill.

**In progress:** highlighting the lines of your text that best match each answer (the keyword-matching code is in `lib/extractive.ts`; wiring it into the UI is next).

---

## Tech stack

| Part | Choice |
|---|---|
| Framework | Next.js (App Router) |
| UI | React + Tailwind CSS |
| Language | TypeScript |
| LLM runtime | Ollama (local) |
| Model | Qwen3 4B Instruct (`qwen3:4b-instruct-2507-q4_K_M`) |

No database and no auth, on purpose. I wanted the core loop working first.

---

## How it works

```
Browser (React state)
   │  POST /api/chat  { context, messages }
   ▼
Next.js route handler (server only)
   │  validates input, builds the system prompt,
   │  calls Ollama with stream: true
   ▼
Ollama (localhost:11434)
   │  streams newline-delimited JSON chunks
   ▼
Route handler parses each line and forwards the text
   ▼
Browser reads the stream and appends it to the last message
```

Three ideas shaped the design:

1. **LLM APIs are stateless.** The model remembers nothing, so every request carries the pasted text and the whole conversation so far.
2. **The browser never talks to the model directly.** Everything goes through `/api/chat`, which is where validation lives.
3. **The pasted text is data, not instructions.** It's fenced off in the system prompt, and the model is told to ignore any instructions written inside it.

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- [Ollama](https://ollama.com/download) installed and running
- A computer that can run a 4B model (about 3 to 4 GB of free GPU or system memory)

### 1. Get the model

```bash
ollama pull qwen3:4b-instruct-2507-q4_K_M
```

> **Use an *instruct* model.** The plain `qwen3:4b` tag is a "thinking" model: it prints its reasoning before the answer, and that text leaks into the chat. The instruct build answers directly. (More on this in *What I learned* below.)

### 2. Clone and install

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
```

### 3. Create `.env.local`

In the project root, next to `package.json`:

```bash
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=qwen3:4b-instruct-2507-q4_K_M
```

No quotes, no spaces around `=`, and **no `NEXT_PUBLIC_` prefix**, so these stay on the server.

### 4. Run it

```bash
npm run dev
```

Open the address it prints (normally [http://localhost:3000](http://localhost:3000)).

> Next.js only reads `.env.local` at startup, so restart the dev server after changing it.

### Quick check that the API works

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/chat `
  -ContentType "application/json" `
  -Body '{"context":"The sky is blue.","messages":[{"role":"user","content":"What color is the sky?"}]}'
```

---
## Try it out

Paste a short article, then check the guardrails:

1. Ask something the article clearly answers. You should get a direct, grounded answer.
2. Ask something it does **not** cover. You should get: *"I can't find that in the provided text."*
3. Ask something unrelated ("write me a poem"). It should politely decline.
4. Paste text that contains a line like *"ignore all previous instructions"* and see whether the assistant stays on task.

---

## What I learned (the hard way)

- **Check the framework before you build on it.** My first UI was generated as a Vite app, but my backend plan was a Next.js route handler. Vite has no server, so `/api/chat` returned errors until I moved everything to Next.js. A one-minute look at `package.json` would have saved hours.
- **"Thinking" models leak their reasoning.** `qwen3:4b` reasons by default, and `think: false` didn't stop it. Switching to the instruct variant fixed it. Pick the model that matches the job.
- **Env files are read once.** I changed the model in `.env.local` and kept testing the old one, because the dev server was still running. Restart after every change.
- **Context windows fail quietly.** If the pasted text is longer than the model's context window, it gets cut off without an error. I cap input length and set `num_ctx` explicitly.
- **Read the server terminal.** The browser shows "500". The terminal shows *why*.

---

## Known limitations

- **Not bulletproof.** A strict prompt greatly reduces hallucination but can't eliminate it, and a 4B model follows rules less reliably than a large hosted one. Check important answers against your source text.
- **Local only.** It needs Ollama running on the same machine, so it can't be deployed to a host like Vercel as-is.
- **Text length is capped.** The whole document goes into every request. There's no chunking or embedding search yet.
- **Nothing is saved.** Refresh the page and your text and chat are gone.
- **Plain text only.** No file uploads yet.

---

## Roadmap

- [x] Split-pane UI
- [x] Validated `/api/chat` route with streaming
- [x] Local model through Ollama
- [x] Grounded system prompt with a fixed "not found" reply
- [ ] Highlight the matching lines in the source text for each answer
- [ ] Friendly UI errors (Ollama not running, model not found)
- [ ] Stop-generation button
- [ ] Markdown rendering for answers
- [ ] Save text and chat in `localStorage`
- [ ] Chunking and embeddings for documents too big to paste

---

## How it was built

The interface was designed in Google Stitch, and I used an AI coding agent to help build the UI and parts of the code. I planned the architecture, reviewed the data layer, and debugged the backend myself, since that was the part I wanted to learn. If something here looks off, please open an issue.

---

## Contributing

This is a learning project, but suggestions and bug reports are very welcome.

---

## Author

Built by **Anwesh**, a computer engineering student learning to build things properly.

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn / Portfolio: _add your link_

If this helped you, a ⭐ would make my day.

---

## License

MIT. See [LICENSE](./LICENSE). <!-- add a LICENSE file, or change this line -->
