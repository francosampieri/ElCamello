import MarcaWhatsApp from '../assets/marcas/whatsapp.svg';
import MarcaGmail from '../assets/marcas/gmail.svg';
import MarcaInstagram from '../assets/marcas/instagram.svg';
import { contacto } from '../data/parador.ts';
import { resolverWhatsApp } from '../data/whatsapp.ts';

export function canalesDeContacto(revision: boolean) {
  const { correo, instagram } = contacto.unidades;
  const whatsapp = resolverWhatsApp({ tipo: 'general' });
  const direccion = correo.estado === 'confirmado' ? correo.valor.trim() : '';
  const hrefCorreo = /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(direccion) ? `mailto:${direccion}` : undefined;

  return [
    { id: 'whatsapp', nombre: 'WhatsApp', Icono: MarcaWhatsApp, href: whatsapp.estado === 'disponible' ? whatsapp.href : undefined },
    { id: 'gmail', nombre: 'Gmail', Icono: MarcaGmail, href: hrefCorreo },
    { id: 'instagram', nombre: 'Instagram', Icono: MarcaInstagram, href: instagram.estado === 'confirmado' ? instagram.valor : undefined },
  ].filter(({ href }) => href || revision);
}
