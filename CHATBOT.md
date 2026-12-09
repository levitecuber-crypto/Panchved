# Panchved AI assistant

The assistant is available from every page. It sends messages through `/api/chat`
to Ollama; the browser never receives the API credential. It is for clinic
information and general Ayurveda education, not diagnosis, prescribing, emergencies or confirmed bookings.
It explains Panchamahabhutic Chikitsa, doshas and other introductory concepts,
distinguishing traditional frameworks from biomedical evidence. Reference notes
in the server prompt cite AYUSH and NCCIH; it does not perform live research.
It recognizes Marathi questions (including Roman Marathi) independently of the
site language, and follows explicit language requests. Have Dr. Rucha review
the educational answers before public launch; model responses are not guaranteed.

## Configuration

Local development reads `.env.local` (git-ignored). Do not upload it or paste its
contents into chat, screenshots, tickets or source control. Rotate any key that
has been shared. `.env.example` contains names only, not a usable credential.

For Netlify, add these environment variables in project configuration with
Functions/runtime access, then redeploy:

- `OLLAMA_BASE_URL`: `https://ollama.com`
- `OLLAMA_MODEL`: `gpt-oss:120b`
- `OLLAMA_API_KEY`: a valid private Ollama credential

The configuration follows https://docs.ollama.com/cloud and
https://docs.ollama.com/api/authentication . API availability and quotas depend on
the account and selected model. A local Ollama server may instead use
`http://127.0.0.1:11434` and an installed model; Netlify cannot reach a server on
your personal computer through localhost.

## Before public launch

- Set account usage limits and add a durable edge/gateway rate limit or bot
  protection. The built-in 8 requests/minute per connection and 30/minute total
  are per running server instance, not a distributed billing safeguard.
- Review the clinic facts in `app/api/chat/route.ts` with Dr. Rucha.
- Review provider data handling and the site's privacy policy with the clinic.
  The chat has no consent checkbox or inline privacy notice. The app does not persist or log conversations;
  Ollama receives message text and recent context and has its own data policies.
- Do not use patient records to test it. Test English and Marathi, medical advice
  refusals, unknown prices, directions, opening hours and booking handoff.
- Treat prompt instructions as risk reduction, not a guarantee. AI output needs
  ongoing review. The assistant has no booking, payment, database or browsing tools.
- Keep the static WhatsApp link usable if Ollama is unavailable.

## Checks

`node scripts/check-chat.cjs` exercises validation and provider error handling with
a mock (no API calls). `node scripts/check-experience.cjs` checks page rendering.
Build with `npm run build:netlify` and run with `npm run start:netlify`.
