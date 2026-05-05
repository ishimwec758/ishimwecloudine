<template>
  <div class="sidebar">
    <div class="logo">
      <div class="circle">✚</div>
      <h3>Claudine Clinic</h3>
    </div>
    <button class="menu-btn">🏠 Dashboard</button>
    <button class="menu-btn">👥 Patients</button>
    <button class="menu-btn">📅 Appointment</button>
    <button class="menu-btn">⚙ Settings</button>
  </div>
</template>

<script>
export default {
  name: 'Sidebar'
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  background: #2d4a1a;
  color: white;
  padding: 20px;
  height: 100vh;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}
.circle {
  width: 50px;
  height: 50px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  color: #2d4a1a;
}
.menu-btn {
  width: 100%;
  padding: 10px;
  margin: 5px 0;
  background: #4a6e2e;
  border: none;
  color: white;
  text-align: left;
  border-radius: 5px;
  cursor: pointer;
}
</style>