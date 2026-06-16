<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <RouterLink class="navbar-brand fw-bold" to="/">🎓 Student Analytics</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/" exact-active-class="active">📊 Dataset</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/grafovi" active-class="active">📈 Grafikoni</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/predikcije" active-class="active">🤖 Predikcije</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container mt-4 mb-5">
      <RouterView />
    </div>

    
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
body {
  background-color: #f5f5f5;
}
.card {
  border: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
