<template>
    <div class="form">
        <h3>🏥 Quick Patient Check-in</h3>
        
        <!-- Two-way binding with v-model -->
        <input type="text" v-model="patient.name" placeholder="Full name *">
        <input type="tel" v-model="patient.phone" placeholder="Phone number *">
        
        <br>
        
        <input type="date" v-model="patient.date">
        
        <select v-model="patient.gender">
            <option disabled value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
        </select>
        
        <br>
        
        <select v-model="patient.reason">
            <option disabled value="">Select Reason</option>
            <option>Consultation</option>
            <option>Checkup</option>
            <option>Emergency</option>
            <option>Follow-up</option>
        </select>

        <hr>

        <!-- Array of symptoms with v-for loop -->
        <div><strong>🤒 Symptoms (select all that apply):</strong></div>
        <div class="symptom-group">
            <label v-for="symptom in symptomOptions" :key="symptom">
                <input type="checkbox" :value="symptom" v-model="patient.symptoms">
                {{ symptom }}
            </label>
        </div>

        <hr>

        <!-- Status checkboxes -->
        <div class="status-checkboxes">
            <label>
                <input type="checkbox" v-model="patient.status.checkedIn"> ✅ Checked in
            </label>
            <label>
                <input type="checkbox" v-model="patient.status.waiting"> ⏳ Waiting
            </label>
            <label>
                <input type="checkbox" v-model="patient.status.pending"> 📋 Pending
            </label>
        </div>

        <div class="buttons">
            <button @click="submitForm" style="background: #2e7d32;">✅ Check In Patient</button>
            <button @click="clearForm" style="background: #757575;">🗑 Clear Form</button>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                patient: {
                    name: '',
                    phone: '',
                    date: '',
                    gender: '',
                    reason: '',
                    symptoms: [],
                    status: { checkedIn: false, waiting: false, pending: false }
                },
                symptomOptions: ['🤒 Fever', '😷 Cough', '🤕 Headache', '😴 Fatigue', '🤢 Nausea', '🦷 Toothache']
            }
        },
        methods: {
            submitForm() {
                // Conditional validation
                if (!this.patient.name || this.patient.name.trim() === '') {
                    alert('❌ Failure: Patient name is required!')
                    return
                }
                
                if (!this.patient.phone || this.patient.phone.length < 8) {
                    alert('❌ Failure: Valid phone number is required (minimum 8 digits)!')
                    return
                }
                
                if (!this.patient.reason) {
                    alert('❌ Failure: Please select a reason for visit!')
                    return
                }

                // Success - emit event
                this.$emit('patient-registered', { ...this.patient })
                
                // Auto clear after submit (optional)
                // this.clearForm()
            },
            
            clearForm() {
                this.patient = {
                    name: '',
                    phone: '',
                    date: '',
                    gender: '',
                    reason: '',
                    symptoms: [],
                    status: { checkedIn: false, waiting: false, pending: false }
                }
                alert('🧹 Form has been cleared!')
            }
        }
    }
</script>