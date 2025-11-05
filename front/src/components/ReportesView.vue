<template>
  <div>
    <v-card>
      <v-card-title class="primary white--text">
        <v-icon left>mdi-chart-bar</v-icon>
        Reportes y Estadísticas
      </v-card-title>
      
      <v-card-text class="pt-4">
        <div v-if="cargando" class="text-center py-8">
          <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
          <div class="mt-4">Generando reporte...</div>
        </div>
        
        <div v-else>
          <!-- Resumen General -->
          <v-row class="mb-6">
            <v-col cols="12" md="3">
              <v-card color="blue" dark>
                <v-card-text class="text-center">
                  <div class="text-h4">{{ reporte.total }}</div>
                  <div>Total de Tickets</div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
          
          <!-- Por Estado -->
          <v-row class="mb-6">
            <v-col cols="12">
              <v-card>
                <v-card-title>Tickets por Estado</v-card-title>
                <v-card-text>
                  <v-simple-table>
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th>Estado</th>
                          <th>Cantidad</th>
                          <th>Porcentaje</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in reporte.porEstado" :key="item.estado">
                          <td>{{ item.estado }}</td>
                          <td>{{ item.cantidad }}</td>
                          <td>{{ ((item.cantidad / reporte.total) * 100).toFixed(1) }}%</td>
                        </tr>
                      </tbody>
                    </template>
                  </v-simple-table>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
          
          <!-- Por Prioridad -->
          <v-row class="mb-6">
            <v-col cols="12">
              <v-card>
                <v-card-title>Tickets por Prioridad</v-card-title>
                <v-card-text>
                  <v-simple-table>
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th>Prioridad</th>
                          <th>Cantidad</th>
                          <th>Porcentaje</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in reporte.porPrioridad" :key="item.prioridad">
                          <td>{{ item.prioridad }}</td>
                          <td>{{ item.cantidad }}</td>
                          <td>{{ ((item.cantidad / reporte.total) * 100).toFixed(1) }}%</td>
                        </tr>
                      </tbody>
                    </template>
                  </v-simple-table>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
          
          <!-- Por Técnico -->
          <v-row>
            <v-col cols="12">
              <v-card>
                <v-card-title>Tickets por Técnico</v-card-title>
                <v-card-text>
                  <v-simple-table>
                    <template v-slot:default>
                      <thead>
                        <tr>
                          <th>Técnico</th>
                          <th>Cantidad</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="item in reporte.porTecnico" :key="item.tecnico_asignado">
                          <td>{{ item.tecnico_asignado }}</td>
                          <td>{{ item.cantidad }}</td>
                        </tr>
                      </tbody>
                    </template>
                  </v-simple-table>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </div>
      </v-card-text>
      
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="primary" @click="generarReporte" :loading="cargando">
          <v-icon left>mdi-refresh</v-icon>
          Actualizar Reporte
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>

<script>
export default {
  name: 'ReportesView',
  props: {
    ticketService: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      cargando: false,
      reporte: {
        porEstado: [],
        porPrioridad: [],
        porTecnico: [],
        total: 0
      }
    }
  },
  async mounted() {
    await this.generarReporte();
  },
  methods: {
    async generarReporte() {
      this.cargando = true;
      try {
        this.reporte = await this.ticketService.generarReporteEstadisticas();
      } catch (error) {
        this.$store.dispatch('showError', error.message);
      } finally {
        this.cargando = false;
      }
    }
  }
}
</script>