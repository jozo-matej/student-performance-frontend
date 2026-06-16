<template>
  <div>
    <h2 class="mb-1">📈 Grafikoni</h2>
    <p class="text-muted mb-4">Vizualizacija podataka iz dataseta</p>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-2 text-muted">Učitavam podatke za grafikone...</p>
    </div>

    <div v-else-if="greska" class="alert alert-danger">
      <strong>Greška:</strong> {{ greska }}
    </div>

    <template v-else-if="podaci">
      <div class="row g-4">

        <!-- distribucija ocjena -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Distribucija rezultata ispita</h6>
            <div style="position:relative; height:280px;">
              <Bar :data="distribOcjenaData" :options="opcijeBar('Broj studenata')" />
            </div>
          </div>
        </div>

        <!-- distribucija uspjeha (pie) -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Razina uspjeha studenata</h6>
            <div style="position:relative; height:280px;">
              <Doughnut :data="distribUspjehaData" :options="opcijeDoughnut" />
            </div>
          </div>
        </div>

        <!-- scatter: ucenje vs ocjena -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Sati učenja vs. Rezultat ispita</h6>
            <p class="text-muted small">200 slučajnih uzoraka</p>
            <div style="position:relative; height:280px;">
              <Scatter :data="scatterStudyData" :options="opcijeScatter('Sati učenja/dan', 'Rezultat ispita')" />
            </div>
          </div>
        </div>

        <!-- scatter: spavanje vs ocjena -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Sati spavanja vs. Rezultat ispita</h6>
            <p class="text-muted small">200 slučajnih uzoraka</p>
            <div style="position:relative; height:280px;">
              <Scatter :data="scatterSleepData" :options="opcijeScatter('Sati spavanja/dan', 'Rezultat ispita')" />
            </div>
          </div>
        </div>

        <!-- prosjek po spolu -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Prosjek ocjena po spolu</h6>
            <div style="position:relative; height:260px;">
              <Bar :data="prosjekSpolData" :options="opcijeBar('Prosječna ocjena')" />
            </div>
          </div>
        </div>

        <!-- prosjek po prehrani -->
        <div class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold mb-3">Prosjek ocjena po kvaliteti prehrane</h6>
            <div style="position:relative; height:260px;">
              <Bar :data="prosjekPrehranData" :options="opcijeBar('Prosječna ocjena')" />
            </div>
          </div>
        </div>

      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { Bar, Doughnut, Scatter } from 'vue-chartjs'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  PointElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, ArcElement, Title, Tooltip, Legend)

const podaci = ref(null)
const loading = ref(true)
const greska = ref(null)

async function dohvatiGrafove() {
  try {
    const res = await axios.get('/api/grafovi')
    podaci.value = res.data
  } catch (e) {
    greska.value = 'Ne mogu dohvatiti podatke. Provjeri je li backend pokrenut!'
  } finally {
    loading.value = false
  }
}

const distribOcjenaData = computed(() => {
  if (!podaci.value) return { labels: [], datasets: [] }
  const d = podaci.value.distribucija_ocjena
  return {
    labels: Object.keys(d),
    datasets: [{
      label: 'Broj studenata',
      data: Object.values(d),
      backgroundColor: 'rgba(54, 162, 235, 0.7)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1,
      borderRadius: 4
    }]
  }
})

const distribUspjehaData = computed(() => {
  if (!podaci.value) return { labels: [], datasets: [] }
  const d = podaci.value.distribucija_uspjeha
  return {
    labels: Object.keys(d),
    datasets: [{
      data: Object.values(d),
      backgroundColor: ['#dc3545', '#ffc107', '#198754'],
      borderWidth: 2
    }]
  }
})

const scatterStudyData = computed(() => {
  if (!podaci.value) return { datasets: [] }
  return {
    datasets: [{
      label: 'Studenti',
      data: podaci.value.scatter_study_score,
      backgroundColor: 'rgba(102, 16, 242, 0.5)',
      pointRadius: 4
    }]
  }
})

const scatterSleepData = computed(() => {
  if (!podaci.value) return { datasets: [] }
  return {
    datasets: [{
      label: 'Studenti',
      data: podaci.value.scatter_sleep_score,
      backgroundColor: 'rgba(13, 202, 240, 0.5)',
      pointRadius: 4
    }]
  }
})

const prosjekSpolData = computed(() => {
  if (!podaci.value) return { labels: [], datasets: [] }
  const d = podaci.value.prosjek_po_spolu
  return {
    labels: Object.keys(d),
    datasets: [{
      label: 'Prosječna ocjena',
      data: Object.values(d),
      backgroundColor: ['rgba(255, 99, 132, 0.7)', 'rgba(54, 162, 235, 0.7)', 'rgba(255, 206, 86, 0.7)'],
      borderWidth: 1,
      borderRadius: 4
    }]
  }
})

const prosjekPrehranData = computed(() => {
  if (!podaci.value) return { labels: [], datasets: [] }
  const d = podaci.value.prosjek_po_prehrani
  return {
    labels: Object.keys(d),
    datasets: [{
      label: 'Prosječna ocjena',
      data: Object.values(d),
      backgroundColor: ['rgba(255, 99, 132, 0.7)', 'rgba(255, 206, 86, 0.7)', 'rgba(75, 192, 192, 0.7)'],
      borderWidth: 1,
      borderRadius: 4
    }]
  }
})

const opcijeBar = (ylabel) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { beginAtZero: true, title: { display: true, text: ylabel } },
    x: { grid: { display: false } }
  }
})

const opcijeDoughnut = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom' } }
}

const opcijeScatter = (xlabel, ylabel) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { title: { display: true, text: xlabel } },
    y: { title: { display: true, text: ylabel }, min: 0, max: 105 }
  }
})

onMounted(dohvatiGrafove)
</script>
