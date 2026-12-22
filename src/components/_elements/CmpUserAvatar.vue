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
            'border-radius': isComment ? '0 25px 25px 0' : null,
          }"
        >
          <span>&nbsp;</span>
          <router-link
            :to="'/auth/profile/' + userId"
            class=""
          >
            <img
              :src="avatarSrc || '/noimage.png'"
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
import CurrentUser from "../../services/CurrentUser";
import UtilsStr    from "@/Utils/UtilsStr";
import UtilsDate   from "../../Utils/UtilsDate";
import UtilsData   from "@/Utils/UtilsData";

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
    avatarSrc()
    {
      return CurrentUser.emblemUrl(this.emblemUrl);
    },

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
