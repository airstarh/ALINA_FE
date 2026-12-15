<template>
  <div
    v-if="PopupObj.isOn"
    class="popup-overlay"
    role="dialog"
    aria-modal="true"
    @click.self="popupClose"
  >
    <div
      class="popup-content"
    >
      <button
        class="popup-close"
        aria-label="Close image popup"
        tabindex="0"
        @click="popupClose"
      >
        {{ $t("i_close") }}
      </button>
      <img
        v-if="UtilsFS.typeImage === PopupObj.item.type"
        :class="['popup-subject', PopupObj.item.type]"
        :src="PopupObj.item.url"
        :alt="PopupObj.item.title"
        :title="PopupObj.item.title"
        @click.self="popupClose"
      />
      <video
        v-else-if="UtilsFS.typeVideo === PopupObj.item.type"
        :class="['popup-subject', PopupObj.item.type]"
        :src="PopupObj.item.url"
        controls
        preload="none"
        :title="PopupObj.item.title"
        @click.self="popupClose"
      ></video>
      <audio
        v-else-if="UtilsFS.typeAudio === PopupObj.item.type"
        class="popup-subject audio"
        :src="PopupObj.item.url"
        controls
        autoplay
        :title="PopupObj.item.title"
      ></audio>
      <iframe
        v-else-if="UtilsFS.typeWeb === PopupObj.item.type"
        class="popup-subject web"
        :src="PopupObj.item.url"
        :title="PopupObj.item.title"
        referrerpolicy="no-referrer"
      ></iframe>
    </div>
  </div>
</template>

<script>
import PopupObj from "@/services/PopupObj";
import UtilsFS  from "@/Utils/UtilsFS";

export default {
  name: "Popup",

  components: {},

  props: {},

  data()
  {
    return {
      UtilsFS,
      PopupObj,
      popupStateKey: null,
    };
  },

  computed: {},

  watch: {
    "PopupObj.isOn": {
      handler(newValue)
      {
        if (newValue === true)
        {
          this.popupOpen();
        }
      },

      immediate: true, // triggers on component mount
    },
  },

  // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
  // region LIFECYCLE
  mounted()
  {
    // Early listener for p~opstate (catches back button before interaction)
    window.addEventListener("popstate", this.popupHandleState);
  },

  beforeUnmount()
  {
    // Cleanup listeners
    window.removeEventListener("popstate", this.popupHandleState);
    document.removeEventListener("keydown", this.popupHandleCloseByKeyboard);
  },

  methods: {
    popupOpen()
    {
      document.body.style.overflow = "hidden";

      this.popupStateKey = `alinaPopup_${Date.now()}`;
      history.pushState({ popupKey: this.popupStateKey }, "");

      window.addEventListener("popstate", this.popupHandleState);
      document.addEventListener("keydown", this.popupHandleCloseByKeyboard);
    },

    popupClose()
    {
      if (!this.PopupObj.isOn) return;
      this.PopupObj.isOn = false;

      document.body.style.removeProperty("overflow");

      history.replaceState({}, document.title);

      window.removeEventListener("popstate", this.popupHandleState);
      document.removeEventListener("keydown", this.popupHandleCloseByKeyboard);
    },

    popupHandleState(event)
    {
      // Only close if our popup state is active
      if (event.state && event.state.popupKey === this.popupStateKey)
      {
        this.popupClose();
      }
    },

    popupHandleCloseByKeyboard(event)
    {
      if (event.key === "Escape" || event.key === "Backspace")
      {
        this.popupClose();
      }
    },
  },
  // region LIFECYCLE
  // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
};
</script>

<style scoped lang="css">
.popup-overlay {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #000000cc;
  z-index: 1111;
  overflow: hidden;

  .popup-content {
    position: relative;
    height: 99vh;
    display: flex;
    justify-content: center;
    align-items: center;

    .popup-close {
      position: absolute;
      top: 15px;
      right: 15px;
      background: var(--corporate-bg);
      border: none;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      font-size: 24px;
      line-height: 36px;
      text-align: center;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
      z-index: 1111;
    }

    .popup-subject {
      width: 100vw;
      height: 100vh;
      object-fit: contain;
    }

    .popup-subject.video {
      width: 90vw;
      height: 90vh;
      object-fit: contain;
    }

    .popup-subject.audio {
      display: block;
      width: min(90vw, 700px);
      height: 54px;
      min-height: 54px;
    }

    .popup-subject.web {
      width: 95vw;
      height: 95vh;
      border: 0;
      background: #fff;
    }
  }
}
</style>
