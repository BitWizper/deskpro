import axios from 'axios';

const API_BASE_URL = '/api';

class TicketApi {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    this.client.interceptors.response.use(
      response => response,
      error => {
        console.error('Error de API:', error);
        throw new Error(error.response?.data?.error || 'Error de conexión');
      }
    );
  }

  async crearTicket(ticketData) {
    const response = await this.client.post('/tickets', ticketData);
    return response.data;
  }

  async obtenerTodosLosTickets() {
    const response = await this.client.get('/tickets');
    return response.data;
  }

  async obtenerTicketPorId(id) {
    const response = await this.client.get(`/tickets/${id}`);
    return response.data;
  }

  async actualizarTicket(id, datosActualizacion) {
    const response = await this.client.put(`/tickets/${id}`, datosActualizacion);
    return response.data;
  }

  async eliminarTicket(id) {
    const response = await this.client.delete(`/tickets/${id}`);
    return response.data;
  }

  async asignarTecnico(id, tecnico) {
    const response = await this.client.post(`/tickets/${id}/asignar-tecnico`, { tecnico });
    return response.data;
  }

  async cambiarEstado(id, estado) {
    const response = await this.client.post(`/tickets/${id}/cambiar-estado`, { estado });
    return response.data;
  }

  async buscarPorEstado(estado) {
    const response = await this.client.get(`/tickets/estado/${estado}`);
    return response.data;
  }

  async buscarPorPrioridad(prioridad) {
    const response = await this.client.get(`/tickets/prioridad/${prioridad}`);
    return response.data;
  }

  async generarReporteEstadisticas() {
    const response = await this.client.get('/reportes/estadisticas');
    return response.data;
  }
}

export default TicketApi;