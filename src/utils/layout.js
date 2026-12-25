/*
  The size of one page, in pixels, for a given window.

  - wide:  picture on top, words underneath.
  - phone: the same, with a taller picture that is cropped at the sides.
  - side:  a phone held sideways. The words go beside the picture, because
           there is no height left for them underneath.
*/
const PICTURE = 9 / 16
const PHONE_PICTURE = 3 / 4

const clamp = (min, value, max) => Math.max(min, Math.min(value, max))

export default function pageLayout(windowWidth, windowHeight) {
  if (windowHeight < 500 && windowWidth > windowHeight && windowWidth >= 480) {
    const small = windowWidth < 700
    const room = windowWidth - 32
    const height = Math.max(236, windowHeight - 76)
    const picture = Math.round(Math.min(height / PICTURE, room * (small ? 0.54 : 0.64)))

    return {
      kind: 'side',
      width: Math.min(room, picture + 270),
      height,
      pictureWidth: picture,
      pictureHeight: height,
      text: small ? 16 : 18,
      title: small ? 28 : 34,
    }
  }

  const phone = windowWidth < 600
  const shape = phone ? PHONE_PICTURE : PICTURE
  // What is left of the window once the controls have their space.
  const room = windowHeight - (phone ? 150 : 104)
  const words = (width) => (phone ? 235 : Math.max(170, width * 0.215))

  let width = Math.min(windowWidth - (phone ? 20 : 64), 1180)
  while (width * shape + words(width) > room && width > 260) width -= 4

  const pictureHeight = Math.round(width * shape)

  return {
    kind: phone ? 'phone' : 'wide',
    width,
    height: pictureHeight + Math.round(words(width)),
    pictureWidth: width,
    pictureHeight,
    text: phone ? (windowWidth < 350 ? 17 : 20) : clamp(19, width * 0.0255, 27),
    title: phone ? 38 : Math.min(68, width * 0.07),
  }
}
