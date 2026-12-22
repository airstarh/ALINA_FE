import {onMounted, onBeforeUnmount, ref} from "vue";

export default function useMobileMenu()
{
  const mobileMenuOpen = ref(false);
  const menuToggle     = ref(null);
  const menuPanel      = ref(null);

  function closeOnClick(event)
  {
    if (!mobileMenuOpen.value) return;

    // Bootstrap component refs expose their root element through $el.
    const toggle = menuToggle.value?.$el ?? menuToggle.value;
    const panel  = menuPanel.value?.$el ?? menuPanel.value;

    if (toggle?.contains(event.target)) return;

    if (panel?.contains(event.target))
    {
      const item = event.target.closest("a, button");

      if (!item || item.hasAttribute("aria-expanded")) return;
    }

    mobileMenuOpen.value = false;
  }

  onMounted(() => document.addEventListener("click", closeOnClick, true));
  onBeforeUnmount(() => document.removeEventListener("click", closeOnClick, true));
  return {mobileMenuOpen, menuToggle, menuPanel};
}
