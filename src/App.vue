<template>
    <div class="app-layout">
        <Sidebar />

        <div class="main">
            <TopBar />

            <!-- Status Cards with data binding -->
            <div class="status">
                <div class="box">
                    <div class="big">{{ checkedInCount }}</div>
                    Checked in
                </div>
                <div class="box">
                    <div class="big">{{ waitingCount }}</div>
                    Waiting
                </div>
                <div class="box">
                    <div class="big">{{ store.patients.length }}</div>
                    Total Patients
                </div>
            </div>

            <!-- Conditional rendering: Show form OR queue -->
            <div v-if="!store.isRegistered">
                <CheckInForm @patient-registered="handleRegistration" />
            </div>

            <div v-else>
                <QueueList :patients="store.patients" />
                <div style="margin-top: 15px; display: flex; gap: 10px;">
                    <button @click="store.resetRegistration()">➕ New Check-in</button>
                    <button @click="clearAllData" style="background: #c62828;">🗑 Clear All Data</button>
                </div>
            </div>

            <!-- Game Guide Component -->
            <GameGuide />
        </div>
    </div>
</template>

<script>
    import { store } from './store/patientStore.js'
    import Sidebar from './components/Sidebar.vue'
    import TopBar from './components/TopBar.vue'
    import CheckInForm from './components/CheckInForm.vue'
    import QueueList from './components/QueueList.vue'
    import GameGuide from './components/GameGuide.vue'

    export default {
        components: { Sidebar, TopBar, CheckInForm, QueueList, GameGuide },
        data() {
            return {
                store
            }
        },
        computed: {
            checkedInCount() {
                return this.store.patients.filter(p => p.status?.checkedIn).length
            },
            waitingCount() {
                return this.store.patients.filter(p => p.status?.waiting).length
            }
        },
        methods: {
            handleRegistration(patientData) {
                const newPatient = store.addPatient(patientData)
                let statusText = ''
                if (patientData.status.checkedIn) statusText += '✓ Checked-in '
                if (patientData.status.waiting) statusText += '⏳ Waiting '
                
                alert(`✅ Success! ${newPatient.name} checked in!\nQueue #${newPatient.queueNo}\nStatus: ${statusText || 'Pending'}`)
            },
            clearAllData() {
                if (confirm('⚠️ Delete all patients? This cannot be undone!')) {
                    store.clearAllPatients()
                    alert('All data cleared!')
                }
            }
        },
        mounted() {
            console.log('🏥 Claudine Clinic Vue App is ready! (mounted lifecycle)')
        }
    }
</script>