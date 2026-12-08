export const contact = {
  company: "LinkGlob LLC",
  address: "1425 River Park Drive, Ste 401, Sacramento, CA 95815",
  phone: "+1 916 226 6066",
  fax: "+1 916 290 0606",
  emails: [
    { label: "Sales", address: "sales@linkglob.com" },
    { label: "Technical (NOC)", address: "noc@linkglob.com" },
    { label: "Billing", address: "billing@linkglob.com" },
  ],
};

// icon matches each page's hero icon; desc is the one-liner shown in the nav dropdown
export const services = [
  { href: "/services/wholesale", label: "Wholesale", icon: "globe", desc: "A-Z termination with 90%+ CLI routes" },
  { href: "/services/reseller", label: "Reseller Programme", icon: "store", desc: "Sell VoIP under your own brand" },
] as const;

export const solutions = [
  { href: "/solutions/business-voip", label: "Corporate Business VoIP", icon: "phoneForward", desc: "A business phone system that goes live instantly" },
  { href: "/solutions/call-center", label: "Call Center / BPO", icon: "headset", desc: "Inbound and outbound support teams" },
  { href: "/solutions/ip-pbx", label: "Unified Solutions – IP-PBX", icon: "server", desc: "A cloud PBX that scales with you" },
] as const;

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
