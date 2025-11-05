<template>
  <div>
    <!-- Filtros -->
    <v-card class="mb-4">
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-select
              v-model="filtroEstado"
              :items="estadosFiltro"
              label="Filtrar por estado"
              clearable
              outlined
            ></v-select>
          </v-col>
          
          <v-col cols="12" md="4">
            <v-select
              v-model="filtroPrioridad"
              :items="prioridadesFiltro"
              label="Filtrar por prioridad"
              clearable
              outlined
            ></v-select>
          </v-col>
          
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filtroBusqueda"
              label="Buscar..."
              prepend-inner-icon="mdi-magnify"
              outlined
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    
    <!-- Estadísticas rápidas -->
    <v-row class="mb-4">
      <v-col cols="6" md="3" v-for="stat in estadisticas" :key="stat.estado">
        <v-card :color="stat.color" dark>
          <v-card-text class="text-center">
            <div class="text-h6">{{ stat.cantidad }}</div>
            <div class="text-caption">{{ stat.estado }}</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    
    <!-- Lista de tickets -->
    <div v-if="cargando" class="text-center py-8">
      <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
      <div class="mt-4">Cargando tickets...</div>
    </div>
    
    <div v-else-if="ticketsFiltrados.length === 0" class="text-center py-8">
      <v-icon size="64" color="grey">mdi-ticket-outline</v-icon>
      <div class="text-h6 mt-4 grey--text">No hay tickets para mostrar</div>
    </div>
    
    <div v-else>
      <TicketCard
        v-for="ticket in ticketsFiltrados"
        :key="ticket.id"
        :ticket="ticket"
        :ticket-service="ticketService"
        @ticket-actualizado="cargarTickets"
        @ticket-eliminado="cargarTickets"
      />
    </div>
  </div>
</template>

<script>
import TicketCard from './TicketCard.vue'

export default {
  name: 'TicketList',
  components: {
    TicketCard
  },
  props: {
    ticketService: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      cargando: false,
      tickets: [],
      filtroEstado: null,
      filtroPrioridad: null,
      filtroBusqueda: '',
      estadosFiltro: [
        { text: 'Abierto', value: 'Abierto' },
        { text: 'En Progreso', value: 'En Progreso' },
        { text: 'En Espera', value: 'En Espera' },
        { text: 'Resuelto', value: 'Resuelto' },
        { text: 'Cerrado', value: 'Cerrado' }
      ],
      prioridadesFiltro: [
        { text: 'Baja', value: 'Baja' },
        { text: 'Media', value: 'Media' },
        { text: 'Alta', value: 'Alta' },
        { text: 'Crítica', value: 'Crítica' }
      ]
    }
  },
  computed: {
    ticketsFiltrados() {
      return this.tickets.filter(ticket => {
        const coincideEstado = !this.filtroEstado || ticket.estado === this.filtroEstado;
        const coincidePrioridad = !this.filtroPrioridad || ticket.prioridad === this.filtroPrioridad;
        const coincideBusqueda = !this.filtroBusqueda || 
          ticket.usuario.toLowerCase().includes(this.filtroBusqueda.toLowerCase()) ||
          ticket.descripcion.toLowerCase().includes(this.filtroBusqueda.toLowerCase()) ||
          (ticket.tecnicoAsignado && ticket.tecnicoAsignado.toLowerCase().includes(this.filtroBusqueda.toLowerCase()));
        
        return coincideEstado && coincidePrioridad && coincideBusqueda;
      });
    },
    
    estadisticas() {
      const counts = {
        'Abierto': 0,
        'En Progreso': 0,
        'Resuelto': 0,
        'Cerrado': 0
      };
      
      this.tickets.forEach(ticket => {
        if (counts.hasOwnProperty(ticket.estado)) {
          counts[ticket.estado]++;
        }
      });
      
      return [
        { estado: 'Abiertos', cantidad: counts.Abierto, color: 'blue' },
        { estado: 'En Progreso', cantidad: counts['En Progreso'], color: 'orange' },
        { estado: 'Resueltos', cantidad: counts.Resuelto, color: 'green' },
        { estado: 'Cerrados', cantidad: counts.Cerrado, color: 'grey' }
      ];
    }
  },
  async mounted() {
    await this.cargarTickets();
  },
  methods: {
    async cargarTickets() {
      this.cargando = true;
      try {
        this.tickets = await this.ticketService.obtenerTodosLosTickets();
      } catch (error) {
        this.$store.dispatch('showError', error.message);
      } finally {
        this.cargando = false;
      }
    }
  }
}
</script>