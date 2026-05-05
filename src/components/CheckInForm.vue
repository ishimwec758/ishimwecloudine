<template>
  <div class="form">
    <h3>Quick Check In</h3>
    <input type="text" v-model="patient.name" placeholder="Full name">
    <input type="text" v-model="patient.phone" placeholder="Phone number">
    <br>
    <button @click="submitForm">Check In Patient</button>
    <button @click="clearForm">Clear</button>
  </div>
</template>

<script>
export default {
  name: 'CheckInForm',
  data() {
    return {
      patient: {
        name: '',
        phone: ''
      }
    }
  },
  methods: {
    submitForm() {
      if (!this.patient.name) {
        alert('Name is required')
        return
      }
      this.$emit('patient-registered', this.patient)
    },
    clearForm() {
      this.patient = { name: '', phone: '' }
    }
  }
}
</script>

<style scoped>
.form {
  background: white;
  padding: 20px;
  border-radius: 10px;
}
input {
  padding: 8px;
  margin: 8px;
  width: 250px;
}
button {
  padding: 10px 20px;
  margin: 10px;
  background: #2d4a1a;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>