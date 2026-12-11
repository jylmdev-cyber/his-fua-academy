/** Arquitectura de navegación global (sidebar). Solo rutas implementadas. */
export interface NavLink {
  label: string;
  href: string;
  icon: string;
}
export interface NavGroup {
  titulo: string;
  links: NavLink[];
}

export const navegacion: NavGroup[] = [
  {
    titulo: 'Aprender',
    links: [
      { label: 'Inicio', href: '', icon: 'house' },
      { label: 'HIS MINSA', href: 'his/', icon: 'clipboard-list' },
      { label: 'Ítems de la Hoja HIS', href: 'his/items/', icon: 'list-ordered' },
      { label: 'FUA SIS', href: 'fua/', icon: 'file-text' },
      { label: 'Campos del FUA', href: 'fua/campos/', icon: 'layout-list' },
      { label: 'Curso de vida', href: 'curso-de-vida/', icon: 'users' },
    ],
  },
  {
    titulo: 'Practicar',
    links: [
      { label: 'Simuladores', href: 'simuladores/', icon: 'flask-conical' },
      { label: 'Simulador HIS', href: 'simuladores/his/', icon: 'square-pen' },
      { label: 'Validador de combinaciones', href: 'simuladores/combinaciones/', icon: 'shield-check' },
    ],
  },
  {
    titulo: 'Consultar',
    links: [
      { label: 'Biblioteca de códigos', href: 'catalogos/', icon: 'library' },
      { label: 'Normativa', href: 'normativa/', icon: 'scale' },
      { label: 'Glosario', href: 'glosario/', icon: 'book-a' },
    ],
  },
  {
    titulo: 'Proyecto',
    links: [
      { label: 'Novedades', href: 'novedades/', icon: 'sparkles' },
      { label: 'Acerca de', href: 'acerca-de/', icon: 'info' },
      { label: 'Privacidad', href: 'privacidad/', icon: 'shield-check' },
    ],
  },
];
