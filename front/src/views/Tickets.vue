<template>
  <div>
    <TicketForm 
      :ticket-service="ticketService"
      @ticket-creado="actualizarLista"
    />
    
    <TicketList 
      :ticket-service="ticketService"
      ref="ticketList"
    />
  </div>
</template>

<script>
import TicketForm from '@/components/TicketForm.vue'
import TicketList from '@/components/TicketList.vue'

export default {
  name: 'Tickets',
  components: {
    TicketForm,
    TicketList
  },
  props: {
    ticketService: {
      type: Object,
      required: true
    }
  },
  methods: {
    actualizarLista() {
      this.$refs.ticketList.cargarTickets();
    }
  }
}
</script>