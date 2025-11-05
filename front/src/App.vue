<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>
        <v-icon left>mdi-help-box</v-icon>
        HelpDeskPro
      </v-toolbar-title>
      
      <v-spacer></v-spacer>
      
      <v-toolbar-items>
        <v-btn 
          text 
          :to="{ name: 'Home' }"
          :class="{ 'active-route': $route.name === 'Home' }"
        >
          <v-icon left>mdi-home</v-icon>
          Inicio
        </v-btn>
        
        <v-btn 
          text 
          :to="{ name: 'Tickets' }"
          :class="{ 'active-route': $route.name === 'Tickets' }"
        >
          <v-icon left>mdi-ticket</v-icon>
          Tickets
        </v-btn>
        
        <v-btn 
          text 
          :to="{ name: 'Reportes' }"
          :class="{ 'active-route': $route.name === 'Reportes' }"
        >
          <v-icon left>mdi-chart-bar</v-icon>
          Reportes
        </v-btn>
      </v-toolbar-items>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <router-view :ticket-service="$ticketService"></router-view>
      </v-container>
    </v-main>

    <!-- Snackbar global para notificaciones -->
    <v-snackbar
      v-model="$store.state.snackbar.show"
      :color="$store.state.snackbar.color"
      :timeout="3000"
      @input="$store.dispatch('hideSnackbar')"
    >
      {{ $store.state.snackbar.message }}
      <template v-slot:action="{ attrs }">
        <v-btn
          text
          v-bind="attrs"
          @click="$store.dispatch('hideSnackbar')"
        >
          Cerrar
        </v-btn>
      </template>
    </v-snackbar>

    <v-footer color="primary" dark app>
      <v-spacer></v-spacer>
      <div>HelpDeskPro &copy; {{ new Date().getFullYear() }} - Arquitectura Hexagonal</div>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
.active-route {
  background-color: rgba(255, 255, 255, 0.1);
}
</style>