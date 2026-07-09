<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-clay">
    <div class="clay-card p-4 p-md-5">
      <div class="text-center mb-4">
        <div class="clay-icon-badge mb-3">
          <i class="bi bi-music-note-beamed"></i>
        </div>
        <h2 class="text-dark fw-bold mb-1">Convertidor a MP3</h2>
        <p class="text-muted small mb-0">Pega el link y descarga tu audio en segundos</p>
      </div>

      <div class="mb-4">
        <div class="input-group clay-input-group">
          <span class="input-group-text clay-icon">
            <i class="bi bi-link-45deg"></i>
          </span>
          <input
            v-model="url"
            type="text"
            class="form-control clay-input"
            placeholder="https://..."
            @keyup.enter="handleConvert"
          >
        </div>
      </div>

      <transition name="fade" mode="out-in">
        <!-- Estado inicial: botón convertir -->
        <button
          v-if="!downloadInfo && !isLoading"
          key="convert"
          class="btn btn-clay-primary w-100 py-2 fw-semibold"
          @click="handleConvert"
          :disabled="!url"
        >
          <i class="bi bi-arrow-repeat me-2"></i>Convertir a MP3
        </button>

        <!-- Estado cargando -->
        <div v-else-if="isLoading" key="loading" class="text-center py-2">
          <div class="spinner-border spinner-clay mb-2" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="text-muted small mb-0">Convirtiendo, un momento...</p>
        </div>

        <!-- Estado listo -->
        <div v-else key="ready" class="text-center">
          <div class="clay-success-check mb-3">
            <i class="bi bi-check-circle-fill"></i>
          </div>
          <p class="text-dark fw-semibold mb-1">¡Conversión lista!</p>
          <p class="text-muted small mb-3 text-truncate">{{ downloadInfo.title }}</p>
          <a :href="downloadUrl" class="btn btn-clay-success w-100 py-2 fw-semibold">
            <i class="bi bi-download me-2"></i>Descargar ahora
          </a>
          <button class="btn btn-link text-muted btn-sm mt-2" @click="resetForm">
            <i class="bi bi-arrow-counterclockwise me-1"></i>Convertir otro
          </button>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import api from "../api";

export default {
  data() {
    return {
      url: "",
      downloadInfo: null,
      isLoading: false,
    };
  },
  computed: {
    downloadUrl() {
      return `${api.defaults.baseURL}/download/${this.downloadInfo.id}?title=${encodeURIComponent(this.downloadInfo.title)}`;
    }
  },
  methods: {
    async handleConvert() {
      if (!this.url) return;
      this.isLoading = true;
      try {
        const response = await api.post("/convert", { url: this.url });
        this.downloadInfo = response.data;
      } catch (error) {
        alert("Error al convertir: " + error.message);
      } finally {
        this.isLoading = false;
      }
    },
    resetForm() {
      this.downloadInfo = null;
      this.url = "";
    }
  }
};
</script>

<style scoped>
.bg-clay {
  background: linear-gradient(145deg, #dbeeff 0%, #e6f7f0 100%);
}

/* Tarjeta principal: fondo mate + sombra clara arriba-izq y oscura abajo-der */
.clay-card {
  background: #eef6fb;
  border-radius: 32px;
  width: 100%;
  max-width: 460px;
  box-shadow:
    -10px -10px 24px rgba(255, 255, 255, 0.9),
    12px 12px 28px rgba(70, 130, 160, 0.25);
}

.clay-icon-badge {
  width: 64px;
  height: 64px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(145deg, #4dd0c9, #2196a8);
  font-size: 1.7rem;
  color: white;
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, 0.6),
    6px 6px 16px rgba(33, 150, 168, 0.45);
}

.clay-input-group {
  border-radius: 16px;
  overflow: hidden;
  background: #eef6fb;
  box-shadow:
    inset 4px 4px 10px rgba(70, 130, 160, 0.18),
    inset -4px -4px 10px rgba(255, 255, 255, 0.9);
}

.clay-icon {
  background: transparent;
  border: none;
  color: #2196a8;
}

.clay-input {
  background: transparent;
  border: none;
  color: #212529;
  padding: 12px;
  box-shadow: none !important;
}

.clay-input:focus {
  background: transparent;
  color: #212529;
}

.clay-input::placeholder {
  color: rgba(33, 37, 41, 0.4);
}

/* Botón primario "inflado" */
.btn-clay-primary {
  background: linear-gradient(145deg, #5bc8e0, #2f9fc7);
  border: none;
  color: white;
  border-radius: 16px;
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, 0.6),
    6px 6px 16px rgba(47, 159, 199, 0.4);
  transition: all 0.2s ease;
}

.btn-clay-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, 0.7),
    8px 8px 20px rgba(47, 159, 199, 0.5);
  color: white;
}

.btn-clay-primary:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow:
    inset 4px 4px 10px rgba(20, 90, 120, 0.35),
    inset -4px -4px 10px rgba(255, 255, 255, 0.3);
}

.btn-clay-primary:disabled {
  opacity: 0.45;
}

/* Botón de descarga (verde) */
.btn-clay-success {
  background: linear-gradient(145deg, #5fd9a4, #23a874);
  border: none;
  color: white;
  border-radius: 16px;
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, 0.6),
    6px 6px 16px rgba(35, 168, 116, 0.4);
  transition: all 0.2s ease;
}

.btn-clay-success:hover {
  transform: translateY(-2px);
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, 0.7),
    8px 8px 20px rgba(35, 168, 116, 0.5);
  color: white;
}

.btn-clay-success:active {
  transform: translateY(1px);
  box-shadow:
    inset 4px 4px 10px rgba(15, 100, 70, 0.35),
    inset -4px -4px 10px rgba(255, 255, 255, 0.3);
}

.clay-success-check {
  font-size: 3.2rem;
  color: #23a874;
  filter: drop-shadow(2px 2px 4px rgba(35, 168, 116, 0.3));
}

.spinner-clay {
  color: #2f9fc7;
  width: 2.5rem;
  height: 2.5rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>