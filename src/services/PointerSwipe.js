export default function pointerSwipe(onSwipe, onDrag = () => {}, onDragEnd = () => {})
{
  let start;

  return {
    pointerdown(event)
    {
      start = null;

      if (!event.isPrimary || event.button !== 0 || event.target.closest("button, a, input, audio, iframe")) return;

      if (event.target.matches("video") && event.clientY > event.target.getBoundingClientRect().bottom - 60) return;
      start = event;
      event.target.setPointerCapture(event.pointerId);
    },

    pointermove(event)
    {
      if (!start || event.pointerId !== start.pointerId) return;

      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      onDrag(Math.abs(dx) > Math.abs(dy) ? dx : 0);
    },

    pointercancel()
    {
      start = null;
      onDrag(0);
    },

    pointerup(event)
    {
      if (!start || event.pointerId !== start.pointerId) return;

      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start    = null;

      if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy) * 1.3)
      {
        onSwipe(dx < 0 ? "left" : "right");
      }
      else if (Math.abs(dy) >= 48 && Math.abs(dy) > Math.abs(dx) * 1.3)
      {
        onDrag(0);
        onSwipe(dy < 0 ? "up" : "down");
      }
      else
      {
        onDrag(0);

        if (Math.hypot(dx, dy) > 8) onDragEnd();
      }
    },
  };
}
