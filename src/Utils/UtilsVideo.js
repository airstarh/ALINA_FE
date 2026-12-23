export const VIDEO_PREVIEW_TIME_SECONDS = 1;

export function videoPreviewUrl(url)
{
  const urlWithoutFragment = url.split("#", 1)[0];
  return `${urlWithoutFragment}#t=${VIDEO_PREVIEW_TIME_SECONDS}`;
}
