/**
 * ============================================================================
 * ORIN Construction — Site Configuration & Brand Theme
 * Edit your company email, WhatsApp number, or brand settings in one place.
 * ============================================================================
 */

window.ORIN_CONFIG = {
  companyName: 'ORIN Construction',
  companyEmail: 'Orin.Construction.Qa@gmail.com',
  whatsappNumber: '97470030311',
  displayPhone: '+974 7003 0311',
  crNumber: '251318',
  establishmentNumber: '17-3241-09',
  defaultLang: 'en',
  get formSubmitEndpoint() {
    return 'https://formsubmit.co/ajax/' + this.companyEmail;
  }
};

// Configure Tailwind CSS with exact ORIN Construction brand palette
if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          orinNavy: '#1E2733',
          orinMidSlate: '#364150',
          orinSlate: '#535D6C',
          orinOrange: '#F36F13',
          orinSurface: '#F8F9FB',
          orinBorder: '#E2E8F0'
        },
        fontFamily: {
          sans: ['Inter', 'Cairo', 'sans-serif'],
          display: ['Plus Jakarta Sans', 'Cairo', 'sans-serif']
        }
      }
    }
  };
}
