<template>
    <div class="sidebar">
        <div class="logo">
            <div class="circle">✚</div>
            <h3>Claudine<br>Clinic</h3>
        </div>

        <!-- v-for: Looping through menu items -->
        <button 
            v-for="item in menuItems" 
            :key="item.name" 
            class="menu-btn"
            @click="handleMenuClick(item.name)"
        >
            {{ item.icon }} {{ item.name }}
        </button>

        <hr style="margin: 15px 0; border-color: #5a7c3a;">

        <button class="menu-btn" @click="syncOffline">
            🔄 Sync (Offline)
        </button>

        <div style="margin-top: 30px; font-size: 0.8rem; text-align: center; opacity: 0.7;">
            v1.0 | Vue 3
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                // Array of menu items for looping
                menuItems: [
                    { name: 'Dashboard', icon: '🏠', action: 'dashboard' },
                    { name: 'Patients', icon: '👥', action: 'patients' },
                    { name: 'Appointment', icon: '📅', action: 'appointment' },
                    { name: 'Settings', icon: '⚙️', action: 'settings' }
                ]
            }
        },
        methods: {
            handleMenuClick(menuName) {
                alert(`📍 Navigation: ${menuName} section (Demo mode)`)
            },
            syncOffline() {
                alert('🔄 Offline sync completed!\nAll data saved locally in memory.')
            }
        }
    }
</script>