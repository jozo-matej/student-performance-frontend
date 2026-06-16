<template>
  <div>
    <h2 class="mb-1">📊 O datasetu</h2>
    <p class="text-muted mb-4">Pregled podataka o navikama i rezultatima studenata</p>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-2 text-muted">Učitavam podatke...</p>
    </div>

    <div v-else-if="greska" class="alert alert-danger">
      <strong>Greška:</strong> {{ greska }}<br>
      <small>Provjeri je li backend pokrenut na portu 5000.</small>
    </div>

    <template v-else-if="info">
      <!-- osnovne info kartice -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="card text-center p-3">
            <div class="fs-1 fw-bold text-primary">{{ info.broj_redaka }}</div>
            <div class="text-muted small">studenata</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card text-center p-3">
            <div class="fs-1 fw-bold text-success">{{ info.broj_kolona }}</div>
            <div class="text-muted small">kolona</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card text-center p-3">
            <div class="fs-1 fw-bold text-warning">{{ info.null_vrijednosti }}</div>
            <div class="text-muted small">null (popunjeno)</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card text-center p-3">
            <div class="fs-1 fw-bold text-info">{{ info.statistike.exam_score.prosjek }}</div>
            <div class="text-muted small">prosj. ocjena</div>
          </div>
        </div>
      </div>

      <!-- opis dataseta -->
      <div class="card mb-4 p-4">
        <h5 class="fw-bold">{{ info.naziv }}</h5>
        <p class="text-muted">{{ info.opis }}</p>
        <div class="row g-2 mt-1">
          <div class="col-md-6">
            <div class="bg-light rounded p-2">
              <strong>Ciljna varijabla (regresija):</strong><br>
              <span class="badge bg-primary">{{ info.ciljna_reg }}</span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="bg-light rounded p-2">
              <strong>Ciljna varijabla (klasifikacija):</strong><br>
              <span class="badge bg-success">{{ info.ciljna_clf }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- popis kolona -->
      <div class="card mb-4">
        <div class="card-header fw-bold">Važne kolone dataseta</div>
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead class="table-light">
              <tr>
                <th>Kolona</th>
                <th>Tip</th>
                <th>Opis</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="k in info.kolone" :key="k.ime">
                <td><code>{{ k.ime }}</code></td>
                <td>
                  <span class="badge" :class="k.tip === 'Kategorijski' ? 'bg-warning text-dark' : 'bg-primary'">
                    {{ k.tip }}
                  </span>
                </td>
                <td class="text-muted">{{ k.opis }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- statistike i distribucija -->
      <div class="row g-4">
        <div class="col-md-6">
          <div class="card p-4">
            <h6 class="fw-bold mb-3">Statistike exam_score</h6>
            <table class="table table-sm">
              <tbody>
                <tr><td>Minimum</td><td><strong>{{ info.statistike.exam_score.min }}</strong></td></tr>
                <tr><td>Maximum</td><td><strong>{{ info.statistike.exam_score.max }}</strong></td></tr>
                <tr><td>Prosjek</td><td><strong>{{ info.statistike.exam_score.prosjek }}</strong></td></tr>
                <tr><td>Std. devijacija</td><td><strong>{{ info.statistike.exam_score.std }}</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card p-4">
            <h6 class="fw-bold mb-3">Distribucija razine uspjeha</h6>
            <div v-for="(broj, razina) in info.distribucija_uspjeha" :key="razina" class="mb-3">
              <div class="d-flex justify-content-between">
                <span class="badge" :class="badgeClass(razina)">{{ razina }}</span>
                <strong>{{ broj }} studenata</strong>
              </div>
              <div class="progress mt-1" style="height: 8px;">
                <div class="progress-bar"
                  :class="barClass(razina)"
                  :style="`width: ${(broj / info.broj_redaka * 100).toFixed(1)}%`">
                </div>
              </div>
              <small class="text-muted">{{ (broj / info.broj_redaka * 100).toFixed(1) }}%</small>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const info = ref(null)
const loading = ref(true)
const greska = ref(null)

async function dohvatiInfo() {
  try {
    const res = await axios.get('/api/info')
    info.value = res.data
  } catch (e) {
    greska.value = 'Ne mogu se spojiti na backend. Provjeri da li je Flask server pokrenut!'
  } finally {
    loading.value = false
  }
}

function badgeClass(razina) {
  if (razina === 'Visok') return 'bg-success'
  if (razina === 'Srednji') return 'bg-warning text-dark'
  return 'bg-danger'
}

function barClass(razina) {
  if (razina === 'Visok') return 'bg-success'
  if (razina === 'Srednji') return 'bg-warning'
  return 'bg-danger'
}

onMounted(dohvatiInfo)
</script>
