<template>
  <div>
    <h3>Queue List</h3>
    <table>
      <thead>
        <tr><th>Name</th><th>Phone</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in patients" :key="p.id">
          <td>{{ p.name }}</td>
          <td>{{ p.phone }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'QueueList',
  props: ['patients']
}
</script>