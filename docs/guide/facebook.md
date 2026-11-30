# Facebook

Publish Reels to the linked Facebook Page and sync results.

**In this app:** Reels publishing and automatic post metrics after service-host setup.

## What you need

- A Facebook Page where you can create content, rather than a personal profile.
- For this app, the Page must be linked to an Instagram professional account so the shared login can discover it.

## Connect and verify

1. **Use the shared Meta connection.** Follow the Instagram setup for the Page and linked professional account. clips ig login saves the shared Page credential for both platforms.
2. **Check the Facebook Page.** Run clips fb status and verify that it identifies the intended Page. The token must include Page publishing permissions.
3. **Enable Facebook separately.** Set Facebook publishing on in the host configuration. Keep automatic publishing off until one manual publish succeeds.
4. **Choose your schedule.** Facebook has its own automatic publishing mode and spacing. Use the master and Publishing switches to pause new uploads.

### Run on the service host

```sh
clips ig login
clips fb status
```

The login prompts hide the app secret and user token. Do not paste credentials into screenshots, issues, or the web app. One Meta login serves both platforms. Detailed permission setup is in the [publishing reference](../reference/publishing.md#connect).

### Enable this platform separately

In the host's `clips.toml`:

```toml
[facebook]
enabled = true
auto_publish = "off"
```

These host-only publishing flags are separate from the Advanced editor. Let active drafts/uploads finish, then restart `clips-posts` and `clips-web`. Check status again and try one manual publish. For automatic publishing, choose `approved` or `all` (also auto-picked clips), or configure **Posting while away**. The master and Publishing switches must allow uploads. Connecting an account alone does not enable publishing.

## Limitations

- The Reels API publishes to Pages, not personal profiles.
- Meta currently limits this endpoint to 30 API-published Reels per Page in a rolling 24 hours.
- The linked Instagram requirement comes from this app's shared login. It is not a requirement for every Facebook API integration.

## Available workaround

Without the shared connection, share or download the video from Queue and upload it using Facebook's own controls for your chosen Page or profile.

## Results and cleanup

Connected Facebook post metrics sync automatically. Manually entered results are also supported.

Finish sharing or download a copy for all intended platforms before marking the clip **Done**. Done can delete video files. [Results and feedback](./results.md) explains how numbers are used.

## Official sources

- [Facebook Reels publishing](https://developers.facebook.com/documentation/video-api/guides/reels-publishing/)
- [Meta account and access requirements](https://developers.facebook.com/documentation/instagram-platform/overview/)

Requirements checked 2026-11-30. Platform rules can change. [All connection options](./connections.md).
