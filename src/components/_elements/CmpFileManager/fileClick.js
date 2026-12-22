import PopupObj from "@/services/PopupObj";

const taps = new WeakMap();

export function onFileClick(event, files, index)
{
  const row  = event.currentTarget;
  const last = taps.get(row);
  taps.delete(row);

  if (event.target.closest("a, button, input, select, textarea, label, audio, video, img, svg, [role=button], [contenteditable=true]")) return;

  if (event.pointerType === "touch")
  {
    if (!last || last.file !== files[index] || event.timeStamp - last.time > 350 ||
        Math.hypot(event.clientX - last.x, event.clientY - last.y) > 32)
    {
      taps.set(row, {file: files[index], time: event.timeStamp, x: event.clientX, y: event.clientY});
      return;
    }
  }
  else if (event.detail !== 2) return;

  row.querySelector("audio, video")?.pause();
  PopupObj.openGallery(files, index);
}
