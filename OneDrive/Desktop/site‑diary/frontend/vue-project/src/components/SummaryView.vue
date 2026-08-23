<template>
  <div>
    <h2>Contract Summary</h2>
    <table>
      <thead>
        <tr>
          <th>Contract</th>
          <th>Entries Count</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(count, contract) in summary" :key="contract">
          <td>{{ contract }}</td>
          <td>{{ count }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      summary: {}
    };
  },
  methods: {
    async fetchSummary() {
      const res = await fetch("http://localhost:3000/summary");
      this.summary = await res.json();
    }
  },
  mounted() {
    this.fetchSummary();
  }
};
</script>

<style>
table {
  border-collapse: collapse;
  margin-top: 1rem;
}
th, td {
  border: 1px solid #ccc;
  padding: 0.5rem 1rem;
}
th {
  background-color: #f5f5f5;
}
</style>
