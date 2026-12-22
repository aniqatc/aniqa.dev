---
title: AI Assistant
type: Web app
stack: JS / Tailwind / Webpack
released: 2023-12
live: code.aniqa.dev
repo: ai-assistant
updated: 2026-10-19
summary: A coding chat that explains, refactors, debugs or converts a snippet in one click, with highlighted answers you can copy, save or download.
screenshotAlt: 'The AI coding assistant: a “Your personal AI coding assistant” heading, four modes to pick from (Explain, Refactor, Debug and Convert), and an empty workspace for pasting code.'
---

## Notes

This started as a SheCodes course project where we were only given the API. The modes, chat commands, toolbars and history are all my own additions.

Each mode sends its own context along with your snippet, so you can paste code without explaining what you want. The model replies in a fixed JSON shape, so the code renders with Prism syntax highlighting instead of me parsing free text.

You can run the whole site from the keyboard with chat commands, or type help and tap one from the list.
