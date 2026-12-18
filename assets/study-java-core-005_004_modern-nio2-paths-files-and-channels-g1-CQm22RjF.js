import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as i,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 5: The java.nio.file.Files Utility Class Powerhouse: Static Operations Hub\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.lang.reflect.Method;\r
import java.lang.reflect.Modifier;\r
import java.nio.file.Files;\r
\r
public class FilesUtilityClassPowerhouseDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: java.nio.file.Files POWERHOUSE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Method[] methods = Files.class.getDeclaredMethods();\r
        int staticMethodCount = 0;\r
        for (Method m : methods) {\r
            if (Modifier.isStatic(m.getModifiers()) && Modifier.isPublic(m.getModifiers())) {\r
                staticMethodCount++;\r
            }\r
        }\r
\r
        System.out.println(">>> 1. Files Class Architecture:");\r
        System.out.println("  Class Type           : Final utility class with private constructor");\r
        System.out.println("  Total Public Methods : " + staticMethodCount + " static operations");\r
\r
        System.out.println("\\n>>> 2. 5 CORE CATEGORIES OF Files UTILITIES:");\r
        System.out.println("  Category 1 (Metadata Checks) : exists, isReadable, isDirectory, size, getLastModifiedTime.");\r
        System.out.println("  Category 2 (File Management) : createFile, createDirectories, copy, move, delete.");\r
        System.out.println("  Category 3 (One-Liner I/O)   : readString, writeString, readAllLines, readAllBytes.");\r
        System.out.println("  Category 4 (Stream Pipelines): lines, list, walk, find (Lazy Java 8 Streams).");\r
        System.out.println("  Category 5 (Attributes & ACL): getPosixFilePermissions, setAttribute, getFileStore.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 5: Files Utility Class Powerhouse\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FILES UTILITY CLASS:\r
   - Contains 50+ static, atomic, thread-safe operations.\r
   - Throws descriptive checked 'IOException' subclasses (NoSuchFileException).\r
   - Handles metadata, file copying, atomic moves, one-liner reading, and streams.\r
   - Central entry point for all modern Java I/O.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why is 'java.nio.file.Files' designed as a final utility class with only static methods rather than instance methods on Path?",shortAnswer:"'Path' is an immutable locator interface, decoupling the path representation from physical filesystem operations. 'Files' is the centralized static operations hub that delegates operations to the underlying FileSystemProvider SPI, ensuring thread safety, clean separation of concerns, and full pluggability.",explanation:"Same design pattern used by java.util.Collections and java.util.Arrays.",hint:"Decouples the immutable path locator from physical filesystem operations.",level:"Intermediate",codeExample:'Path p = Path.of("data.txt"); long size = Files.size(p); // Static invocation'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Files Powerhouse"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.nio.file.Files"})," Utility Class Powerhouse"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Tour the central command center of modern Java I/O: surveying the 5 core method families of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Files"})," covering metadata, file management, one-liner I/O, and lazy stream processing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"FilesUtilityClassPowerhouseDemo.java",highlightLines:[7,10,16,17,24,25,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{title:"Files Powerhouse FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 005_004 Topic 5: Files Utility Powerhouse",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic5_files_powerhouse_note.txt"})}),e.jsx(r,{note:"Whenever you want to do anything with a file in Java—check if it exists, read all its text, copy it, or delete it—your first thought should always be: 'Files.methodName(path)'! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 6: File Verification & Inspection: exists, isReadable, isRegularFile, isDirectory, size\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.attribute.FileTime;\r
\r
public class FileInspectionVerificationDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: Files METADATA VERIFICATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path currentDir = Path.of(".");\r
        Path tempFile = Files.createTempFile("barrackpore_test_", ".tmp");\r
        Files.writeString(tempFile, "Java NIO.2 Masterclass: Batch 2026");\r
\r
        // 1. Verification of File Status:\r
        System.out.println(">>> 1. Inspecting File Properties for: " + tempFile.getFileName());\r
        System.out.println("  Files.exists(path)        : " + Files.exists(tempFile));\r
        System.out.println("  Files.isRegularFile(path) : " + Files.isRegularFile(tempFile));\r
        System.out.println("  Files.isDirectory(path)   : " + Files.isDirectory(tempFile));\r
        System.out.println("  Files.isReadable(path)    : " + Files.isReadable(tempFile));\r
        System.out.println("  Files.isWritable(path)    : " + Files.isWritable(tempFile));\r
        System.out.println("  Files.isExecutable(path)  : " + Files.isExecutable(tempFile));\r
        System.out.println("  Files.isHidden(path)      : " + Files.isHidden(tempFile));\r
        System.out.println("  Files.size(path)          : " + Files.size(tempFile) + " bytes");\r
\r
        // 2. Timestamps and Attributes:\r
        FileTime modifiedTime = Files.getLastModifiedTime(tempFile);\r
        System.out.println("\\n>>> 2. Last Modified Time:");\r
        System.out.println("  Timestamp : " + modifiedTime);\r
\r
        // Cleanup:\r
        Files.deleteIfExists(tempFile);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 6: File Verification & Inspection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METADATA METHODS:\r
   - 'Files.exists(path)'        : Checks existence.\r
   - 'Files.isRegularFile(path)' : Confirms normal physical file (not directory).\r
   - 'Files.isDirectory(path)'   : Checks if folder.\r
   - 'Files.size(path)'          : File size in bytes.\r
   - 'Files.getLastModifiedTime' : Queries OS modification timestamp.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why should developers check 'Files.isRegularFile(path)' instead of only checking 'Files.exists(path)' before reading file contents?",shortAnswer:"'Files.exists(path)' returns true for directories, special device files, named pipes, and symbolic links as well as normal files. Calling read methods on a directory or special device will throw an exception. Checking 'Files.isRegularFile(path)' guarantees that the target is an actual physical data file containing readable bytes.",explanation:"Defensive best practice in all filesystem file processing pipelines.",hint:"exists() returns true for directories too; isRegularFile() ensures it is an actual physical data file.",level:"Beginner",codeExample:"if (Files.isRegularFile(path)) { String content = Files.readString(path); }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"File Inspection"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["File Checks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Files.exists()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"isRegularFile()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"size()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Perform defensive file audits: inspecting file existence, permissions, directory flags, byte sizes, and OS modification timestamps."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"FileInspectionVerificationDemo.java",highlightLines:[7,10,16,17,21,22,23,24,25,28,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{title:"File Checks FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 005_004 Topic 6: File Checks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic6_file_checks_note.txt"})}),e.jsx(r,{note:"Before opening a file for reading, always do 'if (Files.isRegularFile(path) && Files.isReadable(path))'! It avoids runtime exceptions and makes your code rock solid! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 7: File Operations: createFile, createDirectories, copy, move, delete\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.StandardCopyOption;\r
\r
public class FileOperationsLifecycleDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: Files LIFECYCLE OPERATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path baseFolder = Path.of("temp_barrackpore_lab", "subfolder", "data");\r
\r
        // 1. Files.createDirectories (Creates full folder hierarchy like 'mkdir -p'):\r
        Files.createDirectories(baseFolder);\r
        System.out.println(">>> 1. Files.createDirectories() -> Created: " + baseFolder);\r
\r
        // 2. Files.createFile:\r
        Path sourceFile = baseFolder.resolve("original.txt");\r
        if (!Files.exists(sourceFile)) {\r
            Files.createFile(sourceFile);\r
            Files.writeString(sourceFile, "Original payload from Sukanta Hui");\r
        }\r
        System.out.println(">>> 2. Files.createFile()        -> Created: " + sourceFile);\r
\r
        // 3. Files.copy (with REPLACE_EXISTING option):\r
        Path backupFile = baseFolder.resolve("backup.txt");\r
        Files.copy(sourceFile, backupFile, StandardCopyOption.REPLACE_EXISTING);\r
        System.out.println(">>> 3. Files.copy()              -> Cloned to: " + backupFile);\r
\r
        // 4. Files.move (Atomic rename / relocation):\r
        Path renamedFile = baseFolder.resolve("renamed_final.txt");\r
        Files.move(sourceFile, renamedFile, StandardCopyOption.REPLACE_EXISTING);\r
        System.out.println(">>> 4. Files.move()              -> Moved to: " + renamedFile);\r
\r
        // 5. Files.deleteIfExists (Safe deletion without throwing exception if missing):\r
        Files.deleteIfExists(backupFile);\r
        Files.deleteIfExists(renamedFile);\r
        Files.deleteIfExists(baseFolder);\r
        Files.deleteIfExists(baseFolder.getParent());\r
        Files.deleteIfExists(baseFolder.getParent().getParent());\r
        System.out.println(">>> 5. Files.deleteIfExists()    -> Cleaned up all temporary files.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 7: Files Lifecycle Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIFECYCLE OPERATIONS:\r
   - 'Files.createDirectories(path)': Creates entire folder chain.\r
   - 'Files.createFile(path)': Creates empty file (fails if exists).\r
   - 'Files.copy(src, dst, StandardCopyOption.REPLACE_EXISTING)'.\r
   - 'Files.move(src, dst, StandardCopyOption.ATOMIC_MOVE)'.\r
   - 'Files.delete(path)' vs 'Files.deleteIfExists(path)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the difference between 'Files.createDirectory()' and 'Files.createDirectories()' in Java NIO.2?",shortAnswer:"'Files.createDirectory(path)' creates only the single target directory and throws 'NoSuchFileException' if parent directories do not already exist. 'Files.createDirectories(path)' creates all missing parent directories in the entire hierarchy automatically (equivalent to 'mkdir -p' in Unix).",explanation:"createDirectories() is almost always preferred in production application startup scripts.",hint:"createDirectories creates the entire parent folder hierarchy automatically (like mkdir -p).",level:"Beginner",codeExample:'Files.createDirectories(Path.of("a", "b", "c")); // Creates all 3 folders'}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"File Lifecycle"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["File Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"createDirectories()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"copy()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"move()"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"deleteIfExists()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Execute full filesystem lifecycle management: creating recursive directory hierarchies, copying files with replacement flags, and performing atomic moves."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"FileOperationsLifecycleDemo.java",highlightLines:[7,10,18,19,23,24,29,30,34,35,39,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{title:"File Operations FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 005_004 Topic 7: Files Lifecycle Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic7_files_lifecycle_operations_note.txt"})}),e.jsx(r,{note:"Always use 'Files.createDirectories(path)' with the plural 's' at the end! It saves you from having to manually check and create parent folders one by one! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 8: Atomic Copy & Move Options: StandardCopyOption.REPLACE_EXISTING & ATOMIC_MOVE\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.file.AtomicMoveNotSupportedException;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.StandardCopyOption;\r
\r
public class AtomicCopyMoveOptionsDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: ATOMIC & REPLACE OPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path tempDir = Files.createTempDirectory("nio_atomic_lab_");\r
        Path stagedFile = tempDir.resolve("staged_ledger.json");\r
        Path liveFile = tempDir.resolve("live_production_ledger.json");\r
\r
        Files.writeString(stagedFile, "{ "balance": 50000.00, "branch": "Barrackpore" }");\r
        Files.writeString(liveFile, "{ "balance": 0.00 }");\r
\r
        // 1. StandardCopyOption.REPLACE_EXISTING (Overwrites destination file without error):\r
        System.out.println(">>> 1. StandardCopyOption.REPLACE_EXISTING:");\r
        Files.copy(stagedFile, liveFile, StandardCopyOption.REPLACE_EXISTING);\r
        System.out.println("  Copied staged over live file. Live content: " + Files.readString(liveFile));\r
\r
        // 2. StandardCopyOption.ATOMIC_MOVE (Kernel-level atomic rename):\r
        System.out.println("\\n>>> 2. StandardCopyOption.ATOMIC_MOVE:");\r
        Path archiveFile = tempDir.resolve("archived_ledger.json");\r
        try {\r
            Files.move(liveFile, archiveFile, StandardCopyOption.ATOMIC_MOVE);\r
            System.out.println("  [ATOMIC SUCCESS] Live file atomically renamed to archive with zero downtime!");\r
        } catch (AtomicMoveNotSupportedException e) {\r
            System.out.println("  [FALLBACK] Cross-drive atomic move not supported by OS. Falling back to copy-delete.");\r
            Files.move(liveFile, archiveFile, StandardCopyOption.REPLACE_EXISTING);\r
        }\r
\r
        // Cleanup:\r
        Files.deleteIfExists(stagedFile);\r
        Files.deleteIfExists(archiveFile);\r
        Files.deleteIfExists(tempDir);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 8: Atomic Copy & Move Options\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COPY & MOVE OPTIONS:\r
   - 'StandardCopyOption.REPLACE_EXISTING': Overwrites destination if present.\r
   - 'StandardCopyOption.COPY_ATTRIBUTES': Preserves timestamps and permissions.\r
   - 'StandardCopyOption.ATOMIC_MOVE': Kernel-level instantaneous atomic rename.\r
   - 'LinkOption.NOFOLLOW_LINKS': Does not dereference symbolic links.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,F=[{question:"Why is 'StandardCopyOption.ATOMIC_MOVE' crucial for zero-downtime file publishing and database logs?",shortAnswer:"'ATOMIC_MOVE' delegates to the operating system's kernel-level atomic inode/MFT rename syscall. The rename occurs as an instantaneous, all-or-nothing operation. Concurrent reader threads will either see the old version or the complete new version, but will NEVER see a partially written, corrupted intermediate file.",explanation:"Standard pattern for atomic config file updates across microservice architectures.",hint:"Performs kernel-level instantaneous rename, preventing concurrent readers from seeing partial files.",level:"Intermediate",codeExample:"Files.move(staged, live, StandardCopyOption.ATOMIC_MOVE);"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Atomic Options"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Atomic & Replace Options: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"REPLACE_EXISTING"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ATOMIC_MOVE"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master crash-safe file publishing: executing zero-downtime atomic renames with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ATOMIC_MOVE"})," and safely replacing live config files."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"AtomicCopyMoveOptionsDemo.java",highlightLines:[7,10,24,25,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{title:"Atomic Options FAQs",questions:F})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 005_004 Topic 8: Atomic Options",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic8_atomic_options_note.txt"})}),e.jsx(r,{note:"In financial systems, never write directly to a live transaction file! Write to a temporary file first, and then call 'Files.move(temp, live, StandardCopyOption.ATOMIC_MOVE)'! If the system crashes mid-write, your live file remains 100% uncorrupted! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 9: Modern One-Liner I/O: Files.readString() & Files.writeString() (Java 11+)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
import java.nio.file.Files;\r
import java.nio.file.Path;\r
import java.nio.file.StandardOpenOption;\r
\r
public class ModernOneLinerReadWriteStringDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: Files.readString & writeString (JAVA 11+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path sampleFile = Files.createTempFile("quick_io_sample_", ".txt");\r
\r
        // 1. Files.writeString (One-liner text write with UTF-8 default):\r
        String initialData = "Barrackpore Academic Hub: Java 11+ One-Liner I/O Mastery\\n";\r
        Files.writeString(sampleFile, initialData, StandardCharsets.UTF_8);\r
        System.out.println(">>> 1. Files.writeString() -> Wrote initial payload in 1 line of code!");\r
\r
        // 2. Files.writeString with StandardOpenOption.APPEND:\r
        String appendData = "Enrolled Trainees: Swadeep Paul, Tuhina Das, Abhronila Das\\n";\r
        Files.writeString(sampleFile, appendData, StandardCharsets.UTF_8, StandardOpenOption.APPEND);\r
        System.out.println(">>> 2. Files.writeString(APPEND) -> Appended extra line.");\r
\r
        // 3. Files.readString (One-liner complete file read into String):\r
        String completeContent = Files.readString(sampleFile, StandardCharsets.UTF_8);\r
        System.out.println("\\n>>> 3. Files.readString() Output:");\r
        System.out.println(completeContent);\r
\r
        // Cleanup:\r
        Files.deleteIfExists(sampleFile);\r
\r
        System.out.println(">>> THE MODERN ONE-LINER REVOLUTION:");\r
        System.out.println("  - Replaces 10 lines of legacy FileInputStream / BufferedReader boilerplate.");\r
        System.out.println("  - Automatically manages stream opening, buffering, and closing.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 9: Files.readString & writeString\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA 11 ONE-LINER I/O:\r
   - 'Files.readString(path, StandardCharsets.UTF_8)'.\r
   - 'Files.writeString(path, text, StandardCharsets.UTF_8, options...)'.\r
   - Supports 'StandardOpenOption.APPEND', 'CREATE', 'TRUNCATE_EXISTING'.\r
   - Perfect for files up to a few megabytes (JSON, YAML, CSV).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What makes 'Files.readString(path)' and 'Files.writeString(path, content)' (introduced in Java 11) the preferred way to handle small-to-medium text files?",shortAnswer:"They allow reading or writing an entire text file in a single line of code with zero boilerplate. They automatically manage internal stream allocation, buffering, character decoding (UTF-8 by default), and resource closing, eliminating the need for manual try-with-resources BufferedReader/Writer loops for standard configuration, JSON, or template files.",explanation:"Added in Java 11 under JEP 181/330 to simplify text file processing.",hint:"Single-line full text reading and writing with automatic stream opening, buffering, and closing.",level:"Beginner",codeExample:'String json = Files.readString(Path.of("config.json"));'}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Java 11 One-Liners"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Convenience Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Files.readString()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Files.writeString()"})," (Java 11+)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Write elegant modern Java: reading and writing complete text payloads in a single line of code with automatic resource management and appending options."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ModernOneLinerReadWriteStringDemo.java",highlightLines:[7,10,19,20,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(i,{title:"One-Liner I/O FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:O,title:"Module 005_004 Topic 9: Files.readString & writeString",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic9_read_write_string_note.txt"})}),e.jsx(r,{note:"If you are on Java 11 or higher, you almost never need to write a 15-line BufferedReader loop for small config files! Just call 'String content = Files.readString(path)' and you are done! — Sukanta Hui"})]})}const _=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{I as T,N as a,w as b,A as c,_ as d};
