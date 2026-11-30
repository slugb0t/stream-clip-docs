# Instagram

Publish Reels and sync their results after host setup.

**In this app:** Reels publishing and automatic post metrics after service-host setup.

## What you need

- Instagram Business or Creator account linked to a Facebook Page for this app's login flow.
- A Meta developer app using the existing Facebook Login route, plus access to the linked accounts.

## Connect and verify

1. **Prepare the accounts.** Link the professional Instagram account to your Facebook Page. In your Meta app, grant access to that Page and Instagram account.
2. **Authorize on the service host.** Generate a user token for your Meta app in Graph API Explorer, using the permissions below. Run clips ig login and enter the app ID, app secret, and user token in its hidden prompts.
3. **Check access and enable publishing.** Run clips ig status. Enable Instagram in the host configuration with automatic publishing off for an initial manual publish.
4. **Choose your schedule.** Once a manual publish works, choose approved-only or approved-plus-auto-picked publishing on the host, or use Posting while away. The master and Publishing switches must allow it.

### Run on the service host

```sh
clips ig login
clips ig status
```

The login prompts hide the app secret and user token. Do not paste credentials into screenshots, issues, or the web app. One Meta login serves both platforms. Detailed permission setup is in the [publishing reference](../reference/publishing.md#connect).

### Enable this platform separately

In the host's `clips.toml`:

```toml
[instagram]
enabled = true
auto_publish = "off"
```

These host-only publishing flags are separate from the Advanced editor. Let active drafts/uploads finish, then restart `clips-posts` and `clips-web`. Check status again and try one manual publish. For automatic publishing, choose `approved` or `all` (also auto-picked clips), or configure **Posting while away**. The master and Publishing switches must allow uploads. Connecting an account alone does not enable publishing.

## Limitations

- Personal Instagram accounts are not supported by this publishing API.
- This app uses Page-linked Facebook Login. Meta also offers other login flows, but they are not implemented here.
- An app for your own managed accounts may use Standard Access; serving other people outside your app roles requires the appropriate Advanced Access, review, and verification.
- Connection setup does not enable publishing. Rate limits and account authorization can still prevent a post.

## Available workaround

For a personal account or incomplete Meta setup, copy the post text and share or download the video from Queue, then upload it in Instagram.

## Results and cleanup

Connected Instagram post metrics sync automatically. Manually posted clips need a post link for matching, or numbers entered in Results.

Finish sharing or download a copy for all intended platforms before marking the clip **Done**. Done can delete video files. [Results and feedback](./results.md) explains how numbers are used.

## Official sources

- [Facebook Login route used by this app](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/)
- [Meta account and access requirements](https://developers.facebook.com/documentation/instagram-platform/overview/)
- [Instagram publishing requirements](https://developers.facebook.com/documentation/instagram-platform/content-publishing/)

Requirements checked 2026-11-30. Platform rules can change. [All connection options](./connections.md).
