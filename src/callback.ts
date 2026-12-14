export const schoolEmail = 'genova@ludosport.net'

export function callbackDraft(name: string, phone: string, acknowledged: boolean) {
  const cleanName = name.trim().replace(/\s+/g, ' ')
  const cleanPhone = phone.trim()
  const validName = cleanName.length <= 70 && /\p{L}/u.test(cleanName)
  const validPhone = /^\+?[\d ().-]+$/.test(cleanPhone) && /^\d{7,15}$/.test(cleanPhone.replace(/\D/g, ''))

  if (!validName || !validPhone || !acknowledged) {
    return { validName, validPhone, mailto: null }
  }

  const subject = 'Prova gratuita LudoSport Genova · Richiesta di ricontatto'
  const body = [
    `Ciao, sono ${cleanName}!`,
    'Vorrei concordare una prova gratuita di LudoSport a Genova.',
    `Potete ricontattarmi al numero ${cleanPhone}?`,
    'Grazie!',
  ].join('\r\n')

  return {
    validName, validPhone, body,
    mailto: `mailto:${schoolEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  }
}
