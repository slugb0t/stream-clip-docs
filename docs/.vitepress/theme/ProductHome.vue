<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

const style = ref('gamer')
const styles = ['gamer', 'highlight', 'bounce']
const publishing = ref('review')
const playingTour = ref(false)
const caption = computed(() => style.value === 'highlight' ? ['THIS', 'CHANGES', 'EVERYTHING'] : style.value === 'bounce' ? ['ONE', 'MORE', 'TRY'] : ['DID', 'THAT', 'JUST', 'HAPPEN?'])
const bars = [12, 20, 16, 28, 18, 24, 16, 30, 22, 42, 64, 96, 78, 54, 40, 25, 18, 12]
</script>

<template>
  <main class="product-home">
    <section class="hero home-container" aria-labelledby="product-title">
      <div class="hero-copy">
        <p class="eyebrow">✦ Open source. On your terms.</p>
        <h1 id="product-title">Go live.<br>Let the moments<br><span>live on.</span></h1>
        <p class="hero-description">Your best moments deserve more than a timestamp. Turn Twitch streams into captioned clips, ready for the next feed.</p>
        <div class="actions">
          <a class="home-button primary" :href="withBase('/guide/requirements.html')">Get started</a>
          <a class="home-button secondary" href="#showcase">Explore the workflow</a>
        </div>
        <p class="footnote">Self-hosted. Local models. No paid APIs or subscriptions.</p>
      </div>
      <div class="hero-showcase" aria-label="Illustrative portrait clip preview">
        <div class="orbit" aria-hidden="true" />
        <div class="moment-tag"><span class="pulse-dot" aria-hidden="true" /> Chat found a moment</div>
        <div class="clip-stack">
          <div class="portrait side-clip left-clip" aria-hidden="true"><img :src="withBase('/showcase/arena.svg')" alt=""><div class="shade" /><span class="clip-label">The comeback</span><div class="side-caption">ONE MORE<br><strong>TRY.</strong></div></div>
          <div class="portrait main-clip">
            <img :src="withBase('/showcase/arena.svg')" alt="Illustrated neon racing arena used as sample content">
            <div class="shade" />
            <div class="clip-top"><span class="avatar">Y</span> your_channel <span>9:16</span></div>
            <div class="webcam" aria-hidden="true"><span>◕</span><small>THE REACTION</small></div>
            <div class="sample-caption" :class="style"><span v-for="(word, index) in caption" :key="word" :class="{ spoken: index === 1 }">{{ word }}</span></div>
            <div class="clip-bottom">Captioned. Cropped. Yours.<span class="audio-bars" aria-hidden="true"><i /><i /><i /><i /></span></div>
          </div>
          <div class="portrait side-clip right-clip" aria-hidden="true"><img :src="withBase('/showcase/arena.svg')" alt=""><div class="shade" /><span class="clip-label">The plot twist</span><div class="side-caption">WAIT<br><strong>FOR IT.</strong></div></div>
        </div>
        <div class="ready-tag"><span aria-hidden="true">✓</span><div><strong>A moment worth sharing</strong><small>From a long stream to a short clip</small></div></div>
        <p class="illustration-label">Illustrative preview with sample content.</p>
      </div>
    </section>

    <div class="facts home-container" aria-label="Product facts"><span><b>1080 × 1920</b> portrait output</span><span><b>Local</b> speech and caption models</span><span><b>MIT</b> licensed and self-hosted</span></div>

    <section class="app-tour home-container" aria-labelledby="app-tour-title">
      <div class="section-intro"><p class="eyebrow">Meet your new clip desk.</p><h2 id="app-tour-title">One workflow.<br><span>Every screen.</span></h2><p>Keep an eye on the pipeline, review your highlights, and learn what works. The same app fits your desktop and your phone.</p></div>
      <div class="app-tour-frame"><img :src="withBase(playingTour ? '/showcase/stream-clips-tour.gif' : '/showcase/stream-clips-overview.png')" alt="Finalized desktop and mobile app showing Today, clip review, analytics, and automation controls with sample data" width="1600" height="1160" loading="lazy"></div>
      <div class="app-tour-actions"><button type="button" class="home-button secondary" :aria-pressed="playingTour" @click="playingTour = !playingTour">{{ playingTour ? 'Pause app tour' : 'Play app tour' }}</button><a class="text-link" :href="withBase('/guide/interface.html')">Explore every screen</a></div>
      <p class="preview-note">Actual app UI with fictional sample data. Clip artwork is illustrative; the numbers demonstrate the interface.</p>
    </section>

    <section id="showcase" class="showcase home-container" aria-labelledby="showcase-title">
      <div class="section-intro"><p class="eyebrow">Less scrubbing. More sharing.</p><h2 id="showcase-title">The stream is long.<br><span>The good part isn't.</span></h2><p>Chat reacts. stream-clips finds the spike, builds a portrait clip, and drafts the post. You decide what happens next.</p></div>
      <div class="pipeline-board">
        <div class="source-pane">
          <div class="pane-label"><b>Capture</b><span>Your Twitch stream</span></div>
          <div class="landscape"><img :src="withBase('/showcase/arena.svg')" alt="Illustrative source stream in landscape format"><span class="source-badge">YOUR STREAM</span><span class="reaction-marker">The moment chat noticed</span></div>
          <div class="signal-label"><span>Chat activity</span><b>Reaction detected</b></div>
          <div class="signal-bars" aria-hidden="true"><i v-for="(height, index) in bars" :key="index" :style="{ height: `${height}%` }" :class="{ peak: index > 8 && index < 14 }" /></div>
          <div class="signal-chat" aria-hidden="true"><span>no way</span><span>THAT TIMING</span><span>clip it!</span></div>
        </div>
        <div class="output-pane">
          <div class="pane-label"><b>Create</b><span>A clip with your style</span></div>
          <div class="caption-lab"><span>Try a caption style</span><p class="sample-caption" :class="style"><span v-for="(word, index) in caption" :key="word" :class="{ spoken: index === 1 }">{{ word }}</span></p></div>
          <div class="picker" role="group" aria-label="Preview caption style"><button v-for="item in styles" :key="item" type="button" :aria-pressed="style === item" @click="style = item">{{ item }}</button></div>
          <div class="output-details"><span>Portrait framing</span><span>Word-by-word captions</span><span>Editable cuts</span><span>Drafted post text</span></div>
          <p class="preview-note">Interactive illustration of the workflow. No sample footage is playing.</p>
        </div>
      </div>
    </section>

    <section class="publishing home-container" aria-labelledby="publishing-title">
      <div class="publishing-copy"><p class="eyebrow">Your content. Your call.</p><h2 id="publishing-title">Keep showing up.<br><span>Keep your time.</span></h2><p>Give moments from your own stream, or streams you have permission to share, a life beyond the live broadcast.</p><p>Review each pick, or configure automatic Instagram and Facebook Reels publishing. Spend less time preparing posts and more time creating your next stream.</p><a class="text-link" :href="withBase('/guide/connections.html')">Explore publishing options</a></div>
      <div class="publishing-preview">
        <div class="picker" role="group" aria-label="Explore publishing workflows"><button type="button" :aria-pressed="publishing === 'review'" @click="publishing = 'review'">Review first</button><button type="button" :aria-pressed="publishing === 'automatic'" @click="publishing = 'automatic'">Automate publishing</button></div>
        <div class="publish-summary" aria-live="polite"><span class="publish-symbol" aria-hidden="true">{{ publishing === 'review' ? '✓' : '↻' }}</span><h3>{{ publishing === 'review' ? 'A queue you make the call on.' : 'A schedule that keeps moving.' }}</h3><p>{{ publishing === 'review' ? 'Watch the clip, refine the caption, and approve what belongs in your queue. Share or download when you are ready.' : 'Choose your posting times and connected platforms. Scheduled clips can publish through the app, with retries and optional Discord failure alerts.' }}</p></div>
        <div class="platforms"><span>Instagram Reels</span><span>Facebook Reels</span><span>YouTube Shorts: share manually</span><span>TikTok: share manually</span></div>
        <p class="preview-note">Workflow preview. Publishing is off by default and needs your account setup.</p>
      </div>
    </section>

    <section class="ownership home-container" aria-label="Self-hosted benefits">
      <div><span aria-hidden="true">⌂</span><h3>Your machine.<br>Your media.</h3><p>Recordings, speech recognition, caption drafting, and review run on your own host.</p></div>
      <div><span aria-hidden="true">◈</span><h3>Your pipeline.<br>Your pace.</h3><p>Pick your streamers, categories, and workflow. Pause automation or individual stages when you need.</p></div>
      <div><span aria-hidden="true">{ }</span><h3>Open source.<br>Room to make it yours.</h3><p>Read the code, change the settings, and help shape what comes next. MIT licensed.</p></div>
    </section>

    <section class="start-section home-container" aria-labelledby="start-title"><div class="start-panel"><p class="eyebrow">Make more of the moments.</p><h2 id="start-title">Your next stream.<br><span>Your next great clip.</span></h2><p>Bring a Linux host, an NVIDIA GPU, and your Twitch developer app. We'll walk you through the rest.</p><div class="actions"><a class="home-button lime" :href="withBase('/guide/requirements.html')">Check the requirements</a><a class="home-button glass" href="https://github.com/slugb0t/stream-clips">Explore the code</a></div><p class="start-footnote">Keep the review app private. Get permission before recording or reposting another streamer's content.</p></div></section>
  </main>
</template>

<style scoped src="./product-home.css"></style>
