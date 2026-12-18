import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 0: Why Buffering is Crucial: Eliminating OS Kernel Context-Switch Overhead\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.BufferedInputStream;\r
\r
public class WhyBufferingIsCrucialBenchmarkDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY BUFFERING IS CRUCIAL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1 Megabyte simulated payload:\r
        byte[] payload = new byte[1_000_000];\r
        for (int i = 0; i < payload.length; i++) payload[i] = (byte) (i % 127);\r
\r
        // BENCHMARK 1: Unbuffered Single-Byte Reading (1,000,000 separate calls!):\r
        long t1 = System.nanoTime();\r
        try (ByteArrayInputStream unbuffered = new ByteArrayInputStream(payload)) {\r
            int b;\r
            while ((b = unbuffered.read()) != -1) {\r
                // Simulating single-byte disk/network syscall\r
            }\r
        }\r
        long unbufferedDuration = System.nanoTime() - t1;\r
\r
        // BENCHMARK 2: Buffered Reading with 8KB Internal Buffer (122 chunk operations!):\r
        long t2 = System.nanoTime();\r
        try (BufferedInputStream buffered = new BufferedInputStream(new ByteArrayInputStream(payload))) {\r
            int b;\r
            while ((b = buffered.read()) != -1) {\r
                // Served directly from fast L1/L2 CPU RAM buffer!\r
            }\r
        }\r
        long bufferedDuration = System.nanoTime() - t2;\r
\r
        System.out.println(">>> EXECUTION BENCHMARK RESULTS (1 MB STREAM):");\r
        System.out.printf("  - Unbuffered Duration : %.3f ms%n", unbufferedDuration / 1_000_000.0);\r
        System.out.printf("  - Buffered Duration   : %.3f ms%n", bufferedDuration / 1_000_000.0);\r
        System.out.printf("  - Performance Boost   : ~%.1fx Faster!%n", (double) unbufferedDuration / bufferedDuration);\r
\r
        System.out.println("\\n>>> THE KERNEL SYSCALL BOTTLENECK:");\r
        System.out.println("  1. An unbuffered read() causes a context switch from User Mode to Kernel Mode per byte.");\r
        System.out.println("  2. Buffering fetches 8192 bytes in 1 single kernel syscall, serving subsequent reads from RAM.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 0: Why Buffering is Crucial\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUFFERING ARCHITECTURE:\r
   - Without buffer: 1 byte read = 1 OS Kernel Syscall.\r
   - With buffer: 1 syscall fetches 8192 bytes into RAM array.\r
   - Subsequent reads served at nanosecond RAM speeds.\r
   - Crucial for disk files, network sockets, and database streams.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does unbuffered I/O (e.g. reading single bytes from FileInputStream) result in catastrophic performance degradation?",shortAnswer:"Every unbuffered read or write triggers an operating system Kernel context switch (user mode to kernel mode transition) and physical disk/network hardware interrupt. Reading a 10MB file 1 byte at a time forces 10,000,000 separate kernel syscalls. Buffering fetches an 8192-byte block in a single syscall and serves subsequent reads directly from RAM at memory bus speeds.",explanation:"Buffering reduces OS system call frequency by a factor of 8192x.",hint:"Eliminates millions of expensive OS kernel context switches by caching large blocks in RAM.",level:"Beginner",codeExample:"BufferedInputStream bis = new BufferedInputStream(new FileInputStream(file));"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Performance Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Buffering is Crucial: Reducing Costly OS Kernel Syscalls"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Observe hardware execution pipelines: benchmarking unbuffered single-byte reads against 8KB buffered streams and eliminating user-kernel context-switch overhead."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:i,title:"WhyBufferingIsCrucialBenchmarkDemo.java",highlightLines:[7,10,18,19,21,28,29,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Buffering FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 005_003 Topic 0: Why Buffering is Crucial",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic0_why_buffering_note.txt"})}),e.jsx(a,{note:"Think of unbuffered reading like walking to the grocery store in Barrackpore 100 times to buy 1 single grain of rice each time! Buffering is taking a shopping bag and bringing home 10 kilograms in 1 single trip! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 1: Buffering Mechanics: Internal 8192 Byte Buffer Array & Custom Sizing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedInputStream;\r
import java.io.ByteArrayInputStream;\r
\r
public class BufferingInternalMechanicsDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: BUFFERING INTERNAL MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        byte[] rawData = "Barrackpore Java Academy: High-Throughput I/O Mastery".getBytes();\r
\r
        // 1. Default Buffer Size (8192 bytes = 8 KB):\r
        BufferedInputStream defaultBuf = new BufferedInputStream(new ByteArrayInputStream(rawData));\r
        System.out.println(">>> 1. Default BufferedInputStream created (Internal 'byte[8192]' buffer allocated).");\r
\r
        // 2. Custom Buffer Size (e.g. 64 KB = 65536 bytes for massive enterprise log processing):\r
        int customSize = 64 * 1024; // 64 KB\r
        BufferedInputStream largeBuf = new BufferedInputStream(new ByteArrayInputStream(rawData), customSize);\r
        System.out.println(">>> 2. Custom High-Capacity BufferedInputStream created (Internal 'byte[" + customSize + "]' buffer).");\r
\r
        System.out.println("\\n>>> BUFFER LIFECYCLE MECHANICS:");\r
        System.out.println("  1. 'pos': Index of the next character/byte to be read from the buffer.");\r
        System.out.println("  2. 'count': Number of valid bytes currently cached in the internal array.");\r
        System.out.println("  3. When 'pos >= count', the stream automatically triggers an OS refill to fetch the next block.");\r
\r
        defaultBuf.close();\r
        largeBuf.close();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 1: Buffering Mechanics & 8KB Defaults\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUFFER INTERNALS:\r
   - Default size: 8192 (8 KB).\r
   - Internal state variables: 'pos' (cursor), 'count' (valid bytes cached).\r
   - Matches standard OS 4KB/8KB filesystem block allocations.\r
   - Custom tuning: 'new BufferedInputStream(in, 65536)' for 64KB high-speed processing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"What is the default internal buffer size used by 'BufferedInputStream' and 'BufferedReader' in the standard Java runtime?",shortAnswer:"8192 bytes (8 KB) for 'BufferedInputStream' and 8192 characters (16 KB in UTF-16 memory) for 'BufferedReader'. This size aligns with standard OS virtual memory page sizes (4KB to 8KB) and disk block clusters.",explanation:"You can supply a custom buffer size via the 2-argument constructor: new BufferedReader(reader, 65536).",hint:"8192 bytes/chars (8 KB), matching OS memory page boundaries.",level:"Beginner",codeExample:"new BufferedReader(reader, 16384); // Custom 16KB buffer"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Buffer Internals"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Buffering Mechanics: Internal Memory Buffer Array (Default 8192 Units)"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Deep dive into buffer internals: analyzing internal ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"pos"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"count"})," cursor states and tuning custom buffer capacities for big data pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:d,title:"BufferingInternalMechanicsDemo.java",highlightLines:[7,10,16,17,20,21,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Buffer Mechanics FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 005_003 Topic 1: Buffering Mechanics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic1_buffering_mechanics_note.txt"})}),e.jsx(a,{note:"The 8192-byte default buffer size is perfectly optimized by the JVM architects to match modern operating system SSD block clusters! You rarely need to change it unless parsing gigabyte log files! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 2: BufferedInputStream & BufferedOutputStream: Decorating Byte Streams\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedInputStream;\r
import java.io.BufferedOutputStream;\r
import java.io.ByteArrayInputStream;\r
import java.io.ByteArrayOutputStream;\r
\r
public class BufferedByteStreamsDecoratorDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: BufferedInputStream & BufferedOutputStream - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ByteArrayOutputStream destination = new ByteArrayOutputStream();\r
\r
        // 1. BufferedOutputStream (Decorator Pattern: Wraps raw byte stream):\r
        System.out.println(">>> 1. Writing binary data through BufferedOutputStream:");\r
        try (BufferedOutputStream bos = new BufferedOutputStream(destination)) {\r
            byte[] binaryHeader = { (byte) 0xCA, (byte) 0xFE, (byte) 0xBA, (byte) 0xBE };\r
            bos.write(binaryHeader);\r
            bos.write("Barrackpore AccoTax Ledger Payload".getBytes());\r
            bos.flush(); // Forces internal 8KB buffer to empty into destination\r
        }\r
\r
        byte[] serializedData = destination.toByteArray();\r
        System.out.println("  Wrote " + serializedData.length + " buffered bytes.");\r
\r
        // 2. BufferedInputStream (Decorator Pattern: Wraps raw input stream):\r
        System.out.println("\\n>>> 2. Reading through BufferedInputStream with mark() and reset():");\r
        try (BufferedInputStream bis = new BufferedInputStream(new ByteArrayInputStream(serializedData))) {\r
            System.out.println("  bis.markSupported() : " + bis.markSupported()); // Returns true!\r
\r
            // Read magic header (4 bytes):\r
            byte[] magic = new byte[4];\r
            bis.read(magic);\r
            System.out.printf("  Magic Header Read   : 0x%02X 0x%02X 0x%02X 0x%02X%n", magic[0], magic[1], magic[2], magic[3]);\r
\r
            // Mark position:\r
            bis.mark(100);\r
            System.out.println("  [MARKED STREAM POSITION]");\r
\r
            // Read preview bytes:\r
            byte[] preview = new byte[11];\r
            bis.read(preview);\r
            System.out.println("  Preview Read        : "" + new String(preview) + """);\r
\r
            // Reset back to marked position:\r
            bis.reset();\r
            System.out.println("  [RESET STREAM POSITION]");\r
\r
            byte[] reread = new byte[11];\r
            bis.read(reread);\r
            System.out.println("  Re-read After Reset : "" + new String(reread) + "" (Identical replay!)");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 2: Buffered Byte Streams\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUFFERED BYTE STREAMS:\r
   - 'BufferedOutputStream': Wraps OutputStream; caches writes before OS flush.\r
   - 'BufferedInputStream' : Wraps InputStream; supports 'mark()' and 'reset()'.\r
   - Classic GoF Decorator Design Pattern implementation.\r
   - Always close the outermost decorator stream.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What powerful stream navigation feature does 'BufferedInputStream' support that raw 'FileInputStream' does NOT support?",shortAnswer:"'BufferedInputStream' supports 'mark(readlimit)' and 'reset()'. Because it caches data in an internal RAM array, you can mark a stream position, read ahead to inspect/preview headers or magic bytes, and then call 'reset()' to rewind the stream cursor back to the marked position without restarting the stream.",explanation:"bis.markSupported() returns true on BufferedInputStream, whereas FileInputStream returns false.",hint:"Supports mark(readlimit) and reset() for rewindable lookahead parsing.",level:"Intermediate",codeExample:"bis.mark(100); bis.read(header); bis.reset(); // Rewinds to mark"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Byte Decorator"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BufferedInputStream"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"BufferedOutputStream"}),": Wrapping Byte Streams"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply the Decorator pattern to binary I/O: wrapping raw streams, executing buffered writes, and leveraging ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"mark()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"reset()"})," lookahead parsing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:f,title:"BufferedByteStreamsDecoratorDemo.java",highlightLines:[7,10,18,19,21,28,29,36,42,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Buffered Byte Streams FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:p,title:"Module 005_003 Topic 2: Buffered Byte Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic2_buffered_byte_streams_note.txt"})}),e.jsx(a,{note:"BufferedInputStream is famous for 'mark()' and 'reset()'! When writing binary parsers for PNG images or PDF files, you can read the first 4 bytes to check the file type and reset back without closing the stream! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 3: BufferedReader: High-Speed Line-by-Line Processing & readLine()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedReader;\r
import java.io.StringReader;\r
import java.io.IOException;\r
\r
public class BufferedReaderReadLineContractDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: BufferedReader readLine() CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String multilineStudentRoster =\r
                "STU_101, Swadeep Paul, Barrackpore, Java Professional\\n" +\r
                "STU_102, Tuhina Das, Naihati, Full Stack Developer\\n" +\r
                "STU_103, Abhronila Das, Shyamnagar, Tax Automation\\n" +\r
                "STU_104, Debangshu Mukherjee, Ichapur, Microservices Architect";\r
\r
        System.out.println(">>> 1. Processing Lines with BufferedReader.readLine():");\r
        try (BufferedReader br = new BufferedReader(new StringReader(multilineStudentRoster))) {\r
            String line;\r
            int lineNumber = 1;\r
\r
            // THE CANONICAL IDIOM: Returns String for valid line, or null at EOF:\r
            while ((line = br.readLine()) != null) {\r
                System.out.printf("  [LINE %d] %s%n", lineNumber++, line);\r
            }\r
        }\r
\r
        System.out.println("\\n>>> 3 CRITICAL INVARIANTS OF readLine():");\r
        System.out.println("  1. Strips Line Terminators: The returned String does NOT contain '\\\\n' or '\\\\r'.");\r
        System.out.println("  2. Universal Line Breaks: Recognizes '\\\\n' (Unix/Linux), '\\\\r\\\\n' (Windows), and '\\\\r' (legacy Mac).");\r
        System.out.println("  3. EOF Signal: Returns 'null' when end of stream is encountered.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 3: BufferedReader readLine()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BufferedReader.readLine() RULES:\r
   - Canonical loop: 'while ((line = br.readLine()) != null)'.\r
   - Returns String content without trailing '\\n' or '\\r'.\r
   - Returns 'null' at EOF.\r
   - 10x to 50x faster than Scanner for raw line extraction.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What does 'BufferedReader.readLine()' return upon reaching the End-Of-File (EOF), and does the returned line contain line break characters?",shortAnswer:"1. 'readLine()' returns 'null' when the end of the stream is reached (unlike read() which returns -1). 2. The returned String does NOT include any line termination characters ('\\n' or '\\r\\n'); they are automatically stripped by the method.",explanation:"Universal line parser recognizing Windows (\\r\\n), Linux (\\n), and legacy Mac (\\r) line endings.",hint:"Returns null on EOF, and strips trailing \\n or \\r\\n line terminators from the returned string.",level:"Beginner",codeExample:"String line; while ((line = br.readLine()) != null) { ... }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Line-by-Line I/O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BufferedReader"}),": Reading Text Line-by-Line using ",e.jsx("code",{className:"text-sky-400 font-mono",children:"readLine()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the industry standard line reader: parsing multi-line text files, recognizing universal line terminators, and handling null EOF return contracts."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:y,title:"BufferedReaderReadLineContractDemo.java",highlightLines:[7,10,19,20,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"BufferedReader FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 005_003 Topic 3: BufferedReader readLine()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic3_buffered_reader_note.txt"})}),e.jsx(a,{note:"Every Java developer must know this idiom by heart: 'while ((line = br.readLine()) != null)'! It is the most ubiquitous line-reading pattern in the entire Java ecosystem! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),B=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 4: Reading a Physical Disk Text File Line-by-Line with BufferedReader\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedReader;\r
import java.io.File;\r
import java.io.FileReader;\r
import java.io.FileWriter;\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
\r
public class BufferedReaderDiskFileLineLoopDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: BufferedReader DISK FILE LOOP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        File sampleFile = new File("barrackpore_attendance_log.txt");\r
\r
        // Write sample test data:\r
        try (FileWriter fw = new FileWriter(sampleFile, StandardCharsets.UTF_8)) {\r
            fw.write("2026-03-01 | Swadeep Paul | Present | 100% Score\\n");\r
            fw.write("2026-03-01 | Tuhina Das   | Present | 100% Score\\n");\r
            fw.write("2026-03-01 | Abhronila Das| Present | 100% Score\\n");\r
        }\r
\r
        // CANONICAL DISK READING PIPELINE:\r
        System.out.println(">>> Reading and Parsing Attendance Log:");\r
        try (BufferedReader br = new BufferedReader(new FileReader(sampleFile, StandardCharsets.UTF_8))) {\r
            String line;\r
            int count = 0;\r
            while ((line = br.readLine()) != null) {\r
                count++;\r
                String[] tokens = line.split("\\\\|");\r
                System.out.printf("  Record #%d: Date=%s | Trainee=%s | Status=%s%n",\r
                        count, tokens[0].trim(), tokens[1].trim(), tokens[2].trim());\r
            }\r
            System.out.println("\\n  Total Records Processed: " + count);\r
        }\r
\r
        // Cleanup:\r
        sampleFile.delete();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 4: BufferedReader Disk File Loop\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DISK FILE LINE READING PATTERN:\r
   - 'new BufferedReader(new FileReader(file, StandardCharsets.UTF_8))'.\r
   - 'while ((line = br.readLine()) != null)' loop.\r
   - Parse tokens with 'line.split(",")' or StringTokenizer.\r
   - Enclosed in Try-with-Resources for automatic closing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"Why is wrapping 'FileReader' inside 'BufferedReader' recommended for reading text files in Java?",shortAnswer:"Wrapping 'FileReader' inside 'BufferedReader' ('new BufferedReader(new FileReader(file, StandardCharsets.UTF_8))') adds an 8KB memory buffer that drastically reduces disk head seek operations and provides the high-level 'readLine()' method, allowing clean line-by-line file parsing.",explanation:"Standard design pattern for all text file processing in Java.",hint:"Combines 8KB disk buffering with the high-level readLine() method.",level:"Beginner",codeExample:"try (BufferedReader br = new BufferedReader(new FileReader(f, StandardCharsets.UTF_8))) { ... }"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"File Parsing Loop"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Reading a Text File Line-by-Line in a Loop: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"while ((line = br.readLine()) != null)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Construct production-grade file parsers: chaining buffered file readers with UTF-8 character sets and tokenizing delimited lines inside robust loops."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:B,title:"BufferedReaderDiskFileLineLoopDemo.java",highlightLines:[7,10,27,28,30,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"File Line Loop FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:w,title:"Module 005_003 Topic 4: BufferedReader File Loop",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic4_buffered_reader_file_loop_note.txt"})}),e.jsx(a,{note:"When parsing log files from Barrackpore or Naihati, always use BufferedReader with the while-loop pattern! It consumes almost zero memory even when reading a 2-gigabyte file! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{N as T,A as a,E as b,v as c,O as d};
