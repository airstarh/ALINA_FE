<template>
  <div
    class="container px-0"
  >
    <div
      class="row"
    >
      <div
        class="col"
      >
        <h1
          class="mt-3 mb-3"
        >
          CLI helper
          <b-button
            v-b-toggle.collapse-description
            class="m-1"
          >
            Description
          </b-button>
        </h1>
        <b-collapse
          id="collapse-description"
          class="ck-content mt-1 mb-1"
        >
          <p>This tool is attended to make editing of complex string easier</p>
        </b-collapse>
        <form
          action=""
          method="post"
          enctype="multipart/form-data"
          class="alina-form"
        >
          <div
            class="form-group mt-3"
          >
            <CmpTextarea
              v-model="singleLine"
              label="Single line"
              :labelAbove="true"
              :modeEdit="true"
              :rows="5"
              componentDisplay="block"
            />
          </div>
          <StandardButtons
            :onGo="toDetails"
            submitTxt="Parse"
          >
            <template
              #submitSuffix
            >
              <span><i
                class="bi bi-arrow-down"
              ></i></span>
            </template>
          </StandardButtons>
        </form>
        <!-- ################################################## -->

        <div
          class="row"
        >
          <div
            class="col"
          >
            <div
              class="form-group mt-3"
            >
              <CmpInput
                v-model="delimiter"
                type="text"
                :modeEdit="true"
                label="DELIMITER"
                componentDisplay="block"
                labelWidth="11vw"
                labelAlign="right"
              />
            </div>
          </div>
        </div>

        <!-- ################################################## -->
        <div
          class="bg-dark p-1 mt-3"
        >
          <StandardButtons
            :onGo="fromDetails"
            submitTxt="Un-Parse"
          >
            <template
              #submitSuffix
            >
              <span><i
                class="bi bi-arrow-up"
              ></i></span>
            </template>
          </StandardButtons>

          <!--pathnameMultiline-->
          <div
            class="form-group mt-3"
          >
            <CmpTextarea
              v-model="multiLine"
              label="Multi-line"
              :labelAbove="true"
              :modeEdit="true"
              :rows="15"
              componentDisplay="block"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- /container -->
</template>

<script>
import StandardButtons from "../components/_elements/CmpBtnYesNo.vue";
import CmpInput        from "@/components/_elements/CmpInput.vue";
import CmpTextarea     from "@/components/_elements/CmpTextarea.vue";
export default {
  name:       "CliParser",
  components: {
    StandardButtons,
    CmpInput,
    CmpTextarea,
  },

  data()
  {
    return {
      /////////////////////////////////
      //region Request
      singleLine: 'sudo cowsay "Hi, How are you"',
      multiLine:  "",
      delimiter:  " ", //SPACE
      //endregion Request
      /////////////////////////////////
    };
  },

  methods: {
    toDetails()
    {
      let variative  = this.singleLine;
      variative      = variative.split(this.delimiter);
      variative      = variative.filter(Boolean);
      variative      = variative.map(function (e)
      {
        return e.trim();
      });
      variative      = variative.join("\n");
      this.multiLine = variative;
    },

    fromDetails()
    {
      let variative   = this.multiLine;
      variative       = variative.split("\n");
      variative       = variative.filter(Boolean);
      variative       = variative.map(function (e)
      {
        return e.trim();
      });
      variative       = variative.join(this.delimiter);
      this.singleLine = variative;
    },
  },
};
</script>

<style scoped></style>
