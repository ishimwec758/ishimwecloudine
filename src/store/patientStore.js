import { reactive } from 'vue'

export const store = reactive({
  patients: [],
  queueNumber: 100,
  isRegistered: false,

  addPatient(patient) {
    this.queueNumber++
    const newPatient = {
      id: this.queueNumber,
      name: patient.name,
      phone: patient.phone,
      queueNo: this.queueNumber
    }
    this.patients.push(newPatient)
    this.isRegistered = true
    return newPatient
  },

  resetRegistration() {
    this.isRegistered = false
  }
})