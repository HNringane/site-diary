<template>
  <div>
    <h2>Diary Entries</h2>

    <!-- Filter dropdown -->
    <label for="contractFilter">Filter by Contract:</label>
    <select id="contractFilter" v-model="selectedContract" @change="fetchEntries">
      <option value="">All</option>
      <option v-for="contract in contracts" :key="contract" :value="contract">
        {{ contract }}
      </option>
    </select>

    <!-- Entries list -->
    <ul>
      <li v-for="entry in entries" :key="entry.date + entry.author">
        <strong>{{ entry.date }}</strong> — {{ entry.contract }}  
        ({{ entry.weather }})  
        <br />
        Notes: {{ entry.notes }}  
        <br />
        Author: {{ entry.author }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      entries: [],
      contracts: [],
      selectedContract: ""
    };
  },
  methods: {
    async fetchEntries() {
      let url = "http://localhost:3000/entries";
      if (this.selectedContract) {
        url += `?contract=${this.selectedContract}`;
      }
      const res = await fetch(url);
      this.entries = await res.json();

      // Build contract list dynamically
      this.contracts = [...new Set(this.entries.map(e => e.contract))];
    }
  },
  mounted() {
    this.fetchEntries();
  }
};
</script>
