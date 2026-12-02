# Alan Hourmand

Portfolio for [spectrallogic.github.io](https://spectrallogic.github.io/). One short home page, then four track pages he can send on their own:

- [AI & Software](https://spectrallogic.github.io/ai/)
- [Game Dev & XR](https://spectrallogic.github.io/games/)
- [3D & 2D Art](https://spectrallogic.github.io/art/)
- [Video & Motion](https://spectrallogic.github.io/video/)

Static HTML, CSS, and JS. No build step. Resumes in `resumes/` have the phone number removed. City and email stay.

## Turn on GitHub Pages

The site is served from `main` by the workflow in `.github/workflows/pages.yml`.

1. Merge the portfolio into `main`.
2. Open [Settings → Pages](https://github.com/spectrallogic/spectrallogic.github.io/settings/pages) for this repo.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. If a banner asks you to enable Pages, confirm it.
5. Open the **Actions** tab. If **Deploy GitHub Pages** did not run, open it and choose **Run workflow** on `main`.
6. When the run is green, the site is [https://spectrallogic.github.io/](https://spectrallogic.github.io/).

If Settings → Pages returns **403**, or the Source menu is missing:

- You need admin on `spectrallogic/spectrallogic.github.io`.
- The repo has to be public.
- Under **Settings → Actions → General**, allow GitHub Actions, then come back to **Settings → Pages** and choose **GitHub Actions**.

If **GitHub Actions** is not an option, use the branch fallback:

1. **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
2. Branch **main**, folder **/ (root)**. Save.
3. Pages will publish the files at the repo root, including this README’s HTML siblings. The Actions workflow will fail while the source is a branch. Disable **Deploy GitHub Pages** from the Actions tab so the red X does not sit on the repo, or leave it and ignore it. The branch source still updates on every push to `main`.

A `.nojekyll` file is in the root so a branch deploy does not run Jekyll.

## Add art

Empty slots on the art page are labeled **Empty slot**. They are not sample work.

1. Export a JPG or PNG.
2. Save it as one of these paths:

   - `media/art/01.jpg` character or creature
   - `media/art/02.jpg` environment
   - `media/art/03.jpg` prop, material, or texture
   - `media/art/04.jpg` concept or 2D illustration
   - `media/art/05.jpg` rig or animation still
   - `media/art/06.jpg` one more still

3. In `art/index.html`, replace that `<li>` with:

```html
<li>
  <img src="/media/art/01.jpg" width="1200" height="800" alt="What the image actually shows">
  <p class="slot-help"><strong>Title of the piece.</strong> Tool, year, one sentence.</p>
</li>
```

4. Commit and push to `main`.

Use a real description in `alt`. Do not leave the words "Empty slot" on a filled image.

## Add video

1. Export an mp4 (H.264) or webm. Keep it short. GitHub will warn on files over 50 MB, and a phone should be able to start playback quickly.
2. Save it as:

   - `media/video/01.mp4` edited sequence
   - `media/video/02.mp4` GenAI animation
   - `media/video/03.mp4` compositing shot
   - `media/video/04.mp4` short reel

3. In `video/index.html`, replace that `<li>` with:

```html
<li>
  <video controls preload="metadata" playsinline width="1280" height="720">
    <source src="/media/video/01.mp4" type="video/mp4">
  </video>
  <p class="slot-help"><strong>Title.</strong> What it is, and what you did.</p>
</li>
```

For webm, set `type="video/webm"`. A poster image is optional: add `poster="/media/video/01.jpg"` on the `<video>` tag and commit that jpg next to the file.

4. Commit and push to `main`.

## Resumes

| Track | File |
| --- | --- |
| AI & Software | `resumes/Alan-Hourmand-AI-Software-Engineer.pdf` and `resumes/Alan-Hourmand-Senior-Software-Engineer.pdf` |
| Games & XR, and art | `resumes/Alan-Hourmand-Game-Developer.pdf` |
| Video | Both the AI resume and the game resume. There is no video-only resume. |

The phone number was removed from the contact line. Do not put a phone number or a street address back into the site or the PDFs.

## Fonts

DM Sans, Silkscreen, and Press Start 2P are under the SIL Open Font License. The license texts are in `fonts/`.
