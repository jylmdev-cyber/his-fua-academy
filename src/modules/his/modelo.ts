/**
 * Modelo de datos de la Hoja HIS educativa (simulador M06).
 * Todos los valores de ejemplo son FICTICIOS: no corresponden a personas reales.
 */
import reglasHisJson from '../../data/reglas/his.json';
import { evaluarRegistro, type RegistroGenerico } from '../reglas/motor';
import { ConjuntoReglas, type Resultado, type ServiciosMotor } from '../reglas/tipos';

export type TipoActividad = 'atencion' | 'app' | 'aaa';

export interface CabeceraHis {
  turno: string;
  anio: string;
  mes: string;
  establecimiento: string;
  upss: string;
  responsable: string;
}

export interface DiagnosticoHis {
  descripcion: string;
  tipo: string;
  lab: string;
  codigo: string;
}

export interface AtencionHis {
  dia: string;
  tipoActividad: TipoActividad;
  nombrePaciente: string;
  documento: string;
  historiaClinica: string;
  condicionMaterna: string;
  financiador: string;
  etnia: string;
  distrito: string;
  centroPoblado: string;
  edad: string;
  tipoEdad: string;
  sexo: string;
  perimetroCefalico: string;
  perimetroAbdominal: string;
  peso: string;
  talla: string;
  hemoglobina: string;
  fechaHb: string;
  fur: string;
  fechaNacimiento: string;
  condEstablecimiento: string;
  condServicio: string;
  diagnosticos: DiagnosticoHis[];
}

export interface HojaHis {
  cabecera: CabeceraHis;
  atenciones: AtencionHis[];
}

export const cabeceraVacia = (): CabeceraHis => ({
  turno: '',
  anio: '',
  mes: '',
  establecimiento: '',
  upss: '',
  responsable: '',
});

export const diagnosticoVacio = (): DiagnosticoHis => ({ descripcion: '', tipo: '', lab: '', codigo: '' });

export const atencionVacia = (): AtencionHis => ({
  dia: '',
  tipoActividad: 'atencion',
  nombrePaciente: '',
  documento: '',
  historiaClinica: '',
  condicionMaterna: '',
  financiador: '',
  etnia: '',
  distrito: '',
  centroPoblado: '',
  edad: '',
  tipoEdad: '',
  sexo: '',
  perimetroCefalico: '',
  perimetroAbdominal: '',
  peso: '',
  talla: '',
  hemoglobina: '',
  fechaHb: '',
  fur: '',
  fechaNacimiento: '',
  condEstablecimiento: '',
  condServicio: '',
  diagnosticos: [diagnosticoVacio()],
});

export const hojaVacia = (): HojaHis => ({ cabecera: cabeceraVacia(), atenciones: [atencionVacia()] });

/** Ejemplo educativo FICTICIO, basado en la estructura del ejemplo del material de estudio. */
export const hojaEjemplo = (): HojaHis => ({
  cabecera: {
    turno: 'M',
    anio: '2026',
    mes: '02',
    establecimiento: 'PUESTO DE SALUD EJEMPLO (FICTICIO)',
    upss: 'OBSTETRICIA',
    responsable: 'PÉREZ QUISPE, ANA LUCÍA',
  },
  atenciones: [
    {
      ...atencionVacia(),
      dia: '15',
      nombrePaciente: 'GARCÍA RAMOS, MARÍA (FICTICIA)',
      documento: '70000001',
      historiaClinica: '4521',
      condicionMaterna: 'gestante',
      financiador: '2',
      etnia: '58',
      distrito: 'DISTRITO EJEMPLO',
      edad: '25',
      tipoEdad: 'A',
      sexo: 'F',
      peso: '66.1',
      talla: '163.2',
      hemoglobina: '11.1',
      fechaHb: '2026-02-10',
      fur: '2025-12-20',
      condEstablecimiento: 'C',
      condServicio: 'C',
      diagnosticos: [
        { descripcion: 'Supervisión de embarazo con riesgo', tipo: 'D', lab: '1', codigo: 'Z3591' },
      ],
    },
  ],
});

export const reglasHis = ConjuntoReglas.parse(reglasHisJson);

/** Convierte la hoja al registro genérico del motor, añadiendo campos derivados. */
export function aRegistroGenerico(hoja: HojaHis): RegistroGenerico {
  return {
    cabecera: { ...hoja.cabecera },
    atenciones: hoja.atenciones.map((a) => {
      const { diagnosticos: todos, ...campos } = a;
      const diagnosticos = todos.filter((d) => Object.values(d).some((v) => v.trim() !== ''));
      return {
        campos: {
          ...campos,
          totalDiagnosticos: String(diagnosticos.length),
          primerLab: diagnosticos[0]?.lab ?? '',
        },
        diagnosticos: diagnosticos.map((d) => ({ ...d })),
      };
    }),
  };
}

export function evaluarHojaHis(hoja: HojaHis, srv: ServiciosMotor = {}): Resultado[] {
  return evaluarRegistro(reglasHis, aRegistroGenerico(hoja), srv);
}
