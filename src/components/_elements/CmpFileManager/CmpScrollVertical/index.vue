<template>
  <div
    class="vertical-file-list"
  >
    <CmpFileFilter
      v-model="fileNameFilter"
    />

    <div
      v-for="fileEntry in filteredFiles"
      :key="fileEntry.row.id ?? fileEntry.index"
      class="vertical-file-item"
      @click="onFileClick($event, pJson, fileEntry.index)"
    >
      <div
        class="vertical-file-preview"
      >
        <CmpFile
          :p-file-json="fileEntry.row"
          :files="pJson"
          display-mode="vertical"
          :show-caption="true"
          :mode-edit="modeEdit && isCurrentUserAllowedEdit(fileEntry.row)"
          :show-delete="isCurrentUserAllowedEdit(fileEntry.row)"
          :file-index="fileEntry.index"
          @on-delete="$emit('onDelete', $event.file, $event.index)"
        />
      </div>

      <div
        v-if="modeEdit && isCurrentUserAllowedEdit(fileEntry.row)"
        class="vertical-file-details"
      >
        <CmpFileOrderControls
          :file-order="fileEntry.row.order"
          :file-index="fileEntry.index"
          :file-count="pJson.length"
          :smart-ordering="smartOrdering"
          @on-move="$emit('onMove', $event.index, $event.offset)"
          @on-move-to="$emit('onMoveTo', $event.index, $event.targetIndex)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import {onFileClick}           from "../fileClick";
import CmpFile                 from "@/components/_elements/CmpFileManager/CmpFile.vue";
import CmpFileFilter           from "@/components/_elements/CmpFileManager/CmpFileFilter.vue";
import CmpFileOrderControls    from "@/components/_elements/CmpFileManager/CmpFileOrderControls.vue";
import {filterFileEntries}     from "@/components/_elements/CmpFileManager/fileFilter";
import {canEditFile}           from "@/components/_elements/CmpFileManager/filePermissions";
import AlinaPageGlobalAnalyzer from "@/services/AlinaPageGlobalAnalyzer";

export default {
  name:       "CmpScrollVertical",
  components: {
    CmpFile: CmpFile,
    CmpFileFilter,
    CmpFileOrderControls,
  },

  props: {
    pJson: {
      type:    Array,
      default: () => [],
    },

    modeEdit: {
      type:    Boolean,
      default: false,
    },

    smartOrdering: {
      type:    Boolean,
      default: true,
    },
  },

  emits: ["onDelete", "onChange", "onMove", "onMoveTo"],

  data()
  {
    return {
      fileNameFilter: "",
    };
  },

  computed: {
    filteredFiles()
    {
      return filterFileEntries(this.pJson, this.fileNameFilter);
    },
  },

  mounted()
  {
    AlinaPageGlobalAnalyzer.AlinaAudioPlayer.addAudioEventHandlers();
  },

  updated()
  {
    AlinaPageGlobalAnalyzer.AlinaAudioPlayer.addAudioEventHandlers();
  },

  methods: {
    onFileClick,
    isCurrentUserAllowedEdit: canEditFile,

  },
};
</script>

<style scoped lang="scss">
.vertical-file-list {
  display: flex;
  flex-direction: column;
  gap: 5mm;
  width: 99%;
  margin: 0 auto;
}

.vertical-file-item {
  touch-action: manipulation;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5mm;
  width: 100%;
  padding: 3mm;
  border-radius: 30px;
  background-color: #111;
  box-shadow: inset 0 0 70px 1px #666;
}

.vertical-file-preview {
  flex: 1 1 100%;
  min-width: 0;
}

.vertical-file-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2mm;
  flex: 1 1 50mm;
  min-width: min(90vw, 50mm);
  padding-inline: 3mm;
  overflow-wrap: anywhere;
}

</style>
