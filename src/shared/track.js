// Dogadjaj za Google Analytics (gtag postavlja SiteHead).
export const track = (name, params) => window.gtag?.("event", name, params);
