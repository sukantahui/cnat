import{b as c,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as d}from"./TeacherSukantaHui-B4pvtV7J.js";import{F as m}from"./FAQTemplate-16IfroqC.js";import{P as h}from"./PlainTextPrint-C6NaUtnE.js";import{a1 as p,D as u,f,g as b,F as x,a9 as g}from"./vendor-icons-JkhsCBm6.js";const w=[{id:1,question:"Which transmission medium is recommended for an indoor LAN when workstations are within 80 meters of the central switch?",options:["Cat-6 UTP Cable","Single-Mode Optical Fiber","Satellite Link","Coaxial 10BASE5"],answer:"Cat-6 UTP Cable",explanation:"For indoor runs under 100 meters, Cat-6 UTP is standard, flexible, and the most economical option.",hint:"Under 100 meters within a building."},{id:2,question:"What physical process allows light signals to stay trapped within the glass core of an optical fiber?",options:["Total Internal Reflection","Optical Diffraction","Refraction","Polarization"],answer:"Total Internal Reflection",explanation:"Light reflects continuously inside the denser core when the angle of incidence exceeds the critical angle.",hint:"Total Internal Reflection."},{id:3,question:"Why do terrestrial microwave systems require relay towers every 40 to 50 km?",options:["Because Earth's curvature blocks the direct line of sight","Because batteries die after 50 km","Because air density drops after 50 km","Because government regulations mandate it"],answer:"Because Earth's curvature blocks the direct line of sight",explanation:"Microwaves travel in straight lines; the curvature of the Earth creates an obstacle beyond 40-50 km.",hint:"Earth curvature blocks straight-line signals."},{id:4,question:"What is the orbital altitude of Geostationary satellites above the equator?",options:["35,786 km (~36,000 km)","2,000 km","500 km","100,000 km"],answer:"35,786 km (~36,000 km)",explanation:"GEO satellites orbit at exactly 35,786 km where their orbital period matches Earth's 24-hour day.",hint:"Roughly 36,000 km."},{id:5,question:"How many bits are in one Megabyte (MB)?",options:["8,388,608 bits","1,000,000 bits","8,000 bits","1,048,576 bits"],answer:"8,388,608 bits",explanation:"1 MB = 1024 KB = 1024 * 1024 Bytes = 1,048,576 Bytes * 8 bits = 8,388,608 bits.",hint:"1024 * 1024 * 8."},{id:6,question:"Why must Uplink and Downlink frequencies differ in satellite communications?",options:["To prevent self-interference and feedback between the satellite's receiver and transmitter","Because space law requires two frequencies","Because higher frequencies only travel downwards","To save rocket fuel"],answer:"To prevent self-interference and feedback between the satellite's receiver and transmitter",explanation:"Using different frequency bands prevents the satellite's strong downlink transmitter from swamping its sensitive uplink receiver.",hint:"Prevents transmitter feedback into the receiver."},{id:7,question:"Which transmission mode allows data transmission in both directions, but only one direction at a time?",options:["Half-Duplex","Full-Duplex","Simplex","Multiplex"],answer:"Half-Duplex",explanation:"Half-Duplex permits two-way communication, but not simultaneously (e.g. walkie-talkie).",hint:"Both directions, but alternating."},{id:8,question:"Which transmission mode allows data to flow in both directions simultaneously?",options:["Full-Duplex","Half-Duplex","Simplex","Asynchronous"],answer:"Full-Duplex",explanation:"Full-Duplex allows concurrent simultaneous transmission and reception (e.g. telephone).",hint:"Simultaneous bidirectional communication."},{id:9,question:"What is the characteristic impedance of standard baseband RG-58 coaxial cable?",options:["50 Ohms","75 Ohms","100 Ohms","300 Ohms"],answer:"50 Ohms",explanation:"Baseband digital coaxial cables have a characteristic impedance of 50 Ohms.",hint:"Baseband digital coax is 50 Ohms."},{id:10,question:"What is the characteristic impedance of broadband RG-6 coaxial cable used for cable TV?",options:["75 Ohms","50 Ohms","100 Ohms","120 Ohms"],answer:"75 Ohms",explanation:"Broadband coaxial cable designed for analog RF and CATV has an impedance of 75 Ohms.",hint:"Cable TV coax is 75 Ohms."},{id:11,question:"Which connector is used to terminate Cat-6 twisted pair cables for Ethernet?",options:["RJ-45","BNC","RJ-11","SC connector"],answer:"RJ-45",explanation:"RJ-45 (Registered Jack 45) is the 8-pin connector for twisted pair Ethernet cables.",hint:"8-pin Registered Jack."},{id:12,question:"Which optical connector has a square push-pull snap-in mechanism?",options:["SC connector","ST connector","BNC connector","F-type connector"],answer:"SC connector",explanation:"SC (Subscriber Connector / Square Connector) features a push-pull square body.",hint:"Square push-pull connector."},{id:13,question:"Why is infrared transmission unable to communicate between two adjacent rooms?",options:["Infrared waves cannot penetrate opaque solid walls","Infrared travels too fast to turn corners","Infrared is absorbed by oxygen in hallways","Infrared is only for satellites"],answer:"Infrared waves cannot penetrate opaque solid walls",explanation:"Infrared wavelengths are optical and cannot pass through solid walls, confining signals to a single room.",hint:"Solid walls block infrared."},{id:14,question:"What agency funded the development of ARPANET in 1969?",options:["DARPA (Defense Advanced Research Projects Agency, US DoD)","CERN (European Organization for Nuclear Research)","Microsoft Corporation","United Nations"],answer:"DARPA (Defense Advanced Research Projects Agency, US DoD)",explanation:"ARPANET was funded by the US Department of Defense's Advanced Research Projects Agency (DARPA).",hint:"Advanced Research Projects Agency."},{id:15,question:"In what decade did NSFNET establish its high-speed academic backbone network connecting supercomputers?",options:["Mid-1980s (1986)","1950s","2010s","1970s"],answer:"Mid-1980s (1986)",explanation:"NSFNET was created by the US National Science Foundation in 1986.",hint:"Mid-1980s."},{id:16,question:"What is the frequency range of Radio Waves under the CBSE networking syllabus?",options:["3 kHz to 1 GHz","1 GHz to 300 GHz","300 GHz to 400 THz","400 THz to 750 THz"],answer:"3 kHz to 1 GHz",explanation:"Radio waves span 3 kHz to 1 GHz, while microwaves cover 1 GHz to 300 GHz.",hint:"3 kilohertz to 1 gigahertz."},{id:17,question:"What is the frequency range of Microwaves?",options:["1 GHz to 300 GHz","3 kHz to 1 GHz","300 GHz to 400 THz","100 MHz to 500 MHz"],answer:"1 GHz to 300 GHz",explanation:"Microwaves operate between 1 GHz and 300 GHz.",hint:"1 to 300 Gigahertz."},{id:18,question:"What is the typical core diameter of Single-Mode Optical Fiber?",options:["8 to 10 micrometers (µm)","50 to 62.5 micrometers (µm)","1 millimeter","100 nanometers"],answer:"8 to 10 micrometers (µm)",explanation:"Single-Mode fiber has a narrow core of ~9 µm to restrict propagation to a single light ray path.",hint:"Under 10 microns."},{id:19,question:"Why is Optical Fiber the most secure guided medium against eavesdropping?",options:["It does not radiate electromagnetic energy and physical taps cause immediate optical power drops","It requires a password to light up","Glass is naturally encrypted","Fiber only transmits during business hours"],answer:"It does not radiate electromagnetic energy and physical taps cause immediate optical power drops",explanation:"Non-conductive glass emits no electromagnetic fields, and physical intrusion disrupts the light path, raising network alarms.",hint:"No radiated fields and physical tampering is immediately detected."},{id:20,question:"What does 'VSAT' stand for in satellite communications?",options:["Very Small Aperture Terminal","Variable Space Antenna Technology","Virtual Satellite Audio Transmission","Velocity Sensor Array Transmitter"],answer:"Very Small Aperture Terminal",explanation:"VSAT stands for Very Small Aperture Terminal, referring to compact dish antennas for remote sites.",hint:"Very Small Aperture Terminal."},{id:21,question:"What is the round-trip latency experienced over a Geostationary satellite link?",options:["Approx. 250 - 500 milliseconds","1 millisecond","5 seconds","1 minute"],answer:"Approx. 250 - 500 milliseconds",explanation:"Due to the 36,000 km distance to GEO orbit, speed-of-light propagation creates roughly half a second of latency.",hint:"Roughly half a second."},{id:22,question:"How many Geostationary satellites are sufficient to achieve worldwide coverage (excluding polar caps)?",options:["3 satellites","1 satellite","12 satellites","24 satellites"],answer:"3 satellites",explanation:"Three GEO satellites spaced 120 degrees apart provide global line of sight.",hint:"Three satellites."},{id:23,question:"Which transmission medium is best suited to connect a main city office to a remote oil rig 200 km offshore?",options:["Satellite Link","Cat-6 UTP Cable","Coaxial Cable","Infrared Transmitter"],answer:"Satellite Link",explanation:"Deep offshore ocean locations lack terrestrial infrastructure, making satellite communication the only viable medium.",hint:"Deep offshore connectivity."},{id:24,question:"What is the maximum segment length of UTP cable without a repeater?",options:["100 meters","50 meters","185 meters","500 meters"],answer:"100 meters",explanation:"Ethernet copper twisted pair standards mandate a maximum segment length of 100 meters.",hint:"One hundred meters."},{id:25,question:"Which component of an optical fiber has a higher refractive index?",options:["Core (n1 > n2)","Cladding (n2 > n1)","Outer Jacket","Kevlar yarn"],answer:"Core (n1 > n2)",explanation:"For Total Internal Reflection to occur, the core must be optically denser than the cladding: n1 > n2.",hint:"Core is optically denser."}],y=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT II: COMPUTER NETWORKS (10 MARKS)\r
SEGMENT 4: MODULE 1 (004_001) - MASTER REVISION COMPENDIUM & LABORATORY PACKAGE\r
\r
1. SUMMARY OF MODULE 1 CURRICULUM:\r
   - Evolution of Networking: ARPANET (1969, US DoD), NSFNET (mid-1980s, academic research), Interspace, and the modern Internet.\r
   - Data Communication Components: Sender, Receiver, Message, Medium, Protocol (the rule set governing exchange).\r
   - Measuring Capacity: Bandwidth (Hertz vs bps), Transfer Rates (bps, Kbps, Mbps, Gbps, Tbps).\r
     * Calculation rule: 1 Byte = 8 bits. Divide file size in bits by transfer rate in bps to get transfer time.\r
   - Transmission Modes:\r
     * Simplex: Unidirectional flow only (Keyboard to CPU, TV broadcast).\r
     * Half-Duplex: Both directions, but only one at a time (Walkie-talkie).\r
     * Full-Duplex: Both directions simultaneously (Telephone, modern Ethernet switch).\r
   - Guided Transmission Media:\r
     * Twisted Pair Cable: UTP (cheap, flexible, standard LANs) vs STP (shielded against extreme EMI, industrial). Segment limit: 100 meters. Connector: RJ-45.\r
     * Coaxial Cable: 4 concentric layers (core, dielectric, shield, jacket). Baseband (50 Ohm, 10BASE2/10BASE5) vs Broadband (75 Ohm, CATV). Terminator: 50 Ohm BNC.\r
     * Optical Fiber: Total Internal Reflection (n_core > n_cladding, theta_i > theta_c). Single-mode (laser, long distance) vs Multi-mode (LED, campus LANs). 100% EMI immune.\r
   - Unguided Transmission Media:\r
     * Radio Waves: 3 kHz to 1 GHz, omnidirectional, penetrates walls, AM/FM/Cellular/Wi-Fi.\r
     * Microwaves: 1 GHz to 300 GHz, unidirectional focused beam, line of sight, repeater towers every 40-50 km due to Earth curvature.\r
     * Infrared: 300 GHz to 400 THz, short range (< 10m), stopped by solid walls (high security), TV remotes, IrDA.\r
     * Satellite Communication: GEO at 35,786 km, 24-hr orbit, Uplink (higher freq) != Downlink (lower freq) to prevent feedback, transponder, latency ~250-500ms, VSAT.\r
   - Case Study Decision Guidelines:\r
     * <= 100m within building -> Cat-6 UTP Cable.\r
     * 100m - 5km inter-building -> Optical Fiber Cable.\r
     * Hilly terrain / river / busy highway -> Terrestrial Microwave.\r
     * Remote island / offshore / rural desert -> Satellite (VSAT).`,r=`"""\r
CBSE Class 12 Computer Science - Unit II: Computer Networks\r
Segment 4 Module 1: Comprehensive Network Evolution & Transmission Media Master Lab\r
Author: Sukanta Hui, Coder & AccoTax\r
"""\r
\r
import math\r
\r
class NetworkMediaMasterLab:\r
    @staticmethod\r
    def file_transfer_calculator(file_size_mb: float, transfer_rate_mbps: float) -> dict:\r
        """Calculates exact time to transfer a file over a given network channel."""\r
        file_size_bits = file_size_mb * 8.0 * 1024.0 * 1024.0\r
        channel_rate_bps = transfer_rate_mbps * 1e6\r
        transfer_time_sec = file_size_bits / channel_rate_bps\r
        return {\r
            "file_size_mb": file_size_mb,\r
            "transfer_rate_mbps": transfer_rate_mbps,\r
            "time_seconds": round(transfer_time_sec, 3),\r
            "time_minutes": round(transfer_time_sec / 60.0, 2)\r
        }\r
\r
    @staticmethod\r
    def fiber_tir_evaluator(n_core: float, n_cladding: float, incident_angle_deg: float) -> dict:\r
        """Evaluates Total Internal Reflection inside an optical fiber."""\r
        if n_cladding >= n_core:\r
            return {"error": "Core index must be strictly greater than cladding index."}\r
        crit_angle_deg = math.degrees(math.asin(n_cladding / n_core))\r
        tir = incident_angle_deg > crit_angle_deg\r
        return {\r
            "critical_angle_deg": round(crit_angle_deg, 2),\r
            "incident_angle_deg": incident_angle_deg,\r
            "total_internal_reflection": tir,\r
            "status": "GUIDED THROUGH CORE" if tir else "LEAKED INTO CLADDING"\r
        }\r
\r
    @staticmethod\r
    def microwave_horizon_distance(tower_height_m: float) -> float:\r
        """Horizon distance (km) for a tower of height h meters over Earth curvature."""\r
        return 3.57 * math.sqrt(tower_height_m)\r
\r
    @staticmethod\r
    def geo_satellite_latency_ms() -> float:\r
        """Round trip propagation latency to Geostationary orbit (35,786 km)."""\r
        altitude_km = 35786.0\r
        c_km_s = 300000.0\r
        one_way = (2 * altitude_km) / c_km_s\r
        return round(one_way * 1000.0, 1)\r
\r
def run_all_demonstrations():\r
    print("=" * 75)\r
    print("CBSE CLASS 12 COMPUTER SCIENCE - NETWORKS MASTER LABORATORY SUITE")\r
    print("=" * 75)\r
\r
    lab = NetworkMediaMasterLab()\r
\r
    # 1. Transfer Time Calculation\r
    print("\\n[1. Network Data Transfer Time Calculation]")\r
    res1 = lab.file_transfer_calculator(file_size_mb=250.0, transfer_rate_mbps=50.0)\r
    print(f"  * 250 MB file across a 50 Mbps broadband connection:")\r
    print(f"      Time: {res1['time_seconds']} seconds ({res1['time_minutes']} minutes)")\r
\r
    # 2. Fiber Optic TIR Test\r
    print("\\n[2. Optical Fiber Total Internal Reflection Verification]")\r
    res2 = lab.fiber_tir_evaluator(n_core=1.48, n_cladding=1.46, incident_angle_deg=82.0)\r
    print(f"  * Core n1=1.48, Cladding n2=1.46, Angle=82.0°:")\r
    print(f"      Critical Angle: {res2['critical_angle_deg']}° -> Status: {res2['status']}")\r
\r
    # 3. Microwave Tower Horizon\r
    print("\\n[3. Microwave Tower Line-of-Sight Distance]")\r
    h = 45.0\r
    horizon = lab.microwave_horizon_distance(h)\r
    print(f"  * Microwave tower of height {h}m has a geometric horizon of: {horizon:.2f} km")\r
    print(f"      Two identical 45m towers can be separated by up to: {2 * horizon:.2f} km")\r
\r
    # 4. Satellite Delay\r
    print("\\n[4. Geostationary Satellite Round-Trip Latency]")\r
    lat = lab.geo_satellite_latency_ms()\r
    print(f"  * GEO Orbit (35,786 km) One-Way Latency: {lat} ms (Round-Trip: {2 * lat} ms)")\r
\r
if __name__ == "__main__":\r
    run_all_demonstrations()`;function S(){const[n,a]=c.useState(!1),s=()=>{navigator.clipboard.writeText(r),a(!0),setTimeout(()=>a(!1),2e3)},o=()=>{const l=new Blob([r],{type:"text/x-python;charset=utf-8"}),i=URL.createObjectURL(l),t=document.createElement("a");t.href=i,t.download="network_media_master_lab.py",document.body.appendChild(t),t.click(),document.body.removeChild(t),URL.revokeObjectURL(i)};return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit II · Segment 4 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full",children:"Laboratory & Revision Package"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Master Laboratory Package & Quick Revision Notes"}),e.jsx("p",{className:"text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed",children:"Consolidate your study of Computer Network Evolution, Communication Channels, and Transmission Media. Download the master Python network simulation suite, export printable high-yield board revision notes, and prepare for the diagnostic assessment."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-blue-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-blue-500/10 rounded-xl text-blue-400",children:e.jsx(p,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Master Python Simulation Suite"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Complete runnable network calculations script (.py)"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Includes transfer rate calculators, fiber optic Total Internal Reflection evaluators, microwave horizon distance estimators, and Geostationary satellite latency models."}),e.jsxs("div",{className:"pt-2 flex flex-wrap gap-3",children:[e.jsxs("button",{onClick:o,className:"inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg",children:[e.jsx(u,{size:15})," Download Python Script (.py)"]}),e.jsxs("button",{onClick:s,className:"inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all border border-slate-700",children:[n?e.jsx(f,{size:15,className:"text-emerald-400"}):e.jsx(b,{size:15}),n?"Copied to Clipboard!":"Copy Source Code"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/30 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-3 bg-sky-500/10 rounded-xl text-sky-400",children:e.jsx(x,{size:24})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white",children:"Concise Revision Compendium"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Formatted study notes ready for printing and revision"})]})]}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Summarizes all critical CBSE Class 12 board examination rules, transmission media comparisons, bandwidth formulas, and case study selection guidelines."}),e.jsx("div",{className:"pt-2",children:e.jsx(h,{content:y,filename:"cbse_class12_network_evolution_and_media_master_notes.txt",title:"Download / Print Master Revision Notes"})})]})]}),e.jsx(d,{name:"Sukanta Hui",role:"Senior Computer Science Educator",school:"Coder & AccoTax, Barrackpore",experience:"25+ Years Experience in CBSE & Vocational CS Training",tip:"Review the summary comparison table in the revision notes thoroughly before taking the Topic 12 diagnostic assessment. Pay special attention to distance thresholds (<=100m for UTP, 100m-5km for Fiber, 40-50km for Microwave) and specific connector standards (RJ-45, BNC, SC/ST/LC) to score full marks in Section A and Section D!"}),e.jsxs("div",{className:"bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 bg-blue-500/10 rounded-xl text-blue-400",children:e.jsx(g,{size:24})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Board Exam Practice & FAQs"}),e.jsx("p",{className:"text-xs text-slate-400",children:"25 Authentic Questions with Complete Explanations & Hints"})]})]}),e.jsx(m,{questions:w})]})]})})}export{S as default};
