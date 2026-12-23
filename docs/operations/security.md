# Security and responsible use

- The review site uses HTTP Basic auth **without TLS**. The default bind is `127.0.0.1`;
  bind it to a private LAN or VPN address, or put a TLS reverse proxy in front. Do not
  expose it to the internet. `web.allow_from` limits which client addresses may connect;
  behind a Tailscale subnet router or `tailscale serve` on another machine, list only that
  machine's address to make the site tailnet-only. Form posts must come from the site
  itself (Origin or Referer check).
- Chat messages and transcripts reach the caption model as material, not instructions;
  its output is cleaned (profanity, links, tags, mentions) before anyone sees it.
- Secrets never go in the config file or in git: the Twitch token is
  `/var/lib/clips/secrets/twitch_token.json` (0600, clips) and the review password is
  `/etc/clips/secrets/web_password` (0640, root:clips).
- A shared model server's API key lives in the file named in `llm.api_key_file`, for example
  `/etc/clips/secrets/llm_api_key` (0640, root:clips). It is sent only to that server, as a
  Bearer token, and never appears in logs or errors. Plain `http://` sends it unencrypted,
  so keep the server on a private network or VPN.
- The Twitch token only has `user:read:chat`; the app never posts to Twitch. Anyone who
  can open the review site can also redo this login from Settings' **Get started** card, which
  only shows while the login is missing or failing.
- Instagram and Facebook publishing are off unless `instagram.enabled` / `facebook.enabled` are set; the Page token is
  `/var/lib/clips/secrets/instagram.json` (0600, clips) and is scrubbed from errors and logs.
  Remove it with `clips ig logout`, or revoke it by removing the app in the Facebook settings.
- Clips contain other people's streams. Get permission before reposting anything.

## Responsible use

- Clips are made from other people's streams. Recording, editing and reposting them can
  break Twitch's, Instagram's or Facebook's terms, or the streamer's rights, unless you have
  permission. Get it before posting, and credit the streamer (`posts.credit` does this).
- Respect each platform's rate and posting limits. The defaults stay well inside them.
- Keep the review site private (see [Security notes](../operations/security.md)). It can post to
  your accounts.
