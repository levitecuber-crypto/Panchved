# Panchved: owner review and launch checklist

Prepared 31 August 2026. These are pending owner actions, not completed verifications.

## Local verification completed

- Production build and English/Marathi rendering checks passed for all five pages.
- Forty browser text-fit checks covered both languages at 320, 390, 768 and 1280-pixel viewport widths. No text overflow remained in the checked content. These were desktop-browser viewport simulations, not real-phone or Safari tests.
- Menu opened/closed on every page; all five page links and the consultation link were present and fit the phone-width menu.
- Tested muted autoplay, manual play/pause and sound controls. Checked the assistant dialog opening, fit and closing without sending a message to its provider.
- Verified canonical/social URLs, clinic JSON-LD, sitemap, robots.txt, the old reviews-page redirect, video byte-range responses and cache headers locally.
- Chatbot backend and conversation logic were preserved. Only its booking-link label/destination changed to the consultation-request instructions.

## Dr. Rucha's approval

- Review the English and Marathi text on Home, Our Approach, How We Can Help and Dr. Rucha.
- Confirm that the services described are actually offered and appropriately qualified. Traditional Ayurvedic concepts must not be presented as proven diagnoses or guaranteed outcomes.
- Confirm the qualification photograph belongs to Dr. Rucha and the descriptions match the original documents. No new degrees, registration numbers or endorsements have been invented.
- Check each existing review name and excerpt against the correct Google Business Profile. Existing review text was retained, not independently reverified in this update. Remove quotation marks from any paraphrase or replace it with a faithful excerpt; do not change a patient's meaning. Review the Marathi translations as well.
- The unsupported aggregate rating, per-review stars and unattributed doctor quote have been removed. Do not restore them without source evidence.
- Review the chatbot separately, including Marathi explanations of Panchamahabhutic Chikitsa, uncertainty, medicines, pregnancy, emergencies and when to seek medical care. Its backend and answers were not changed in this work.
- Record the approver and approval date only after an actual review. Do not publish a fictitious medical-review badge.
- Confirm address, phone (+91 87888 26292), listed hours and holiday availability.

## Google Search Console

1. Sign in to the clinic owner's account at https://search.google.com/search-console .
2. Add a **URL-prefix** property: https://panchvedayur.netlify.app/ . The clinic does not own the netlify.app parent domain, so do not choose its DNS-domain property.
3. Choose the HTML-tag verification option. Copy only the tag's content value into the Netlify build environment variable GOOGLE_SITE_VERIFICATION. This is a public verification token, not an API key.
4. Deploy the updated project with its existing Netlify Next.js build. Confirm the verification meta tag appears in the live homepage source; then click Verify in Search Console.
5. Submit https://panchvedayur.netlify.app/sitemap.xml .
6. Inspect the homepage and four dedicated page URLs and request indexing where appropriate. Indexing and rankings are not guaranteed.

## Google Business Profile

1. Sign in with the account that manages the correct Panchved listing (Goodwill Square, Dhanori).
2. Open Edit profile → Contact → Website.
3. Set the website to https://panchvedayur.netlify.app/ and save. Confirm the phone, address and hours match the site.
4. After Google's review, check the public listing and website link. Do not edit a similarly named clinic.

Account verification and profile changes were not performed in this update.

## Deployment and video checks

- Local build updates do not automatically update Netlify. Publish the validated source using the existing Netlify project/workflow; retain the chatbot's existing server-only secrets. Never put API credentials into public files.
- The original MP4 is unchanged: 2,765,526 bytes. SHA-256: DC80DA2F07B7DE45979AFB53C343D1CBB936A4682001F20070C1089B473D3F9D.
- Its MP4 metadata already precedes the video data, allowing progressive playback. The poster has priority. The video source is present in the initial HTML with native metadata loading; playback is no longer gated by a poster-image load event. Native controls remain available before JavaScript loads, and an explicit play overlay handles blocked autoplay.
- Poster and video use one-day browser caching with background revalidation for up to seven days. Netlify configuration and Next response headers both specify this. After changing a same-named asset, allow cached copies to expire or change its asset URL.
- Confirm live video responses support byte ranges and return the intended Cache-Control header after deployment.
- Autoplay is muted and best-effort. Reduced-motion/data-saving preferences disable automatic playback; Play remains available. Browser or device restrictions can still block autoplay. Slow first visits still need download time.

## Physical-phone checks still required

Browser viewport testing is not physical-device testing. On a real iPhone/Safari and Android/Chrome:

- Visit all five pages in English and Marathi, in portrait and landscape.
- Increase system/browser text size. Check headings, treatment names, hours and menu.
- Use Menu to navigate from every page. Open and close the assistant, including with the on-screen keyboard.
- Check the fixed contact bar does not make the last content or controls unreachable.
- Reload with normal internet, slow mobile data, low-power/data-saving settings and reduced motion. The poster must remain visible until a frame is ready.
- Test Play, Pause, sound on and mute. Confirm rotation and returning from another app are sensible.
- Request a consultation: WhatsApp must open a draft for +91 87888 26292. Sending a message does not confirm an appointment; Dr. Rucha/the clinic must reply with availability and confirmation.

## Reference guidance

- Google Search Console verification: https://support.google.com/webmasters/answer/9008080?hl=en
- Google Business Profile editing: https://support.google.com/business/answer/3039617?hl=en
- Google AI search guidance: https://developers.google.com/search/docs/appearance/ai-features
- Netlify caching: https://docs.netlify.com/build/caching/caching-overview/
- Evidence and safety context, not clinic credential verification: https://www.nccih.nih.gov/health/ayurvedic-medicine-in-depth
