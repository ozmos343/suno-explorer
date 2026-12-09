/* site-config.js — one shared site config for this site.
   a fork changes the values below and nothing else is site-specific:
     themeKey — the localStorage key the theme toggle + the head
                bootstrap use (was hardcoded "casuconsulto-theme").
     hubUrl   — the projects hub this site belongs to
                (https://casuconsulto.click). this repo has no hub
                link in its pages; the value is kept so the config
                shape matches the other explorer/reader sites.
     siteUrl  — this site's own canonical url (og tags).
                default https://suno.casuconsulto.click.
     sunoSongUrl — the suno track-page url prefix used for lyric-clip
                links in index.html (was hardcoded
                "https://suno.com/song/"). the six featured tracks in
                the static html are curated content and keep their
                literal links; the per-track song_url values come from
                assets/data.json (content, not config).
     sunoCdnBase — the suno cdn base for direct .mp3/.mp4 links
                (was hardcoded "https://cdn1.suno.ai/").
     youtubeWatchUrl — the youtube watch url prefix used by ytUrl()
                (was hardcoded "https://www.youtube.com/watch?v=").
   pages may set window.SITE_CONFIG before loading this file to
   override any value; otherwise the defaults below apply. */
(function () {
  var defaults = {
    themeKey: "casuconsulto-theme",
    hubUrl: "https://casuconsulto.click",
    siteUrl: "https://suno.casuconsulto.click",
    sunoSongUrl: "https://suno.com/song/",
    sunoCdnBase: "https://cdn1.suno.ai/",
    youtubeWatchUrl: "https://www.youtube.com/watch?v="
  };
  var cfg = window.SITE_CONFIG || {};
  window.SITE_CONFIG = {
    themeKey: cfg.themeKey || defaults.themeKey,
    hubUrl: cfg.hubUrl || defaults.hubUrl,
    siteUrl: cfg.siteUrl || defaults.siteUrl,
    sunoSongUrl: cfg.sunoSongUrl || defaults.sunoSongUrl,
    sunoCdnBase: cfg.sunoCdnBase || defaults.sunoCdnBase,
    youtubeWatchUrl: cfg.youtubeWatchUrl || defaults.youtubeWatchUrl
  };
})();
