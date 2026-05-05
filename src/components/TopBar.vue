<template>
  <div class="topbar">
    <div>📡 Offline Mode</div>
    <div>{{ date }}</div>
    <div>👤 Receptionist</div>
  </div>
</template>

<script>
export default {
  name: 'TopBar',
  data() {
    return {
      date: new Date().toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.topbar {
  background: #2d4a1a;
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  border-radius: 10px;
  margin-bottom: 20px;
}
</style>