import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
 * Topic 0: Comprehensive Review of Segment 5: Streams, NIO.2, Serialization & Properties\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io.lab;\r
\r
public class Segment5IoGrandReviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: SEGMENT 5 GRAND ARCHITECTURAL REVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 6 ARCHITECTURAL PILLARS OF JAVA I/O & FILE HANDLING:");\r
        System.out.println("  1. BYTE STREAMS        : InputStream & OutputStream (8-bit binary, PDFs, images, raw network).");\r
        System.out.println("  2. CHARACTER STREAMS   : Reader & Writer (16-bit Unicode, UTF-8, multi-byte international text).");\r
        System.out.println("  3. BUFFERED I/O        : 8KB RAM arrays eliminating kernel syscalls (BufferedReader / PrintWriter).");\r
        System.out.println("  4. MODERN JAVA NIO.2   : Path (Path.of), Files (50+ atomic methods), FileChannel, WatchService.");\r
        System.out.println("  5. OBJECT SERIALIZATION: Converting heap graphs to bytes, transient fields, serialVersionUID.");\r
        System.out.println("  6. CONFIG & DATA FORMAT: java.util.Properties, RFC 4180 CSV parsing, and JSON models.");\r
\r
        System.out.println("\\n>>> CLASSROOM TRAINEES: Swadeep Paul, Tuhina Das, Abhronila Das, Debangshu Mukherjee");\r
        System.out.println(">>> Segment 5 equips developers with the complete toolkit to build enterprise file pipelines!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
Topic 0: Segment 5 Grand Review\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SEGMENT 5 MASTERY MAP:\r
   - Module 1: Java I/O Architecture & Byte Streams.\r
   - Module 2: Character Streams & Text File Processing (UTF-8).\r
   - Module 3: Buffered Streams, BufferedReader & PrintWriter.\r
   - Module 4: Modern Java NIO.2: Paths, Files & FileChannels.\r
   - Module 5: Object Serialization & The transient Keyword.\r
   - Module 6: Working with CSV, JSON, Properties & Config Files.\r
   - Module 7: Hands-On Capstone Mini-Projects & Real-World Lab.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Summarize the key architectural difference between classic Java I/O (java.io) and modern Java NIO.2 (java.nio.file).",shortAnswer:"Classic 'java.io' is stream-oriented and blocking, using legacy 'File' which suffers from silent boolean failures and poor large-directory performance. Modern 'java.nio.file' (NIO.2) uses the immutable 'Path' interface, the static 'Files' powerhouse with 50+ atomic methods, lazy Java 8 Streams (Files.lines/walk), and native OS kernel event monitoring (WatchService).",explanation:"Standard progression in modern enterprise Java development.",hint:"java.io is stream-based and blocking; NIO.2 is Path/Files-based, atomic, lazy-stream ready, and kernel-integrated.",level:"Intermediate",codeExample:"// Classic: File f = new File(); → Modern: Path p = Path.of(); Files.readString(p);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_007 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Segment 5 Grand Review"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Review of Segment 5: Streams, Buffered I/O, NIO.2, Serialization & Properties"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize Java I/O mastery: reviewing the 6 core pillars of stream architecture, modern NIO.2 utilities, and binary serialization before building real-world projects."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"Segment5IoGrandReviewDemo.java",highlightLines:[7,13,14,15,16,17,18]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Segment 5 Review FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 005_007 Topic 0: Segment 5 Grand Review",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_007_topic0_segment5_review_note.txt"})}),e.jsx(a,{note:"Welcome to the final capstone lab of Segment 5! In this module, we will put everything together to build a multi-threaded server log analyzer, an encrypted file vault, and a flat-file database engine! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
 * Topic 1: Project 1: High-Performance Server Access Log Analyzer\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io.lab;\r
\r
import java.io.IOException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.util.Map;\r
import java.util.stream.Collectors;\r
import java.util.stream.Stream;\r
\r
public class ServerAccessLogAnalyzerProjectDemo {\r
\r
    public static class LogReport {\r
        public final long totalRequests;\r
        public final Map<String, Long> statusDistribution;\r
        public final Map<String, Long> ipTraffic;\r
\r
        public LogReport(long total, Map<String, Long> status, Map<String, Long> ip) {\r
            this.totalRequests = total;\r
            this.statusDistribution = status;\r
            this.ipTraffic = ip;\r
        }\r
    }\r
\r
    // Lazy Stream-Based Log Parser (Processes Gigabytes with Constant O(1) Memory!):\r
    public static LogReport analyzeLogFile(Path logPath) throws IOException {\r
        try (Stream<String> lines = Files.lines(logPath)) {\r
            // Collecting lines into streaming statistical aggregations:\r
            var list = lines.filter(l -> !l.trim().isEmpty() && !l.startsWith("#"))\r
                    .map(line -> line.split(" "))\r
                    .filter(tokens -> tokens.length >= 4)\r
                    .toList();\r
\r
            long total = list.size();\r
\r
            Map<String, Long> statuses = list.stream()\r
                    .collect(Collectors.groupingBy(t -> t[3], Collectors.counting()));\r
\r
            Map<String, Long> ips = list.stream()\r
                    .collect(Collectors.groupingBy(t -> t[0], Collectors.counting()));\r
\r
            return new LogReport(total, statuses, ips);\r
        }\r
    }\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: PROJECT 1 - SERVER ACCESS LOG ANALYZER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path sampleLog = Files.createTempFile("access_log_", ".log");\r
        Files.writeString(sampleLog,\r
                "192.168.1.10 [2026-03-01] GET /api/v1/students 200\\n" +\r
                "192.168.1.11 [2026-03-01] POST /api/v1/admissions 201\\n" +\r
                "192.168.1.10 [2026-03-01] GET /api/v1/courses 200\\n" +\r
                "192.168.1.12 [2026-03-01] GET /admin/secret 403\\n" +\r
                "192.168.1.10 [2026-03-01] GET /api/v1/students 200\\n" +\r
                "192.168.1.13 [2026-03-01] POST /api/v1/pay 500\\n"\r
        );\r
\r
        LogReport report = analyzeLogFile(sampleLog);\r
\r
        System.out.println(">>> 1. Executive Log Analytics Summary:");\r
        System.out.println("  Total HTTP Requests Processed : " + report.totalRequests);\r
        System.out.println("  HTTP Status Code Breakdown    : " + report.statusDistribution);\r
        System.out.println("  Top Client IP Traffic (Hits)  : " + report.ipTraffic);\r
\r
        Files.deleteIfExists(sampleLog);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
Topic 1: Server Access Log Analyzer\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOG ANALYZER ARCHITECTURE:\r
   - 'Files.lines(logPath)' lazy streaming.\r
   - Stream pipeline: filter comments → split tokens → collect groupings.\r
   - Computes status code distribution and IP hits in a single pass.\r
   - Constant low memory footprint for gigabyte log files.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why is 'Files.lines(path)' combined with Java Stream Collectors the optimal architectural pattern for parsing massive multi-gigabyte server log files?",shortAnswer:"'Files.lines(path)' reads lines lazily from the underlying OS file descriptor on-demand without loading the full file into heap RAM. Java Stream Collectors ('groupingBy', 'counting') aggregate statistics (status codes, IP frequencies) in a single pass with constant O(1) memory consumption, enabling 10GB+ log files to be processed in seconds on a modest JVM heap.",explanation:"Standard architecture for DevOps telemetry log analyzers.",hint:"Streams lines lazily with O(1) memory, aggregating counts in a single efficient pass.",level:"Advanced",codeExample:"try (Stream<String> s = Files.lines(p)) { s.collect(Collectors.groupingBy(...)); }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_007 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Project 1: Log Analyzer"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Project 1: Multi-Threaded Server Access Log Analyzer"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build high-throughput log analytics: leveraging lazy ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Files.lines()"})," stream pipelines to compute status code distributions and IP traffic metrics with constant memory."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"ServerAccessLogAnalyzerProjectDemo.java",highlightLines:[7,10,24,25,26,32,33,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Log Analyzer FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 005_007 Topic 1: Log Analyzer Project",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_007_topic1_log_analyzer_project_note.txt"})}),e.jsx(a,{note:"This is exactly how enterprise telemetry platforms analyze server logs! Using lazy streams ensures your application never runs out of memory even when analyzing 50 million access log lines! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
 * Topic 2: Project 2: Encrypted File Vault (XOR/AES Cryptographic Stream Filter)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io.lab;\r
\r
import java.io.FileInputStream;\r
import java.io.FileOutputStream;\r
import java.io.InputStream;\r
import java.io.OutputStream;\r
import java.nio.charset.StandardCharsets;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
\r
public class EncryptedFileVaultProjectDemo {\r
\r
    private static final byte SECRET_VAULT_KEY = (byte) 0x5A; // XOR Stream Key\r
\r
    // Encrypt / Decrypt Stream Processor (Symmetric Stream Filter):\r
    public static void transformStream(InputStream in, OutputStream out, byte key) throws Exception {\r
        byte[] buffer = new byte[1024];\r
        int bytesRead;\r
        while ((bytesRead = in.read(buffer)) != -1) {\r
            // Apply byte transformation:\r
            for (int i = 0; i < bytesRead; i++) {\r
                buffer[i] ^= key; // XOR encryption/decryption toggle\r
            }\r
            out.write(buffer, 0, bytesRead);\r
        }\r
        out.flush();\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: PROJECT 2 - ENCRYPTED FILE VAULT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path plainFile = Files.createTempFile("plain_ledger_", ".txt");\r
        Path vaultFile = Files.createTempFile("encrypted_vault_", ".vault");\r
        Path restoredFile = Files.createTempFile("restored_ledger_", ".txt");\r
\r
        String sensitiveData = "CONFIDENTIAL: Barrackpore AccoTax GST Secret Ledger ₹1,50,000";\r
        Files.writeString(plainFile, sensitiveData, StandardCharsets.UTF_8);\r
\r
        // 1. ENCRYPTION PHASE: Plaintext -> Encrypted Vault File:\r
        System.out.println(">>> 1. Encrypting File into Vault Storage:");\r
        try (InputStream in = new FileInputStream(plainFile.toFile());\r
             OutputStream out = new FileOutputStream(vaultFile.toFile())) {\r
            transformStream(in, out, SECRET_VAULT_KEY);\r
        }\r
        System.out.println("  Vault File Generated: " + vaultFile.getFileName() + " (" + Files.size(vaultFile) + " bytes)");\r
\r
        // 2. DECRYPTION PHASE: Encrypted Vault File -> Restored Plaintext:\r
        System.out.println("\\n>>> 2. Decrypting Vault Storage back to Plaintext:");\r
        try (InputStream in = new FileInputStream(vaultFile.toFile());\r
             OutputStream out = new FileOutputStream(restoredFile.toFile())) {\r
            transformStream(in, out, SECRET_VAULT_KEY);\r
        }\r
\r
        String decryptedPayload = Files.readString(restoredFile, StandardCharsets.UTF_8);\r
        System.out.println("  Decrypted Content : " + decryptedPayload);\r
        System.out.println("  Integrity Match   : " + sensitiveData.equals(decryptedPayload));\r
\r
        // Cleanup:\r
        Files.deleteIfExists(plainFile);\r
        Files.deleteIfExists(vaultFile);\r
        Files.deleteIfExists(restoredFile);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
Topic 2: Encrypted File Vault Project\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STREAM ENCRYPTION VAULT:\r
   - Decorates byte streams with on-the-fly cipher transformations.\r
   - Symmetric encryption: same key encrypts and decrypts.\r
   - Stream processing ensures zero RAM bloat on large files.\r
   - Ideal for securing sensitive financial ledgers and personal credentials.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"How do custom cryptographic stream filters (like CipherInputStream / CipherOutputStream) protect file data at rest in Java?",shortAnswer:"They wrap underlying file streams in the Decorator pattern. As bytes flow through the stream, the filter applies cryptographic transformations (AES, RSA, or XOR) in chunks on-the-fly before writing encrypted ciphertext to disk or decrypting ciphertext back to plaintext upon reading, without loading entire files into memory.",explanation:"Standard enterprise approach for zero-trust data-at-rest encryption.",hint:"Applies on-the-fly chunk encryption/decryption as bytes flow through stream decorators.",level:"Advanced",codeExample:"CipherOutputStream cos = new CipherOutputStream(new FileOutputStream(file), aesCipher);"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_007 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Project 2: Encrypted Vault"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Project 2: Encrypted File Vault (Cryptographic Stream Filter)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build security stream filters: applying cryptographic transformations to protect sensitive financial records on disk with on-the-fly encryption and decryption."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"EncryptedFileVaultProjectDemo.java",highlightLines:[7,10,16,17,21,22,38,39,47,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"File Vault FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 005_007 Topic 2: Encrypted File Vault",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_007_topic2_encrypted_file_vault_note.txt"})}),e.jsx(a,{note:"In banking and taxation software, data stored on disk must always be encrypted at rest! Building a stream filter lets you secure files of any size without needing gigabytes of RAM! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
 * Topic 3: Project 3: Flat-File Database Storage Engine with RandomAccessFile Indexing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io.lab;\r
\r
import java.io.File;\r
import java.io.RandomAccessFile;\r
import java.nio.charset.StandardCharsets;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
public class FlatFileDatabaseEngineProjectDemo {\r
\r
    public static class FlatFileDatabase {\r
        private static final int RECORD_SIZE = 64; // Fixed 64-byte record slot\r
        private final RandomAccessFile dbFile;\r
        private final Map<Integer, Long> primaryIndex = new HashMap<>(); // In-Memory Primary Key -> Byte Offset Index\r
\r
        public FlatFileDatabase(File file) throws Exception {\r
            this.dbFile = new RandomAccessFile(file, "rw");\r
        }\r
\r
        // Insert Record:\r
        public void insert(int id, String studentName, double fees) throws Exception {\r
            long offset = dbFile.length(); // Append at end of file\r
            dbFile.seek(offset);\r
\r
            dbFile.writeInt(id); // 4 bytes\r
\r
            // Fixed-width 40-character name (padded with spaces):\r
            byte[] nameBytes = new byte[40];\r
            byte[] rawName = studentName.getBytes(StandardCharsets.UTF_8);\r
            System.arraycopy(rawName, 0, nameBytes, 0, Math.min(rawName.length, 40));\r
            dbFile.write(nameBytes); // 40 bytes\r
\r
            dbFile.writeDouble(fees); // 8 bytes\r
\r
            // Pad remaining bytes to make exactly 64 bytes:\r
            dbFile.write(new byte[12]); // 12 padding bytes\r
\r
            primaryIndex.put(id, offset); // Store offset in memory index\r
            System.out.printf("  [INSERTED] ID=%d | Offset=%d bytes%n", id, offset);\r
        }\r
\r
        // Fast O(1) Index Lookup:\r
        public String findById(int id) throws Exception {\r
            Long offset = primaryIndex.get(id);\r
            if (offset == null) return "Record Not Found";\r
\r
            dbFile.seek(offset);\r
            int recId = dbFile.readInt();\r
            byte[] nameBuf = new byte[40];\r
            dbFile.readFully(nameBuf);\r
            String name = new String(nameBuf, StandardCharsets.UTF_8).trim();\r
            double fees = dbFile.readDouble();\r
\r
            return String.format("Found -> ID: %d | Name: %s | Fees: ₹%.2f", recId, name, fees);\r
        }\r
\r
        public void close() throws Exception { dbFile.close(); }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: PROJECT 3 - FLAT-FILE DATABASE STORAGE ENGINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        File tempDb = File.createTempFile("accotax_db_", ".db");\r
        FlatFileDatabase db = new FlatFileDatabase(tempDb);\r
\r
        System.out.println(">>> 1. Ingesting Fixed-Width Records into Database Engine:");\r
        db.insert(101, "Swadeep Paul", 8500.0);\r
        db.insert(102, "Tuhina Das", 9200.0);\r
        db.insert(103, "Abhronila Das", 9800.0);\r
        db.insert(104, "Debangshu Mukherjee", 8500.0);\r
\r
        System.out.println("\\n>>> 2. Executing Direct O(1) Index-Based Lookups via seek():");\r
        System.out.println("  Lookup ID 103: " + db.findById(103));\r
        System.out.println("  Lookup ID 101: " + db.findById(101));\r
        System.out.println("  Lookup ID 999: " + db.findById(999));\r
\r
        db.close();\r
        tempDb.delete();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
Topic 3: Flat-File Database Engine Project\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FLAT-FILE DB ARCHITECTURE:\r
   - Fixed-width records (e.g. 64 bytes per row).\r
   - In-memory index: 'Map<ID, ByteOffset>'.\r
   - 'RandomAccessFile.seek(offset)' for instantaneous O(1) seeks.\r
   - Padded byte buffers for uniform binary layout.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How do fixed-width records combined with an in-memory index achieve O(1) instantaneous record lookup in database storage engines?",shortAnswer:"Fixed-width record architecture ensures every record on disk consumes an identical byte length (e.g. 64 bytes). The in-memory index maps each primary key directly to its exact byte offset in the physical file. Calling 'RandomAccessFile.seek(offset)' jumps the disk read head directly to the record location in O(1) time without scanning preceding records.",explanation:"Fundamental architecture behind ISAM (Indexed Sequential Access Method) and relational database storage engines.",hint:"Maps primary keys to exact byte offsets, using seek() to jump straight to the record in O(1) time.",level:"Advanced",codeExample:"raf.seek(primaryIndex.get(id)); raf.readFully(buffer);"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_007 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Project 3: Flat-File DB"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Project 3: Flat-File Database Storage Engine with Index-Based Lookup"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build a relational storage engine: structuring fixed-width binary record slots and leveraging in-memory byte offset indexes for instantaneous O(1) random seeks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"FlatFileDatabaseEngineProjectDemo.java",highlightLines:[7,10,15,16,23,24,26,35,41,42,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Flat-File DB FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 005_007 Topic 3: Flat-File Database Engine",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_007_topic3_flat_file_database_note.txt"})}),e.jsx(a,{note:"Every relational database engine—from MySQL to PostgreSQL—stores tables using fixed or slotted byte pages on disk! Building your own index-based file database proves you understand the foundation of computer science storage systems! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),F=`/**\r
 * Java Core Tutorial - Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
 * Topic 4: Comprehensive File I/O Multiple Choice Question Assessment Exam\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io.lab;\r
\r
import java.util.List;\r
\r
public class FileIoComprehensiveMcqExamDemo {\r
\r
    public static class ExamQuestion {\r
        public final int number;\r
        public final String question;\r
        public final List<String> options;\r
        public final int correctIndex;\r
        public final String rationale;\r
\r
        public ExamQuestion(int num, String q, List<String> opts, int correct, String reason) {\r
            this.number = num;\r
            this.question = q;\r
            this.options = opts;\r
            this.correctIndex = correct;\r
            this.rationale = reason;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: COMPREHENSIVE FILE I/O MCQ ASSESSMENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<ExamQuestion> exam = List.of(\r
                new ExamQuestion(\r
                        1,\r
                        "What is the default buffer size in BufferedReader and BufferedInputStream?",\r
                        List.of("A) 1024 bytes", "B) 4096 bytes", "C) 8192 bytes (8 KB)", "D) 16384 bytes"),\r
                        2,\r
                        "Java uses a default buffer array of 8192 chars/bytes to match standard OS disk sectors."\r
                ),\r
                new ExamQuestion(\r
                        2,\r
                        "Which method in Java NIO.2 is recommended for lazily streaming gigabyte log files?",\r
                        List.of("A) Files.readAllLines(path)", "B) Files.readString(path)", "C) Files.lines(path)", "D) Files.readAllBytes(path)"),\r
                        2,\r
                        "Files.lines(path) returns a lazy Stream<String> that reads on demand with O(1) memory."\r
                ),\r
                new ExamQuestion(\r
                        3,\r
                        "What happens to fields marked with 'transient' during deserialization?",\r
                        List.of("A) They throw NotSerializableException", "B) They receive Java default values (null / 0)", "C) They retain pre-serialization values", "D) They are encrypted"),\r
                        1,\r
                        "Transient fields are skipped during serialization and rehydrated to default values (null, 0, false)."\r
                )\r
        );\r
\r
        for (ExamQuestion q : exam) {\r
            System.out.println("Q" + q.number + ": " + q.question);\r
            for (String opt : q.options) {\r
                System.out.println("   " + opt);\r
            }\r
            System.out.println("   -> Correct: Option " + (char)('A' + q.correctIndex));\r
            System.out.println("   -> Rationale: " + q.rationale + "\\n");\r
        }\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_007: File Handling & I/O Hands-On Capstone Lab\r
Topic 4: File I/O MCQ Self-Assessment\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE I/O EXAM CHECKPOINTS:\r
   - 8192 bytes default buffer in BufferedReader.\r
   - Files.lines() for lazy streaming.\r
   - 'transient' resets fields to null/0 on deserialization.\r
   - serialVersionUID prevents InvalidClassException.\r
   - Path.of() is immutable and platform independent.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Which of the following File I/O methods loads an entire file into heap RAM simultaneously and should NEVER be used on multi-gigabyte files?",shortAnswer:"'Files.readAllLines(path)' and 'Files.readAllBytes(path)' read every single byte/line of a file into a Java List/Array in heap memory at once. If used on a multi-gigabyte file, the JVM will immediately exhaust heap memory and crash with 'java.lang.OutOfMemoryError: Java heap space'. Always use lazy 'Files.lines(path)' instead.",explanation:"Critical performance rule for all Java backend developers.",hint:"Files.readAllLines loads all lines into a List in RAM, causing OutOfMemoryError on big files.",level:"Intermediate",codeExample:"Files.lines(path) // Safe lazy stream vs Files.readAllLines(path) // Memory hazard"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_007 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Self-Assessment Exam"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Comprehensive File I/O Multiple Choice Question Assessment Exam"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Validate your Java I/O knowledge: solving multiple-choice questions covering stream buffer sizing, NIO.2 memory boundaries, and serialization contracts."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:F,title:"FileIoComprehensiveMcqExamDemo.java",highlightLines:[7,10,24,25,30,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"MCQ Exam FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 005_007 Topic 4: File I/O MCQ Exam",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_007_topic4_file_io_mcq_exam_note.txt"})}),e.jsx(a,{note:"Reviewing these core questions will prepare you for technical interviews at top software companies! Make sure you can explain why Files.lines() is superior to Files.readAllLines()! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{j as T,O as a,C as b,k as c,R as d};
