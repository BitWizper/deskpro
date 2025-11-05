<template>
  <div>
    <ReportesView :ticket-service="ticketService" />
  </div>
</template>

<script>
import ReportesView from '@/components/ReportesView.vue'

export default {
  name: 'Reportes',
  components: {
    ReportesView
  },
  props: {
    ticketService: {
      type: Object,
      required: true
    }
  }
}
</script>