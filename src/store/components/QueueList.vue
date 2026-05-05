<template>
    <div>
        <h3>📋 Current Patient Queue ({{ patients.length }} total)</h3>
        
        <!-- v-for: Looping through patients array to display table -->
        <table v-if="patients.length > 0">
            <thead>
                <tr>
                    <th>#Queue</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Date</th>
                    <th>Gender</th>
                    <th>Reason</th>
                    <th>Symptoms</th>
                    <th>Status</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="patient in patients" :key="patient.id">
                    <td><strong>#{{ patient.queueNo }}</strong></td>
                    <td>{{ patient.name }}</td>
                    <td>{{ patient.phone }}</td>
                    <td>{{ patient.date }}</td>
                    <td>{{ patient.gender || '—' }}</td>
                    <td>{{ patient.reason }}</td>
                    <td>
                        <span v-for="(sym, idx) in patient.symptoms" :key="idx">
                            {{ sym }}{{ idx < patient.symptoms.length - 1 ? ', ' : '' }}
                        </span>
                        <span v-if="!patient.symptoms.length">—</span>
                    </td>
                    <td>
                        <span v-if="patient.status.checkedIn" style="color: #2e7d32;">✅ Checked in</span>
                        <span v-if="patient.status.waiting" style="color: #ff9800;">⏳ Waiting</span>
                        <span v-if="patient.status.pending" style="color: #757575;">📋 Pending</span>
                    </td>
                    <td>{{ patient.registeredAt }}</td>
                </tr>
            </tbody>
        </table>
        
        <div v-else style="text-align: center; padding: 40px; background: white; border-radius: 12px;">
            🏥 No patients in queue yet. Use the form above to check in!
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            patients: {
                type: Array,
                required: true,
                default: () => []
            }
        }
    }
</script>