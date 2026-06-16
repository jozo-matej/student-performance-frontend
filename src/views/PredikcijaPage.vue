<template>
  <div>
    <h2 class="mb-1">🤖 Predikcije</h2>
    <p class="text-muted mb-4">Unesi navike studenta i dobij procjenu rezultata ispita i razine uspjeha</p>

    <div class="row g-4">
      <!-- forma -->
      <div class="col-lg-6">
        <div class="card p-4">
          <h5 class="fw-bold mb-3">Unos podataka</h5>

          <!-- upozorenje za ukupne sate -->
          <div v-if="upozorenjeVrijeme" class="alert alert-warning py-2">
            <small><strong>⚠️ Pazi!</strong> {{ upozorenjeVrijeme }}</small>
          </div>

          <form @submit.prevent="pokrniPredikciju">

            <h6 class="text-muted mt-2 mb-2 border-bottom pb-1">Numerički podaci</h6>

            <div class="row g-2">
              <div class="col-6">
                <label class="form-label small fw-semibold">Dob (godina)</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.age"
                  min="16" max="40" step="1" required placeholder="npr. 21" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Pohađanje nastave (%)</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.attendance_percentage"
                  min="0" max="100" step="0.1" required placeholder="npr. 85" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Sati učenja/dan</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.study_hours_per_day"
                  min="0" max="24" step="0.1" required placeholder="npr. 4.5" @input="provjeriSate" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Sati spavanja/dan</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.sleep_hours"
                  min="0" max="24" step="0.1" required placeholder="npr. 7.0" @input="provjeriSate" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Sati društv. mreža/dan</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.social_media_hours"
                  min="0" max="24" step="0.1" required placeholder="npr. 2.5" @input="provjeriSate" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Sati Netflixa/dan</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.netflix_hours"
                  min="0" max="24" step="0.1" required placeholder="npr. 1.5" @input="provjeriSate" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Tjelovježba (dana/tjed.)</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.exercise_frequency"
                  min="0" max="7" step="1" required placeholder="npr. 3" />
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Mentalno zdravlje (1-10)</label>
                <input type="number" class="form-control form-control-sm" v-model.number="forma.mental_health_rating"
                  min="1" max="10" step="1" required placeholder="npr. 7" />
              </div>
            </div>

            <h6 class="text-muted mt-3 mb-2 border-bottom pb-1">Kategorijski podaci</h6>

            <div class="row g-2">
              <div class="col-6">
                <label class="form-label small fw-semibold">Spol</label>
                <select class="form-select form-select-sm" v-model="forma.gender" required>
                  <option value="">-- Odaberi --</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Honorarni posao</label>
                <select class="form-select form-select-sm" v-model="forma.part_time_job" required>
                  <option value="">-- Odaberi --</option>
                  <option value="No">Ne</option>
                  <option value="Yes">Da</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Kvaliteta prehrane</label>
                <select class="form-select form-select-sm" v-model="forma.diet_quality" required>
                  <option value="">-- Odaberi --</option>
                  <option value="Poor">Loša</option>
                  <option value="Fair">Srednja</option>
                  <option value="Good">Dobra</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Obrazovanje roditelja</label>
                <select class="form-select form-select-sm" v-model="forma.parental_education_level" required>
                  <option value="">-- Odaberi --</option>
                  <option value="High School">Srednja škola</option>
                  <option value="Bachelor">Prvostupnik</option>
                  <option value="Master">Magistar</option>
                  <option value="Unknown">Nepoznato</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Kvaliteta interneta</label>
                <select class="form-select form-select-sm" v-model="forma.internet_quality" required>
                  <option value="">-- Odaberi --</option>
                  <option value="Poor">Loša</option>
                  <option value="Average">Srednja</option>
                  <option value="Good">Dobra</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Izvannastavne aktivnosti</label>
                <select class="form-select form-select-sm" v-model="forma.extracurricular_participation" required>
                  <option value="">-- Odaberi --</option>
                  <option value="No">Ne</option>
                  <option value="Yes">Da</option>
                </select>
              </div>
            </div>

            <div class="d-flex gap-2 mt-4">
              <button type="submit" class="btn btn-primary" :disabled="saljem || !!upozorenjeVrijeme">
                <span v-if="saljem" class="spinner-border spinner-border-sm me-2"></span>
                {{ saljem ? 'Predviđam...' : '🔮 Pokreni predikciju' }}
              </button>
              <button type="button" class="btn btn-outline-secondary" @click="ucitajPrimjer">
                📋 Primjer
              </button>
              <button type="button" class="btn btn-outline-danger" @click="ocistiFormu">
                🗑 Poništi
              </button>
            </div>

          </form>
        </div>
      </div>

      <!-- rezultati -->
      <div class="col-lg-6">
        <div v-if="!regRez && !clfRez && !backendGreska" class="card p-4 text-center text-muted" style="min-height: 200px; display:flex; align-items:center; justify-content:center;">
          <div>
            <div style="font-size: 3rem;">🤖</div>
            <p class="mt-2">Ovdje će se prikazati rezultati predikcije</p>
          </div>
        </div>

        <div v-if="backendGreska" class="alert alert-danger">
          <strong>Greška od backenda:</strong><br>
          {{ backendGreska }}
        </div>

        <template v-if="regRez || clfRez">
          <!-- regresija -->
          <div v-if="regRez" class="card p-4 mb-3" style="border-left: 4px solid #0d6efd;">
            <div class="text-muted small fw-semibold text-uppercase mb-1">Regresija — Procjena ocjene</div>
            <div class="display-4 fw-bold text-primary">{{ regRez.predikcija_ocjene }}</div>
            <div class="text-muted">/ 100 bodova</div>
            <div class="mt-2">
              <span class="badge fs-6" :class="ocjenaBadge(regRez.predikcija_ocjene)">{{ regRez.opis }}</span>
            </div>
            <!-- progress bar ocjene -->
            <div class="progress mt-3" style="height: 10px;">
              <div class="progress-bar bg-primary" :style="`width: ${regRez.predikcija_ocjene}%`"></div>
            </div>
            <small class="text-muted">{{ regRez.napomena }}</small>
          </div>

          <!-- klasifikacija -->
          <div v-if="clfRez" class="card p-4 mb-3" style="border-left: 4px solid #198754;">
            <div class="text-muted small fw-semibold text-uppercase mb-1">Klasifikacija — Razina uspjeha</div>
            <div class="display-4 fw-bold" :class="razinaBoja(clfRez.razina_uspjeha)">
              {{ clfRez.razina_uspjeha }}
            </div>
            <div class="text-muted">Pouzdanost modela: <strong>{{ clfRez.povjerenje_posto }}%</strong></div>

            <!-- vjerovatnosti po klasi -->
            <div class="mt-3">
              <div v-for="(vjero, klasa) in clfRez.sve_vjerovatnosti" :key="klasa" class="mb-2">
                <div class="d-flex justify-content-between">
                  <span class="badge" :class="razinaBadge(klasa)">{{ klasa }}</span>
                  <small>{{ vjero }}%</small>
                </div>
                <div class="progress" style="height: 6px;">
                  <div class="progress-bar" :class="razinaBadge(klasa).replace('bg-','bg-')"
                    :style="`width: ${vjero}%`"></div>
                </div>
              </div>
            </div>

            <div v-if="clfRez.savjet" class="alert alert-info py-2 mt-3 mb-0">
              <small>💬 {{ clfRez.savjet }}</small>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

const forma = ref({
  age: '',
  study_hours_per_day: '',
  social_media_hours: '',
  netflix_hours: '',
  sleep_hours: '',
  attendance_percentage: '',
  exercise_frequency: '',
  mental_health_rating: '',
  gender: '',
  part_time_job: '',
  diet_quality: '',
  parental_education_level: '',
  internet_quality: '',
  extracurricular_participation: ''
})

const saljem = ref(false)
const backendGreska = ref(null)
const regRez = ref(null)
const clfRez = ref(null)
const upozorenjeVrijeme = ref(null)

// provjera da ukupni sati ne prelaze 24h
function provjeriSate() {
  const study = parseFloat(forma.value.study_hours_per_day) || 0
  const social = parseFloat(forma.value.social_media_hours) || 0
  const netflix = parseFloat(forma.value.netflix_hours) || 0
  const sleep = parseFloat(forma.value.sleep_hours) || 0
  const ukupno = study + social + netflix + sleep
  if (ukupno > 24) {
    upozorenjeVrijeme.value = `Učenje (${study}h) + Drušv. mreže (${social}h) + Netflix (${netflix}h) + Spavanje (${sleep}h) = ${ukupno.toFixed(1)}h — ne može biti više od 24h!`
  } else {
    upozorenjeVrijeme.value = null
  }
}

function ucitajPrimjer() {
  forma.value = {
    age: 21,
    study_hours_per_day: 5.0,
    social_media_hours: 2.0,
    netflix_hours: 1.5,
    sleep_hours: 7.0,
    attendance_percentage: 88,
    exercise_frequency: 3,
    mental_health_rating: 7,
    gender: 'Male',
    part_time_job: 'No',
    diet_quality: 'Good',
    parental_education_level: 'Bachelor',
    internet_quality: 'Good',
    extracurricular_participation: 'Yes'
  }
  provjeriSate()
}

function ocistiFormu() {
  for (const k in forma.value) forma.value[k] = ''
  regRez.value = null
  clfRez.value = null
  backendGreska.value = null
  upozorenjeVrijeme.value = null
}

async function pokrniPredikciju() {
  if (upozorenjeVrijeme.value) return

  saljem.value = true
  backendGreska.value = null
  regRez.value = null
  clfRez.value = null

  try {
    const [r1, r2] = await Promise.all([
      axios.post('/api/predikcija/regresija', forma.value),
      axios.post('/api/predikcija/klasifikacija', forma.value)
    ])
    regRez.value = r1.data
    clfRez.value = r2.data
  } catch (e) {
    const msg = e.response?.data?.greska || e.message
    const detalji = e.response?.data?.detalji
    backendGreska.value = detalji ? `${msg}: ${detalji.join(', ')}` : msg
  } finally {
    saljem.value = false
  }
}

function ocjenaBadge(ocjena) {
  if (ocjena >= 90) return 'bg-success'
  if (ocjena >= 75) return 'bg-primary'
  if (ocjena >= 55) return 'bg-warning text-dark'
  return 'bg-danger'
}

function razinaBoja(razina) {
  if (razina === 'Visok') return 'text-success'
  if (razina === 'Srednji') return 'text-warning'
  return 'text-danger'
}

function razinaBadge(razina) {
  if (razina === 'Visok') return 'bg-success'
  if (razina === 'Srednji') return 'bg-warning text-dark'
  return 'bg-danger'
}
</script>
