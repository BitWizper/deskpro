export class Ticket {
  constructor(data = {}) {
    this.id = data.id || '';
    this.usuario = data.usuario || '';
    this.descripcion = data.descripcion || '';
    this.prioridad = data.prioridad || 'Media';
    this.estado = data.estado || 'Abierto';
    this.tecnicoAsignado = data.tecnicoAsignado || null;
    this.fechaCreacion = data.fechaCreacion ? new Date(data.fechaCreacion) : new Date();
    this.fechaActualizacion = data.fechaActualizacion ? new Date(data.fechaActualizacion) : new Date();
  }

  get colorPrioridad() {
    const colores = {
      'Baja': 'success',
      'Media': 'warning',
      'Alta': 'error',
      'Crítica': 'purple'
    };
    return colores[this.prioridad] || 'grey';
  }

  get iconoEstado() {
    const iconos = {
      'Abierto': 'mdi-alert-circle-outline',
      'En Progreso': 'mdi-progress-clock',
      'En Espera': 'mdi-pause-circle-outline',
      'Resuelto': 'mdi-check-circle-outline',
      'Cerrado': 'mdi-close-circle-outline'
    };
    return iconos[this.estado] || 'mdi-help-circle-outline';
  }

  get colorEstado() {
    const colores = {
      'Abierto': 'blue',
      'En Progreso': 'orange',
      'En Espera': 'yellow',
      'Resuelto': 'green',
      'Cerrado': 'grey'
    };
    return colores[this.estado] || 'grey';
  }

  puedeAsignarTecnico() {
    return this.estado !== 'Cerrado';
  }

  puedeCambiarEstado() {
    return this.estado !== 'Cerrado';
  }

  esEditable() {
    return this.estado !== 'Cerrado';
  }
}