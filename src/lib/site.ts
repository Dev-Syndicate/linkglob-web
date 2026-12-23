export const contact = {
  company: "LinkGlob LLC",
  address: ["80 Blue Ravine Rd, Ste 105", "Folsom, CA 95630-4799"],
  phone: "+1 916 226 6066",
  fax: "+1 916 290 0606",
  sales: "sales@linkglob.com",
  billing: "billing@linkglob.com",
  support: "noc@linkglob.com",
};

// icon matches each page's hero icon; desc is the one-liner shown in the nav dropdown
export const services = [
  { href: "/services/wholesale", label: "Wholesale A-Z Termination", icon: "globe", desc: "International voice termination" },
  { href: "/services/reseller", label: "Reseller Programme", icon: "store", desc: "Offer VoIP under your own brand" },
] as const;

export const solutions = [
  { href: "/solutions/business-voip", label: "Corporate Business VoIP", icon: "phoneForward", desc: "Flexible calling and call forwarding" },
  { href: "/solutions/ip-pbx", label: "Unified Communications & IP-PBX", icon: "server", desc: "Calls and extensions on one IP-based system" },
] as const;

// Identifiers only: the client wants status and STIR/SHAKEN statements verified against FCC records before we publish any.
export const registrations = [
  { icon: "shield", short: "FRN", value: "0022325971", title: "FCC Registration Number (FRN)" },
  { icon: "document", short: "499 Filer ID", value: "834413", title: "FCC Form 499 Filer ID" },
  { icon: "phone", short: "RMD", value: "RMD0002340", title: "Robocall Mitigation Database ID" },
] as const;

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
