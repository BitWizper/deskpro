<template>
  <v-card class="mb-6">
    <v-card-title class="primary white--text">
      <v-icon left>mdi-plus</v-icon>
      Nuevo Ticket
    </v-card-title>
    
    <v-card-text class="pt-4">
      <v-form ref="form" v-model="valid" lazy-validation>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="ticket.usuario"
              label="Usuario"
              :rules="[v => !!v || 'Usuario es requerido']"
              required
              outlined
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="6">
            <v-select
              v-model="ticket.prioridad"
              :items="prioridades"
              label="Prioridad"
              :rules="[v => !!v || 'Prioridad es requerida']"
              required
              outlined
            ></v-select>
          </v-col>
          
          <v-col cols="12">
            <v-textarea
              v-model="ticket.descripcion"
              label="Descripción del problema"
              :rules="[v => !!v || 'Descripción es requerida']"
              required
              outlined
              rows="3"
            ></v-textarea>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn @click="cancelar" color="grey" text>
        Cancelar
      </v-btn>
      <v-btn 
        @click="crearTicket" 
        color="primary" 
        :disabled="!valid"
        :loading="cargando"
      >
        <v-icon left>mdi-check</v-icon>
        Crear Ticket
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: 'TicketForm',
  props: {
    ticketService: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      valid: true,
      cargando: false,
      ticket: {
        usuario: '',
        descripcion: '',
        prioridad: 'Media'
      },
      prioridades: [
        { text: 'Baja', value: 'Baja' },
        { text: 'Media', value: 'Media' },
        { text: 'Alta', value: 'Alta' },
        { text: 'Crítica', value: 'Crítica' }
      ]
    }
  },
  methods: {
    async crearTicket() {
      if (this.$refs.form.validate()) {
        this.cargando = true;
        try {
          await this.ticketService.crearTicket(
            this.ticket.usuario,
            this.ticket.descripcion,
            this.ticket.prioridad
          );
          
          this.$emit('ticket-creado');
          this.limpiarFormulario();
          this.$store.dispatch('showSuccess', 'Ticket creado exitosamente');
        } catch (error) {
          this.$store.dispatch('showError', error.message);
        } finally {
          this.cargando = false;
        }
      }
    },
    
    cancelar() {
      this.limpiarFormulario();
      this.$emit('cancelar');
    },
    
    limpiarFormulario() {
      this.ticket = {
        usuario: '',
        descripcion: '',
        prioridad: 'Media'
      };
      this.$refs.form.resetValidation();
    }
  }
}
</script>