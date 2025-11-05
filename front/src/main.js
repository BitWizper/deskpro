import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'

// Arquitectura Hexagonal - Dependency Injection
import TicketApi from '@/infrastructure/api/ticketApi'
import TicketService from '@/application/services/TicketService'

// Configuración de dependencias
const ticketApi = new TicketApi();
const ticketService = new TicketService(ticketApi);

// Hacer el servicio disponible en todos los componentes
Vue.prototype.$ticketService = ticketService;

Vue.config.productionTip = false

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app')