# imgr-rdr
This is a snippet script that redirects to imgur using Cloudflare Workers. It is intended to circumvent restrictions on BBS and other sites that block content containing the string “imgur.”

---

## Deploy to Cloudflare Workers (minimal steps)

**Prereqs**

* Node.js 18+ and `npm`
* A Cloudflare account (free is fine)
* This repo cloned locally

**Files in this repo**

* `wrangler.toml` — defines the Worker name (`i`) and entry file.&#x20;
* `src/index.js` — tiny handler that 302-redirects any path to the same path on `i.imgur.com`.&#x20;

### 1) Log in to Cloudflare

```bash
npx wrangler login
```

### 2) (Optional) Change the Worker name

If you want a different Worker name, edit `wrangler.toml` → `name = "i"`.

### 3) Deploy

```bash
npx wrangler deploy
```

> 💡 **First time only:**
> The CLI will ask to register your **workers.dev subdomain**:
>
> ```
> ? Would you like to register a workers.dev subdomain now? (Y/n)  Y
> ? What would you like your workers.dev subdomain to be?  <pick-a-name>
> ```
>
> After this, deployment continues automatically. DNS / TLS may take a few minutes to propagate.

### 4) Test

Open:

```
https://<worker-name>.<your-subdomain>.workers.dev/<ImgurID>.jpg
```

With this repo’s defaults, that’s:

```
https://i.<your-subdomain>.workers.dev/M9nXFU2.jpeg
```

You should see an HTTP **302** to:

```
https://i.imgur.com/M9nXFU2.jpeg
```

---

### Notes & tips

* If a forum blocks the literal word **“imgur”**, avoid it in both your **Worker name** and **subdomain**.
* Want a permanent redirect? Change `302` to `301` in `src/index.js`.&#x20;
* Later, you can add a custom domain Route in **Workers & Pages → (your Worker) → Triggers → Add route** (e.g., `img.example.com/*`)—not required for basic use.

That’s it—two files, two commands, live in minutes.
