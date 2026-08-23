<template>
  <div>
    <h1>Site Diary</h1>
    <!-- Form to add entries -->
    <AddEntry />

    <!-- List + filter for entries -->
    <EntryList />

    <!-- Summary view -->
    <SummaryView />
  </div>
</template>

<script>
import AddEntry from './AddEntry.vue'
import EntryList from './components/EntryList.vue'
import SummaryView from './components/SummaryView.vue'

export default {
  components: { AddEntry, EntryList, SummaryView }
}
</script>
