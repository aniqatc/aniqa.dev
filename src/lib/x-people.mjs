// People quoted from X in posts and reviews, by handle: the name shown on the card and, optionally, a photo in
// public/people/ (a square image, about 96px). md-sections.mjs looks a handle up here, so a post only needs
// `[@handle · Date](https://x.com/…)` as the last line of the quote. Anyone not listed gets their handle and the
// first letter of it in the avatar.
export const X_PEOPLE = {
  '@aniqatc': { name: 'Aniqa', photo: '/people/aniqatc.jpg' },
};
