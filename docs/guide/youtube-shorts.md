# YouTube Shorts

Share or download from Queue, then upload in YouTube.

**In this app:** manual sharing/upload. There is no account login, automatic publisher, or analytics sync for this platform yet.

## What you need

- A YouTube channel you can upload to. No Google API credentials are needed for this app's manual workflow.

## Share a clip

1. **Export the clip.** Approve a clip, open Queue, and copy its post text. Share the video if YouTube appears as a share target, or download it.
2. **Upload in YouTube.** Use YouTube Studio on desktop or the YouTube app on mobile. Add the title, description, audience, and visibility, then publish or schedule there.
3. **Track the result.** On the clip's Posting section, record Posted on YouTube and its link. Add its performance numbers in Results.

## Limitations

- This app has no YouTube login, automatic upload, scheduling, or metrics connector yet.
- Square or vertical uploads up to three minutes can qualify as Shorts.
- Shorts over one minute with an active copyright claim are blocked globally.

## Available workaround

Use YouTube's own upload and scheduling controls after exporting. Google offers an upload API, but adding credentials here will not create a connector.

### If you are considering an API integration

YouTube provides an upload API with channel-owner OAuth authorization. This app does not implement it. A future connector would need a Google Cloud project with YouTube Data API enabled, an OAuth client and consent flow, upload permission, secure token storage, and retry/quota handling. See [Google's upload guide](https://developers.google.com/youtube/data/guides/uploading_a_video).

Google currently documents a default allocation of 100 video-upload calls per day and allows public/unlisted uploads from unverified API projects within that quota. An API compliance audit is needed for quota extensions. OAuth app verification is a separate requirement for applicable scopes and distribution, not the same as a quota audit. See [current quotas and audits](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits) and [OAuth production requirements](https://developers.google.com/identity/protocols/oauth2/production-readiness/policy-compliance).

## Results and cleanup

Enter YouTube numbers manually or use screenshot reading. This app does not sync YouTube analytics.

Finish sharing or download a copy for all intended platforms before marking the clip **Done**. Done can delete video files. [Results and feedback](./results.md) explains how numbers are used.

## Official sources

- [YouTube Shorts eligibility](https://support.google.com/youtube/answer/15424877?hl=en)
- [Upload in YouTube Studio](https://support.google.com/youtube/answer/57407?hl=en)
- [YouTube API quotas and audits](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits)

Requirements checked 2026-11-30. Platform rules can change. [All connection options](./connections.md).
