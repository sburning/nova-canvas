# Nova Canvas

Talk to a blank web page and watch it turn into whatever you describe: a night sky, a birthday card, a little game, a poster. Point at things to change them, sketch where something should go, or paste a picture to copy its style.

Nova Canvas is a single file, `nova-canvas.html`. There is nothing to install and no server to run. You bring your own AI connection: Claude, ChatGPT, Gemini, or any OpenAI-compatible server (Ollama, LM Studio, OpenRouter, Azure OpenAI and others).

## Start

**Try it now:** https://sburning.github.io/nova-canvas/ (works in Edge, Chrome and on Chromebooks; you bring your own AI key).

1. Open `nova-canvas.html` in **Microsoft Edge** or **Google Chrome**, or on a **Chromebook** (see below). Double-clicking the file works.
2. Choose an AI provider, paste your API key, and press **Check & list models**.
3. Press **Start**, allow the microphone, and say what you'd like to make.

If the browser asks for the microphone every time, run the small launcher instead. It serves the page on `http://localhost:4800`, where the browser remembers the permission:

```
node serve.js
```

You can also host the folder on any static web host (GitHub Pages, SharePoint, an internal site). Each person still uses their own key. Served from a web address, Nova Canvas can be installed as an app and opens even when offline. It still needs the internet to talk to the AI.

## On a Chromebook

1. Open https://sburning.github.io/nova-canvas/ (or your own hosted copy) in Chrome.
2. In Chrome's menu (⋮), choose **Cast, save and share → Install page as app** (older versions: **Install Nova Canvas**), or press the install icon in the address bar. Nova Canvas gets its own icon in the launcher and its own window.
3. Allow the microphone the first time. Chrome remembers it for the site.

Things that differ on a Chromebook:

- **Voice:** speech recognition uses Google's online speech service. For Nova's voice, pick one of the "Google …" voices in ⚙ Settings.
- **Shortcuts:** ChromeOS uses Alt+Shift+S itself, so **Sketch is Ctrl+Shift+S**. Alt+click is a right-click on a Chromebook, so point with the 🎯 **Point** button. Alt+Shift+A still opens ✥ Move.
- **Touch screens:** sketch with a finger. In ✥ Move, drag things and pull the round handles with a finger. In tablet mode the panel moves up above the on-screen keyboard.
- **Your own AI server** ("Other"): a Chromebook can't run Ollama or LM Studio itself. Point Nova at a server on another computer, or use Claude, ChatGPT or Gemini.

Opening `nova-canvas.html` straight from the Chromebook's Downloads folder also works, but it can't be installed that way and the microphone may ask each time.

## Getting a key

| Provider | Where to get a key | Default model |
|---|---|---|
| Claude (Anthropic) | console.anthropic.com → API keys | `claude-opus-5-5` |
| ChatGPT (OpenAI) | platform.openai.com → API keys | `gpt-5` |
| Gemini (Google) | aistudio.google.com → Get API key | `gemini-3.5-flash-lite` |
| Other (OpenAI-compatible) | your server; often no key | `llama3.2` at `http://localhost:11434/v1` |

Model names change often. If a provider retires a model and its error names the replacement, Nova switches to that model by itself and tries again. **Check & list models** fills the model box with the models your key can actually use, so you can pick a current one. A faster, cheaper model gives quicker answers. A stronger one makes better pages.

**Ollama:** browsers can only reach it if it allows web pages to call it. Start it with `OLLAMA_ORIGINS=*` set, or the specific address you open the page from. Pick a model that understands images if you want to use sketches and pasted pictures.

## Things to try

| Say or do | What happens |
|---|---|
| "paint a night sky with a big yellow moon" | Nova builds it on the canvas |
| 🎯 **Point** (or Alt+click), then "make this bigger" | Changes just the thing you picked |
| ✥ **Move** (Alt+Shift+A), or "let me move things" | Drag things to move them and pull the handles to resize them. **Apply** makes it permanent |
| ✎ **Sketch** (Alt+Shift+S): draw a box, label it "rocket", **Apply** | Builds what you drew, where you drew it |
| Paste a picture (Ctrl+V) or drop one on the page, then "make it look like this" | Copies its look and layout |
| "undo", "redo", "start over" | Moves through every version |
| "save it as space scene" | Saves to your gallery in this browser (🖼) |
| "download it" | Saves a single `.html` file you can open or share anywhere |
| "show me your face" / "switch back to text" | Shows Nova as an animated face, or as text |
| "stop", or Esc, or ■ | Stops talking, or cancels the request in progress |
| "what can you do?" | A quick spoken overview |

Nova says "Got it" the moment you finish talking, so you know it heard you. It waits a little longer if you trail off ("and…"). The answer streams in: Nova starts speaking as soon as its first sentence arrives, and a new page appears on the canvas while it is still being written.

## Moving things by hand

Sometimes it's quicker to drag something than to describe where it should go. Press ✥ **Move** and:

- **Drag** anything to move it. **Pull a handle** on its outline to resize it.
- Things **snap** to the middle and edges of the window and to nearby elements, and a pink line shows what lined up. Hold **Alt** to skip snapping, or turn ⌗ **Snap** off.
- **Arrow keys** nudge the selection by 1 pixel, or 10 with Shift. **Alt+↑** selects the thing it sits inside. **Ctrl+Z** or ↶ undoes the last change.
- Press **Apply**, or say what you want ("and make it glow"). Nova writes the changes into the page itself, using the alignment you snapped to, so they stay put when the window changes size. **Discard** puts everything back.

## Small changes stay small

When you ask for a change, Nova edits just the part of the page that needs it instead of writing the whole page again, so changes arrive much faster and cost less. If an edit doesn't fit the page, Nova quietly asks for the whole page instead.

## More than one person

If several people share a computer, each can have their own canvas, gallery, settings and AI key. Press the person button in the panel's header (🙂) and **Add someone**. Tick "Use the same AI connection" so they can start straight away with your key, or untick it so they connect their own.

- Switch with the person button, on the welcome screen, or by saying "switch to Sam" or "I'm Sam".
- Bookmark `nova-canvas.html?person=Sam` to open straight to Sam.
- Removing someone deletes their canvas, gallery and settings from this browser.
- Everything you made before adding people stays with the first person.

People are kept apart, but not locked: anyone using the browser can switch to anyone. For real privacy, use separate browser profiles or separate computer accounts.

## When some sounds come out differently

Speech recognition writes down what it hears. If someone says R more like W, "make the balloon red" can arrive as "make the balloon wed". In ⚙ **Settings → How I speak**, tick what applies:

- R sounds like W ("wed" for "red", "wabbit" for "rabbit")
- L sounds like W or Y ("yewwow" for "yellow")
- TH sounds like F, D or V ("free" for "three", "dat" for "that")
- S sounds like TH, a lisp ("thun" for "sun")

You can also list **words you often say** (a pet called Rover, Grandma Rita) and add **anything else** in your own words ("I stutter, so ignore repeated words").

With any of these on:

- **The AI is told how you speak.** It works out what you meant from the sounds and from the page, and answers with the real words. It never corrects you.
- **The other guesses go along too.** Nova asks the speech recognizer for its other guesses and sends them as clues.
- **Nova's own commands still work.** "Wedo" redoes, "stawt ovew" starts over, and "switch to Wiley" finds Riley.

Each person has their own settings, so this only applies to the people who need it.

## Settings (⚙)

- **AI connection:** the provider, key, model and, for "Other", the server URL.
- **Remember key:** keep the key in this browser, or only until the tab closes.
- **Voice:** Nova's voice, speed and language. Edge's "Natural" voices sound best.
- **Wait after I stop:** how long a pause ends your request.
- **When I finish:** say "Got it", play a chime, or do nothing.
- **Wake word:** only act on requests that start with "Nova".
- **Look:** text panel or animated face.

## Good to know

- **Cost:** each request is billed to your account by the provider you chose. Every request sends the current page so the AI can see it, so very large creations cost more per change. Replies are usually small edits, which keeps the cost down.
- **Your key:** it stays in this browser and is sent only to the provider you picked. The pages Nova makes run in a sandbox that cannot see the key or the rest of this page. This makes Nova Canvas fine for personal use. Don't put a shared key into a copy that other people can open.
- **Voice input** uses the browser's built-in speech recognition, so it needs Edge or Chrome. In Edge, your speech is processed by Microsoft's online speech service. In other browsers you can type instead.
- **Saved work:** everything is kept in this browser on this computer, nowhere else. Settings and keys are in the browser's local storage. Each person's canvas, undo history and gallery are in the browser's IndexedDB database. A reload brings you back where you were, but clearing the browser's site data removes it all, and another browser or computer starts fresh. **Download** anything you want to keep for good.
- **Pages are self-contained:** Nova draws with code (SVG, CSS, canvas, emoji). It can't load images or fonts from the internet.
- **Long pages:** if the AI runs out of room partway through a page, Nova asks it to carry on where it stopped, up to twice. Only if it still can't finish does Nova say the page got too long. Then build it up in smaller steps, or ask for a simpler version.

## Files

| File | What it is |
|---|---|
| `nova-canvas.html` | The whole app |
| `serve.js` | Optional launcher for `http://localhost:4800` (Node 18 or later, no packages) |
| `index.html` | Sends a visit to the folder's address on to `nova-canvas.html` |
| `manifest.webmanifest`, `sw.js`, `icon*` | Let the hosted version install as an app and open offline |
