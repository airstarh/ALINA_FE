<template>
  <div
    class="UserAvatar"
  >
    <div
      class="row g-0 align-items-center"
    >
      <div
        class="col"
      >
        <span
          class="text-start text-nowrap p-2 alina-user-avatar-wrapper"
          :style="{
            'border-radius': isComment ? '0 25px 25px 0' : '25px',
          }"
        >
          <span>&nbsp;</span>
          <router-link
            :to="'/auth/profile/' + userId"
            class=""
          >
            <img
              :src="emblemUrl || '/noimage.png'"
              class="a-circle"
              :style="{ width: emblemWidth }"
            />
          </router-link>
          <span>&nbsp;</span>
          <router-link
            :to="'/auth/profile/' + userId"
            class="text-light alina-user-avatar"
          >
            {{
              UtilsStr.firstName(
                userFirstName,
                userLastName,
                userId
              )
            }}
            <span>&nbsp;</span>
            {{
              UtilsStr.lastName(
                userFirstName,
                userLastName,
                userId
              )
            }}
          </router-link>
        </span>
      </div>
      <div
        class="col"
      >
        <div
          v-if="!UtilsData.empty(someDate)"
          class="text-end"
        >
          <span
            style="font-size: min(4vmin, 0.7em)"
          >{{
            UtilsDate.fromUnixToDateTime(someDate)
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import UtilsStr  from "@/Utils/UtilsStr";
import UtilsDate from "../../Utils/UtilsDate";
import UtilsData from "@/Utils/UtilsData";

export default {
  name:  "UserAvatar",
  props: {
    userId: {
      type:    [String, Number],
      default: "",
    },

    userFirstName: {
      type:    String,
      default: "",
    },

    userLastName: {
      type:    String,
      default: "",
    },

    someDate: {
      type:    [String, Number],
      default: "",
    },

    emblemUrl: {
      type:    String,
      default: "/noimage.png",
    },

    emblemWidth: {
      type:    String,
      default: "50px",
    },

    additionalInfo: {
      type:    String,
      default: "",
    },

    isComment: {
      type:    Boolean,
      default: false,
    },
  },

  data()
  {
    return {
      UtilsStr,
    };
  },

  computed: {
    UtilsData()
    {
      return UtilsData;
    },

    UtilsDate()
    {
      return UtilsDate;
    },
  },

  methods: {},
};
</script>

<style scoped lang="scss">
.alina-user-avatar-wrapper {
  background-color: #22222288;
  border-radius: 0 20px 20px 0;
}

a.alina-user-avatar,
a.alina-user-avatar:hover,
a.alina-user-avatar:focus,
a.alina-user-avatar:visited,
a.alina-user-avatar:active {
  display: inline-block;
  max-width: 24ch;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: middle;
  text-decoration: none !important;
}
</style>
