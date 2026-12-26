export const categories = ['Cybersecurity','Networking','Infrastructure','Hosting & Domains'];
export const tools = Object.freeze([
  {slug:'rot4-email-security-checker',name:'Email Security Checker',category:'Cybersecurity',mode:'Browser',description:'Review public SPF, DKIM selectors, DMARC and MX records. DNS queries use a public resolver.',tags:['DNS','SPF','DKIM','DMARC'],mark:'@'},
  {slug:'rot4-web-security-scanner',name:'Web Security Scanner',category:'Cybersecurity',mode:'Local engine',description:'Inspect authorized public website response headers and verified HTTPS. Hosted preview is synthetic; live checks need the local Python engine.',tags:['Headers','TLS','Python'],mark:'SEC'},
  {slug:'rot4-ssl-certificate-decoder',name:'SSL Certificate Decoder',category:'Cybersecurity',mode:'Browser',description:'Inspect X.509 certificate fields using supplied certificate data. Does not probe remote HTTPS endpoints.',tags:['X.509','Certificates'],mark:'SSL'},
  {slug:'rot4-log-analyzer',name:'Log Analyzer',category:'Cybersecurity',mode:'Browser',description:'Inspect and summarize local text logs without uploading their contents.',tags:['Logs','Analysis','Reports'],mark:'LOG'},
  {slug:'rot4-network-designer',name:'Network Designer',category:'Networking',mode:'Browser',description:'Plan network topologies and validate IPv4 subnet designs.',tags:['Topology','IPv4','Subnets'],mark:'NET'},
  {slug:'rot4-network-scanner',name:'Network Scanner',category:'Networking',mode:'Local engine',description:'Inventory authorized private networks, including available NetBIOS names. Hosted preview is sample-only; discovery requires the local engine.',tags:['Inventory','NetBIOS','Python'],mark:'LAN'},
  {slug:'rot4-raid-storage-calculator',name:'RAID & Storage Calculator',category:'Infrastructure',mode:'Browser',description:'Estimate usable RAID capacity, redundancy, spare drives and theoretical IOPS.',tags:['RAID','Storage','IOPS'],mark:'RAID'},
  {slug:'rot4-ups-power-calculator',name:'UPS & Power Calculator',category:'Infrastructure',mode:'Browser',description:'Estimate UPS power requirements, load and battery runtime.',tags:['UPS','Power','Runtime'],mark:'UPS'},
  {slug:'rot4-cctv-storage-calculator',name:'CCTV Storage Calculator',category:'Infrastructure',mode:'Browser',description:'Estimate recording capacity and bandwidth for surveillance systems.',tags:['CCTV','Bandwidth','Storage'],mark:'CCTV'},
  {slug:'rot4-server-rack-designer',name:'Server Rack Designer',category:'Infrastructure',mode:'Browser',description:'Plan rack units, equipment placement, power and weight.',tags:['Rack','Power','Data center'],mark:'RACK'},
  {slug:'rot4-domain-health-check',name:'Domain Health Check',category:'Hosting & Domains',mode:'Browser',description:'Review public DNS, mail authentication indicators and available domain registration data.',tags:['DNS','RDAP','Domains'],mark:'DNS'},
  {slug:'rot4-hosting-advisor',name:'Hosting Advisor',category:'Hosting & Domains',mode:'Browser',description:'Estimate hosting requirements and compare appropriate hosting categories with a planning report.',tags:['Hosting','Cloud','Capacity'],mark:'WEB'}
].map(x=>Object.freeze({...x,tags:Object.freeze(x.tags)})));
export function links(tool) {
  if (!tools.includes(tool)) throw new Error('Unknown catalog item');
  return {source:'https://github.com/ROT4-Solutions/'+tool.slug,live:'https://rot4-solutions.github.io/'+tool.slug+'/'};
}
export function filterCatalog(query='', category='All',mode='All') {
  const words=String(query).trim().toLowerCase().slice(0,160).split(/\s+/).filter(Boolean);
  return tools.filter(t=>(category==='All'||category===t.category)&&(mode==='All'||mode===t.mode)&&words.every(w=>[t.name,t.slug,t.description,t.category,t.mode,...t.tags].join(' ').toLowerCase().includes(w)));
}
