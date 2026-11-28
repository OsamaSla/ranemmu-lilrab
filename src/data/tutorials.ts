/**
 * Video tutorial configuration — one entry per UI language.
 *
 * The card picks the video for the current UI locale (`useT().locale`) and
 * falls back to Arabic when a language has no file. Two sources:
 * - GitHub Release MP4s → inline `expo-video` playback (native; web may fall
 *   back to YouTube because GitHub serves assets as `attachment`).
 * - YouTube links → the secondary button / web fallback.
 */
import type { LocaleCode } from '../i18n';

/** Base download path for the tutorial videos (all on one release tag). */
const RELEASE =
  'https://github.com/OsamaSla/ranemmu-lilrab/releases/download/tutorial-on-publish';

/** Direct MP4 per UI language, for in-app playback. */
export const TUTORIAL_MP4_URLS: Record<LocaleCode, string> = {
  ar: `${RELEASE}/tutorial-ar.mp4`,
  en: `${RELEASE}/tutorial-en.mp4`,
  de: `${RELEASE}/tutorial-de.mp4`,
  he: `${RELEASE}/tutorial-he.mp4`,
};

/** YouTube link per UI language (secondary button / web fallback). */
export const TUTORIAL_YOUTUBE_URLS: Record<LocaleCode, string> = {
  ar: 'https://youtu.be/Cq_12iqw6kk',
  en: 'https://youtu.be/zPOmLEeSgR8',
  de: 'https://youtu.be/r7R4Vol5K4w',
  he: 'https://youtu.be/rwHVKp2OFHU',
};

/** MP4 URL for a locale, falling back to Arabic when it is empty. */
export function tutorialMp4Url(locale: LocaleCode): string {
  return TUTORIAL_MP4_URLS[locale] || TUTORIAL_MP4_URLS.ar;
}

/** YouTube URL for a locale, falling back to Arabic when it is empty. */
export function tutorialYoutubeUrl(locale: LocaleCode): string {
  return TUTORIAL_YOUTUBE_URLS[locale] || TUTORIAL_YOUTUBE_URLS.ar;
}
