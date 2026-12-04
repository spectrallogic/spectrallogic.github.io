# Alan Hourmand

Portfolio for [spectrallogic.github.io](https://spectrallogic.github.io/). One short home page, then four track pages he can send on their own:

- [AI & Software](https://spectrallogic.github.io/ai/)
- [Game Dev & XR](https://spectrallogic.github.io/games/)
- [3D & 2D Art](https://spectrallogic.github.io/art/)
- [Video & Motion](https://spectrallogic.github.io/video/)

Static HTML, CSS, and JS. No build step. Resumes in `resumes/` have the phone number removed. City and email stay.

## GitHub Pages

Pages is already on for this repo: **Deploy from a branch**, branch **main**, folder **/ (root)**. Merging to `main` publishes [https://spectrallogic.github.io/](https://spectrallogic.github.io/). A `.nojekyll` file stops Jekyll from rewriting the static files.

If the site does not update within a few minutes of the merge, open [Settings → Pages](https://github.com/spectrallogic/spectrallogic.github.io/settings/pages) and set it yourself:

1. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
2. Set **Branch** to **main** and the folder to **/ (root)**.
3. Click **Save**.

If that settings page returns **403**, or the Source menu is missing, you need admin on `spectrallogic/spectrallogic.github.io`, and the repo has to stay public. There is no Actions workflow on purpose: the current Pages source is the branch, and an Actions deploy would fail against it.

## Add art

The public art page does not show empty slots. Add a piece only when the file is a finished still.

1. Export a JPG or PNG.
2. Save it under `media/art/`, for example `media/art/01.jpg`.
3. In `art/index.html`, add it inside a gallery list:

```html
<li>
  <img src="/media/art/01.jpg" width="1200" height="800" alt="What the image actually shows">
  <p><strong>Title of the piece.</strong> Tool, year, one sentence.</p>
</li>
```

4. Commit and push to `main`.

Use a real description in `alt`.

## Add video

The public video page does not show empty reel slots. Add a clip only when the file is a finished piece.

1. Export an mp4 (H.264) or webm. Keep it short. GitHub will warn on files over 50 MB, and a phone should be able to start playback quickly.
2. Save it under `media/video/`, for example `media/video/01.mp4`.
3. In `video/index.html`, add it:

```html
<li>
  <video controls preload="metadata" playsinline width="1280" height="720">
    <source src="/media/video/01.mp4" type="video/mp4">
  </video>
  <p><strong>Title.</strong> What it is, and what you did.</p>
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
