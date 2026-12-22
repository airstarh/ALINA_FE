<template>
  <div
    :class="['alina-file', pFileJson.fType, displayMode]"
  >
    <div
      class="icon"
    >
      <video
        v-if="UtilsFS.typeVideo === pFileJson.fType"
        ref="player"
        :src="fileUrl"
        controls
        preload="metadata"
        :title="pFileJson.name_human"
      ></video>

      <audio
        v-else-if="UtilsFS.typeAudio === pFileJson.fType"
        ref="player"
        :src="fileUrl"
        controls
        preload="none"
        :title="pFileJson.name_human"
      ></audio>

      <img
        v-else-if="UtilsFS.typeImage === pFileJson.fType"
        :src="fileUrl"
        :alt="pFileJson.name_human"
        :title="pFileJson.name_human"
        @click="popupOpen"
      />

      <a
        v-else
        class="thumbnail"
        :href="fileUrl"
        :title="pFileJson.name_human"
        target="_blank"
        :download="
          flagShowDownLoad(pFileJson.fType) ? pFileJson.name_human : null
        "
      >
        <span
          class="file-type-icon"
          :class="{ 'file-type-icon-pdf': UtilsFS.typePdf === pFileJson.fType }"
          aria-hidden="true"
        >{{ $t(UtilsFS.typePdf === pFileJson.fType ? 'i_pdf' : 'i_file') }}</span>
      </a>
      <button
        v-if="pFileJson.fType !== UtilsFS.typeImage"
        type="button"
        class="gallery-open"
        :aria-label="pFileJson.name_human"
        @click="popupOpen"
      >
        {{ $t("i_expand") }}
      </button>
    </div>

    <div
      v-if="showCaption"
      class="text wrap-extreme"
    >
      <a
        :href="fileUrl"
        :title="pFileJson.name_human"
        target="_blank"
        :download="
          flagShowDownLoad(pFileJson.fType) ? pFileJson.name_human : null
        "
      >
        {{ pFileJson.name_human }}
      </a>
      <span
        class="file-meta"
      >
        <small
          v-if="fileSize"
          class="file-size"
        >{{ fileSize }}</small>
        <button
          type="button"
          class="file-copy-button"
          :title="$t('Copy URL')"
          :aria-label="$t('Copy URL')"
          @click="copyFileUrl"
        >
          {{ $t(copied ? 'i_ok' : 'i_copy') }}
        </button>
        <slot
          name="meta-actions"
        />
      </span>
      <router-link
        v-if="pFileJson.source_path"
        :to="pFileJson.source_path"
        class="file-source-link"
      >
        {{ sourceLabel }}
      </router-link>
      <span
        v-else-if="pFileJson.source_type"
        class="file-source-link"
      >{{ sourceLabel }}</span>
    </div>
  </div>
</template>

<script>
import UtilsFS  from "@/Utils/UtilsFS";
import PopupObj from "@/services/PopupObj";

export default {
  name: "AlinAFile",

  props: {
    displayMode: {
      type:      String,
      default:   "horizontal",
      validator: (value) => ["horizontal", "vertical"].includes(value),
    },

    showCaption: {
      type:    Boolean,
      default: true,
    },

    files: {
      type:    Array,
      default: () => [],
    },

    pFileJson: {
      type:     Object,
      required: false,
      default:  () => ({
        url_path:   "",
        name_human: "",
        fType:      "generic",
      }),
    },
  },

  data()
  {
    return {
      UtilsFS,
      copied:    false,
      copyTimer: null,
    };
  },

  computed: {
    fileUrl()
    {
      const path = this.pFileJson.url_path;

      if (!path)
      {
        return "";
      }

      const baseUrl = window.location.origin;

      try
      {
        return new URL(path, baseUrl).href;
      }
      catch
      {
        return path;
      }
    },

    fileSize()
    {
      return UtilsFS.formatFileSize(this.pFileJson.size);
    },

    sourceLabel()
    {
      const labels = {tale: 'Tale', comment: 'Comment', user: 'Profile'};
      const label  = this.$t(labels[this.pFileJson.source_type] || this.pFileJson.source_type);
      return `${label} #${this.pFileJson.entity_id}`;
    },
  },

  beforeUnmount()
  {
    clearTimeout(this.copyTimer);
  },

  methods: {
    flagShowDownLoad(fType)
    {
      return (
        UtilsFS.typeImage !== fType &&
        UtilsFS.typePdf !== fType &&
        UtilsFS.typeAudio !== fType &&
        UtilsFS.typeVideo !== fType &&
        UtilsFS.typeText !== fType &&
        UtilsFS.typeWeb !== fType
      );
    },

    popupOpen()
    {
      this.$refs.player?.pause();
      const index = this.files.indexOf(this.pFileJson);
      PopupObj.openGallery(index < 0 ? [this.pFileJson] : this.files, Math.max(0, index));
    },

    async copyFileUrl()
    {
      try
      {
        await navigator.clipboard.writeText(this.fileUrl);
        this.copied = true;
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() =>
        {
          this.copied = false;
        }, 3000);
      }
      catch
      {
        this.copied = false;
      }
    },
  },
};
</script>

<style scoped lang="css">
.icon { position: relative; }
.gallery-open {
  position: absolute;
  top: 0;
  right: 0;
  border: 0;
  border-radius: 50%;
  background: #000c;
  color: white;
  width: 2rem;
  height: 2rem;
}
.alina-file.audio .gallery-open { position: static; flex-shrink: 0; }
.alina-file.audio .icon { display: flex; align-items: center; }
.alina-file.audio audio { min-width: 0; }
.alina-file.horizontal {
  height: 40vh;
  max-height: 400px;
}

.text {
  display: flex;
  flex-direction: column;
}

.file-meta { display: flex; align-items: center; gap: 3mm; }
.file-size { display: inline-block; }
.file-copy-button { min-width: 2rem; padding: 0 .35rem; border: 1px solid #777; border-radius: .25rem; color: inherit; background: transparent; }
.file-copy-button:hover { background: #444; }
.file-source-link { display: block; color: #8fc7ff; font-size: .85rem; }

.alina-file.horizontal.audio,
.alina-file.horizontal.video {
  width: min(90vw, 10cm);
}

.alina-file.vertical {
  box-sizing: border-box;
  width: 17mm;
  min-width: 17mm;
  padding: 2px 2px;
  gap: 0;
  background-color: transparent;
}

.alina-file.vertical.audio,
.alina-file.vertical.video,
.alina-file.vertical.image {
  width: min(98vw, 150mm);
}

.alina-file.vertical .icon {
  width: 100%;
  height: 15mm;
  flex: 0 0 auto;
}

.alina-file.vertical.image .icon,
.alina-file.vertical.video .icon {
  height: auto;
}

.alina-file.vertical audio {
  width: 100%;
  height: 100%;
}

.alina-file.vertical.image img,
.alina-file.vertical video {
  width: 100%;
  height: auto;
  border-radius: 30px;
}

.thumbnail {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  text-decoration: none;
}

.thumbnail .file-type-icon {
  font-size: 15mm;
  line-height: 1;
  color: white;
}

.horizontal .file-type-icon {
  font-size: min(40vh, 400px);
}

.thumbnail .file-type-icon-pdf {
  color: red;
}
</style>
