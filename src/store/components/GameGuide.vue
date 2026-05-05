<template>
    <div class="game-box">
        <h3>🎮 Claudine Clinic - Digital Health Guide</h3>
        <p>🤖 <strong>NPC Virtual Assistant:</strong> "Welcome! Follow these steps to check in."</p>

        <!-- v-for: Looping through NPC messages -->
        <div v-for="(npc, index) in npcMessages" :key="index" style="margin: 8px 0;">
            💬 <strong>{{ npc.name }}:</strong> {{ npc.message }}
        </div>

        <hr style="margin: 15px 0; border-color: #5a7c3a;">

        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button @click="talkToNPC" style="background: #ff9800;">🗣️ Talk to NPC Guide</button>
            <button @click="nextPatient" style="background: #2196f3;">⏩ Next Patient (Simulate)</button>
            <button @click="resetGame" style="background: #757575;">🔄 Reset Game</button>
        </div>

        <!-- Conditional message based on game result -->
        <div v-if="gameResult" :class="gameResult.includes('✅') ? 'success' : 'error'" 
             style="margin-top: 15px; padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.2);">
            {{ gameResult }}
        </div>

        <div style="margin-top: 10px; font-size: 0.8rem; opacity: 0.8;">
            🎲 NPC Movement: {{ npcMoveCount }} movements performed
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                npcMessages: [
                    { name: "Dr. Claudine", message: "Hello! Welcome to our digital clinic system." },
                    { name: "Nurse Aisha", message: "Please fill out the check-in form above." }
                ],
                gameResult: '',
                npcMoveCount: 0
            }
        },
        methods: {
            talkToNPC() {
                // Conditional logic for success/failure
                const randomNum = Math.random()
                
                if (randomNum > 0.6) {
                    this.gameResult = "✅ Success! NPC guide says: Your check-in was smooth! Queue number assigned."
                    this.npcMessages.push({ 
                        name: "✨ System", 
                        message: "Success event triggered! Patient registered successfully." 
                    })
                } else if (randomNum > 0.3) {
                    this.gameResult = "⚠️ NPC says: Almost there! Please complete all required fields."
                    this.npcMessages.push({ 
                        name: "⚠️ NPC", 
                        message: "Reminder: Fill name, phone, and reason before submitting." 
                    })
                } else {
                    this.gameResult = "❌ Failure! NPC says: Error detected. Please clear form and try again."
                    this.npcMessages.push({ 
                        name: "❌ System", 
                        message: "Validation failed. Check your inputs." 
                    })
                }
                
                this.npcMoveCount++
            },
            
            nextPatient() {
                // Loop simulation - NPC movement
                for(let i = 0; i < 3; i++) {
                    this.npcMoveCount++
                }
                this.gameResult = "⏩ NPC moved to next patient in queue. Current queue position updated."
                this.npcMessages.push({ 
                    name: "🚶 NPC", 
                    message: `Moving to next patient... Movement #${this.npcMoveCount}` 
                })
            },
            
            resetGame() {
                this.npcMessages = [
                    { name: "Dr. Claudine", message: "Hello! Welcome to our digital clinic system." },
                    { name: "Nurse Aisha", message: "Please fill out the check-in form above." }
                ]
                this.gameResult = "🔄 Game has been reset! Start fresh."
                this.npcMoveCount = 0
            }
        }
    }
</script>

<style scoped>
.success {
    background: #4caf50 !important;
}
.error {
    background: #f44336 !important;
}
</style>