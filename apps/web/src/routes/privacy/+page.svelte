<script lang="ts">
  /**
   * The privacy policy (SPEC §16.5). Public: it opens without signing in (+layout.svelte's publicRoute),
   * since Google's sign-in screen and the login page link to it. Keep it in step with what the app
   * stores and sends (SPEC §10, §12.2, §14, §17.3); change UPDATED with every edit.
   */
  const UPDATED = "2 January 2027";
  const CONTACT = "privacy@intellectify.net";
</script>

<svelte:head><title>Privacy Policy · Intellectify</title></svelte:head>

<article class="wrap narrow policy">
  <h1>Privacy Policy</h1>
  <p class="muted updated">Updated {UPDATED}</p>

  <p>
    Intellectify is a free practice site for secondary school students. This page explains what we collect, why, who else
    handles it, and how to see or delete it. Questions: <a href="mailto:{CONTACT}">{CONTACT}</a>.
  </p>
  <p class="short">No ads. No tracking or analytics. We never sell your data.</p>

  <h2>What we collect</h2>
  <dl>
    <dt>Account</dt>
    <dd>
      Your email address, display name, and how you sign in (Google, email and password, or anonymously). Passwords are handled by
      Firebase Authentication; we never see them. With Google sign-in, Google also shares your profile picture with Firebase; we don't
      use it.
    </dd>
    <dt>Profile picture</dt>
    <dd>If you upload one: a small copy of it, without the location and camera details in your file. Removing it deletes the copy.</dd>
    <dt>Placement</dt>
    <dd>Your most recent maths mark and which year and course it's from, to choose your starting questions.</dd>
    <dt>Courses</dt>
    <dd>The courses you've signed up to and which one opens when you sign in.</dd>
    <dt>Progress</dt>
    <dd>
      Which questions you've answered and how you did, your skill ratings and ranks, XP, achievements, daily streak, Lemmas and rewards,
      and your settings.
    </dd>
    <dt>Written answers</dt>
    <dd>
      The text of each written answer (including text read from your photos or handwriting), its mark and feedback, and any appeal. With
      each answer we also keep a few signals: pastes that were blocked, large chunks of text that appeared at once, and how long you took.
    </dd>
    <dt>Posts and reports</dt>
    <dd>Discussion posts and comments, and error reports you send, with your display name.</dd>
    <dt>Bans</dt>
    <dd>If you're banned from monthly problems and leaderboards for breaking the rules: when it was set and when it ends.</dd>
    <dt>Activity</dt>
    <dd>When you last visited.</dd>
  </dl>
  <p>We don't store photos of your work or your handwriting pad drawings. They're read once and thrown away.</p>

  <h2>Kept only in your browser</h2>
  <p>
    Your answer history, unfinished answers, your own AI key if you add one, and display preferences stay on your device and never
    reach us. Clearing this site's data in your browser removes them.
  </p>

  <h2>How we use it</h2>
  <p>
    Only to run Intellectify: saving your progress, choosing your questions, marking written answers, showing leaderboards and profiles,
    and fixing reported mistakes.
  </p>

  <h2>Who can see it</h2>
  <dl>
    <dt>Other signed-in students</dt>
    <dd>
      Your display name, profile picture, level and XP, course and skill ranks, achievements, daily streak, problems done, leaderboard positions,
      discussion posts, and whether you're banned from monthly problems and leaderboards. Never your email, maths mark, or answers. Anonymous accounts don't appear on leaderboards.
    </dd>
    <dt>Intellectify</dt>
    <dd>We can see stored data, and use it only to run the site, fix problems, and handle reports.</dd>
  </dl>

  <h2>Services that handle your data</h2>
  <p>These companies process data for us. Your name and email are never sent with your answers.</p>
  <div class="table">
    <table>
      <thead><tr><th>Service</th><th>Receives</th><th>For</th></tr></thead>
      <tbody>
        <tr><td>Google Firebase</td><td>Your account and everything saved to it</td><td>Sign-in and storage</td></tr>
        <tr><td>Cloudflare</td><td>Each request to the site, including your IP address</td><td>Hosting, and storing profile pictures</td></tr>
        <tr><td>Sightengine</td><td>A profile picture you upload, without your name or email</td><td>Checking that it's suitable</td></tr>
        <tr><td>Groq</td><td>Written answers, with the question and marking guide</td><td>AI marking</td></tr>
        <tr><td>Google Gemini</td><td>Photos of written work, and pictures of handwriting when MyScript is unavailable</td><td>Reading handwriting</td></tr>
        <tr><td>MyScript</td><td>Pen strokes from the handwriting pad</td><td>Reading handwriting</td></tr>
      </tbody>
    </table>
  </div>
  <p>
    We use Gemini's free service, so Google may use those photos to improve its products, and people at Google may review them. Don't
    write your name or other personal details on work you photograph.
  </p>
  <p>
    If you add your own AI key, your answers go straight from your browser to that provider (Anthropic, OpenAI, or Google) under your
    own account with them.
  </p>
  <p>These services may store data outside Australia, mainly in the United States and Europe.</p>

  <h2>Cookies and browser storage</h2>
  <p>No advertising or tracking cookies. Firebase uses your browser's storage to keep you signed in, and the site stores the items listed above.</p>

  <h2>How long we keep it</h2>
  <p>
    As long as your account exists. You can delete your own discussion posts at any time. Email us to delete your account and everything
    saved to it; we'll do it within 30 days. If you tried the site anonymously and then signed in to an existing account, the anonymous
    trial's data stays behind unused; we delete it on request too.
  </p>

  <h2>Your rights</h2>
  <p>
    You can ask to see, correct, or delete your data. Change your display name on your profile page; for anything else, email
    <a href="mailto:{CONTACT}">{CONTACT}</a>. If you're unhappy with our answer, you can complain to the
    <a href="https://www.oaic.gov.au/privacy/privacy-complaints" rel="noopener">Office of the Australian Information Commissioner</a>.
  </p>

  <h2>Students under 18</h2>
  <p>
    Intellectify is made for secondary students, so many users are under 18. We collect only what the site needs. If you're under 15,
    ask a parent or guardian to read this page before you sign up. Parents and guardians can email us to see or delete their child's data.
  </p>

  <h2>Security</h2>
  <p>
    Everything travels over encrypted connections, and access rules let only you read your private data. No system is perfectly secure.
    If we learn of a breach likely to cause serious harm, we'll tell the people affected.
  </p>

  <h2>Changes</h2>
  <p>When this policy changes, we update the date at the top. Big changes are announced on the site.</p>
</article>

<style>
  .policy { line-height: 1.6; }
  h1 { margin: 0; font-size: 28px; }
  .updated { margin: 4px 0 20px; font-size: 13px; }
  h2 { margin: 28px 0 8px; font-family: var(--font-body); font-size: 17px; font-weight: 600; }
  p { margin: 0 0 10px; }
  .short { font-weight: 500; }
  dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 8px 18px; margin: 0 0 10px; }
  dt { color: var(--muted); font-size: 14px; padding-top: 1px; }
  dd { margin: 0; }
  .table { overflow-x: auto; margin: 0 0 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); }
  table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.45; }
  th, td { text-align: left; vertical-align: top; padding: 8px 12px; }
  th { font-weight: 500; color: var(--muted); font-size: 12px; border-bottom: 1px solid var(--line); }
  tr + tr td { border-top: 1px solid var(--line); }
  td:first-child { white-space: nowrap; font-weight: 500; }
  @media (max-width: 560px) {
    dl { grid-template-columns: minmax(0, 1fr); gap: 2px; }
    dd { margin-bottom: 8px; }
    td:first-child { white-space: normal; }
  }
</style>
