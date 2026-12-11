/** Definición declarativa de los campos del simulador HIS (la UI se genera a partir de aquí). */
import type { AtencionHis, CabeceraHis, DiagnosticoHis } from './modelo';

export interface Opcion {
  valor: string;
  texto: string;
}
export interface CampoForm<K extends string> {
  clave: K;
  etiqueta: string;
  item: number | null;
  tipo: 'text' | 'select' | 'date' | 'decimal' | 'entero';
  opciones?: Opcion[];
  placeholder?: string;
  /** Solo se muestra para estos tipos de actividad (por defecto, todos). */
  soloPara?: AtencionHis['tipoActividad'][];
}

const NCR: Opcion[] = [
  { valor: '', texto: '—' },
  { valor: 'N', texto: 'N — Nuevo' },
  { valor: 'C', texto: 'C — Continuador' },
  { valor: 'R', texto: 'R — Reingreso' },
];

export const camposCabecera: CampoForm<keyof CabeceraHis>[] = [
  {
    clave: 'turno',
    etiqueta: 'Turno',
    item: 1,
    tipo: 'select',
    opciones: [
      { valor: '', texto: '—' },
      { valor: 'M', texto: 'M — Mañana' },
      { valor: 'T', texto: 'T — Tarde' },
      { valor: 'N', texto: 'N — Noche' },
    ],
  },
  { clave: 'anio', etiqueta: 'Año', item: 2, tipo: 'entero', placeholder: 'AAAA' },
  { clave: 'mes', etiqueta: 'Mes', item: 3, tipo: 'text', placeholder: 'MM' },
  { clave: 'establecimiento', etiqueta: 'Establecimiento de salud', item: 4, tipo: 'text' },
  { clave: 'upss', etiqueta: 'UPSS', item: 5, tipo: 'text' },
  { clave: 'responsable', etiqueta: 'Responsable de la atención', item: 6, tipo: 'text' },
];

export const camposAtencion: CampoForm<Exclude<keyof AtencionHis, 'diagnosticos'>>[] = [
  {
    clave: 'tipoActividad',
    etiqueta: 'Tipo de actividad',
    item: 8,
    tipo: 'select',
    opciones: [
      { valor: 'atencion', texto: 'Atención de salud' },
      { valor: 'app', texto: 'Actividad preventivo promocional (APP)' },
      { valor: 'aaa', texto: 'Actividad en animales (AAA)' },
    ],
  },
  { clave: 'dia', etiqueta: 'Día', item: 7, tipo: 'entero', placeholder: 'DD' },
  {
    clave: 'nombrePaciente',
    etiqueta: 'Nombres y apellidos (ficticios)',
    item: null,
    tipo: 'text',
    soloPara: ['atencion'],
  },
  {
    clave: 'documento',
    etiqueta: 'Documento de identidad',
    item: 8,
    tipo: 'text',
    soloPara: ['atencion'],
    placeholder: 'DNI ficticio, CNV o SIN DOCUMENTO',
  },
  { clave: 'historiaClinica', etiqueta: 'HC / Ficha familiar / APP / AAA', item: 8, tipo: 'text' },
  {
    clave: 'condicionMaterna',
    etiqueta: 'Gestante / puérpera',
    item: 8,
    tipo: 'select',
    soloPara: ['atencion'],
    opciones: [
      { valor: '', texto: 'No aplica' },
      { valor: 'gestante', texto: 'Gestante' },
      { valor: 'puerpera', texto: 'Puérpera' },
    ],
  },
  {
    clave: 'financiador',
    etiqueta: 'Financiador',
    item: 9,
    tipo: 'select',
    soloPara: ['atencion'],
    opciones: [
      { valor: '', texto: '—' },
      { valor: '1', texto: '1 — Usuario' },
      { valor: '2', texto: '2 — SIS' },
      { valor: '3', texto: '3 — EsSalud' },
      { valor: '4', texto: '4 — SOAT' },
      { valor: '5', texto: '5 — Sanidad FAP' },
      { valor: '6', texto: '6 — Sanidad Naval' },
      { valor: '7', texto: '7 — (denominación pendiente)' },
      { valor: '8', texto: '8 — (denominación pendiente)' },
      { valor: '9', texto: '9 — (denominación pendiente)' },
      { valor: '10', texto: '10 — Otros' },
      { valor: '11', texto: '11 — Exonerado' },
    ],
  },
  { clave: 'etnia', etiqueta: 'Pertenencia étnica (código)', item: 10, tipo: 'text', soloPara: ['atencion'] },
  {
    clave: 'distrito',
    etiqueta: 'Distrito de procedencia',
    item: 11,
    tipo: 'text',
    soloPara: ['atencion', 'app'],
  },
  { clave: 'centroPoblado', etiqueta: 'Centro poblado', item: 12, tipo: 'text', soloPara: ['atencion'] },
  { clave: 'edad', etiqueta: 'Edad', item: 13, tipo: 'entero', soloPara: ['atencion'] },
  {
    clave: 'tipoEdad',
    etiqueta: 'Tipo de edad',
    item: 13,
    tipo: 'select',
    soloPara: ['atencion'],
    opciones: [
      { valor: '', texto: '—' },
      { valor: 'D', texto: 'D — Días' },
      { valor: 'M', texto: 'M — Meses' },
      { valor: 'A', texto: 'A — Años' },
    ],
  },
  {
    clave: 'sexo',
    etiqueta: 'Sexo',
    item: 14,
    tipo: 'select',
    opciones: [
      { valor: '', texto: '—' },
      { valor: 'M', texto: 'M — Masculino' },
      { valor: 'F', texto: 'F — Femenino' },
      { valor: 'BLANCO', texto: 'En blanco con línea oblicua' },
    ],
  },
  {
    clave: 'perimetroCefalico',
    etiqueta: 'Perímetro cefálico (cm)',
    item: 15,
    tipo: 'decimal',
    soloPara: ['atencion'],
  },
  {
    clave: 'perimetroAbdominal',
    etiqueta: 'Perímetro abdominal (cm)',
    item: 15,
    tipo: 'decimal',
    soloPara: ['atencion'],
  },
  { clave: 'peso', etiqueta: 'Peso (kg)', item: 16, tipo: 'decimal', soloPara: ['atencion'] },
  { clave: 'talla', etiqueta: 'Talla (cm)', item: 16, tipo: 'decimal', soloPara: ['atencion'] },
  { clave: 'hemoglobina', etiqueta: 'Hemoglobina (g/dL)', item: 16, tipo: 'decimal', soloPara: ['atencion'] },
  { clave: 'fechaHb', etiqueta: 'Fecha del resultado de Hb', item: 16, tipo: 'date', soloPara: ['atencion'] },
  { clave: 'fur', etiqueta: 'Fecha de última regla', item: null, tipo: 'date', soloPara: ['atencion'] },
  {
    clave: 'fechaNacimiento',
    etiqueta: 'Fecha de nacimiento (*)',
    item: null,
    tipo: 'date',
    soloPara: ['atencion'],
  },
  {
    clave: 'condEstablecimiento',
    etiqueta: 'Condición en el establecimiento',
    item: 17,
    tipo: 'select',
    opciones: NCR,
    soloPara: ['atencion'],
  },
  {
    clave: 'condServicio',
    etiqueta: 'Condición en el servicio',
    item: 18,
    tipo: 'select',
    opciones: NCR,
    soloPara: ['atencion'],
  },
];

export const camposDiagnostico: CampoForm<keyof DiagnosticoHis>[] = [
  { clave: 'descripcion', etiqueta: 'Diagnóstico / actividad', item: 19, tipo: 'text' },
  {
    clave: 'tipo',
    etiqueta: 'Tipo Dx',
    item: 20,
    tipo: 'select',
    opciones: [
      { valor: '', texto: '—' },
      { valor: 'P', texto: 'P' },
      { valor: 'D', texto: 'D' },
      { valor: 'R', texto: 'R' },
    ],
  },
  { clave: 'lab', etiqueta: 'Valor LAB', item: 21, tipo: 'text' },
  { clave: 'codigo', etiqueta: 'CIE-10 / CPMS', item: 22, tipo: 'text', placeholder: 'Z3591 / 85018' },
];
