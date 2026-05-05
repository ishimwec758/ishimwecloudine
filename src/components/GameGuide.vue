<template>
  <div class="game-box">
    <h3>🎮 Game Guide</h3>
    <button @click="playGame">Play</button>
    <p>{{ result }}</p>
  </div>
</template>

<script>
export default {
  name: 'GameGuide',
  data() {
    return {
      result: ''
    }
  },
  methods: {
    playGame() {
      this.result = Math.random() > 0.5 ? '✅ Success!' : '❌ Failure!'
    }
  }
}
</script>