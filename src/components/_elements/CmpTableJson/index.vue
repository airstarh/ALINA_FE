<!-- eslint-disable vue/no-v-html -->
<template>
  <div
    class="table-responsive"
  >
    <table
      class="table table-dark table-striped table-hover table-sm"
    >
      <thead
        v-if="!modeHideHeaders"
      >
        <tr>
          <th
            v-for="(header, idx) in arrHeaders"
            :key="idx"
          >
            {{ $t(header) }}
          </th>
          <th
            v-if="modeManage"
          >
            {{ $t('Management') }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in pJson"
          :key="index"
        >
          <td
            v-for="(header, idx) in arrHeaders"
            :key="idx"
          >
            <span
              v-if="isHeaderAsHtml(header)"
              class=""
              v-html="row[header]"
            ></span>
            <span
              v-else
            >{{ row[header] }}</span>
          </td>
          <td
            v-if="modeManage"
          >
            <div
              v-if="isCurrentUserAllowedEdit(row)"
            >
              <b-button
                variant="danger"
                @click="$emit('onDelete', row, index)"
              >
                {{ $t('Delete') }}
              </b-button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import CurrentUser from "@/services/CurrentUser";

export default {
  name:  "AlinaTableJson",
  props: {
    pJson: {
      default: []
    },

    showOnly: {
      default() {return []}
    },

    modeManage: {
      default: false
    },

    modeHideHeaders: {
      default: true
    }
  },

  emits: ['onDelete'],
  data()
  {
    return {
      dJson:       [],
      arrHeaders:  [],
      arrData:     [],
      CurrentUser: CurrentUser.obj(),
    }
  },

  created()
  {
    this.defineHeaders();
  },

  beforeUpdate()
  {
    this.defineHeaders();
  },

  methods: {
    defineHeaders()
    {
      if (this.showOnly.length > 0)
      {
        this.arrHeaders = this.showOnly;
      }
      else
      {
        this.arrHeaders = Object.keys(Array.isArray(this.pJson) && this.pJson.length > 0 ? this.pJson[this.pJson.length - 1] : []);
      }
    },

    isCurrentUserAllowedEdit(obj)
    {
      //ToDo: Extend
      const isOwner = CurrentUser.obj().owns(obj.owner_id);
      return isOwner;
      //return isOwner || this.CurrentUser.isAdmin() || this.CurrentUser.isModerator();
    },

    isHeaderAsHtml(header)
    {
      const arrHtmlHeaders = [
        'url',
        'img',
        'icon',
        'link',
      ];
      return arrHtmlHeaders.includes(header);
    }
  }
};
</script>

<style scoped lang="scss"></style>
