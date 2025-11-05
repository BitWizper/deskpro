import { Ticket } from '@/domain/entities/Ticket';

class TicketService {
  constructor(ticketApi) {
    this.ticketApi = ticketApi;
  }

  async crearTicket(usuario, descripcion, prioridad) {
    try {
      const ticketData = await this.ticketApi.crearTicket({
        usuario,
        descripcion,
        prioridad
      });
      return new Ticket(ticketData);
    } catch (error) {
      throw new Error(`Error al crear ticket: ${error.message}`);
    }
  }

  async obtenerTodosLosTickets() {
    try {
      const ticketsData = await this.ticketApi.obtenerTodosLosTickets();
      return ticketsData.map(ticketData => new Ticket(ticketData));
    } catch (error) {
      throw new Error(`Error al obtener tickets: ${error.message}`);
    }
  }

  async obtenerTicketPorId(id) {
    try {
      const ticketData = await this.ticketApi.obtenerTicketPorId(id);
      return new Ticket(ticketData);
    } catch (error) {
      throw new Error(`Error al obtener ticket: ${error.message}`);
    }
  }

  async actualizarTicket(id, datosActualizacion) {
    try {
      const ticketData = await this.ticketApi.actualizarTicket(id, datosActualizacion);
      return new Ticket(ticketData);
    } catch (error) {
      throw new Error(`Error al actualizar ticket: ${error.message}`);
    }
  }

  async eliminarTicket(id) {
    try {
      await this.ticketApi.eliminarTicket(id);
      return true;
    } catch (error) {
      throw new Error(`Error al eliminar ticket: ${error.message}`);
    }
  }

  async asignarTecnico(id, tecnico) {
    try {
      const ticketData = await this.ticketApi.asignarTecnico(id, tecnico);
      return new Ticket(ticketData);
    } catch (error) {
      throw new Error(`Error al asignar técnico: ${error.message}`);
    }
  }

  async cambiarEstado(id, estado) {
    try {
      const ticketData = await this.ticketApi.cambiarEstado(id, estado);
      return new Ticket(ticketData);
    } catch (error) {
      throw new Error(`Error al cambiar estado: ${error.message}`);
    }
  }

  async buscarPorEstado(estado) {
    try {
      const ticketsData = await this.ticketApi.buscarPorEstado(estado);
      return ticketsData.map(ticketData => new Ticket(ticketData));
    } catch (error) {
      throw new Error(`Error al buscar por estado: ${error.message}`);
    }
  }

  async buscarPorPrioridad(prioridad) {
    try {
      const ticketsData = await this.ticketApi.buscarPorPrioridad(prioridad);
      return ticketsData.map(ticketData => new Ticket(ticketData));
    } catch (error) {
      throw new Error(`Error al buscar por prioridad: ${error.message}`);
    }
  }

  async generarReporteEstadisticas() {
    try {
      return await this.ticketApi.generarReporteEstadisticas();
    } catch (error) {
      throw new Error(`Error al generar reporte: ${error.message}`);
    }
  }
}

export default TicketService;