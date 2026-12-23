<template>
  <div
    v-if="PopupObj.isOn"
    class="popup-overlay"
    role="dialog"
    aria-modal="true"
    :class="{ gallery }"
    v-on="gallery ? gestures : {}"
    @click.capture="guardSwipeClick"
    @click.self="!gallery && popupClose()"
    @dblclick="closeOnDoubleClick"
  >
    <div
      class="popup-content"
    >
      <button
        class="popup-close"
        :aria-label="$t('Close')"
        tabindex="0"
        @click="popupClose"
      >
        {{ $t("i_close") }}
      </button>
      <Transition
        :name="slideName"
        :css="gallery"
      >
        <div
          :key="PopupObj.index"
          ref="slide"
          class="popup-slide"
        >
          <img
            v-if="UtilsFS.typeImage === PopupObj.item.type"
            :class="['popup-subject', PopupObj.item.type]"
            :src="PopupObj.item.url"
            :alt="PopupObj.item.title"
            :title="PopupObj.item.title"
            draggable="false"
            @click="imageClick"
          />
          <video
            v-else-if="UtilsFS.typeVideo === PopupObj.item.type"
            ref="player"
            :class="['popup-subject', PopupObj.item.type]"
            :src="videoPreviewUrl(PopupObj.item.url)"
            controls
            preload="metadata"
            :title="PopupObj.item.title"
            @click.self="!gallery && popupClose()"
          ></video>
          <audio
            v-else-if="UtilsFS.typeAudio === PopupObj.item.type"
            ref="player"
            class="popup-subject audio"
            :src="PopupObj.item.url"
            controls
            autoplay
            :title="PopupObj.item.title"
          ></audio>
          <iframe
            v-else-if="UtilsFS.typePdf === PopupObj.item.type"
            class="popup-subject pdf"
            :src="PopupObj.item.url"
            :title="PopupObj.item.title"
            referrerpolicy="no-referrer"
          ></iframe>
          <pre
            v-else-if="isTextPreviewItem"
            class="popup-text-preview"
            :aria-busy="textPreviewLoading"
          >{{ textPreviewError || textPreview }}</pre>
          <span
            v-else
            class="file-symbol"
          >{{ $t(UtilsFS.iconTranslationKey(PopupObj.item.type, PopupObj.item.name || PopupObj.item.title)) }}</span>
        </div>
      </Transition>
      <div
        v-if="gallery"
        class="gallery-controls"
      >
        <button
          type="button"
          :disabled="PopupObj.index === 0"
          :aria-label="$t('Previous')"
          @click="move(-1)"
        >
          {{ $t("i_previous") }}
        </button>
        <span>{{ PopupObj.index + 1 }} / {{ PopupObj.files.length }}</span>
        <a
          ref="download"
          :href="PopupObj.item.url"
          :download="PopupObj.item.title"
          :title="$t('Download')"
          target="_blank"
          rel="noopener"
        >{{ PopupObj.item.title || $t("Download") }}</a>
        <button
          type="button"
          :disabled="PopupObj.index === PopupObj.files.length - 1"
          :aria-label="$t('Next')"
          @click="move(1)"
        >
          {{ $t("i_next") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import pointerSwipe      from "@/services/PointerSwipe";
import PopupObj          from "@/services/PopupObj";
import UtilsFS           from "@/Utils/UtilsFS";
import ConfigApi         from "@/configs/ConfigApi";
import {videoPreviewUrl} from "@/Utils/UtilsVideo";

export default {
  name: "Popup",

  components: {},

  props: {},

  data()
  {
    return {
      UtilsFS,
      PopupObj,
      popupStateKey:      null,
      gestures:           pointerSwipe(this.onSwipe, this.dragSlide, this.ignoreClick),
      slideName:          "next",
      downloadTimer:      null,
      suppressClick:      false,
      previousOverflow:   "",
      textPreview:        "",
      textPreviewError:   "",
      textPreviewLoading: false,
      textPreviewRequest: 0,
    };
  },

  computed: {
    gallery()
    {
      return this.PopupObj.files.length > 0;
    },

    isTextPreviewItem()
    {
      return UtilsFS.isTextPreviewType(
        this.PopupObj.item.type,
        this.PopupObj.item.name || this.PopupObj.item.title
      );
    },

    textPreviewUrl()
    {
      const id = Number(this.PopupObj.item.id);

      return id > 0
        ? `${ConfigApi.url_base}/FileUpload/text/${id}`
        : this.PopupObj.item.url;
    },
  },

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

    "PopupObj.item.url": {
      handler:   "loadTextPreview",
      immediate: true,
    },
  },

  beforeUnmount()
  {
    if (this.PopupObj.isOn) this.popupClose();
  },

  methods: {
    videoPreviewUrl,

    popupOpen()
    {
      this.previousOverflow        = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      this.popupStateKey           = `alinaPopup_${Date.now()}`;
      history.pushState({...history.state, popupKey: this.popupStateKey}, "");
      window.addEventListener("popstate", this.popupHandleState);
      document.addEventListener("keydown", this.popupHandleCloseByKeyboard);
      this.loadTextPreview();
    },

    async loadTextPreview()
    {
      const request           = ++this.textPreviewRequest;
      this.textPreview        = "";
      this.textPreviewError   = "";
      this.textPreviewLoading = false;

      if (!this.PopupObj.isOn || !this.isTextPreviewItem || !this.PopupObj.item.url)
      {
        return;
      }

      this.textPreviewLoading = true;

      try
      {
        const response = await fetch(this.textPreviewUrl);

        if (!response.ok)
        {
          throw new Error(`Text preview request failed: ${response.status}`);
        }

        const text = await response.text();

        if (request === this.textPreviewRequest)
        {
          this.textPreview = text;
        }
      }
      catch
      {
        if (request === this.textPreviewRequest)
        {
          this.textPreviewError = "Unable to load text preview.";
        }
      }
      finally
      {
        if (request === this.textPreviewRequest)
        {
          this.textPreviewLoading = false;
        }
      }
    },

    stopMedia()
    {
      clearTimeout(this.downloadTimer);
      this.$refs.player?.pause();
    },

    popupClose()
    {
      if (!this.PopupObj.isOn) return;

      this.stopMedia();
      this.PopupObj.isOn           = false;
      this.PopupObj.files          = [];
      this.PopupObj.index          = 0;
      document.body.style.overflow = this.previousOverflow;
      window.removeEventListener("popstate", this.popupHandleState);
      document.removeEventListener("keydown", this.popupHandleCloseByKeyboard);

      if (history.state?.popupKey === this.popupStateKey) history.back();
    },

    popupHandleState()
    {
      this.popupClose();
    },

    dragSlide(dx)
    {
      const slide = this.$refs.slide;

      if (!slide) return;
      const edge             = dx > 0 ? this.PopupObj.index === 0 : this.PopupObj.index === this.PopupObj.files.length - 1;
      slide.style.transition = dx ? "none" : "";
      slide.style.setProperty("--drag", (edge ? dx / 4 : dx) + "px");
    },

    move(delta)
    {
      const index = this.PopupObj.index + delta;
      const item  = this.PopupObj.files[index];

      if (!item) return this.dragSlide(0);
      this.slideName = delta > 0 ? "next" : "previous";

      if (this.$refs.slide) this.$refs.slide.style.transition = "";
      this.stopMedia();
      this.PopupObj.index = index;
      this.PopupObj.item  = item;
    },

    ignoreClick()
    {
      this.suppressClick = true;
      setTimeout(() => { this.suppressClick = false; }, 0);
    },

    onSwipe(direction)
    {
      this.ignoreClick();

      if (direction === "down") this.popupClose();

      if (direction === "left") this.move(1);

      if (direction === "right") this.move(-1);
    },

    guardSwipeClick(event)
    {
      if (!this.suppressClick) return;
      event.stopPropagation();
      event.preventDefault();
    },

    imageClick()
    {
      if (!this.gallery) return this.popupClose();
      clearTimeout(this.downloadTimer);
      this.downloadTimer = setTimeout(() => this.$refs.download?.click(), 400);
    },

    closeOnDoubleClick(event)
    {
      if (this.gallery && !event.target.closest("button, a, audio, video")) this.popupClose();
    },

    popupHandleCloseByKeyboard(event)
    {
      if (event.key === "Escape" || event.key === "Backspace")
      {
        this.popupClose();
        return;
      }

      if (!this.gallery || event.target.closest?.("audio, video")) return;

      if (event.key === "ArrowLeft") this.move(-1);

      if (event.key === "ArrowRight") this.move(1);
    },
  },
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

    .popup-subject.pdf {
      width: 85vw;
      height: 95vh;
      border: 0;
      background: #fff;
    }

    .popup-text-preview {
      box-sizing: border-box;
      width: 80vw;
      height: 80vh;
      max-width: 80vw;
      max-height: 80vh;
      margin: 0;
      overflow-x: auto;
      overflow-y: auto;
      background: #000 !important;
      background-color: #000 !important;
      color: #70ff70 !important;
      font-family: monospace, monospace;
      opacity: 1;
      white-space: pre;
    }
  }
}

.popup-overlay.gallery {
  touch-action: pinch-zoom;
  user-select: none;
  height: 100dvh;
}
.gallery .popup-content {
  width: 100%;
  height: 100%;
  padding-bottom: 4rem;
}
.popup-slide {
  display: flex;
  align-items: center;
  justify-content: center;
}
.gallery .popup-slide {
  position: absolute;
  inset: 0 0 4rem;
  transform: translateX(var(--drag, 0px));
  transition: transform 230ms ease-out;
}
.gallery .next-enter-from,
.gallery .previous-leave-to { transform: translateX(100%); }
.gallery .previous-enter-from,
.gallery .next-leave-to { transform: translateX(-100%); }
.gallery .next-leave-active,
.gallery .previous-leave-active { pointer-events: none; }
@media (prefers-reduced-motion: reduce) {
  .gallery .popup-slide { transition: none; }
}
.gallery .popup-subject {
  max-width: 100%;
  max-height: 100%;
}
.gallery .file-symbol { font-size: min(30vw, 10rem); color: white; }
.gallery-controls {
  position: absolute;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .75rem;
  width: 100%;
  padding: .5rem;
  background: #000c;
  color: white;
}
.gallery-controls a {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: white;
}
.gallery-controls span { white-space: nowrap; }
.gallery-controls button {
  flex: 0 0 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  color: white;
  background: var(--corporate-bg);
}
.gallery-controls button:disabled { opacity: .35; }
</style>
