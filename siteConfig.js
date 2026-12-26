export const site = {
  name: 'Madanapalle Diagnostic Centre',
  phone: '+91 00000 00000', // put the real number here
  whatsapp: '910000000000',
  address: '14-65-C, Opposite Reliance Digital & State Bank of India, CTM Road, Madanapalle 517325, Andhra Pradesh',
  // sample prices: confirm before going live
  tests: [
    { id: 'full', name: 'Full Body Checkup', dept: 'Lab', price: 1499, fasting: true },
    { id: 'cbc', name: 'Complete Blood Count', dept: 'Lab', price: 300, fasting: false },
    { id: 'sugar', name: 'Fasting Blood Sugar', dept: 'Lab', price: 100, fasting: true },
    { id: 'xray', name: 'Chest X-Ray', dept: 'X-Ray', price: 400, fasting: false },
    { id: 'ecg', name: 'ECG', dept: 'Cardiology', price: 300, fasting: false },
    { id: 'tmt', name: 'TMT', dept: 'Cardiology', price: 1500, fasting: false },
  ],
}
