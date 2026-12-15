export const contacts = {
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim(),
  phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim()
};

export const socialProfiles = [
  // ['instagram', 'Instagram', process.env.NEXT_PUBLIC_INSTAGRAM_URL, ['instagram.com', 'www.instagram.com']],
  // ['facebook', 'Facebook', process.env.NEXT_PUBLIC_FACEBOOK_URL, ['facebook.com', 'www.facebook.com']],
  ['whatsapp', 'WhatsApp', process.env.NEXT_PUBLIC_WHATSAPP_URL, ['wa.me', 'api.whatsapp.com']],

].flatMap(([icon, label, value, hosts]) => {  // ['youtube', 'YouTube', process.env.NEXT_PUBLIC_YOUTUBE_URL, ['youtube.com', 'www.youtube.com']]
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hosts.includes(url.hostname) ? [{ icon, label, href: url.href }] : [];
  } catch { return []; }
});
