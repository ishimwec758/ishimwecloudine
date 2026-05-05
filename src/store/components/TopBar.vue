<template>
    <div class="topbar">
        <div>
            📡 <strong>Offline Mode</strong> (Vue Frontend)
        </div>
        <div>
            📅 {{ formattedDate }} | 🕐 {{ currentTime }}
        </div>
        <div>
            👤 <strong>Dr. Claudine</strong>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                currentTime: '',
                formattedDate: ''
            }
        },
        methods: {
            updateDateTime() {
                const now = new Date()
                this.formattedDate = now.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                })
                this.currentTime = now.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                })
            }
        },
        mounted() {
            this.updateDateTime()
            setInterval(() => this.updateDateTime(), 60000)
        }
    }
</script>