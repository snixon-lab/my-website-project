// Demo replies only. Connect Sarvam AI or Vapi here later, through your own server.
export const samples = ['Book a Full Body Checkup', 'Check home collection', 'Switch to Telugu']
export function reply(text) {
  if (text === samples[0]) return { say: 'Added the Full Body Checkup to your booking.', add: 'full' }
  if (text === samples[1]) return { say: 'Enter your PIN code on the Home page.', page: 'home' }
  return { say: 'Switched to Telugu.', lang: 'te' }
}
