<template>
  <v-data-table
    :headers="headers"
    :items="chemicals"
    :items-per-page="6"
    :multi-sort="true"
    class="elevation-1"
    @click:row="selectRow"
  ></v-data-table>
</template>

<script>
export default {
  name: "ChemicalsTable",
  props: {
    chemicals: {
      type: Array,
      required: true
    }
  },
  data: () => ({
    headers: [
      {
        text: "Chemical",
        align: "start",
        sortable: true,
        value: "name"
      },
      { text: "Amount (ppm)", value: "value" },
      { text: "Min (ppm)", value: "min" },
      { text: "Max (ppm)", value: "max" },
      { text: "Description", value: "description" }
    ]
  }),
  methods: {
    selectRow(event) {
      const chemical = {
        name: event.name,
        amount: event.amount
      };

      this.$emit("select-chemical", chemical);
    }
  }
};
</script>

<style lang="scss" scoped></style>
