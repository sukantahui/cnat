import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as t,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 5: BufferedWriter: Buffered Text Output & Platform-Independent newLine()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedWriter;\r
import java.io.StringWriter;\r
import java.io.IOException;\r
\r
public class BufferedWriterNewLineContractDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: BufferedWriter & newLine() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StringWriter memoryBuffer = new StringWriter();\r
\r
        // 1. BufferedWriter Output Pipeline:\r
        try (BufferedWriter bw = new BufferedWriter(memoryBuffer)) {\r
            bw.write("Header: Barrackpore Educational Services");\r
            bw.newLine(); // Writes system-appropriate line separator ('\r
' on Windows, '\r
' on Linux)\r
\r
            bw.write("Course: Java Core & Enterprise Backend Masterclass");\r
            bw.newLine();\r
\r
            bw.write("Trainees: Swadeep Paul, Tuhina Das, Abhronila Das");\r
            bw.newLine();\r
\r
            bw.flush(); // Flushes internal 8KB buffer into the underlying writer\r
        }\r
\r
        System.out.println(">>> Formatted BufferedWriter Output:");\r
        System.out.println(memoryBuffer.toString());\r
\r
        System.out.println(">>> WHY bw.newLine() IS CRITICAL:");\r
        System.out.println("  1. Hardcoding '\\\\n' breaks on Windows tools like Notepad (prior to modern updates).");\r
        System.out.println("  2. 'bw.newLine()' queries 'System.lineSeparator()' dynamically for 100% OS portability.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 5: BufferedWriter & newLine()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUFFEREDWRITER BENEFITS:\r
   - Buffers character writes in 8KB memory chunks.\r
   - 'bw.newLine()' inserts OS-specific line separator ('System.lineSeparator()').\r
   - 'bw.flush()' pushes pending characters to destination.\r
   - Ideal for generating massive CSV and log exports.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why should developers use 'BufferedWriter.newLine()' instead of hardcoding '\\\\n' when writing text files?",shortAnswer:"'BufferedWriter.newLine()' inserts the platform-specific line separator determined by the underlying operating system ('\\r\\n' on Windows, '\\n' on Linux/macOS) by querying 'System.lineSeparator()'. Hardcoding '\\n' creates non-standard line endings on Windows systems.",explanation:"Ensures generated reports, CSVs, and logs open cleanly across all operating systems.",hint:"Inserts the OS-specific line separator ('\\r\\n' on Windows vs '\\n' on Linux) dynamically.",level:"Beginner",codeExample:'bw.write("Hello"); bw.newLine(); // Platform-independent line break'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Buffered Writing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"BufferedWriter"}),": Writing Buffered Text & Platform-Independent ",e.jsx("code",{className:"text-sky-400 font-mono",children:"newLine()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Generate cross-platform text files: using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"BufferedWriter"})," to batch disk writes and calling ",e.jsx("code",{className:"text-sky-300 font-mono",children:"newLine()"})," for seamless OS line break portability."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:i,title:"BufferedWriterNewLineContractDemo.java",highlightLines:[7,10,19,20,21,23,24,26,27,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"BufferedWriter FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:o,title:"Module 005_003 Topic 5: BufferedWriter & newLine()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic5_buffered_writer_note.txt"})}),e.jsx(a,{note:"Never hardcode '\\r\\n' or '\\n' when writing files! Always use 'bw.newLine()' so your text files look clean whether opened on Windows, macOS, or Linux! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 6: java.io.PrintWriter: Versatile Formatted Text Output (print, println, printf)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.PrintWriter;\r
import java.io.StringWriter;\r
\r
public class PrintWriterFormattedOutputDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: java.io.PrintWriter FORMATTED OUTPUT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StringWriter buffer = new StringWriter();\r
\r
        // 1. PrintWriter formatted output:\r
        try (PrintWriter pw = new PrintWriter(buffer)) {\r
            pw.println("=========================================================");\r
            pw.println("  ACCOTAX FINANCIAL REPORT - BARRACKPORE HUB");\r
            pw.println("=========================================================");\r
\r
            // Formatted columns with printf():\r
            pw.printf("%-10s | %-18s | %10s | %8s%n", "ROLL", "STUDENT NAME", "FEE (INR)", "STATUS");\r
            pw.println("-----------+--------------------+------------+---------");\r
            pw.printf("%-10s | %-18s | %10.2f | %8s%n", "STU_101", "Swadeep Paul", 8500.50, "PAID");\r
            pw.printf("%-10s | %-18s | %10.2f | %8s%n", "STU_102", "Tuhina Das", 9200.00, "PAID");\r
            pw.printf("%-10s | %-18s | %10.2f | %8s%n", "STU_103", "Abhronila Das", 8500.00, "PENDING");\r
            pw.println("=========================================================");\r
        }\r
\r
        System.out.println(">>> Formatted Report from PrintWriter:");\r
        System.out.println(buffer.toString());\r
\r
        System.out.println("\\n>>> WHY PrintWriter IS THE MOST POPULAR FORMATTER:");\r
        System.out.println("  1. Supports all primitive types via print() and println().");\r
        System.out.println("  2. Full C-style format strings via printf() and format().");\r
        System.out.println("  3. Optional auto-flush feature when writing newlines.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 6: PrintWriter Formatted Output\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRINTWRITER CAPABILITIES:\r
   - 'print()', 'println()' for all data types.\r
   - 'printf("%-10s %d", name, val)' for aligned tabular reports.\r
   - Can wrap Files, Writers, or OutputStreams.\r
   - Auto-flush constructor: 'new PrintWriter(out, true)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What capabilities make 'java.io.PrintWriter' the most popular character stream writer for report and log generation?",shortAnswer:"1. It provides overloaded 'print()' and 'println()' for all primitive types and Objects (calling String.valueOf()). 2. It supports rich C-style tabular formatting via 'printf()' and 'format()'. 3. It can be constructed with an 'autoFlush' boolean flag that automatically flushes buffers on every println/printf call. 4. It does not throw checked IOExceptions.",explanation:"PrintWriter is the foundation behind ServletResponse.getWriter() in enterprise Java web apps.",hint:"print/println for primitives, printf formatting, auto-flush support, and no checked IOExceptions.",level:"Beginner",codeExample:'PrintWriter pw = new PrintWriter(file, StandardCharsets.UTF_8); pw.printf("%-10s: %d", name, score);'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Formatted Output"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.io.PrintWriter"}),": Versatile Formatted Text Output (",e.jsx("code",{className:"text-sky-400 font-mono",children:"printf"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"println"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build tabular enterprise reports: formatting text, numbers, and currency using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"PrintWriter.printf()"})," with aligned columnar specifiers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"PrintWriterFormattedOutputDemo.java",highlightLines:[7,10,16,17,18,22,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"PrintWriter FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:d,title:"Module 005_003 Topic 6: PrintWriter Formatted Output",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic6_print_writer_note.txt"})}),e.jsx(a,{note:"PrintWriter is exactly like System.out (which is a PrintStream)! Whenever you need to write formatted tables or reports to a file or string, reach for PrintWriter! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 7: Why PrintWriter Does NOT Throw IOException: The checkError() Protocol\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.PrintWriter;\r
import java.io.StringWriter;\r
\r
public class PrintWriterCheckErrorProtocolDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: PrintWriter checkError() PROTOCOL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StringWriter memorySink = new StringWriter();\r
\r
        // Notice that PrintWriter methods DO NOT declare 'throws IOException'!\r
        PrintWriter pw = new PrintWriter(memorySink);\r
\r
        pw.println("Transaction 1: Sukanta Hui Fee Deposit ₹10,000");\r
        pw.println("Transaction 2: Swadeep Paul Admission ₹8,500");\r
\r
        // How to check for I/O errors when no exception is thrown:\r
        boolean errorOccurred = pw.checkError(); // Flushes stream AND returns boolean error state!\r
\r
        System.out.println(">>> 1. Checking Error State with pw.checkError():");\r
        System.out.println("  pw.checkError() : " + errorOccurred + " (Stream healthy!)");\r
\r
        pw.close();\r
\r
        // Attempting to write after close does NOT throw exception, but sets error state:\r
        pw.println("Transaction 3: Invalid post-close write!");\r
        boolean errorAfterClose = pw.checkError();\r
\r
        System.out.println("\\n>>> 2. Writing After Close:");\r
        System.out.println("  pw.checkError() after close : " + errorAfterClose + " (Error flag set to true!)");\r
\r
        System.out.println("\\n>>> DESIGN PHILOSOPHY OF PrintWriter:");\r
        System.out.println("  - Swallows raw IOExceptions to make printing code clean and concise without 50 try-catch blocks.");\r
        System.out.println("  - Sets an internal boolean error flag.");\r
        System.out.println("  - Programmers verify I/O success using 'pw.checkError()'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 7: PrintWriter checkError() Protocol\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PRINTWRITER ERROR DESIGN:\r
   - 'print()', 'println()', 'printf()' DO NOT throw 'IOException'.\r
   - Eliminates try-catch boilerplate.\r
   - Internal boolean error flag is set upon failure.\r
   - Call 'pw.checkError()' to flush and verify stream health.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why do methods on 'java.io.PrintWriter' (like print and println) NOT declare 'throws IOException', and how do you detect errors?",shortAnswer:"PrintWriter was specifically designed for convenient, clutter-free printing without requiring try-catch blocks around every single print statement. Instead of throwing checked IOExceptions, PrintWriter catches them internally and sets an internal error flag. Developers verify stream health by calling 'pw.checkError()', which flushes the stream and returns true if any error occurred.",explanation:"Same error model used by System.out (java.io.PrintStream).",hint:"Swallows checked exceptions to eliminate boilerplate; call checkError() to verify health.",level:"Intermediate",codeExample:'pw.println("text"); if (pw.checkError()) { /* handle error */ }'}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Error Protocol"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"PrintWriter"})," Does NOT Throw ",e.jsx("code",{className:"text-rose-400 font-mono",children:"IOException"}),": The ",e.jsx("code",{className:"text-sky-400 font-mono",children:"checkError()"})," Protocol"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand exception-free printing architecture: learning why PrintWriter catches I/O exceptions internally and using ",e.jsx("code",{className:"text-sky-300 font-mono",children:"checkError()"})," for diagnostic health verification."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:m,title:"PrintWriterCheckErrorProtocolDemo.java",highlightLines:[7,10,16,17,21,22,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"checkError() FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:f,title:"Module 005_003 Topic 7: PrintWriter checkError Protocol",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic7_print_writer_check_error_note.txt"})}),e.jsx(a,{note:"If PrintWriter threw IOException on every single line, printing a 10-line table would require 10 try-catch blocks! That's why Java designed PrintWriter to swallow the exception and let you call 'pw.checkError()' once at the end! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 8: The java.util.Scanner Class Revisited: Parsing Delimited Primitives\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.StringReader;\r
import java.util.Locale;\r
import java.util.Scanner;\r
\r
public class ScannerPrimitiveParsingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: java.util.Scanner PARSING PRIMITIVES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String studentCsvData =\r
                "Swadeep 85.50 101 true\\n" +\r
                "Tuhina 92.00 102 true\\n" +\r
                "Abhronila 89.25 103 false";\r
\r
        System.out.println(">>> Parsing Heterogeneous Primitives with Scanner:");\r
        try (Scanner scanner = new Scanner(new StringReader(studentCsvData))) {\r
            scanner.useLocale(Locale.US); // Ensures decimal points are '.'\r
\r
            while (scanner.hasNext()) {\r
                String name = scanner.next();\r
                double marks = scanner.nextDouble();\r
                int roll = scanner.nextInt();\r
                boolean feePaid = scanner.nextBoolean();\r
\r
                System.out.printf("  Trainee: %-10s | Marks: %5.2f | Roll: %d | Fee Paid: %b%n",\r
                        name, marks, roll, feePaid);\r
            }\r
        }\r
\r
        System.out.println("\\n>>> SCANNER CAPABILITIES:");\r
        System.out.println("  1. Tokenizes whitespace-delimited strings automatically.");\r
        System.out.println("  2. Built-in type coercion: nextInt(), nextDouble(), nextBoolean(), nextLong().");\r
        System.out.println("  3. Regex delimiter support via 'scanner.useDelimiter(...)'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 8: java.util.Scanner Parsing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCANNER ADVANTAGES:\r
   - Built-in type conversion: 'nextInt()', 'nextDouble()', 'nextBoolean()'.\r
   - Automatic whitespace tokenization.\r
   - Custom delimiters: 'scanner.useDelimiter(",")'.\r
   - Slower than BufferedReader due to regex overhead, but convenient for primitives.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the primary strength of 'java.util.Scanner' compared to 'BufferedReader' when processing file input?",shortAnswer:"'Scanner' has built-in tokenization and primitive parsing ('nextInt()', 'nextDouble()', 'nextBoolean()'). It automatically breaks input by whitespace (or custom regex delimiters) and parses types directly without requiring manual 'String.split()' and 'Integer.parseInt()' calls.",explanation:"Ideal for small scripts and competitive programming test case parsing.",hint:"Direct parsing of primitives (nextInt, nextDouble) and custom regex tokenization.",level:"Beginner",codeExample:"Scanner s = new Scanner(file); int id = s.nextInt(); double score = s.nextDouble();"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Token Parser"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Scanner"})," Class Revisited: Parsing Tokens & Primitives"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Simplify structured data ingestion: extracting primitive data types and custom regex-delimited tokens without manual string parsing boilerplate."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:g,title:"ScannerPrimitiveParsingDemo.java",highlightLines:[7,10,19,20,23,24,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Scanner Parsing FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:S,title:"Module 005_003 Topic 8: Scanner Parsing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic8_scanner_parsing_note.txt"})}),e.jsx(a,{note:"Use Scanner when you have mixed data types like 'Swadeep 85.50 101' in a single line! It saves you from calling split() and Double.parseDouble() manually! — Sukanta Hui"})]})}const W=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),w=`/**\r
 * Java Core Tutorial - Module 005_003: Buffered Streams, BufferedReader & PrintWriter\r
 * Topic 9: In-Depth Benchmark: BufferedReader vs Scanner (Performance & Throughput)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.io;\r
\r
import java.io.BufferedReader;\r
import java.io.StringReader;\r
import java.util.Scanner;\r
\r
public class BufferedReaderVsScannerBenchmarkDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: BufferedReader vs Scanner BENCHMARK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Generate 50,000 lines in memory:\r
        StringBuilder sb = new StringBuilder();\r
        for (int i = 0; i < 50_000; i++) {\r
            sb.append("Trainee_").append(i).append(" Score_95 Barrackpore_Hub Active\\n");\r
        }\r
        String bigDataPayload = sb.toString();\r
\r
        // BENCHMARK 1: BufferedReader (Fast, synchronized 8KB buffer, no regex):\r
        long t1 = System.nanoTime();\r
        int brLines = 0;\r
        try (BufferedReader br = new BufferedReader(new StringReader(bigDataPayload))) {\r
            String line;\r
            while ((line = br.readLine()) != null) {\r
                brLines++;\r
            }\r
        }\r
        long brDuration = System.nanoTime() - t1;\r
\r
        // BENCHMARK 2: Scanner (Heavy regex pattern matcher, 1KB default buffer):\r
        long t2 = System.nanoTime();\r
        int scLines = 0;\r
        try (Scanner sc = new Scanner(new StringReader(bigDataPayload))) {\r
            while (sc.hasNextLine()) {\r
                String line = sc.nextLine();\r
                scLines++;\r
            }\r
        }\r
        long scDuration = System.nanoTime() - t2;\r
\r
        System.out.println(">>> 50,000 LINES BENCHMARK RESULTS:");\r
        System.out.printf("  - BufferedReader Duration : %7.2f ms (Processed %d lines)%n", brDuration / 1_000_000.0, brLines);\r
        System.out.printf("  - Scanner Duration        : %7.2f ms (Processed %d lines)%n", scDuration / 1_000_000.0, scLines);\r
        System.out.printf("  - BufferedReader Speedup  : ~%.1fx FASTER!%n", (double) scDuration / brDuration);\r
\r
        System.out.println("\\n>>> WHY BufferedReader IS DRAMATICALLY FASTER:");\r
        System.out.println("  1. Buffer Size: BufferedReader has an 8KB buffer (vs Scanner's 1KB buffer).");\r
        System.out.println("  2. Regex Engine: Scanner executes regular expression matches on every token check.");\r
        System.out.println("  3. Memory Footprint: Scanner allocates numerous Matcher and MatchResult objects.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_003: Buffered Streams & PrintWriter\r
Topic 9: BufferedReader vs Scanner Benchmark\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PERFORMANCE COMPARISON:\r
   - 'BufferedReader': 8KB buffer, pure char search, ~10x faster, thread-safe.\r
   - 'Scanner': 1KB buffer, regex pattern engine, parses primitives, slower.\r
   - Rule of Thumb: Use Scanner for small user console inputs; use BufferedReader for files and big data.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"Why is 'BufferedReader' consistently 5x to 20x faster than 'Scanner' for reading large text inputs?",shortAnswer:"1. Buffer Size: BufferedReader allocates an 8KB buffer (8192 chars) compared to Scanner's smaller 1KB buffer. 2. Zero Regex Overhead: BufferedReader performs simple character array boundary scans, whereas Scanner evaluates compiled regular expressions ('java.util.regex.Pattern') for every token and line delimiter. 3. Allocation: Scanner creates temporary Matcher objects in memory on every call.",explanation:"This is why competitive programmers and big data ETL engines universally use BufferedReader.",hint:"8KB vs 1KB buffer size, zero regex engine overhead, and minimal garbage collection allocation.",level:"Intermediate",codeExample:"// Competitive Programming Fast I/O: BufferedReader br = new BufferedReader(...);"}];function B(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Performance Benchmark"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["In-Depth Benchmark: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"BufferedReader"})," vs ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Scanner"})," Throughput"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Execute high-throughput benchmarks: comparing 8KB buffered character parsing against regex-driven Scanner tokenization for big data workloads and competitive programming."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:w,title:"BufferedReaderVsScannerBenchmarkDemo.java",highlightLines:[7,10,20,21,23,24,30,31,32,33,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Benchmark FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:k,title:"Module 005_003 Topic 9: Reader vs Scanner Benchmark",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_003_topic9_reader_vs_scanner_benchmark_note.txt"})}),e.jsx(a,{note:"In competitive programming or when parsing millions of banking rows, Scanner will give you 'Time Limit Exceeded (TLE)'! Always use BufferedReader for fast I/O! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"}));export{N as T,E as a,R as b,W as c,I as d};
