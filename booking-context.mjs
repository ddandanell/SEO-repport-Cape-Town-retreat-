// Private helper for the existing handlers. Keep it outside the public site.
// Use with JSON requests from this release, after size, anti-spam and core checks.
// Values are plain text. Escape at output if your CRM or email uses HTML.
const pages = {
  home: ['/', null],
  id: ['/id/', null],
  owners: ['/villa-partners/', 'villa'],
  teams: ['/corporate-retreats/', 'company'],
  private: ['/private-wellness-retreats/', 'estate'],
  programmes: ['/programmes/', null],
  villa: ['/villa-retreat-add-ons/', 'villa'],
  company: ['/company-work-sport-retreats/', 'company'],
  estate: ['/private-estate-retreats/', 'estate'],
  travel: ['/travel-agency-retreats/', 'agency'],
  hosts: ['/retreat-hosts/', 'host'],
  optimizing: ['/retreat-optimizing/', 'optimizing'],
  about: ['/our-team/', null],
  contact: ['/contact/', null],
}
const roles = ['host', 'agency', 'estate', 'villa', 'company', 'optimizing']
const options = ['villa', 'hospitality', 'wellness', 'transfers', 'work', 'booking']
const brands = ['unsure', 'white-label', 'co-branded', 'direct']
const setup = ['none', 'page', 'link', 'prearrival', 'review']
function requireValid(ok, field) {
  if (!ok) throw new TypeError('Invalid enquiry field ' + field)
}

export function bookingContext(data, endpoint) {
  requireValid(data && typeof data === 'object' && !Array.isArray(data), 'body')
  const {profile, organiserType, services, branding, bookingSupport, lang, brief, platform = ''} = data
  requireValid(typeof profile === 'string' && Object.hasOwn(pages,profile), 'profile')
  const [path, expectedRole] = pages[profile]
  requireValid(endpoint === (profile === 'villa' ? '/api/villa-enquiry/' : '/api/contact/'), 'endpoint')
  requireValid(lang === (profile === 'id' ? 'id' : 'en'), 'lang')
  requireValid(roles.includes(organiserType) && (!expectedRole || expectedRole === organiserType), 'organiserType')
  requireValid(Array.isArray(services) && services.length <= options.length &&
    services.length === new Set(services).size && services.every(s => options.includes(s)), 'services')
  requireValid(brands.includes(branding), 'branding')
  requireValid(setup.includes(bookingSupport) && services.includes('booking') === (bookingSupport !== 'none'), 'bookingSupport')
  requireValid(typeof platform === 'string' && platform.length <= 42 && !/[\u0000-\u001f\u007f]/.test(platform) &&
    (!platform || bookingSupport !== 'none'), 'platform')
  requireValid(typeof brief === 'string' && brief.length <= 800 && !/[\u0000-\u0009\u000b-\u001f\u007f]/.test(brief), 'brief')
  // Rebuild operational fields from validated values. Keep only optional detail rows
  // in the note. Never derive email recipients, prices or access from user input.
  const details = brief.split('\n').filter(line => /^(Agency size or monthly volume|Target retreat style|Who is travelling\?|Age ranges|Preferred setting|Key priority|Sessions you will lead|Villa or area, if booked|Course or certification|Ticket tiers and target enrolment): .{1,58}$/.test(line))
  requireValid(details.length <= 3, 'details')
  const message = data.message ?? ''
  requireValid(typeof message === 'string' && message.length <= 500 && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message), 'message')
  const summary = [
    'Source: ' + path, 'Profile: ' + organiserType, ...details,
    'Services: ' + (services.join(', ') || 'discuss'), 'Branding: ' + branding,
    'Booking support: ' + bookingSupport, platform.trim() && 'Platform: ' + platform.trim(),
    message.trim() && 'Question: ' + message.trim().replace(/\s+/g, ' '),
  ].filter(Boolean).join('\n')
  return {profile, sourcePath: path, organiserType, lang, services: [...services], branding,
    bookingSupport, platform: platform.trim(), brief: summary}
}
