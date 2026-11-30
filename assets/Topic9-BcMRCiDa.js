import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as n}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as r}from"./FAQTemplate-16IfroqC.js";import{P as s}from"./PlainTextPrint-C6NaUtnE.js";import{P as a}from"./PythonFileLoader-DZ61U3Y_.js";import{A as i,L as o,bR as l,av as c,bT as d,bC as m,t as h,F as t,a9 as u}from"./vendor-icons-C-6Ij7BC.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const p=[{id:1,question:"In CBSE 2023 Case Study: TechUp Corp has 4 blocks (Admin, Sales, Accounts, HR). Block with maximum computers: Admin (120). Distances: Admin-Sales: 40m, Admin-Accounts: 60m, Admin-HR: 90m, Sales-Accounts: 110m. Where should the server be placed?",options:["Admin Block (80-20 rule - maximum computers minimizing local traffic)","Sales Block","Accounts Block","HR Block"],correctAnswer:0,explanation:"Following the 80-20 rule of network traffic, the server must be installed in the block with the maximum number of workstations (Admin Block with 120 computers).",hint:"Identify the block hosting the largest number of workstations."},{id:2,question:"In the same TechUp Corp scenario, suggest the best cable layout to connect all 4 blocks. What is the topology and total cable length?",options:["Star topology with Admin as center; Total distance = 40m + 60m + 90m = 190m","Bus topology: Admin-Sales-Accounts-HR; Total = 240m","Ring topology connecting all blocks in a full circle; Total = 300m","Mesh topology requiring 6 cables"],correctAnswer:0,explanation:"Connecting all wings directly to the central server block (Admin) forms a Star topology with minimum inter-block distances: 40m + 60m + 90m = 190 meters.",hint:"Connect each block directly to the central server block."},{id:3,question:"In TechUp Corp: Admin-Sales (40m), Admin-Accounts (60m), Admin-HR (90m). Is a repeater required between any of these blocks in the Star layout?",options:["No, a repeater is not required because all cable runs from Admin are <= 90m (under the 100m Ethernet threshold)","Yes, between Admin and HR","Yes, in every single link","Yes, between Sales and Accounts"],correctAnswer:0,explanation:"Standard UTP Ethernet cables sustain reliable signal strength without degradation up to 100 meters. Since 40m, 60m, and 90m are all within 100m, no repeater is required.",hint:"Repeaters are only needed when distance exceeds 70-100 meters."},{id:4,question:"In TechUp Corp: Suggest the placement of Hub/Switch in the campus.",options:["A Hub/Switch is required in every block (Admin, Sales, Accounts, HR) to connect multiple local computers","Only one switch in the Admin block","Only in the block with the fewest computers","Switches are not needed if Wi-Fi exists"],correctAnswer:0,explanation:"Every block contains multiple computers forming an internal LAN segment, so a Hub or Switch must be installed in every block to interconnect local workstations.",hint:"Every wing with more than one PC needs a local concentrating device."},{id:5,question:"In CBSE 2022 Case Study: 'Vidya Mandir School' has Senior Block, Junior Block, Admin, and Lab. Distance between Senior Block and Lab is 180 meters. Is a repeater required if these two blocks are directly cabled?",options:["Yes, a repeater is required between Senior Block and Lab because 180m exceeds the 100-meter signal attenuation limit","No, modern cables transmit up to 500 meters without repeaters","No, repeaters are only for wireless networks","Only if there are more than 50 computers"],correctAnswer:0,explanation:"Since the distance is 180m, which substantially exceeds 100m, an active repeater must be installed midway to regenerate weakened signals.",hint:"180m is almost double the maximum 100m UTP threshold."},{id:6,question:"In Vidya Mandir School: The school wants to connect its remote hilly sports campus located 15 km away across a valley. Which wireless medium is best suited?",options:["Radio Waves (or Microwave link / Satellite link)","Infrared","Bluetooth","Coaxial cable suspended over poles"],correctAnswer:0,explanation:"For long-distance wireless connectivity across rough or hilly terrain (15 km), radio wave links, directional microwave links, or satellite communication provide the only feasible solutions.",hint:"High-frequency electromagnetic waves for multi-kilometer terrestrial transmission."},{id:7,question:"In CBSE 2020 Case Study: Global Financials has 3 blocks in Delhi and 1 branch in London. Which transmission technology should connect Delhi HQ with London Branch?",options:["Satellite Communication (or Transoceanic Optical Fiber / Internet VPN)","Twisted pair cable buried in the ocean","Infrared line of sight","Local Wi-Fi router"],correctAnswer:0,explanation:"Intercontinental communication between cities thousands of miles apart (Delhi and London) requires Satellite communication or undersea transoceanic optical fiber links over a secure VPN.",hint:"Global intercontinental connections require space or undersea links."},{id:8,question:"In CBSE Case Studies, when a question asks: 'Suggest the most economical cable to connect all computers within a single classroom / lab', what is the standard answer?",options:["Unshielded Twisted Pair (UTP) / Cat6 Ethernet Cable","Single-mode Fiber Optic Cable","Coaxial Thicknet","Shielded Multi-strand Gold Wire"],correctAnswer:0,explanation:"UTP (Cat5e / Cat6) is by far the most economical, easy to terminate, and ubiquitous transmission medium for indoor local area networks.",hint:"Standard blue Ethernet cable used in schools and computer labs."},{id:9,question:"In CBSE Case Studies, when a question asks: 'Suggest the most reliable, fast, and noise-immune cable to connect all blocks of a university campus', what is the correct answer?",options:["Optical Fiber Cable (Fiber Optic)","UTP Cat5","Coaxial Cable","Telephone 2-wire cable"],correctAnswer:0,explanation:"Fiber Optic Cable provides gigabit-plus bandwidth, zero electromagnetic interference, and reliable campus backbone interconnection across blocks.",hint:"Light-transmitting cable immune to electrical noise."},{id:10,question:"In CBSE 2019 Case Study: 'Apex Auto' has 4 blocks. Block A: 25 PCs, Block B: 30 PCs, Block C: 110 PCs, Block D: 15 PCs. Where will you place the server and why?",options:["Block C, because it contains the maximum number of computers (110), minimizing cross-block network traffic (80-20 rule)","Block A, because it is alphabetically first","Block B, because it is in the center","Block D, because fewer PCs leave more processing power for the server"],correctAnswer:0,explanation:"Server placement is governed by the 80-20 rule: place the server in the block with the maximum computers (Block C with 110) to reduce inter-building traffic bottlenecks.",hint:"Block with the highest computer density."},{id:11,question:"In Apex Auto: Distance between Block C and Block D is 160 meters. If a direct cable link is laid between them, where should a repeater be placed?",options:["Approximately midway between Block C and Block D (around 80-100 meters from either block)","Inside the server case","On the roof of Block A","Repeaters can only be placed at the ISP exchange"],correctAnswer:0,explanation:"Repeaters regenerate attenuated signals before the signal degrades beyond recovery, so placing it at roughly the midpoint (80-100m) ensures clean transmission across 160m.",hint:"Midway along the 160-meter cable span."},{id:12,question:"In CBSE Case Studies, if a question states: 'The company wants to host its own internal web portal accessible only to employees across all blocks.' What server software / type is needed?",options:["Web Server (Intranet Server)","FTP server only","Mail Transfer Agent only","Database engine without web server"],correctAnswer:0,explanation:"A Web Server (such as Apache, Nginx, or IIS) configured as an internal Intranet server hosts corporate web pages and applications accessible to employees.",hint:"Server that delivers web pages over HTTP/HTTPS across an Intranet."},{id:13,question:"In CBSE 2021 Sample Paper: 'Zenith Tech' wishes to prevent unauthorized external internet users from accessing its confidential design server. What device/software should be suggested?",options:["Firewall (Hardware or Software)","Modem","Switch","Hub"],correctAnswer:0,explanation:"A Firewall filters packets at the network perimeter, preventing unauthorized external access while allowing legitimate internal outbound traffic.",hint:"Security perimeter barrier inspecting incoming/outgoing packets."},{id:14,question:"What is the primary difference between Bus topology and Star topology when designing inter-block campus layouts in CBSE case studies?",options:["Bus links blocks in a linear daisy chain minimizing total cable length; Star connects each block directly to the central server block providing higher fault tolerance","Bus is wireless while Star uses fiber optics","Star requires no switches while Bus requires 10 switches per block","Bus supports up to 1000 computers while Star supports only 4"],correctAnswer:0,explanation:"Bus topology connects blocks sequentially along a single backbone (cheapest cable length), whereas Star connects every block directly to the central block (robust and independent).",hint:"Linear daisy chain versus central server hub-and-spoke layout."},{id:15,question:"In a CBSE case study with 4 blocks: If the student suggests a Bus topology, how do they calculate the total cable length from the distance table?",options:["Find the Minimum Spanning Tree (MST) connecting all 4 blocks through the shortest consecutive inter-block distances without forming loops","Add up all numbers in the entire distance matrix","Multiply the longest distance by 4","Square the shortest distance"],correctAnswer:0,explanation:"A Bus cable layout is mathematically a Minimum Spanning Tree connecting all nodes with the minimum sum of edge weights without forming any closed cycles.",hint:"Connect all blocks sequentially using the shortest valid links."},{id:16,question:"In CBSE 2018 Case Study: 'Medanta Hospital' has OPD (60 PCs), ICU (20 PCs), Admin (140 PCs), and Pharmacy (30 PCs). Total number of switches required in the campus is:",options:["At least 4 switches (1 in each block)","Exactly 1 switch total","250 switches (1 for every PC)","Zero switches if Cat6 is used"],correctAnswer:0,explanation:"Every building housing multiple networked computers requires its own concentrating switch to form the local building LAN.",hint:"One switch per block."},{id:17,question:"In Medanta Hospital, Admin Block (140 PCs) is selected as the Server block. Distances: Admin-OPD: 70m, Admin-ICU: 120m, Admin-Pharmacy: 50m. In a Star topology, which link requires a repeater?",options:["The link between Admin and ICU (120 meters)","The link between Admin and OPD (70 meters)","The link between Admin and Pharmacy (50 meters)","None of the links"],correctAnswer:0,explanation:"Only the Admin-ICU link (120m) exceeds the 100-meter threshold, so it alone requires a repeater.",hint:"Only the distance greater than 100m needs a repeater."},{id:18,question:"In a CBSE question: 'The management wants to allow branch managers to securely access the central ERP database from home over public internet.' Suggest the technology.",options:["VPN (Virtual Private Network)","Public FTP","Telnet without password","Dial-up bulletin board"],correctAnswer:0,explanation:"A VPN (Virtual Private Network) creates an encrypted tunnel across the public internet, allowing remote users to securely interact with private enterprise networks.",hint:"Encrypted virtual tunnel over the public internet."},{id:19,question:"In CBSE case studies, why is a Switch consistently preferred over a Hub in modern campus recommendations?",options:["A switch sends data unicast only to the intended destination MAC address, eliminating collisions and maximizing bandwidth","A switch is cheaper than a hub","A hub requires specialized fiber optic connectors","A switch operates without electricity"],correctAnswer:0,explanation:"Switches maintain MAC address tables and forward frames directly to target ports (unicast), whereas hubs broadcast all packets to all ports, degrading performance.",hint:"Intelligent packet forwarding based on MAC address tables."},{id:20,question:"In a CBSE Case Study: 'Alpha Bank' wants to connect its Head Office in Mumbai to an automated teller machine (ATM) installed in a remote rural village with no landline or cellular towers. Suggest the best medium.",options:["VSAT (Very Small Aperture Terminal) / Satellite link","Underground Fiber cable","Infrared beam","Wi-Fi dongle"],correctAnswer:0,explanation:"VSAT satellite communication operates via geostationary satellites and dish antennas, providing reliable banking connectivity to remote rural locations devoid of terrestrial cables.",hint:"Satellite dish terminal commonly seen on top of bank ATMs."},{id:21,question:"When drawing the cable layout diagram in CBSE board answer sheets, what must a student clearly indicate to score full 1 mark?",options:["Draw blocks as labeled boxes with connecting lines indicating the topology (Star or Bus) and write the distance on each link","Draw realistic pictures of trees and roads","Write the MAC address of every computer","Draw electrical wiring diagrams with resistors"],correctAnswer:0,explanation:"CBSE examiners look for clear labeled block diagrams with lines connecting the blocks, identified topology name, and link distances noted.",hint:"Clear schematic box diagram with block names, connecting links, and distances."},{id:22,question:"In CBSE Case Studies, if distance between Block X and Block Y is given as 95 meters, does it strictly require a repeater according to standard CBSE marking schemes?",options:["No, because 95m is within the 100-meter Ethernet UTP transmission threshold (marking schemes accept 'No repeater needed as distance is < 100m')","Yes, repeaters are mandatory whenever distance exceeds 50m","Yes, repeaters are needed every 10 meters","Repeaters cannot operate under 200m"],correctAnswer:0,explanation:"In standard CBSE evaluation, distances <= 100m do not require a repeater. (Some older schemes used 70-80m, but 100m is the universally accepted physical standard).",hint:"Ethernet UTP limit is 100 meters."},{id:23,question:"In CBSE Case Studies, which device connects the campus local area network to the Internet Service Provider (ISP) network?",options:["Router (or Modem/Gateway)","Repeater","RJ-45 connector","Patch panel"],correctAnswer:0,explanation:"A Router or Gateway routes packets between different network subnets and interfaces the campus LAN with the wide area ISP network.",hint:"Directs packets between different networks and interfaces with the ISP."},{id:24,question:"In CBSE Case Study Questions: 'The company is worried about malware and viruses downloading from employee web browsing. Suggest a software solution.'",options:["Antivirus / Unified Threat Management (UTM) software with automatic updates","Database management software","Python IDE","Spreadsheet application"],correctAnswer:0,explanation:"Antivirus and endpoint security software actively scan web traffic, email attachments, and local drives to neutralize malicious threats and viruses.",hint:"Security software that detects and eradicates computer viruses."},{id:25,question:"What is the ideal strategy to ensure 100% full marks in the CBSE 4-mark Case Study question?",options:["State the 80-20 rule for server placement, draw a clear labeled Star/Bus diagram, check distances against 100m for repeaters, place switches in every block, and give exact technical terms (VoIP/Fiber/Firewall)","Write lengthy essays without naming specific devices","Skip drawing the layout diagram","Only answer sub-parts (a) and (b)"],correctAnswer:0,explanation:"The formula for 4/4 marks: (1) Server in max-PC block with 80-20 justification, (2) Labeled layout with topology name, (3) Repeaters (>100m) & Hub/Switch in every block, (4) Precise service/protocol recommendation.",hint:"Rigorous step-by-step adherence to CBSE rubric criteria."}],b=`CBSE CLASS 12 COMPUTER SCIENCE (083) - QUICK REVISION NOTE\r
TOPIC 9: 10 SOLVED PAST CBSE BOARD 4-MARK CASE STUDIES & MODEL ANSWERS\r
\r
=============================================================================\r
THE UNIVERSAL 4-MARK CBSE CASE STUDY QUESTION STRUCTURE:\r
A company / school / hospital has 4-5 wings or blocks with:\r
1. Table 1: Distances between blocks (in meters or km).\r
2. Table 2: Number of computers installed in each block.\r
\r
Standard 4 Sub-questions (1 Mark each):\r
(a) Suggest the most suitable block to install the SERVER with justification.\r
(b) Suggest the best CABLE LAYOUT (Star or Bus) to connect all blocks. Draw layout.\r
(c) Suggest the placement of REPEATER and HUB/SWITCH with justification.\r
(d) Suggest one hardware/software/service recommendation (e.g. Video conferencing,\r
    VoIP, Firewall, High-speed medium, Remote branch link, or Intranet).\r
=============================================================================\r
\r
MODEL SOLUTIONS TEMPLATE (100% EXAM ACCURACY):\r
\r
1. SERVER PLACEMENT:\r
   - Rule: Always place the server in the block with the MAXIMUM NUMBER OF COMPUTERS.\r
   - Justification: "As per the 80-20 rule of network traffic, placing the server where maximum\r
     computers are located minimizes inter-building data traffic and avoids network bottlenecks."\r
\r
2. CABLE LAYOUT:\r
   - Star Layout: Connect each peripheral block directly to the central Server Block.\r
     Total Length = Sum of distances from Server Block to each other block.\r
     Advantage: Fault-tolerant, independent links, high performance.\r
   - Bus Layout: Connect all blocks linearly using the shortest total path (Minimum Spanning Tree).\r
     Advantage: Minimizes total cable installation cost.\r
\r
3. REPEATER & HUB/SWITCH PLACEMENT:\r
   - Repeater: Required only when the distance between any two directly connected blocks\r
     EXCEEDS 100 meters (or 70-80 meters as per some board rubrics).\r
     Reason: "To regenerate and amplify weakened signals over long distances."\r
   - Hub/Switch: Required in EVERY BLOCK having multiple computers.\r
     Reason: "To interconnect all local workstations within that block into a local LAN segment."\r
\r
4. HARDWARE / PROTOCOL / SERVICE RECOMMENDATIONS:\r
   - Inter-block high-speed link: Optical Fiber Cable.\r
   - Indoor LAN cabling: UTP (Cat6) Twisted Pair Cable.\r
   - Voice/Video meetings: VoIP protocol, Webcams, Microphones, Video Conferencing service.\r
   - Perimeter Security: Hardware or Software Firewall.\r
   - Remote branch in hilly/distant area: Radio waves, Microwave link, or Satellite link (VSAT).\r
   - Secure remote employee access: VPN (Virtual Private Network).\r
`,w=`"""\r
CBSE Class 12 Computer Science (083)\r
Topic 9: Automated 4-Mark Network Case Study Problem Solver\r
Calculates:\r
1. Optimal Server Block (80-20 rule)\r
2. Star Topology Cable Length\r
3. Bus Topology (Minimum Spanning Tree) Cable Length\r
4. Repeater placements (links > 100m)\r
5. Switch requirements per block\r
"""\r
\r
import heapq\r
\r
class CaseStudySolver:\r
    def __init__(self, title, computers, distances):\r
        self.title = title\r
        self.computers = computers      # dict: block -> count\r
        self.distances = distances      # dict: (b1, b2) -> distance in meters\r
        \r
    def get_server_block(self):\r
        server_block = max(self.computers.items(), key=lambda x: x[1])\r
        return server_block\r
        \r
    def solve_star_topology(self):\r
        server, count = self.get_server_block()\r
        star_links = []\r
        total_cable = 0\r
        repeaters_needed = []\r
        \r
        for block in self.computers:\r
            if block == server:\r
                continue\r
            pair = (server, block) if (server, block) in self.distances else (block, server)\r
            dist = self.distances.get(pair, 9999)\r
            star_links.append((server, block, dist))\r
            total_cable += dist\r
            if dist > 100:\r
                repeaters_needed.append(f"{server} <-> {block} ({dist}m)")\r
                \r
        return {\r
            "center": server,\r
            "links": star_links,\r
            "total_cable_m": total_cable,\r
            "repeaters": repeaters_needed\r
        }\r
        \r
    def solve_bus_topology_mst(self):\r
        # Kruskal's or Prim's algorithm for Minimum Spanning Tree\r
        nodes = list(self.computers.keys())\r
        edges = []\r
        for (u, v), d in self.distances.items():\r
            edges.append((d, u, v))\r
        edges.sort()\r
        \r
        parent = {n: n for n in nodes}\r
        def find(i):\r
            if parent[i] == i:\r
                return i\r
            parent[i] = find(parent[i])\r
            return parent[i]\r
            \r
        def union(i, j):\r
            root_i = find(i)\r
            root_j = find(j)\r
            if root_i != root_j:\r
                parent[root_i] = root_j\r
                return True\r
            return False\r
            \r
        mst_links = []\r
        total_dist = 0\r
        repeaters = []\r
        \r
        for d, u, v in edges:\r
            if union(u, v):\r
                mst_links.append((u, v, d))\r
                total_dist += d\r
                if d > 100:\r
                    repeaters.append(f"{u} <-> {v} ({d}m)")\r
                    \r
        return {\r
            "links": mst_links,\r
            "total_cable_m": total_dist,\r
            "repeaters": repeaters\r
        }\r
        \r
    def print_complete_cbse_model_answer(self):\r
        server, count = self.get_server_block()\r
        star = self.solve_star_topology()\r
        bus = self.solve_bus_topology_mst()\r
        \r
        print("=" * 70)\r
        print(f"  CBSE BOARD MODEL SOLUTION: {self.title}")\r
        print("=" * 70)\r
        print(f"(a) SERVER PLACEMENT & JUSTIFICATION:")\r
        print(f"    Suggested Block: {server} (Hosts {count} computers).")\r
        print(f"    Justification: According to the 80-20 rule, placing the server in")\r
        print(f"    the block with maximum computers optimizes network traffic and")\r
        print(f"    minimizes inter-block bandwidth congestion.\r
")\r
        \r
        print(f"(b) CABLE LAYOUT RECOMMENDATION:")\r
        print(f"    Option 1: Star Topology (Hub-and-Spoke with {server} as center):")\r
        for u, v, d in star['links']:\r
            print(f"       * {u} --- {v}: {d} meters")\r
        print(f"       Total Cable Required: {star['total_cable_m']} meters.")\r
        print(f"    Option 2: Bus Topology (Minimum Spanning Tree):")\r
        for u, v, d in bus['links']:\r
            print(f"       * {u} --- {v}: {d} meters")\r
        print(f"       Total Cable Required: {bus['total_cable_m']} meters.\r
")\r
        \r
        print(f"(c) REPEATER & HUB/SWITCH PLACEMENT:")\r
        print(f"    * Hub / Switch: Required in EVERY block ({', '.join(self.computers.keys())})")\r
        print(f"      to connect multiple computers within each local block LAN.")\r
        print(f"    * Repeater for Star Layout: {'None needed (<100m)' if not star['repeaters'] else ', '.join(star['repeaters'])}")\r
        print(f"    * Repeater for Bus Layout: {'None needed (<100m)' if not bus['repeaters'] else ', '.join(bus['repeaters'])}\r
")\r
        \r
        print(f"(d) HARDWARE & CONNECTIVITY RECOMMENDATIONS:")\r
        print(f"    * Best Medium between Blocks: Fiber Optic Cable (high speed & zero EMI).")\r
        print(f"    * Video Conferencing: VoIP protocol, Webcams, Microphones, Speakers.")\r
        print(f"    * Network Boundary Security: Hardware Firewall.\r
")\r
\r
if __name__ == "__main__":\r
    # CBSE 2023 Sample Paper Case Study: 'TechUp Enterprise'\r
    sample_computers = {\r
        "Admin": 110,\r
        "Sales": 45,\r
        "Accounts": 60,\r
        "HR": 25\r
    }\r
    sample_distances = {\r
        ("Admin", "Sales"): 40,\r
        ("Admin", "Accounts"): 60,\r
        ("Admin", "HR"): 90,\r
        ("Sales", "Accounts"): 110,\r
        ("Sales", "HR"): 130,\r
        ("Accounts", "HR"): 75\r
    }\r
    \r
    solver = CaseStudySolver("TechUp Enterprise Case Study", sample_computers, sample_distances)\r
    solver.print_complete_cbse_model_answer()\r
`;function A(){return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-amber-400 mb-2",children:[e.jsx(i,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-amber-950/80 px-2.5 py-1 rounded-md border border-amber-800/60",children:"CBSE Examination Mastery · Guaranteed 4/4 Marks"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Solving 10 Past CBSE Board Examination 4-Mark Case Studies with Model Answers"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Comprehensive step-by-step solutions to authentic CBSE Board exam case studies. Master the standard 4-part structure: Server Placement, Cable Layout, Repeater & Switch placement, and Advanced Technology recommendations."})]}),e.jsx(n,{teacherName:"Sukanta Hui",experienceYears:"27+",designation:"Senior Computer Science Faculty & Academic Consultant",institution:"Coder & AccoTax, Barrackpore",message:"The 4-mark case study question in Section E is the most reliable scoring question in the entire 70-mark CBSE Computer Science paper. The questions are 100% predictable: Sub-question (a) is always Server Placement, (b) is Cable Layout, (c) is Repeater/Switch placement, and (d) is Protocol or Medium selection. If you follow the systematic 4-step algorithm shown on this page, you are guaranteed 4 out of 4 marks!"}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 shadow-lg space-y-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400",children:[e.jsx(o,{className:"w-6 h-6"}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"The Proven 4-Mark Examination Rubric"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-lg border border-slate-700/70 hover:border-emerald-500/50 transition-all",children:[e.jsxs("div",{className:"flex items-center justify-between text-emerald-400 font-bold text-sm mb-2",children:[e.jsxs("span",{className:"flex items-center space-x-2",children:[e.jsx(l,{className:"w-4 h-4"}),e.jsx("span",{children:"Sub-Part (a): Server Placement"})]}),e.jsx("span",{className:"bg-emerald-950 px-2 py-0.5 rounded text-xs border border-emerald-800",children:"1 Mark"})]}),e.jsx("p",{className:"text-white font-semibold",children:"The 80-20 Rule"}),e.jsxs("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:["Name the block containing the ",e.jsx("span",{className:"text-emerald-400 font-bold",children:"maximum number of computers"}),'. Mandatory justification: "Placing the server in the block with maximum workstations minimizes inter-building network traffic and bandwidth congestion."']})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-lg border border-slate-700/70 hover:border-sky-500/50 transition-all",children:[e.jsxs("div",{className:"flex items-center justify-between text-sky-400 font-bold text-sm mb-2",children:[e.jsxs("span",{className:"flex items-center space-x-2",children:[e.jsx(c,{className:"w-4 h-4"}),e.jsx("span",{children:"Sub-Part (b): Cable Layout"})]}),e.jsx("span",{className:"bg-sky-950 px-2 py-0.5 rounded text-xs border border-sky-800",children:"1 Mark"})]}),e.jsx("p",{className:"text-white font-semibold",children:"Star or Bus Topology"}),e.jsx("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:"Draw neat labeled boxes with connecting lines. Star layout connects every block to the Server block. Bus layout connects blocks sequentially with minimum total cable distance (MST)."})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-lg border border-slate-700/70 hover:border-amber-500/50 transition-all",children:[e.jsxs("div",{className:"flex items-center justify-between text-amber-400 font-bold text-sm mb-2",children:[e.jsxs("span",{className:"flex items-center space-x-2",children:[e.jsx(d,{className:"w-4 h-4"}),e.jsx("span",{children:"Sub-Part (c): Repeater & Switch"})]}),e.jsx("span",{className:"bg-amber-950 px-2 py-0.5 rounded text-xs border border-amber-800",children:"1 Mark"})]}),e.jsx("p",{className:"text-white font-semibold",children:"Distance & Concentration Rules"}),e.jsxs("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:[e.jsx("span",{className:"text-amber-400 font-bold",children:"Repeater:"})," Required only on links > 100 meters to amplify weakened signals.",e.jsx("br",{}),e.jsx("span",{className:"text-amber-400 font-bold",children:"Hub / Switch:"})," Required in ",e.jsx("span",{className:"underline",children:"every block"})," having multiple computers."]})]}),e.jsxs("div",{className:"bg-slate-900/80 p-5 rounded-lg border border-slate-700/70 hover:border-purple-500/50 transition-all",children:[e.jsxs("div",{className:"flex items-center justify-between text-purple-400 font-bold text-sm mb-2",children:[e.jsxs("span",{className:"flex items-center space-x-2",children:[e.jsx(m,{className:"w-4 h-4"}),e.jsx("span",{children:"Sub-Part (d): Protocol / Service / Medium"})]}),e.jsx("span",{className:"bg-purple-950 px-2 py-0.5 rounded text-xs border border-purple-800",children:"1 Mark"})]}),e.jsx("p",{className:"text-white font-semibold",children:"Domain-Specific Recommendation"}),e.jsx("p",{className:"text-xs text-slate-300 mt-2 leading-relaxed",children:"Video calls: VoIP protocol, Webcam, Mic. Perimeter security: Firewall. Long-distance branch: Radio waves or Satellite. High-speed inter-block link: Optical Fiber Cable."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/40 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(h,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Case Study Walkthrough: 'Vidya Bharati University' (CBSE 2023)"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900 p-4 rounded border border-slate-700",children:[e.jsx("p",{className:"font-bold text-slate-200 mb-2",children:"Table 1: Distances between Blocks"}),e.jsxs("ul",{className:"space-y-1 text-slate-300",children:[e.jsx("li",{children:"• Admin Block to Academic Wing: 45 m"}),e.jsx("li",{children:"• Admin Block to Library Wing: 125 m"}),e.jsx("li",{children:"• Admin Block to Hostel Wing: 160 m"}),e.jsx("li",{children:"• Academic Wing to Library Wing: 60 m"}),e.jsx("li",{children:"• Library Wing to Hostel Wing: 50 m"})]})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded border border-slate-700",children:[e.jsx("p",{className:"font-bold text-slate-200 mb-2",children:"Table 2: Number of Computers"}),e.jsxs("ul",{className:"space-y-1 text-slate-300",children:[e.jsx("li",{children:"• Academic Wing: 130 computers"}),e.jsx("li",{children:"• Admin Block: 35 computers"}),e.jsx("li",{children:"• Library Wing: 40 computers"}),e.jsx("li",{children:"• Hostel Wing: 20 computers"})]})]})]}),e.jsxs("div",{className:"bg-slate-900/90 p-4 rounded border border-slate-700 text-sm space-y-2",children:[e.jsx("p",{className:"text-emerald-400 font-bold",children:"Examiner's Model Answer:"}),e.jsxs("p",{children:[e.jsx("strong",{children:"(a) Server:"})," Academic Wing (hosts maximum computers: 130), as per 80-20 rule."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"(b) Cable Layout:"})," Star layout connected to Academic Wing, OR Bus layout connecting Academic - Admin (45m), Academic - Library (60m), and Library - Hostel (50m) = 155m total."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"(c) Devices:"})," Repeater needed if directly connecting Admin to Hostel (160m > 100m). Hub/Switch in EVERY block."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"(d) Connecting City Branch 20 km away:"})," Radio Waves / Microwave or Optical Fiber."]})]})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(t,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Interactive Python Simulator: CBSE Case Study Solver Engine"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Run this automated solver script to calculate server placement, Star vs Bus distances, and repeater requirements for any CBSE problem:"}),e.jsx(a,{filename:"case_study_solver_engine.py",code:w})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(t,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Summary Note"})]}),e.jsx(s,{title:"10 Solved CBSE Case Studies - Quick Revision",content:b})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(u,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Authentic CBSE Board Assessment Questions"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Test your diagnostic skills across past CBSE case study scenarios:"}),e.jsx(r,{questions:p})]})]})}export{A as default};
