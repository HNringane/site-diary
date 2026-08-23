<template>
  <div>
    <h2>Add Diary Entry</h2>
    <form @submit.prevent="addEntry">
      <input v-model="date" type="date" required />
      <input v-model="contract" placeholder="Contract name" required />
      <input v-model="weather" placeholder="Weather" />
      <textarea v-model="notes" placeholder="Notes (max 500 chars)" maxlength="500" required></textarea>
      <input v-model="author" placeholder="Author name" required />
      <button type="submit">Add Entry</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      date: '',
      contract: '',
      weather: '',
      notes: '',
      author: ''
    }
  },
  methods: {
    async addEntry() {
      try {
        const response = await axios.post('http://localhost:3000/entries', {
          date: this.date,
          contract: this.contract,
          weather: this.weather,
          notes: this.notes,
          author: this.author
        })
        alert('Entry added!')
        console.log(response.data)
      } catch (error) {
        alert('Error: ' + error.response.data)
      }
    }
  }
}
</script>
