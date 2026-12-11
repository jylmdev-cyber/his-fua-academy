/** Indicadores de la portada calculados desde los datos reales (nunca escritos a mano). */
import { catalogosMeta, cursoVida, fuaCampos, glosario, hisItems, normas, reglasHis } from './data';

export const stats = {
  itemsHis: hisItems.length,
  camposFua: fuaCampos.length,
  codigosCie10: catalogosMeta.conteos.cie10,
  codigosCpms: catalogosMeta.conteos.cpms,
  reglasActivas: reglasHis.reglas.filter(
    (r) => r.estadoRevision === 'verificada' || r.estadoRevision === 'referencial',
  ).length,
  reglasPendientes: reglasHis.reglas.filter((r) => r.estadoRevision === 'pendiente').length,
  normasRegistradas: normas.length,
  normasPendientes: normas.filter((n) => n.estado === 'pendiente').length,
  terminosGlosario: glosario.length,
  codigosCursoVida: cursoVida.codes.filter((c) => c.estado !== 'pendiente').length,
};

export const formatoNumero = (n: number) => new Intl.NumberFormat('es-PE').format(n);
