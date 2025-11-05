<template>
  <div>
    <v-row class="mb-6">
      <v-col cols="12">
        <v-card color="primary" dark>
          <v-card-text class="text-center">
            <v-icon size="64" class="mb-4">mdi-help-box</v-icon>
            <h1 class="text-h3 mb-2">HelpDeskPro</h1>
            <p class="text-h6">Sistema de Gestión de Tickets de Soporte</p>
            <p class="mt-4">Arquitectura Hexagonal + Vue.js + PostgreSQL</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    
    <v-row>
      <v-col cols="12" md="4">
        <v-card class="text-center" color="blue" dark>
          <v-card-text>
            <v-icon size="48">mdi-ticket-account</v-icon>
            <div class="text-h5 mt-2">Gestión de Tickets</div>
            <p>Crear, asignar y dar seguimiento a incidencias</p>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="4">
        <v-card class="text-center" color="green" dark>
          <v-card-text>
            <v-icon size="48">mdi-chart-bar</v-icon>
            <div class="text-h5 mt-2">Reportes en Tiempo Real</div>
            <p>Estadísticas y métricas del sistema</p>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="4">
        <v-card class="text-center" color="orange" dark>
          <v-card-text>
            <v-icon size="48">mdi-shield-check</v-icon>
            <div class="text-h5 mt-2">Arquitectura Hexagonal</div>
            <p>Desacoplada y mantenible</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>