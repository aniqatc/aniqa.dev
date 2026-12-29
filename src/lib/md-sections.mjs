// Sätteri hast plugin: Wraps each `## Heading` in a project file, plus everything up to the next one, in a `<section>` element with appropriate classes and data attributes.

/**
 * Slugifies a string for use in section data attributes.
 * @param s The string to slugify.
 * @returns The slugified string.
 */
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * Checks if a node is an external link.
 * @param node The node to check.
 * @returns True if the node is an external link, false otherwise.
 */
const isExternalLink = (node) =>
  node.tagName === 'a' &&
  /^https?:\/\//.test(String(node.properties.href ?? '')) &&
  !/^https?:\/\/(www\.)?aniqa\.dev(\/|$)/.test(String(node.properties.href));

// A picture note: an image whose title is "note" (or "note: its caption") opens the picture full size
// (ImageLightbox.astro) from the words right before it, instead of a framed picture under the point. Those words get
// a dotted accent underline (see wordsForNote below for which words). With no words before it (a line that starts
// with the picture, or code right before it) it's a small picture chip instead.
// The <img> stays inside, hidden, so Astro still finds and processes the file.
const PICTURE_NOTE_TITLE = /^note(?::\s*(.*))?$/s;

const PICTURE_ICON = {
  type: 'element',
  tagName: 'svg',
  properties: { viewBox: '0 0 16 16', ariaHidden: 'true' },
  children: [
    {
      type: 'element',
      tagName: 'rect',
      properties: { x: 1.5, y: 2.5, width: 13, height: 11, rx: 2.5 },
      children: [],
    },
    { type: 'element', tagName: 'circle', properties: { cx: 5.5, cy: 6.5, r: 1.3 }, children: [] },
    { type: 'element', tagName: 'path', properties: { d: 'M2.5 12l3.6-3.6 2.4 2.4 2-2 3 3' }, children: [] },
  ],
};

/**
 * Turns an image titled "note" into a picture note chip, or returns undefined for any other node.
 * @param node The node to check.
 * @returns The chip element, or undefined.
 */
const pictureNote = (node) => {
  if (node.tagName !== 'img') return undefined;
  const match = PICTURE_NOTE_TITLE.exec(String(node.properties.title ?? '').trim());
  if (!match) return undefined;
  const imageProperties = { ...node.properties };
  delete imageProperties.title;
  const caption = match[1]?.trim();
  return {
    type: 'element',
    tagName: 'span',
    properties: {
      className: ['picture-note'],
      role: 'button',
      tabIndex: 0,
      ariaLabel: `Open picture: ${imageProperties.alt ?? ''}`,
      ...(caption ? { dataCaption: caption } : {}),
    },
    children: [
      structuredClone(PICTURE_ICON),
      {
        type: 'element',
        tagName: 'span',
        properties: { ariaHidden: 'true' },
        children: [{ type: 'text', value: '↗' }],
      },
      { type: 'element', tagName: 'img', properties: { ...imageProperties, hidden: true }, children: [] },
    ],
  };
};

// A small picture: an image titled "small" keeps its own size in the middle of its frame in a review, for a capture too
// small to fill the width without going soft. The title goes, so it never shows as a tooltip.
const smallPicture = (node) => {
  if (node.tagName !== 'img' || String(node.properties.title ?? '').trim() !== 'small') return undefined;
  const { title: _title, ...imageProperties } = node.properties;
  return { ...node, properties: { ...imageProperties, className: ['picture-small'] } };
};

// A looping clip: an image whose title is "clip: /path/to/clip.mp4" (a file in public/) plays that clip in its place,
// muted and on a loop like a GIF, with the image as its poster. The <img> stays inside, so Astro still processes
// it; LoopingClips.astro adds the <video> in the browser, since only then is the poster's final address known.
const CLIP_TITLE = /^clip:\s*(\/\S+\.(?:mp4|webm))$/;

/**
 * Turns an image titled "clip: /…mp4" into a looping clip, or returns undefined for any other node.
 * @param node The node to check.
 * @returns The clip element, or undefined.
 */
const loopingClip = (node) => {
  if (node.tagName !== 'img') return undefined;
  const match = CLIP_TITLE.exec(String(node.properties.title ?? '').trim());
  if (!match) return undefined;
  const imageProperties = { ...node.properties };
  delete imageProperties.title;
  return {
    type: 'element',
    tagName: 'span',
    properties: { className: ['picture-clip'], dataClip: match[1] },
    children: [{ type: 'element', tagName: 'img', properties: imageProperties, children: [] }],
  };
};

// A step in a gallery: an image titled "step: what it shows" gets that caption under it. Several in one paragraph
// make a grid (styled in pictures.css), and ImageLightbox.astro flips through them. A caption that starts "Now:" gets
// "Now" as a small tag, for how it is today. "| clip: /….mp4" at the end plays a looping clip in its place (like an
// image titled "clip: …"); written "day:" or "night:" instead, the step only shows in that mood, so a pair of them
// follows the site's sun / moon button. A caption can hold links, written the usual way: "[Our Street](https://…)".
// Words in ** at its start are its name, on a line of their own: "**Plain shapes** Every building starts as…".
const STEP_TITLE = /^step:\s*(.+?)(?:\s*\|\s*(clip|day|night):\s*(\/\S+\.(?:mp4|webm)))?$/s;

/**
 * A caption's words, with **a name** at the start on its own line, and each [name](https://address) as a link.
 * @param words The caption.
 * @returns Text and link nodes, in order.
 */
const captionNodes = (words) =>
  words.split(/(^\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).flatMap((part) => {
    const name = /^\*\*(.+)\*\*$/.exec(part);
    if (name) return [element('b', 'step-name', [textNode(name[1])])];
    const link = /^\[([^\]]+)\]\((\S+)\)$/.exec(part);
    if (!link) return part ? [textNode(part)] : [];
    return [
      {
        type: 'element',
        tagName: 'a',
        properties: { href: link[2], target: '_blank', rel: ['noopener'] },
        children: [textNode(link[1])],
      },
    ];
  });

/**
 * Turns an image titled "step: …" into a captioned gallery picture, or returns undefined for any other node.
 * @param node The node to check.
 * @returns The step element, or undefined.
 */
const galleryStep = (node) => {
  if (node.tagName !== 'img') return undefined;
  const match = STEP_TITLE.exec(String(node.properties.title ?? '').trim());
  if (!match) return undefined;
  const [, words, mood, clip] = match;
  const imageProperties = { ...node.properties };
  delete imageProperties.title;
  const picture = { type: 'element', tagName: 'img', properties: imageProperties, children: [] };
  const now = /^Now:\s*(.+)$/s.exec(words);
  return element(
    'span',
    'step',
    [
      clip ? element('span', 'picture-clip', [picture], { dataClip: clip }) : picture,
      element(
        'span',
        'step-caption',
        now ? [element('b', 'step-now', [textNode('Now')]), ...captionNodes(now[1])] : captionNodes(words),
      ),
    ],
    { className: ['step', ...(now ? ['is-now'] : []), ...(mood && mood !== 'clip' ? [`step-${mood}`] : [])] },
  );
};

// A picture that paints itself: an image titled "paint: day: /lab/27-midnights/paint/day-%.webp | 963 2,218 … 159,423"
// gets a slider that goes through the pictures (% is 1, 2, 3…), with how many brushstrokes each one has. The image is
// the finished one, and shows on its own until PaintSlider.astro takes over. "day:" or "night:" is the mood it shows
// in, like a pair of steps above.
const PAINT_TITLE = /^paint:\s*(day|night):\s*(\/\S+%\S*\.webp)\s*\|\s*([\d,\s]+)$/;

/**
 * Turns an image titled "paint: …" into a picture with a slider under it, or returns undefined for any other node.
 * @param node The node to check.
 * @returns The step element, or undefined.
 */
const paintStep = (node) => {
  if (node.tagName !== 'img') return undefined;
  const match = PAINT_TITLE.exec(String(node.properties.title ?? '').trim());
  if (!match) return undefined;
  const [, mood, files, list] = match;
  const counts = list.trim().split(/\s+/);
  const imageProperties = { ...node.properties };
  delete imageProperties.title;
  const picture = { type: 'element', tagName: 'img', properties: imageProperties, children: [] };
  return element(
    'span',
    'step',
    [
      element('span', 'paint-picture', [picture]),
      element('span', 'paint-count', [
        element('b', 'paint-number', [textNode(counts.at(-1))]),
        element('span', 'label', [textNode('brushstrokes')]),
      ]),
      {
        type: 'element',
        tagName: 'input',
        properties: {
          type: 'range',
          min: 0,
          max: 1000,
          value: 1000,
          ariaLabel: 'Brushstrokes',
          hidden: true,
        },
        children: [],
      },
    ],
    {
      className: ['step', 'paint', `step-${mood}`],
      dataFiles: files,
      dataCounts: counts.map((count) => count.replaceAll(',', '')).join(' '),
    },
  );
};

// An update tag: inline code that reads "Shipped in 1.4" or "Fixed in 1.4" becomes a small tag with a tick
// (styled in reviews.css), for an idea the maker built or a gripe that's gone after a review's update.
const UPDATE_TAG = /^(Shipped|Fixed) in \S.*$/;

/**
 * Turns inline code reading "Shipped in …" or "Fixed in …" into an update tag, or returns undefined for any other node.
 * @param node The node to check.
 * @returns The tag element, or undefined.
 */
const updateTag = (node) => {
  if (node.tagName !== 'code' || node.children.length !== 1 || node.children[0].type !== 'text')
    return undefined;
  const text = node.children[0].value.trim();
  if (!UPDATE_TAG.test(text)) return undefined;
  // "Fixed in 1.3.7" → the word ("Fixed", in the accent) and the version, in a small outlined tag
  const [, word, version] = /^(\S+)\s+in\s+(.+)$/.exec(text) ?? [, text, ''];
  return {
    type: 'element',
    tagName: 'span',
    properties: { className: ['update-tag'], title: text },
    children: [
      { type: 'element', tagName: 'b', properties: {}, children: [{ type: 'text', value: word }] },
      { type: 'text', value: version },
    ],
  };
};

/**
 * Wraps text between ~~ and ~~ in <del>, for a line that's no longer true after an update. The struck part can
 * hold other inline bits (a link, a picture note). An opening ~~ with no closing one is left as written.
 * (If the Markdown processor already made <del> from ~~, there's no ~~ left and this changes nothing.)
 * @param children The converted children of one element.
 * @returns The children, with each struck part inside a <del>.
 */
const strikeThrough = (children) => {
  if (!children.some((n) => n.type === 'text' && n.value.includes('~~'))) return children;
  const out = [];
  let del = null; // the open <del>, between a ~~ and its closing ~~
  const add = (n) => (del ? del.children : out).push(n);
  for (const n of children) {
    if (n.type !== 'text') {
      add(n);
      continue;
    }
    n.value.split('~~').forEach((part, i) => {
      if (i > 0) {
        if (del) {
          out.push(del);
          del = null;
        } else {
          del = { type: 'element', tagName: 'del', properties: {}, children: [] };
        }
      }
      if (part) add({ type: 'text', value: part });
    });
  }
  // no closing ~~: put the text back the way it was written
  if (del) out.push({ type: 'text', value: '~~' }, ...del.children);
  return out;
};

const isNote = (n) => n.type === 'element' && n.properties.className?.includes('picture-note');

/**
 * Keeps each picture note on the same line as the word before it and the punctuation after it, so a line never
 * starts with a lone chip or a full stop. Splits those off the neighbouring text into a span that doesn't wrap.
 * @param children The converted children of one element.
 * @returns The children, with each chip wrapped together with its neighbours.
 */
const glueNotes = (children) => {
  const out = [];
  for (let i = 0; i < children.length; i++) {
    const n = children[i];
    if (!isNote(n)) {
      out.push(n);
      continue;
    }
    // ---------- the words before it open the picture ----------
    const words = wordsForNote(out);
    if (words.length) {
      out.push(asWordsNote(n, words));
      continue;
    }
    // ---------- no words: a chip, kept with the punctuation after it so a line never starts with a full stop ----------
    const glued = [n];
    const after = children[i + 1];
    if (after?.type === 'text') {
      const match = /^[.,:;!?)\]…’”]+/.exec(after.value);
      if (match) {
        glued.push({ type: 'text', value: match[0] });
        after.value = after.value.slice(match[0].length);
        if (!after.value) i++;
      }
    }
    out.push({
      type: 'element',
      tagName: 'span',
      properties: { className: ['picture-note-glue'] },
      children: glued,
    });
  }
  return out;
};

// the most words a note underlines when it takes them from plain text: enough for a phrase, not a sentence
const MAX_NOTE_WORDS = 6;
// a phrase starts after one of these, so "…overwhelm me, but each one is opt-in" underlines "each one is opt-in"
const PHRASE_BREAK = /[.,;:!?()—–]/;
const LEADING_JOINER = /^(and|but|so|or|then)\s+/i;

/**
 * Takes the words a picture note underlines off the end of what comes before it, and returns them.
 *   - an **bold** or _italic_ bit right before it, like "**Tools.**" or "_(I won't)_", or an update tag like
 *     `Fixed in 1.3.7`: that whole bit
 *   - otherwise the phrase at the end of the text before it: back to the last comma, full stop or bracket, without a
 *     leading "and" or "but", and at most MAX_NOTE_WORDS words
 * @param out The children so far; the words are removed from the end of it.
 * @returns The nodes to underline, or [] when there are none (a line that starts with the picture, or code before it).
 */
const wordsForNote = (out) => {
  const isFormatted = (node) =>
    node?.type === 'element' &&
    (['em', 'strong'].includes(node.tagName) || node.properties.className?.includes('update-tag'));
  const last = out.at(-1);
  if (isFormatted(last)) return [out.pop()];
  if (last?.type === 'text' && /^\s+$/.test(last.value) && isFormatted(out.at(-2))) {
    out.pop();
    return [out.pop()];
  }
  if (last?.type !== 'text') return [];
  const text = last.value.replace(/\s+$/, '');
  const breakAt = Math.max(
    ...[...text].map((character, index) => (PHRASE_BREAK.test(character) ? index : -1)),
  );
  let phrase = text
    .slice(breakAt + 1)
    .trimStart()
    .replace(LEADING_JOINER, '');
  const allWords = phrase.split(/\s+/).filter(Boolean);
  if (!allWords.length) return [];
  phrase = allWords.slice(-MAX_NOTE_WORDS).join(' ');
  const kept = text.slice(0, text.lastIndexOf(phrase));
  if (kept) last.value = kept;
  else out.pop();
  return [{ type: 'text', value: phrase }];
};

/**
 * Turns a picture note chip into underlined words: the words, then the hidden picture.
 * @param note The chip from pictureNote().
 * @param words The nodes from wordsForNote().
 * @returns The note, ready to go in the line.
 */
const asWordsNote = (note, words) => ({
  ...note,
  properties: {
    ...note.properties,
    // an update tag keeps its own box instead of the dotted line (pictures.css)
    className: [
      'picture-note',
      'picture-note-words',
      ...(words[0].properties?.className?.includes('update-tag') ? ['picture-note-tag'] : []),
    ],
  },
  children: [...words, note.children.find((child) => child.tagName === 'img')],
});

// Creates a plain copy of a node, with external links modified to open in a new tab.
const plain = (n) => {
  if (n.type === 'element') {
    const note = pictureNote(n);
    if (note) return note;
    const clip = loopingClip(n);
    if (clip) return clip;
    const small = smallPicture(n);
    if (small) return small;
    const step = galleryStep(n);
    if (step) return step;
    const painting = paintStep(n);
    if (painting) return painting;
    const tag = updateTag(n);
    if (tag) return tag;
    const properties = { ...n.properties };
    if (isExternalLink(n)) {
      properties.target = '_blank';
      properties.rel = ['noopener'];
    }

    // Return a plain copy of the node, with external links modified as needed.
    return {
      type: 'element',
      tagName: n.tagName,
      properties,
      children: glueNotes(strikeThrough(n.children.map(plain))),
    };
  }

  // Return a plain copy of a non-element node (e.g., text node).
  return { type: n.type, value: n.value };
};

/**
 * Checks if a node is a paragraph that's only one _italic_ bit: an Update section's first line, its date and
 * version, like "_Dec 12, 2026 · version 1.4_".
 * @param node The node to check.
 * @returns True if the paragraph is only an <em>, false otherwise.
 */
const isItalicLine = (node) => {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const parts = node.children.filter((n) => !(n.type === 'text' && /^\s*$/.test(n.value)));
  return parts.length === 1 && parts[0].type === 'element' && parts[0].tagName === 'em';
};

/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins'][number]} */
// This plugin processes the Markdown AST to wrap each `## Heading` and its following content in a `<section>` element.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { X_PEOPLE } from './x-people.mjs';

// ---------- A post from X: a quote whose last line is a link to x.com (or twitter.com) ----------
// > The post's words, pasted in.
// >
// > [@aniqatc · Dec 4, 2026](https://x.com/aniqatc/status/…)
// becomes a card like a post (styled in detail.css): a round avatar, the name and @handle, the date linking to the
// post on X in a new tab, then the words. The name and photo come from X_PEOPLE (x-people.mjs) by handle; a name
// written before the handle ("Sam @sam · …") or a picture before the link (![](./avatar.jpg)) wins over it, and
// anyone else gets the first letter in the avatar. No script from X, so nothing tracks readers.
const X_LINK = /^https?:\/\/(www\.)?(x|twitter)\.com\//i;
// "Aniqa @aniqatc · Dec 4, 2026" → name, handle, date (the name and date are optional)
const X_BYLINE = /^\s*(.*?)\s*(@\w+)\s*(?:·\s*(.+?))?\s*$/;

/** A text node. */
const textNode = (value) => ({ type: 'text', value });
/** An element with a class and children. */
const element = (tagName, className, children, properties = {}) => ({
  type: 'element',
  tagName,
  properties: { className: [className], ...properties },
  children,
});

/**
 * Turns a quote into a post from X when its last paragraph holds a link to x.com: the byline becomes the card's top
 * row (avatar, name and handle, date link) and the rest of the quote is the post's words.
 * @param quote A blockquote element.
 * @returns The card, or the quote unchanged.
 */
const asPostFromX = (quote) => {
  if (quote.tagName !== 'blockquote') return quote;
  const paragraphs = quote.children.filter((child) => child.type === 'element' && child.tagName === 'p');
  const byline = paragraphs.at(-1);
  const link = byline?.children.find(
    (child) =>
      child.type === 'element' && child.tagName === 'a' && X_LINK.test(String(child.properties?.href ?? '')),
  );
  if (!link || paragraphs.length < 2) return quote;
  const linkText = link.children
    .filter((child) => child.type === 'text')
    .map((child) => child.value)
    .join('');
  const [, writtenName = '', handle = '', date = ''] = X_BYLINE.exec(linkText) ?? [];
  const person = X_PEOPLE[handle.toLowerCase()];
  const name = writtenName || person?.name || '';
  // a picture in the line wins; else the person's photo, if the file is there
  const listedPhoto =
    person?.photo && existsSync(join(process.cwd(), 'public', person.photo))
      ? { type: 'element', tagName: 'img', properties: { src: person.photo }, children: [] }
      : undefined;
  const avatarPicture =
    byline.children.find((child) => child.type === 'element' && child.tagName === 'img') ?? listedPhoto;
  const shownName = name || handle;

  // ---------- the top row: avatar, name over handle, then the date linking to the post ----------
  const avatar = avatarPicture
    ? element('span', 'x-post-avatar', [
        { ...avatarPicture, properties: { ...avatarPicture.properties, alt: '' } },
      ])
    : element('span', 'x-post-avatar', [textNode(shownName.replace(/^@/, '').charAt(0).toUpperCase())]);
  const who = element('span', 'x-post-who', [
    element('span', 'x-post-name', [textNode(shownName)]),
    ...(name ? [element('span', 'x-post-handle', [textNode(handle)])] : []),
  ]);
  const dateLink = element('a', 'x-post-date', [textNode(`${date || 'View on X'} ↗`)], {
    href: link.properties.href,
    target: '_blank',
    rel: 'noopener',
    ariaLabel: `${shownName}'s post on X${date ? `, ${date}` : ''}`,
  });
  const head = element('div', 'x-post-head', [
    { ...avatar, properties: { ...avatar.properties, ariaHidden: 'true' } },
    who,
    dateLink,
  ]);

  return {
    ...quote,
    properties: { ...quote.properties, className: ['x-post'] },
    children: [head, ...quote.children.filter((child) => child !== byline)],
  };
};

/**
 * Turns a quote that starts with a line reading "[!note]" into a paper note stuck to the page (styled in detail.css), to
 * point to something else. A last paragraph that's only a link becomes its button.
 * @param quote A blockquote element.
 * @returns The note, or the quote unchanged.
 */
const asTapedNote = (quote) => {
  const paragraphs = quote.children.filter((child) => child.type === 'element' && child.tagName === 'p');
  const first = paragraphs[0]?.children;
  if (first?.length !== 1 || first[0].type !== 'text' || first[0].value.trim() !== '[!note]') return quote;
  const last = paragraphs.at(-1);
  const isLink = last.children.length === 1 && last.children[0].tagName === 'a';
  return element(
    'aside',
    'taped-note',
    quote.children
      .filter((child) => child !== paragraphs[0])
      .map((child) =>
        child === last && isLink
          ? { ...child, properties: { ...child.properties, className: ['taped-note-link'] } }
          : child,
      ),
  );
};

export const sections = {
  name: 'sections',
  // This hook is called after the Markdown AST has been processed
  after(root, ctx) {
    const out = [];
    let body = null;
    let isUpdate = false; // the current section is an ## Update
    // Iterate over each child node of the root
    for (const child of root.children) {
      // Create a plain copy of the current child node.
      let node = plain(child);
      if (node.type === 'element' && node.tagName === 'blockquote') node = asPostFromX(asTapedNote(node));

      // If the node is an `h2` heading, start a new section.
      if (node.type === 'element' && node.tagName === 'h2') {
        // Add the 'label' class to the heading node.
        node.properties.className = ['label'];
        // Create a new body container for the section content.
        body = { type: 'element', tagName: 'div', properties: {}, children: [] };
        isUpdate = slugify(ctx.textContent(child)) === 'update';
        // Push the new section to the output array.
        out.push({
          type: 'element',
          tagName: 'section',
          properties: { className: ['sec'], dataSec: slugify(ctx.textContent(child)) },
          children: [node, body],
        });
      } else if (body) {
        // An ## Update section's first line, in italics, is its date and version: shown like the facts.
        if (isUpdate && body.children.every((n) => n.type === 'text') && isItalicLine(node)) {
          node.properties.className = ['update-date'];
        }
        // Append the current node to the body of the active section.
        body.children.push(node);
      } else {
        // If there is no active section, push the node directly to the output array.
        out.push(node);
      }
    }
    // Replace the root node with the new structure containing sections.
    ctx.replaceNode(root, { type: 'root', children: out });
  },
};
