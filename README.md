# The Errors Tour

The website for Lygia Way's show, The Errors Tour. It is a plain website with no build step.

- `public/` is the whole website. Change the words in `public/index.html`. Photos are in `public/assets/img`, videos in `public/assets/video`, colors and layout in `public/assets/style.css`.
- Version 2, a rework for cruise ship agents, is saved on the branch `version-2`.

## Put it on errorstour.com for free

1. Make a free GitHub account and fork this repo, so you have your own copy. Cloudflare can only connect to a repo in your own account.
2. Make a free account at https://dash.cloudflare.com.
3. Go to Workers & Pages, create an application, and continue to Cloudflare Pages. Import your copy of this repo.
4. Use these settings: production branch `main`, build command `exit 0`, build output directory `public`.
5. Check the site at the free `.pages.dev` address you get. You can do all of this before you own the domain.
6. Buy errorstour.com on Porkbun when it opens up.
7. Add errorstour.com to Cloudflare on the free plan. Make sure DNSSEC is off at Porkbun, then change the nameservers at Porkbun to the two that Cloudflare gives you.
8. When Cloudflare says the domain is active, open the Pages project, go to Custom domains, and add `errorstour.com` and `www.errorstour.com`.

After that, every change saved to your copy goes live on its own.

Cloudflare Pages allows business websites on its free plan. Vercel's free plan is for personal sites only.

## The photos

Lygia's photos are real. Please never let an AI tool redraw her. In the wide juggling picture, only the curtain on the sides was made with AI.

## The booking form

The form sends to LygiaWay@gmail.com through FormSubmit. The first time someone sends the form from a new web address, FormSubmit emails an "Activate Form" link. Click it once and the form works from then on.

To use another email address, change `LygiaWay@gmail.com` in `public/index.html` and `public/assets/site.js`.
