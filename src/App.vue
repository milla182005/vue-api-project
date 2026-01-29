<template>
  <div id="app">
    <UserList />
  </div>
</template>
 
<script setup>
import UserList from './components/UserList.vue'
</script>
 
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
 
#app {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding: 20px;
}
</style>
 