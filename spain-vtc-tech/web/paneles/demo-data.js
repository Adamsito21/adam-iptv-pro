/* =========================================================
   Datos de ejemplo de las dos demos.
   TODO es ficticio: empresas, conductores, clientes y vuelos.
   Para cambiar una demo solo hay que tocar este archivo.
   ========================================================= */

export const DEMOS = {
  reservas: {
    url: 'panel-de-reservas-demo-vtc.web.app',
    empresa: 'Madrid Premium VTC (ficticia)',
    menu: ['Reservas', 'Resumen', 'Conductores', 'Vehículos', 'Clientes', 'Ajustes'],
    titulo: 'Reservas de hoy',
    fecha: 'Viernes, 27 de noviembre',
    botonNuevo: '+ Nueva reserva',
    kpis: { total: 'Reservas hoy', conductores: 'Conductores en servicio' },
    columnas: ['hora', 'cliente', 'recorrido', 'conductor', 'vehiculo', 'estado', 'importe'],
    filas: [
      { hora: '08:30', cliente: 'Laura Gómez', recorrido: 'Barajas T4 → Hotel Gran Vía', conductor: 'Carlos R.', vehiculo: 'Mercedes Clase E', estado: 'Completada', importe: 58 },
      { hora: '09:15', cliente: 'Altea Consulting S.L.', recorrido: 'Chamartín → P.º de la Castellana', conductor: 'Miguel A.', vehiculo: 'Tesla Model 3', estado: 'Completada', importe: 24 },
      { hora: '11:00', cliente: 'Jonas Weber', recorrido: 'Hotel Palace → Toledo', conductor: 'Sergio L.', vehiculo: 'Mercedes Clase V', estado: 'En curso', importe: 190 },
      { hora: '12:30', cliente: 'Ana Beltrán', recorrido: 'Atocha → Barajas T1', conductor: 'Carlos R.', vehiculo: 'Mercedes Clase E', estado: 'Confirmada', importe: 45 },
      { hora: '14:00', cliente: 'Pierre Martin', recorrido: 'Barajas T2 → Retiro', conductor: '', vehiculo: '', estado: 'Pendiente', importe: 52 },
      { hora: '16:45', cliente: 'Consultora Norte', recorrido: 'Oficina Azca → Aeropuerto', conductor: 'Miguel A.', vehiculo: 'Tesla Model 3', estado: 'Confirmada', importe: 48 },
      { hora: '18:30', cliente: 'Sofía Ruiz', recorrido: 'Ifema → Hotel Eurobuilding', conductor: '', vehiculo: '', estado: 'Pendiente', importe: 32 },
      { hora: '21:00', cliente: 'Marcus Hill', recorrido: 'Restaurante → Hotel Ritz', conductor: 'Sergio L.', vehiculo: 'Mercedes Clase V', estado: 'Confirmada', importe: 36 }
    ]
  },

  traslados: {
    url: 'Demo 2 · URL por definir',
    empresa: 'Chauffeur Madrid (ficticia)',
    menu: ['Traslados', 'Resumen', 'Conductores', 'Vehículos', 'Clientes', 'Ajustes'],
    titulo: 'Traslados de hoy',
    fecha: 'Viernes, 27 de noviembre',
    botonNuevo: '+ Nuevo traslado',
    kpis: { total: 'Traslados hoy', conductores: 'Chóferes en ruta' },
    columnas: ['hora', 'pasajero', 'vuelo', 'recorrido', 'chofer', 'estado', 'importe'],
    filas: [
      { hora: '06:40', cliente: 'Elena Prieto', vuelo: 'IB3166 · Barcelona', recorrido: 'Barajas T4 → Hotel Villa Magna', conductor: 'Carlos R.', estado: 'Completada', importe: 62 },
      { hora: '08:10', cliente: 'Thomas Keller', vuelo: 'LH1114 · Fráncfort', recorrido: 'Barajas T2 → Hotel Palace', conductor: 'Miguel A.', estado: 'Completada', importe: 58 },
      { hora: '10:25', cliente: 'Familia Okafor', vuelo: 'BA462 · Londres', retrasoMin: 25, recorrido: 'Barajas T4 → Hotel Wellington', conductor: 'Sergio L.', estado: 'En curso', importe: 96 },
      { hora: '13:05', cliente: 'Hana Sato', vuelo: 'JL45 · Tokio', recorrido: 'Barajas T1 → Hotel Ritz', conductor: 'Carlos R.', estado: 'Confirmada', importe: 64 },
      { hora: '15:40', cliente: 'Daniel Rossi', vuelo: 'AZ078 · Roma', recorrido: 'Barajas T1 → Hotel Eurobuilding', conductor: '', estado: 'Pendiente', importe: 54 },
      { hora: '18:20', cliente: 'Grupo Nova Eventos', vuelo: '', recorrido: 'Ifema → Barajas T4', conductor: 'Miguel A.', estado: 'Confirmada', importe: 72 },
      { hora: '21:30', cliente: 'Isabel Moreno', vuelo: 'VY1007 · Sevilla', recorrido: 'Barajas T4 → Chamberí', conductor: '', estado: 'Pendiente', importe: 48 }
    ]
  }
};
