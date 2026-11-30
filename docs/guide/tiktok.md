# TikTok

Finish publishing in TikTok after sharing or downloading.

**In this app:** manual sharing/upload. There is no account login, automatic publisher, or analytics sync for this platform yet.

## What you need

- A TikTok account and access to the TikTok app or website. This app does not ask for TikTok credentials.

## Share a clip

1. **Prepare the handoff.** Approve a clip, open Queue, and copy its post text. Use Share if TikTok is offered by your device; otherwise download the video.
2. **Finish in TikTok.** Upload the saved video, paste the caption, review sound, privacy, and disclosures, then publish in TikTok.
3. **Track the result.** Record Posted on TikTok and its link in the clip's Posting section. Add numbers or a screenshot in Results.

## Limitations

- No TikTok connector is implemented here. Unaudited Direct Post clients are restricted to private posts.
- An audited integration must meet TikTok's creator-control and intended-use rules; a private uploader utility or arbitrary cross-platform copying is not an approved use case.

## Available workaround

Use manual sharing or upload now. TikTok also offers an approved upload-to-inbox API where the creator finishes the post in TikTok, but that connector is not implemented here.

### Draft upload is a separate integration

TikTok's Upload API requires an approved app and the creator's `video.upload` authorization. It places content in the creator's inbox; the creator opens TikTok to review and publish. It is not unattended public posting and is not implemented in this app. See [TikTok's upload flow](https://developers.tiktok.com/docs/en/content-posting-api-get-started-upload-content).

A Direct Post integration needs approved `video.publish` access, creator authorization, and an audit for public visibility. It must preserve creator choice, preview, and consent. An open-source repository by itself does not meet those requirements. See [Direct Post setup](https://developers.tiktok.com/docs/en/content-posting-api-get-started) and [sharing guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines).

## Results and cleanup

Enter TikTok numbers manually or use screenshot reading. This app does not sync TikTok analytics.

Finish sharing or download a copy for all intended platforms before marking the clip **Done**. Done can delete video files. [Results and feedback](./results.md) explains how numbers are used.

## Official sources

- [TikTok Direct Post access](https://developers.tiktok.com/docs/en/content-posting-api-get-started)
- [TikTok sharing and app requirements](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
- [TikTok upload-to-inbox flow](https://developers.tiktok.com/docs/en/content-posting-api-get-started-upload-content)

Requirements checked 2026-11-30. Platform rules can change. [All connection options](./connections.md).
