// Homepage hero carousel. Each slide has a mobile and a desktop video that loops.
// The first slide shows on page load and its poster is the instant-load (LCP) image.
// Put the newest slide first.

const CLD = 'https://res.cloudinary.com/demy9se9a/video/upload'

/**
 * fit 'cover': fills the hero (use for 1920x1080 desktop or 1080x1920 mobile videos).
 * fit 'contain': shows the whole video, sharp, over a blurred copy of its first frame.
 * Use 'contain' when the video shape does not match the hero, so it is not zoomed and blurred.
 */
export type HeroFit = 'cover' | 'contain'
export type HeroVideo = { video: string; poster: string; fit: HeroFit }
export type HeroSlide = { mobile: HeroVideo; desktop: HeroVideo }

/** id is the Cloudinary version/public id, e.g. 'v1797259324/desktop_gs4yxt' */
function cld(width: number, id: string, fit: HeroFit = 'cover'): HeroVideo {
  return {
    fit,
    video: `${CLD}/f_auto,q_auto,w_${width},c_limit/${id}.mp4`,
    poster: `${CLD}/f_auto,q_auto,w_${width},c_limit,so_0/${id}.jpg`,
  }
}

export const HERO_SLIDES: HeroSlide[] = [
  // December 2026. Proper 1920x1080 (desktop) and 1080x1920 (mobile) exports. Desktop is served at full
  // size (about 14 MB) so it stays sharp in the 1100px-tall hero; mobile at 720x1280 (about 4.8 MB) to save data.
  {
    mobile: {
      fit: 'cover',
      video: `${CLD}/f_auto,q_auto:eco,w_720,c_limit/v1797264183/resized-mobile_1_o44mza.mp4`,
      poster: `${CLD}/f_auto,q_auto,w_720,c_limit,so_0/v1797264183/resized-mobile_1_o44mza.jpg`,
    },
    desktop: {
      fit: 'cover',
      video: `${CLD}/f_auto,q_auto:eco,w_1920,c_limit/v1797262885/resized-desktop_1_vlk242.mp4`,
      poster: `${CLD}/f_auto,q_auto,w_1920,c_limit,so_0/v1797262885/resized-desktop_1_vlk242.jpg`,
    },
  },
  // Original banner
  { mobile: cld(640, 'v1785953647/homemobban_plpiio'), desktop: cld(1280, 'v1784922887/homevideo_znd8qq') },
]
