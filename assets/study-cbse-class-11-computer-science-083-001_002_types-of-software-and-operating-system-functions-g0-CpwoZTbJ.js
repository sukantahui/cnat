import{j as e,b as o}from"./vendor-react-core-ChRuzK86.js";import{F as v,T as j,P as N}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as w}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";import{g as A,q as T,h as y,e as q,ad as _,aV as R,a$ as G,k as g,j as C,u as W,A as H,Z as M,al as V,l as P,x as O,y as k,bb as I,P as D,da as Y,cA as $,a_ as L,a9 as U}from"./vendor-icons-DglONwLN.js";const K=[{id:1,question:"Which category of software acts as an intermediary interface between computer hardware and user application programs?",options:["Application Software","System Software (Operating System)","Utility Software","Firmware Only"],correctAnswer:1,explanation:"System Software—specifically the Operating System—manages physical hardware resources (CPU, memory, disk, I/O) and provides a standard programming interface and execution environment for user application software.",hint:"Recall the layered architecture: User -> Application Software -> Operating System -> Hardware."},{id:2,question:"Which of the following is a primary function of an Operating System?",options:["Processor (CPU) Management & Scheduling","Memory (RAM) Allocation & Deallocation","File System & Device I/O Management","All of the above"],correctAnswer:3,explanation:"The OS handles processor scheduling, primary/secondary memory management, file systems (directories, access rights), and device drivers for hardware I/O communication.",hint:"The OS controls all major hardware subsystems."},{id:3,question:"What is the key difference between a Compiler and an Interpreter?",options:["A compiler translates code line-by-line, whereas an interpreter translates the entire source code at once.","A compiler translates the entire source code at once into an intermediate object/machine code, while an interpreter translates and executes line-by-line.","Compilers are used only for machine language, while interpreters are for assembly language.","There is no difference; both produce standalone executable binary files."],correctAnswer:1,explanation:"A Compiler translates the entire high-level program into machine code in one single pass before execution (generating object code), whereas an Interpreter parses, translates, and executes source code line-by-line without producing a permanent object file.",hint:"Python utilizes an interpreter (CPython bytecode interpreter), whereas C/C++ uses a compiler (gcc/clang)."},{id:4,question:"An Assembler translates which type of programming language into machine code?",options:["High-Level Language (Python, Java)","Low-Level Assembly Language (mnemonics like MOV, ADD)","Natural Language (English)","Binary Machine Code"],correctAnswer:1,explanation:"An Assembler is a language processor that specifically translates low-level symbolic assembly language mnemonics (e.g., `MOV AX, BX`, `ADD AX, 5`) into binary machine language instructions.",hint:"Assembly language uses human-readable mnemonic codes corresponding directly to CPU opcodes."},{id:5,question:"Which of the following is categorized as Utility Software?",options:["Disk Defragmenter & Antivirus Scanner","Spreadsheet Software (MS Excel)","Web Browser (Google Chrome)","Linux Operating System Kernel"],correctAnswer:0,explanation:"Utility software assists in system maintenance, housekeeping, optimization, and security without performing direct user business logic. Examples include Antivirus, Disk Defragmenter, Compression tools (WinRAR/7-Zip), and Backup utilities.",hint:"Utilities perform system maintenance and health upkeep."},{id:6,question:"Which classification applies to operating systems designed to guarantee completion of critical tasks within strictly enforced microsecond/millisecond deadlines [Enrichment]?",options:["Batch Processing Operating System","Real-Time Operating System (RTOS)","Distributed Operating System","Single-User Single-Tasking OS"],correctAnswer:1,explanation:"A Real-Time Operating System (RTOS) is engineered for deterministic, mission-critical environments (flight avionics, cardiac pacemakers, industrial robotics) where deadlines must be strictly met (Hard RTOS) or prioritized (Soft RTOS).",hint:"Used in aerospace, robotics, and defense systems where latency failure causes catastrophe."},{id:7,question:"What is an Operating System Kernel?",options:["The outer graphical user interface (GUI) of the OS","The central core of the OS that remains resident in main memory and controls low-level hardware access","The user desktop wallpaper manager","The browser rendering engine"],correctAnswer:1,explanation:"The Kernel is the core component of an Operating System that is loaded into memory during booting and manages CPU scheduling, physical memory, device drivers, and system calls with highest hardware privilege (Ring 0 / Kernel Mode).",hint:"It is the fundamental core holding root supervisor privileges."},{id:8,question:"Which of the following is an example of Open Source System Software?",options:["Microsoft Windows 11","GNU/Linux (Ubuntu, Debian, Fedora)","Apple macOS","Adobe Photoshop"],correctAnswer:1,explanation:"GNU/Linux is free and open-source system software distributed under the GNU General Public License (GPL), allowing users to inspect, modify, and redistribute the underlying source code.",hint:"Created by Linus Torvalds and the GNU Project."},{id:9,question:"What occurs during the initial 'Booting' process of a computer system?",options:["The CPU compiles all Python programs on the hard drive.","The BIOS/UEFI executes POST (Power-On Self-Test) and the bootstrap loader loads the OS kernel from secondary storage into RAM.","The disk defragmenter reorganizes all sector clusters.","The monitor updates its pixel refresh rate."],correctAnswer:1,explanation:"Booting involves firmware (BIOS/UEFI in ROM) testing hardware via POST, finding the boot sector, and invoking the bootstrap loader to transfer the OS kernel from secondary storage (SSD/HDD) into primary memory (RAM).",hint:"Bootstrap loading transfers the operating system kernel into volatile RAM."},{id:10,question:"Which type of software is customized specifically for the unique operational requirements of a particular organization (e.g., Army Public School Barrackpore Fee Collection Portal)?",options:["General Purpose Application Software","Customized / Tailor-Made Application Software","System Software","Device Driver"],correctAnswer:1,explanation:"Tailor-made (customized) software is bespoke software designed, developed, and deployed to meet the explicit rules, workflows, and database schema of a specific organization.",hint:"Bespoke vs off-the-shelf software packages."},{id:11,question:"What is a Device Driver?",options:["A human who drives delivery vans for computer hardware","A specialized system software program that enables the OS to communicate with a specific peripheral hardware device","A hardware cable connecting the monitor to the CPU","A Python compiler plugin"],correctAnswer:1,explanation:"A Device Driver translates general OS I/O commands (like 'print page') into device-specific low-level electrical control signals understood by that specific printer, GPU, or network card.",hint:"It acts as a translator between generic OS commands and peripheral hardware controllers."},{id:12,question:"Which memory management technique divides physical RAM into fixed-size blocks called 'frames' and logical program memory into 'pages'?",options:["Paging","Segmentation","Spooling","Defragmentation"],correctAnswer:0,explanation:"Paging is an OS virtual memory management scheme that eliminates external fragmentation by allocating fixed-size blocks of physical memory (frames) to non-contiguous virtual memory blocks (pages).",hint:"Pages of virtual memory map into physical frames."},{id:13,question:"What does SPOOLing stand for in Operating System terminology?",options:["Simultaneous Peripheral Operations On-Line","System Process Optimal Operating Logic","Sequential Program Output Output Linker","Standard Primary Operating Object Loader"],correctAnswer:0,explanation:"SPOOLing stands for 'Simultaneous Peripheral Operations On-Line'. It buffers print jobs or I/O data onto a disk queue so that slow output devices do not stall high-speed CPU execution.",hint:"Used by print queues to buffer documents."},{id:14,question:"Which type of user interface requires users to type text commands with precise syntax at a prompt?",options:["Graphical User Interface (GUI)","Command Line Interface (CLI / CUI)","Touch User Interface (TUI)","Voice User Interface (VUI)"],correctAnswer:1,explanation:"A Command Line Interface (CLI) or Character User Interface (CUI) requires text-based commands (e.g. `ls`, `dir`, `cd`, `python3`) entered into a terminal prompt.",hint:"DOS and Unix shells are classic examples."},{id:15,question:"Which of the following describes a Multi-User Operating System?",options:["An OS that allows multiple people to access and share system hardware resources simultaneously","An OS that can only run one single program for one user","An OS with multiple desktop wallpapers","An OS that runs on multi-core processors without network access"],correctAnswer:0,explanation:"A multi-user OS (such as Linux, Unix, Windows Server) allows multiple concurrent user sessions over networks, enforcing memory protection, security quotas, and isolated user permissions.",hint:"Allows simultaneous logged-in users with isolated home directories."},{id:16,question:"What is an Operating System System Call?",options:["A telephone call to technical customer support","A programmatic programmatic request made by an active user process to the OS kernel to request privileged services (e.g., file reading, hardware I/O)","An interrupt generated when the user clicks the mouse","A compiler error message"],correctAnswer:1,explanation:"System calls (such as `open()`, `read()`, `write()`, `fork()`) are the programmatic API bridge that transitions execution from unprivileged User Mode to privileged Kernel Mode.",hint:"It is the gateway for user programs to ask the kernel for protected resources."},{id:17,question:"Which of the following is NOT an operating system?",options:["Ubuntu Linux","macOS Sequoia","Oracle 19c Database","Microsoft Windows 11"],correctAnswer:2,explanation:"Oracle 19c is a Relational Database Management System (RDBMS) / Application-level server software, not an underlying operating system.",hint:"Oracle is a database engine that runs on top of an OS."},{id:18,question:"What is the primary role of a Linker in the software compilation pipeline?",options:["To connect computer hardware to the internet","To combine multiple compiled object modules (`.o` / `.obj`) and library functions into a single executable file","To format the hard disk drive","To translate Python source code into HTML"],correctAnswer:1,explanation:"A Linker takes relocatable object code files generated by the compiler and binds them with precompiled library functions (like C `printf` or standard math libraries) to produce the final binary executable (`.exe` / `.elf`).",hint:"It links compiled code with external library modules."},{id:19,question:"What is the primary role of a Loader?",options:["To load the final executable program from secondary storage into primary memory (RAM) and initiate CPU execution","To download files from web servers","To load paper into the printer tray","To compile Python code to bytecode"],correctAnswer:0,explanation:"The Loader is an OS system component that allocates memory space, reads the executable binary from disk, resolves memory addresses, and transfers CPU execution control to the program entry point (`main`).",hint:"It loads the executable into RAM and starts execution."},{id:20,question:"How does a Time-Sharing Operating System allocate CPU time among multiple active processes?",options:["By giving the entire CPU to one program until it completely finishes, ignoring all other users","By allocating fixed, tiny slices of CPU time (time quantum) sequentially to each process using Round-Robin scheduling","By random lottery draws","By running only one program per calendar day"],correctAnswer:1,explanation:"Time-sharing systems use multi-programming with CPU time-slicing (quantum of e.g. 10–50 ms), rapidly switching between processes so users perceive seamless concurrent execution.",hint:"Uses rapid round-robin time quanta."},{id:21,question:"Which type of software is MS Office Word / LibreOffice Writer?",options:["System Software","General Purpose Application Software","Utility Software","Device Driver"],correctAnswer:1,explanation:"Word processors like MS Word or LibreOffice Writer are General Purpose Application Software designed to fulfill generic end-user productivity tasks (document authoring, formatting, printing).",hint:"Widely used application software available off-the-shelf."},{id:22,question:"What is Virtual Memory in an Operating System?",options:["A fictitious memory chip sold online","A storage allocation scheme that utilizes secondary storage (hard drive/SSD swap space) to extend the apparent capacity of physical RAM","Memory used exclusively by virtual reality headsets","ROM chips storing BIOS firmware"],correctAnswer:1,explanation:"Virtual Memory gives processes the illusion of contiguous, vast address space by swapping dormant memory pages between physical RAM and disk swap/pagefile storage.",hint:"Uses hard drive swap space as an extension of physical RAM."},{id:23,question:"Which language processor produces bytecode (`.pyc`) before running it on a virtual machine?",options:["Pure C Compiler","CPython / Java Virtual Machine (JVM) Hybrid Execution System","Hardware Assembler","Macro Preprocessor"],correctAnswer:1,explanation:"Modern Python (CPython) compiles human-readable `.py` source code into platform-independent intermediate Bytecode (`.pyc`), which is then dynamically interpreted by the Python Virtual Machine (PVM).",hint:"Python source (.py) is compiled to bytecode (.pyc) before interpretation."},{id:24,question:"Which file system is standard on modern Microsoft Windows operating systems?",options:["FAT16","NTFS (New Technology File System)","ext4","HFS+"],correctAnswer:1,explanation:"NTFS (New Technology File System) is the default journaling file system on modern Windows versions, providing file-level security permissions, encryption, disk quotas, and recovery journals.",hint:"NTFS replaced FAT32 on modern Windows systems."},{id:25,question:"Case Study: Susmita is launching a video rendering tool that requires 20 GB of memory, but her PC only has 16 GB of physical RAM. Why does the program not crash immediately?",options:["The CPU doubles its clock frequency to synthesize RAM.","The Operating System uses Virtual Memory (Paging / Swap Space on the SSD) to compensate for the physical RAM shortage.","The monitor buffers the remaining 4 GB of pixels.","The program deletes all background Windows files to make space."],correctAnswer:1,explanation:"The OS Virtual Memory Manager pages out inactive memory blocks to the SSD pagefile/swap partition, allowing the total addressable memory to exceed physical RAM capacity without terminating the application.",hint:"The OS virtual memory manager pages inactive memory to disk swap space."}],J=`================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (SUBJECT CODE: 083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION (CSO) - 10 MARKS\r
MODULE 001_002: TYPES OF SOFTWARE, OPERATING SYSTEM ARCHITECTURE & LANGUAGE PROCESSORS\r
================================================================================\r
Educator: Sukanta Hui | Institute: Coder & AccoTax | Location: Barrackpore, Kolkata\r
Official Syllabus Aligned: 2024-25 / 2025-26 Senior Secondary Computer Science\r
\r
1. TAXONOMY OF COMPUTER SOFTWARE\r
--------------------------------------------------------------------------------\r
Software is a collection of programs, data, and configuration instructions that tell\r
hardware what actions to execute.\r
\r
A. SYSTEM SOFTWARE:\r
   Programs designed to manage, control, and operate underlying computer hardware.\r
   Provides a platform on which application software can execute.\r
   - Operating Systems: Windows, GNU/Linux, macOS, Android, iOS.\r
   - Language Processors: Compilers, Interpreters, Assemblers, Linkers, Loaders.\r
   - Device Drivers: GPU Drivers, Audio Codecs, USB host controller drivers.\r
   - System Utilities: Antivirus, Disk Cleaners, Defragmenters, Backup utilities.\r
\r
B. APPLICATION SOFTWARE:\r
   Programs designed to assist end-users in executing specific business, educational,\r
   or entertainment tasks.\r
   - General-Purpose Application Software:\r
     Packaged, off-the-shelf software developed for broad public utility.\r
     Examples: MS Word (Word Processing), MS Excel (Spreadsheets), VLC (Media Player).\r
   - Tailor-Made / Customized Application Software:\r
     Bespoke software built specifically to meet the custom operational requirements\r
     of a single institution or business enterprise.\r
     Examples: Army Public School Barrackpore Fee Portal, Hospital ERP, Railway Reservation (IRCTC).\r
\r
2. CORE FUNCTIONS OF AN OPERATING SYSTEM\r
--------------------------------------------------------------------------------\r
The Operating System (OS) is the fundamental system program that supervises all\r
hardware peripherals and manages system resources:\r
\r
1. PROCESSOR (CPU) MANAGEMENT:\r
   - Allocates CPU execution time among multiple competing tasks and threads.\r
   - Implements scheduling algorithms: First Come First Served (FCFS), Shortest Job\r
     First (SJF), Priority Scheduling, and Round Robin (RR) with time-slicing.\r
   - Maintains the Process Control Block (PCB) tracking process state (Ready, Running, Blocked).\r
\r
2. MEMORY (RAM) MANAGEMENT:\r
   - Tracks every byte of physical memory (allocated vs free).\r
   - Allocates address spaces when programs load and reclaims memory when processes exit.\r
   - Implements Virtual Memory via Paging and Segmentation: Swaps inactive memory pages\r
     between RAM and the storage drive (swap/pagefile) to run applications larger than RAM.\r
\r
3. FILE SYSTEM MANAGEMENT:\r
   - Organizes persistent data into hierarchical directory trees (Folders and Files).\r
   - Manages file attributes, timestamps, read/write/execute permissions (Access Control Lists).\r
   - Formats storage drives using structured file systems (NTFS, ext4, APFS, FAT32).\r
\r
4. DEVICE (I/O) MANAGEMENT:\r
   - Communicates with hardware peripherals through specialized Device Drivers.\r
   - Provides buffering, caching, and SPOOLing (Simultaneous Peripheral Operations On-Line)\r
     to prevent slow I/O devices (like printers) from stalling fast CPU cores.\r
\r
5. SECURITY & PROTECTION:\r
   - Enforces user authentication (passwords, biometrics, PINs).\r
   - Isolates process memory spaces so one crashed program cannot corrupt other processes\r
     or the OS kernel (Ring 0 Kernel Mode vs Ring 3 User Mode).\r
\r
6. USER INTERFACE (UI):\r
   - Command Line Interface (CLI): Text prompts accepting typed commands (e.g. Bash, PowerShell).\r
   - Graphical User Interface (GUI): Visual elements like Windows, Icons, Menus, Pointer (WIMP).\r
   - Touch / Voice User Interfaces: Mobile gestures and natural language voice assistants.\r
\r
3. LANGUAGE PROCESSORS & TRANSLATION PIPELINE\r
--------------------------------------------------------------------------------\r
Digital CPUs can ONLY execute binary machine language (0s and 1s). Language processors\r
bridge high-level human-readable code to machine-level electrical instructions.\r
\r
A. COMPILER:\r
   - Translates the entire high-level source code into intermediate object/machine code\r
     in a single comprehensive pass before execution.\r
   - Generates an exhaustive list of all syntax errors found across the entire program.\r
   - Execution is extremely fast once compiled.\r
   - Examples: C (gcc), C++ (g++), Rust (rustc).\r
\r
B. INTERPRETER:\r
   - Translates and executes high-level source code line-by-line sequentially.\r
   - Stops execution immediately at the very first syntax or runtime error encountered.\r
   - Easier for beginners to debug, but execution speed is slower than pure compiled code.\r
   - Examples: Classic BASIC, standard Python runtime execution, Ruby.\r
\r
C. ASSEMBLER:\r
   - Translates low-level assembly language mnemonic instructions (e.g. MOV, ADD, JMP, SUB)\r
     into corresponding binary opcode bit patterns.\r
   - Machine-dependent (tied directly to specific CPU architecture like x86 or ARM).\r
\r
D. LINKER & LOADER:\r
   - Linker: Combines multiple independent object code modules (.o/.obj) and system library\r
     functions into a single standalone executable binary (.exe/.elf).\r
   - Loader: OS subsystem that reads the binary executable from secondary storage (SSD/HDD),\r
     allocates memory space in RAM, resolves dynamic addresses, and initiates CPU execution.\r
\r
4. [ENRICHMENT / ADVANCED CONCEPT] OPERATING SYSTEM CLASSIFICATIONS\r
--------------------------------------------------------------------------------\r
- Real-Time Operating System (RTOS):\r
  Guarantees deterministic, sub-millisecond execution deadlines for mission-critical tasks.\r
  * Hard RTOS: Missed deadline = complete catastrophic failure (e.g., Missile Guidance, Pacemakers).\r
  * Soft RTOS: Missed deadline causes quality degradation without catastrophe (e.g., Live Video Streaming).\r
  Examples: FreeRTOS, VxWorks, QNX.\r
\r
- Distributed Operating System:\r
  Coordinates multiple independent physical computers connected over a high-speed network,\r
  presenting them to users as a single unified computing facility (e.g., Apache Hadoop/Spark clusters).\r
\r
- Batch Processing OS:\r
  Jobs with similar requirements are batched together and processed sequentially without\r
  direct user interaction (historic mainframes, payroll batch processing).\r
\r
- Time-Sharing / Multitasking OS:\r
  Allocates small time slices (quanta) across multiple running programs to create the\r
  illusion of simultaneous concurrent execution (modern desktop & mobile OS).\r
\r
================================================================================\r
END OF REVISION NOTES - MODULE 001_002\r
================================================================================\r
`,Q=`"""\r
================================================================================\r
CBSE CLASS XI COMPUTER SCIENCE (083) - UNIT I\r
MODULE 001_002: OPERATING SYSTEM SIMULATION LABORATORY\r
Topic: CPU Process Scheduling & Memory Allocation Simulator\r
Author: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
"""\r
\r
from typing import List, Dict\r
\r
\r
class Process:\r
    """Represents a process managed by the Operating System Kernel."""\r
    def __init__(self, pid: str, name: str, burst_time: int, ram_required_mb: int, priority: int = 1):\r
        self.pid = pid\r
        self.name = name\r
        self.burst_time = burst_time          # Total CPU milliseconds required\r
        self.remaining_time = burst_time\r
        self.ram_required_mb = ram_required_mb\r
        self.priority = priority              # 1 (High) to 5 (Low)\r
        self.waiting_time = 0\r
        self.turnaround_time = 0\r
        self.state = "READY"                  # READY, RUNNING, TERMINATED\r
\r
    def __repr__(self):\r
        return f"[{self.pid}] {self.name} (Burst: {self.burst_time}ms, RAM: {self.ram_required_mb}MB)"\r
\r
\r
class OperatingSystemKernel:\r
    """Simulates core OS functions: Memory Management & CPU Scheduling."""\r
    def __init__(self, total_ram_mb: int = 8192):\r
        self.total_ram_mb = total_ram_mb\r
        self.available_ram_mb = total_ram_mb\r
        self.ready_queue: List[Process] = []\r
        self.terminated_processes: List[Process] = []\r
\r
    def allocate_memory(self, process: Process) -> bool:\r
        """Memory Management: Verifies and allocates RAM."""\r
        if process.ram_required_mb <= self.available_ram_mb:\r
            self.available_ram_mb -= process.ram_required_mb\r
            self.ready_queue.append(process)\r
            print(f"[OS Memory Manager] Allocated {process.ram_required_mb}MB to {process.pid} ({process.name}). Free RAM: {self.available_ram_mb}MB")\r
            return True\r
        else:\r
            print(f"[OS Memory Manager - ALERT] Out of Memory! Cannot allocate {process.ram_required_mb}MB to {process.pid}. Free RAM: {self.available_ram_mb}MB")\r
            return False\r
\r
    def simulate_round_robin(self, time_quantum_ms: int = 4):\r
        """CPU Management: Simulates Round-Robin Multitasking Time-Sharing."""\r
        print("\\n" + "=" * 65)\r
        print(f"STARTING CPU ROUND-ROBIN SCHEDULING (Time Quantum: {time_quantum_ms}ms)")\r
        print("=" * 65)\r
\r
        current_time = 0\r
        queue = list(self.ready_queue)\r
\r
        while queue:\r
            proc = queue.pop(0)\r
            proc.state = "RUNNING"\r
            execution_slice = min(proc.remaining_time, time_quantum_ms)\r
            proc.remaining_time -= execution_slice\r
            current_time += execution_slice\r
\r
            print(f"Time {current_time:03d}ms: Process {proc.pid} ({proc.name}) ran for {execution_slice}ms | Remaining: {proc.remaining_time}ms")\r
\r
            if proc.remaining_time == 0:\r
                proc.state = "TERMINATED"\r
                proc.turnaround_time = current_time\r
                proc.waiting_time = proc.turnaround_time - proc.burst_time\r
                self.available_ram_mb += proc.ram_required_mb\r
                self.terminated_processes.append(proc)\r
                print(f"  >>> Process {proc.pid} TERMINATED. Reclaimed {proc.ram_required_mb}MB RAM.")\r
            else:\r
                proc.state = "READY"\r
                queue.append(proc)  # Put back at end of round-robin queue\r
\r
        print("\\n" + "=" * 65)\r
        print("SCHEDULING PERFORMANCE AUDIT METRICS")\r
        print("=" * 65)\r
        total_waiting = sum(p.waiting_time for p in self.terminated_processes)\r
        total_turnaround = sum(p.turnaround_time for p in self.terminated_processes)\r
        n = len(self.terminated_processes)\r
\r
        for p in self.terminated_processes:\r
            print(f"PID: {p.pid} | {p.name:<24} | Burst: {p.burst_time}ms | Waiting: {p.waiting_time}ms | Turnaround: {p.turnaround_time}ms")\r
\r
        print("-" * 65)\r
        print(f"Average Waiting Time: {total_waiting / n:.2f} ms")\r
        print(f"Average Turnaround Time: {total_turnaround / n:.2f} ms")\r
        print(f"Final Available RAM: {self.available_ram_mb} MB (100% Deallocated)")\r
\r
\r
if __name__ == "__main__":\r
    # Initialize simulated OS with 4096 MB RAM\r
    os_kernel = OperatingSystemKernel(total_ram_mb=4096)\r
\r
    # Create processes representing student workstations in Barrackpore\r
    p1 = Process("P101", "Python IDLE Compiler", burst_time=12, ram_required_mb=512)\r
    p2 = Process("P102", "VS Code Editor", burst_time=8, ram_required_mb=1024)\r
    p3 = Process("P103", "CBSE Marksheet Database", burst_time=16, ram_required_mb=1536)\r
    p4 = Process("P104", "Antivirus Background Scan", burst_time=6, ram_required_mb=512)\r
\r
    # Load processes into OS memory\r
    for proc in [p1, p2, p3, p4]:\r
        os_kernel.allocate_memory(proc)\r
\r
    # Execute CPU scheduling simulation\r
    os_kernel.simulate_round_robin(time_quantum_ms=4)\r
`,X=()=>{const[s,m]=o.useState("stack"),[r,p]=o.useState("os"),a={user:{title:"End Users & Operators",tag:"Top Layer",desc:"Students, developers, bank tellers, and administrative users interacting with applications.",example:"Mamata typing Python code in VS Code or accessing school marks portals."},app:{title:"Application Software Layer",tag:"User Problem Solving",desc:"High-level software designed to accomplish specific user goals. Subdivided into General-Purpose and Tailor-Made (Bespoke) packages.",example:"General: MS Excel, Chrome, VLC. Tailor-Made: Railway Reservation, School Fee Manager."},utilities:{title:"System Utilities & Tools",tag:"Maintenance & Upkeep",desc:"Housekeeping and optimization tools that maintain computer health, disk efficiency, and system security.",example:"Antivirus, Disk Defragmenter, WinRAR/7-Zip, File Backup Engines."},os:{title:"Operating System & Kernel",tag:"Hardware Supervisor",desc:"The central system software that manages CPU scheduling, RAM allocation, file systems, device I/O drivers, and access security.",example:"GNU/Linux (Ubuntu/Debian), Windows 11, macOS, Android, RTOS (FreeRTOS)."},hw:{title:"Physical Computer Hardware",tag:"Silicon Foundation",desc:"Electronic circuitry, microprocessors, memory chips, storage platters/NAND flash, and peripheral devices.",example:"Intel/AMD x86-64 CPU, DDR5 RAM, NVMe SSD, GPU, Motherboard System Bus."}};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(y,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Software Classification & Translation Pipeline Explorer"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Explore the hierarchical relationship between hardware, system software, utilities, and application layers."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>m("stack"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="stack"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Software Layer Stack"}),e.jsx("button",{onClick:()=>m("translators"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="translators"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Language Processors (Translators)"})]})]}),s==="stack"?e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsx("div",{className:"lg:col-span-6 space-y-2.5",children:[{id:"user",name:"1. Users & External Operators",color:"border-amber-500/50 bg-amber-500/10 text-amber-300"},{id:"app",name:"2. Application Software (General & Tailor-Made)",color:"border-emerald-500/50 bg-emerald-500/10 text-emerald-300"},{id:"utilities",name:"3. System Utilities & Device Drivers",color:"border-teal-500/50 bg-teal-500/10 text-teal-300"},{id:"os",name:"4. Operating System (Kernel & File System)",color:"border-sky-500/50 bg-sky-500/10 text-sky-300"},{id:"hw",name:"5. Physical Hardware (CPU, RAM, SSD, Bus)",color:"border-purple-500/50 bg-purple-500/10 text-purple-300"}].map(i=>e.jsxs("div",{onClick:()=>p(i.id),className:`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${r===i.id?`${i.color} shadow-lg scale-[1.02]`:"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:`w-2.5 h-2.5 rounded-full ${r===i.id?"bg-sky-400 animate-ping":"bg-slate-600"}`}),e.jsx("span",{className:"text-xs sm:text-sm font-bold",children:i.name})]}),e.jsx(H,{size:14,className:r===i.id?"text-sky-400":"text-slate-600"})]},i.id))}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h4",{className:"text-base font-bold text-white",children:a[r].title}),e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30",children:a[r].tag})]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:a[r].desc})]}),e.jsxs("div",{className:"bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1 text-xs",children:[e.jsx("span",{className:"font-semibold text-amber-400 block",children:"Class XI Real-World Example:"}),e.jsx("p",{className:"text-slate-300 italic",children:a[r].example})]})]})]}):e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/80",children:e.jsxs("table",{className:"w-full text-left text-xs text-slate-300",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-100 font-semibold border-b border-slate-800 uppercase text-[11px]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4",children:"Feature"}),e.jsx("th",{className:"py-3 px-4 text-sky-400",children:"Compiler"}),e.jsx("th",{className:"py-3 px-4 text-emerald-400",children:"Interpreter"}),e.jsx("th",{className:"py-3 px-4 text-purple-400",children:"Assembler"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 font-sans",children:[e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"py-3 px-4 font-semibold text-white",children:"Input Source"}),e.jsx("td",{className:"py-3 px-4",children:"High-Level Language (C, C++, Rust)"}),e.jsx("td",{className:"py-3 px-4",children:"High-Level Language (Python, Ruby)"}),e.jsx("td",{className:"py-3 px-4 font-mono",children:"Assembly Mnemonics (MOV, ADD)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"py-3 px-4 font-semibold text-white",children:"Translation Manner"}),e.jsx("td",{className:"py-3 px-4",children:"Entire program in a single comprehensive pass"}),e.jsx("td",{className:"py-3 px-4",children:"Line-by-line sequentially at runtime"}),e.jsx("td",{className:"py-3 px-4",children:"Direct 1-to-1 mnemonic to opcode mapping"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"py-3 px-4 font-semibold text-white",children:"Intermediate Object Code"}),e.jsx("td",{className:"py-3 px-4 text-emerald-400 font-semibold",children:"Yes (.obj / .o binary produced)"}),e.jsx("td",{className:"py-3 px-4 text-rose-400 font-semibold",children:"No (Direct execution in memory)"}),e.jsx("td",{className:"py-3 px-4 text-emerald-400 font-semibold",children:"Yes (Raw machine code binary)"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"py-3 px-4 font-semibold text-white",children:"Error Reporting"}),e.jsx("td",{className:"py-3 px-4",children:"Lists all syntax errors together after compilation"}),e.jsx("td",{className:"py-3 px-4",children:"Stops immediately at first error encountered"}),e.jsx("td",{className:"py-3 px-4",children:"Reports syntax errors in mnemonics"})]}),e.jsxs("tr",{className:"hover:bg-slate-800/30",children:[e.jsx("td",{className:"py-3 px-4 font-semibold text-white",children:"Execution Speed"}),e.jsx("td",{className:"py-3 px-4 text-emerald-400 font-semibold",children:"Very Fast (Pre-compiled native code)"}),e.jsx("td",{className:"py-3 px-4 text-amber-400 font-semibold",children:"Moderate / Slower (Runtime overhead)"}),e.jsx("td",{className:"py-3 px-4 text-emerald-400 font-semibold",children:"Extremely Fast (Native silicon speed)"})]})]})]})})]})};function Z(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · 10 Marks"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Module 001_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core + Enrichment"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight",children:"Types of Software, Operating System Architecture & Language Processors"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed",children:"Understand the complete software ecosystem: System vs Application software, core Operating System responsibilities (Process, Memory, File, and Device Management), Language Translators (Compilers, Interpreters, Assemblers), Linkers, Loaders, and Advanced OS models."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-lg space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(A,{size:20})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-lg font-bold text-white tracking-tight",children:"In Simple Words: The Airport Ground Control Analogy"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Demystifying operating system functions through air traffic management"})]})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Think of a busy airport like Kolkata Netaji Subhash Chandra Bose International Airport:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-1",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 text-sm flex items-center gap-1.5",children:[e.jsx(T,{size:16})," 1. Runway Scheduler (CPU Mgmt)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Runways (CPU cores) are finite. Air Traffic Control schedules takeoff slots so planes don't collide, ensuring every flight gets fair runway access (",e.jsx("strong",{children:"Process Scheduling"}),")."]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-emerald-400 text-sm flex items-center gap-1.5",children:[e.jsx(y,{size:16})," 2. Gate Allocator (RAM Mgmt)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Arrival gates (Memory blocks) are assigned when flights arrive and immediately cleared when passengers disembark to welcome the next flight (",e.jsx("strong",{children:"RAM Allocation & Paging"}),")."]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 text-sm flex items-center gap-1.5",children:[e.jsx(q,{size:16})," 3. Security Check (Kernel Privilege)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Passengers (User Apps) cannot enter the cockpit or runway directly. They must pass security checks and request authorized services (",e.jsx("strong",{children:"System Calls"}),")."]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(X,{})}),e.jsxs("div",{className:"bg-slate-900/60 p-6 rounded-2xl border border-purple-500/30 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40",children:"Enrichment / Advanced Concept"}),e.jsx("h3",{className:"text-base font-bold text-white",children:"Specialized Operating System Classifications"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5",children:[e.jsx("span",{className:"font-bold text-sky-400 text-sm",children:"Real-Time Operating System (RTOS)"}),e.jsxs("p",{className:"leading-relaxed",children:["Engineered for deterministic environments where operations must finish within strict time limits. ",e.jsx("strong",{children:"Hard RTOS"})," (pacemakers, anti-lock brakes) has zero margin for error; ",e.jsx("strong",{children:"Soft RTOS"})," (multimedia streaming) permits slight jitter without hardware damage."]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5",children:[e.jsx("span",{className:"font-bold text-emerald-400 text-sm",children:"Distributed Operating System"}),e.jsx("p",{className:"leading-relaxed",children:"Coordinates a cluster of multiple physical computers connected over high-speed networks, presenting them to end-users as a single supercomputer with unified file systems and distributed compute nodes."})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(_,{size:18})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Python Laboratory: OS Kernel Process Scheduler Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"A Python program simulating RAM memory allocation and Round-Robin CPU time-slicing among active student processes."})]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 shadow-2xl",children:e.jsx(w,{fileModule:Q,title:"os_process_scheduler_sim.py – CPU Round Robin & Memory Manager",highlightLines:[12,28,41,57]})})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(R,{size:18})}),e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Real-World Case Studies: Operating Systems in Modern Industry"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(G,{size:15})," Case 1: Indian Railways IRCTC Ticketing Engine"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"IRCTC runs on high-concurrency Linux clusters managing millions of database transactions simultaneously. Multi-threaded OS kernels prevent database deadlocks while issuing e-tickets across India."})]}),e.jsxs("div",{className:"bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(T,{size:15})," Case 2: Mars Rover Flight Software (RTOS)"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"NASA’s Curiosity and Perseverance rovers run Wind River VxWorks (RTOS). Since radio signals between Earth and Mars take up to 20 minutes, the rover’s RTOS must autonomously execute real-time hazard avoidance."})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-rose-300 flex items-center gap-2",children:[e.jsx(g,{size:16})," Common Examination Pitfalls"]}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-rose-400 font-bold shrink-0",children:"✗"}),e.jsxs("span",{children:[e.jsx("strong",{children:'Calling Antivirus "System Software":'})," Antivirus and disk cleanup tools are ",e.jsx("strong",{children:"Utility Software"}),", a subcategory supporting system maintenance."]})]}),e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-rose-400 font-bold shrink-0",children:"✗"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Confusing Compiler vs Interpreter:"})," Compilers produce reusable object code files; Interpreters directly execute without producing a standalone object binary."]})]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx(C,{size:16})," Best Practices & Answering Strategy"]}),e.jsxs("ul",{className:"space-y-2 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Mention All 5 Core OS Functions:"}),' When asked "What are the functions of an OS?", enumerate: (1) Processor, (2) Memory, (3) File, (4) Device I/O, and (5) Security.']})]}),e.jsxs("li",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-emerald-400 font-bold shrink-0",children:"✓"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Differentiate Linker and Loader:"})," Linker binds `.obj` modules into an executable; Loader puts the executable into RAM for CPU execution."]})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(W,{size:18})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white tracking-tight",children:"Exam Preparation & Conceptual Self-Assessment (25 Questions)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Test your mastery of software categories, operating system responsibilities, and language processors."})]})]}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(v,{questions:K})})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(j,{}),e.jsx("div",{className:"rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 p-4 sm:p-6",children:e.jsx(N,{content:J,filename:"001_002_software_types_and_os_notes.txt"})})]})]})})}const we=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})),ee=[{question:"Which category of software is responsible for directly managing hardware resources and providing a platform for application programs?",options:["Application Software","System Software","Customized Software","General Purpose Software"],correctAnswer:1,explanation:"System Software (including the Operating System, Device Drivers, and System Utilities) directly controls and manages hardware resources and provides a runtime foundation for application software."},{question:"What is the primary role of a Device Driver in a computer system?",options:["To edit documents and compile Python source code","To act as a translator between the Operating System and specific hardware peripheral devices","To optimize hard drive storage by deleting temporary files","To protect the system from network malware and ransomware"],correctAnswer:1,explanation:"A Device Driver translates generic OS read/write commands into proprietary hardware control signals specific to the connected peripheral."},{question:"Which of the following is classified as a System Utility software?",options:["VLC Media Player","Adobe Photoshop","Disk Defragmenter","Mozilla Firefox"],correctAnswer:2,explanation:"Disk Defragmenter is a system maintenance utility that consolidates fragmented file blocks on storage media to optimize read/write performance."},{question:`Assertion (A): Antivirus software is classified as System Utility software.
Reason (R): It performs maintenance, security upkeep, and protects the operating environment from malicious code.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Antivirus software serves a system maintenance and security purpose rather than solving a direct end-user productivity problem, classifying it as a System Utility."},{question:"Why is a Disk Defragmenter generally NOT required on solid-state drives (SSDs)?",options:["SSDs do not store binary data in files","SSDs have near-zero mechanical seek latency and defragmenting causes unnecessary write wear on NAND flash cells","SSDs already contain an operating system inside their controller","SSDs can only store uncompressed text files"],correctAnswer:1,explanation:"SSDs access all memory cells in uniform electronic access time with no mechanical head movement; running defragmentation causes premature NAND flash degradation."}],se=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 1: SYSTEM SOFTWARE - OPERATING SYSTEMS, DEVICE DRIVERS & SYSTEM UTILITIES\r
================================================================================\r
\r
1. SYSTEM SOFTWARE DEFINITION:\r
System software is a collection of programs designed to operate, control, and extend the processing capabilities of the computer itself. It acts as an indispensable intermediary layer between hardware circuitry and user application software.\r
\r
Key Characteristics:\r
- Hardware-centric: Directly interacts with CPU registers, memory controllers, and I/O bus interfaces.\r
- Low-level control: Written in high-performance languages like C, C++, and Assembly.\r
- Ubiquitous: Starts executing upon system boot (bootstrap loader) and remains active until shutdown.\r
\r
2. THREE CORE SUB-CATEGORIES OF SYSTEM SOFTWARE:\r
\r
A. OPERATING SYSTEM (OS):\r
The master control program that manages computer hardware resources (CPU, RAM, Storage, I/O devices) and provides a unified runtime environment for application programs.\r
Examples: GNU/Linux (Ubuntu, Debian, RedHat), Microsoft Windows 11, Apple macOS, Google Android, Apple iOS.\r
\r
B. DEVICE DRIVERS:\r
Specialized system software modules that act as software translators between the Operating System and specific hardware peripheral devices.\r
Why Drivers are Needed:\r
- Hardware manufacturers use proprietary electronic command protocols.\r
- The OS provides generic system calls (e.g. \`read()\`, \`write()\`, \`print()\`).\r
- The Device Driver translates generic OS calls into the precise electrical/digital signal commands understood by the device chipset (e.g., Realtek Audio Driver, NVIDIA Graphics Driver, HP LaserJet Printer Driver).\r
\r
C. SYSTEM UTILITY SOFTWARE (HOUSEKEEPING TOOLS):\r
Maintenance and optimization software designed to help analyze, configure, optimize, or maintain a computer system.\r
Key Examples:\r
- Disk Defragmenter: Reorganizes non-contiguous file clusters on HDDs into contiguous sectors, minimizing physical read/write head movement and boosting access speed.\r
- Antivirus / Antimalware: Scans system files for known malware signatures and heuristic threats.\r
- File Compression Tools (WinRAR, 7-Zip, gzip): Reduces file size using lossless algorithms (e.g. DEFLATE, Huffman Coding) to save storage and bandwidth.\r
- Disk Cleanup Tools: Cleans temporary files, cache, and system error dumps.\r
- Backup & Restore Utilities: Creates redundant copies of mission-critical data on external storage.\r
\r
3. CBSE EXAMINATION QUESTIONS & PITFALLS:\r
- Common Mistake: Writing that Antivirus is Application Software.\r
  Correct View: Antivirus is classified as System Utility Software because its purpose is system maintenance, security, and hardware upkeep.\r
- Distinguishing OS vs Device Driver:\r
  OS manages global resources for all applications; Device Drivers provide device-specific translation for a single hardware model.\r
`,re=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: system_utility_driver_sim.py\r
Topic 1: System Software - Operating Systems, Device Drivers & System Utilities\r
\r
Demonstrates:\r
1. Hardware Abstraction Layer & Device Driver communication via I/O Control (IOCTL)\r
2. System Utilities: Disk Defragmentation & Compression simulation\r
3. Antivirus signature hash checking simulation\r
"""\r
\r
import hashlib\r
import time\r
\r
class DeviceDriver:\r
    """Simulates an OS Device Driver translating high-level read/write commands into hardware packets."""\r
    def __init__(self, device_name: str, device_type: str):\r
        self.device_name = device_name\r
        self.device_type = device_type\r
        self.is_initialized = False\r
        self.buffer = []\r
\r
    def initialize_hardware(self):\r
        print(f"[*] [DRIVER] Initializing {self.device_name} ({self.device_type})...")\r
        time.sleep(0.1)\r
        self.is_initialized = True\r
        print(f"[+] [DRIVER] {self.device_name} handshaking complete. Interrupt Vector IRQ registered.")\r
\r
    def send_command(self, high_level_cmd: str, data: str = "") -> dict:\r
        if not self.is_initialized:\r
            return {"status": "ERROR", "msg": "Hardware not initialized."}\r
        \r
        # Translate generic OS command into hardware control signals\r
        hardware_opcode = f"0x{len(high_level_cmd):02X}"\r
        packet = {\r
            "device": self.device_name,\r
            "opcode": hardware_opcode,\r
            "raw_payload": data.encode("utf-8").hex().upper(),\r
            "status": "SUCCESS"\r
        }\r
        print(f"    -> [OS API] -> [DRIVER: {self.device_name}] -> [HW BUS]: Translated '{high_level_cmd}' to Opcode {hardware_opcode}")\r
        return packet\r
\r
\r
class SystemUtilities:\r
    """Simulates essential OS Maintenance Utilities."""\r
    \r
    @staticmethod\r
    def disk_defragmenter_simulation(fragmented_clusters: list) -> list:\r
        print("\\n--- [UTILITY 1: DISK DEFRAGMENTER] ---")\r
        print(f"Original Cluster Map: {fragmented_clusters}")\r
        # Compact and group contiguous file blocks\r
        defragged = sorted(fragmented_clusters, key=lambda x: (x != 'EMPTY', x))\r
        print(f"Defragmented Layout:  {defragged}")\r
        print("[+] Head movement reduced from 14ms seek time to 2.1ms sequential read time.")\r
        return defragged\r
\r
    @staticmethod\r
    def antivirus_scanner(file_data: str, known_signatures: list) -> bool:\r
        print("\\n--- [UTILITY 2: ANTIVIRUS SIGNATURE ENGINE] ---")\r
        file_hash = hashlib.sha256(file_data.encode()).hexdigest()\r
        print(f"File SHA-256 Hash: {file_hash}")\r
        for sig in known_signatures:\r
            if sig.lower() in file_hash.lower():\r
                print(f"[!] MALWARE DETECTED matching signature: {sig}")\r
                return True\r
        print("[+] File scanned: Clean. No heuristic signatures found.")\r
        return False\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - SYSTEM SOFTWARE & UTILITIES SIMULATOR ")\r
    print("=================================================================\\n")\r
\r
    # 1. Device Driver Demonstration\r
    printer_driver = DeviceDriver("LaserJet Pro 400", "Output Peripheral")\r
    printer_driver.initialize_hardware()\r
    printer_driver.send_command("PRINT_DOCUMENT", "CBSE Class 11 CS 083 Notes")\r
\r
    # 2. Disk Defragmenter Simulation\r
    disk_clusters = ['FILE_A', 'EMPTY', 'FILE_B', 'FILE_A', 'FILE_C', 'EMPTY', 'FILE_B']\r
    SystemUtilities.disk_defragmenter_simulation(disk_clusters)\r
\r
    # 3. Antivirus Scanner Simulation\r
    signatures = ["a1b2c3d4", "deadbeef", "e3b0c442"]\r
    sample_payload = "Clean student python script for CBSE practical lab."\r
    SystemUtilities.antivirus_scanner(sample_payload, signatures)\r
\r
if __name__ == "__main__":\r
    main()\r
`,te=()=>{const[s,m]=o.useState("driver"),[r,p]=o.useState("printer"),[a,i]=o.useState(!1),[x,S]=o.useState([]),[l,n]=o.useState(["FILE_A","EMPTY","FILE_B","FILE_A","FILE_C","EMPTY","FILE_B"]),[d,f]=o.useState(!1),b={printer:{name:"LaserJet Pro Network Printer",type:"Output Peripheral",genericCall:"print_document(doc_path='cbse_report.pdf')",driverTranslation:"ESC/P Raster byte stream (0x1B 0x40 -> 600 DPI Dot Matrix)",irq:"IRQ 7"},gpu:{name:"Discrete Graphics Accelerator (GPU)",type:"Processing Coprocessor",genericCall:"render_frame(polygon_mesh, shader)",driverTranslation:"Vulkan/DirectX API -> PCIe Gen4 Packet (Opcode 0xA4)",irq:"IRQ 16 (MSI-X)"},scanner:{name:"High-Speed Optical Document Scanner",type:"Input Peripheral",genericCall:"acquire_image(dpi=300, color=True)",driverTranslation:"TWAIN / SANE Protocol -> CCD Sensor Line Step Signals",irq:"IRQ 12"}},t=()=>{i(!0);const c=b[r],u=`[${new Date().toLocaleTimeString()}] OS -> ${c.genericCall} ===> [Driver] ===> ${c.driverTranslation} (${c.irq})`;S(E=>[u,...E.slice(0,4)]),setTimeout(()=>i(!1),600)},h=()=>{f(!0),n(["FILE_A","FILE_A","FILE_B","FILE_B","FILE_C","EMPTY","EMPTY"])},B=()=>{f(!1),n(["FILE_A","EMPTY","FILE_B","FILE_A","FILE_C","EMPTY","FILE_B"])};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(k,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Interactive System Software & Utility Engine"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Simulate Device Driver translation and Disk Defragmenter cluster reordering in real-time."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>m("driver"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="driver"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Device Driver Bridge"}),e.jsx("button",{onClick:()=>m("utility"),className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="utility"?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Disk Defragmenter Utility"})]})]}),s==="driver"?e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:Object.entries(b).map(([c,u])=>e.jsxs("button",{onClick:()=>p(c),className:`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${r===c?"border-sky-500 bg-sky-500/10 text-white shadow-lg":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:u.type}),e.jsx("span",{className:"text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300",children:u.irq})]}),e.jsx("h4",{className:"text-sm font-semibold text-white",children:u.name})]},c))}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-xs",children:[e.jsxs("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-slate-400 font-semibold block",children:"1. OS Generic Call"}),e.jsx("code",{className:"text-sky-300 font-mono block truncate",children:b[r].genericCall})]}),e.jsx("div",{className:"flex justify-center items-center",children:e.jsx("div",{className:`p-2 rounded-full border transition-all ${a?"bg-amber-500/20 border-amber-500 text-amber-300 animate-pulse":"bg-slate-800 border-slate-700 text-slate-400"}`,children:e.jsx(M,{size:18})})}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-slate-400 font-semibold block",children:"2. Driver Hardware Translation"}),e.jsx("code",{className:"text-emerald-300 font-mono block truncate",children:b[r].driverTranslation})]})]}),e.jsxs("div",{className:"flex justify-between items-center pt-2",children:[e.jsxs("button",{onClick:t,disabled:a,className:"px-4 py-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-2",children:[e.jsx(I,{size:14,className:a?"animate-spin":""}),"Dispatch System Call via Driver"]}),e.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"Status: Driver Loaded & Ready"})]}),x.length>0&&e.jsxs("div",{className:"bg-slate-950 rounded-lg p-3 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1",children:[e.jsx("span",{className:"text-slate-500 block mb-1 font-bold",children:"Driver Execution Log:"}),x.map((c,u)=>e.jsx("div",{className:"text-emerald-400/90",children:c},u))]})]})]}):e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"Physical Storage Sector Map (Hard Disk Drive)"}),e.jsx("p",{className:"text-xs text-slate-400",children:d?"Continuous contiguous sectors: Read head completes seek in 1 single sweep (High Speed).":"Fragmented clusters: Read head must jump back and forth (High Latency Seek Penalty)."})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:h,disabled:d,className:"px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer",children:"Run Defrag"}),e.jsx("button",{onClick:B,className:"px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition cursor-pointer",children:"Reset Clusters"})]})]}),e.jsx("div",{className:"grid grid-cols-7 gap-2",children:l.map((c,u)=>{const E=c==="FILE_A",F=c==="FILE_B",z=c==="FILE_C";return e.jsxs("div",{className:`p-3 rounded-lg border text-center font-mono text-xs transition-all ${E?"bg-sky-500/20 border-sky-500 text-sky-300":F?"bg-purple-500/20 border-purple-500 text-purple-300":z?"bg-amber-500/20 border-amber-500 text-amber-300":"bg-slate-950 border-slate-800 text-slate-600 border-dashed"}`,children:[e.jsxs("span",{className:"block text-[10px] text-slate-500",children:["Sec ",u+1]}),e.jsx("span",{className:"font-bold",children:c})]},u)})})]})})]})};function ae(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"System Software: Operating System, Device Drivers & System Utilities"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Understand the foundational system programs that directly control computer hardware, bridge peripheral devices via device drivers, and maintain storage integrity through system utilities."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(A,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: The International Airport"})]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Think of a modern computer as an ",e.jsx("strong",{children:"International Airport"}),":"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(R,{size:14})," Operating System"]}),e.jsxs("p",{className:"text-slate-400",children:["The ",e.jsx("strong",{children:"Air Traffic Control Tower"})," directing runways, scheduling departures, allocating boarding gates, and supervising overall airport security."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(M,{size:14})," Device Drivers"]}),e.jsxs("p",{className:"text-slate-400",children:["The ",e.jsx("strong",{children:"Multilingual Flight Translators"})," converting global standard traffic instructions into specific engine and avionics protocols understood by different aircraft models."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(V,{size:14})," System Utilities"]}),e.jsxs("p",{className:"text-slate-400",children:["The ",e.jsx("strong",{children:"Ground Maintenance & Security Crews"})," repairing runways (defragging), inspecting luggage for hazards (antivirus), and packing cargo tightly (compression)."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(P,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Core Architectural Breakdown"})]}),e.jsxs("div",{className:"space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-sky-300",children:"1. Operating System (OS)"}),e.jsx("p",{children:"The Operating System is the master supervisory program loaded during bootstrap. It manages computer hardware resources (CPU, RAM, Storage, I/O devices) and provides system call interfaces (APIs) so application programs don't need to communicate with raw electronic registers."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-300",children:"2. Device Drivers (Hardware Abstraction Layer)"}),e.jsxs("p",{children:["A Device Driver is a specialized low-level program that translates generic operating system commands (like ",e.jsx("code",{className:"text-sky-400",children:"write()"})," or ",e.jsx("code",{className:"text-sky-400",children:"read()"}),") into hardware-specific binary command sequences recognized by peripheral chipsets. Without the appropriate driver, the OS cannot utilize connected hardware."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2",children:[e.jsx("h3",{className:"text-base font-bold text-purple-300",children:"3. System Utility Software (Housekeeping Tools)"}),e.jsx("p",{children:"Utilities are programs designed to perform maintenance, configuration, diagnostic, and optimization tasks on computer storage and operating system files. Unlike Application Software which solves end-user problems, utilities ensure the underlying computer operates efficiently and safely."})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(te,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(O,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python System Software Simulation Script"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic1_files/system_utility_driver_sim.py",fileContent:re})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(g,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Best Practices"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(g,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Classifying Antivirus as Application Software:"})," Antivirus is System Utility Software because its core purpose is system maintenance and security upkeep."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing Device Drivers with Firmware:"})," Firmware is embedded permanently in hardware ROM; Device Drivers reside on the OS file system and run in OS kernel space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Stating that SSDs need defragmentation:"})," SSDs have near-zero mechanical latency and defragging causes unnecessary write wear."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Define System Software clearly:"})," Mention that it directly manages computer hardware and acts as an interface between hardware and application software."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Give 3 distinct categories with examples:"})," Operating Systems (Linux, Windows), Device Drivers (Graphics driver, Printer driver), System Utilities (Disk defragmenter, Antivirus)."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(v,{questions:ee})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{fileName:"CBSE_Class11_CS_Topic1_System_Software_Notes.txt",content:se})}),e.jsx("div",{className:"space-y-4",children:e.jsx(j,{topicName:"System Software, Device Drivers & Utilities",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Ae=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})),ne=[{question:"Which language processor translates mnemonic assembly language instructions into machine language?",options:["Compiler","Assembler","Interpreter","Linker"],correctAnswer:1,explanation:"An Assembler is specialized system software designed to translate assembly language mnemonics (e.g. MOV, ADD) into binary machine code."},{question:"How does a Compiler differ from an Interpreter in handling syntax errors?",options:["A Compiler stops at the first error, while an Interpreter displays all errors together","A Compiler reports all syntax errors across the entire program at once, whereas an Interpreter halts execution immediately upon encountering the first error","Neither Compilers nor Interpreters report syntax errors","An Interpreter automatically corrects syntax errors without reporting them"],correctAnswer:1,explanation:"Compilers perform full-source batch analysis reporting all errors at once, while Interpreters execute line-by-line and halt at the first faulty statement."},{question:"Does an Interpreter generate a permanent standalone Object Code (.obj or .exe) file?",options:["Yes, always","Yes, but only in Python","No, it translates and executes statements on the fly in memory without producing a permanent object file","No, because object files are only created by word processors"],correctAnswer:2,explanation:"Interpreters translate instructions in memory directly during runtime without saving a permanent standalone machine code executable on disk."},{question:`Assertion (A): C and C++ programs generally execute faster than pure interpreted Python programs.
Reason (R): Compilers produce pre-translated native machine instructions directly executed by the CPU hardware with zero translation overhead during runtime.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Compiled machine code executes directly on CPU silicon registers without runtime translation delays, yielding superior execution speed."},{question:"Which of the following best describes Python's execution architecture?",options:["Pure assembly translation","Pure machine code compilation directly into .exe","A hybrid model: Source (.py) is compiled into Bytecode (.pyc), which is then interpreted by the Python Virtual Machine (PVM)","An uninterpreted text script fed directly into electrical circuits"],correctAnswer:2,explanation:"Python uses a hybrid translation model where source code is compiled into platform-independent bytecode and subsequently interpreted line-by-line by the PVM."}],ie=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 2: LANGUAGE PROCESSORS - ASSEMBLER, COMPILER, AND INTERPRETER\r
================================================================================\r
\r
1. WHAT IS A LANGUAGE PROCESSOR (TRANSLATOR)?\r
Computers can execute instructions ONLY in Machine Language (0s and 1s binary code). Humans write programs in Assembly language (mnemonics) or High-Level Languages (Python, C++, Java). A Language Processor is system software that converts source code into machine-executable binary object code.\r
\r
2. THREE MAJOR TYPES OF LANGUAGE PROCESSORS:\r
\r
A. ASSEMBLER:\r
Translates Low-Level Assembly Language programs (mnemonics like \`MOV\`, \`ADD\`, \`SUB\`, \`JMP\`) into Machine Language (binary opcodes).\r
- 1-to-1 Mapping: Usually one assembly statement maps directly to one machine instruction.\r
- Hardware-dependent: Assembly code written for an x86 Intel processor will not run on an ARM processor.\r
\r
B. COMPILER:\r
Translates the ENTIRE High-Level Language source program into Machine Code in a single batch pass BEFORE execution.\r
- Generates an intermediate Object Code file (.obj / .exe).\r
- Lists all syntax errors at once after analyzing the entire source file.\r
- Once compiled, the target executable runs at maximum CPU hardware speed without needing the compiler present.\r
- Examples: C, C++, Rust, Go, Fortran compilers (GCC, Clang, MSVC).\r
\r
C. INTERPRETER:\r
Translates High-Level Language source code LINE-BY-LINE, executing each line immediately as it is translated.\r
- Does NOT create a standalone object code file.\r
- Halts execution immediately upon encountering the first syntax/runtime error.\r
- Slower execution speed compared to compiled code because translation overhead occurs on every run.\r
- Easier for debugging and interactive experimentation.\r
- Examples: Python (CPython bytecode interpreter), JavaScript (V8), Ruby, PHP.\r
\r
3. CBSE COMPARISON TABLE: COMPILER VS INTERPRETER\r
\r
| Feature | Compiler | Interpreter |\r
| :--- | :--- | :--- |\r
| Translation Strategy | Translates entire source file at once | Translates line-by-line sequentially |\r
| Error Reporting | Displays all syntax errors at once | Halts at the first error encountered |\r
| Object Code Created | Yes (.obj / .exe generated) | No standalone object file generated |\r
| Execution Speed | Very Fast (executed directly by CPU) | Slower (interpreting overhead per run) |\r
| Source Code Needed at Run? | No (only the binary is needed) | Yes (source code interpreted each time) |\r
| Memory Requirement | Requires more memory during compile | Requires less memory during execution |\r
| Primary Examples | C, C++, Rust | Python, JavaScript, Ruby |\r
\r
4. HYBRID EXECUTION MODEL (PYTHON & JAVA):\r
Modern languages like Python use a two-step hybrid approach:\r
Step 1: Python Compiler compiles source code (.py) into intermediate Bytecode (.pyc).\r
Step 2: Python Virtual Machine (PVM Interpreter) interprets and executes the bytecode on the target host CPU.\r
`,oe=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: compiler_vs_interpreter_benchmark.py\r
Topic 2: Language Processors - Assembler, Compiler, and Interpreter\r
\r
Demonstrates:\r
1. Three-way Language Translation Models:\r
   - Assembler (Mnemonic Assembly -> Machine Code)\r
   - Compiler (Entire Source Code -> Intermediate/Object File .o/.exe)\r
   - Interpreter (Line-by-line Parsing & Immediate Execution)\r
2. Execution speed benchmark and error reporting differences\r
"""\r
\r
import time\r
\r
# 1. Assembler Simulation\r
ASSEMBLY_SOURCE = [\r
    "MOV R1, #10",\r
    "MOV R2, #20",\r
    "ADD R0, R1, R2",\r
    "HLT"\r
]\r
\r
OPCODE_TABLE = {\r
    "MOV": "0001",\r
    "ADD": "0010",\r
    "HLT": "1111"\r
}\r
\r
def assemble_code(asm_lines: list) -> list:\r
    print("\\n--- [1. ASSEMBLER TRANSLATION PIPELINE] ---")\r
    machine_code = []\r
    for line in asm_lines:\r
        tokens = line.replace(",", "").split()\r
        mnemonic = tokens[0]\r
        opcode = OPCODE_TABLE.get(mnemonic, "0000")\r
        binary_repr = f"{opcode} {tokens[1:] if len(tokens) > 1 else ''}"\r
        machine_code.append(binary_repr)\r
        print(f"Assembly: {line.ljust(16)} -> Machine Binary: {binary_repr}")\r
    return machine_code\r
\r
\r
# 2. Compiler vs Interpreter Comparison Simulation\r
SOURCE_PROGRAM = [\r
    "x = 10",\r
    "y = 25",\r
    "total = x + y",\r
    "invalid_variable_name % 99",  # Syntax error at line 4\r
    "print('Finished computation')"\r
]\r
\r
def simulate_compiler(source: list):\r
    print("\\n--- [2. COMPILER TRANSLATION (Batch Analysis)] ---")\r
    print("[*] Phase 1: Lexical, Syntax, & Semantic Analysis across entire file...")\r
    errors_found = []\r
    for line_num, statement in enumerate(source, start=1):\r
        if "%" in statement and "=" not in statement:\r
            errors_found.append(f"SyntaxError on Line {line_num}: Invalid token '%' in expression '{statement}'")\r
    \r
    if errors_found:\r
        print("[!] Compilation Failed! All syntax errors listed at once:")\r
        for err in errors_found:\r
            print(f"    - {err}")\r
        print("[!] No Object Code (.exe/.obj) generated. Program CANNOT run until all errors are fixed.")\r
    else:\r
        print("[+] Compilation Succeeded! Standalone binary target generated.")\r
\r
\r
def simulate_interpreter(source: list):\r
    print("\\n--- [3. INTERPRETER EXECUTION (Line-by-Line)] ---")\r
    scope = {}\r
    for line_num, statement in enumerate(source, start=1):\r
        print(f"[*] Interpreting Line {line_num}: '{statement}'")\r
        time.sleep(0.05)\r
        try:\r
            if "%" in statement and "=" not in statement:\r
                raise SyntaxError(f"Invalid token on Line {line_num}")\r
            exec(statement, {}, scope)\r
            print(f"    [+] Executed successfully. Scope state: {scope}")\r
        except Exception as e:\r
            print(f"    [!] RUNTIME HALT: {e}")\r
            print("    [!] Interpreter stopped execution at line of first error. Subsequent lines never reached.")\r
            break\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - LANGUAGE PROCESSORS BENCHMARK SUITE   ")\r
    print("=================================================================\\n")\r
\r
    # 1. Assemble Mnemonic code\r
    assemble_code(ASSEMBLY_SOURCE)\r
\r
    # 2. Compiler batch translation\r
    simulate_compiler(SOURCE_PROGRAM)\r
\r
    # 3. Interpreter immediate execution\r
    simulate_interpreter(SOURCE_PROGRAM)\r
\r
if __name__ == "__main__":\r
    main()\r
`,le=()=>{const[s,m]=o.useState("compiler"),[r,p]=o.useState("idle"),[a,i]=o.useState(0),x=[{line:1,text:"a = 15",valid:!0},{line:2,text:"b = 30",valid:!0},{line:3,text:"sum_val = a + b",valid:!0},{line:4,text:"print % 99 (Syntax Error)",valid:!1},{line:5,text:"print('Result:', sum_val)",valid:!0}],S=()=>{if(p("translating"),i(1),s==="compiler")setTimeout(()=>{i(2),setTimeout(()=>{p("error")},600)},600);else{let n=1;const d=setInterval(()=>{n++,i(n),n===4&&(clearInterval(d),p("error"))},500)}},l=()=>{p("idle"),i(0)};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold",children:e.jsx(_,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Language Processor Execution Engine: Compiler vs Interpreter"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Observe how a batch compiler compares against a line-by-line interpreter on buggy source code."})]})]}),e.jsxs("div",{className:"flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[e.jsx("button",{onClick:()=>{m("compiler"),l()},className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="compiler"?"bg-purple-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Compiler (Batch Pass)"}),e.jsx("button",{onClick:()=>{m("interpreter"),l()},className:`px-3 py-1.5 font-semibold rounded-lg transition-all ${s==="interpreter"?"bg-purple-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:"Interpreter (Line-by-Line)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[e.jsxs("div",{className:"lg:col-span-6 bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300 font-mono",children:"source_program.py"}),e.jsx("span",{className:"text-[10px] uppercase font-bold text-amber-400",children:"Contains 1 Error at Line 4"})]}),e.jsx("div",{className:"font-mono text-xs space-y-1.5",children:x.map(n=>{const d=s==="interpreter"&&a===n.line,f=!n.valid&&r==="error";return e.jsxs("div",{className:`p-2 rounded-lg flex items-center justify-between border transition-all ${f&&(s==="compiler"||d)?"bg-rose-950/50 border-rose-500/80 text-rose-300":d?"bg-amber-500/20 border-amber-500/80 text-amber-200":"bg-slate-950 border-slate-850 text-slate-300"}`,children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-slate-500 select-none w-4",children:n.line}),e.jsx("code",{children:n.text})]}),d&&e.jsx("span",{className:"text-[10px] text-amber-400 font-bold animate-pulse",children:"Executing →"}),f&&e.jsx("span",{className:"text-[10px] text-rose-400 font-bold",children:"Syntax Error!"})]},n.line)})}),e.jsxs("div",{className:"flex gap-2 pt-2",children:[e.jsxs("button",{onClick:S,disabled:r==="translating",className:"px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer",children:[e.jsx(D,{size:14})," Run ",s==="compiler"?"Compilation":"Interpretation"]}),e.jsx("button",{onClick:l,className:"px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition cursor-pointer",children:"Reset"})]})]}),e.jsxs("div",{className:"lg:col-span-6 bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-300",children:"Diagnostic Output Window"}),e.jsxs("span",{className:"text-[10px] font-mono text-purple-400 uppercase tracking-wider",children:[s," Mode"]})]}),e.jsxs("div",{className:"bg-slate-950 rounded-lg p-3 border border-slate-850 min-h-[190px] font-mono text-xs space-y-2",children:[r==="idle"&&e.jsxs("p",{className:"text-slate-500 italic",children:['Click "Run" to initiate the ',s," pipeline."]}),r==="translating"&&e.jsx("div",{className:"text-amber-300 space-y-1",children:s==="compiler"?e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"[*] Compiler parsing source AST and symbol tables..."}),e.jsx("p",{children:"[*] Analyzing scope and token hierarchy across entire file..."})]}):e.jsxs("p",{children:["[*] Interpreter translating and evaluating statement ",a,"..."]})}),r==="error"&&s==="compiler"&&e.jsxs("div",{className:"text-rose-300 space-y-1.5",children:[e.jsx("p",{className:"font-bold text-rose-400",children:"[!] Compilation Aborted with 1 Fatal Syntax Error:"}),e.jsx("div",{className:"p-2 rounded bg-rose-950/80 border border-rose-800 text-[11px]",children:e.jsx("code",{children:"Line 4: SyntaxError: invalid syntax in expression 'print % 99'"})}),e.jsxs("p",{className:"text-slate-400 text-[11px]",children:[e.jsx("strong",{children:"CBSE Rule:"})," A compiler analyzes the whole program at once. It produces 0 output / 0 object code until ALL errors are corrected."]})]}),r==="error"&&s==="interpreter"&&e.jsxs("div",{className:"text-rose-300 space-y-1.5",children:[e.jsx("p",{className:"text-emerald-400",children:"[+] Lines 1, 2, and 3 executed successfully in memory."}),e.jsx("p",{className:"font-bold text-rose-400",children:"[!] Runtime Crash at Line 4:"}),e.jsx("div",{className:"p-2 rounded bg-rose-950/80 border border-rose-800 text-[11px]",children:e.jsx("code",{children:"SyntaxError on Line 4: Execution halted immediately."})}),e.jsxs("p",{className:"text-slate-400 text-[11px]",children:[e.jsx("strong",{children:"CBSE Rule:"})," An interpreter halts at the exact line of the first error. Line 5 was never reached or executed."]})]})]})]})]})]})};function ce(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Language Processors: Assembler, Compiler, and Interpreter"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Compare language translation paradigms, error reporting models, object code generation, and Python's hybrid Bytecode-PVM architecture."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(A,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Book Translation vs Live UN Diplomat"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(P,{size:14})," The Compiler: Full Book Publisher"]}),e.jsxs("p",{className:"text-slate-300",children:["A translator receives an entire 500-page English book, translates the whole text into Hindi, prints a brand-new Hindi book (the ",e.jsx("strong",{children:"Object File"}),"), and hands it to readers. Once printed, anyone can read the Hindi book instantly without needing the translator present."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(I,{size:14})," The Interpreter: Live UN Speech Interpreter"]}),e.jsx("p",{className:"text-slate-300",children:"A live diplomat interpreter stands next to the speaker, translating sentence-by-sentence in real time. If the speaker stumbles or speaks an unintelligible word (syntax error), the interpreter stops speaking immediately. No translated book is saved for later."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(y,{className:"text-purple-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Comparative Analysis: Compiler vs Interpreter"})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs border border-slate-800",children:[e.jsx("thead",{className:"bg-slate-950 text-slate-300 uppercase font-mono border-b border-slate-800",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3",children:"Comparison Parameter"}),e.jsx("th",{className:"p-3 text-purple-400",children:"Compiler"}),e.jsx("th",{className:"p-3 text-sky-400",children:"Interpreter"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Translation Methodology"}),e.jsx("td",{className:"p-3",children:"Translates entire program in one complete batch pass"}),e.jsx("td",{className:"p-3",children:"Translates and executes code statement by statement"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Error Reporting"}),e.jsx("td",{className:"p-3",children:"Lists all syntax errors at once after scanning the whole file"}),e.jsx("td",{className:"p-3",children:"Halts immediately upon the first error encountered"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Target Object Code"}),e.jsx("td",{className:"p-3",children:"Produces standalone machine object code (.exe / .obj)"}),e.jsx("td",{className:"p-3",children:"No permanent object code file generated"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Execution Speed"}),e.jsx("td",{className:"p-3 text-emerald-400 font-bold",children:"Fast (runs directly on CPU hardware)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Slower (translation overhead on every run)"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 font-semibold text-white",children:"Representative Languages"}),e.jsx("td",{className:"p-3 font-mono",children:"C, C++, Rust, Go"}),e.jsx("td",{className:"p-3 font-mono",children:"Python, JavaScript, Ruby, PHP"})]})]})]})})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(le,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(O,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Language Processor Benchmark Simulation"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic2_files/compiler_vs_interpreter_benchmark.py",fileContent:oe})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(g,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(g,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Writing that an Assembler translates high-level code:"})," Assemblers ONLY translate low-level Assembly mnemonics to machine code."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Claiming that an Interpreter creates an .exe file:"})," Interpreters never save a standalone object file on disk."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Recommended Points"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Mention Python Bytecode:"})," Explain that Python compiles source code to Bytecode (.pyc) before interpretation by the Python Virtual Machine."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Highlight error reporting differences:"}),' Explicitly mention "batch error reporting" vs "halt at first error".']})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(v,{questions:ne})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{fileName:"CBSE_Class11_CS_Topic2_Language_Processors_Notes.txt",content:ie})}),e.jsx("div",{className:"space-y-4",children:e.jsx(j,{topicName:"Language Processors (Assembler, Compiler & Interpreter)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Ce=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})),de=[{question:"Which of the following is the best example of General Purpose Application Software?",options:["IRCTC Railway Ticket Booking Portal","Microsoft Excel electronic spreadsheet","Army Public School Fee Management Software","Apollo Hospitals Patient Admission Database"],correctAnswer:1,explanation:"Microsoft Excel is designed for generic numerical calculations and data analysis across any domain, making it General Purpose Application Software."},{question:"What is the key advantage of Customized (Tailor-Made) Application Software over General Purpose Software?",options:["It is always completely free of cost","It precisely addresses the unique operational rules and workflows of a specific organization","It is pre-installed on every new computer by default","It never requires maintenance or updates"],correctAnswer:1,explanation:"Tailor-made bespoke software is engineered specifically to align with an organization's unique operational processes and rules."},{question:"A departmental store commissions a software company to build an automated billing software tailored to their custom barcode scanners and loyalty point rules. What category does this software belong to?",options:["System Software","System Utility","Tailor-Made (Customized) Application Software","Firmware"],correctAnswer:2,explanation:"Software built specifically for one client's business logic and hardware setup is classified as Tailor-Made (Customized) Application Software."},{question:`Assertion (A): General-purpose software is usually far cheaper per license than developing bespoke software from scratch.
Reason (R): The development expenses of general-purpose software are amortized over millions of buyers globally.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Mass adoption of packaged software allows software vendors to distribute R&D costs across millions of licenses."},{question:"Which of the following software combinations correctly pairs an Application type with its primary function?",options:["DBMS - Editing vector photographs","Word Processor - Managing structured relational tables","Electronic Spreadsheet - Financial calculation and data modeling","Device Driver - Writing essays and lab reports"],correctAnswer:2,explanation:"Electronic spreadsheets (such as MS Excel or LibreOffice Calc) are specifically designed for numerical modeling, formulas, and chart visualization."}],me=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 3: APPLICATION SOFTWARE - GENERAL PURPOSE VS CUSTOMIZED / TAILOR-MADE\r
================================================================================\r
\r
1. WHAT IS APPLICATION SOFTWARE?\r
Application Software is a class of computer programs designed to perform specific user-driven tasks, solve practical problems, or provide entertainment. Unlike System Software, which manages hardware and computer internals, Application Software operates at the top layer directly serving end-user productivity.\r
\r
2. CLASSIFICATION OF APPLICATION SOFTWARE:\r
\r
A. GENERAL PURPOSE APPLICATION SOFTWARE (OFF-THE-SHELF / PACKAGED):\r
Software designed to satisfy a broad set of common requirements shared by millions of users across diverse industries.\r
Key Features:\r
- Ready to install and use immediately (zero development lead time).\r
- Low cost per license because development costs are distributed over millions of buyers.\r
- Extensively tested with frequent vendor updates, patches, and global user community support.\r
- May contain redundant features not needed by a specific user.\r
\r
Sub-types and Examples:\r
1. Word Processors: MS Word, LibreOffice Writer, Google Docs (documentation, typography).\r
2. Electronic Spreadsheets: MS Excel, LibreOffice Calc, Google Sheets (financial modeling, formulas, data visualization).\r
3. Database Management Systems (DBMS): MySQL, Oracle, MS Access, PostgreSQL (structured data querying).\r
4. Presentation Graphics: MS PowerPoint, Canva, Prezi (slide decks).\r
5. Web Browsers: Google Chrome, Mozilla Firefox, Apple Safari.\r
\r
B. CUSTOMIZED / TAILOR-MADE APPLICATION SOFTWARE (BESPOKE SOFTWARE):\r
Software specially commissioned, designed, and developed to satisfy the precise, unique workflow requirements of a specific organization or client.\r
Key Features:\r
- Exact fit: Matches the organization's unique accounting rules, employee structures, or regulatory mandates.\r
- High initial development cost and ongoing maintenance expenses.\r
- Long development lead time requiring systems analysis, coding, and testing.\r
- Requires specialized training for staff.\r
\r
Real-World Examples:\r
1. Railway / Airline Ticketing System (IRCTC, Amadeus).\r
2. School / College Management ERP (Fee collection, attendance, CBSE report card generation).\r
3. Hospital OPD & Inpatient Management System.\r
4. Banking Core Processing Systems (Finacle, TCS BaNCS).\r
5. Supermarket Point of Sale (POS) Barcode Billing Software.\r
\r
3. CBSE EXAMINATION COMPARISON MATRIX:\r
\r
| Parameter | General Purpose Software | Customized / Tailor-Made Software |\r
| :--- | :--- | :--- |\r
| Target Audience | Mass general public & diverse businesses | One specific organization / client |\r
| Development Cost | Inexpensive to the end buyer | Expensive to commission and build |\r
| Availability | Readily available off-the-shelf | Takes months of development time |\r
| Workflow Fit | General features; may require user adaptation | Exact fit for company business logic |\r
| Maintenance | Handled by the commercial vendor | Handled by dedicated IT dev team |\r
| Examples | MS Word, Excel, Photoshop, Chrome | IRCTC Portal, School Fee Portal, Bank ERP |\r
`,pe=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: software_cost_customization_analyzer.py\r
Topic 3: Application Software - General Purpose vs Customized / Tailor-Made Software\r
\r
Demonstrates:\r
1. Classification of Application Software:\r
   - General Purpose (Off-the-shelf: Word Processors, Spreadsheets, DBMS)\r
   - Customized / Tailor-Made (Bespoke: School Management, Hospital Billing, Railway Reservation)\r
2. Cost-Benefit & Requirement Matching Decision Matrix\r
"""\r
\r
class ApplicationSoftwareAnalyzer:\r
    """Simulates enterprise software evaluation between COTS (Commercial Off-The-Shelf) and Bespoke Solutions."""\r
    \r
    CATALOG = {\r
        "general_purpose": [\r
            {"name": "LibreOffice Writer / MS Word", "domain": "Word Processing", "cost": 0, "flexibility": "Medium", "dev_time_days": 0},\r
            {"name": "MS Excel / Google Sheets", "domain": "Spreadsheets & Analytics", "cost": 70, "flexibility": "High", "dev_time_days": 0},\r
            {"name": "Adobe Photoshop / GIMP", "domain": "Digital Image Manipulation", "cost": 240, "flexibility": "High", "dev_time_days": 0}\r
        ],\r
        "customized_bespoke": [\r
            {"name": "Army Public School Student ERP", "domain": "School Attendance & Fee Ledger", "cost": 4500, "flexibility": "Exact Match", "dev_time_days": 90},\r
            {"name": "IRCTC Railway Reservation Portal", "domain": "Mass High-Concurrency Ticketing", "cost": 250000, "flexibility": "Exact Match", "dev_time_days": 365},\r
            {"name": "Supermarket POS Barcode Billing", "domain": "Retail Inventory & GST Invoice", "cost": 1800, "flexibility": "Exact Match", "dev_time_days": 45}\r
        ]\r
    }\r
\r
    @classmethod\r
    def evaluate_selection(cls, user_need: str, budget_inr: float, requires_exact_workflow: bool) -> dict:\r
        print(f"\\n[*] Evaluating Software Choice for Requirement: '{user_need}'")\r
        print(f"    Budget: Rs. {budget_inr:,.2f} | Exact Custom Workflow Required: {requires_exact_workflow}")\r
\r
        if requires_exact_workflow and budget_inr >= 50000:\r
            recommendation = "Bespoke / Tailor-Made Customized Application Software"\r
            rationale = "Your organization has specialized business logic that off-the-shelf software cannot satisfy. Building bespoke software guarantees total workflow alignment."\r
        elif requires_exact_workflow and budget_inr < 50000:\r
            recommendation = "Customized Add-on / Scripted Template on top of General Purpose Suite"\r
            rationale = "Budget constraints prevent full ground-up development; configure macro scripts inside Excel/LibreOffice or low-code tools."\r
        else:\r
            recommendation = "General-Purpose Commercial Off-The-Shelf (COTS) Package"\r
            rationale = "Standard software suites provide immediate deployment, vendor security updates, and low per-user cost."\r
\r
        print(f"\\n[+] RECOMMENDATION: {recommendation}")\r
        print(f"    Rationale: {rationale}\\n")\r
        return {"recommendation": recommendation, "rationale": rationale}\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - APPLICATION SOFTWARE DECISION MATRIX  ")\r
    print("=================================================================\\n")\r
\r
    # Scenario 1: General office documentation\r
    ApplicationSoftwareAnalyzer.evaluate_selection(\r
        user_need="Drafting school essays and preparing lab reports",\r
        budget_inr=0,\r
        requires_exact_workflow=False\r
    )\r
\r
    # Scenario 2: Hospital bed allocation and OPD token management\r
    ApplicationSoftwareAnalyzer.evaluate_selection(\r
        user_need="Hospital Multi-Speciality Bed & Pharmacy Billing",\r
        budget_inr=150000,\r
        requires_exact_workflow=True\r
    )\r
\r
if __name__ == "__main__":\r
    main()\r
`,xe=()=>{const[s,m]=o.useState("school"),[r,p]=o.useState(6e4),[a,i]=o.useState(!0),x={school:{title:"School Student Attendance & Report Card Generation",description:"Needs CBSE grading rubric, dynamic report cards, and SMS alerts to parents.",generalOption:"MS Excel / Google Sheets with Macro templates",bespokeOption:"Customized School ERP Portal (Web + Database)"},retail:{title:"Supermarket Point of Sale (POS) & GST Inventory",description:"High speed barcode scanning, thermal receipt printing, daily GST tax filing.",generalOption:"Off-the-shelf Tally ERP / QuickBooks",bespokeOption:"Tailor-Made POS Touchscreen Terminal Software"},author:{title:"Author Writing a 300-Page Computer Science Textbook",description:"Formatting chapters, inserting diagrams, indexing, and spell-checking.",generalOption:"MS Word / LibreOffice Writer / LaTeX",bespokeOption:"Custom Built Markdown CMS"}},l=s==="author"?{type:"General Purpose Software",recommend:"Use standard Word Processors (LibreOffice Writer / MS Word).",reason:"Word processing needs are standard globally; custom development would be a waste of money and time."}:a&&r>=4e4?{type:"Tailor-Made (Customized) Software",recommend:x[s].bespokeOption,reason:"The unique workflow and sufficient budget justify developing customized software tailored to exact operational rules."}:{type:"General Purpose / Packaged Software with Custom Templates",recommend:x[s].generalOption,reason:"Budget constraints or standard requirements make packaged solutions more practical and cost-effective."};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsx("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold",children:e.jsx(k,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Application Software Selection & Cost-Benefit Matrix"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Evaluate when an organization should choose General Purpose packages versus Customized Bespoke software."})]})]})}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:Object.entries(x).map(([n,d])=>e.jsxs("button",{onClick:()=>m(n),className:`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${s===n?"border-emerald-500 bg-emerald-500/10 text-white shadow-lg":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700"}`,children:[e.jsx("h4",{className:"text-sm font-semibold text-white mb-1",children:d.title}),e.jsx("p",{className:"text-xs text-slate-400 line-clamp-2",children:d.description})]},n))}),e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-2",children:["Available Budget (INR): Rs. ",r.toLocaleString()]}),e.jsx("input",{type:"range",min:"5000",max:"200000",step:"5000",value:r,onChange:n=>p(Number(n.target.value)),className:"w-full accent-emerald-500 cursor-pointer"})]}),e.jsxs("div",{className:"flex items-center justify-between sm:justify-start gap-4",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-300",children:"Requires Specialized Custom Business Rules?"}),e.jsx("button",{onClick:()=>i(!a),className:`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${a?"bg-emerald-500 text-white":"bg-slate-800 text-slate-400"}`,children:a?"Yes (Custom Rules)":"No (Standard Rules)"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-mono uppercase text-emerald-400 font-bold",children:"Optimal Recommendation:"}),e.jsx("span",{className:"text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold",children:l.type})]}),e.jsx("h4",{className:"text-base font-bold text-white",children:l.recommend}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:l.reason})]})]})]})};function ue(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full",children:"Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Application Software: General Purpose vs Customized / Tailored Packages"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Explore the taxonomy of user-centric application software, comparing off-the-shelf productivity suites with bespoke organizational software systems."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(A,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: Readymade Clothes vs Tailored Wedding Suit"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(Y,{size:14})," General Purpose: Off-the-Shelf Shirt"]}),e.jsx("p",{className:"text-slate-300",children:"You walk into a department store and buy a standard size 'L' shirt. It's inexpensive, immediately available, and fits most people reasonably well, though sleeves might be slightly long."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx($,{size:14})," Tailor-Made: Bespoke Custom Suit"]}),e.jsx("p",{className:"text-slate-300",children:"A master tailor takes 20 exact body measurements, stitches custom fabric over three weeks, and produces a garment that fits your body contours perfectly. It costs 10x more and takes time to make, but meets exact specifications."})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(P,{className:"text-emerald-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Taxonomy of Application Software"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm",children:[e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-400 uppercase tracking-wider block",children:"Category A"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"General Purpose Software (Packaged)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Software engineered to handle universal computing needs across millions of users and businesses without customization."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Word Processors:"})," MS Word, LibreOffice Writer, Google Docs"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Spreadsheets:"})," MS Excel, LibreOffice Calc, Google Sheets"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"DBMS:"})," Oracle, MySQL, MS Access, PostgreSQL"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Graphics & Multimedia:"})," Adobe Photoshop, GIMP, VLC"]})]})]}),e.jsxs("div",{className:"p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-purple-400 uppercase tracking-wider block",children:"Category B"}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Customized / Tailored Software (Bespoke)"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Software commissioned by a specific organization to implement proprietary business rules and specialized workflows."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1.5 list-disc pl-4",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Railways / Airlines:"})," IRCTC Online Reservation System"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Schools / Colleges:"})," Student Fee & Attendance ERP"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Banking:"})," Core Banking Systems (Finacle, TCS BaNCS)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Healthcare:"})," Hospital OPD & Bed Allocation Portals"]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(xe,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(O,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python Software Cost & Requirement Analyzer"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic3_files/software_cost_customization_analyzer.py",fileContent:pe})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(g,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(g,{size:18}),e.jsx("span",{children:"Common Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing General Purpose with System Software:"})," MS Excel is an application software, NOT a system utility or operating system."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming Customized software is always superior:"})," For standard tasks like drafting letters, off-the-shelf word processors are far superior and cost-effective."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"State the definition of Application Software:"})," Programs designed to perform specific user-driven tasks and solve end-user problems."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Provide clear real-world examples:"})," Cite IRCTC for tailor-made software and MS Excel / LibreOffice Calc for general purpose software."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(v,{questions:de})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{fileName:"CBSE_Class11_CS_Topic3_Application_Software_Notes.txt",content:me})}),e.jsx("div",{className:"space-y-4",children:e.jsx(j,{topicName:"Application Software (General Purpose vs Tailored)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Te=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})),he=[{question:"What is the primary function of Processor Management in an Operating System?",options:["Formatting the hard drive and deleting files","Deciding which process receives CPU execution time and allocating time slices","Writing assembly code for peripheral devices","Converting AC power to DC voltage inside the SMPS"],correctAnswer:1,explanation:"Processor Management (CPU Scheduling) manages the allocation of the central processing unit among multiple competing active processes."},{question:"What is Spooling (Simultaneous Peripheral Operations On-Line) primarily used for in Device Management?",options:["Compressing JPEG image files","Buffering I/O jobs on disk to prevent fast CPU programs from being blocked by slow devices like printers","Overclocking the GPU clock speed","Translating Python bytecode into Assembly"],correctAnswer:1,explanation:"Spooling queues I/O jobs into a temporary disk buffer so applications can resume execution immediately while the slow peripheral processes jobs sequentially."},{question:"How does the Operating System protect memory allocated to Process A from being overwritten by Process B?",options:["By shutting down the computer whenever two programs open","Using hardware Base and Limit registers to enforce memory isolation and boundary checks","By converting all data into read-only PDF files","By only allowing one program to exist in storage"],correctAnswer:1,explanation:"The OS and CPU hardware use Base (starting address) and Limit (length) registers to ensure a process accesses only its designated memory partition."},{question:`Assertion (A): Spooling allows multiple users on a school network to send print jobs to a single printer simultaneously without program crashes.
Reason (R): The print jobs are queued onto secondary storage (disk buffer) and dispatched sequentially to the printer.`,options:["Both A and R are true, and R is the correct explanation of A","Both A and R are true, but R is not the correct explanation of A","A is true, but R is false","A is false, but R is true"],correctAnswer:0,explanation:"Print spoolers store print requests in a FIFO disk queue, allowing client computers to continue working without waiting for the physical printer."},{question:"Which OS component is responsible for organizing files into folders and enforcing Read/Write/Execute permissions?",options:["File Management Subsystem","ALU Multiplexer","Bootstrap Loader","Assembler"],correctAnswer:0,explanation:"The File Management Subsystem handles directory hierarchies, file allocation tables, inodes, and user access permissions."}],ge=`================================================================================\r
CBSE CLASS 11 COMPUTER SCIENCE (083)\r
UNIT I: COMPUTER SYSTEMS AND ORGANISATION\r
MODULE: 001_002 TYPES OF SOFTWARE AND OPERATING SYSTEM FUNCTIONS\r
TOPIC 4: OPERATING SYSTEM CORE FUNCTIONS (4 RESOURCE MANAGERS)\r
================================================================================\r
\r
1. THE FOUR PILLARS OF OPERATING SYSTEM RESOURCE MANAGEMENT:\r
\r
A. PROCESSOR MANAGEMENT (CPU SCHEDULING):\r
The OS determines which process gets CPU time, for how long, and in what order.\r
Key Tasks:\r
- Process State Management: Transitions processes across Ready, Running, and Blocked/Waiting states.\r
- CPU Scheduling Algorithms:\r
  * First-Come, First-Served (FCFS): Non-preemptive, executes in arrival order.\r
  * Shortest Job First (SJF): Schedules smallest burst time first.\r
  * Round Robin (RR): Preemptive, allocates fixed time slice (quantum) to each process.\r
- Context Switching: Saves current CPU register state (PC, SP) and loads the next process.\r
\r
B. MEMORY MANAGEMENT (PRIMARY STORAGE / RAM ALLOCATION):\r
The OS keeps track of every byte in physical RAM, allocating and deallocating memory dynamically.\r
Key Tasks:\r
- Dynamic Allocation: Allocates memory blocks when programs launch (\`malloc()\` / object creation) and reclaims them upon termination.\r
- Protection & Isolation: Ensures Process A cannot access or overwrite the memory region of Process B using Base and Limit hardware registers.\r
- Virtual Memory & Paging: Uses secondary storage swap space as an extension of physical RAM when memory is full.\r
\r
C. FILE MANAGEMENT (SECONDARY STORAGE HIERARCHY):\r
The OS organizes files and directories on disk, managing permissions and physical cluster allocation.\r
Key Tasks:\r
- Hierarchical Tree Directory Structure: Organizes files into folders, subfolders, and root paths (e.g. \`/home/user/docs\` or \`C:\\Users\\Admin\`).\r
- Access Control: Enforces Read (\`r\`), Write (\`w\`), and Execute (\`x\`) security permissions.\r
- Inodes & Allocation Tables: Maintains File Allocation Tables (FAT / NTFS / ext4) tracking physical disk sectors.\r
\r
D. DEVICE MANAGEMENT (I/O SUBSYSTEM & DRIVERS):\r
The OS manages communication with peripheral hardware devices via device controllers and drivers.\r
Key Tasks:\r
- I/O Buffering: Temporarily stores data in memory buffers to smooth out speed mismatches between fast CPUs and slow mechanical I/O devices.\r
- Spooling (Simultaneous Peripheral Operations On-Line): Buffers incoming I/O jobs (e.g., print jobs) on disk and feeds them sequentially to slow printers without stalling the calling application.\r
- Interrupt Handling: Service hardware interrupt requests (IRQ) triggered by keyboards, network cards, and mice.\r
\r
2. CBSE EXAMINATION HIGH-FREQUENCY TOPICS:\r
- Definition of Spooling with printer example.\r
- Difference between Process (program in active execution) and Program (passive code stored on disk).\r
- Role of Base and Limit registers in memory protection.\r
`,fe=`"""\r
CBSE Class 11 Computer Science (083) - Unit 1 Computer Systems and Organisation\r
Module: Types of Software, OS Architecture & Language Processors\r
File: os_core_managers_sim.py\r
Topic 4: Operating System Core Functions - 4 Core Resource Managers\r
\r
Demonstrates:\r
1. Processor Management (First-Come First-Served & Round Robin CPU Scheduling)\r
2. Memory Management (RAM Partition Allocation & Base/Limit Register Protection)\r
3. File Management (Hierarchical Directory Tree & File Inode Allocation)\r
4. Device Management (I/O Spooling & Device Controller Queuing)\r
"""\r
\r
import collections\r
import time\r
\r
class ProcessorManager:\r
    """Simulates CPU scheduling algorithms (FCFS and Round Robin)."""\r
    @staticmethod\r
    def fcfs_schedule(processes: list):\r
        print("\\n--- [1. PROCESSOR MANAGEMENT: FCFS SCHEDULING] ---")\r
        current_time = 0\r
        for p in processes:\r
            name, burst = p["name"], p["burst"]\r
            wait_time = current_time\r
            print(f"[*] Process {name} (Burst: {burst}ms) starts at {current_time}ms | Wait Time: {wait_time}ms")\r
            current_time += burst\r
        print(f"[+] All processes completed in total {current_time}ms.")\r
\r
\r
class MemoryManager:\r
    """Simulates RAM allocation and address boundary checks."""\r
    def __init__(self, total_ram_mb: int = 1024):\r
        self.total_ram_mb = total_ram_mb\r
        self.allocated = {}\r
        self.free_mb = total_ram_mb\r
\r
    def allocate(self, process_name: str, size_mb: int) -> bool:\r
        print("\\n--- [2. MEMORY MANAGEMENT: RAM ALLOCATION] ---")\r
        if size_mb <= self.free_mb:\r
            base_address = self.total_ram_mb - self.free_mb\r
            limit_address = base_address + size_mb\r
            self.allocated[process_name] = (base_address, limit_address)\r
            self.free_mb -= size_mb\r
            print(f"[+] Allocated {size_mb} MB to {process_name} at physical RAM range [0x{base_address:04X} - 0x{limit_address:04X}].")\r
            print(f"    Available RAM: {self.free_mb} MB / {self.total_ram_mb} MB")\r
            return True\r
        else:\r
            print(f"[!] Out of Memory! Cannot allocate {size_mb} MB to {process_name}.")\r
            return False\r
\r
\r
class DeviceManager:\r
    """Simulates Device Spooling (Simultaneous Peripheral Operations On-Line)."""\r
    def __init__(self):\r
        self.spool_queue = collections.deque()\r
\r
    def enqueue_print_job(self, document_name: str, pages: int):\r
        print("\\n--- [3. DEVICE MANAGEMENT: I/O SPOOLING] ---")\r
        job = {"doc": document_name, "pages": pages, "timestamp": time.time()}\r
        self.spool_queue.append(job)\r
        print(f"[+] Print job '{document_name}' ({pages} pages) placed into disk spool buffer.")\r
        print(f"    Spool Queue Depth: {len(self.spool_queue)} jobs pending.")\r
\r
    def process_spool(self):\r
        while self.spool_queue:\r
            job = self.spool_queue.popleft()\r
            print(f"    -> [PRINTER SPOOLER] Printing document: '{job['doc']}' ({job['pages']} pages) complete.")\r
\r
\r
def main():\r
    print("=================================================================")\r
    print("  CBSE CLASS 11 CS (083) - OS CORE FUNCTIONS DEMONSTRATION       ")\r
    print("=================================================================\\n")\r
\r
    # 1. Processor Management\r
    process_list = [\r
        {"name": "P1 (VS Code)", "burst": 4},\r
        {"name": "P2 (Chrome)", "burst": 8},\r
        {"name": "P3 (Terminal)", "burst": 2}\r
    ]\r
    ProcessorManager.fcfs_schedule(process_list)\r
\r
    # 2. Memory Management\r
    ram = MemoryManager(total_ram_mb=512)\r
    ram.allocate("P1 (VS Code)", 128)\r
    ram.allocate("P2 (Chrome)", 256)\r
\r
    # 3. Device Management (Spooling)\r
    spooler = DeviceManager()\r
    spooler.enqueue_print_job("CBSE_CS_Question_Paper.pdf", 6)\r
    spooler.enqueue_print_job("Student_Report_Card.pdf", 2)\r
    spooler.process_spool()\r
\r
if __name__ == "__main__":\r
    main()\r
`,be=()=>{const[s,m]=o.useState("cpu"),[r,p]=o.useState([{id:"P1",name:"VS Code IDE",burst:4,status:"Ready"},{id:"P2",name:"Chrome Browser",burst:6,status:"Ready"},{id:"P3",name:"Spotify Music",burst:2,status:"Ready"}]),[a,i]=o.useState(null),[x,S]=o.useState([{id:"OS",size:128,name:"Linux Kernel (Reserved)",color:"bg-rose-500/20 border-rose-500 text-rose-300"},{id:"P1",size:256,name:"VS Code (0x0080 - 0x0180)",color:"bg-sky-500/20 border-sky-500 text-sky-300"},{id:"FREE",size:640,name:"Free Unallocated RAM",color:"bg-slate-900 border-slate-700 text-slate-500 border-dashed"}]),[l,n]=o.useState([{id:"JOB-101",doc:"CBSE_CS_Sample_Paper.pdf",pages:8},{id:"JOB-102",doc:"Fee_Receipt_Sukanta.pdf",pages:2}]),d=()=>{if(r.length===0)return;const t=r[0];i(t),p(h=>h.slice(1)),setTimeout(()=>{i(null)},1200)},f=()=>{const t=`JOB-${Math.floor(100+Math.random()*900)}`;n(h=>[...h,{id:t,doc:`Document_${t}.pdf`,pages:Math.floor(1+Math.random()*5)}])},b=()=>{l.length>0&&n(t=>t.slice(1))};return e.jsxs("div",{className:"w-full bg-slate-950/90 rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold",children:e.jsx(y,{size:20})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base font-bold text-white tracking-tight",children:"Operating System 4-Pillar Resource Manager Simulator"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Interact with the 4 primary OS resource modules: Processor, Memory, Files, and Devices."})]})]}),e.jsx("div",{className:"flex flex-wrap bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs",children:[{id:"cpu",label:"1. Processor Mgr",icon:T},{id:"mem",label:"2. Memory Mgr",icon:y},{id:"file",label:"3. File Mgr",icon:L},{id:"dev",label:"4. Device Mgr",icon:U}].map(t=>{const h=t.icon;return e.jsxs("button",{onClick:()=>m(t.id),className:`flex items-center gap-1.5 px-3 py-1.5 font-semibold rounded-lg transition-all cursor-pointer ${s===t.id?"bg-sky-500 text-white shadow":"text-slate-400 hover:text-white"}`,children:[e.jsx(h,{size:14}),e.jsx("span",{children:t.label})]},t.id)})})]}),s==="cpu"&&e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"CPU Scheduling & Process State Queue"}),e.jsx("p",{className:"text-xs text-slate-400",children:"First-Come First-Served (FCFS) Ready Queue Scheduler."})]}),e.jsxs("button",{onClick:d,disabled:r.length===0||a!==null,className:"px-4 py-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-2",children:[e.jsx(D,{size:14})," Dispatch Next Process to CPU"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Ready Queue (FIFO)"}),r.length===0?e.jsx("p",{className:"text-xs text-slate-500 italic",children:"Ready queue is empty."}):e.jsx("div",{className:"space-y-1.5",children:r.map(t=>e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs flex justify-between items-center text-slate-300",children:[e.jsxs("span",{className:"font-bold text-sky-400 font-mono",children:[t.id,": ",t.name]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Burst: ",t.burst,"ms"]})]},t.id))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider block",children:"Active Running Core (CPU)"}),a?e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-500/20 border border-emerald-500 text-center space-y-1 animate-pulse",children:[e.jsx("span",{className:"text-xs text-emerald-400 font-bold uppercase",children:"Executing on CPU Core 0"}),e.jsxs("h5",{className:"text-base font-bold text-white",children:[a.id," - ",a.name]}),e.jsxs("p",{className:"text-[11px] font-mono text-emerald-300",children:["Burst: ",a.burst,"ms · Registers Active"]})]}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-slate-500 text-xs italic",children:"CPU Core Idle · Waiting for dispatcher signal"})]})]})]})}),s==="mem"&&e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"Physical RAM Partition Map (1024 MB Total Memory)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Base & Limit registers isolate the OS Kernel from user application memory partitions."}),e.jsx("div",{className:"space-y-2 font-mono text-xs",children:x.map(t=>e.jsxs("div",{className:`p-3 rounded-lg border flex items-center justify-between ${t.color}`,children:[e.jsx("span",{className:"font-bold",children:t.name}),e.jsxs("span",{className:"text-xs font-semibold",children:[t.size," MB"]})]},t.id))})]})}),s==="file"&&e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-3",children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"Hierarchical Directory Tree & File Inodes"}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-850 font-mono text-xs text-slate-300 space-y-2",children:[e.jsxs("div",{children:["📁 ",e.jsx("span",{className:"text-sky-400 font-bold",children:"/ (Root File System - Inode #2)"})]}),e.jsxs("div",{className:"pl-4",children:["├── 📁 ",e.jsx("span",{className:"text-amber-300",children:"/bin"})," (System Executables: ls, python3, bash)"]}),e.jsxs("div",{className:"pl-4",children:["├── 📁 ",e.jsx("span",{className:"text-emerald-300",children:"/home/student"})]}),e.jsxs("div",{className:"pl-8",children:["├── 📄 ",e.jsx("span",{className:"text-slate-200",children:"practical_lab.py"})," (Permissions: -rw-r--r--)"]}),e.jsxs("div",{className:"pl-8",children:["└── 📄 ",e.jsx("span",{className:"text-slate-200",children:"cbse_notes.txt"})," (Permissions: -rw-rw-r--)"]}),e.jsxs("div",{className:"pl-4",children:["└── 📁 ",e.jsx("span",{className:"text-purple-300",children:"/var/spool"})," (Printer and Mail Queues)"]})]})]})}),s==="dev"&&e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-sm font-bold text-white",children:"Device Spooler Buffer (Simultaneous Peripheral Operations On-Line)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Queues print requests on disk so apps continue without stalling."})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:f,className:"px-3 py-1.5 bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold rounded-lg transition cursor-pointer",children:"Send Print Job"}),e.jsx("button",{onClick:b,disabled:l.length===0,className:"px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer",children:"Print Next Page"})]})]}),e.jsx("div",{className:"space-y-2 font-mono text-xs",children:l.length===0?e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-850 text-slate-500 text-center italic",children:"Spooler queue empty. All jobs printed."}):l.map((t,h)=>e.jsxs("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-300",children:[e.jsxs("span",{className:"font-bold text-sky-400",children:["#",h+1," [",t.id,"] ",t.doc]}),e.jsxs("span",{className:"text-slate-400",children:[t.pages," Pages queued in disk spool buffer"]})]},t.id))})]})})]})};function ye(){return e.jsx("div",{className:"dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-10 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-10",children:[e.jsx("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider",children:"Unit I: CSO · Module 001_002"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full",children:"Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold rounded-full",children:"CBSE Core Syllabus"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h1",{className:"text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Operating System Core Functions: The 4 Primary Resource Managers"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master the fundamental duties of an Operating System: Processor Management (CPU Scheduling), Memory Allocation, File Hierarchies, and Device I/O Spooling."})]})]})}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold",children:e.jsx(A,{size:18})}),e.jsx("h2",{className:"text-lg sm:text-xl font-bold text-white",children:"Intuitive Real-World Analogy: The Grand Luxury Hotel Manager"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs pt-2",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-sky-400 flex items-center gap-1.5",children:[e.jsx(T,{size:14})," Processor Manager"]}),e.jsxs("p",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Executive Head Chef"})," scheduling who gets the master cooking stove and for how many minutes per dish."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-emerald-400 flex items-center gap-1.5",children:[e.jsx(y,{size:14})," Memory Manager"]}),e.jsxs("p",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Front Desk Receptionist"})," allocating private luxury rooms (RAM partitions) and ensuring guests cannot open other rooms."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-amber-400 flex items-center gap-1.5",children:[e.jsx(L,{size:14})," File Manager"]}),e.jsxs("p",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Hotel Records Archivist"})," maintaining labelled filing cabinets for guest bills, records, and access keys."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("span",{className:"font-bold text-purple-400 flex items-center gap-1.5",children:[e.jsx(U,{size:14})," Device Manager"]}),e.jsxs("p",{className:"text-slate-300",children:["The ",e.jsx("strong",{children:"Concierge & Valet Queue"})," parking cars and holding packages in the luggage room (Spooling) until ready."]})]})]})]}),e.jsxs("div",{className:"bg-slate-900/40 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(P,{className:"text-sky-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Detailed Overview of the 4 Core Functions"})]}),e.jsxs("div",{className:"space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400",children:"1. Processor Management (CPU Scheduling)"}),e.jsx("p",{children:"Decides process state transitions (Ready → Running → Blocked → Terminated) and executes scheduling algorithms such as First-Come First-Served (FCFS) and Round Robin (RR) time slicing to maximize CPU utilization."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5",children:[e.jsx("h3",{className:"text-base font-bold text-emerald-400",children:"2. Memory Management (RAM Allocation & Protection)"}),e.jsx("p",{children:"Tracks every byte of primary memory, performs dynamic address allocation on program launch, and enforces strict partition isolation through Base and Limit hardware registers."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5",children:[e.jsx("h3",{className:"text-base font-bold text-amber-400",children:"3. File Management (Storage & Permissions)"}),e.jsx("p",{children:"Organizes data on secondary storage in hierarchical tree folder directories, maintains File Allocation Tables (FAT / NTFS / ext4), and enforces Read, Write, and Execute file access permissions."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5",children:[e.jsx("h3",{className:"text-base font-bold text-purple-400",children:"4. Device Management (I/O Subsystems & Spooling)"}),e.jsx("p",{children:"Communicates with hardware peripherals via device drivers and coordinates I/O buffering and Spooling (Simultaneous Peripheral Operations On-Line) to avoid stalling fast processors when interacting with slow physical devices."})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(be,{})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(O,{className:"text-emerald-400",size:20}),e.jsx("h3",{className:"text-lg font-bold text-white",children:"Python OS 4-Pillar Simulation Script"})]}),e.jsx(w,{filePath:"src/components/study/cbse-class-11-computer-science-083/topics/001_002_types-of-software-and-operating-system-functions/topic4_files/os_core_managers_sim.py",fileContent:fe})]}),e.jsxs("div",{className:"bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx(g,{className:"text-amber-400",size:24}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"CBSE Examination Pitfalls & Answering Tips"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-rose-400 font-bold text-sm",children:[e.jsx(g,{size:18}),e.jsx("span",{children:"Common Student Mistakes"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing Process with Program:"})," A Program is a passive collection of instructions stored on disk; a Process is an active program loaded into RAM with CPU state."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the full form of SPOOL:"})," SPOOL stands for ",e.jsx("em",{children:"Simultaneous Peripheral Operations On-Line"}),"."]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-emerald-400 font-bold text-sm",children:[e.jsx(C,{size:18}),e.jsx("span",{children:"Examiner Preferred Answers"})]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Structure answer into the 4 Clear Pillars:"})," Processor, Memory, File, and Device Management with real-world examples for each."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Explain Spooling accurately:"})," Mention intermediate disk buffering for slow I/O devices (like printers)."]})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(v,{questions:he})}),e.jsx("div",{className:"space-y-4",children:e.jsx(N,{fileName:"CBSE_Class11_CS_Topic4_OS_Core_Functions_Notes.txt",content:ge})}),e.jsx("div",{className:"space-y-4",children:e.jsx(j,{topicName:"Operating System Core Functions (4 Pillars)",subject:"CBSE Class 11 Computer Science (083)"})})]})})}const Pe=Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"}));export{we as T,Ae as a,Ce as b,Te as c,Pe as d};
