/**
 * Dados de contato da Íntegra.
 *
 * WhatsApp: código do país + DDD + número, só dígitos.
 */
export const WHATSAPP = "5562991505409";
export const EMAIL = "integragestaomarketing@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/integra.marketing";

export function linkWhatsApp(mensagem: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(
    mensagem,
  )}`;
}
