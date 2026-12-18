import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 10: Loading Multi-Line Files into Collections: Files.readAllLines()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.util.List;\r
\r
public class FilesReadAllLinesCollectionDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: Files.readAllLines() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path sampleFile = Files.createTempFile("lines_sample_", ".txt");\r
\r
        List<String> inputLines = List.of(\r
                "BATCH_01: Swadeep Paul (Barrackpore)",\r
                "BATCH_02: Tuhina Das (Naihati)",\r
                "BATCH_03: Abhronila Das (Shyamnagar)",\r
                "BATCH_04: Debangshu Mukherjee (Ichapur)"\r
        );\r
\r
        // Write List<String> directly:\r
        Files.write(sampleFile, inputLines, StandardCharsets.UTF_8);\r
\r
        // Read all lines directly into List<String>:\r
        System.out.println(">>> 1. Files.readAllLines() -> Ingesting complete file into List<String>:");\r
        List<String> loadedLines = Files.readAllLines(sampleFile, StandardCharsets.UTF_8);\r
\r
        System.out.println("  Loaded Lines Count: " + loadedLines.size());\r
        for (int i = 0; i < loadedLines.size(); i++) {\r
            System.out.println("  [" + (i + 1) + "] " + loadedLines.get(i));\r
        }\r
\r
        // Cleanup:\r
        Files.deleteIfExists(sampleFile);\r
\r
        System.out.println("\\n>>> MEMORY CAUTION WITH readAllLines():");\r
        System.out.println("  - 'Files.readAllLines()' loads the ENTIRE file into Java Heap RAM simultaneously.");\r
        System.out.println("  - Safe for small-to-medium files (up to 50 MB).");\r
        System.out.println("  - NEVER use for gigabyte files! For massive files, use 'Files.lines(path)' (lazy stream)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 10: Files.readAllLines()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. readAllLines() USAGE:\r
   - 'List<String> lines = Files.readAllLines(path, StandardCharsets.UTF_8)'.\r
   - 'Files.write(path, List<String>, StandardCharsets.UTF_8)'.\r
   - Eager memory loading; ideal for small configs and CSVs.\r
   - For massive big data files, use lazy 'Files.lines(path)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"When should you use 'Files.readAllLines(path)' vs 'Files.lines(path)' in Java NIO.2?",shortAnswer:"'Files.readAllLines(path)' loads all lines eagerly into a 'List<String>' in Java Heap RAM simultaneously; it is ideal for small files where random indexed access is required. 'Files.lines(path)' returns a lazy 'Stream<String>' that streams lines on-demand without loading the entire file into RAM, making it mandatory for massive multi-gigabyte log files.",explanation:"Choosing readAllLines on a 2GB file will throw OutOfMemoryError.",hint:"readAllLines loads all lines into a List in RAM; Files.lines() streams lazily for huge files.",level:"Intermediate",codeExample:"List<String> list = Files.readAllLines(path); // Eager RAM list"}];function o(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"List Ingestion"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Loading Multi-Line Files: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Files.readAllLines()"})," into Collections"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Ingest multi-line files directly into Java collections: reading and writing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"List<String>"})," objects and analyzing heap memory boundaries."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"FilesReadAllLinesCollectionDemo.java",highlightLines:[7,10,21,22,25,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"readAllLines FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 005_004 Topic 10: Files.readAllLines",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic10_read_all_lines_note.txt"})}),e.jsx(a,{note:"If you need to sort, filter, or index lines from a text file, 'Files.readAllLines(path, StandardCharsets.UTF_8)' gives you an instant List<String> in 1 line! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 11: Binary File Operations: Files.readAllBytes() & Files.write(path, byte[])\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
\r
public class BinaryFilesReadAllBytesDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: Files.readAllBytes & write(byte[]) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path binaryFile = Files.createTempFile("binary_payload_", ".dat");\r
\r
        // 1. Simulating binary byte payload (e.g. Image header or PDF byte stream):\r
        byte[] originalPayload = new byte[] { (byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x01 };\r
\r
        // Write raw binary bytes in one line:\r
        Files.write(binaryFile, originalPayload);\r
        System.out.println(">>> 1. Files.write(path, byte[]) -> Wrote " + originalPayload.length + " raw bytes.");\r
\r
        // Read raw binary bytes in one line:\r
        byte[] readBack = Files.readAllBytes(binaryFile);\r
        System.out.println(">>> 2. Files.readAllBytes(path)  -> Read back " + readBack.length + " bytes.");\r
\r
        System.out.print("  Byte Hex Dump: ");\r
        for (byte b : readBack) {\r
            System.out.printf("0x%02X ", b);\r
        }\r
        System.out.println();\r
\r
        // Cleanup:\r
        Files.deleteIfExists(binaryFile);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 11: Binary Files.readAllBytes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BINARY I/O WITH NIO.2:\r
   - 'byte[] data = Files.readAllBytes(path)'.\r
   - 'Files.write(path, byte[] payload)'.\r
   - Zero character decoding; preserves exact raw bytes.\r
   - Ideal for images, PDFs, ZIP archives, and cryptographic tokens.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"When should developers use 'Files.readAllBytes(path)' instead of 'Files.readString(path)'?",shortAnswer:"'Files.readAllBytes(path)' is designed specifically for non-text binary files (such as PNG/JPEG images, audio/video clips, compiled .class bytecode files, ZIP archives, and encrypted cryptographic tokens) where character encoding/decoding should NEVER be applied.",explanation:"Attempting to read binary files with readString will corrupt binary bytes due to charset translation.",hint:"Use readAllBytes for binary files (images, audio, PDFs, archives) where charsets do not apply.",level:"Beginner",codeExample:'byte[] pngBytes = Files.readAllBytes(Path.of("logo.png"));'}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Binary I/O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Binary File Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Files.readAllBytes()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Files.write(path, byte[])"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Process binary assets without character corruption: reading and writing images, PDFs, bytecode binaries, and compressed archives in single-line operations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:d,title:"BinaryFilesReadAllBytesDemo.java",highlightLines:[7,10,19,20,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"readAllBytes FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 005_004 Topic 11: Binary Files.readAllBytes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic11_binary_read_all_bytes_note.txt"})}),e.jsx(a,{note:"Never use readString() on an image or PDF! Character sets like UTF-8 will alter binary bytes and corrupt the file! Always use 'Files.readAllBytes(path)' for raw binary data! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 12: Lazy Stream-Based File Processing: Files.lines(), list(), walk() & find()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.util.stream.Stream;\r
\r
public class LazyStreamFileProcessingDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: LAZY STREAM-BASED FILE PROCESSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path tempDir = Files.createTempDirectory("nio_streams_lab_");\r
        Path logFile = tempDir.resolve("server.log");\r
\r
        Files.writeString(logFile,\r
                "INFO [Barrackpore] Server started\\n" +\r
                "ERROR [Naihati] Database connection failed\\n" +\r
                "INFO [Shyamnagar] Trainee login: Swadeep Paul\\n" +\r
                "ERROR [Ichapur] Null pointer in payroll service\\n" +\r
                "INFO [Barrackpore] Health check OK\\n"\r
        );\r
\r
        // 1. Files.lines() (Lazy Stream Processing with Filter/Map):\r
        System.out.println(">>> 1. Files.lines() -> Extracting all ERROR entries lazily:");\r
        try (Stream<String> lines = Files.lines(logFile)) {\r
            lines.filter(l -> l.contains("ERROR"))\r
                 .map(String::toUpperCase)\r
                 .forEach(err -> System.out.println("  " + err));\r
        }\r
\r
        // 2. Files.walk() (Recursive Directory Traversal):\r
        System.out.println("\\n>>> 2. Files.walk() -> Traversing directory hierarchy:");\r
        try (Stream<Path> paths = Files.walk(tempDir, 3)) {\r
            paths.forEach(p -> System.out.println("  Found: " + p.getFileName()));\r
        }\r
\r
        // 3. Files.find() (Path Matching with Predicates):\r
        System.out.println("\\n>>> 3. Files.find() -> Locating all '.log' files > 10 bytes:");\r
        try (Stream<Path> found = Files.find(tempDir, 2, (p, attr) -> p.toString().endsWith(".log") && attr.size() > 10)) {\r
            found.forEach(p -> System.out.println("  Matched Log File: " + p.getFileName()));\r
        }\r
\r
        // Cleanup:\r
        Files.deleteIfExists(logFile);\r
        Files.deleteIfExists(tempDir);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 12: Lazy Stream File Processing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STREAM FILE UTILITIES:\r
   - 'Files.lines(path)': Lazy line streaming; ideal for gigabyte logs.\r
   - 'Files.list(dir)': Streams 1st-level directory entries lazily.\r
   - 'Files.walk(dir, maxDepth)': Recursive directory tree traversal.\r
   - 'Files.find(dir, depth, matcher)': Combines walking with file attribute predicates.\r
   - ALWAYS enclose returned streams in Try-with-Resources!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why MUST 'Files.lines(path)', 'Files.walk()', and 'Files.list()' be enclosed inside a Try-with-Resources block?",shortAnswer:"Because the returned 'Stream<T>' objects hold open underlying operating system file handles and directory descriptors. If the stream is not explicitly closed (or enclosed in a try-with-resources block), the underlying OS file handle remains leaked until finalization/JVM termination, exhausting OS file descriptor limits.",explanation:"Stream implements AutoCloseable and will close the underlying I/O handle on block exit.",hint:"Streams hold open OS file descriptors that leak if not closed in try-with-resources.",level:"Intermediate",codeExample:"try (Stream<String> lines = Files.lines(path)) { lines.forEach(...); }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lazy Stream I/O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Stream-Based File Processing: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Files.lines()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"list()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"walk()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"find()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Process massive datasets with minimal RAM: streaming multi-gigabyte log lines lazily and searching directory trees with declarative functional predicates."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"LazyStreamFileProcessingDemo.java",highlightLines:[7,10,26,27,28,33,34,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Stream File Processing FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 005_004 Topic 12: Stream File Processing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic12_stream_file_processing_note.txt"})}),e.jsx(a,{note:"Remember: Always put 'Files.lines(path)' inside a try-with-resources! 'try (Stream<String> lines = Files.lines(path))' ensures that the underlying file descriptor is closed when the stream finishes! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 13: java.nio.channels.FileChannel: High-Performance Buffer Channel I/O\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.ByteBuffer;\r
import java.nio.channels.FileChannel;\r
import java.nio.charset.StandardCharsets;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.StandardOpenOption;\r
\r
public class FileChannelByteBufferIoDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: FileChannel & ByteBuffer - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path channelFile = Files.createTempFile("channel_demo_", ".dat");\r
\r
        // 1. Writing via FileChannel:\r
        System.out.println(">>> 1. Writing Data via FileChannel:");\r
        try (FileChannel writeChannel = FileChannel.open(channelFile, StandardOpenOption.CREATE, StandardOpenOption.WRITE)) {\r
            byte[] data = "Barrackpore High-Performance Channel Architecture 2026".getBytes(StandardCharsets.UTF_8);\r
            ByteBuffer writeBuf = ByteBuffer.wrap(data);\r
            int bytesWritten = writeChannel.write(writeBuf);\r
            System.out.println("  Bytes Written via Channel: " + bytesWritten);\r
        }\r
\r
        // 2. Reading via FileChannel:\r
        System.out.println("\\n>>> 2. Reading Data via FileChannel & ByteBuffer:");\r
        try (FileChannel readChannel = FileChannel.open(channelFile, StandardOpenOption.READ)) {\r
            ByteBuffer readBuf = ByteBuffer.allocate(128); // Allocates direct RAM buffer\r
            int bytesRead = readChannel.read(readBuf);\r
\r
            readBuf.flip(); // FLIP: Switches buffer mode from Writing to Reading!\r
            byte[] raw = new byte[readBuf.remaining()];\r
            readBuf.get(raw);\r
\r
            System.out.println("  Read Output : "" + new String(raw, StandardCharsets.UTF_8) + """);\r
        }\r
\r
        // Cleanup:\r
        Files.deleteIfExists(channelFile);\r
\r
        System.out.println("\\n>>> THE 3 BUFFER POINTERS (Capacity, Limit, Position):");\r
        System.out.println("  1. 'capacity' : Total fixed size of buffer memory.");\r
        System.out.println("  2. 'position' : Current cursor index.");\r
        System.out.println("  3. 'limit'    : Maximum index that can be read or written.");\r
        System.out.println("  4. 'flip()'   : Sets limit = position, then position = 0 (prep for reading).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 13: FileChannel & ByteBuffer\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHANNEL & BUFFER LIFECYCLE:\r
   - 'FileChannel.open(path, StandardOpenOption.READ/WRITE)'.\r
   - 'ByteBuffer.allocate(size)' or 'ByteBuffer.allocateDirect(size)'.\r
   - Writing data: advances 'position'.\r
   - 'flip()': switches buffer to reading mode (limit = pos, pos = 0).\r
   - 'clear()': resets buffer for fresh writes (pos = 0, limit = cap).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the purpose of calling 'ByteBuffer.flip()' before reading data out of a ByteBuffer in Java NIO?",shortAnswer:"When writing data into a ByteBuffer (via channel.read(buf) or buf.put()), the 'position' pointer advances towards 'capacity'. Calling 'flip()' sets 'limit' to the current position (marking the end of valid data) and resets 'position' back to 0. This switches the buffer state from 'Writing Mode' to 'Reading Mode' so you can read the written data from the beginning.",explanation:"Fundamental lifecycle rule of Java NIO ByteBuffers.",hint:"Sets limit to current position and resets position to 0, switching buffer to reading mode.",level:"Advanced",codeExample:"buf.clear(); channel.read(buf); buf.flip(); while(buf.hasRemaining()) { buf.get(); }"}];function F(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Channel I/O"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.nio.channels.FileChannel"}),": High-Performance Channel I/O & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ByteBuffer"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master direct channel mechanics: understanding position, limit, and capacity pointers and executing high-throughput byte buffer state flips."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"FileChannelByteBufferIoDemo.java",highlightLines:[7,10,20,21,22,23,29,30,31,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"FileChannel FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 005_004 Topic 13: FileChannel & ByteBuffer",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic13_file_channel_byte_buffer_note.txt"})}),e.jsx(a,{note:"Mastering 'ByteBuffer.flip()' is the rite of passage for every senior Java engineer! Writing pushes position forward; flip() snaps it back to index 0 so you can read what you just wrote! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 14: Memory-Mapped Files (MappedByteBuffer): Ultra-Fast Multi-Gigabyte Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.MappedByteBuffer;\r
import java.nio.channels.FileChannel;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.StandardOpenOption;\r
\r
public class MemoryMappedFilesPerformanceDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: MEMORY-MAPPED FILES (MappedByteBuffer) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path mmapFile = Files.createTempFile("mmap_demo_", ".dat");\r
        int fileSize = 1024 * 1024; // 1 Megabyte\r
\r
        // 1. Mapping File directly into OS Virtual Memory Pages:\r
        System.out.println(">>> 1. Creating Memory-Mapped File Buffer (1 MB):");\r
        try (FileChannel channel = FileChannel.open(mmapFile,\r
                StandardOpenOption.READ, StandardOpenOption.WRITE, StandardOpenOption.CREATE)) {\r
\r
            // Maps physical disk file directly to CPU virtual memory address space:\r
            MappedByteBuffer memMap = channel.map(FileChannel.MapMode.READ_WRITE, 0, fileSize);\r
\r
            // Write integers directly to RAM pages (OS kernel flushes to disk in background via DMA!):\r
            for (int i = 0; i < 100; i++) {\r
                memMap.putInt(i * 4, 1000 + i);\r
            }\r
            memMap.force(); // Forces memory pages to flush to physical disk immediately\r
            System.out.println("  Wrote 100 integers directly to memory-mapped pages.");\r
\r
            // Read directly from RAM:\r
            int sampleVal = memMap.getInt(20);\r
            System.out.println("  Read Integer at byte offset 20: " + sampleVal);\r
        }\r
\r
        // Cleanup:\r
        Files.deleteIfExists(mmapFile);\r
\r
        System.out.println("\\n>>> WHY MEMORY-MAPPED FILES ARE BLAZINGLY FAST:");\r
        System.out.println("  1. Zero Copy: Bypasses standard Java Heap and user-space memory buffers.");\r
        System.out.println("  2. Virtual Memory Pages: File is mapped directly to OS kernel page cache.");\r
        System.out.println("  3. Used by high-frequency trading (HFT) platforms, Kafka, and Lucene search engines!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,B=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 14: Memory-Mapped Files\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY MAPPING ARCHITECTURE:\r
   - 'channel.map(FileChannel.MapMode.READ_WRITE, 0, size)'.\r
   - Returns 'MappedByteBuffer'.\r
   - Zero-Copy I/O: accesses OS virtual memory page cache directly.\r
   - 'memMap.force()' flushes memory changes to physical disk.\r
   - Powers Apache Kafka, Lucene indexes, and high-frequency trading engines.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"How do Memory-Mapped Files ('MappedByteBuffer') achieve unmatched I/O performance compared to standard streams?",shortAnswer:"'MappedByteBuffer' maps a physical disk file directly into the operating system kernel's Virtual Memory page cache ('mmap' syscall). Reading or writing memory-mapped bytes accesses hardware RAM pages directly at memory bus speeds with ZERO intermediate buffer copying ('Zero-Copy Architecture'). The OS paging system handles background disk flushing via DMA.",explanation:"Foundational architecture powering Apache Kafka, Lucene/Elasticsearch, and Cassandra.",hint:"Maps disk files directly to OS virtual memory pages, enabling zero-copy RAM speed access.",level:"Advanced",codeExample:"MappedByteBuffer mbb = channel.map(MapMode.READ_WRITE, 0, 1024*1024);"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Zero-Copy MMap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Memory-Mapped Files (",e.jsx("code",{className:"text-purple-400 font-mono",children:"MappedByteBuffer"}),") for Ultra-Fast Gigabyte Processing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Achieve zero-copy performance: mapping multi-gigabyte files directly into OS virtual memory pages to read and write data at hardware RAM speeds."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"MemoryMappedFilesPerformanceDemo.java",highlightLines:[7,10,20,21,23,27,28,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Memory Mapping FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:B,title:"Module 005_004 Topic 14: Memory-Mapped Files",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic14_memory_mapped_files_note.txt"})}),e.jsx(a,{note:"Memory-mapped files are how systems like Apache Kafka and Elasticsearch achieve million-record-per-second speeds! You read and write directly to virtual memory pages while the OS handles disk writes in the background! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{O as T,E as a,C as b,T as c,k as d};
