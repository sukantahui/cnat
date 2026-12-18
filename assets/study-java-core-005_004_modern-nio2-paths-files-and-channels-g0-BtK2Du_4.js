import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 0: Limitations of Legacy java.io.File: Why Java 7+ Introduced NIO.2\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.File;\r
\r
public class LegacyFileLimitationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: LIMITATIONS OF LEGACY java.io.File - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        File nonExistent = new File("/invalid_root_drive/non_existent_folder/sub/data.txt");\r
\r
        // 1. Silent Boolean Failure without Error Context:\r
        boolean deleted = nonExistent.delete();\r
        System.out.println(">>> 1. Silent Failure Trap:");\r
        System.out.println("  file.delete() returned : " + deleted);\r
        System.out.println("  [PROBLEM] WHY did it fail? Was it permission denied? File in use? Non-existent?");\r
        System.out.println("  'java.io.File' gives zero diagnostic reasons (only returns boolean false)!");\r
\r
        // 2. Directory Listing Performance Trap:\r
        System.out.println("\\n>>> 2. Directory Scaling Bottleneck:");\r
        System.out.println("  - 'file.listFiles()' eagerly loads ALL file objects in a directory into memory array.");\r
        System.out.println("  - A directory with 500,000 files causes OutOfMemoryError and hangs for seconds.");\r
\r
        // 3. Lack of Modern Filesystem Features:\r
        System.out.println("\\n>>> 3. Missing Enterprise Features in Legacy File:");\r
        System.out.println("  - No atomic move / rename support.");\r
        System.out.println("  - No symbolic link / hard link traversal.");\r
        System.out.println("  - No filesystem event notification / file watcher.");\r
        System.out.println("  - No fine-grained POSIX file permissions (chmod).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 0: Limitations of Legacy java.io.File\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LEGACY FILE FLAWS:\r
   - Silent failures: returns 'false' instead of throwing informative exceptions.\r
   - 'listFiles()' causes OOM on directories with millions of files.\r
   - Lacks atomic move and replace options.\r
   - Cannot read POSIX permissions or handle symbolic links.\r
   - Superseded by 'java.nio.file.Path' and 'java.nio.file.Files'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What were the primary architectural deficiencies of the legacy 'java.io.File' class that necessitated Java NIO.2?",shortAnswer:"1. Poor Diagnostic Error Handling: Methods like 'delete()' or 'mkdir()' simply returned boolean 'false' upon failure without throwing descriptive exceptions or explaining why. 2. Performance Bottlenecks: 'listFiles()' eagerly loaded all directory entries into an array, crashing JVM memory on large directories. 3. Missing Capabilities: No support for atomic operations, symbolic links, POSIX permissions, or directory change notifications.",explanation:"Java NIO.2 in Java 7 completely replaced java.io.File with Path and Files.",hint:"Silent boolean failures, memory-hungry listFiles(), lack of atomic operations, and no symlink support.",level:"Beginner",codeExample:"// Legacy bad: boolean ok = file.delete(); // No exception explaining why"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Legacy Limitations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Limitations of Legacy ",e.jsx("code",{className:"text-rose-400 font-mono",children:"java.io.File"}),": Why Java 7+ Introduced NIO.2"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover why legacy file handling failed in enterprise computing: analyzing silent boolean failures, directory memory bottlenecks, and lack of atomic file operations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"LegacyFileLimitationsDemo.java",highlightLines:[7,10,16,17,23,24,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Legacy File Limitations FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 005_004 Topic 0: Legacy File Limitations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic0_legacy_file_limitations_note.txt"})}),e.jsx(r,{note:"If 'file.delete()' returns false, you have no idea whether the file was locked, permission was denied, or the folder was non-empty! NIO.2's 'Files.delete(path)' throws NoSuchFileException or DirectoryNotEmptyException with exact reasons! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 1: Introduction to Java NIO.2 Architecture (java.nio.file Package)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.nio.file.FileSystem;\r
import java.nio.file.FileSystems;\r
import java.nio.file.spi.FileSystemProvider;\r
\r
public class Nio2ArchitectureIntroductionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: INTRODUCTION TO JAVA NIO.2 ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FileSystem defaultFs = FileSystems.getDefault();\r
        FileSystemProvider provider = defaultFs.provider();\r
\r
        System.out.println(">>> 1. Current JVM FileSystem SPI Provider:");\r
        System.out.println("  FileSystem Class   : " + defaultFs.getClass().getSimpleName());\r
        System.out.println("  Provider Class     : " + provider.getClass().getName());\r
        System.out.println("  Path Separator     : " + defaultFs.getSeparator());\r
\r
        System.out.println("\\n>>> 2. THE 4 PILLARS OF JAVA NIO.2 (JSR 203):");\r
        System.out.println("  Pillar 1: 'java.nio.file.Path'      -> Modern immutable locator interface (replaces java.io.File).");\r
        System.out.println("  Pillar 2: 'java.nio.file.Files'     -> Static utility powerhouse with 50+ atomic, stream-ready methods.");\r
        System.out.println("  Pillar 3: 'java.nio.file.FileSystem'-> Pluggable filesystem SPI (supports ZIP/JAR/Cloud filesystems as virtual drives!).");\r
        System.out.println("  Pillar 4: 'java.nio.file.WatchService' -> Real-time native OS kernel directory change watcher.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 1: Introduction to NIO.2\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NIO.2 ARCHITECTURE:\r
   - 'Path': Immutable representation of hierarchical paths.\r
   - 'Files': Static helper methods for CRUD operations.\r
   - 'FileSystems.getDefault()': Queries native OS filesystem.\r
   - Supports pluggable custom providers (e.g. ZIP file systems).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What are the 4 fundamental architectural pillars introduced by Java NIO.2 (JSR 203) in the 'java.nio.file' package?",shortAnswer:"1. 'Path': Modern immutable locator interface representing filesystem path locations. 2. 'Files': Comprehensive static utility class for file manipulation, reading, and stream operations. 3. 'FileSystem / FileSystems': Pluggable filesystem SPI enabling ZIP, JAR, and cloud buckets to be navigated as native paths. 4. 'WatchService': Native OS kernel file change monitoring service.",explanation:"Introduced in Java 7 and refined in Java 11/17.",hint:"Path, Files, FileSystem SPI, and WatchService.",level:"Beginner",codeExample:'Path p = Path.of("data.txt"); boolean exists = Files.exists(p);'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"NIO.2 Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to Java NIO.2 (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.nio.file"})," Package)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the modern I/O paradigm: exploring the 4 core pillars of NIO.2, pluggable FileSystem SPI providers, and native operating system integration."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"Nio2ArchitectureIntroductionDemo.java",highlightLines:[7,10,16,17,23,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"NIO.2 Architecture FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 005_004 Topic 1: Introduction to NIO.2",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic1_nio2_architecture_note.txt"})}),e.jsx(r,{note:"NIO.2 is one of the most elegant APIs in Java! Instead of using old java.io.File, you use the 'Path' interface for locations and the static 'Files' utility class for all operations! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 2: The java.nio.file.Path Interface: Modern Immutable Filesystem Locator\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.io.File;\r
import java.nio.file.Path;\r
\r
public class PathInterfaceOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: java.nio.file.Path INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Path is an Interface, not a Class:\r
        Path projectPath = Path.of("src", "main", "java", "com", "coderaccotax", "App.java");\r
\r
        System.out.println(">>> 1. Inspecting Path Interface Instance:");\r
        System.out.println("  Path String Representation : " + projectPath);\r
        System.out.println("  Concrete Runtime Class     : " + projectPath.getClass().getName());\r
        System.out.println("  Is Absolute?               : " + projectPath.isAbsolute());\r
\r
        // 2. Interoperability with Legacy java.io.File:\r
        System.out.println("\\n>>> 2. Bidirectional Conversion between Path and File:");\r
        File legacyFile = projectPath.toFile(); // Path -> File\r
        System.out.println("  Path -> File : " + legacyFile.getPath());\r
\r
        Path backToPath = legacyFile.toPath();  // File -> Path\r
        System.out.println("  File -> Path : " + backToPath);\r
\r
        System.out.println("\\n>>> KEY PROPERTIES OF Path:");\r
        System.out.println("  1. Path is completely IMMUTABLE and Thread-Safe (like String).");\r
        System.out.println("  2. Path does NOT verify or require that the target file actually exists on physical disk.");\r
        System.out.println("  3. It represents a purely conceptual hierarchical location in a FileSystem.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 2: Path Interface Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PATH INTERFACE CONTRACT:\r
   - 'Path': Immutable and thread-safe locator.\r
   - Converting to legacy File: 'path.toFile()'.\r
   - Converting from legacy File: 'file.toPath()'.\r
   - Zero disk I/O on creation; purely represents a locator.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Is 'java.nio.file.Path' an interface or a class, and does instantiating a Path perform physical disk I/O?",shortAnswer:"'Path' is an INTERFACE (implemented by platform-specific classes like WindowsPath or UnixPath). Creating a Path object does NOT perform any physical disk I/O or check if the file exists; it is purely an immutable, in-memory representation of a hierarchical filesystem location.",explanation:"Physical disk operations are delegated exclusively to the java.nio.file.Files class.",hint:"Path is an immutable interface and creating one does not touch the physical disk.",level:"Beginner",codeExample:'Path p = Path.of("non_existent.txt"); // Instant, no I/O performed'}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Path Interface"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.nio.file.Path"})," Interface: Modern Immutable Filesystem Locator"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand the foundational locator abstraction: exploring the immutable ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Path"})," interface and bridging legacy ",e.jsx("code",{className:"text-sky-300 font-mono",children:"toFile()"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"toPath()"})," interoperability."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"PathInterfaceOverviewDemo.java",highlightLines:[7,10,16,17,24,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Path Interface FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 005_004 Topic 2: Path Interface Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic2_path_interface_note.txt"})}),e.jsx(r,{note:"If an older library requires 'java.io.File', don't abandon Path! Just call 'path.toFile()' at the boundary, and when receiving a File, immediately convert it using 'file.toPath()'! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 3: Creating Path Instances: Path.of() (Java 11+) vs Paths.get() (Java 7)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.net.URI;\r
import java.nio.file.Path;\r
import java.nio.file.Paths;\r
\r
public class CreatingPathInstancesFactoryDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: CREATING Path INSTANCES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Modern Java 11+ Static Factory: Path.of(...) [RECOMMENDED]:\r
        Path p1 = Path.of("users", "sukanta", "documents", "syllabus.pdf");\r
        System.out.println(">>> 1. Path.of(varargs) [Java 11+] : " + p1);\r
\r
        // 2. Legacy Java 7 Utility Class: Paths.get(...) [STILL COMMON]:\r
        Path p2 = Paths.get("data", "reports", "annual_tax_2026.csv");\r
        System.out.println(">>> 2. Paths.get(varargs) [Java 7]  : " + p2);\r
\r
        // 3. Creating Path from URI (Uniform Resource Identifier):\r
        URI fileUri = URI.create("file:///C:/coderaccotax/students.json");\r
        Path p3 = Path.of(fileUri);\r
        System.out.println(">>> 3. Path.of(URI)                 : " + p3);\r
\r
        System.out.println("\\n>>> WHY Path.of() IS PREFERRED OVER Paths.get():");\r
        System.out.println("  1. In Java 11, static factory methods were added directly to the 'Path' interface.");\r
        System.out.println("  2. 'Path.of()' eliminates the need for the redundant companion helper class 'Paths'.");\r
        System.out.println("  3. Both methods are 100% equivalent under the hood.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 3: Creating Path Instances\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PATH FACTORIES:\r
   - Modern (Java 11+): 'Path.of("folder", "sub", "file.txt")'.\r
   - Legacy (Java 7)  : 'Paths.get("folder", "sub", "file.txt")'.\r
   - URI Factory      : 'Path.of(URI.create("file:///C:/app/log.txt"))'.\r
   - Prefer 'Path.of()' for all modern Java development.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:`What is the difference between 'Path.of("data.txt")' and 'Paths.get("data.txt")' in modern Java?`,shortAnswer:"'Path.of()' was introduced in Java 11 as a static factory directly on the 'Path' interface, following modern Java API design. 'Paths.get()' was the Java 7 approach requiring the separate utility class 'Paths'. Under the hood, 'Paths.get()' simply delegates to 'Path.of()', making 'Path.of()' the cleaner and preferred modern standard.",explanation:"Mirrors the modernization of List.of(), Set.of(), and Map.of() in Java 9+.",hint:"Path.of() is the modern Java 11+ factory directly on the interface, eliminating the companion Paths class.",level:"Beginner",codeExample:'Path p = Path.of("src", "App.java"); // Modern Java 11+'}];function P(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Path Factories"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Path Instances: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Path.of()"})," (Java 11+) & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Paths.get()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct filesystem locators: comparing modern Java 11+ ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Path.of()"})," varargs factories with legacy ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Paths.get()"})," and URI resolution."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"CreatingPathInstancesFactoryDemo.java",highlightLines:[7,10,16,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Path Factories FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 005_004 Topic 3: Creating Path Instances",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic3_creating_path_instances_note.txt"})}),e.jsx(r,{note:"Always pass folder names as separate vararg arguments: 'Path.of('data', 'reports', 'tax.csv')'! This guarantees correct operating system slashes on both Windows and Linux! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 005_004: Modern Java NIO.2\r
 * Topic 4: Path Manipulation Methods: normalize(), resolve(), relativize(), toAbsolutePath()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nio;\r
\r
import java.nio.file.Path;\r
\r
public class PathManipulationMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: Path MANIPULATION METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Path rawPath = Path.of("projects", "accotax", "..", "barrackpore", "students", "roster.csv");\r
\r
        // 1. Basic Path Components:\r
        System.out.println(">>> 1. Path Components:");\r
        System.out.println("  Raw Path        : " + rawPath);\r
        System.out.println("  getFileName()   : " + rawPath.getFileName());\r
        System.out.println("  getParent()     : " + rawPath.getParent());\r
        System.out.println("  getNameCount()  : " + rawPath.getNameCount());\r
        System.out.println("  getName(0)      : " + rawPath.getName(0));\r
\r
        // 2. normalize() -> Cleans redundant elements like '.' and '..':\r
        Path cleanPath = rawPath.normalize();\r
        System.out.println("\\n>>> 2. normalize() (Eliminates '..' and '.'):");\r
        System.out.println("  Cleaned Path    : " + cleanPath);\r
\r
        // 3. toAbsolutePath() -> Converts relative path to full OS absolute path:\r
        System.out.println("\\n>>> 3. toAbsolutePath():");\r
        System.out.println("  Absolute Path   : " + cleanPath.toAbsolutePath());\r
\r
        // 4. resolve() -> Joining paths (like path concatenation):\r
        Path baseDir = Path.of("var", "data");\r
        Path childFile = baseDir.resolve("reports/audit.json");\r
        System.out.println("\\n>>> 4. resolve() (Joining paths):");\r
        System.out.println("  base.resolve()  : " + childFile);\r
\r
        // 5. relativize() -> Finding relative navigation between two paths:\r
        Path p1 = Path.of("var", "data", "reports");\r
        Path p2 = Path.of("var", "logs", "app.log");\r
        Path relativeNav = p1.relativize(p2);\r
        System.out.println("\\n>>> 5. relativize() (How to get from p1 to p2):");\r
        System.out.println("  p1.relativize(p2): " + relativeNav);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_004: Modern Java NIO.2\r
Topic 4: Path Manipulation Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE PATH METHODS:\r
   - 'getFileName()'     : Target file or directory name.\r
   - 'getParent()'        : Parent directory path.\r
   - 'normalize()'        : Removes '.' and '..' redundant elements.\r
   - 'toAbsolutePath()'   : Converts to fully qualified filesystem path.\r
   - 'resolve(child)'     : Concatenates child path to base.\r
   - 'relativize(target)' : Computes relative path from this to target.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What is the difference between 'Path.resolve()' and 'Path.relativize()' in Java NIO.2?",shortAnswer:"'Path.resolve(other)' joins or concatenates a child path onto a base directory path (equivalent to combining paths with a separator). 'Path.relativize(other)' computes the relative navigation path required to move from the base path to the target path (using '..' parent traversals).",explanation:"Both operations are purely mathematical string manipulations and execute without disk I/O.",hint:"resolve() combines paths together; relativize() calculates the navigation steps between two paths.",level:"Intermediate",codeExample:'Path base = Path.of("a"); Path full = base.resolve("b/c.txt"); // a/b/c.txt'}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Path Arithmetic"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Path Manipulation Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"normalize()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"resolve()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"relativize()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master pure path arithmetic: cleaning redundant dot-dot references with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"normalize()"}),", concatenating child locators with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"resolve()"}),", and calculating relative navigation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"PathManipulationMethodsDemo.java",highlightLines:[7,10,15,16,21,22,27,32,33,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Path Manipulation FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 005_004 Topic 4: Path Manipulation Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_004_topic4_path_manipulation_methods_note.txt"})}),e.jsx(r,{note:"Never concatenate path strings using '+' or slashes! Always use 'baseDir.resolve('subfolder/file.txt')'! It guarantees correct slash formatting on every operating system! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{O as T,T as a,w as b,A as c,C as d};
