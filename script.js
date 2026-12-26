// The data in this file, everything above the "State" line, is content:
// CC BY-NC 4.0 with credit to Marino Bekios, also when it is copied from here.
// The program code below that line is MIT. See LICENSE.
const CATEGORIES = {
    framework: { name: 'Frameworks & Standards',       color: '#66BB6A' },
    disk:      { name: 'Disk & Memory Forensics',    color: '#42A5F5' },
    hybrid:    { name: 'Hybrid Platforms',              color: '#9E9E9E' },
    network:   { name: 'Network Forensics',           color: '#FF7043' },
    ir:        { name: 'Incident Response',            color: '#AB47BC' },
    cloud:     { name: 'Cloud Forensics',              color: '#26A69A' },
    logti:     { name: 'Log Analysis & Threat Intel',  color: '#FFCA28' },
    malware:   { name: 'Malware Analysis & RE',       color: '#EF5350' },
    mobile:    { name: 'Mobile Forensics',             color: '#26C6DA' },
    ai:        { name: 'AI · Synthetic',               color: '#FFFFFF' }
};

// Platform support indicators (shown in tooltip on hover)
const OS_LABELS = {
    win:       { icon: '🪟', label: 'Windows' },
    lin:       { icon: '🐧', label: 'Linux' },
    mac:       { icon: '🍎', label: 'macOS' },
    web:       { icon: '🌐', label: 'Web-based' },
    standard:  { icon: '📋', label: 'Framework / Standard' },
    appliance: { icon: '🔌', label: 'Hardware Appliance' }
};

// License types: 'os' = Open Source, 'fr' = Free, 'cm' = Commercial, 'fm' = Freemium, 'std' = Standard/Framework
const ELEMENTS = [
    // === Row 1 - Iconic anchors (like H and He) ===
    { n:1,   s:'CT', name:'Cyber Triage',     cat:'ir',        l:'cm',  r:1,  c:1,  os:['win'],          url:'https://www.cybertriage.com', d:'Automated incident response forensics' },
    { n:2,   s:'Sp', name:'Splunk',           cat:'logti',     l:'cm',  r:1,  c:18, os:['win','lin','mac'],    url:'https://www.splunk.com', d:'Enterprise SIEM and data analytics platform' },

    // === Row 2 - Frameworks (left) + LogTI (right) ===
    { n:3,   s:'NF', name:'NIST CSF',         cat:'framework', l:'std', r:2,  c:1,  os:['standard'],           url:'https://www.nist.gov/cyberframework', d:'Cybersecurity framework for managing risk' },
    { n:4,   s:'NI', name:'NIST 800-61',      cat:'framework', l:'std', r:2,  c:2,  os:['standard'],           url:'https://csrc.nist.gov/pubs/sp/800/61/r3/final', d:'Incident response recommendations (CSF 2.0 profile)' },
    { n:5,   s:'EK', name:'Elastic Stack',    cat:'logti',     l:'os',  r:2,  c:13, os:['win','lin','mac'],    url:'https://www.elastic.co/elastic-stack', d:'Open-source log analysis and search (ELK)' },
    { n:6,   s:'Gl', name:'Graylog',          cat:'logti',     l:'fm',  r:2,  c:14, os:['lin'],                url:'https://www.graylog.org', d:'Centralized log management platform' },
    { n:7,   s:'QR', name:'QRadar',           cat:'logti',     l:'cm',  r:2,  c:15, os:['web'],                url:'https://www.ibm.com/qradar', d:'IBM SIEM for threat detection and compliance' },
    { n:8,   s:'Se', name:'Sentinel',         cat:'logti',     l:'cm',  r:2,  c:16, os:['web'],                url:'https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-sentinel-siem', d:'Microsoft cloud-native SIEM solution' },
    { n:9,   s:'Si', name:'Sigma',            cat:'logti',     l:'os',  r:2,  c:17, os:['standard'],           url:'https://github.com/SigmaHQ/sigma', d:'Generic signature format for log events', install:'pip install sigma-cli' },
    { n:10,  s:'OC', name:'OpenCTI',          cat:'logti',     l:'os',  r:2,  c:18, os:['web'],                url:'https://filigran.io/products/opencti', d:'Open-source cyber threat intelligence platform' },

    // === Row 3 - Frameworks (left) + LogTI (right) ===
    { n:11,  s:'SR', name:'SANS IR',          cat:'framework', l:'std', r:3,  c:1,  os:['standard'],           url:'https://www.sans.org/white-papers/33901/', d:'SANS incident response process methodology' },
    { n:12,  s:'DM', name:'Diamond Model',    cat:'framework', l:'std', r:3,  c:2,  os:['standard'],           url:'https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf', d:'Intrusion analysis methodology' },
    { n:13,  s:'MI', name:'MISP',             cat:'logti',     l:'os',  r:3,  c:13, os:['web'],                url:'https://www.misp-project.org', d:'Threat intelligence sharing platform' },
    { n:14,  s:'VT', name:'VirusTotal',       cat:'logti',     l:'fm',  r:3,  c:14, os:['web'],                url:'https://www.virustotal.com', d:'Multi-engine file and URL scanner' },
    { n:15,  s:'GN', name:'GreyNoise',        cat:'logti',     l:'fm',  r:3,  c:15, os:['web'],                url:'https://www.greynoise.io', d:'Internet noise and mass scanning analyzer' },
    { n:16,  s:'Ts', name:'Timesketch',       cat:'logti',     l:'os',  r:3,  c:16, os:['web'],                url:'https://timesketch.org', d:'Collaborative forensic timeline analysis' },
    { n:17,  s:'Sh', name:'Shodan',           cat:'logti',     l:'fm',  r:3,  c:17, os:['web'],                url:'https://www.shodan.io', d:'Internet-connected device search engine', install:'pip install shodan' },
    { n:18,  s:'Ar', name:'Aurora',           cat:'logti',     l:'cm',  r:3,  c:18, os:['win'],                url:'https://www.nextron-systems.com/aurora/', d:'Sigma-based endpoint detection agent' },

    // === Row 4 - FW(c:1-2) + Disk(c:3-7) + Hybrid(c:8-9) + Network(c:10-17) + LogTI(c:18) ===
    { n:19,  s:'D3', name:'D3FEND',           cat:'framework', l:'fr',  r:4,  c:1,  os:['standard'],           url:'https://d3fend.mitre.org', d:'MITRE defensive techniques knowledge graph' },
    { n:20,  s:'SW', name:'SWGDE',           cat:'framework', l:'std', r:4,  c:2,  os:['standard'],           url:'https://www.swgde.org/documents/', d:'Best practices for digital and multimedia evidence' },
    { n:21,  s:'Au', name:'Autopsy',          cat:'disk',      l:'os',  r:4,  c:3,  os:['win','lin','mac'],    url:'https://www.autopsy.com', d:'Open-source digital forensics platform' },
    { n:22,  s:'FT', name:'FTK Imager',       cat:'disk',      l:'fr',  r:4,  c:4,  os:['win'],                url:'https://www.exterro.com/digital-forensics-software/ftk-imager', d:'Forensic disk imaging, preview and RAM capture tool' },
    { n:23,  s:'Vo', name:'Volatility',       cat:'disk',      l:'fr',  r:4,  c:5,  os:['win','lin','mac'],    url:'https://www.volatilityfoundation.org', d:'Advanced memory forensics framework', install:'pip install volatility3' },
    { n:24,  s:'TK', name:'Sleuth Kit',       cat:'disk',      l:'os',  r:4,  c:6,  os:['win','lin','mac'],    url:'https://www.sleuthkit.org', d:'Filesystem forensic analysis toolkit', install:'sudo apt install sleuthkit' },
    { n:25,  s:'XW', name:'X-Ways',           cat:'disk',      l:'cm',  r:4,  c:7,  os:['win'],                url:'https://www.x-ways.net/forensics/', d:'Advanced forensics work environment' },
    { n:26,  s:'En', name:'EnCase',           cat:'hybrid',    l:'cm',  r:4,  c:8,  os:['win'],                url:'https://www.opentext.com/products/forensic', d:'Digital investigation suite, now OpenText Forensic' },
    { n:27,  s:'Ax', name:'AXIOM',            cat:'hybrid',    l:'cm',  r:4,  c:9,  os:['win'],                url:'https://www.magnetforensics.com/products/magnet-axiom/', d:'Magnet forensics investigation suite' },
    { n:28,  s:'Wk', name:'Wireshark',        cat:'network',   l:'os',  r:4,  c:10, os:['win','lin','mac'],    url:'https://www.wireshark.org', d:'Network protocol analyzer and packet inspector', install:'winget install WiresharkFoundation.Wireshark' },
    { n:29,  s:'Td', name:'tcpdump',          cat:'network',   l:'os',  r:4,  c:11, os:['lin','mac'],          url:'https://www.tcpdump.org', d:'Command-line packet capture and analysis', install:'sudo apt install tcpdump' },
    { n:30,  s:'Zk', name:'Zeek',             cat:'network',   l:'os',  r:4,  c:12, os:['lin','mac'],          url:'https://zeek.org', d:'Network security monitoring framework' },
    { n:31,  s:'Su', name:'Suricata',         cat:'network',   l:'os',  r:4,  c:13, os:['win','lin','mac'],    url:'https://suricata.io', d:'High-performance IDS/IPS/NSM engine', install:'sudo apt install suricata' },
    { n:32,  s:'Sn', name:'Snort',            cat:'network',   l:'os',  r:4,  c:14, os:['win','lin','mac'],    url:'https://www.snort.org', d:'Open-source intrusion detection system', install:'brew install snort' },
    { n:33,  s:'NM', name:'NetworkMiner',     cat:'network',   l:'fm',  r:4,  c:15, os:['win','lin','mac'],    url:'https://www.netresec.com/?page=NetworkMiner', d:'Network forensic analysis tool (NFAT)' },
    { n:34,  s:'Am', name:'Arkime',           cat:'network',   l:'os',  r:4,  c:16, os:['lin','mac'],          url:'https://arkime.com', d:'Full packet capture and search system' },
    { n:35,  s:'Ri', name:'RITA',             cat:'network',   l:'os',  r:4,  c:17, os:['lin'],    url:'https://github.com/activecm/rita', d:'Real intelligence threat analytics for Zeek' },
    { n:36,  s:'Sk', name:'Strelka',          cat:'logti',     l:'os',  r:4,  c:18, os:['lin'],                url:'https://github.com/target/strelka', d:'File analysis and scanning at scale' },

    // === Row 5 - FW(c:1-2) + Disk(c:3-6) + Hybrid(c:7-8) + Network(c:9-13) + IR(c:14-18) ===
    { n:37,  s:'I5', name:'ISO 27035',        cat:'framework', l:'std', r:5,  c:1,  os:['standard'],           url:'https://www.iso.org/standard/78973.html', d:'Incident management standard' },
    { n:38,  s:'I7', name:'ISO 27037',        cat:'framework', l:'std', r:5,  c:2,  os:['standard'],           url:'https://www.iso.org/standard/44381.html', d:'Digital evidence handling guidelines, also a European standard (EN)' },
    { n:39,  s:'Kp', name:'KAPE',             cat:'disk',      l:'fr',  r:5,  c:3,  os:['win'],                url:'https://ericzimmerman.github.io/KapeDocs/', d:'Kroll triage collector and parser (check license for paid client work)' },
    { n:40,  s:'BE', name:'Bulk Extractor',   cat:'disk',      l:'os',  r:5,  c:4,  os:['win','lin','mac'],    url:'https://github.com/simsong/bulk_extractor', d:'Extract useful artifacts from disk images' },
    { n:41,  s:'PR', name:'PhotoRec',         cat:'disk',      l:'os',  r:5,  c:5,  os:['win','lin','mac'],    url:'https://www.cgsecurity.org/wiki/PhotoRec', d:'Recover lost files from disk images', install:'sudo apt install testdisk' },
    { n:42,  s:'Hs', name:'Hindsight',        cat:'disk',      l:'os',  r:5,  c:6,  os:['win','lin','mac'],    url:'https://github.com/RyanDFIR/hindsight', d:'Chrome, Chromium and Firefox browser forensics tool', install:'pip install pyhindsight' },
    { n:43,  s:'Bx', name:'Belkasoft X',      cat:'hybrid',    l:'cm',  r:5,  c:7,  os:['win'],                url:'https://belkasoft.com/x', d:'All-in-one forensic acquisition and analysis platform' },
    { n:44,  s:'Ba', name:'Binalyze AIR',     cat:'hybrid',    l:'cm',  r:5,  c:8,  os:['web'],                url:'https://binalyze.ai', d:'Rapid remote forensic acquisition and triage' },
    { n:45,  s:'Tw', name:'tshark',           cat:'network',   l:'os',  r:5,  c:9,  os:['win','lin','mac'],    url:'https://www.wireshark.org/docs/man-pages/tshark.html', d:'CLI network protocol analyzer', install:'sudo apt install tshark' },
    { n:46, s:'Tf', name:'tcpflow', cat:'network', l:'os', r:5, c:10, os:['win','lin','mac'], url:'https://github.com/simsong/tcpflow', d:'Rebuilds TCP streams from packet captures' },
    { n:47, s:'Nd', name:'nfdump', cat:'network', l:'os', r:5, c:11, os:['lin','mac'], url:'https://github.com/phaag/nfdump', d:'NetFlow and IPFIX flow capture and analysis', install:'brew install nfdump' },
    { n:48,  s:'Ml', name:'Malcolm',          cat:'network',   l:'os',  r:5,  c:12, os:['lin','mac'],          url:'https://github.com/cisagov/Malcolm', d:'CISA network traffic analysis tool suite' },
    { n:49,  s:'NW', name:'NetWitness',       cat:'network',   l:'cm',  r:5,  c:13, os:['win','lin'],          url:'https://www.netwitness.com', d:'Network detection and response platform' },
    { n:50,  s:'Vr', name:'Velociraptor',     cat:'ir',        l:'os',  r:5,  c:14, os:['win','lin','mac'],    url:'https://docs.velociraptor.app', d:'Endpoint monitoring and forensic collection' },
    { n:51,  s:'GR', name:'GRR',              cat:'ir',        l:'os',  r:5,  c:15, os:['win','lin','mac'],    url:'https://github.com/google/grr', d:'Google rapid response IR framework' },
    { n:52,  s:'TH', name:'TheHive',          cat:'ir',        l:'fm',  r:5,  c:16, os:['lin'],                url:'https://strangebee.com/thehive/', d:'Scalable incident response platform' },
    { n:53,  s:'Cx', name:'Cortex',           cat:'ir',        l:'os',  r:5,  c:17, os:['lin'],                url:'https://github.com/TheHive-Project/Cortex', d:'Observable analysis and active response' },
    { n:54,  s:'Oq', name:'osquery',          cat:'ir',        l:'os',  r:5,  c:18, os:['win','lin','mac'],    url:'https://osquery.io', d:'SQL-powered endpoint visibility tool', install:'brew install osquery' },

    // === Row 6 - FW(c:1-2) + [57-71 marker c:3] + Disk(c:4-7) + Hybrid(c:8-11) + IR(c:12-18) ===
    { n:55,  s:'RF', name:'RFC 3227',         cat:'framework', l:'std', r:6,  c:1,  os:['standard'],           url:'https://datatracker.ietf.org/doc/html/rfc3227', d:'Evidence collection and archiving guidelines' },
    { n:56,  s:'CP', name:'CISA Playbooks',   cat:'framework', l:'fr',  r:6,  c:2,  os:['standard'],           url:'https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks', d:'Federal cybersecurity IR playbooks' },
    { n:72,  s:'AI', name:'Arsenal IM',       cat:'disk',      l:'fm',  r:6,  c:4,  os:['win'],                url:'https://arsenalrecon.com/products/arsenal-image-mounter', d:'Mount forensic disk images as drives' },
    { n:73,  s:'Re', name:'Reg Explorer',     cat:'disk',      l:'fr',  r:6,  c:5,  os:['win'],                url:'https://ericzimmerman.github.io/', d:'Windows registry hive analysis tool' },
    { n:74, s:'Pl', name:'Plaso', cat:'disk', l:'os', r:6, c:6, os:['lin','mac'], url:'https://github.com/log2timeline/plaso', d:'Super timeline engine for logs and file system artifacts', install:'docker pull log2timeline/plaso' },
    { n:75,  s:'Av', name:'AVML',             cat:'disk',      l:'os',  r:6,  c:7,  os:['lin'],                url:'https://github.com/microsoft/avml', d:'Microsoft memory acquisition tool for Linux' },
    { n:76,  s:'So', name:'Security Onion',   cat:'hybrid',    l:'fm',  r:6,  c:8,  os:['lin'],                url:'https://securityonionsolutions.com', d:'Threat hunting and NIDS/NSM platform' },
    { n:77,  s:'CF', name:'CrowdStrike',      cat:'hybrid',    l:'cm',  r:6,  c:9,  os:['win','lin','mac'],    url:'https://www.crowdstrike.com', d:'Cloud-native endpoint detection (EDR)' },
    { n:78,  s:'CB', name:'Carbon Black',     cat:'hybrid',    l:'cm',  r:6,  c:10,  os:['win','lin','mac'],    url:'https://www.broadcom.com/products/carbon-black', d:'Endpoint detection and response platform' },
    { n:79,  s:'Ox', name:'Oxygen',           cat:'hybrid',    l:'cm',  r:6,  c:11, os:['win'],                url:'https://www.oxygenforensics.eu', d:'Mobile forensic investigation suite' },
    { n:80,  s:'Lk', name:'Loki-RS',             cat:'ir',        l:'os',  r:6,  c:12, os:['win','lin','mac'],    url:'https://github.com/Neo23x0/Loki-RS', d:'Simple IOC and YARA rule scanner' },
    { n:81,  s:'Tr', name:'Thor',             cat:'ir',        l:'cm',  r:6,  c:13, os:['win','lin','mac'],    url:'https://www.nextron-systems.com/thor/', d:'Advanced APT and forensic scanner' },
    { n:82,  s:'Ch', name:'Chainsaw',         cat:'ir',        l:'os',  r:6,  c:14, os:['win','lin','mac'],    url:'https://github.com/WithSecureOpenSource/chainsaw', d:'Rapid Windows event log analysis' },
    { n:83,  s:'Hb', name:'Hayabusa',         cat:'ir',        l:'os',  r:6,  c:15, os:['win','lin','mac'],    url:'https://github.com/Yamato-Security/hayabusa', d:'Windows event log fast forensic analyzer' },
    { n:84, s:'Zi', name:'Zircolite', cat:'ir', l:'os', r:6, c:16, os:['win','lin','mac'], url:'https://github.com/wagga40/Zircolite', d:'Sigma-based detection for EVTX, Auditd and Sysmon logs' },
    { n:85,  s:'Sy', name:'Sysmon',           cat:'ir',        l:'fr',  r:6,  c:17, os:['win','lin'],          url:'https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon', d:'Windows system activity monitor' },
    { n:86,  s:'UA', name:'UAC',              cat:'ir',        l:'os',  r:6,  c:18, os:['lin','mac'],          url:'https://github.com/tclahr/uac', d:'Unix-like artifacts collector for IR' },

    // === Row 7 - FW(c:1-2) + [89-103 marker c:3] + Disk(c:4-6) + Cloud(c:7-15) + IR(c:16-18) ===
    { n:87,  s:'AT', name:'MITRE ATT&CK',     cat:'framework', l:'fr',  r:7,  c:1,  os:['standard'],           url:'https://attack.mitre.org', d:'Adversary tactics and techniques knowledge base' },
    { n:88,  s:'DF', name:'DFIR Report',       cat:'framework', l:'fr',  r:7,  c:2,  os:['standard'],           url:'https://thedfirreport.com', d:'Community knowledge resource - real-world intrusion analysis & threat research reports' },
    { n:104, s:'Mp', name:'MemProcFS',         cat:'disk',      l:'os',  r:7,  c:4,  os:['win','lin','mac'],    url:'https://github.com/ufrisk/MemProcFS', d:'Memory analysis via virtual filesystem' },
    { n:105, s:'Fj', name:'FUJI',               cat:'disk',      l:'os',  r:7,  c:5,  os:['mac'],                url:'https://github.com/Lazza/Fuji', d:'macOS forensic disk image acquisition tool' },
    { n:106, s:'Wp', name:'WinPmem',           cat:'disk',      l:'os',  r:7,  c:6,  os:['win'],                url:'https://github.com/Velocidex/WinPmem', d:'Windows physical memory acquisition tool' },
    { n:107, s:'GD', name:'GuardDuty',         cat:'cloud',     l:'cm',  r:7,  c:7,  os:['web'],                url:'https://aws.amazon.com/guardduty/', d:'AWS intelligent threat detection service' },
    { n:108, s:'Cl', name:'CloudTrail',        cat:'cloud',     l:'cm',  r:7,  c:8,  os:['web'],                url:'https://aws.amazon.com/cloudtrail/', d:'AWS API activity logging and auditing' },
    { n:109, s:'Pw', name:'Prowler',           cat:'cloud',     l:'os',  r:7,  c:9,  os:['win','lin','mac'],    url:'https://github.com/prowler-cloud/prowler', d:'Cloud security assessment CLI tool', install:'pip install prowler' },
    { n:110, s:'Lc', name:'Cloud Forensics', cat:'cloud', l:'os', r:7, c:10, os:['win','lin','mac'], url:'https://github.com/google/cloud-forensics-utils', d:'Forensic evidence collection from AWS, Azure and GCP', install:'pip install libcloudforensics' },
    { n:111, s:'AH', name:'AzureHound',        cat:'cloud',     l:'os',  r:7,  c:11, os:['win','lin','mac'],    url:'https://github.com/SpecterOps/AzureHound', d:'Entra ID and Azure data collector for BloodHound' },
    { n:112, s:'Ro', name:'ROADtools',         cat:'cloud',     l:'os',  r:7,  c:12, os:['win','lin','mac'],    url:'https://github.com/dirkjanm/ROADtools', d:'Entra ID (Azure AD) exploration framework', install:'pip install roadrecon' },
    { n:113, s:'Iv', name:'Invictus IR',       cat:'cloud',     l:'os',  r:7,  c:13, os:['win','lin'],                url:'https://github.com/invictus-ir', d:'Cloud incident response tools for M365, Azure, AWS and Google Workspace' },
    { n:114, s:'Wd', name:'Wiz Defend',        cat:'cloud',     l:'cm',  r:7,  c:14, os:['web'],                url:'https://www.wiz.io/platform/wiz-defend', d:'Cloud detection and response platform' },
    { n:115, s:'Fa', name:'Falco',             cat:'cloud',     l:'os',  r:7,  c:15, os:['lin'],                url:'https://falco.org', d:'Kubernetes and cloud runtime threat detection' },
    { n:116, s:'OR', name:'DFIR-ORC',          cat:'ir',        l:'os',  r:7,  c:16, os:['win'],                url:'https://github.com/DFIR-ORC/dfir-orc', d:'Forensic artifact collection framework' },
    { n:117, s:'Wz', name:'Wazuh',             cat:'ir',        l:'os',  r:7,  c:17, os:['win','lin','mac'],    url:'https://wazuh.com', d:'Open-source XDR and SIEM platform' },
    { n:118, s:'Ed', name:'Elastic Defend',    cat:'ir',        l:'fm',  r:7,  c:18, os:['win','lin','mac'],    url:'https://www.elastic.co/security/endpoint-security', d:'Elastic endpoint detection and response' },

    // === Row 9 - Malware Analysis & RE (cols 3-17) - numbers 57-71 like lanthanides ===
    { n:57,  s:'Gh', name:'Ghidra',            cat:'malware',   l:'os',  r:9,  c:3,  os:['win','lin','mac'],    url:'https://github.com/NationalSecurityAgency/ghidra', d:'NSA reverse engineering framework', install:'brew install ghidra' },
    { n:58,  s:'ID', name:'IDA Pro',           cat:'malware',   l:'cm',  r:9,  c:4,  os:['win','lin','mac'],    url:'https://hex-rays.com/ida-pro/', d:'Industry-standard disassembler and debugger' },
    { n:59,  s:'Xd', name:'x64dbg',            cat:'malware',   l:'os',  r:9,  c:5,  os:['win'],                url:'https://x64dbg.com', d:'Open-source Windows x64/x32 debugger' },
    { n:60,  s:'R2', name:'Radare2',           cat:'malware',   l:'os',  r:9,  c:6,  os:['win','lin','mac'],    url:'https://rada.re', d:'Portable reverse engineering framework', install:'brew install radare2' },
    { n:61,  s:'CS', name:'CAPE Sandbox',      cat:'malware',   l:'os',  r:9,  c:7,  os:['lin'],                url:'https://github.com/kevoreilly/CAPEv2', d:'Config and payload extraction sandbox' },
    { n:62,  s:'Ay', name:'Any.Run',           cat:'malware',   l:'fm',  r:9,  c:8,  os:['web'],                url:'https://any.run', d:'Interactive online malware sandbox' },
    { n:63,  s:'Ya', name:'YARA',              cat:'malware',   l:'os',  r:9,  c:9,  os:['win','lin','mac'],    url:'https://virustotal.github.io/yara/', d:'Pattern matching for malware researchers', install:'brew install yara' },
    { n:64,  s:'PE', name:'PEStudio',          cat:'malware',   l:'fm',  r:9,  c:10, os:['win'],                url:'https://www.winitor.com', d:'Static analysis of PE executables' },
    { n:65,  s:'Rx', name:'REMnux',            cat:'malware',   l:'os',  r:9,  c:11, os:['lin'],                url:'https://remnux.org', d:'Linux distro for malware analysis' },
    { n:66,  s:'CC', name:'CyberChef',         cat:'malware',   l:'os',  r:9,  c:12, os:['web'],                url:'https://gchq.github.io/CyberChef/', d:'Data encoding/decoding Swiss army knife' },
    { n:67,  s:'FL', name:'FLOSS',             cat:'malware',   l:'os',  r:9,  c:13, os:['win','lin','mac'],    url:'https://github.com/mandiant/flare-floss', d:'Obfuscated string extraction from malware', install:'pip install flare-floss' },
    { n:68,  s:'Ca', name:'Capa',              cat:'malware',   l:'os',  r:9,  c:14, os:['win','lin','mac'],    url:'https://github.com/mandiant/capa', d:'Detect capabilities in executables (pip install also needs capa-rules)', install:'pip install flare-capa' },
    { n:69,  s:'OL', name:'OLETools',          cat:'malware',   l:'os',  r:9,  c:15, os:['win','lin','mac'],    url:'https://github.com/decalage2/oletools', d:'Analyze malicious Office documents', install:'pip install oletools' },
    { n:70,  s:'Fr', name:'Frida',             cat:'malware',   l:'os',  r:9,  c:16, os:['win','lin','mac'],    url:'https://frida.re', d:'Dynamic instrumentation toolkit for RE and hooking', install:'pip install frida-tools' },
    { n:71,  s:'Di', name:'Detect It Easy',    cat:'malware',   l:'os',  r:9,  c:17, os:['win','lin','mac'],    url:'https://github.com/horsicq/Detect-It-Easy', d:'PE/ELF identifier for packers and compilers' },

    // === Row 10 - Mobile Forensics (cols 3-17) - numbers 89-103 like actinides ===
    { n:89,  s:'Pt', name:'PiRogue Tool Suite', cat:'mobile',    l:'os',  r:10, c:3,  os:['lin'],                url:'https://pts-project.org', d:'Network traffic analysis suite for mobile device forensics' },
    { n:90,  s:'Ce', name:'Cellebrite',        cat:'mobile',    l:'cm',  r:10, c:4,  os:['win'],                url:'https://cellebrite.com/en/products/cellebrite-inseyets/ufed/', d:'Mobile device extraction and analysis' },
    { n:91,  s:'Ud', name:'UFADE',             cat:'mobile',    l:'os',  r:10, c:5,  os:['win','lin','mac'],    url:'https://github.com/prosch88/UFADE', d:'Universal Forensic Apple Device Extractor' },
    { n:92,  s:'AL', name:'ALEAPP',            cat:'mobile',    l:'os',  r:10, c:6,  os:['win','lin','mac'],    url:'https://github.com/abrignoni/ALEAPP', d:'Android logs events and protobuf parser' },
    { n:93,  s:'iL', name:'iLEAPP',            cat:'mobile',    l:'os',  r:10, c:7,  os:['win','lin','mac'],    url:'https://github.com/abrignoni/iLEAPP', d:'iOS logs events and plists parser' },
    { n:94,  s:'Mv', name:'MVT',               cat:'mobile',    l:'fr',  r:10, c:8,  os:['win','lin','mac'],    url:'https://github.com/mvt-project/mvt', d:'Mobile spyware verification toolkit (use WSL on Windows)', install:'pip install mvt' },
    { n:95,  s:'Lx', name:'ALEX',              cat:'mobile',    l:'os',  r:10, c:9,  os:['win','lin','mac'],    url:'https://github.com/prosch88/ALEX', d:'Android Logical Extractor, ADB based acquisition' },
    { n:96,  s:'XR', name:'MSAB XRY',          cat:'mobile',    l:'cm',  r:10, c:10, os:['win'],                url:'https://www.msab.com/product/xry-extract/', d:'Mobile device examination platform' },
    { n:97, s:'Qf', name:'androidqf', cat:'mobile', l:'fr', r:10, c:11, os:['win','lin','mac'], url:'https://github.com/mvt-project/androidqf', d:'Android forensic acquisition for MVT analysis' },
    { n:98,  s:'Li', name:'libimobiledevice',  cat:'mobile',    l:'os',  r:10, c:12, os:['win','lin','mac'],    url:'https://libimobiledevice.org', d:'Cross-platform iOS device communication', install:'brew install libimobiledevice' },
    { n:99,  s:'Ad', name:'ADB',               cat:'mobile',    l:'os',  r:10, c:13, os:['win','lin','mac'],    url:'https://developer.android.com/tools/adb', d:'Android Debug Bridge for device access', install:'sudo apt install adb' },
    { n:100, s:'Ec', name:'Elcomsoft',          cat:'mobile',    l:'cm',  r:10, c:14, os:['win','lin','mac'],    url:'https://www.elcomsoft.com/eift.html', d:'iOS forensic toolkit and extraction' },
    { n:101, s:'Sd', name:'SAF', cat:'mobile', l:'os', r:10, c:15, os:['lin','mac'], url:'https://github.com/EC-DIGIT-CSIRC/sysdiagnose', d:'iOS sysdiagnose parsing and timeline analysis' },
    { n:102, s:'GK', name:'Magnet Graykey',     cat:'mobile',    l:'cm',  r:10, c:16, os:['appliance'],          url:'https://www.magnetforensics.com/products/magnet-graykey/', d:'Mobile device passcode unlock and extraction' },
    { n:103, s:'AE', name:'ArtEx',              cat:'mobile',    l:'fr',  r:10, c:17, os:['win'],                url:'https://www.doubleblak.com/app.php?id=ArtEx2', d:'iOS artifact analysis and verification tool' },

    // === Row 11 - Period 8: SYNTHETIC ELEMENTS (119+) - AI tools for DFIR, new and
    //     not yet proven. Cols 4-16, marker at c:3. ===
    { n:119, s:'SC', name:'Security Copilot',    cat:'ai', l:'cm', r:11, c:4,  os:['web'], url:'https://www.microsoft.com/en-us/security/business/ai-machine-learning/microsoft-security-copilot', d:'Microsoft AI assistant for security investigation and response' },
    { n:120, s:'Cr', name:'Charlotte AI',        cat:'ai', l:'cm', r:11, c:5,  os:['web'], url:'https://www.crowdstrike.com/platform/charlotte-ai/', d:'Agentic AI security analyst for the CrowdStrike Falcon platform' },
    { n:121, s:'Pu', name:'Purple AI',           cat:'ai', l:'cm', r:11, c:6,  os:['web'], url:'https://www.sentinelone.com/platform/purple/', d:'SentinelOne agentic AI analyst for SOC investigations' },
    { n:122, s:'Gm', name:'Gemini SecOps',       cat:'ai', l:'cm', r:11, c:7,  os:['web'], url:'https://cloud.google.com/security/products/security-operations/investigate', d:'Google AI assistant for security operations and threat intelligence' },
    { n:123, s:'Mc', name:'Magnet Copilot',      cat:'ai', l:'cm', r:11, c:8, os:['win'], url:'https://www.magnetforensics.com/magnet-ai/', d:'AI evidence analysis inside Magnet Axiom' },
    { n:124, s:'CI', name:'Code Insight',        cat:'ai', l:'fm', r:11, c:9, os:['web'], url:'https://blog.virustotal.com/2023/04/introducing-virustotal-code-insight.html', d:'VirusTotal AI-powered malicious code analysis' },
    { n:125, s:'EA', name:'Elastic AI Agent', cat:'ai', l:'cm', r:11, c:10, os:['web'], url:'https://www.elastic.co/security/ai', d:'AI agent for Elastic Security alert triage and investigation' },
    { n:126, s:'Bg', name:'BelkaGPT',     cat:'ai', l:'cm', r:11, c:11, os:['win'], url:'https://belkasoft.com/belkagpt', d:'Offline AI assistant for evidence analysis in Belkasoft X' },
    { n:127, s:'Ge', name:'Genesis', cat:'ai', l:'cm', r:11, c:12, os:['web'], url:'https://cellebrite.com/en/products/cellebrite-genesis/', d:'Agentic AI that searches and links digital case evidence' },
    { n:128, s:'Mu', name:'Mulder', cat:'ai', l:'os', r:11, c:13, os:['lin'], url:'https://github.com/calebevans/mulder', d:'Autonomous AI agent for disk, memory, network and log forensics' },
    { n:129, s:'Gp', name:'GhidraMCP', cat:'ai', l:'os', r:11, c:14, os:['win','lin','mac'], url:'https://github.com/LaurieWired/GhidraMCP', d:'Connects AI models to Ghidra for reverse engineering' },
    { n:130, s:'IM', name:'IDA MCP', cat:'ai', l:'os', r:11, c:15, os:['win','lin','mac'], url:'https://docs.hex-rays.com/add-ons/mcp', d:'Official Hex-Rays server connecting AI agents to IDA' },
    { n:131, s:'Ra', name:'REA', cat:'ai', l:'os', r:11, c:16, os:['win','lin','mac'], url:'https://github.com/morluto/rea', d:'Local reverse engineering MCP server for binaries, apps and firmware' }
];

const LICENSE = {
    os:  { label: 'Open Source', color: '#FFFFFF' },
    fr:  { label: 'Free',        color: '#B0BEC5' },
    fm:  { label: 'Freemium',    color: '#FFD54F' },
    cm:  { label: 'Commercial',  color: '#EF9A9A' },
    std: { label: 'Standard',    color: '#90CAF9' }
};

// Extra words for the search box only: vendors, former names and full product
// names that the tile does not show. Keyed by symbol.
const SEARCH_ALIASES = {
    NI: 'SP 800-61',
    EK: 'Elasticsearch Logstash Kibana',
    Se: 'Azure Sentinel',
    OC: 'Filigran',
    Ts: 'Google',
    Ar: 'Nextron',
    SW: 'Scientific Working Group on Digital Evidence',
    FT: 'Exterro AccessData',
    Vo: 'Volatility 3',
    TK: 'TSK',
    XW: 'WinHex',
    En: 'Guidance Software',
    NM: 'Netresec',
    Am: 'Moloch',
    Ri: 'Active Countermeasures',
    Kp: 'Kroll Artifact Parser and Extractor, Eric Zimmerman',
    PR: 'TestDisk',
    NW: 'RSA',
    Vr: 'Rapid7',
    TH: 'StrangeBee',
    AI: 'Arsenal Image Mounter AIM',
    Re: 'Registry Explorer, Eric Zimmerman',
    Pl: 'log2timeline',
    Av: 'Acquire Volatile Memory for Linux',
    CF: 'Falcon',
    CB: 'VMware Broadcom',
    Ox: 'Oxygen Forensics, Oxygen Forensic Detective',
    Tr: 'Nextron',
    Ch: 'WithSecure',
    Hb: 'Yamato Security',
    Sy: 'Microsoft Sysinternals System Monitor',
    AT: 'ATTACK',
    GD: 'Amazon',
    Cl: 'Amazon',
    Lc: 'Google Cloud Forensics Utils',
    AH: 'SpecterOps',
    OR: 'ANSSI',
    Ed: 'EDR',
    ID: 'Hex-Rays Interactive Disassembler',
    CS: 'CAPEv2',
    PE: 'Winitor',
    CC: 'GCHQ',
    FL: 'Mandiant FLARE',
    Ca: 'Mandiant FLARE',
    Di: 'DIE',
    Ce: 'UFED Inseyets',
    Mv: 'Amnesty International',
    Qf: 'Android Quick Forensics',
    Ec: 'EIFT',
    Sd: 'Sysdiagnose Analysis Framework',
    GK: 'Grayshift',
    AE: 'Artifact Examiner',
    Ge: 'Cellebrite',
    Ra: 'Reverse Engineer Anything'
};

// Tiles, tooltips and handout bars of these categories are too light for white lettering
const DARK_TEXT = new Set(['logti', 'ai', 'mobile', 'framework']);

// State
let activeFilters = new Set();
let searchQuery = '';
let aiOpenedByHand = false;     // the visitor opened the 119+ row, so the search must not close it
let lastPointer = '';           // 'mouse', 'touch' or 'pen', from the latest press
const searchIndex = new Map();  // tile -> the words the search looks at

// print.html, poster.html and the slides show the finished table: the synthetic
// row is always open and there is nothing to click. Set with <body data-edition="static">
const isStaticEdition = () => document.body.dataset.edition === 'static';

document.addEventListener('DOMContentLoaded', () => {
    renderTable();
    renderLegend();
    renderFilters();

    const searchInput = document.getElementById('search');
    const searchClear = document.getElementById('searchClear');

    // print.html and poster.html render the table without the search/filter UI
    if (!searchInput || !searchClear) return;

    // At the larger phone text size the long placeholder no longer fits
    if (window.matchMedia('(max-width: 719px)').matches) searchInput.placeholder = 'Name, symbol or category';

    const setQuery = (value) => {
        searchQuery = value.trim();
        searchClear.classList.toggle('visible', value.length > 0);
        applyFilters();
    };
    const clearSearch = () => { searchInput.value = ''; setQuery(''); };

    searchInput.addEventListener('input', () => setQuery(searchInput.value));
    searchClear.addEventListener('click', () => { clearSearch(); searchInput.focus(); });
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchInput.value) clearSearch();
    });

    // Apply filter from URL hash on load
    applyHashFilter();
    window.addEventListener('hashchange', applyHashFilter);
});

// Build the OS line for the tooltip
function renderOS(osArr) {
    if (!osArr || osArr.length === 0) return '';

    const label = osArr.map(k => OS_LABELS[k] ? OS_LABELS[k].label : '').filter(Boolean).join(', ');

    return `<div class="tooltip-os"><span class="tooltip-os-label">${label}</span></div>`;
}

function isCrossPlatform(osArr) {
    return ['win', 'lin', 'mac'].every(k => osArr.includes(k));
}

function renderTable() {
    // Where a long one-word name may continue on a second line when the tile is narrow
    const breakable = (name) => name.includes(' ') ? name : name
        .replace('libimobiledevice', 'libimobile<wbr>device')
        .replace(/([a-z])([A-Z][a-z])/g, '$1<wbr>$2');

    const grid = document.getElementById('table');
    if (!grid) return;   // data-only pages (handout) load this file for ELEMENTS

    const categoryKeys = Object.keys(CATEGORIES);

    ELEMENTS.forEach(el => {
        const cat = CATEGORIES[el.cat];
        const lic = LICENSE[el.l];
        const tile = document.createElement('a');
        tile.className = 'element' + (DARK_TEXT.has(el.cat) ? ' dark-text' : '') + (el.cat === 'ai' ? ' synthetic' : '');
        tile.href = el.url;
        tile.target = '_blank';
        tile.rel = 'noopener noreferrer';
        tile.dataset.cat = el.cat;
        tile.dataset.row = el.r;
        tile.dataset.col = el.c;
        // Screen readers get the full name on every screen size, plus the description
        tile.setAttribute('aria-label', `${el.name}, ${cat.name}, ${lic.label}, opens in a new tab`);
        tile.setAttribute('aria-describedby', `tip-${el.n}`);
        // --flow keeps each category together in the compact phone grid
        tile.style.cssText = `grid-row:${el.r};grid-column:${el.c};background:${cat.color};--cat-color:${cat.color};--flow:${categoryKeys.indexOf(el.cat) * 1000 + el.n}`;

        const shortUrl = el.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
        tile.innerHTML =
            `<span class="number">${el.n}</span>` +
            `<span class="license-dot" style="background:${lic.color}" title="${lic.label}"></span>` +
            `<span class="symbol">${el.s}</span>` +
            `<span class="name">${breakable(el.name)}</span>` +
            `<div class="tooltip">` +
                `<span class="tooltip-close" aria-hidden="true">✕</span>` +
                `<div class="tooltip-name">${el.name}</div>` +
                `<div class="tooltip-cat" style="background:${cat.color};color:${DARK_TEXT.has(el.cat) ? '#1a1a1a' : '#fff'}">${cat.name}</div>` +
                `<div class="tooltip-desc" id="tip-${el.n}">${el.d}</div>` +
                `<div class="tooltip-url">${shortUrl}</div>` +
                (el.install ? `<div class="tooltip-install"><code>${el.install}</code><span class="copy-btn" role="button" tabindex="0" title="Copy command" aria-label="Copy the install command for ${el.name}" data-cmd="${el.install}">Copy</span></div>` : '') +
                renderOS(el.os) +
                `<div class="tooltip-lic"><span class="tooltip-lic-dot" style="background:${lic.color}"></span>${lic.label}</div>` +
                `<div class="tooltip-open" aria-hidden="true">Open website ↗</div>` +
            `</div>`;

        grid.appendChild(tile);
        searchIndex.set(tile, buildSearchEntry(el));
    });

    // Row 6 c:3 - Malware series marker (like lanthanide indicator, 57-71)
    addSeriesMarker(grid, { row: 6, cat: 'malware', range: '57-71', label: 'MA·RE' });

    // Row 7 c:3 - Mobile series marker (like actinide indicator, 89-103)
    addSeriesMarker(grid, { row: 7, cat: 'mobile', range: '89-103', label: 'MOB' });

    // Row 11 c:3 - Synthetic series toggle (period 8, elements 119+ - AI DFIR).
    // Sits under element 89 (PiRogue). Click to expand/collapse the AI tools to the right.
    const aiMarker = addSeriesMarker(grid, { row: 11, cat: 'ai', range: '119+', label: 'AI·SYN' });
    aiMarker.classList.add('synthetic', 'ai-toggle');
    aiMarker.querySelector('.name').classList.add('ai-toggle-label');
    aiMarker.style.setProperty('--flow', categoryKeys.indexOf('ai') * 1000);

    if (isStaticEdition()) {
        grid.classList.add('ai-open');
    } else {
        aiMarker.style.cursor = 'pointer';
        aiMarker.tabIndex = 0;
        aiMarker.setAttribute('role', 'button');
        aiMarker.setAttribute('aria-label', 'Synthetic AI elements, 119 and up');
        const toggleByHand = () => {
            aiOpenedByHand = !grid.classList.contains('ai-open');
            setAIExpanded(aiOpenedByHand);
        };
        aiMarker.addEventListener('click', toggleByHand);
        aiMarker.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();   // Space would scroll the page
            toggleByHand();
        });
        setAIExpanded(false);
        addTooltipBehaviour(grid);
    }

    grid.appendChild(buildKey());
}

// Marker tiles in column 3, like the lanthanide and actinide indicators of the
// real periodic table. Hovering one lights up every tool of its series.
function addSeriesMarker(grid, { row, cat, range, label }) {
    const color = CATEGORIES[cat].color;
    const marker = document.createElement('div');
    marker.className = 'element row-marker' + (DARK_TEXT.has(cat) ? ' dark-text' : '');
    marker.dataset.row = row;
    marker.dataset.col = '3';
    marker.dataset.cat = cat;
    marker.style.cssText = `grid-row:${row};grid-column:3;background:${color};--cat-color:${color};`;
    marker.innerHTML =
        `<span class="symbol" style="font-size:1.0rem;line-height:1.15;font-weight:800">${range}</span>` +
        `<span class="name" style="font-size:0.62rem;opacity:1;font-weight:700;white-space:normal;text-align:center">${label}</span>`;

    const highlight = (on) => grid.querySelectorAll(`.element[data-cat="${cat}"]`)
        .forEach(el => el.classList.toggle('row-highlight', on));
    marker.addEventListener('mouseenter', () => {
        if (cat !== 'ai' || grid.classList.contains('ai-open')) highlight(true);
    });
    marker.addEventListener('mouseleave', () => highlight(false));

    grid.appendChild(marker);
    return marker;
}

// Tooltips open on hover (style.css), on keyboard focus and on the first tap.
// They live inside the <a> tiles, so every click in here decides whether it navigates.
function addTooltipBehaviour(grid) {
    const closeTips = () => grid.querySelectorAll('.tip-open, .kb-focus')
        .forEach(t => t.classList.remove('tip-open', 'kb-focus'));

    document.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; }, true);

    grid.addEventListener('click', (e) => {
        const tile = e.target.closest('a.element');
        if (!tile) return;

        const chip = e.target.closest('.tooltip-install');
        if (chip) {
            e.preventDefault();
            copyCommand(chip);
            return;
        }

        // Touch: the first tap shows the details, the second one opens the site.
        // detail is 0 when the click comes from the keyboard.
        if (lastPointer === 'touch' && e.detail !== 0 && !tile.classList.contains('tip-open')) {
            e.preventDefault();
            closeTips();
            tile.classList.add('tip-open');
            announce(`${tile.querySelector('.name').textContent}: details shown, tap again to open the website`);
            return;
        }

        if (e.target.closest('.tooltip-close')) {
            e.preventDefault();
            closeTips();
            return;
        }

        // The address and "Open website" lead to the tool. The rest of the
        // tooltip is information, a click there must not leave the page.
        if (e.target.closest('.tooltip') && !e.target.closest('.tooltip-url, .tooltip-open')) {
            e.preventDefault();
            return;
        }

        closeTips();   // the site opens in a new tab, keep the table clear for the way back
    });

    // A middle click on the chip would open the tool's site in a new tab
    grid.addEventListener('auxclick', (e) => {
        if (e.target.closest('.tooltip-install')) e.preventDefault();
    });

    // A tap outside the tiles closes the open details
    document.addEventListener('click', (e) => {
        if (!e.target.closest('a.element')) closeTips();
    });

    // Keyboard: show the tooltip of the focused tile, and keep it open while the
    // focus is on its copy button. :focus-visible leaves mouse clicks out.
    grid.addEventListener('focusin', (e) => {
        const tile = e.target.closest('a.element');
        if (tile && e.target.matches(':focus-visible')) tile.classList.add('kb-focus');
    });
    grid.addEventListener('focusout', (e) => {
        const tile = e.target.closest('a.element');
        if (tile && !tile.contains(e.relatedTarget)) tile.classList.remove('kb-focus');
    });
    grid.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { closeTips(); return; }
        const btn = e.target.closest('.copy-btn');
        if (!btn || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        copyCommand(btn.closest('.tooltip-install'));
    });
}

// Copy an install command and say honestly whether it worked
function copyCommand(chip) {
    const btn = chip.querySelector('.copy-btn');
    const code = chip.querySelector('code');
    const show = (mark, message) => {
        btn.textContent = mark;
        announce(message);
        setTimeout(() => { btn.textContent = 'Copy'; }, 1200);
    };
    const copied = () => show('Copied', 'Command copied');
    const failed = () => {
        // Leave the command selected, so Ctrl+C still works
        window.getSelection().selectAllChildren(code);
        show('Ctrl+C', 'Copy failed, the command is selected');
    };
    const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = btn.dataset.cmd;
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (_) {}
        ta.remove();
        if (ok) copied(); else failed();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(btn.dataset.cmd).then(copied).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}

// Key element - "How to read this table" (SVG with angled lines like real periodic table)
function buildKey() {
    // Pointer ends for "Tool Number" and "License Type". They stop at the
    // edge of the sample tile, so the dots do not sit on the number and the license dot.
    const numberX = 184;
    const licenseX = 263;

    const key = document.createElement('div');
    key.className = 'table-key';
    key.style.cssText = 'grid-row:2/4;grid-column:4/12;';
    key.innerHTML =
        '<svg viewBox="-6 4 568 128" xmlns="http://www.w3.org/2000/svg" class="key-svg">' +
            // Sample tile (Velociraptor, IR purple, n:50) - shifted LEFT by 15px (rect 200→185)
            '<rect x="185" y="10" width="76" height="76" rx="5" fill="' + CATEGORIES.ir.color + '"/>' +
            '<text x="196" y="27" fill="white" font-size="10" font-family="Inter,sans-serif" opacity="0.8">50</text>' +
            '<circle cx="253" cy="21" r="5" fill="' + LICENSE.os.color + '" stroke="#0f0f1f" stroke-width="1.5"/>' +
            '<text x="223" y="58" fill="white" font-size="24" font-weight="800" font-family="Inter,sans-serif" text-anchor="middle">Vr</text>' +
            '<text class="key-name" x="223" y="75" fill="white" font-size="9" font-weight="500" font-family="Inter,sans-serif" text-anchor="middle" opacity="0.9">Velociraptor</text>' +

            // Tool Number (annotation shifted with tile)
            '<line x1="103" y1="13" x2="' + numberX + '" y2="24" stroke="#aaa" stroke-width="1.4"/>' +
            '<circle cx="' + numberX + '" cy="24" r="3" fill="#aaa"/>' +
            '<text x="98" y="16" fill="#ddd" font-size="11" font-family="Inter,sans-serif" text-anchor="end" font-weight="500">Tool Number</text>' +

            // License Type (line shortened - ends near tile, label close)
            '<line x1="' + licenseX + '" y1="21" x2="290" y2="13" stroke="#aaa" stroke-width="1.4"/>' +
            '<circle cx="' + licenseX + '" cy="21" r="3" fill="#aaa"/>' +
            '<text x="295" y="16" fill="#ddd" font-size="11" font-family="Inter,sans-serif" font-weight="500">License Type</text>' +

            // Tool Abbreviation (annotation shifted with tile)
            '<line x1="103" y1="55" x2="184" y2="51" stroke="#aaa" stroke-width="1.4"/>' +
            '<circle cx="184" cy="51" r="3" fill="#aaa"/>' +
            '<text x="98" y="58" fill="#ddd" font-size="11" font-family="Inter,sans-serif" text-anchor="end" font-weight="500">Tool Abbreviation</text>' +

            // Full Tool Name (annotation shifted with tile)
            '<line class="key-name" x1="103" y1="92" x2="184" y2="74" stroke="#aaa" stroke-width="1.4"/>' +
            '<circle class="key-name" cx="184" cy="74" r="3" fill="#aaa"/>' +
            '<text class="key-name" x="98" y="95" fill="#ddd" font-size="11" font-family="Inter,sans-serif" text-anchor="end" font-weight="500">Full Tool Name</text>' +

            // Color = Category (line shortened - ends near tile, label close)
            '<line x1="263" y1="51" x2="290" y2="45" stroke="#aaa" stroke-width="1.4"/>' +
            '<circle cx="263" cy="51" r="3" fill="#aaa"/>' +
            '<text x="295" y="48" fill="#ddd" font-size="11" font-family="Inter,sans-serif" font-weight="500">Color = Category</text>' +

            // LICENSE legend - single vertical column, top-aligned with the key
            '<text x="470" y="30" fill="#fff" font-size="14" font-family="Inter,sans-serif" font-weight="800" letter-spacing="2.2">LICENSE</text>' +

            '<circle cx="478" cy="48" r="5" fill="#FFFFFF" stroke="rgba(0,0,0,0.4)" stroke-width="0.5"/>' +
            '<text x="488" y="52" fill="#ddd" font-size="10" font-family="Inter,sans-serif">Open Source</text>' +

            '<circle cx="478" cy="66" r="5" fill="' + LICENSE.fr.color + '"/>' +
            '<text x="488" y="70" fill="#ddd" font-size="10" font-family="Inter,sans-serif">Free</text>' +

            '<circle cx="478" cy="84" r="5" fill="' + LICENSE.fm.color + '"/>' +
            '<text x="488" y="88" fill="#ddd" font-size="10" font-family="Inter,sans-serif">Freemium</text>' +

            '<circle cx="478" cy="102" r="5" fill="' + LICENSE.cm.color + '"/>' +
            '<text x="488" y="106" fill="#ddd" font-size="10" font-family="Inter,sans-serif">Commercial</text>' +

            '<circle cx="478" cy="120" r="5" fill="' + LICENSE.std.color + '"/>' +
            '<text x="488" y="124" fill="#ddd" font-size="10" font-family="Inter,sans-serif">Standard</text>' +
        '</svg>' +
        // Phones show this line instead, the drawing is unreadable at that size
        '<div class="key-compact">' +
            Object.values(LICENSE).map(l => `<span><i style="background:${l.color}"></i>${l.label}</span>`).join('') +
        '</div>';
    return key;
}

// Expand/collapse the synthetic AI row (period 8, 119+)
function setAIExpanded(open) {
    const grid = document.getElementById('table');
    if (!grid) return;
    grid.classList.toggle('ai-open', open);
    const marker = grid.querySelector('.ai-toggle');
    if (!marker || isStaticEdition()) return;
    marker.setAttribute('aria-expanded', String(open));
    marker.querySelector('.ai-toggle-label').textContent = open ? 'AI·SYN ▾' : 'AI·SYN ▸';
    const last = Math.max(...ELEMENTS.map(el => el.n));
    marker.title = open
        ? 'Click to collapse the synthetic AI elements'
        : `Click to expand the synthetic AI elements (119-${last})`;
}

function renderLegend() {
    const legend = document.getElementById('legend');
    if (!legend) return;
    Object.values(CATEGORIES).forEach(cat => {
        const item = document.createElement('div');
        item.className = 'legend-item';
        item.innerHTML = `<div class="legend-swatch" style="background:${cat.color}"></div><span>${cat.name}</span>`;
        legend.appendChild(item);
    });
}

function renderFilters() {
    const container = document.getElementById('filters');
    if (!container) return;   // poster/print editions have no filter bar

    const addButton = (key, label, color, onClick) => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.type = 'button';
        btn.dataset.filter = key;
        btn.textContent = label;
        btn.style.setProperty('--btn-color', color);
        btn.addEventListener('click', () => { onClick(); applyFilters(); });
        container.appendChild(btn);
    };

    addButton('all', 'All', '#888', () => activeFilters.clear());
    Object.entries(CATEGORIES).forEach(([key, cat]) => {
        addButton(key, cat.name, cat.color, () => {
            if (!activeFilters.delete(key)) activeFilters.add(key);
        });
    });
    syncFilterButtons();
}

function syncFilterButtons() {
    document.querySelectorAll('#filters .filter-btn').forEach(btn => {
        const key = btn.dataset.filter;
        const active = key === 'all' ? activeFilters.size === 0 : activeFilters.has(key);
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });
}

// ---- Search ----------------------------------------------------------------
// Web addresses and install commands are left out on purpose: "com", "github" or
// "sudo" would light up half the table.

const STOP_WORDS = new Set(['the', 'of', 'for', 'and', 'by', 'a', 'an']);
const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '');

// "X-Ways" is found as "x", "ways" and "xways"
function toTokens(text) {
    return text.toLowerCase().split(/\s+/).flatMap(word => {
        const parts = word.split(/[^a-z0-9]+/).filter(Boolean);
        return parts.length > 1 ? [...parts, parts.join('')] : parts;
    });
}

function buildSearchEntry(el) {
    const category = CATEGORIES[el.cat].name;
    const platforms = el.os.map(k => OS_LABELS[k].label).join(' ') + (isCrossPlatform(el.os) ? ' Cross-platform' : '');
    return {
        cat: el.cat,
        symbol: el.s.toLowerCase(),
        number: String(el.n),
        name: squash(el.name),
        nameTokens: toTokens(el.name),
        categoryStart: toTokens(category)[0],
        tokens: toTokens([el.name, category, LICENSE[el.l].label, platforms, el.d, SEARCH_ALIASES[el.s] || ''].join(' '))
    };
}

function parseQuery(query) {
    const words = query.split(/\s+/).map(squash).filter(Boolean);
    const useful = words.filter(w => !STOP_WORDS.has(w));
    return useful.length ? useful : words;
}

// Every word has to match somewhere, so "magnet axiom" finds AXIOM by Magnet
function matchesSearch(entry, words) {
    if (words.length === 0) return false;
    return words.every(w => {
        if (w === entry.symbol || w === entry.number) return true;
        // One or two letters are part of almost every description, so a short
        // search only looks at how names and categories begin
        if (words.length === 1 && w.length <= 2) {
            return entry.categoryStart.startsWith(w) || entry.nameTokens.some(t => t.startsWith(w));
        }
        return (w.length > 2 && entry.name.includes(w)) || entry.tokens.some(t => t.startsWith(w));
    });
}

function applyFilters() {
    const grid = document.getElementById('table');
    const words = parseQuery(searchQuery);
    const litCategories = new Set();
    let matches = 0;

    searchIndex.forEach((entry, tile) => {
        const lit = (activeFilters.size === 0 || activeFilters.has(entry.cat)) &&
                    (!searchQuery || matchesSearch(entry, words));
        setDimmed(tile, !lit);
        tile.classList.remove('tip-open', 'kb-focus');
        if (lit) {
            matches++;
            litCategories.add(entry.cat);
        }
    });

    // Open the synthetic row while a filter or a search points to it, and close
    // it again afterwards unless the visitor opened it by hand
    const aiRelevant = activeFilters.has('ai') || (searchQuery.length > 1 && litCategories.has('ai'));
    const aiOpen = aiOpenedByHand || aiRelevant;
    setAIExpanded(aiOpen);

    // A series marker stays lit as long as one tool of its series does
    grid.querySelectorAll('.row-marker').forEach(marker => {
        const keepUsable = aiOpen && marker.classList.contains('ai-toggle');
        setDimmed(marker, !litCategories.has(marker.dataset.cat), keepUsable);
    });

    syncFilterButtons();
    updateStatus(matches);

    // Update URL hash
    const slug = [...activeFilters].map(k => categorySlug(CATEGORIES[k])).join(',');
    if (slug) {
        history.replaceState(null, '', '#' + slug);
    } else if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }
}

// Dimmed tiles also leave the Tab order, nobody can see where the focus went
function setDimmed(el, dimmed, keepUsable = false) {
    el.classList.toggle('dimmed', dimmed);
    const reachable = !dimmed || keepUsable;
    if (reachable) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
    if (el.classList.contains('ai-toggle')) el.tabIndex = reachable ? 0 : -1;
    else if (reachable) el.removeAttribute('tabindex');
    else if (el.tagName === 'A') el.tabIndex = -1;
}

// Tell screen readers how many tools are left, and everyone when there are none
function updateStatus(matches) {
    const status = document.getElementById('searchStatus');
    if (!status) return;
    const filtering = searchQuery !== '' || activeFilters.size > 0;
    const empty = filtering && matches === 0;
    status.classList.toggle('visible', empty);
    if (empty) {
        status.textContent = `No tool matches "${searchQuery}"` + (activeFilters.size > 0 ? ' in the selected categories' : '');
    } else {
        status.textContent = filtering ? `${matches} of ${ELEMENTS.length} tools shown` : '';
    }
}

function announce(message) {
    const status = document.getElementById('searchStatus');
    if (status && !status.classList.contains('visible')) status.textContent = message;
}

function categorySlug(cat) {
    return cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
}

function applyHashFilter() {
    // Some apps encode the comma or change the case when a link is shared
    let hash = window.location.hash.slice(1);
    try { hash = decodeURIComponent(hash); } catch (_) {}
    const slugs = hash.toLowerCase().split(',');

    // Reset to a clean state so a changed hash replaces (not stacks on) old filters
    activeFilters.clear();
    Object.entries(CATEGORIES).forEach(([key, cat]) => {
        if (slugs.includes(categorySlug(cat))) activeFilters.add(key);
    });

    applyFilters();
}
