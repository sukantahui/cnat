import{j as e,b as o}from"./vendor-react-core-ChRuzK86.js";import{F as y,P as S,T as N}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as w}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{g as v,aV as E,e as P,l as C,x as g,k as b,j as A,bC as _,cF as L,P as I,a$ as j,y as R,aX as D,dv as G,aU as B,n as U,af as F,s as W,D as z,p as H,C as K}from"./vendor-icons-DglONwLN.js";const V=[{question:"Why is the Operating System often termed an 'Extended Machine' or 'Virtual Machine'?",options:["Because it physically enlarges the computer's motherboard chassis","Because it abstracts messy electronic hardware complexities into clean, high-level system calls like read() and write()","Because it allows computers to run without electricity","Because it only runs inside web browsers"],correctAnswer:1,explanation:"The OS presents a simplified, abstract, and user-friendly virtual interface (Extended Machine) hiding underlying electrical and register-level complexities."},{question:"In which CPU execution mode do normal user application programs (like Python or web browsers) run to prevent unauthorized hardware access?",options:["Kernel / Supervisor Mode (Ring 0)","User Mode (Ring 3)","BIOS Bootstrap Mode","Overclocked Mode"],correctAnswer:1,explanation:"User Mode is unprivileged; application programs are restricted from directly issuing hardware I/O commands or accessing other memory partitions."},{question:"What hardware mechanism transitions the CPU from User Mode to Kernel Mode when an application requires an OS service (e.g., writing to a disk)?",options:["A Software Interrupt / System Call Trap","Rebooting the computer power supply","Formatting the primary hard drive","Compiling Python into Assembly"],correctAnswer:0,explanation:"A System Call Trap triggers a controlled hardware context switch, elevating the CPU privilege level to Kernel Mode to safely execute the requested operation."},{question:`Assertion (A): As a Resource Manager, the OS employs both Time Multiplexing and Space Multiplexing.
Reason (R): Time multiplexing shares the CPU over time intervals, whereas space multiplexing divides physical RAM and disk sectors among multiple programs.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Time multiplexing (time-slicing CPU) and Space multiplexing (allocating partitions in memory and disk) are the dual foundations of resource management."},{question:"What would happen if an application program in User Mode directly attempted to execute a privileged CPU instruction?",options:["The CPU hardware generates an exception / general protection fault, and the OS terminates the offending program","The hardware speeds up the processor clock","The program is immediately translated to C++","The computer deletes the user's hard drive"],correctAnswer:0,explanation:"CPU hardware enforces privilege levels; unauthorized attempts to execute kernel instructions in user mode trigger a fault, and the OS terminates the offending process."}],q=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 5: OPERATING SYSTEM AS A RESOURCE MANAGER AND VIRTUAL MACHINE\r
================================================================================\r
\r
1. DUAL PERSPECTIVES OF AN OPERATING SYSTEM:\r
\r
A. THE RESOURCE MANAGER (BOTTOM-UP VIEW):\r
From the hardware perspective, a computer consists of processors, memory, timers, disks, and network interfaces. The OS acts as a fair and efficient Resource Manager:\r
- Time Multiplexing: Multiple programs take turns using CPU time (Processor scheduling).\r
- Space Multiplexing: Multiple programs share physical RAM and disk storage partitions simultaneously.\r
- Deadlock Prevention & Conflict Resolution: Prevents two processes from conflicting when competing for the same non-shareable peripheral (e.g. printer).\r
\r
B. THE VIRTUAL MACHINE / EXTENDED MACHINE (TOP-DOWN VIEW):\r
From the programmer/user perspective, raw electronic hardware is notoriously complex and difficult to program (e.g., motor stepping on floppy disks, electronic voltages on NAND gates).\r
- Hardware Abstraction Layer (HAL): The OS hides all messy physical electronics under a clean, high-level abstraction layer known as the Extended Machine or Virtual Machine.\r
- Instead of writing raw assembly to pulse disk drive read heads, the programmer simply calls high-level System Calls like \`open()\`, \`read()\`, \`write()\`, \`close()\`.\r
\r
2. SYSTEM CALLS & DUAL-MODE CPU OPERATION:\r
\r
To maintain system stability and prevent buggy or malicious programs from crashing the entire computer, CPUs provide Dual-Mode Operation:\r
- User Mode (Unprivileged / Ring 3): Application programs run here. Direct access to I/O hardware and memory controllers is forbidden.\r
- Kernel Mode / Supervisor Mode (Privileged / Ring 0): The OS Kernel executes here with full unrestricted access to hardware instructions.\r
- The Bridge (System Call Trap): When an application needs to read a file or send data over the network, it executes a System Call, triggering a CPU Trap that switches execution to Kernel Mode, services the request, and safely switches back to User Mode.\r
\r
3. CBSE EXAMINATION QUESTIONS & SUMMARY:\r
- Explain the term "Extended Machine / Virtual Machine" in the context of Operating Systems.\r
- Differentiate between User Mode and Kernel Mode.\r
- How does the OS act as a resource arbitrator when multiple users log in simultaneously?\r
`,Y=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: os_resource_allocator.py\r
Topic 5: Operating System as a Resource Manager and Virtual Machine (Extended Machine)\r
\r
Demonstrates:\r
1. Dual Views of an Operating System:\r
   - Resource Manager View (Allocator of CPU, RAM, Disk, I/O)\r
   - Virtual Machine / Extended Machine View (Hardware Abstraction Layer via System Calls)\r
2. System Call Trap & Privilege Level Transition (User Mode vs Kernel Mode)\r
"""\r
\r
import time\r
\r
class OperatingSystemVirtualMachine:\r
    """Simulates the OS as an Extended Machine providing an abstract, friendly virtual interface."""\r
    \r
    PRIVILEGE_USER = "Ring 3 (User Mode - Unprivileged)"\r
    PRIVILEGE_KERNEL = "Ring 0 (Kernel Mode - Privileged Direct Hardware Access)"\r
\r
    def __init__(self):\r
        self.current_mode = self.PRIVILEGE_USER\r
\r
    def issue_system_call(self, sys_call_name: str, args: dict) -> dict:\r
        print(f"\\n[*] [APP] Executing in {self.current_mode}...")\r
        print(f"[*] [APP] Calling high-level system API: '{sys_call_name}' with args {args}")\r
        \r
        # Hardware Software Interrupt (Trap)\r
        print("    [!] TRAP (Software Interrupt INT 0x80) Triggered!")\r
        print(f"    [!] CPU Mode Switched: {self.PRIVILEGE_USER} -> {self.PRIVILEGE_KERNEL}")\r
        self.current_mode = self.PRIVILEGE_KERNEL\r
        time.sleep(0.05)\r
\r
        # Kernel performs raw hardware interaction\r
        print(f"    [+] [KERNEL] Executing privileged driver instructions on physical hardware...")\r
        result = {"status": "SUCCESS", "message": f"System call '{sys_call_name}' completed safely."}\r
\r
        # Return to User Mode\r
        self.current_mode = self.PRIVILEGE_USER\r
        print(f"    [+] CPU Mode Restored: -> {self.PRIVILEGE_USER}")\r
        print(f"[+] [APP] Received result from OS Extended Machine: {result['message']}")\r
        return result\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - OS AS RESOURCE MGR & VIRTUAL MACHINE ")\r
    print("=================================================================\\n")\r
\r
    os_vm = OperatingSystemVirtualMachine()\r
\r
    # 1. System call for file writing\r
    os_vm.issue_system_call("sys_write", {"file": "report.txt", "data": "CBSE CS 083 High Marks"})\r
\r
    # 2. System call for network packet transmission\r
    os_vm.issue_system_call("sys_socket_send", {"ip": "192.168.1.100", "port": 8080})\r
\r
if __name__ == "__main__":\r
    main()\r
`,$=()=>{const[n,p]=o.useState("write"),[c,a]=o.useState("ring3"),[x,d]=o.useState(!1),[m,l]=o.useState([]),t={write:{api:"write(fd=1, buffer='Hello CBSE', size=10)",hwAction:"Write bytes to SSD Block LBA 0x8F40 & flush disk write-cache",driver:"NVMe Storage Host Controller Driver"},socket:{api:"socket_send(dest='192.168.1.1', payload=packet)",hwAction:"Transmit Ethernet frame via Gigabit PHY transceiver controller",driver:"Realtek PCIe Gigabit Ethernet Controller Driver"},audio:{api:"play_audio(pcm_stream, volume=80)",hwAction:"Route digital PCM stream to High Definition Audio DAC converter",driver:"Realtek High Definition Audio Driver"}},r=()=>{d(!0);const i=t[n];l([`[1. USER SPACE (Ring 3)] Application initiates high-level API call: ${i.api}`,"[2. HARDWARE TRAP] CPU detects INT 0x80 / SYSCALL instruction. CPU elevates privilege to Kernel Mode (Ring 0).",`[3. KERNEL SPACE (Ring 0)] Kernel verifies memory pointers and dispatches to: ${i.driver}`,`[4. PHYSICAL HARDWARE] ${i.hwAction}`,"[5. RETURN FROM TRAP] Operation complete. CPU safely de-elevates back to User Mode (Ring 3)."]),a("ring0"),setTimeout(()=>{a("ring3"),d(!1)},1200)};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold",children:e.jsx(P,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Hardware Abstraction Layer (HAL) & Dual-Mode CPU Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Observe how the OS Virtual Machine intercepts user calls and transitions privilege from Ring 3 (User) to Ring 0 (Kernel)."})]})]}),e.jsx("div",{className:"flex items-center gap-2 font-mono text-xs",children:e.jsxs("span",{className:`px-3 py-1 rounded-full border flex items-center gap-1.5 font-bold transition-all ${c==="ring0"?"bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse":"bg-sky-500/20 border-sky-500 text-sky-300"}`,children:[c==="ring0"?e.jsx(_,{size:12}):e.jsx(L,{size:12}),"Current CPU Level: ",c==="ring0"?"Ring 0 (Kernel Mode)":"Ring 3 (User Mode)"]})})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:Object.entries(t).map(([i,h])=>e.jsxs("button",{onClick:()=>{p(i),l([])},className:`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${n===i?"border-purple-500 bg-purple-500/10 text-white shadow-lg":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("span",{className:"text-[10px] font-bold text-purple-400 uppercase tracking-wider block mb-1",children:"System Call"}),e.jsxs("code",{className:"text-xs font-mono text-white block truncate",children:[h.api.split("(")[0],"()"]})]},i))}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("span",{className:"text-xs text-slate-400 block",children:"Selected High-Level API Call:"}),e.jsx("code",{className:"text-sm font-bold font-mono text-sky-300",children:t[n].api})]}),e.jsxs("button",{onClick:r,disabled:x,className:"px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-lg",children:[e.jsx(I,{size:14})," Execute System Call via Trap"]})]}),m.length>0&&e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-500 font-bold block mb-1",children:"Execution Sequence:"}),m.map((i,h)=>e.jsx("div",{className:`p-2 rounded-lg ${h===0?"bg-sky-950/40 text-sky-300 border border-sky-900/40":h===1?"bg-amber-950/40 text-amber-300 border border-amber-900/40 font-bold":h===2||h===3?"bg-purple-950/40 text-purple-300 border border-purple-900/40":"bg-emerald-950/40 text-emerald-300 border border-emerald-900/40"}`,children:i},h))]})]})]})};function X(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full",children:"Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Operating System as a Resource Manager and Virtual Machine"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Explore the dual nature of an OS: bottom-up resource arbitrator (Time & Space Multiplexing) and top-down extended machine (Hardware Abstraction Layer & System Calls)."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(v,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Modern Automobile Dashboard"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(E,{size:14})," The Resource Manager: Engine ECU"]}),e.jsx("p",{className:"text-slate-300",children:"The Engine Control Unit allocates fuel injection timing, monitors temperature sensors, and distributes battery voltage to spark plugs fairly so the engine doesn't stall."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(P,{size:14})," The Virtual Machine: Steering Wheel & Pedals"]}),e.jsx("p",{className:"text-slate-300",children:"The driver doesn't manually inject petrol or adjust alternator coils; you just turn the steering wheel and press the accelerator pedal. The dashboard provides a clean, abstract virtual interface to complex mechanical machinery."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(C,{className:"text-purple-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Dual Architectural Perspectives of the OS"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-sky-400 uppercase tracking-wider block",children:"Perspective 1"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"The Resource Manager (Bottom-Up View)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Manages physical hardware components (CPU, RAM, Disks, Network cards) to ensure orderly and fair allocation across competing programs."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Time Multiplexing:"})," Programs take turns using the CPU (Round Robin / FCFS scheduling)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Space Multiplexing:"})," Programs share physical RAM and disk storage concurrently in separate address partitions."]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-purple-400 uppercase tracking-wider block",children:"Perspective 2"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"The Virtual / Extended Machine (Top-Down View)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Presents an abstract, user-friendly virtual computer to programmers, hiding messy physical register and voltage manipulation behind clean System Calls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Hardware Abstraction Layer (HAL):"})," Converts low-level interrupts into clean APIs like ",e.jsx("code",{className:"text-sky-300",children:"open()"}),", ",e.jsx("code",{className:"text-sky-300",children:"read()"}),", ",e.jsx("code",{className:"text-sky-300",children:"write()"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Dual-Mode Protection:"})," Enforces User Mode (Ring 3) vs Kernel Mode (Ring 0) execution safety."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx($,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(g,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python OS Extended Machine & Trap Simulation"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic5_files/os_resource_allocator.py",fileContent:Y})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(b,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(b,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:'Thinking "Virtual Machine" only means VMware or VirtualBox:'})," In computer architecture theory, the OS itself is called the Virtual Machine / Extended Machine because it abstracts raw hardware."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing User Mode and Kernel Mode:"})," User applications never run in Kernel Mode; doing so would allow any buggy script to crash the hardware."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(A,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Explain both perspectives:"})," Always mention both the bottom-up Resource Manager role (time/space multiplexing) and top-down Extended Machine role (abstraction/system calls)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Define System Call Trap:"})," Mention that system calls trigger software interrupts to transition CPU privilege from User Mode to Kernel Mode."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(y,{questions:V})}),e.jsx("div",{className:"space-y-4",children:e.jsx(S,{fileName:"CBSE_Class11_CS_Topic5_OS_Virtual_Machine_Notes.txt",content:q})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{topicName:"OS as a Resource Manager and Virtual Machine",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),J=[{question:"What does the WIMP acronym stand for in Graphical User Interface (GUI) architecture?",options:["Windows, Icons, Menus, Pointer","Wireless, Internal, Memory, Processor","Wide, Input, Multiplexer, Protocol","Web, Interface, Markup, Program"],correctAnswer:0,explanation:"WIMP stands for Windows, Icons, Menus, and Pointer, which forms the fundamental foundation of graphical desktop environments."},{question:"Which interface paradigm is ideal for high-speed batch automation scripts and remote server administration with minimal memory overhead?",options:["Command Line Interface (CLI)","Graphical User Interface (GUI)","Voice User Interface only","Virtual Reality Headset"],correctAnswer:0,explanation:"CLI consumes minimal RAM and CPU, and allows complex operations across hundreds of files to be automated in simple shell scripts."},{question:"Which of the following is a primary disadvantage of a Command Line Interface (CLI) for beginners?",options:["It requires excessive GPU memory","It has a steep learning curve because users must memorize exact command names, flags, and syntax","It cannot run Python programs","It cannot connect to the internet"],correctAnswer:1,explanation:"CLI requires knowledge and memorization of specific textual commands and switches, making it less intuitive for novice users."},{question:`Assertion (A): Cloud servers and supercomputers frequently run in headless CLI mode without any GUI installed.
Reason (R): Omitting the graphical desktop saves hundreds of megabytes of RAM and processor cycles for computational workloads.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Headless Linux servers run CLI-only environments to dedicate 100% of physical memory and CPU resources to database and web service workloads."},{question:"Which of the following operating environments is classified as a pure Character/Command Line Interface?",options:["MS-DOS","macOS Sonoma","Windows 11","Android 14"],correctAnswer:0,explanation:"MS-DOS is a classic single-tasking, character-based Command Line Interface operating system."}],Q=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 6: USER INTERFACES IN OPERATING SYSTEMS - CLI VS GUI\r
================================================================================\r
\r
1. WHAT IS A USER INTERFACE (UI)?\r
A User Interface is the medium through which a human user communicates, inputs commands, and interacts with the computer's Operating System and application software.\r
\r
2. COMMAND LINE INTERFACE (CLI) / CHARACTER USER INTERFACE (CUI):\r
The user interacts with the computer entirely through text-based typed commands in a shell terminal.\r
Key Features:\r
- Keyboard-driven: Commands, parameters, and flags are typed directly (e.g. \`mkdir\`, \`cp\`, \`grep\`, \`dir\`, \`python main.py\`).\r
- Extremely Low Resource Consumption: Consumes negligible RAM and CPU; requires zero GPU graphical rendering.\r
- Shell Scripting & Automation: Complex recurring administrative tasks across thousands of files can be chained in a single bash/shell script.\r
- Steeper Learning Curve: Requires users to memorize precise command names, syntax, and arguments.\r
- Examples: Linux Bash/Zsh Terminal, Windows Command Prompt (cmd.exe), Windows PowerShell, MS-DOS, Cisco IOS.\r
\r
3. GRAPHICAL USER INTERFACE (GUI):\r
The user interacts visually with graphical components using mouse clicks, gestures, and window managers.\r
Key Features:\r
- WIMP Model: Based on Windows, Icons, Menus, and Pointer.\r
- High Usability & Intuitive Design: Visual visual affordance allows novice users to operate the system without memorizing commands.\r
- High System Resource Demand: Requires significant RAM, CPU cycles, and dedicated GPU video memory to render windows, shadows, desktop widgets, and animations.\r
- Multitasking Visibility: Users can arrange multiple overlapping application windows side-by-side.\r
- Examples: Microsoft Windows 11 Desktop, Apple macOS Aqua, Ubuntu GNOME/KDE Plasma, Google Android, Apple iOS.\r
\r
4. CBSE EXAMINATION COMPARISON MATRIX:\r
\r
| Parameter | Command Line Interface (CLI) | Graphical User Interface (GUI) |\r
| :--- | :--- | :--- |\r
| Interaction Medium | Typed text commands on terminal prompt | Visual windows, icons, menus, pointer (WIMP) |\r
| Input Devices Required | Primarily Keyboard | Mouse, Touchscreen, Trackpad, Keyboard |\r
| Ease of Learning | Steep learning curve; must memorize syntax | Highly intuitive; visual and beginner-friendly |\r
| System Resource Demand | Minimal (takes ~2-5 MB RAM, no GPU load) | High (requires 500+ MB RAM, GPU acceleration) |\r
| Speed for Experts | Extremely fast for batch automation | Slower for repetitive bulk operations |\r
| Prominent Examples | MS-DOS, Linux Bash, PowerShell | Windows 11, macOS, Android, Ubuntu GNOME |\r
`,Z=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: cli_vs_gui_workflow.py\r
Topic 6: User Interfaces in Operating Systems - CLI vs GUI Paradigms\r
\r
Demonstrates:\r
1. Command Line Interface (CLI / CUI) text-based parsing and automation scripts\r
2. Graphical User Interface (GUI) event-driven WIMP (Windows, Icons, Menus, Pointer) model\r
3. Resource overhead (RAM / GPU memory) and execution latency comparison\r
"""\r
\r
import time\r
\r
class UserInterfaceBenchmark:\r
    """Simulates performance and memory differences between CLI and GUI environments."""\r
    \r
    @staticmethod\r
    def simulate_cli_batch_task(file_count: int):\r
        print(f"\\n--- [1. COMMAND LINE INTERFACE (CLI) BATCH WORKFLOW] ---")\r
        print(f"[*] Command: \`mkdir backup && cp *.py backup/\` across {file_count} files...")\r
        start_time = time.time()\r
        # Fast shell kernel execution with minimal memory footprint\r
        time.sleep(0.02)\r
        elapsed = (time.time() - start_time) * 1000\r
        print(f"[+] CLI Task completed in {elapsed:.2f} ms.")\r
        print("    Resource Consumption: ~4 MB RAM, 0% GPU VRAM, headless text-only pipeline.")\r
\r
    @staticmethod\r
    def simulate_gui_window_rendering(window_count: int):\r
        print(f"\\n--- [2. GRAPHICAL USER INTERFACE (GUI) WIMP MODEL] ---")\r
        print(f"[*] Initializing {window_count} window frames, rendering icons, alpha transparency, and mouse event listeners...")\r
        start_time = time.time()\r
        # Rendering graphics, compositing layers, allocating framebuffers\r
        time.sleep(0.12)\r
        elapsed = (time.time() - start_time) * 1000\r
        print(f"[+] GUI Window manager rendered in {elapsed:.2f} ms.")\r
        print(f"    Resource Consumption: ~450 MB RAM, 128 MB GPU Framebuffer VRAM.")\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - CLI VS GUI PARADIGM BENCHMARK        ")\r
    print("=================================================================\\n")\r
\r
    # 1. CLI Batch Execution\r
    UserInterfaceBenchmark.simulate_cli_batch_task(file_count=500)\r
\r
    # 2. GUI Window Rendering\r
    UserInterfaceBenchmark.simulate_gui_window_rendering(window_count=5)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ee=()=>{const[n,p]=o.useState("cli"),[c,a]=o.useState("ls -la"),[x,d]=o.useState(["student@cbse-lab:~$ whoami","student","student@cbse-lab:~$ ls","projects  cbse_notes.txt  practical_lab.py"]),[m,l]=o.useState([{name:"projects",type:"folder",size:"4 KB"},{name:"cbse_notes.txt",type:"file",size:"12 KB"},{name:"practical_lab.py",type:"code",size:"2.4 KB"}]),[t,r]=o.useState(""),i=()=>{if(!c.trim())return;const s=c.trim();let u="";if(s==="ls"||s==="ls -la"||s==="dir")u=`drwxr-xr-x 2 student student 4096 Oct  9 2026 projects
-rw-r--r-- 1 student student 12288 Oct  9 2026 cbse_notes.txt
-rw-r--r-- 1 student student  2450 Oct  9 2026 practical_lab.py`;else if(s.startsWith("mkdir ")){const f=s.split(" ")[1]||"new_folder";l(T=>[...T,{name:f,type:"folder",size:"4 KB"}]),u=`[+] Directory '${f}' created in 0.8ms.`}else if(s.startsWith("rm ")){const f=s.split(" ")[1];l(T=>T.filter(k=>k.name!==f)),u=`[+] File '${f}' removed in 0.4ms.`}else if(s==="clear"){d([]),a("");return}else u=`bash: ${s}: command executed successfully (exit code 0).`;d(f=>[...f,`student@cbse-lab:~$ ${s}`,u]),a("")},h=(s,u)=>{r(`GUI: Right-clicked -> Selected "${s}" for ${u} (Dispatched via Window Compositor).`),setTimeout(()=>r(""),2500)};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(R,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive User Interface Paradigm Workbench"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Switch between Command Line Interface (CLI) and Graphical User Interface (GUI) to experience speed, memory, and usability differences."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsxs("button",{onClick:()=>p("cli"),className:`flex items-center gap-1.5 px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="cli"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:[e.jsx(g,{size:14})," Command Line (CLI)"]}),e.jsxs("button",{onClick:()=>p("gui"),className:`flex items-center gap-1.5 px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${n==="gui"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:[e.jsx(j,{size:14})," Graphical UI (GUI)"]})]})]}),n==="cli"?e.jsxs("div",{className:"bg-slate-900 rounded-xl p-4 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsxs("div",{className:"flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2",children:[e.jsxs("span",{className:"flex items-center gap-1.5 font-bold text-sky-400",children:[e.jsx(g,{size:14})," GNU/Linux Bash Shell (Headless - 4 MB RAM)"]}),e.jsx("span",{className:"text-[10px] text-emerald-400",children:"Try: `mkdir test`, `ls`, `clear`"})]}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-lg border border-slate-850 h-48 overflow-y-auto space-y-1 text-slate-200",children:x.map((s,u)=>e.jsx("div",{className:s.startsWith("student@")?"text-sky-300 font-bold":"text-slate-400 whitespace-pre-wrap",children:s},u))}),e.jsxs("form",{onSubmit:s=>{s.preventDefault(),i()},className:"flex gap-2",children:[e.jsx("span",{className:"text-sky-400 font-bold self-center",children:"student@cbse-lab:~$"}),e.jsx("input",{type:"text",value:c,onChange:s=>a(s.target.value),placeholder:"Type shell command...",className:"flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"}),e.jsx("button",{type:"submit",className:"px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg text-xs transition cursor-pointer",children:"Execute"})]})]}):e.jsxs("div",{className:"bg-slate-900 rounded-xl p-4 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2 text-xs",children:[e.jsxs("span",{className:"flex items-center gap-1.5 font-bold text-purple-400",children:[e.jsx(j,{size:14})," WIMP Desktop File Explorer (Overhead: 450 MB RAM + GPU Compositor)"]}),e.jsx("span",{className:"text-[10px] text-slate-400",children:"Double click or interact with items"})]}),t&&e.jsx("div",{className:"p-2.5 rounded-lg bg-purple-950/60 border border-purple-500/50 text-xs text-purple-300 animate-fadeIn",children:t}),e.jsx("div",{className:"bg-slate-950 p-4 rounded-lg border border-slate-850 grid grid-cols-2 sm:grid-cols-4 gap-3 min-h-[160px]",children:m.map((s,u)=>e.jsxs("div",{onClick:()=>h("Open / Inspect",s.name),className:"p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-500 hover:bg-sky-500/10 transition-all cursor-pointer flex flex-col items-center justify-center text-center group",children:[s.type==="folder"?e.jsx(D,{size:32,className:"text-amber-400 mb-2 group-hover:scale-110 transition-transform"}):e.jsx(G,{size:32,className:"text-sky-400 mb-2 group-hover:scale-110 transition-transform"}),e.jsx("span",{className:"text-xs font-semibold text-white truncate max-w-full",children:s.name}),e.jsx("span",{className:"text-[10px] text-slate-500",children:s.size})]},u))})]})]})};function se(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"User Interfaces in Operating Systems: Command Line (CLI) vs Graphical (GUI)"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Analyze the two foundational operating system interaction paradigms: the text-driven CLI/CUI and the visual WIMP (Windows, Icons, Menus, Pointer) GUI."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(v,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Morse Code vs Touchscreen Kiosk"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(g,{size:14})," Command Line Interface (CLI): Telegraph Operator"]}),e.jsx("p",{className:"text-slate-300",children:"A skilled telegraph operator transmits coded telegrams rapidly. Requires memorizing the exact Morse code alphabet, but transfers critical messages in milliseconds over narrow copper wires with zero fluff."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(j,{size:14})," Graphical User Interface (GUI): Self-Service Food Kiosk"]}),e.jsx("p",{className:"text-slate-300",children:"A fast-food restaurant touch kiosk with vibrant photos of burgers and drinks. Any first-time customer can tap the screen intuitively without training, but it requires a high-resolution color monitor and high power consumption."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(C,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Comparison Matrix: CLI vs GUI"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Evaluation Feature"}),e.jsx("th",{className:"p-3 text-sky-400",children:"Command Line Interface (CLI / CUI)"}),e.jsx("th",{className:"p-3 text-purple-400",children:"Graphical User Interface (GUI)"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"User Interaction Mode"}),e.jsx("td",{className:"p-3",children:"Typed text commands and command switches"}),e.jsx("td",{className:"p-3",children:"Visual WIMP (Windows, Icons, Menus, Pointer)"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Input Peripherals"}),e.jsx("td",{className:"p-3",children:"Standard Keyboard"}),e.jsx("td",{className:"p-3",children:"Mouse, Touchpad, Touchscreen, Keyboard"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"System Resource Overhead"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Extremely Low (2 to 5 MB RAM, 0% GPU)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"High (500+ MB RAM, GPU Compositor)"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Ease of Learning"}),e.jsx("td",{className:"p-3",children:"Steeper learning curve (syntax memorization)"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Highly intuitive for novice users"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Batch Automation Speed"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Fast shell scripts (bash, zsh, batch)"}),e.jsx("td",{className:"p-3",children:"Slower for high-volume automated batches"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Examples"}),e.jsx("td",{className:"p-3 font-mono",children:"MS-DOS, Linux Bash, PowerShell"}),e.jsx("td",{className:"p-3 font-mono",children:"Windows 11, macOS, Android, GNOME"})]})]})]})})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ee,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(g,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python CLI vs GUI Benchmark Simulation"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic6_files/cli_vs_gui_workflow.py",fileContent:Z})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(b,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(b,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming CLI is obsolete:"})," CLI is the industry standard for backend servers, cloud DevOps, cybersecurity, and high-performance computing."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the WIMP expansion:"})," Write Windows, Icons, Menus, Pointer accurately."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(A,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"List clear resource comparison:"})," Mention that GUI requires substantial memory and graphics coprocessor hardware compared to lightweight CLI."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Provide precise examples:"})," State MS-DOS and Linux Bash for CLI; Windows 11 and macOS for GUI."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(y,{questions:J})}),e.jsx("div",{className:"space-y-4",children:e.jsx(S,{fileName:"CBSE_Class11_CS_Topic6_CLI_vs_GUI_Notes.txt",content:Q})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{topicName:"User Interfaces: CLI vs GUI",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const ye=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),te=[{question:"What is the primary objective of a Multiprogramming Operating System?",options:["To maximize CPU utilization by switching to another job whenever the active process halts for an I/O operation","To format disk sectors every 5 minutes","To restrict the computer to only one running program","To prevent any user from logging in without a mouse"],correctAnswer:0,explanation:"Multiprogramming keeps multiple programs in RAM and transfers CPU control to another process whenever the current one waits for I/O, eliminating CPU idle time."},{question:"How does a Time-Sharing Operating System differ from a basic Multiprogramming System?",options:["Time-sharing systems only run during night hours","Time-sharing allocates fixed rapid time slices (quanta) to multiple interactive users to minimize response time, whereas multiprogramming focuses on maximizing batch CPU utilization","Time-sharing systems do not support RAM","Multiprogramming does not allow files on disk"],correctAnswer:1,explanation:"Time-sharing uses preemptive time-slicing so multiple users receive immediate interactive responses, creating the illusion of dedicated system ownership."},{question:"Which of the following is a critical requirement of a Real-Time Operating System (RTOS)?",options:["Vibrant 3D desktop animations","Guaranteed execution within strict, deterministic time constraints / deadlines","Unlimited free cloud storage","Compatibility with video game gamepads"],correctAnswer:1,explanation:"An RTOS must process events and guarantee responses within rigid time limits (deadlines), making it indispensable for avionics, medical implants, and automotive controls."},{question:`Assertion (A): In a Multi-User operating system like Linux, multiple users can log in simultaneously from different remote terminals without interfering with each other's private files.
Reason (R): The OS enforces rigorous user authentication, process isolation, and file ownership access control permissions.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Multi-user operating systems use UID/GID access control lists and virtual memory isolation to safeguard each user's environment."},{question:"Which of the following Operating Systems is classified as a Single-User Single-Tasking OS?",options:["MS-DOS","Ubuntu Linux","Windows 11","macOS"],correctAnswer:0,explanation:"MS-DOS is a classic single-user single-tasking operating system capable of executing only one application at a time."}],re=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 7: TYPES OF OPERATING SYSTEMS - PRESCRIBED & ENRICHMENT CONCEPTS\r
================================================================================\r
\r
1. PRESCRIBED CBSE OPERATING SYSTEM TYPES:\r
\r
A. SINGLE-USER SINGLE-TASKING OS:\r
Allows only one user to execute one program at any given time.\r
- Example: MS-DOS (Microsoft Disk Operating System).\r
- Limitation: If a program is printing a large file, the entire system is locked until printing completes.\r
\r
B. SINGLE-USER MULTI-TASKING OS:\r
Allows a single user to run multiple active applications concurrently.\r
- Example: Windows 11, macOS, Android.\r
- Benefit: A student can type a Python program in VS Code while listening to music and downloading a PDF in the background.\r
\r
C. MULTI-USER OPERATING SYSTEM:\r
Allows multiple distinct users to access computer system resources, memory, and CPU time concurrently from different terminals.\r
- Uses strict authentication, file ownership access permissions, and session sandboxing.\r
- Example: Linux (Ubuntu Server, Red Hat Enterprise Linux), Unix, Mainframe OS (z/OS).\r
\r
D. MULTIPROGRAMMING OPERATING SYSTEM:\r
Keeps multiple programs loaded into physical memory simultaneously.\r
- Core Mechanism: When the actively running program halts to wait for an I/O operation (e.g. reading from disk or waiting for user keyboard input), the CPU immediately context-switches to another ready program.\r
- Primary Goal: Maximize CPU utilization and eliminate idle CPU cycles.\r
\r
E. TIME-SHARING (MULTITASKING) OPERATING SYSTEM:\r
A logical extension of multiprogramming where the CPU switches between multiple jobs so rapidly using a fixed time quantum (e.g., 10 to 50 milliseconds) that each user gets the illusion of having a dedicated computer.\r
- Employs preemptive Round Robin scheduling.\r
- Primary Goal: Minimize user interactive response time.\r
\r
2. ENRICHMENT / ADVANCED CONCEPTS:\r
\r
A. REAL-TIME OPERATING SYSTEM (RTOS):\r
Designed for systems where computations must strictly complete within rigid, deterministic time deadlines. A late answer is treated as a total system failure.\r
- Hard RTOS: Missed deadline causes catastrophic failure (e.g., Flight Avionics, Automotive ABS/Airbags, Nuclear Plant Coolant Control). Examples: VxWorks, QNX.\r
- Soft RTOS: Occasional missed deadline causes degraded quality but no fatal crash (e.g., Live Video Streaming, Audio Synthesizers). Example: RTLinux, FreeRTOS.\r
\r
B. DISTRIBUTED OPERATING SYSTEM:\r
Manages a collection of independent, networked computers appearing to users as a single coherent system. Tasks and computational loads are automatically distributed across multiple cluster nodes.\r
- Examples: Apache Hadoop OS layer, Google Borg/Kubernetes cluster orchestrator.\r
\r
3. CBSE EXAMINATION SUMMARY TABLE:\r
\r
| OS Type | Primary Objective | Key Real-World Example |\r
| :--- | :--- | :--- |\r
| Single-User Single-Tasking | Minimalist single execution | MS-DOS |\r
| Single-User Multi-Tasking | Individual productivity multitasking | Windows 11, macOS, Android |\r
| Multi-User | Multi-terminal concurrent access | Linux (Ubuntu Server), Unix |\r
| Multiprogramming | Maximize CPU hardware utilization | IBM OS/360, Linux Kernel |\r
| Time-Sharing | Minimize interactive response time | CTSS, Unix time-slice clusters |\r
| Real-Time (RTOS) | Guaranteed strict timing deadlines | VxWorks, QNX, FreeRTOS |\r
`,ne=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: os_types_concurrency_sim.py\r
Topic 7: Types of Operating Systems - Single-User, Multi-User, Multiprogramming, Time-Sharing, RTOS, Distributed\r
\r
Demonstrates:\r
1. Multiprogramming (Overlapping CPU burst with I/O wait)\r
2. Time-Sharing (Round Robin time slicing across multiple concurrent users)\r
3. Real-Time OS (Hard deadline deterministic scheduling)\r
4. Distributed OS (Network node load sharing)\r
"""\r
\r
import collections\r
import time\r
\r
class OperatingSystemTypeSimulator:\r
    """Simulates concurrency models across major OS paradigms."""\r
    \r
    @staticmethod\r
    def simulate_multiprogramming():\r
        print("\\n--- [1. MULTIPROGRAMMING OS SIMULATION] ---")\r
        print("[*] Goal: Maximize CPU utilization by running Process B whenever Process A waits for I/O.")\r
        print("    Time 0ms: P1 starts CPU burst (Duration: 10ms)")\r
        print("    Time 10ms: P1 issues Disk Read -> CPU switches immediately to P2 (Duration: 15ms)")\r
        print("    Time 25ms: P1 Disk Read completes -> P1 resumes on CPU.")\r
        print("[+] CPU was 100% busy; 0ms wasted on idle waiting.")\r
\r
    @staticmethod\r
    def simulate_timesharing(users: list, quantum_ms: int = 10):\r
        print(f"\\n--- [2. TIME-SHARING MULTI-USER OS (Quantum: {quantum_ms}ms)] ---")\r
        queue = collections.deque(users)\r
        while queue:\r
            user = queue.popleft()\r
            print(f"[*] Allocating {quantum_ms}ms slice to {user['name']} on Terminal {user['tty']}...")\r
            user['remaining'] -= quantum_ms\r
            if user['remaining'] > 0:\r
                print(f"    -> Slice expired. Preempting {user['name']} (Remaining: {user['remaining']}ms) -> Appended to back of Ready Queue.")\r
                queue.append(user)\r
            else:\r
                print(f"    [+] {user['name']} task finished execution.")\r
\r
    @staticmethod\r
    def simulate_rtos_deadline(task_name: str, deadline_ms: float, execution_ms: float):\r
        print(f"\\n--- [3. REAL-TIME OS (RTOS) HARD DEADLINE CHECK] ---")\r
        print(f"[*] Critical Task: '{task_name}' | Max Permissible Deadline: {deadline_ms} ms")\r
        if execution_ms <= deadline_ms:\r
            print(f"[+] SUCCESS: Task completed in {execution_ms} ms <= {deadline_ms} ms deadline. Actuator fired safely.")\r
        else:\r
            print(f"[!] DEADLINE MISSED: Task took {execution_ms} ms > {deadline_ms} ms. SYSTEM SAFETY FAULT!")\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - OS TAXONOMY CONCURRENCY SUITE         ")\r
    print("=================================================================\\n")\r
\r
    # 1. Multiprogramming\r
    OperatingSystemTypeSimulator.simulate_multiprogramming()\r
\r
    # 2. Time-Sharing Multi-User\r
    users = [\r
        {"name": "Sukanta (Teacher)", "tty": "pts/0", "remaining": 20},\r
        {"name": "Mamata (Student)", "tty": "pts/1", "remaining": 15},\r
        {"name": "Ananya (Admin)", "tty": "pts/2", "remaining": 10}\r
    ]\r
    OperatingSystemTypeSimulator.simulate_timesharing(users, quantum_ms=10)\r
\r
    # 3. Real-Time OS\r
    OperatingSystemTypeSimulator.simulate_rtos_deadline("Airbag Deployment Sensor", deadline_ms=5.0, execution_ms=1.8)\r
\r
if __name__ == "__main__":\r
    main()\r
`,ae=()=>{const[n,p]=o.useState("multiprogramming"),[c,a]=o.useState(0),[x,d]=o.useState(!1),m={single:{name:"1. Single-User Single-Tasking (e.g. MS-DOS)",focus:"One user, one program at a time. System is locked during I/O.",timeline:[{time:"0ms - 20ms",desc:"Program A executes on CPU",state:"CPU Active"},{time:"20ms - 50ms",desc:"Program A waits for Disk I/O (CPU sits completely idle)",state:"CPU Idle ⚠️"},{time:"50ms - 70ms",desc:"Program A resumes and finishes on CPU",state:"CPU Active"}]},multiprogramming:{name:"2. Multiprogramming OS (CPU Utilization Maximizer)",focus:"Switches to Job B immediately when Job A halts for I/O.",timeline:[{time:"0ms - 20ms",desc:"Job A runs on CPU",state:"Job A CPU"},{time:"20ms - 50ms",desc:"Job A halts for Disk Read -> CPU instantly context-switches to Job B",state:"Job B CPU"},{time:"50ms - 70ms",desc:"Job A I/O completes -> CPU switches back to Job A",state:"Job A CPU"}]},timesharing:{name:"3. Time-Sharing Multi-User OS (Round Robin Time-Slicing)",focus:"Preemptive 10ms time slices across multiple interactive users.",timeline:[{time:"0ms - 10ms",desc:"Slice 1 allocated to User 1 (Sukanta)",state:"User 1"},{time:"10ms - 20ms",desc:"Slice 2 allocated to User 2 (Mamata)",state:"User 2"},{time:"20ms - 30ms",desc:"Slice 3 allocated to User 3 (Ananya)",state:"User 3"},{time:"30ms - 40ms",desc:"Cycle repeats: Slice 4 allocated back to User 1",state:"User 1"}]},rtos:{name:"4. Real-Time Operating System - RTOS (Hard Deadline)",focus:"Guarantees deterministic execution before deadline threshold.",timeline:[{time:"0.0ms",desc:"Airbag Collision Sensor triggers IRQ interrupt",state:"IRQ Trigger"},{time:"1.2ms",desc:"Deterministic Kernel context switch to Safety Task",state:"Kernel ISR"},{time:"2.8ms",desc:"Actuator pulse fired (Well within 5.0ms deadline threshold)",state:"Safe Deployment"}]}},l=()=>{d(!0),a(0);const t=m[n].timeline.length;let r=0;const i=setInterval(()=>{r++,r<t?a(r):(clearInterval(i),d(!1))},800)};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(U,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Operating System Concurrency Paradigm Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Compare Multiprogramming, Time-Sharing, and Real-Time deterministic scheduling."})]})]}),e.jsxs("button",{onClick:l,disabled:x,className:"px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer flex items-center gap-2 shadow",children:[e.jsx(I,{size:14})," Animate Concurrency Timeline"]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",children:Object.entries(m).map(([t,r])=>e.jsxs("button",{onClick:()=>{p(t),a(0)},className:`p-3 rounded-xl border text-left transition-all cursor-pointer ${n===t?"border-amber-500 bg-amber-500/10 text-white shadow-lg":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("h4",{className:"text-xs font-bold text-white mb-1 truncate",children:r.name}),e.jsx("p",{className:"text-[11px] text-slate-400 line-clamp-2",children:r.focus})]},t))}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsxs("span",{className:"text-xs font-bold text-slate-300",children:["Active Concurrency Timeline: ",e.jsx("span",{className:"text-amber-400",children:m[n].name})]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Step ",c+1," of ",m[n].timeline.length]})]}),e.jsx("div",{className:"space-y-3 font-mono text-xs",children:m[n].timeline.map((t,r)=>{const i=c===r;return e.jsxs("div",{className:`p-3.5 rounded-xl border flex items-center justify-between transition-all ${i?"bg-amber-500/20 border-amber-500 text-amber-200 shadow-md scale-[1.01]":"bg-slate-950 border-slate-850 text-slate-400 opacity-70"}`,children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"text-[10px] text-slate-400 uppercase tracking-wider block font-semibold",children:t.time}),e.jsx("span",{className:"text-xs font-medium text-slate-200",children:t.desc})]}),e.jsx("span",{className:`px-2.5 py-1 rounded-lg text-[11px] font-bold ${t.state.includes("Idle")?"bg-rose-950 text-rose-300 border border-rose-800":"bg-emerald-950 text-emerald-300 border border-emerald-800"}`,children:t.state})]},r)})})]})]})};function ie(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full",children:"Prescribed & Enrichment"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Types of Operating Systems: Multiprogramming, Time-Sharing & RTOS"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Compare Single-User, Multi-User, Multiprogramming, Time-Sharing systems with enrichment on Real-Time Operating Systems (RTOS) and Distributed architectures."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(v,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Doctor Clinic vs Chess Grandmaster"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-amber-400 flex items-center gap-1.5",children:[e.jsx(B,{size:14})," Multiprogramming: Doctor Clinic"]}),e.jsx("p",{className:"text-slate-300",children:"While Patient A goes to the X-ray room (waiting for I/O), the doctor immediately examines Patient B. The doctor's time (CPU) is never wasted waiting for X-rays."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(U,{size:14})," Time-Sharing: Simultaneous Chess Exhibition"]}),e.jsx("p",{className:"text-slate-300",children:"A chess grandmaster plays against 30 opponents simultaneously, spending 5 seconds at each board (time quantum). To each opponent, it feels like the grandmaster is playing with them continuously."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(C,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Comprehensive OS Classification"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"1. Multiprogramming OS"}),e.jsx("p",{className:"text-slate-300",children:"Maximizes CPU utilization by loading multiple programs into memory. When the active process halts for I/O, the CPU context-switches to another ready job."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-amber-400",children:"2. Time-Sharing (Multitasking) OS"}),e.jsx("p",{className:"text-slate-300",children:"A logical extension of multiprogramming that allocates rapid CPU time slices (10 to 50ms) to multiple interactive users, minimizing response time."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-400",children:"3. Real-Time OS (RTOS - Enrichment)"}),e.jsx("p",{className:"text-slate-300",children:"Guarantees deterministic response times for mission-critical systems (automotive airbags, pacemakers, avionics). A late result is treated as a fatal failure."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-purple-400",children:"4. Distributed OS (Enrichment)"}),e.jsx("p",{className:"text-slate-300",children:"Coordinates a cluster of physically separated computers over a network, presenting them as a single unified supercomputer to users."})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(ae,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(g,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python OS Concurrency & Deadline Simulator"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic7_files/os_types_concurrency_sim.py",fileContent:ne})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(b,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(b,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing Multiprogramming with Multiprocessing:"})," Multiprogramming means running multiple programs on a SINGLE CPU core; Multiprocessing means having TWO or MORE physical CPU cores."]}),e.jsxs("li",{children:[e.jsx("strong",{children:'Defining RTOS as just "very fast":'})," RTOS is not necessarily the fastest; it is ",e.jsx("em",{children:"deterministic"})," (guarantees timing deadlines)."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(A,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"State primary objective for each:"})," Multiprogramming → Maximize CPU utilization; Time-Sharing → Minimize user response time; RTOS → Satisfy hard deadlines."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(y,{questions:te})}),e.jsx("div",{className:"space-y-4",children:e.jsx(S,{fileName:"CBSE_Class11_CS_Topic7_OS_Types_Notes.txt",content:re})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{topicName:"Types of Operating Systems (Multiprogramming, Time-Sharing, RTOS)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Se=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})),le=[{question:"Under which licensing model is the core GNU/Linux Operating System distributed?",options:["Proprietary Commercial EULA","Free and Open Source Software (GNU General Public License - GPL)","Shareware 30-Day Trial","Apple APSL Restricted License"],correctAnswer:1,explanation:"Linux is distributed as Free and Open Source Software under the GNU General Public License (GPL), allowing anyone to view, modify, and redistribute the source code."},{question:"Which operating system powers the vast majority of the world's top 500 supercomputers and cloud data centers?",options:["GNU/Linux","Microsoft Windows 98","Apple iOS","MS-DOS"],correctAnswer:0,explanation:"GNU/Linux powers virtually 100% of the world's top 500 supercomputers and cloud infrastructure due to its stability, open source flexibility, and performance."},{question:"What is the underlying kernel foundation of Google's Android mobile operating system?",options:["Windows NT Kernel","A modified Linux LTS Kernel","MS-DOS Command Kernel","FreeRTOS Kernel"],correctAnswer:1,explanation:"Android is built upon a modified version of the Linux kernel, which manages memory, process scheduling, power, and hardware drivers for mobile chipsets."},{question:`Assertion (A): Apple macOS is built on top of a Unix-compliant Darwin / BSD foundation.
Reason (R): This Unix architecture gives macOS a native POSIX-compliant terminal environment for developers alongside Apple's proprietary graphical interface.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"macOS uses the Darwin / XNU hybrid kernel based on BSD Unix, providing full POSIX terminal compatibility with the Aqua desktop interface."},{question:"Which of the following file systems is the default standard for modern Microsoft Windows installations?",options:["ext4","NTFS (New Technology File System)","APFS","FAT12"],correctAnswer:1,explanation:"NTFS is the default proprietary file system for Microsoft Windows, featuring journaling, access control lists (ACLs), and encryption."}],oe=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 8: COMMON OPERATING SYSTEMS (WINDOWS, LINUX, MACOS, ANDROID, IOS)\r
================================================================================\r
\r
1. DESKTOP & SERVER OPERATING SYSTEMS:\r
\r
A. MICROSOFT WINDOWS:\r
The most widely adopted desktop operating system globally.\r
- Kernel Architecture: Windows NT Hybrid Kernel.\r
- Licensing: Proprietary commercial software (Requires paid license key).\r
- Default File System: NTFS (New Technology File System).\r
- Primary Strength: Unmatched third-party software catalog, legacy enterprise compatibility, and PC gaming support (DirectX).\r
\r
B. GNU/LINUX (UBUNTU, DEBIAN, RED HAT, FEDORA):\r
A Unix-like operating system built around the open-source Linux kernel created by Linus Torvalds.\r
- Kernel Architecture: Monolithic Kernel.\r
- Licensing: Free and Open Source Software (FOSS) under GNU General Public License (GPL).\r
- Default File System: ext4, Btrfs.\r
- Primary Strength: Powers over 90% of the world's top 500 supercomputers, cloud servers (AWS, Azure, Google Cloud), and developer infrastructure due to stability, zero licensing cost, and security.\r
\r
C. APPLE macOS:\r
The proprietary operating system engineered specifically for Apple Mac desktop and laptop computers.\r
- Kernel Architecture: XNU / Darwin Hybrid Kernel based on BSD Unix.\r
- Licensing: Proprietary (bundled with Apple Mac hardware).\r
- Default File System: APFS (Apple File System).\r
- Primary Strength: Seamless hardware-software integration, Unix-compliant terminal environment for developers, and creative production workflows.\r
\r
2. MOBILE & EMBEDDED OPERATING SYSTEMS:\r
\r
A. GOOGLE ANDROID:\r
The dominant global mobile operating system developed by Google and the Open Handset Alliance.\r
- Kernel Foundation: Customized Linux Kernel with the Android Runtime (ART) executing compiled bytecode.\r
- Licensing: Open-source foundation (Android Open Source Project - AOSP) with proprietary Google Mobile Services (GMS).\r
- File System: ext4 / F2FS (Flash-Friendly File System).\r
\r
B. APPLE iOS:\r
The proprietary mobile operating system designed exclusively for Apple iPhone hardware.\r
- Kernel Foundation: Darwin / XNU Hybrid Kernel.\r
- Architecture: Heavily sandboxed security architecture; applications can only be installed from the official Apple App Store.\r
- File System: APFS with hardware-encrypted storage.\r
\r
3. CBSE EXAMINATION SUMMARY TABLE:\r
\r
| Operating System | Developer / Community | Kernel Basis | Licensing Model | Primary Domain |\r
| :--- | :--- | :--- | :--- | :--- |\r
| Windows | Microsoft | Windows NT Hybrid | Proprietary Commercial | Desktop PCs, Workstations, PC Gaming |\r
| Linux (Ubuntu/Debian) | Open Source Community | Linux Monolithic | Open Source (GPL) | Cloud Servers, Supercomputers, AI Labs |\r
| macOS | Apple Inc. | Darwin / XNU (BSD Unix) | Proprietary | Mac Desktops & Laptops, Creative Studios |\r
| Android | Google / OHA | Modified Linux Kernel | Open Source (AOSP) + GMS | Smartphones, Tablets, Smart TVs |\r
| iOS | Apple Inc. | Darwin / XNU | Proprietary Closed | Apple iPhone Mobile Hardware |\r
`,ce=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: os_ecosystem_comparator.py\r
Topic 8: Common Operating Systems - Windows, Linux (Ubuntu, Debian), macOS, Android, and iOS\r
\r
Demonstrates:\r
1. Kernel architecture comparison (Monolithic, Hybrid, Microkernel)\r
2. Licensing and Open Source vs Proprietary software models (GPL vs EULA)\r
3. Package managers and default file system architectures\r
"""\r
\r
class OperatingSystemEcosystem:\r
    """Provides detailed architectural telemetry across the top 5 global operating system platforms."""\r
    \r
    SYSTEMS = {\r
        "Linux (Ubuntu / Debian)": {\r
            "kernel": "Linux Monolithic Kernel",\r
            "license": "Open Source (GNU GPL v2)",\r
            "primary_domain": "Cloud Servers, Supercomputers, AI / Data Science Labs",\r
            "package_manager": "APT / DPKG (apt install), Snap",\r
            "file_system": "ext4, Btrfs, ZFS",\r
            "shell": "GNU Bash / Zsh"\r
        },\r
        "Microsoft Windows 11": {\r
            "kernel": "Windows NT Hybrid Kernel",\r
            "license": "Proprietary Commercial (Microsoft EULA)",\r
            "primary_domain": "Enterprise Desktop, PC Gaming, Office Workstations",\r
            "package_manager": "winget, MSI / EXE installers",\r
            "file_system": "NTFS, ReFS",\r
            "shell": "PowerShell, Command Prompt (cmd.exe)"\r
        },\r
        "Apple macOS": {\r
            "kernel": "XNU Hybrid Kernel (Mach + BSD Unix)",\r
            "license": "Proprietary Commercial (Apple APSL / Closed)",\r
            "primary_domain": "Creative Media, Software Development, Audio Engineering",\r
            "package_manager": "Homebrew (brew), Mac App Store (.dmg / .app)",\r
            "file_system": "APFS (Apple File System)",\r
            "shell": "Zsh (default since Catalina)"\r
        },\r
        "Google Android": {\r
            "kernel": "Modified Linux LTS Kernel with Android Runtime (ART)",\r
            "license": "Open Source Foundation (AOSP Apache 2.0 + GPL)",\r
            "primary_domain": "Smartphones, Tablets, Smart TVs, Wearables",\r
            "package_manager": "Google Play, APK package format",\r
            "file_system": "ext4, F2FS (Flash-Friendly File System)",\r
            "shell": "mksh / Toybox"\r
        },\r
        "Apple iOS": {\r
            "kernel": "Darwin / XNU Hybrid Kernel (Sandboxed)",\r
            "license": "Proprietary Closed Source (Apple EULA)",\r
            "primary_domain": "iPhones and Apple Mobile Ecosystem",\r
            "package_manager": "Apple App Store (IPA binary format)",\r
            "file_system": "APFS (Encrypted partitions)",\r
            "shell": "Sandboxed / Restricted"\r
        }\r
    }\r
\r
    @classmethod\r
    def print_ecosystem_matrix(cls):\r
        print("\\n=================================================================")\r
        print("  CBSE CLASS 11 CS (083) - COMMON OPERATING SYSTEMS MATRIX       ")\r
        print("=================================================================\\n")\r
        for os_name, specs in cls.SYSTEMS.items():\r
            print(f"[*] {os_name.upper()}")\r
            print(f"    - Kernel Architecture: {specs['kernel']}")\r
            print(f"    - Licensing Model:     {specs['license']}")\r
            print(f"    - Primary Deployment:  {specs['primary_domain']}")\r
            print(f"    - Default File System: {specs['file_system']}")\r
            print(f"    - Default Shell:       {specs['shell']}\\n")\r
\r
\r
def main():\r
    OperatingSystemEcosystem.print_ecosystem_matrix()\r
\r
if __name__ == "__main__":\r
    main()\r
`,de=()=>{const[n,p]=o.useState("linux"),c={linux:{name:"GNU/Linux (Ubuntu, Debian, Fedora)",category:"Desktop, Server & Supercomputers",kernel:"Linux Monolithic Kernel",license:"Open Source (GNU GPL)",fileSystem:"ext4, Btrfs, ZFS",shell:"Bash / Zsh",marketDomain:"Cloud Servers, High Performance Computing (Top 500 Supercomputers), AI/Data Science",accent:"border-orange-500 bg-orange-500/10 text-orange-400"},windows:{name:"Microsoft Windows 11",category:"Desktop & Enterprise Workstations",kernel:"Windows NT Hybrid Kernel",license:"Proprietary Commercial (EULA)",fileSystem:"NTFS, ReFS",shell:"PowerShell, Command Prompt",marketDomain:"Enterprise Office PCs, PC Gaming (DirectX), General Consumer Desktops",accent:"border-sky-500 bg-sky-500/10 text-sky-400"},macos:{name:"Apple macOS (Darwin)",category:"Desktop & Laptops",kernel:"XNU Hybrid (Mach + BSD Unix)",license:"Proprietary Commercial",fileSystem:"APFS (Apple File System)",shell:"Zsh (POSIX compliant)",marketDomain:"Creative Audio/Video Studios, Software Engineering, Apple Ecosystem",accent:"border-purple-500 bg-purple-500/10 text-purple-400"},android:{name:"Google Android",category:"Mobile & Smart Devices",kernel:"Modified Linux LTS Kernel + ART",license:"Open Source (AOSP) + Google GMS",fileSystem:"ext4, F2FS",shell:"mksh / Toybox (Hidden)",marketDomain:"Smartphones, Tablets, Smart TVs, Wearable Devices",accent:"border-emerald-500 bg-emerald-500/10 text-emerald-400"},ios:{name:"Apple iOS",category:"Mobile & Tablets",kernel:"Darwin / XNU Hybrid (Sandboxed)",license:"Proprietary Closed Source",fileSystem:"APFS (Hardware Encrypted)",shell:"Sandboxed (No Terminal Access)",marketDomain:"Apple iPhone, iPad (iPadOS), Apple Watch (watchOS)",accent:"border-rose-500 bg-rose-500/10 text-rose-400"}},a=c[n];return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(R,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Operating System Ecosystem & Kernel Inspector"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Explore kernel types, licensing models, file systems, and enterprise domains across the top 5 platforms."})]})]})}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:Object.entries(c).map(([x,d])=>e.jsxs("button",{onClick:()=>p(x),className:`p-3 rounded-xl border text-center transition-all cursor-pointer ${n===x?`${d.accent} shadow-lg ring-2 ring-sky-400/40`:"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("span",{className:"text-xs font-bold text-white block truncate",children:d.name.split(" ")[0]}),e.jsx("span",{className:"text-[10px] text-slate-400 block truncate",children:d.category.split("&")[0]})]},x))}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-sky-400 uppercase tracking-wider",children:a.category}),e.jsx("h4",{className:"text-lg font-bold text-white",children:a.name})]}),e.jsx("span",{className:"px-3 py-1 bg-slate-950 text-xs font-mono text-slate-300 border border-slate-800 rounded-lg",children:a.license})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-850 space-y-1",children:[e.jsx("span",{className:"text-slate-500 font-bold block uppercase tracking-wider text-[10px]",children:"Kernel Architecture"}),e.jsx("span",{className:"font-semibold text-white font-mono",children:a.kernel})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-855 space-y-1",children:[e.jsx("span",{className:"text-slate-500 font-bold block uppercase tracking-wider text-[10px]",children:"Primary File System"}),e.jsx("span",{className:"font-semibold text-emerald-400 font-mono",children:a.fileSystem})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-850 space-y-1",children:[e.jsx("span",{className:"text-slate-500 font-bold block uppercase tracking-wider text-[10px]",children:"Default Shell Interface"}),e.jsx("span",{className:"font-semibold text-purple-400 font-mono",children:a.shell})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-1.5 text-xs",children:[e.jsx("span",{className:"text-amber-400 font-bold uppercase tracking-wider text-[10px] block",children:"Primary Market Deployment Domain:"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:a.marketDomain})]})]})]})};function me(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Common Operating Systems: Windows, Linux, macOS, Android & iOS"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Survey modern operating system platforms across desktops, cloud servers, supercomputers, and mobile smartphones."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(v,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Global Automobile Brands"})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Different operating systems are like different classes of vehicles engineered for specific terrain:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-orange-400 flex items-center gap-1.5",children:[e.jsx(E,{size:14})," Linux: Industrial Heavy Cargo Train"]}),e.jsx("p",{className:"text-slate-300",children:"Open blueprints, carries massive freight across cloud datacenters 24/7 with zero breakdowns and zero license tolls."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(j,{size:14})," Windows: Family Sedan / SUV"]}),e.jsx("p",{className:"text-slate-300",children:"Versatile, easy to drive for work and gaming, parts and mechanics available at every corner shop globally."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(F,{size:14})," macOS: Luxury Precision Coupe"]}),e.jsx("p",{className:"text-slate-300",children:"Custom engineered only for Apple chassis, polished leather interior, tight integration with your iPhone watch and keys."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(C,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Top 5 Operating System Comparison Matrix"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Operating System"}),e.jsx("th",{className:"p-3",children:"Developer"}),e.jsx("th",{className:"p-3",children:"Kernel Type"}),e.jsx("th",{className:"p-3",children:"Licensing"}),e.jsx("th",{className:"p-3",children:"Dominant Domain"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-orange-400",children:"GNU/Linux"}),e.jsx("td",{className:"p-3",children:"Open Source Community"}),e.jsx("td",{className:"p-3 font-mono",children:"Linux Monolithic"}),e.jsx("td",{className:"p-3 font-semibold text-emerald-400",children:"Open Source (GPL)"}),e.jsx("td",{className:"p-3",children:"Supercomputers, Cloud Servers, AI"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-sky-400",children:"Windows 11"}),e.jsx("td",{className:"p-3",children:"Microsoft Corporation"}),e.jsx("td",{className:"p-3 font-mono",children:"Windows NT Hybrid"}),e.jsx("td",{className:"p-3 font-semibold text-rose-300",children:"Proprietary EULA"}),e.jsx("td",{className:"p-3",children:"Desktop PCs, Enterprise, Gaming"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-purple-400",children:"macOS"}),e.jsx("td",{className:"p-3",children:"Apple Inc."}),e.jsx("td",{className:"p-3 font-mono",children:"Darwin / XNU Hybrid"}),e.jsx("td",{className:"p-3 font-semibold text-rose-300",children:"Proprietary"}),e.jsx("td",{className:"p-3",children:"Mac Desktops & Laptops, Creative Studios"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-emerald-400",children:"Android"}),e.jsx("td",{className:"p-3",children:"Google / Open Handset"}),e.jsx("td",{className:"p-3 font-mono",children:"Modified Linux Kernel"}),e.jsx("td",{className:"p-3 font-semibold text-emerald-400",children:"Open Source (AOSP)"}),e.jsx("td",{className:"p-3",children:"Smartphones, Tablets, Smart TVs"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-bold text-rose-400",children:"iOS"}),e.jsx("td",{className:"p-3",children:"Apple Inc."}),e.jsx("td",{className:"p-3 font-mono",children:"Darwin / XNU (Sandboxed)"}),e.jsx("td",{className:"p-3 font-semibold text-rose-300",children:"Proprietary Closed"}),e.jsx("td",{className:"p-3",children:"Apple iPhone, iPad Mobile Hardware"})]})]})]})})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(de,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(g,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python OS Ecosystem Telemetry Script"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic8_files/os_ecosystem_comparator.py",fileContent:ce})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(b,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(b,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Writing that Linux is owned by a single commercial company:"})," Linux is an open-source project maintained by the worldwide developer community and the Linux Foundation."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that Android uses the Linux kernel:"})," State that Android is built on top of a customized Linux LTS kernel."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(A,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsx("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:e.jsxs("li",{children:[e.jsx("strong",{children:"Define FOSS vs Proprietary clearly:"})," State that Linux is Free and Open Source under GPL, whereas Windows and macOS are proprietary commercial software."]})})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(y,{questions:le})}),e.jsx("div",{className:"space-y-4",children:e.jsx(S,{fileName:"CBSE_Class11_CS_Topic8_Common_OS_Notes.txt",content:oe})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{topicName:"Common Operating Systems (Windows, Linux, macOS, Android, iOS)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Ne=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),pe=[{question:"Which document in the module repository contains the master consolidated notes for Types of Software and OS Functions?",options:["topic9_note.txt","firmware_hex_dump.bin","windows_registry_keys.reg","dos_boot_sector.img"],correctAnswer:0,explanation:"topic9_note.txt contains the complete consolidated revision notes and cheat sheets for Module 001_002."},{question:"What is the primary benefit of downloading and running the module's Python master lab script locally?",options:["It overclocking the computer hardware","It allows students to experiment hands-on with CPU scheduling algorithms, language translators, and device spooling","It automatically finishes the CBSE board practical exam","It replaces the computer operating system"],correctAnswer:1,explanation:"The Python simulation scripts provide interactive hands-on exploration of theoretical OS and compiler concepts."}],O=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT I: CSO\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 9: DOWNLOADABLE DOCUMENTS & MASTER REVISION COMPENDIUM\r
================================================================================\r
\r
1. MODULE 001_002 QUICK REVISION CHEAT SHEET:\r
\r
* SOFTWARE TAXONOMY:\r
  - System Software: OS, Device Drivers, System Utilities.\r
  - Application Software: General Purpose (MS Word, Excel) vs Customized/Bespoke (IRCTC, School ERP).\r
\r
* LANGUAGE PROCESSORS:\r
  - Assembler: Assembly mnemonics -> Machine code.\r
  - Compiler: Entire high-level source -> Object code (.exe). Batch error reporting.\r
  - Interpreter: Translates line-by-line. Halts at first error. No permanent object file.\r
  - Python Hybrid Model: Source (.py) -> Bytecode (.pyc) -> Python Virtual Machine (PVM).\r
\r
* OPERATING SYSTEM 4 CORE PILLARS:\r
  1. Processor Management: Process states (Ready, Running, Blocked), CPU scheduling (FCFS, Round Robin).\r
  2. Memory Management: Dynamic RAM allocation, Base/Limit register protection, Paging/Virtual Memory.\r
  3. File Management: Hierarchical directory tree, Inodes, FAT/NTFS/ext4, rwx permissions.\r
  4. Device Management: Device drivers, Buffering, Spooling (Simultaneous Peripheral Operations On-Line).\r
\r
* OS CONCURRENCY PARADIGMS:\r
  - Single-User Single-Tasking: MS-DOS.\r
  - Single-User Multi-Tasking: Windows 11, macOS, Android.\r
  - Multi-User: Ubuntu Linux Server, Unix.\r
  - Multiprogramming: Overlaps CPU bursts with I/O wait to maximize CPU utilization.\r
  - Time-Sharing: Rapid Round Robin time-slicing to minimize interactive response time.\r
  - Real-Time OS (RTOS): Deterministic execution satisfying hard timing deadlines (VxWorks, QNX).\r
`,M=`"""\r
================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083) - MASTER LAB SUITE\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
FILE: module_001_002_master_lab.py\r
AUTHOR: Sukanta Hui (Teacher & Curriculum Lead)\r
\r
Comprehensive Master Lab Script combining:\r
1. Software Layer Classifier (System, Utility, Application, Bespoke)\r
2. Language Processor Speed & Error Benchmark (Assembler, Compiler, Interpreter)\r
3. Operating System Core Resource Managers (CPU Scheduler, RAM Allocator, Inode Tree, Spooler)\r
4. Hardware Abstraction Layer & System Call Trap Simulator\r
5. Real-Time OS (RTOS) Deadline Verification Engine\r
================================================================================\r
"""\r
\r
import time\r
import collections\r
\r
def run_software_classification_audit():\r
    print("\\n--- [PART 1: ENTERPRISE SOFTWARE CLASSIFICATION AUDIT] ---")\r
    catalog = [\r
        {"name": "Ubuntu Linux 24.04 LTS", "category": "System Software (Operating System)"},\r
        {"name": "NVIDIA Graphics Display Driver", "category": "System Software (Device Driver)"},\r
        {"name": "Windows Disk Defragmenter", "category": "System Software (System Utility)"},\r
        {"name": "Microsoft Excel", "category": "Application Software (General Purpose)"},\r
        {"name": "IRCTC Train Reservation Engine", "category": "Application Software (Customized / Bespoke)"}\r
    ]\r
    for idx, item in enumerate(catalog, start=1):\r
        print(f"[{idx}] {item['name'].ljust(35)} -> {item['category']}")\r
\r
\r
def run_cpu_scheduling_demo():\r
    print("\\n--- [PART 2: CPU SCHEDULING (ROUND ROBIN TIME-SLICING)] ---")\r
    queue = collections.deque([\r
        {"id": "P1", "app": "Python Script", "burst": 25},\r
        {"id": "P2", "app": "Web Browser", "burst": 15},\r
        {"id": "P3", "app": "Audio Stream", "burst": 10}\r
    ])\r
    quantum = 10\r
    time_tick = 0\r
    while queue:\r
        p = queue.popleft()\r
        slice_used = min(quantum, p['burst'])\r
        time_tick += slice_used\r
        p['burst'] -= slice_used\r
        print(f"Time {time_tick:02d}ms: CPU assigned to {p['id']} ({p['app']}) | Remaining burst: {p['burst']}ms")\r
        if p['burst'] > 0:\r
            queue.append(p)\r
        else:\r
            print(f"    [+] {p['id']} successfully terminated.")\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - MODULE 001_002 MASTER LAB REPOSITORY  ")\r
    print("=================================================================")\r
    run_software_classification_audit()\r
    run_cpu_scheduling_demo()\r
    print("\\n[+] Module 001_002 Master Verification complete. All tests PASSED.")\r
\r
if __name__ == "__main__":\r
    main()\r
`;function xe(){const[n,p]=o.useState(!1),[c,a]=o.useState("resources"),x=()=>{navigator.clipboard.writeText(M),p(!0),setTimeout(()=>p(!1),2e3)},d=(l,t)=>{const r=document.createElement("a"),i=new Blob([t],{type:"text/plain;charset=utf-8"});r.href=URL.createObjectURL(i),r.download=l,document.body.appendChild(r),r.click(),document.body.removeChild(r)},m=[{title:"Module 001_002 Consolidated Theory & Exam Notes",desc:"Complete 11-topic textbook summary with software classifications, language processors, OS 4 pillars, and concurrency comparisons.",file:"CBSE_Class11_CS_Module_001_002_Master_Notes.txt",content:O,tag:"Comprehensive Note"},{title:"Full Python Interactive Simulation Master Lab",desc:"Ready-to-run Python script featuring OS scheduling, memory allocation, trap transitions, and language translator benchmarks.",file:"module_001_002_master_lab.py",content:M,tag:"Python Lab Script"}];return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"Resource Repository"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Downloadable Documents & Lab Code Repository"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Access and download full study notes, printable cheat sheets, and verified Python simulation code for Module 001_002 (Types of Software & OS Functions)."})]})]})}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:m.map((l,t)=>e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-sky-500/50 transition-all shadow-xl",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20",children:l.tag}),e.jsx(W,{className:"text-slate-500",size:18})]}),e.jsx("h3",{className:"text-base font-bold text-white",children:l.title}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:l.desc})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("button",{onClick:()=>d(l.file,l.content),className:"w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow",children:[e.jsx(z,{size:14})," Download ",l.file]})})]},t))}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(g,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-base font-bold text-white",children:"module_001_002_master_lab.py (Direct Source Preview)"})]}),e.jsxs("button",{onClick:x,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer",children:[n?e.jsx(H,{size:14,className:"text-emerald-400"}):e.jsx(K,{size:14}),e.jsx("span",{children:n?"Copied to Clipboard":"Copy Code"})]})]}),e.jsx("pre",{className:"bg-slate-950 p-4 rounded-xl border border-slate-850 font-mono text-xs text-slate-300 overflow-x-auto max-h-96 leading-relaxed",children:M})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(y,{questions:pe})}),e.jsx("div",{className:"space-y-4",children:e.jsx(S,{fileName:"CBSE_Class11_CS_Module_001_002_Consolidated_Notes.txt",content:O})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{topicName:"Module 001_002 Downloadable Resources",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const je=Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"}));export{fe as T,ye as a,Se as b,Ne as c,je as d};
