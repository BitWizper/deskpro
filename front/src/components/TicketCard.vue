<template>
  <v-card class="mb-4" :class="{'elevation-4': !expandido, 'elevation-8': expandido}">
    <v-card-title class="py-3">
      <v-icon :color="ticket.colorEstado" left>{{ ticket.iconoEstado }}</v-icon>
      Ticket #{{ ticket.id.substring(0, 8) }}
      
      <v-spacer></v-spacer>
      
      <v-chip small :color="ticket.colorPrioridad" dark class="mr-2">
        {{ ticket.prioridad }}
      </v-chip>
      
      <v-btn icon small @click="expandido = !expandido">
        <v-icon>{{ expandido ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
      </v-btn>
    </v-card-title>
    
    <v-card-text class="pb-0">
      <v-row>
        <v-col cols="12" md="6">
          <div class="text-subtitle-1 font-weight-bold">Usuario:</div>
          <div class="text-body-1">{{ ticket.usuario }}</div>
        </v-col>
        
        <v-col cols="12" md="6">
          <div class="text-subtitle-1 font-weight-bold">Técnico:</div>
          <div class="text-body-1">
            {{ ticket.tecnicoAsignado || 'Sin asignar' }}
          </div>
        </v-col>
        
        <v-col cols="12">
          <div class="text-subtitle-1 font-weight-bold">Descripción:</div>
          <div class="text-body-1">{{ ticket.descripcion }}</div>
        </v-col>
      </v-row>
      
      <v-expand-transition>
        <div v-if="expandido">
          <v-divider class="my-4"></v-divider>
          
          <v-row>
            <v-col cols="12" md="6">
              <div class="text-caption text--secondary">Creado:</div>
              <div class="text-body-2">{{ formatFecha(ticket.fechaCreacion) }}</div>
            </v-col>
            
            <v-col cols="12" md="6">
              <div class="text-caption text--secondary">Actualizado:</div>
              <div class="text-body-2">{{ formatFecha(ticket.fechaActualizacion) }}</div>
            </v-col>
          </v-row>
        </div>
      </v-expand-transition>
    </v-card-text>
    
    <v-card-actions>
      <v-spacer></v-spacer>
      
      <!-- Asignar Técnico -->
      <v-btn 
        small 
        color="blue" 
        text 
        @click="mostrarDialogoTecnico = true"
        :disabled="!ticket.puedeAsignarTecnico()"
      >
        <v-icon small left>mdi-account-hard-hat</v-icon>
        Asignar Técnico
      </v-btn>
      
      <!-- Cambiar Estado -->
      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn 
            small 
            color="orange" 
            text 
            v-bind="attrs"
            v-on="on"
            :disabled="!ticket.puedeCambiarEstado()"
          >
            <v-icon small left>mdi-state-machine</v-icon>
            Cambiar Estado
          </v-btn>
        </template>
        <v-list>
          <v-list-item
            v-for="estado in estados"
            :key="estado.value"
            @click="cambiarEstado(estado.value)"
          >
            <v-list-item-title>{{ estado.text }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      
      <!-- Eliminar -->
      <v-btn 
        small 
        color="red" 
        text 
        @click="eliminarTicket"
      >
        <v-icon small left>mdi-delete</v-icon>
        Eliminar
      </v-btn>
    </v-card-actions>
    
    <!-- Diálogo para asignar técnico -->
    <v-dialog v-model="mostrarDialogoTecnico" max-width="400">
      <v-card>
        <v-card-title>Asignar Técnico</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="nuevoTecnico"
            label="Nombre del técnico"
            outlined
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="mostrarDialogoTecnico = false">Cancelar</v-btn>
          <v-btn color="primary" @click="asignarTecnico">Asignar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script>
export default {
  name: 'TicketCard',
  props: {
    ticket: {
      type: Object,
      required: true
    },
    ticketService: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      expandido: false,
      mostrarDialogoTecnico: false,
      nuevoTecnico: '',
      estados: [
        { text: 'Abierto', value: 'Abierto' },
        { text: 'En Progreso', value: 'En Progreso' },
        { text: 'En Espera', value: 'En Espera' },
        { text: 'Resuelto', value: 'Resuelto' },
        { text: 'Cerrado', value: 'Cerrado' }
      ]
    }
  },
  methods: {
    formatFecha(fecha) {
      return new Date(fecha).toLocaleString('es-ES');
    },
    
    async asignarTecnico() {
      try {
        await this.ticketService.asignarTecnico(this.ticket.id, this.nuevoTecnico);
        this.$emit('ticket-actualizado');
        this.mostrarDialogoTecnico = false;
        this.nuevoTecnico = '';
        this.$store.dispatch('showSuccess', 'Técnico asignado exitosamente');
      } catch (error) {
        this.$store.dispatch('showError', error.message);
      }
    },
    
    async cambiarEstado(nuevoEstado) {
      try {
        await this.ticketService.cambiarEstado(this.ticket.id, nuevoEstado);
        this.$emit('ticket-actualizado');
        this.$store.dispatch('showSuccess', `Estado cambiado a ${nuevoEstado}`);
      } catch (error) {
        this.$store.dispatch('showError', error.message);
      }
    },
    
    async eliminarTicket() {
      if (confirm('¿Está seguro de que desea eliminar este ticket?')) {
        try {
          await this.ticketService.eliminarTicket(this.ticket.id);
          this.$emit('ticket-eliminado');
          this.$store.dispatch('showSuccess', 'Ticket eliminado exitosamente');
        } catch (error) {
          this.$store.dispatch('showError', error.message);
        }
      }
    }
  }
}
</script>