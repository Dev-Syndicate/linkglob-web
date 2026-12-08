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

export const services = [
  { href: "/services/wholesale", label: "Wholesale" },
  { href: "/services/reseller", label: "Reseller Programme" },
];

export const solutions = [
  { href: "/solutions/business-voip", label: "Corporate Business VoIP" },
  { href: "/solutions/call-center", label: "Call Center / BPO" },
  { href: "/solutions/ip-pbx", label: "Unified Solutions – IP-PBX" },
];

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
