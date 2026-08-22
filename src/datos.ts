import clubesJson from './data/clubes.json';
import eventosJson from './data/eventos.json';

export type Club = {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  contacto: string;
  logo: string;
  miembros: number;
};

export type Evento = {
  id: number;
  clubId: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  hora: string;
  lugar: string;
  cupo: number | null;
};

export type Solicitud = { clubId: number; mensaje: string; estado: 'pendiente' | 'aprobada' | 'rechazada' };

export const clubes = clubesJson as Club[];
export const eventos = (eventosJson as Evento[])
  .slice()
  .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));

export const categorias = Array.from(new Set(clubes.map((c) => c.categoria)));

export const club = (id: number) => clubes.find((c) => c.id === id);
export const evento = (id: number) => eventos.find((e) => e.id === id);
export const eventosDeClub = (clubId: number) => eventos.filter((e) => e.clubId === clubId);
export const logo = (nombreArchivo: string) => `logos/${nombreArchivo}`;

export const fechaLarga = (fecha: string) =>
  new Date(`${fecha}T00:00:00`).toLocaleDateString('es-EC', { weekday: 'long', day: 'numeric', month: 'long' });

/* Sin backend: la sesion y lo que el estudiante sigue o solicita viven en
   localStorage, que persiste dentro del WebView de Capacitor. */

const leer = <T,>(clave: string, porDefecto: T): T => {
  const dato = localStorage.getItem(clave);
  return dato ? (JSON.parse(dato) as T) : porDefecto;
};

const escribir = (clave: string, valor: unknown) => localStorage.setItem(clave, JSON.stringify(valor));

// Datos de arranque para que el perfil no aparezca vacio en una instalacion nueva.
if (!localStorage.getItem('sembrado')) {
  escribir('sembrado', 1);
  escribir('seguidos', [1, 9, 25]);
  escribir('solicitudes', [
    { clubId: 6, mensaje: 'Quiero participar en los proyectos de investigacion.', estado: 'aprobada' },
    { clubId: 22, mensaje: 'Me interesa aprender ilustracion digital.', estado: 'pendiente' },
  ]);
}

export const USUARIOS = ['estudiante1', 'estudiante2'];
export const CLAVE = 'espol2026';

export const usuario = () => localStorage.getItem('usuario');
export const entrar = (nombre: string) => localStorage.setItem('usuario', nombre);
export const salir = () => localStorage.removeItem('usuario');

export const seguidos = () => leer<number[]>('seguidos', []);
export const sigue = (clubId: number) => seguidos().includes(clubId);

export const alternarSeguir = (clubId: number) => {
  const actuales = seguidos();
  const nuevos = actuales.includes(clubId) ? actuales.filter((id) => id !== clubId) : [...actuales, clubId];
  escribir('seguidos', nuevos);
  return nuevos.includes(clubId);
};

export const solicitudes = () => leer<Solicitud[]>('solicitudes', []);
export const solicitudDe = (clubId: number) => solicitudes().find((s) => s.clubId === clubId);

export const solicitar = (clubId: number, mensaje: string) => {
  escribir('solicitudes', [
    { clubId, mensaje, estado: 'pendiente' },
    ...solicitudes().filter((s) => s.clubId !== clubId),
  ]);
};
