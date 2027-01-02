# 2 Brothers Games website

The website of 2 Brothers Games LLC at https://2brothersgames.com/, for our five games: Brick Town Smash, Doodle Dashing and Bouncing Blast (children's games, App Store Kids category), and Protocol: Purge and Sinbreaker (for older players, not Kids category apps; Sinbreaker is not out yet).

Hosted on GitHub Pages from the `main` branch. Pushing to `main` publishes the site, usually within a minute or two. The custom domain is set by `CNAME`; do not delete or change it. Plain HTML and one stylesheet, with no build step.

## Pages

- `index.html`: Brick Town Smash (the home page)
- `doodle-dash.html`: Doodle Dashing
- `bouncing-blast.html`: Bouncing Blast
- `protocol-purge.html`: Protocol: Purge (for older players; written for players rather than parents, and its purchases have no parent lock)
- `sinbreaker.html`: Sinbreaker (for older players; coming soon)
- `about.html`: about us
- `support.html`: help for each game and how to contact us
- `privacy.html`: privacy policy for all five games (the three children's games follow COPPA and the Kids category rules; Protocol: Purge and Sinbreaker have their own sections)
- `terms.html`: terms of service for all five games
- `help/purge/`: how to win each Protocol: Purge mission; the game's HELP button opens `help/purge/<mission>.html`, for example `1-04.html`. These pages are generated, so don't edit them by hand: run `YouTube/make_site_pages.py` in the Protocol: Purge project. Once a mission has a video, its page goes straight on to YouTube.

Other files:

- `style.css`: the look of every page
- `img/`: screenshots, app icons and the 2 Brothers Games logo (`logo-stacked.svg`, `logo-horizontal.svg`)
- `video/`: a short clip of real play for each game page, with the still picture shown before it plays. The clips have no sound track. `sinbreaker-trailer.mp4` is the exception: it is the Sinbreaker trailer, with sound, also on our YouTube channel
- `clips.js`: plays a clip while it is on screen and pauses it when scrolled away. It does nothing else, and leaves the clip waiting for a tap when the device is set to reduce motion. It skips videos without the `muted` attribute, so the trailer only plays when tapped
- `apple-touch-icon.png`: the icon used when the site is saved to a home screen

## Rules for the site

- **Keep it true to the games.** When a game changes, check its page, `support.html`, `privacy.html` and `terms.html` still describe it correctly, including prices, settings and what it saves.
- **The privacy policy must match what the games do.** It lists every gameplay stat the games send, through the Cloudflare relay to Plausible, and everything they save on the device. If a game starts sending or saving something new, update the policy first.
- **Change the date when the policy or terms change.** Update the "Effective" date at the top of `privacy.html` or `terms.html`, because both pages promise to.
- **No cookies, analytics, ads, tracking or forms on this website.** The privacy policy says so. The only scripts are our own small ones (`clips.js`, and the Bouncing Blast help page), and they never collect, save or send anything.
- **The games link only to this website.** The children's games link to `privacy.html` and the site itself, behind a parent lock. Protocol: Purge also links to `support.html`, `terms.html` and `help/purge/`. Sinbreaker links to the site, `privacy.html#sinbreaker` and `support.html`. Keep those addresses working.
- **American spelling and dates**, for example "color", "license" and "December 16, 2026".
- **Name the company as 2 Brothers Games LLC.** Contact email: hello@2brothersgames.com.
- **Only the children's games say who they are for.** Don't describe Protocol: Purge or Sinbreaker as "for older players" or "scary" on their pages or `about.html`. The privacy policy and terms still explain it where the rules for children's games matter.
- **Write for parents.** Keep it warm and plain, and make sure each page reads well on a phone, an iPad and a computer.

## When the apps are live

Each game page has a "Coming soon on the App Store" button (look for the "App Store button" comment just above it). When a game is in the App Store, change its button to a link to the game's App Store page and remove the `soon` class. Do the same for the "Coming soon" text near the bottom of the page.
