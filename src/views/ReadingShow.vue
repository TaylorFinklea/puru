<template>
  <v-container>
    <v-card>
      <div class="d-flex justify-space-between">
        <!-- Title -->
        <v-card-title class="d-flex headline">
          {{ reading.pool.name }}
        </v-card-title>
        <!-- Card Actions -->
        <v-card-actions class="d-flex">
          <!-- Delete -->
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn v-on="on" class="mr-4" @click.stop="confirmDelete = true">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </template>
            <!-- Tooltip Text -->
            <span>Delete Reading</span>
          </v-tooltip>
          <!-- Delete Dialog -->
          <v-dialog v-model="confirmDelete" max-width="300">
            <v-card>
              <v-card-title class="headline">Delete Reading?</v-card-title>
              <v-card-text>
                Are you sure that you want to delete reading that occured on
                {{ reading.date }}?
              </v-card-text>
              <v-card-actions>
                <!-- NO -->
                <v-btn color="info" @click="confirmDelete = false">NO</v-btn>

                <v-spacer></v-spacer>

                <!-- YES -->
                <v-btn color="error" @click="deleteReading">YES</v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>

          <!-- Edit -->
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-edit',
                  params: { objectId: $route.params.objectId },
                }"
                class="mr-4"
              >
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
            </template>
            <!-- Tooltip Text -->
            <span>Edit Reading</span>
          </v-tooltip>

          <!-- Report -->
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-report',
                  params: { reading: reading },
                }"
              >
                <v-icon>mdi-file</v-icon>
              </v-btn>
            </template>
            <!-- Tooltip Text -->
            <span>Report</span>
          </v-tooltip>
        </v-card-actions>
      </div>

      <!-- Date -->
      <v-card-title class="title py-0">{{ formattedDate }}</v-card-title>
      <!-- Temperature -->
      <v-card-text class="subtitle-1" v-if="reading.temperature"
        >Temperature {{ reading.temperature }}°F</v-card-text
      >
      <!-- LSI -->
      <LsiReport v-if="reading.lsi.value" :value="reading.lsi.value" />

      <!-- ChemicalsTable -->
      <ChemicalsTable :chemicals="reading.values" :readonly="true" />

      <v-card-text class="mx-4" v-if="reading.notes">
        <v-icon>mdi-pencil</v-icon>
        {{ reading.notes }}
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import ChemicalsTable from "@/components/ChemicalsTable.vue"
import LsiReport from "@/components/LsiReport.vue"
import moment from "moment"

// @group Views
// Shows the selected reading, with all of it's values.
// Buttons for editing, deleting or viewing report.
// `Vuex Store - None`
export default {
  name: "ReadingShow",
  props: {
    // Reading to show.
    reading: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      // @vuese
      // Dialog box to confirm deletion of reading
      confirmDelete: false,
    }
  },
  components: {
    ChemicalsTable,
    LsiReport,
  },
  computed: {
    // @vuese
    // Returns date in human readable
    formattedDate() {
      return moment(this.reading.date).format("ddd, MMM Do YYYY")
    },
  },
  methods: {
    // @vuese
    // Delete the current reading from the backend, then go to home screen.
    deleteReading() {
      this.$store.dispatch("pool/deletePoolReading", this.reading)
      this.$router.push("/")
    },
  },
}
</script>
