import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{C as o}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{F as l,P as d,T as c}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const f=`/**\r
 * StreamBufferingDemo.c\r
 * Demonstrates Standard I/O Streams (stdin, stdout, stderr),\r
 * Stream Buffering Modes (_IOFBF, _IOLBF, _IONBF), and fflush().\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <unistd.h>\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - STANDARD STREAMS & BUFFERING LAB   \\n");\r
    printf("========================================================\\n\\n");\r
\r
    // 1. Standard Streams Overview\r
    printf("--- 1. STANDARD STREAM IDENTIFIERS ---\\n");\r
    printf("  Standard Input  (stdin)  : File Descriptor %d\\n", fileno(stdin));\r
    printf("  Standard Output (stdout) : File Descriptor %d\\n", fileno(stdout));\r
    printf("  Standard Error  (stderr) : File Descriptor %d (Always Unbuffered)\\n\\n", fileno(stderr));\r
\r
    // 2. Demonstrating stderr vs stdout behavior\r
    // stderr is unbuffered: printed immediately even without a newline!\r
    fprintf(stderr, "  [stderr Immediate Notice] This message bypasses stdout buffer.\\n");\r
    \r
    // 3. Demonstrating stdout buffering and fflush()\r
    printf("--- 2. STREAM FLUSHING WITH fflush() ---\\n");\r
    printf("  Simulating task progress: ");\r
    \r
    // Without a newline '\\n', stdout waits in the buffer unless flushed explicitly\r
    for (int i = 1; i <= 3; i++) {\r
        printf(". ");\r
        fflush(stdout); // Force immediate flush to terminal screen!\r
    }\r
    printf(" [DONE]\\n\\n");\r
\r
    // 4. Changing Buffering Mode using setvbuf()\r
    printf("--- 3. CUSTOM BUFFERING CONFIGURATION WITH setvbuf() ---\\n");\r
    char custom_buffer[1024];\r
    \r
    // Configure stdout to use our custom full buffer\r
    if (setvbuf(stdout, custom_buffer, _IOFBF, sizeof(custom_buffer)) == 0) {\r
        printf("  stdout switched to Full Buffering (_IOFBF) with 1024-byte custom buffer.\\n");\r
        // Explicitly flush before exit so all buffered text appears\r
        fflush(stdout);\r
    }\r
\r
    // Reset back to line buffered for clean exit\r
    setvbuf(stdout, NULL, _IOLBF, 0);\r
\r
    printf("\\n  Stream demonstration completed successfully.\\n");\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,p=`/**\r
 * CustomBufferDemo.c\r
 * Demonstrates stream buffer reconfiguration using setvbuf(),\r
 * comparing Full Buffering (_IOFBF), Line Buffering (_IOLBF),\r
 * and Unbuffered (_IONBF) modes with custom user memory blocks.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
#define CUSTOM_BUF_SIZE 512\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("     CODER & ACCOTAX - CUSTOM BUFFER TUNING LAB         \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *log_filename = "custom_buffer_test.log";\r
    char user_buffer[CUSTOM_BUF_SIZE];\r
\r
    // Open file stream for writing\r
    FILE *fp = fopen(log_filename, "w");\r
    if (fp == NULL) {\r
        perror("Error opening log file");\r
        return 1;\r
    }\r
\r
    printf("--- 1. ASSIGNING CUSTOM USER BUFFER (_IOFBF) ---\\n");\r
    // Attach our own 512-byte buffer with Full Buffering\r
    if (setvbuf(fp, user_buffer, _IOFBF, sizeof(user_buffer)) == 0) {\r
        printf("  [SUCCESS] Attached custom %d-byte buffer to stream.\\n", CUSTOM_BUF_SIZE);\r
    } else {\r
        printf("  [FAILED] Could not set custom buffer.\\n");\r
    }\r
\r
    // Write some lines. Because it's _IOFBF, data stays in user_buffer until 512 bytes are filled or flushed!\r
    fprintf(fp, "[INFO] Server started at Barrackpore Lab.\\n");\r
    fprintf(fp, "[INFO] Student Swadeep connected.\\n");\r
    fprintf(fp, "[INFO] Student Tuhina connected.\\n");\r
    printf("  Wrote 3 log records (currently residing inside RAM buffer).\\n");\r
\r
    // Manually force the buffer to commit to disk\r
    fflush(fp);\r
    printf("  [fflush] Flushed RAM buffer contents directly to disk.\\n\\n");\r
\r
    // Reconfigure to Unbuffered (_IONBF)\r
    printf("--- 2. SWITCHING TO UNBUFFERED MODE (_IONBF) ---\\n");\r
    setvbuf(fp, NULL, _IONBF, 0);\r
    fprintf(fp, "[CRITICAL] Immediate emergency alert: Disk threshold reached!\\n");\r
    printf("  [UNBUFFERED] Message written immediately to physical file without caching.\\n\\n");\r
\r
    fclose(fp);\r
    fp = NULL;\r
\r
    // Read back and display file contents\r
    printf("--- 3. VERIFYING COMMITTED LOG FILE CONTENTS ---\\n");\r
    fp = fopen(log_filename, "r");\r
    if (fp != NULL) {\r
        char line[128];\r
        while (fgets(line, sizeof(line), fp) != NULL) {\r
            printf("    > %s", line);\r
        }\r
        fclose(fp);\r
    }\r
\r
    // Clean up temporary log\r
    remove(log_filename);\r
    printf("\\n  Cleaned up temporary log file '%s'.\\n", log_filename);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,h=`/**\r
 * TerminalProgressDemo.c\r
 * Demonstrates real-time responsive CLI progress indication,\r
 * showing why fflush(stdout) is essential when outputting without a newline '\\n'.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
#ifdef _WIN32\r
#include <windows.h>\r
#define SLEEP_MS(ms) Sleep(ms)\r
#else\r
#include <unistd.h>\r
#define SLEEP_MS(ms) usleep((ms) * 1000)\r
#endif\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - REAL-TIME TERMINAL FLUSH LAB       \\n");\r
    printf("========================================================\\n\\n");\r
\r
    printf("--- 1. SIMULATING INDUSTRIAL FILE BACKUP ---\\n");\r
    printf("  Target: /data/students_barrackpore_backup.db\\n");\r
    printf("  Progress: ");\r
\r
    // Without '\\n', line-buffered stdout will NOT print to terminal immediately\r
    // unless fflush(stdout) is invoked on every iteration!\r
    const int total_steps = 10;\r
    for (int i = 1; i <= total_steps; i++) {\r
        int percentage = i * 10;\r
        \r
        // Print carriage return '\\r' to update the same line in place\r
        printf("\\r  [Progress: %3d%%] [", percentage);\r
        for (int b = 0; b < total_steps; b++) {\r
            if (b < i) printf("#");\r
            else printf(" ");\r
        }\r
        printf("] (%d/%d blocks)", i, total_steps);\r
\r
        // FORCE stdout buffer to push bytes to terminal screen immediately\r
        fflush(stdout);\r
\r
        // Simulate work delay\r
        SLEEP_MS(50);\r
    }\r
\r
    printf("\\n\\n--- 2. STREAM FLUSHING CONCLUSION ---\\n");\r
    printf("  [SUCCESS] Backup completed. All stream buffers safely written.\\n");\r
    printf("  Tip: Always call fflush(stdout) when designing interactive CLI prompts!\\n");\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,u=[{question:"What is a Stream in C input/output?",answer:"A stream is a logical interface and abstraction provided by the C standard library that maps uniform sequential byte I/O operations across diverse physical devices (keyboards, terminals, disk files, network sockets, printers)."},{question:"What are the three predefined standard streams automatically opened for every C program?",answer:"The standard streams are: 1) 'stdin' (Standard Input, file descriptor 0, default keyboard), 2) 'stdout' (Standard Output, file descriptor 1, default terminal display), and 3) 'stderr' (Standard Error, file descriptor 2, default unbuffered terminal output)."},{question:"What are the three stream buffering modes defined in <stdio.h>?",answer:"1) Full Buffering ('_IOFBF'): Data is read/written in large blocks when the buffer is completely full. 2) Line Buffering ('_IOLBF'): Data is flushed whenever a newline ('\\n') character is output or buffer fills. 3) Unbuffered ('_IONBF'): Characters are transmitted directly to the device immediately without intermediate storage."},{question:"Why is stderr unbuffered (_IONBF) by default in C?",answer:"Because error messages, diagnostic warnings, and fatal abort notices must reach the console immediately, ensuring they are visible even if the program crashes in the very next instruction before a newline."},{question:"What does the function fflush(FILE *stream) do?",answer:"fflush() writes any unwritten buffered data in the output stream's user-space buffer directly to the underlying OS file or device. Passing NULL ('fflush(NULL)') flushes all open output streams."},{question:"Is calling fflush(stdin) standard C behavior for clearing input buffers?",answer:"No! The C standard explicitly states that calling fflush() on an input stream produces Undefined Behavior. To safely clear the input buffer, read characters until '\\n' or EOF using 'while((c = getchar()) != '\\n' && c != EOF);'."},{question:"How does setvbuf() allow custom stream buffering configuration?",answer:"The prototype is: 'int setvbuf(FILE *stream, char *buffer, int mode, size_t size);'. It allows the developer to supply a custom memory buffer and choose between _IOFBF, _IOLBF, or _IONBF before performing I/O operations."},{question:"What happens if setvbuf() is called after I/O operations have already begun on a stream?",answer:"Calling setvbuf() after I/O has started produces undefined behavior. It must be called immediately after opening the file or at the start of main() before any read/write calls."},{question:'Why does `printf("Loading...");` without a newline not appear immediately on the terminal?',answer:"Standard output ('stdout') connected to a terminal is Line-Buffered (_IOLBF). Without a '\\n' or an explicit 'fflush(stdout);', the text remains trapped in the output buffer."},{question:"What is the difference between Text Streams and Binary Streams in C?",answer:"In Text streams, newline characters ('\\n') may be translated to/from platform-specific line endings (e.g. CRLF '\\r\\n' on Windows). Binary streams transfer exact raw bytes with zero translation or modification."},{question:"What are File Descriptors in POSIX/Linux systems?",answer:"File descriptors are low-level non-negative integers (0 for stdin, 1 for stdout, 2 for stderr) assigned by the operating system kernel to identify open file tables."},{question:"How does the C FILE* pointer relate to the operating system's raw file descriptor?",answer:"A 'FILE*' is a high-level user-space data structure encapsulating the file descriptor, stream buffer pointer, buffer capacity, read/write offset, and error/EOF flags."},{question:"What function retrieves the integer file descriptor from a `FILE*` pointer?",answer:"The POSIX function 'fileno(FILE *stream)' returns the integer file descriptor associated with the stream."},{question:"What is I/O Redirection in command-line shells (e.g. `./app > output.txt 2> error.log`)?",answer:"The shell rebinds file descriptor 1 (stdout) to 'output.txt' and file descriptor 2 (stderr) to 'error.log' using system calls like dup2(), cleanly separating output from errors."},{question:"When stdout is redirected to a disk file, how does its buffering mode change automatically?",answer:"When connected to an interactive terminal, stdout is Line-Buffered (_IOLBF). When redirected to a regular disk file, it automatically switches to Full Buffering (_IOFBF, typically 4KB or 8KB) for optimal disk throughput."},{question:"What is the function of `setbuf(FILE *stream, char *buffer)`?",answer:"'setbuf(stream, buf)' is a simplified legacy wrapper around setvbuf(). If 'buf' is non-null, it enables full buffering with default size BUFSIZ; if 'buf' is NULL, it disables buffering (_IONBF)."},{question:"What is `BUFSIZ` in `<stdio.h>`?",answer:"'BUFSIZ' is a standard macro defining the implementation's default optimal buffer size for file stream operations (commonly 512, 1024, 4096, or 8192 bytes)."},{question:"Why does stream buffering dramatically improve performance for disk and network I/O?",answer:"System calls ('read' / 'write') and disk head seeks have high overhead. Buffering accumulates hundreds of individual byte operations into one single bulk block write, reducing system calls by orders of magnitude."},{question:"What happens to stream buffers when `exit(0)` or `return 0` from `main()` executes?",answer:"Standard exit processing automatically flushes all open output stream buffers and cleanly closes all open file pointers."},{question:"What happens to stream buffers if a program crashes abruptly via `_Exit()` or `abort()` or a segmentation fault?",answer:"Unflushed buffered data in user-space RAM is lost permanently because low-level abnormal termination bypasses standard library buffer flushing."},{question:"How does local classroom debugging at Coder & AccoTax demonstrate stream buffering?",answer:`In Sukanta Hui's lab, students write animation and progress-bar loops using 'printf(".")' without '\\n'. They observe the dots freezing until 'fflush(stdout)' is called, making the buffering concept crystal clear.`},{question:"Can `stderr` be redirected separately from `stdout` in the terminal?",answer:"Yes, using shell redirection syntax: `command > normal.txt 2> errors.txt` or combined with `command > all.txt 2>&1`."},{question:"What is `fwide(FILE *stream, int mode)` used for?",answer:"'fwide' queries or sets the stream orientation (byte-oriented for standard char I/O or wide-oriented for wchar_t Unicode I/O)."},{question:"Why is mixing wide-character I/O and byte-oriented I/O on the same stream prohibited?",answer:"Once a stream establishes its orientation (byte vs wide) on its first I/O call, mixing operations results in undefined behavior until the stream is closed and reopened."},{question:"What is the golden rule of terminal progress displays in C?",answer:"Whenever printing interactive status updates, prompts, or progress indicators without a newline '\\n', always immediately call `fflush(stdout);` to ensure instant visibility!"}],m=`================================================================================\r
CODER & ACCOTAX - C PROGRAMMING STUDY NOTE\r
MODULE 003_010 · TOPIC 0: STANDARD STREAMS & STREAM BUFFERING\r
Educator: Sukanta Hui (Barrackpore, Shyamnagar, West Bengal)\r
================================================================================\r
\r
1. THE THREE STANDARD I/O STREAMS\r
--------------------------------------------------------------------------------\r
Stream Name | File Descriptor | Default Device   | Default Buffering Mode\r
------------+-----------------+------------------+------------------------------\r
stdin       | 0 (STDIN_FILENO)| Keyboard         | Line-Buffered (_IOLBF)\r
stdout      | 1 (STDOUT_FILENO| Terminal Display | Line-Buffered / Full-Buffered\r
stderr      | 2 (STDERR_FILENO| Terminal Display | Unbuffered (_IONBF) - Instant!\r
\r
\r
2. THE THREE BUFFERING MODES (_IOFBF, _IOLBF, _IONBF)\r
--------------------------------------------------------------------------------\r
[A] _IOFBF (Full Buffering):\r
    - Flushes ONLY when buffer is completely filled (e.g. 4KB disk blocks).\r
    - Default for disk files and redirected stdout.\r
\r
[B] _IOLBF (Line Buffering):\r
    - Flushes whenever a newline '\\n' is printed or buffer fills.\r
    - Default for interactive terminal stdout.\r
\r
[C] _IONBF (No Buffering / Unbuffered):\r
    - Direct immediate output with zero buffering.\r
    - Default for stderr.\r
\r
\r
3. THE FFLUSH() FUNCTION\r
--------------------------------------------------------------------------------\r
    int fflush(FILE *stream);\r
    - Writes any unwritten buffered data to the destination device/file.\r
    - fflush(stdout): Ensures prompts and progress dots without '\\n' appear.\r
    - fflush(NULL)  : Flushes all open output streams.\r
    - WARNING: Calling fflush(stdin) is UNDEFINED BEHAVIOR in standard C!\r
\r
\r
4. CUSTOM BUFFERING CONFIGURATION WITH SETVBUF()\r
--------------------------------------------------------------------------------\r
    char my_buf[2048];\r
    setvbuf(fp, my_buf, _IOFBF, sizeof(my_buf));\r
    // Must be called BEFORE any read/write operations occur on stream.\r
\r
================================================================================\r
Coder & AccoTax Barrackpore · Systems Programming Mastery Series\r
================================================================================\r
`;function x(){const[t,i]=a.useState(0),r=[{id:"ex1",title:"1. Standard Streams & fflush()",file:f,filename:"StreamBufferingDemo.c",description:"Examines standard stream descriptors (stdin=0, stdout=1, stderr=2), demonstrates immediate unbuffered stderr output, and explains explicit flushing with fflush().",lineByLine:[{line:"fileno(stdin), fileno(stdout), fileno(stderr)",explanation:"Queries the low-level OS file descriptor numbers: 0 for keyboard input, 1 for screen output, and 2 for error alerts."},{line:'fprintf(stderr, "[stderr Immediate Notice]...")',explanation:"Writes directly to the standard error stream. Because stderr is unbuffered by default (_IONBF), text appears on screen immediately without waiting."},{line:'printf(". "); fflush(stdout);',explanation:"Prints a dot without a newline (\\n). Normally this would stay trapped in the RAM buffer, but fflush(stdout) forces the OS to paint it to the terminal instantly!"},{line:"setvbuf(stdout, custom_buffer, _IOFBF, 1024)",explanation:"Switches stdout from line-buffered to fully-buffered mode, using our custom 1024-byte RAM buffer before writing to the terminal."},{line:"setvbuf(stdout, NULL, _IOLBF, 0)",explanation:"Restores the default line-buffering mode for stdout before exiting so terminal behavior returns to normal."}],output:`========================================================
   CODER & ACCOTAX - STANDARD STREAMS & BUFFERING LAB   
========================================================

--- 1. STANDARD STREAM IDENTIFIERS ---
  Standard Input  (stdin)  : File Descriptor 0
  Standard Output (stdout) : File Descriptor 1
  Standard Error  (stderr) : File Descriptor 2 (Always Unbuffered)

  [stderr Immediate Notice] This message bypasses stdout buffer.
--- 2. STREAM FLUSHING WITH fflush() ---
  Simulating task progress: . . .  [DONE]

--- 3. CUSTOM BUFFERING CONFIGURATION WITH setvbuf() ---
  stdout switched to Full Buffering (_IOFBF) with 1024-byte custom buffer.

  Stream demonstration completed successfully.
========================================================`},{id:"ex2",title:"2. Custom Buffer Tuning (setvbuf)",file:p,filename:"CustomBufferDemo.c",description:"Demonstrates allocating a dedicated 512-byte user buffer with setvbuf(), switching between Full Buffering (_IOFBF) and Unbuffered (_IONBF) modes, and flushing pending data.",lineByLine:[{line:"char user_buffer[512];",explanation:"Allocates a 512-byte memory block in RAM that will temporarily hold file data before sending it to the physical storage disk."},{line:"setvbuf(fp, user_buffer, _IOFBF, sizeof(user_buffer))",explanation:"Tells the C runtime to use our 512-byte array as a Full Buffer (_IOFBF). Writes will only touch disk when all 512 bytes are full or when flushed."},{line:'fprintf(fp, "[INFO] Server started...");',explanation:"Writes log strings into the RAM buffer. The physical hard drive is NOT touched yet, keeping CPU performance extremely high."},{line:"fflush(fp)",explanation:"Forces all pending log lines sitting inside user_buffer to be committed immediately to the physical disk."},{line:"setvbuf(fp, NULL, _IONBF, 0)",explanation:"Switches the stream to Unbuffered mode (_IONBF). Any subsequent fprintf calls write directly to disk with zero buffering lag."}],output:`========================================================
     CODER & ACCOTAX - CUSTOM BUFFER TUNING LAB         
========================================================

--- 1. ASSIGNING CUSTOM USER BUFFER (_IOFBF) ---
  [SUCCESS] Attached custom 512-byte buffer to stream.
  Wrote 3 log records (currently residing inside RAM buffer).
  [fflush] Flushed RAM buffer contents directly to disk.

--- 2. SWITCHING TO UNBUFFERED MODE (_IONBF) ---
  [UNBUFFERED] Message written immediately to physical file without caching.

--- 3. VERIFYING COMMITTED LOG FILE CONTENTS ---
    > [INFO] Server started at Barrackpore Lab.
    > [INFO] Student Swadeep connected.
    > [INFO] Student Tuhina connected.
    > [CRITICAL] Immediate emergency alert: Disk threshold reached!

  Cleaned up temporary log file 'custom_buffer_test.log'.
========================================================`},{id:"ex3",title:"3. Real-Time CLI Progress (fflush)",file:h,filename:"TerminalProgressDemo.c",description:"Illustrates why fflush(stdout) is essential when building real-time interactive CLI counters or progress bars that output without trailing newline (\\n) characters.",lineByLine:[{line:'printf("\\r  [Progress: %3d%%] ...", percentage)',explanation:"Prints the carriage return character (\\r) which moves the cursor back to column 0 of the same line, allowing in-place animated updates."},{line:"fflush(stdout)",explanation:"The magic call! Since there is no newline (\\n), stdout would normally freeze the output in RAM. fflush forces the updated progress bar to the monitor immediately."},{line:"SLEEP_MS(50)",explanation:"Pauses for 50 milliseconds so human eyes can watch the smooth progression from 0% to 100%."}],output:`========================================================
   CODER & ACCOTAX - REAL-TIME TERMINAL FLUSH LAB       
========================================================

--- 1. SIMULATING INDUSTRIAL FILE BACKUP ---
  Target: /data/students_barrackpore_backup.db
  [Progress: 100%] [##########] (10/10 blocks)

--- 2. STREAM FLUSHING CONCLUSION ---
  [SUCCESS] Backup completed. All stream buffers safely written.
  Tip: Always call fflush(stdout) when designing interactive CLI prompts!
========================================================`}];return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_010 · Topic 0"}),e.jsx("span",{className:"bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Stream Architecture"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Standard I/O Streams & Stream Buffering Mechanics"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Understand the logical stream abstraction in C: ",e.jsx("code",{children:"stdin"}),", ",e.jsx("code",{children:"stdout"}),", and ",e.jsx("code",{children:"stderr"}),". Master the three buffering modes (Full, Line, and Unbuffered), stream flushing with ",e.jsx("code",{children:"fflush()"}),", and custom buffer tuning with ",e.jsx("code",{children:"setvbuf()"}),"."]})]}),e.jsxs("section",{className:"space-y-5 bg-gradient-to-br from-indigo-950/40 via-slate-800/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl p-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"In Very Simple Terms: How Streams and Buffers Work"}),e.jsx("p",{className:"text-indigo-300 text-xs md:text-sm font-medium",children:"The real-world analogy to understand C I/O in 2 minutes"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📬"})," The Postal Courier (Why Buffering?)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Writing to a physical hard drive is like sending a postal courier across town. If you called the courier for ",e.jsx("em",{children:"every single letter"})," you typed, your system would crawl to a halt. Instead, C collects characters in a small memory box (a ",e.jsx("strong",{children:"Buffer"}),") and sends the entire box in one fast trip!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-sky-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🚪"})," The Three Standard Doors"]}),e.jsxs("ul",{className:"text-slate-300 text-xs space-y-1 leading-relaxed",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-sky-300",children:"stdin:"})," The front door where keystrokes arrive from the keyboard."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-emerald-300",children:"stdout:"})," The normal display window that shows regular output."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-rose-300",children:"stderr:"})," The emergency red alarm that bypasses all waiting queues immediately!"]})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"⚡"})," The Flushing Switch (fflush)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Normally, ",e.jsx("code",{children:"stdout"})," waits for you to press Enter (",e.jsx("code",{children:"\\n"}),") before it appears on screen. If you are printing a loading bar without ",e.jsx("code",{children:"\\n"}),", call ",e.jsx("code",{children:"fflush(stdout)"})," to say: ",e.jsx("em",{children:`"Don't wait! Push whatever is in the box to the screen right now!"`})]})]})]}),e.jsx("div",{className:"bg-indigo-900/20 border border-indigo-500/20 rounded-xl p-3.5 text-xs text-indigo-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-2",children:e.jsxs("span",{children:["📌 ",e.jsx("strong",{children:"Golden Rule:"})," Error messages belong in ",e.jsx("code",{children:"stderr"})," (instant & crash-proof). Regular output belongs in ",e.jsx("code",{children:"stdout"}),". Never call ",e.jsx("code",{children:"fflush(stdin)"})," because standard C does not support flushing input!"]})})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Stream Buffering & Operating System Interfaces"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Direct physical disk and terminal I/O are among the slowest operations a computer performs. To prevent programs from spending millions of CPU cycles waiting for hardware devices, the C runtime introduces user-space ",e.jsx("strong",{children:"Stream Buffers"})," that batch multiple individual byte writes into bulk operating system transfers."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-indigo-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-indigo-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsxs("p",{children:["In our Barrackpore computer lab, Swadeep created a terminal progress counter using ",e.jsx("code",{children:'printf("Loading: %d%%", pct);'}),". He was puzzled why nothing appeared on the terminal until the loop finished 100%. Sukanta Hui explained that ",e.jsx("code",{children:"stdout"})," is Line-Buffered; without a newline (",e.jsx("code",{children:"\\n"}),"), the output remains trapped in the RAM buffer. Sukanta added ",e.jsx("code",{children:"fflush(stdout);"}),", and the progress counter updated smoothly on the terminal in real time!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Stream Buffering Pipeline"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"180",rx:"10",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"30",fill:"#a5b4fc",className:"font-bold text-xs",children:"C APPLICATION CODE"}),e.jsx("rect",{x:"15",y:"45",width:"190",height:"30",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"65",fill:"#e0e7ff",className:"font-mono text-xs",children:'printf("Text...");'}),e.jsx("rect",{x:"15",y:"85",width:"190",height:"30",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"105",fill:"#e0e7ff",className:"font-mono text-xs",children:'fprintf(stderr, "Err");'}),e.jsx("rect",{x:"15",y:"125",width:"190",height:"30",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"145",fill:"#e0e7ff",className:"font-mono text-xs",children:"fputs(str, fp);"})]}),e.jsx("text",{x:"280",y:"145",fill:"#64748b",className:"font-bold text-xl",children:"→"}),e.jsxs("g",{transform:"translate(320, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"270",height:"180",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"30",fill:"#6ee7b7",className:"font-bold text-xs",children:"C RUNTIME STREAM BUFFERS"}),e.jsx("rect",{x:"15",y:"45",width:"240",height:"35",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"25",y:"68",fill:"#d1fae5",className:"font-mono text-xs",children:"_IOLBF: Flushes on '\\n' / fflush"}),e.jsx("rect",{x:"15",y:"90",width:"240",height:"35",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"25",y:"113",fill:"#d1fae5",className:"font-mono text-xs",children:"_IOFBF: Flushes when 4KB full"}),e.jsx("rect",{x:"15",y:"135",width:"240",height:"35",fill:"#7f1d1d",rx:"4"}),e.jsx("text",{x:"25",y:"158",fill:"#fee2e2",className:"font-mono text-xs",children:"_IONBF: stderr (Unbuffered!)"})]}),e.jsx("text",{x:"610",y:"145",fill:"#64748b",className:"font-bold text-xl",children:"→"}),e.jsxs("g",{transform:"translate(650, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"210",height:"180",rx:"10",fill:"#3b0764",stroke:"#d946ef",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"30",fill:"#f5d0fe",className:"font-bold text-xs",children:"OS & HARDWARE DEVICE"}),e.jsx("rect",{x:"15",y:"45",width:"180",height:"35",fill:"#581c87",rx:"4"}),e.jsx("text",{x:"25",y:"68",fill:"#fae8ff",className:"font-mono text-xs",children:"write(1, buf, len)"}),e.jsx("rect",{x:"15",y:"90",width:"180",height:"35",fill:"#581c87",rx:"4"}),e.jsx("text",{x:"25",y:"113",fill:"#fae8ff",className:"font-mono text-xs",children:"Physical Disk Drive"}),e.jsx("rect",{x:"15",y:"135",width:"180",height:"35",fill:"#581c87",rx:"4"}),e.jsx("text",{x:"25",y:"158",fill:"#fae8ff",className:"font-mono text-xs",children:"Terminal Monitor"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: The Three Stream Modes"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-sm",children:"1. Full Buffering (_IOFBF)"}),e.jsx("p",{className:"text-slate-300",children:"Data is written to disk only when the internal 4KB/8KB buffer is completely full. Default for all disk file streams."})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-sm",children:"2. Line Buffering (_IOLBF)"}),e.jsxs("p",{className:"text-slate-300",children:["Data is flushed to the screen whenever a newline (",e.jsx("code",{children:"\\n"}),") is encountered or ",e.jsx("code",{children:"fflush()"})," is invoked. Default for ",e.jsx("code",{children:"stdout"}),"."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-300 text-sm",children:"3. Unbuffered (_IONBF)"}),e.jsxs("p",{className:"text-slate-300",children:["Every single byte is immediately pushed directly to the OS without delay. Default for ",e.jsx("code",{children:"stderr"})," so crash notices are never lost."]})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Stream Buffering Demonstrations"]}),e.jsx("p",{className:"text-slate-300 text-sm mt-1",children:"Explore 3 hands-on practical C programs with step-by-step line explanations and terminal output."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((n,s)=>e.jsx("button",{onClick:()=>i(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${t===s?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:n.title},n.id))})]}),e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/60 text-xs md:text-sm text-slate-300 flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"📋 Overview:"}),e.jsx("span",{children:r[t].description})]}),e.jsx(o,{fileModule:r[t].file,title:r[t].filename,editable:!1}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Plain-English Line-by-Line Code Breakdown:"]}),e.jsx("div",{className:"space-y-2",children:r[t].lineByLine.map((n,s)=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start gap-2 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80",children:[e.jsx("code",{className:"text-sky-300 font-mono text-[11px] sm:w-2/5 shrink-0 font-semibold bg-slate-900 px-2 py-1 rounded border border-slate-700/60",children:n.line}),e.jsx("span",{className:"text-slate-300 text-xs leading-relaxed",children:n.explanation})]},s))})]}),e.jsxs("div",{className:"rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-inner",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:r[t].output})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-rose-300",children:"Pitfall: fflush(stdin) Undefined Behavior"}),e.jsxs("p",{className:"text-slate-300",children:["Never use ",e.jsx("code",{children:"fflush(stdin);"})," to discard trailing input. The C standard defines ",e.jsx("code",{children:"fflush"})," strictly for output streams. Use a ",e.jsx("code",{children:"getchar()"})," loop instead!"]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-emerald-300",children:"Best Practice: Flush Interactive Prompts"}),e.jsxs("p",{className:"text-slate-300",children:["When prompting users without a newline (e.g. ",e.jsx("code",{children:'printf("Enter PIN: ");'}),"), always call ",e.jsx("code",{children:"fflush(stdout);"})," to guarantee immediate display across all terminal environments."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/60 p-5 rounded-2xl space-y-2 text-xs md:text-sm",children:[e.jsxs("h3",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["If your program outputs to the screen (Line Buffered), why does redirecting its output to a disk file (",e.jsx("code",{children:"./app > file.txt"}),") automatically convert the stream to Full Buffering (4KB)?"]})]}),e.jsx("section",{children:e.jsx(l,{title:"Module 003_010 Topic 0 FAQs: Standard Streams & Buffering",questions:u})}),e.jsx("section",{children:e.jsx(d,{content:m,title:"Module 003_010 Topic 0 Note: Standard Streams & Buffering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_010_topic0_note.txt"})}),e.jsx("section",{children:e.jsx(c,{note:"Always understand where your bytes are waiting! Stderr is immediate, stdout waits for newlines, and disk files wait for full 4KB buffer blocks. When in doubt on interactive CLIs, invoke fflush(stdout)! — Sukanta Hui"})})]})}const G=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * FileModesBasicsDemo.c\r
 * Demonstrates File Pointer (FILE*), fopen() mode behaviors,\r
 * Mandatory NULL checks, and clean stream closing with fclose().\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
int main(void) {\r
    const char *test_filename = "demo_file.txt";\r
\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - FILE MODES & FOPEN() MECHANICS     \\n");\r
    printf("========================================================\\n\\n");\r
\r
    // 1. Writing to a file in "w" mode (Creates or Overwrites)\r
    printf("--- 1. OPENING FILE IN WRITE MODE (\\"w\\") ---\\n");\r
    FILE *fp = fopen(test_filename, "w");\r
    \r
    // MANDATORY NULL CHECK\r
    if (fp == NULL) {\r
        perror("Error opening file for write");\r
        return 1;\r
    }\r
\r
    fprintf(fp, "Line 1: Initialized in write mode.\\n");\r
    fprintf(fp, "Line 2: Systems Programming at Barrackpore.\\n");\r
    fclose(fp);\r
    fp = NULL;\r
    printf("  Created and wrote 2 lines to '%s' successfully.\\n\\n", test_filename);\r
\r
    // 2. Appending to the file in "a" mode (Preserves existing data)\r
    printf("--- 2. OPENING FILE IN APPEND MODE (\\"a\\") ---\\n");\r
    fp = fopen(test_filename, "a");\r
    if (fp == NULL) {\r
        perror("Error opening file for append");\r
        return 1;\r
    }\r
\r
    fprintf(fp, "Line 3: Appended without truncating old records!\\n");\r
    fclose(fp);\r
    fp = NULL;\r
    printf("  Appended 1 line to '%s' successfully.\\n\\n", test_filename);\r
\r
    // 3. Reading the file back in "r" mode\r
    printf("--- 3. OPENING FILE IN READ MODE (\\"r\\") ---\\n");\r
    fp = fopen(test_filename, "r");\r
    if (fp == NULL) {\r
        perror("Error opening file for read");\r
        return 1;\r
    }\r
\r
    printf("  File Contents:\\n");\r
    char buffer[256];\r
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {\r
        printf("    > %s", buffer);\r
    }\r
    \r
    fclose(fp);\r
    fp = NULL;\r
\r
    // Clean up demo file\r
    remove(test_filename);\r
    printf("\\n  Demo file '%s' closed and cleaned up.\\n", test_filename);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,g=`/**\r
 * FileUpdateModesDemo.c\r
 * Demonstrates C file update modes ("r+", "w+", "a+"),\r
 * showing how to read and modify data within the same stream.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("    CODER & ACCOTAX - FILE UPDATE MODES LAB (\\"+\\")       \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *data_file = "update_modes_demo.dat";\r
\r
    // 1. Initial creation with "w+" (Write + Read, truncates existing)\r
    printf("--- 1. CREATING INITIAL FILE WITH \\"w+\\" MODE ---\\n");\r
    FILE *fp = fopen(data_file, "w+");\r
    if (fp == NULL) {\r
        perror("Failed to create file");\r
        return 1;\r
    }\r
\r
    // Write initial header and records\r
    fprintf(fp, "RECORD001:Swadeep:85\\n");\r
    fprintf(fp, "RECORD002:Tuhina:92\\n");\r
    fprintf(fp, "RECORD003:Debangshu:78\\n");\r
    printf("  Created file and wrote 3 initial student records.\\n");\r
\r
    // Rewind stream pointer back to beginning for reading\r
    rewind(fp);\r
    printf("\\n--- 2. READING BACK WITH SAME STREAM HANDLE ---\\n");\r
    char line[128];\r
    while (fgets(line, sizeof(line), fp) != NULL) {\r
        printf("    > %s", line);\r
    }\r
    fclose(fp);\r
\r
    // 2. Open in "r+" mode to modify existing record in place\r
    printf("\\n--- 3. MODIFYING RECORD IN PLACE WITH \\"r+\\" MODE ---\\n");\r
    fp = fopen(data_file, "r+");\r
    if (fp == NULL) {\r
        perror("Failed to open in r+ mode");\r
        return 1;\r
    }\r
\r
    // Seek directly to record 2 (Tuhina's marks update from 92 to 99)\r
    // RECORD001:Swadeep:85\\n is 20 bytes\r
    fseek(fp, 20, SEEK_SET);\r
    fprintf(fp, "RECORD002:Tuhina:99\\n"); // Overwrite line in place!\r
    printf("  Updated RECORD002 in-place without touching other records.\\n");\r
\r
    fclose(fp);\r
\r
    // 3. Open in "a+" mode to append new records while still being able to read\r
    printf("\\n--- 4. APPENDING WITH \\"a+\\" MODE ---\\n");\r
    fp = fopen(data_file, "a+");\r
    if (fp == NULL) {\r
        perror("Failed to open in a+ mode");\r
        return 1;\r
    }\r
\r
    fprintf(fp, "RECORD004:Abhronila:95\\n");\r
    printf("  Appended RECORD004 to end of file.\\n");\r
\r
    // In a+ mode, writes always jump to the end, but reads can rewind to start!\r
    rewind(fp);\r
    printf("\\n--- 5. FINAL FILE SNAPSHOT ---\\n");\r
    while (fgets(line, sizeof(line), fp) != NULL) {\r
        printf("    > %s", line);\r
    }\r
    fclose(fp);\r
\r
    // Clean up demo file\r
    remove(data_file);\r
    printf("\\n  Cleaned up temporary file '%s'.\\n", data_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,y=`/**\r
 * SafeFileOpenerDemo.c\r
 * Demonstrates defensive programming idioms for C file handling:\r
 * Safe fopen wrapper, mandatory NULL checking, error code logging,\r
 * and clean deterministic resource release.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <errno.h>\r
#include <string.h>\r
\r
/**\r
 * Defensive fopen helper that logs detailed diagnostic information\r
 * if the open operation fails.\r
 */\r
FILE *safe_fopen(const char *filepath, const char *mode) {\r
    if (filepath == NULL || mode == NULL) {\r
        fprintf(stderr, "[ERROR] Null filepath or mode passed to safe_fopen.\\n");\r
        return NULL;\r
    }\r
\r
    FILE *fp = fopen(filepath, mode);\r
    if (fp == NULL) {\r
        fprintf(stderr, "[ERROR] Failed to open '%s' in mode '%s'. Reason: %s (errno=%d)\\n",\r
                filepath, mode, strerror(errno), errno);\r
        return NULL;\r
    }\r
\r
    return fp;\r
}\r
\r
/**\r
 * Safe stream closer that resets pointer to NULL to prevent dangling file handles.\r
 */\r
void safe_fclose(FILE **fp_ptr) {\r
    if (fp_ptr != NULL && *fp_ptr != NULL) {\r
        fclose(*fp_ptr);\r
        *fp_ptr = NULL;\r
    }\r
}\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - SAFE FILE OPENER & ERROR LAB       \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *valid_file = "valid_sample.txt";\r
    const char *missing_file = "non_existent_file_xyz123.txt";\r
\r
    // 1. Attempting to open non-existent file in read mode\r
    printf("--- 1. TESTING CONTROLLED FAILURE (MISSING FILE) ---\\n");\r
    FILE *fp_missing = safe_fopen(missing_file, "r");\r
    if (fp_missing == NULL) {\r
        printf("  [HANDLED] Gracefully trapped missing file error without crash.\\n\\n");\r
    }\r
\r
    // 2. Creating and writing with defensive helpers\r
    printf("--- 2. CREATING FILE SAFELY ---\\n");\r
    FILE *fp_valid = safe_fopen(valid_file, "w");\r
    if (fp_valid != NULL) {\r
        fprintf(fp_valid, "Safe file handling demonstration in Barrackpore.\\n");\r
        printf("  Successfully wrote record to '%s'.\\n", valid_file);\r
        safe_fclose(&fp_valid);\r
        printf("  Stream safely closed. Pointer reset: fp_valid == %s\\n\\n",\r
               fp_valid == NULL ? "NULL" : "ACTIVE");\r
    }\r
\r
    // 3. Reading back safely\r
    printf("--- 3. READING CREATED FILE ---\\n");\r
    fp_valid = safe_fopen(valid_file, "r");\r
    if (fp_valid != NULL) {\r
        char buffer[128];\r
        if (fgets(buffer, sizeof(buffer), fp_valid) != NULL) {\r
            printf("  Read Content: \\"%s\\"\\n", buffer);\r
        }\r
        safe_fclose(&fp_valid);\r
    }\r
\r
    // Cleanup\r
    remove(valid_file);\r
    printf("  Cleaned up sample file '%s'.\\n", valid_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,w=[{question:"What is a `FILE*` pointer in standard C?",answer:"A 'FILE*' is an opaque pointer referencing a standard library internal structure (FILE) that tracks the open file's descriptor, stream buffer, buffer position, file cursor offset, and error/EOF status flags."},{question:"What is the function prototype of fopen() in <stdio.h>?",answer:"The prototype is: 'FILE *fopen(const char *filename, const char *mode);'. It opens the file specified by 'filename' in the given 'mode' and returns a valid 'FILE*' pointer, or NULL on failure."},{question:"What is the function prototype of fclose() in <stdio.h>?",answer:"The prototype is: 'int fclose(FILE *stream);'. It flushes any unwritten output buffer, closes the underlying operating system file descriptor, and releases internal buffer memory, returning 0 on success or EOF on error."},{question:"Why is verifying `if (fp == NULL)` mandatory immediately after fopen()?",answer:"If the file does not exist (in 'r' mode), permissions are denied, the disk is full, or the path is invalid, fopen() fails and returns NULL. Attempting to pass NULL to any file function causes an immediate segmentation fault."},{question:'What does opening a file in "w" (write) mode do if the file already exists?',answer:"In 'w' mode, if the file already exists, its contents are immediately truncated (erased) to 0 bytes. If it does not exist, a new empty file is created."},{question:'What does opening a file in "a" (append) mode do?',answer:"In 'a' mode, all write operations are forced to the end of the file, preserving existing contents. If the file does not exist, it creates a new empty file."},{question:'What happens if you open a non-existent file in "r" (read) mode?',answer:"fopen() fails and returns NULL. It does NOT create the file."},{question:'What is the difference between "r+", "w+", and "a+" update modes?',answer:"'r+' opens for read/write (file must exist). 'w+' creates an empty file for read/write (truncates if exists). 'a+' opens for reading and appending (creates if missing, writes always append to end)."},{question:`What is the meaning of the 'b' flag in file modes (e.g. "rb", "wb", "ab+")?`,answer:"The 'b' specifies Binary mode. On systems like Windows, binary mode suppresses automatic newline translations ('\\r\\n' to '\\n'), ensuring exact raw bytes are preserved."},{question:"Is the 'b' flag required on Linux and POSIX systems?",answer:"On Linux/UNIX systems, text and binary files are treated identically without translation, so 'b' is ignored. However, including 'b' is mandatory for cross-platform portability with Windows."},{question:"What does the function `perror(const char *s)` do?",answer:"'perror' prints the user-supplied prefix string followed by a colon and the human-readable description of the global 'errno' error code (e.g. 'No such file or directory' or 'Permission denied')."},{question:"What happens if a program opens files in a loop without ever calling fclose()?",answer:"It creates a File Descriptor Leak. The process will hit the operating system's open-file limit (e.g., 1024 open files) and all subsequent fopen() calls will fail."},{question:"What is `FOPEN_MAX` in `<stdio.h>`?",answer:"'FOPEN_MAX' is a standard macro defining the minimum number of files that an implementation guarantees can be open simultaneously (typically at least 8, often hundreds)."},{question:"What is `FILENAME_MAX` in `<stdio.h>`?",answer:"'FILENAME_MAX' is an integer constant representing the maximum character length guaranteed for file path strings on the system (e.g., 260 on Windows or 4096 on Linux)."},{question:"What does `remove(const char *filename)` do in C?",answer:"'remove()' deletes the specified file from the file system, returning 0 on success or non-zero on failure."},{question:"What does `rename(const char *oldname, const char *newname)` do in C?",answer:"'rename()' renames or moves a file from 'oldname' to 'newname' atomically on the file system."},{question:`What is the 'x' mode modifier introduced in C11 (e.g. "wx" or "w+x")?`,answer:"The 'x' modifier enables exclusive creation: fopen() fails if the file already exists, preventing accidental overwriting of existing files."},{question:"Why should you set `fp = NULL;` immediately after calling `fclose(fp)`?",answer:"To eliminate the dangling file pointer. Attempting to use a closed 'FILE*' pointer is undefined behavior."},{question:"How do you check if a file exists without modifying it in C?",answer:`Attempt to open it with 'FILE *fp = fopen(filename, "r");'. If 'fp != NULL', the file exists; call 'fclose(fp)'. Alternatively, use the POSIX 'access()' function.`},{question:'Can you switch between reading and writing on an update stream ("r+", "w+", "a+") directly?',answer:"No! The C standard requires calling a positioning function (fseek, fsetpos, rewind) or fflush between read and write operations on update streams."},{question:"How does local classroom debugging at Coder & AccoTax illustrate file permissions?",answer:"In Sukanta Hui's class, students try opening system files or read-only files in 'w' mode, observing how 'fopen' returns NULL and 'perror' prints 'Permission denied', reinforcing error handling discipline."},{question:"What happens if a program terminates abnormally while a file is open in 'w' mode?",answer:"Any unwritten buffered data in RAM is lost, leaving the file on disk truncated or missing recent updates."},{question:"What header defines the `errno` global integer variable?",answer:"The standard header `<errno.h>` declares 'errno'."},{question:'What is the difference between `strerror(errno)` and `perror("msg")`?',answer:"'strerror(errno)' returns a string pointer to the error message; 'perror' immediately prints the custom message followed by the error string to 'stderr'."},{question:"What is the golden rule of file pointer lifecycle management?",answer:"Every successful fopen() must have a matching fclose(), and all fopen() calls must be followed by `if (fp == NULL)` validation!"}],E=`================================================================================\r
CODER & ACCOTAX - C PROGRAMMING STUDY NOTE\r
MODULE 003_010 · TOPIC 1: FILE POINTERS & OPENING MODES (FOPEN & FCLOSE)\r
Educator: Sukanta Hui (Barrackpore, Shyamnagar, West Bengal)\r
================================================================================\r
\r
1. FOPEN() MODES MASTER CHEAT SHEET\r
--------------------------------------------------------------------------------\r
Mode | Purpose          | If File Exists?        | If File Missing? | Initial Cursor\r
-----+------------------+------------------------+------------------+---------------\r
"r"  | Read text        | Reads from start       | FAILS (NULL)     | Beginning\r
"w"  | Write text       | TRUNCATES (Erase to 0) | CREATES new      | Beginning\r
"a"  | Append text      | Appends to end         | CREATES new      | End\r
"r+" | Read & Write     | Preserves existing data| FAILS (NULL)     | Beginning\r
"w+" | Read & Write     | TRUNCATES to 0         | CREATES new      | Beginning\r
"a+" | Read & Append    | Appends to end         | CREATES new      | End\r
"rb" | Binary Read      | Raw bytes read         | FAILS (NULL)     | Beginning\r
"wb" | Binary Write     | Raw bytes write        | CREATES new      | Beginning\r
"ab" | Binary Append    | Raw bytes append       | CREATES new      | End\r
\r
\r
2. DEFENSIVE FILE OPENING PATTERN\r
--------------------------------------------------------------------------------\r
    FILE *fp = fopen("data.txt", "r");\r
    if (fp == NULL) {\r
        perror("Error opening data.txt");\r
        return 1; // Or handle failure gracefully\r
    }\r
    // Perform file operations...\r
    fclose(fp);\r
    fp = NULL; // Neutralize pointer!\r
\r
\r
3. CORE RULES FOR FILE HANDLING HYGIENE\r
--------------------------------------------------------------------------------\r
[1] Always check for NULL after calling fopen().\r
[2] "w" mode immediately destroys all existing contents in the file!\r
[3] Use "a" mode when you want to log new entries without losing past records.\r
[4] Always include 'b' (e.g. "rb", "wb") when reading/writing binary or structs.\r
[5] Always close every opened stream with fclose(fp) before program exit.\r
\r
================================================================================\r
Coder & AccoTax Barrackpore · Systems Programming Mastery Series\r
================================================================================\r
`;function N(){const[t,i]=a.useState(0),r=[{id:"ex1",title:"1. Core Modes (r, w, a)",file:b,filename:"FileModesBasicsDemo.c",description:"Demonstrates opening files in Write ('w'), Append ('a'), and Read ('r') modes, mandatory NULL checking, and clean stream termination with fclose().",lineByLine:[{line:'FILE *fp = fopen("demo_file.txt", "w");',explanation:"Requests the OS to create/open the file in Write mode. If the file exists, it is wiped to 0 bytes; if not, it is created."},{line:'if (fp == NULL) { perror("..."); return 1; }',explanation:"Mandatory safety check! If disk write permissions are denied or path is invalid, fopen returns NULL. We catch it to prevent segmentation faults."},{line:'fprintf(fp, "Line 1: Initialized...\\n");',explanation:"Writes structured formatted text directly into the file stream buffer."},{line:"fclose(fp); fp = NULL;",explanation:"Flushes all buffered bytes to disk, releases the OS file descriptor, and sets the pointer to NULL to avoid dangling handles."},{line:'fp = fopen("demo_file.txt", "a");',explanation:"Opens the file in Append mode ('a'). This preserves all existing lines and places the write cursor at the very end."},{line:"while (fgets(buffer, sizeof(buffer), fp) != NULL)",explanation:"Loops through the file line by line safely, printing each line until reaching the end of the stream."}],output:`========================================================
   CODER & ACCOTAX - FILE MODES & FOPEN() MECHANICS     
========================================================

--- 1. OPENING FILE IN WRITE MODE ("w") ---
  Created and wrote 2 lines to 'demo_file.txt' successfully.

--- 2. OPENING FILE IN APPEND MODE ("a") ---
  Appended 1 line to 'demo_file.txt' successfully.

--- 3. OPENING FILE IN READ MODE ("r") ---
  File Contents:
    > Line 1: Initialized in write mode.
    > Line 2: Systems Programming at Barrackpore.
    > Line 3: Appended without truncating old records!

  Demo file 'demo_file.txt' closed and cleaned up.
========================================================`},{id:"ex2",title:"2. Update Modes (r+, w+, a+)",file:g,filename:"FileUpdateModesDemo.c",description:"Illustrates bidirectional update modes ('+'), performing in-place record overwriting using fseek() in 'r+' mode, and rewind() inspections in 'a+' mode.",lineByLine:[{line:'FILE *fp = fopen(data_file, "w+");',explanation:"Creates a new blank file in Read/Write mode. Enables writing initial records and reading them back on the same stream handle."},{line:"rewind(fp);",explanation:"Snaps the file position indicator back to byte 0 so we can read the freshly written data from the beginning."},{line:'fp = fopen(data_file, "r+");',explanation:"Opens an existing file for both reading and in-place updating without wiping out existing records."},{line:"fseek(fp, 20, SEEK_SET);",explanation:"Jumps directly to byte offset 20 (where Record 2 starts) to perform an in-place update without affecting Record 1 or 3."},{line:'fp = fopen(data_file, "a+");',explanation:"Append update mode. All writes are automatically forced to the end of the file, while reads can seek anywhere."}],output:`========================================================
    CODER & ACCOTAX - FILE UPDATE MODES LAB ("+")       
========================================================

--- 1. CREATING INITIAL FILE WITH "w+" MODE ---
  Created file and wrote 3 initial student records.

--- 2. READING BACK WITH SAME STREAM HANDLE ---
    > RECORD001:Swadeep:85
    > RECORD002:Tuhina:92
    > RECORD003:Debangshu:78

--- 3. MODIFYING RECORD IN PLACE WITH "r+" MODE ---
  Updated RECORD002 in-place without touching other records.

--- 4. APPENDING WITH "a+" MODE ---
  Appended RECORD004 to end of file.

--- 5. FINAL FILE SNAPSHOT ---
    > RECORD001:Swadeep:85
    > RECORD002:Tuhina:99
    > RECORD003:Debangshu:78
    > RECORD004:Abhronila:95

  Cleaned up temporary file 'update_modes_demo.dat'.
========================================================`},{id:"ex3",title:"3. Defensive Safe File Opener",file:y,filename:"SafeFileOpenerDemo.c",description:"A production-ready defensive wrapper pattern for fopen() and fclose() that traps errors, prints detailed errno system diagnostics, and prevents dangling pointers.",lineByLine:[{line:"FILE *safe_fopen(const char *path, const char *mode)",explanation:"A defensive helper function that validates input pointers and centralizes error diagnostic logging."},{line:"strerror(errno), errno",explanation:"Queries the OS error subsystem to translate integer error codes into plain-English messages (e.g., 'No such file or directory')."},{line:"void safe_fclose(FILE **fp_ptr)",explanation:"Accepts a pointer-to-pointer (FILE**) so it can close the stream AND reset the caller's variable to NULL in one step."}],output:`========================================================
   CODER & ACCOTAX - SAFE FILE OPENER & ERROR LAB       
========================================================

--- 1. TESTING CONTROLLED FAILURE (MISSING FILE) ---
[ERROR] Failed to open 'non_existent_file_xyz123.txt' in mode 'r'. Reason: No such file or directory (errno=2)
  [HANDLED] Gracefully trapped missing file error without crash.

--- 2. CREATING FILE SAFELY ---
  Successfully wrote record to 'valid_sample.txt'.
  Stream safely closed. Pointer reset: fp_valid == NULL

--- 3. READING CREATED FILE ---
  Read Content: "Safe file handling demonstration in Barrackpore.
"
  Cleaned up sample file 'valid_sample.txt'.
========================================================`}];return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_010 · Topic 1"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"File Stream Management"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"File Pointers & Opening Modes (fopen & fclose)"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master file stream binding with ",e.jsx("code",{children:"fopen()"})," and clean deallocation with ",e.jsx("code",{children:"fclose()"}),". Understand the operational matrix between Read (",e.jsx("code",{children:"r"}),"), Write (",e.jsx("code",{children:"w"}),"), Append (",e.jsx("code",{children:"a"}),"), and Update (",e.jsx("code",{children:"+"}),") modes."]})]}),e.jsxs("section",{className:"space-y-5 bg-gradient-to-br from-emerald-950/40 via-slate-800/40 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl p-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"In Very Simple Terms: What is a FILE Pointer and Mode?"}),e.jsx("p",{className:"text-emerald-300 text-xs md:text-sm font-medium",children:"The library diary and bookmark analogy"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📖"})," The Librarian & Bookmark (FILE*)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Think of a file on your disk as a spiral notebook on a library shelf. When you call ",e.jsx("code",{children:"fopen()"}),", you ask the librarian to pull the notebook and insert a ",e.jsx("strong",{children:"bookmark"}),". The pointer (",e.jsx("code",{children:"FILE*"}),") tracks exactly which line or byte you are currently reading or writing!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-rose-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"}),' The "w" Mode Danger']}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Opening with ",e.jsx("code",{children:'"w"'})," is like taking the old notebook and throwing all previous pages into the paper shredder! If the file already had 1,000 student records, ",e.jsx("code",{children:'"w"'})," wipes it clean to 0 bytes. If you only want to add new lines, always use ",e.jsx("code",{children:'"a"'})," (Append)!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🔒"})," Closing the Diary (fclose)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["When you finish writing, you must call ",e.jsx("code",{children:"fclose(fp)"}),". This locks the notebook, saves all pending ink from memory onto the physical page, and returns the file descriptor back to the operating system so other programs can access it."]})]})]}),e.jsx("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-sky-400 border-b border-slate-800",children:[e.jsx("th",{className:"pb-2",children:"Mode"}),e.jsx("th",{className:"pb-2",children:"If File Exists?"}),e.jsx("th",{className:"pb-2",children:"If File Missing?"}),e.jsx("th",{className:"pb-2",children:"Initial Cursor Position"}),e.jsx("th",{className:"pb-2",children:"Purpose"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 font-mono text-indigo-300 font-bold",children:'"r"'}),e.jsx("td",{className:"text-emerald-400",children:"Opens normally"}),e.jsx("td",{className:"text-rose-400 font-bold",children:"Returns NULL!"}),e.jsx("td",{children:"Beginning (Byte 0)"}),e.jsx("td",{children:"Read only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 font-mono text-rose-300 font-bold",children:'"w"'}),e.jsx("td",{className:"text-rose-400 font-bold",children:"TRUNCATES to 0 bytes!"}),e.jsx("td",{className:"text-emerald-400",children:"Creates new file"}),e.jsx("td",{children:"Beginning (Byte 0)"}),e.jsx("td",{children:"Fresh write / overwrite"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 font-mono text-emerald-300 font-bold",children:'"a"'}),e.jsx("td",{className:"text-emerald-400",children:"Preserves existing data"}),e.jsx("td",{className:"text-emerald-400",children:"Creates new file"}),e.jsx("td",{children:"End of File"}),e.jsx("td",{children:"Safe appending / logs"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-1.5 font-mono text-amber-300 font-bold",children:'"r+"'}),e.jsx("td",{className:"text-emerald-400",children:"Preserves data"}),e.jsx("td",{className:"text-rose-400 font-bold",children:"Returns NULL!"}),e.jsx("td",{children:"Beginning (Byte 0)"}),e.jsx("td",{children:"Read and In-place Update"})]})]})]})})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: The FILE* Handle & Mode Behaviors"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Files allow C programs to persist data permanently to secondary storage (SSD, HDD, NVMe). In C, interaction with a file begins by creating a stream bridge using ",e.jsx("code",{children:"fopen()"})," and ends with releasing system file descriptors via ",e.jsx("code",{children:"fclose()"}),"."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-emerald-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-emerald-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsxs("p",{children:["In our Barrackpore lab, Abhronila accidentally opened an existing student database file with ",e.jsx("code",{children:'fopen("students.txt", "w")'})," to add a new record. To her horror, all 500 existing student records were instantly erased! Sukanta Hui explained that ",e.jsx("code",{children:'"w"'})," mode unconditionally truncates existing files to 0 bytes upon opening; for logging or adding records, always use Append mode (",e.jsx("code",{children:'"a"'}),")!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: File Mode Decision Matrix"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#a5b4fc",className:"font-bold text-sm",children:'"r" (READ MODE)'}),e.jsx("text",{x:"20",y:"55",fill:"#818cf8",className:"text-xs",children:"File must exist beforehand"}),e.jsx("rect",{x:"20",y:"70",width:"210",height:"40",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"30",y:"95",fill:"#e0e7ff",className:"font-mono text-xs font-bold",children:"Missing File → Returns NULL"}),e.jsx("text",{x:"20",y:"145",fill:"#c7d2fe",className:"text-xs",children:"Cursor placed at start (offset 0). Read only."})]}),e.jsxs("g",{transform:"translate(325, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#450a0a",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#fca5a5",className:"font-bold text-sm",children:'"w" (WRITE MODE)'}),e.jsx("text",{x:"20",y:"55",fill:"#f87171",className:"text-xs",children:"Creates or TRUNCATES"}),e.jsx("rect",{x:"20",y:"70",width:"210",height:"40",fill:"#7f1d1d",rx:"4"}),e.jsx("text",{x:"30",y:"95",fill:"#fee2e2",className:"font-mono text-xs font-bold",children:"Existing File → Truncated to 0!"}),e.jsx("text",{x:"20",y:"145",fill:"#fca5a5",className:"text-xs",children:"Erases old data. Creates file if missing."})]}),e.jsxs("g",{transform:"translate(610, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#6ee7b7",className:"font-bold text-sm",children:'"a" (APPEND MODE)'}),e.jsx("text",{x:"20",y:"55",fill:"#34d399",className:"text-xs",children:"Preserves existing records"}),e.jsx("rect",{x:"20",y:"70",width:"210",height:"40",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"30",y:"95",fill:"#ecfdf5",className:"font-mono text-xs font-bold",children:"Writes forced to end of file"}),e.jsx("text",{x:"20",y:"145",fill:"#a7f3d0",className:"text-xs",children:"Safe for logging. Creates file if missing."})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Mode Summary & Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-sm",children:"Mandatory NULL Check Idiom"}),e.jsx("pre",{className:"bg-slate-950 p-2.5 rounded font-mono text-emerald-300",children:`FILE *fp = fopen("data.txt", "r");
if (fp == NULL) {
    perror("Error opening file");
    return 1; // Exit or handle gracefully!
}`}),e.jsxs("p",{className:"text-slate-300",children:["Dereferencing a NULL ",e.jsx("code",{children:"FILE*"})," causes an immediate segmentation fault (SIGSEGV) crash."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-sky-300 text-sm",children:"Clean Deallocation & Dangling Prevention"}),e.jsx("pre",{className:"bg-slate-950 p-2.5 rounded font-mono text-sky-300",children:`fclose(fp);
fp = NULL; // Prevent accidental reuse`}),e.jsx("p",{className:"text-slate-300",children:"Failing to close files leaks operating system file descriptor handles (limited to 1024 on most OSes)."})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: File Opening & Mode Demonstrations"]}),e.jsx("p",{className:"text-slate-300 text-sm mt-1",children:"Explore 3 comprehensive C programs with step-by-step line explanations and terminal outputs."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((n,s)=>e.jsx("button",{onClick:()=>i(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${t===s?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:n.title},n.id))})]}),e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/60 text-xs md:text-sm text-slate-300 flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"📋 Overview:"}),e.jsx("span",{children:r[t].description})]}),e.jsx(o,{fileModule:r[t].file,title:r[t].filename,editable:!1}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Plain-English Line-by-Line Code Breakdown:"]}),e.jsx("div",{className:"space-y-2",children:r[t].lineByLine.map((n,s)=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start gap-2 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80",children:[e.jsx("code",{className:"text-sky-300 font-mono text-[11px] sm:w-2/5 shrink-0 font-semibold bg-slate-900 px-2 py-1 rounded border border-slate-700/60",children:n.line}),e.jsx("span",{className:"text-slate-300 text-xs leading-relaxed",children:n.explanation})]},s))})]}),e.jsxs("div",{className:"rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-inner",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:r[t].output})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-rose-300",children:'Pitfall: Accidental Truncation with "w"'}),e.jsxs("p",{className:"text-slate-300",children:["Opening an existing log or database file with ",e.jsx("code",{children:'"w"'})," wipes it completely. If you only intend to append new entries, always open in ",e.jsx("code",{children:'"a"'})," mode."]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-emerald-300",children:"Best Practice: Always Set fp = NULL After fclose"}),e.jsxs("p",{className:"text-slate-300",children:["Closing a stream does not clear the pointer variable. Setting ",e.jsx("code",{children:"fp = NULL"})," ensures you cannot inadvertently attempt to perform operations on a closed descriptor."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/60 p-5 rounded-2xl space-y-2 text-xs md:text-sm",children:[e.jsxs("h3",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["What happens when two different processes open the same file simultaneously in ",e.jsx("code",{children:'"w"'})," mode? How do file locking mechanisms (like ",e.jsx("code",{children:"flock()"})," or ",e.jsx("code",{children:"LockFileEx()"}),") prevent race-condition data corruption in industrial servers?"]})]}),e.jsx("section",{children:e.jsx(l,{title:"Module 003_010 Topic 1 FAQs: File Pointers & Opening Modes",questions:w})}),e.jsx("section",{children:e.jsx(d,{content:E,title:"Module 003_010 Topic 1 Note: File Pointers & Opening Modes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_010_topic1_note.txt"})}),e.jsx("section",{children:e.jsx(c,{note:"Never skip the NULL check after fopen()! In real-world software, missing files, permission errors, and full disks are everyday realities. Always check if (fp == NULL), log with perror(), and clean up gracefully. — Sukanta Hui"})})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * TextFileOperationsDemo.c\r
 * Demonstrates Text Stream Operations:\r
 * 1. Character I/O (fputc, fgetc)\r
 * 2. Line I/O (fputs, fgets)\r
 * 3. Formatted I/O (fprintf, fscanf)\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
int main(void) {\r
    const char *text_file = "text_records.txt";\r
\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - TEXT STREAM I/O OPERATIONS LAB     \\n");\r
    printf("========================================================\\n\\n");\r
\r
    // 1. Formatted Writing with fprintf()\r
    printf("--- 1. WRITING STRUCTURED TEXT (fprintf) ---\\n");\r
    FILE *fp = fopen(text_file, "w");\r
    if (fp == NULL) {\r
        perror("Failed to create text_records.txt");\r
        return 1;\r
    }\r
\r
    // Write formatted records: ID Name Score\r
    fprintf(fp, "%d %s %.2f\\n", 101, "Swadeep", 94.5);\r
    fprintf(fp, "%d %s %.2f\\n", 102, "Tuhina", 98.0);\r
    fprintf(fp, "%d %s %.2f\\n", 103, "Abhronila", 96.5);\r
    \r
    // Write line with fputs() and characters with fputc()\r
    fputs("--- End of Student Marks ---\\n", fp);\r
    fputc('#', fp);\r
    fputc('\\n', fp);\r
\r
    fclose(fp);\r
    fp = NULL;\r
    printf("  Formatted text successfully written to '%s'.\\n\\n", text_file);\r
\r
    // 2. Line-by-Line Reading with fgets()\r
    printf("--- 2. SAFE LINE-BY-LINE READING (fgets) ---\\n");\r
    fp = fopen(text_file, "r");\r
    if (fp == NULL) {\r
        perror("Failed to open text_records.txt for read");\r
        return 1;\r
    }\r
\r
    char line_buffer[256];\r
    int line_num = 1;\r
    while (fgets(line_buffer, sizeof(line_buffer), fp) != NULL) {\r
        printf("  [Line %d]: %s", line_num++, line_buffer);\r
    }\r
    rewind(fp); // Reset file pointer to beginning for formatted read\r
\r
    // 3. Formatted Parsing with fscanf()\r
    printf("\\n--- 3. PARSING STRUCTURED DATA (fscanf) ---\\n");\r
    int id;\r
    char name[50];\r
    float score;\r
\r
    while (fscanf(fp, "%d %49s %f", &id, name, &score) == 3) {\r
        printf("  Parsed Record -> ID: %d | Name: %-10s | Score: %.2f\\n", id, name, score);\r
    }\r
\r
    fclose(fp);\r
    fp = NULL;\r
\r
    // Clean up\r
    remove(text_file);\r
    printf("\\n  Text file operations completed successfully.\\n");\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,S=`/**\r
 * CharLineStreamsDemo.c\r
 * Demonstrates character-level I/O (fgetc, fputc) and\r
 * bounded safe line-level I/O (fgets, fputs) in C.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <ctype.h>\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - CHARACTER & LINE STREAM I/O LAB    \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *src_file = "source_text.txt";\r
    const char *upper_file = "uppercase_copy.txt";\r
\r
    // 1. Create a sample text file using fputs\r
    printf("--- 1. CREATING SOURCE FILE USING fputs() ---\\n");\r
    FILE *fp_out = fopen(src_file, "w");\r
    if (fp_out == NULL) {\r
        perror("Error creating source file");\r
        return 1;\r
    }\r
\r
    fputs("Hello Coder & AccoTax Students!\\n", fp_out);\r
    fputs("Learning C Programming in Barrackpore.\\n", fp_out);\r
    fputs("Mastering systems programming and stream I/O.\\n", fp_out);\r
    fclose(fp_out);\r
    printf("  Wrote 3 lines to '%s'.\\n\\n", src_file);\r
\r
    // 2. Character-by-character transformation using fgetc() and fputc()\r
    printf("--- 2. CHARACTER-BY-CHARACTER COPY & UPPERCASE CONVERSION ---\\n");\r
    FILE *fp_in = fopen(src_file, "r");\r
    fp_out = fopen(upper_file, "w");\r
\r
    if (fp_in == NULL || fp_out == NULL) {\r
        perror("Error opening files for character stream");\r
        return 1;\r
    }\r
\r
    // IMPORTANT: ch MUST be int, NOT char, because EOF is -1!\r
    int ch;\r
    int char_count = 0;\r
    while ((ch = fgetc(fp_in)) != EOF) {\r
        fputc(toupper(ch), fp_out);\r
        char_count++;\r
    }\r
\r
    fclose(fp_in);\r
    fclose(fp_out);\r
    printf("  Converted and copied %d characters to '%s'.\\n\\n", char_count, upper_file);\r
\r
    // 3. Line-by-line reading with fgets()\r
    printf("--- 3. READING LINES SAFELY WITH fgets() ---\\n");\r
    fp_in = fopen(upper_file, "r");\r
    if (fp_in != NULL) {\r
        char line_buffer[128];\r
        int line_num = 1;\r
        while (fgets(line_buffer, sizeof(line_buffer), fp_in) != NULL) {\r
            printf("  [Line %d] %s", line_num++, line_buffer);\r
        }\r
        fclose(fp_in);\r
    }\r
\r
    // Clean up temporary files\r
    remove(src_file);\r
    remove(upper_file);\r
    printf("\\n  Cleaned up temporary demonstration files.\\n");\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,j=`/**\r
 * WordCountAnalyzerDemo.c\r
 * Industrial CLI Text Analyzer: Counts total lines, words, characters,\r
 * and alphanumeric frequency from a text file stream.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <ctype.h>\r
#include <stdbool.h>\r
\r
typedef struct {\r
    long lines;\r
    long words;\r
    long characters;\r
    long digits;\r
    long alphabets;\r
} FileStats;\r
\r
void analyze_text_stream(FILE *fp, FileStats *stats) {\r
    int ch;\r
    bool in_word = false;\r
\r
    while ((ch = fgetc(fp)) != EOF) {\r
        stats->characters++;\r
\r
        if (ch == '\\n') {\r
            stats->lines++;\r
        }\r
\r
        if (isdigit(ch)) {\r
            stats->digits++;\r
        } else if (isalpha(ch)) {\r
            stats->alphabets++;\r
        }\r
\r
        if (isspace(ch)) {\r
            in_word = false;\r
        } else {\r
            if (!in_word) {\r
                in_word = true;\r
                stats->words++;\r
            }\r
        }\r
    }\r
}\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - CLI TEXT FILE ANALYZER LAB         \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *doc_file = "sample_document.txt";\r
\r
    // 1. Create a multi-line test document\r
    FILE *fp = fopen(doc_file, "w");\r
    if (fp == NULL) {\r
        perror("Error creating sample document");\r
        return 1;\r
    }\r
\r
    fprintf(fp, "Coder and AccoTax institute is located in Barrackpore 700120.\\n");\r
    fprintf(fp, "Sukanta Hui teaches C systems programming and memory management.\\n");\r
    fprintf(fp, "Swadeep, Tuhina, and Debangshu scored 100 in the lab evaluation.\\n");\r
    fprintf(fp, "File stream I/O enables persistent database operations.\\n");\r
    fclose(fp);\r
\r
    // 2. Perform stream analysis\r
    fp = fopen(doc_file, "r");\r
    if (fp == NULL) {\r
        perror("Error opening document for analysis");\r
        return 1;\r
    }\r
\r
    FileStats stats = {0, 0, 0, 0, 0};\r
    analyze_text_stream(fp, &stats);\r
    fclose(fp);\r
\r
    // 3. Display summary metrics\r
    printf("--- FILE ANALYSIS REPORT: '%s' ---\\n", doc_file);\r
    printf("  Total Lines       : %ld\\n", stats.lines);\r
    printf("  Total Words       : %ld\\n", stats.words);\r
    printf("  Total Characters  : %ld bytes\\n", stats.characters);\r
    printf("  Alphabet Letters  : %ld\\n", stats.alphabets);\r
    printf("  Numeric Digits    : %ld\\n", stats.digits);\r
    printf("--------------------------------------------------------\\n");\r
\r
    // Cleanup\r
    remove(doc_file);\r
    printf("  Cleaned up temporary document '%s'.\\n", doc_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,v=[{question:"What is the function prototype of fgetc() in <stdio.h>?",answer:"The prototype is: 'int fgetc(FILE *stream);'. It reads the next single unsigned character from the stream, advances the file position indicator, and returns it cast to an 'int', or returns EOF on end-of-file or error."},{question:"Why does fgetc() return an 'int' instead of a 'char'?",answer:"Because 'fgetc()' must be able to return all possible 256 valid byte values (0 to 255) plus the distinct special sentinel value 'EOF' (which is typically -1). A standard char cannot distinguish between EOF and byte value 0xFF (255)."},{question:"What is the function prototype of fputc() in <stdio.h>?",answer:"The prototype is: 'int fputc(int ch, FILE *stream);'. It writes the character 'ch' (converted to an unsigned char) to the specified stream, returning the character written on success or EOF on error."},{question:"What is the function prototype of fgets() in <stdio.h>?",answer:"The prototype is: 'char *fgets(char *str, int num, FILE *stream);'. It reads at most 'num - 1' characters from the stream until a newline ('\\n') or EOF is encountered, appends a null terminator ('\\0'), and returns 'str', or NULL on EOF/error."},{question:"Why is fgets() considered completely safe compared to the deprecated gets() function?",answer:"Because 'fgets()' requires specifying the maximum buffer size limit ('num'), strictly preventing buffer overflow vulnerabilities. 'gets()' lacked any length parameter and could write unbounded input into memory."},{question:"Does fgets() retain the newline character ('\\n') in the buffer?",answer:"Yes! If a newline is encountered before 'num - 1' characters are read, 'fgets()' stores the '\\n' in the destination buffer immediately before the trailing '\\0'."},{question:"How do you strip the trailing newline ('\\n') from an fgets() buffer?",answer:`Using: 'str[strcspn(str, "\\r\\n")] = '\\0';' or 'size_t len = strlen(str); if (len > 0 && str[len-1] == '\\n') str[len-1] = '\\0';'.`},{question:"What does fputs() do and does it append a newline automatically?",answer:"'int fputs(const char *str, FILE *stream);' writes the null-terminated string 'str' to the stream. Unlike 'puts()', 'fputs()' does NOT append a newline ('\\n') automatically."},{question:"What is the function prototype of fprintf() in <stdio.h>?",answer:"'int fprintf(FILE *stream, const char *format, ...);' writes formatted text to the specified stream, returning the total number of characters printed or a negative value on error."},{question:"What is the function prototype of fscanf() in <stdio.h>?",answer:"'int fscanf(FILE *stream, const char *format, ...);' parses formatted input from the stream according to format specifiers, returning the number of input items successfully matched and assigned, or EOF."},{question:"Why should you always check the return value of fscanf()?",answer:`Checking 'if (fscanf(fp, "%d %s", &id, name) == 2)' verifies that both fields were matched successfully, preventing processing uninitialized variables if formatting errors occur in the file.`},{question:"Why should you specify field widths in fscanf string parsing (e.g. `%49s`)?",answer:"Specifying '%49s' ensures that fscanf will never read more than 49 characters into a 50-byte buffer, eliminating buffer overflow vulnerabilities from malicious long strings in files."},{question:"What does `rewind(FILE *stream)` do?",answer:"'rewind(stream)' resets the file position indicator back to the very beginning of the file and clears the stream's error and EOF indicators (equivalent to '(void)fseek(stream, 0L, SEEK_SET); clearerr(stream);')."},{question:"How do you copy one text file to another character by character using fgetc and fputc?",answer:"int ch; while ((ch = fgetc(src)) != EOF) { fputc(ch, dest); }"},{question:"How do you count the total number of lines in a text file?",answer:"int ch, lines = 0; while ((ch = fgetc(fp)) != EOF) { if (ch == '\\n') lines++; }"},{question:"What is `getchar()` and `putchar()` in relation to fgetc and fputc?",answer:"'getchar()' is equivalent to 'fgetc(stdin)', and 'putchar(ch)' is equivalent to 'fputc(ch, stdout)'."},{question:"What happens if fgets() encounters EOF before reading any characters?",answer:"fgets() leaves the contents of the buffer untouched and returns NULL."},{question:"What is the behavior of fscanf() with whitespace characters?",answer:"Most format specifiers (like %d, %f, %s) automatically skip leading whitespace (spaces, tabs, newlines) before parsing the data. The '%c' specifier does NOT skip whitespace unless preceded by a space (' %c')."},{question:"How do you read a full line with spaces using fscanf()?",answer:`Using a scanset format specifier: 'fscanf(fp, " %255[^\\n]", buffer);' reads up to 255 characters until a newline is reached.`},{question:"What is the difference between `printf(...)` and `fprintf(stdout, ...)`?",answer:"They are completely identical in functionality. 'printf(...)' is defined as a direct wrapper around 'fprintf(stdout, ...)'."},{question:"How does local classroom debugging at Coder & AccoTax demonstrate text parsing?",answer:"In Sukanta Hui's class, students build student marksheet generators that read CSV files line-by-line using 'fgets' and parse fields using 'sscanf' or 'strtok', reinforcing data validation."},{question:"What happens if a text file does not end with a newline character ('\\n')?",answer:"fgets() still reads the final line and appends '\\0' when EOF is reached; the buffer simply won't contain a '\\n' character."},{question:"Why is line-by-line reading with `fgets()` preferred over `fscanf()` for unstructured user data?",answer:"Because 'fgets()' always consumes exactly one full line regardless of corrupted contents, preventing infinite loops caused by mismatched 'fscanf()' specifiers."},{question:"What is `snprintf` vs `fprintf`?",answer:"'fprintf' formats text and writes to a file stream; 'snprintf' formats text and writes into a memory character array with explicit maximum length boundary protection."},{question:"What is the golden rule when reading text files with fscanf?",answer:'Always verify the return value matches the expected item count: `if (fscanf(fp, "%d %s", &a, b) == 2) { /* valid */ }` to prevent reading garbage on malformed file rows!'}],T=`================================================================================\r
CODER & ACCOTAX - C PROGRAMMING STUDY NOTE\r
MODULE 003_010 · TOPIC 2: TEXT FILE OPERATIONS (FGETC, FGETS, FPRINTF, FSCANF)\r
Educator: Sukanta Hui (Barrackpore, Shyamnagar, West Bengal)\r
================================================================================\r
\r
1. CHARACTER I/O (FGETC & FPUTC)\r
--------------------------------------------------------------------------------\r
- int fgetc(FILE *fp);\r
  * Returns int (must hold 0-255 plus EOF sentinel -1).\r
- int fputc(int ch, FILE *fp);\r
- Idiom: int c; while ((c = fgetc(fp)) != EOF) { fputc(c, stdout); }\r
\r
\r
2. LINE I/O (FGETS & FPUTS - BUFFER SAFE)\r
--------------------------------------------------------------------------------\r
- char *fgets(char *buf, int max_len, FILE *fp);\r
  * Reads at most max_len - 1 characters until '\\n' or EOF.\r
  * Stores '\\n' in buffer and appends '\\0'.\r
  * Safe replacement for deprecated gets().\r
- int fputs(const char *str, FILE *fp);\r
  * Writes string to file without adding extra newline.\r
\r
\r
3. FORMATTED I/O (FPRINTF & FSCANF)\r
--------------------------------------------------------------------------------\r
- fprintf(fp, "ID: %d Name: %s\\n", id, name);\r
- fscanf(fp, "%d %49s", &id, name);\r
  * ALWAYS specify field width (e.g. %49s for 50-byte buffer) to prevent overflow!\r
  * ALWAYS check return value: if (fscanf(fp, "%d %s", &id, name) == 2)\r
\r
\r
4. STRIPPING TRAILING NEWLINE FROM FGETS BUFFER\r
--------------------------------------------------------------------------------\r
    char line[256];\r
    if (fgets(line, sizeof(line), fp) != NULL) {\r
        line[strcspn(line, "\\r\\n")] = '\\0'; // Cleans trailing \\n or \\r\\n\r
    }\r
\r
================================================================================\r
Coder & AccoTax Barrackpore · Systems Programming Mastery Series\r
================================================================================\r
`;function A(){const[t,i]=a.useState(0),r=[{id:"ex1",title:"1. Formatted I/O (fprintf / fscanf)",file:I,filename:"TextFileOperationsDemo.c",description:"Generates structured tabular student grade reports using fprintf() and parses them back safely using formatted fscanf() token specifiers.",lineByLine:[{line:'fprintf(fp, "%d %s %.2f %c\\n", id, name, score, grade);',explanation:"Writes formatted values into the text file separated by spaces, rounding scores to 2 decimal places."},{line:'while (fscanf(fp, "%d %49s %f %c", &id, name, &score, &grade) == 4)',explanation:"Golden pattern! Checks that fscanf successfully parsed exactly 4 items. The %49s prevents string buffer overflows."},{line:"total_score += score; count++;",explanation:"Accumulates numerical grades to calculate average student performance across the entire class."}],output:`========================================================
   CODER & ACCOTAX - TEXT FILE I/O OPERATIONS LAB       
========================================================

--- 1. WRITING STRUCTURED DATA WITH fprintf() ---
  Created 'student_grades.txt' and formatted 3 student records.

--- 2. READING & PARSING STRUCTURED DATA WITH fscanf() ---
  Parsed Student Records:
    [ID: 101] Swadeep     | Score:  88.50 | Grade: A
    [ID: 102] Tuhina      | Score:  94.00 | Grade: A
    [ID: 103] Debangshu   | Score:  76.25 | Grade: B

  Average Class Score: 86.25

  Cleaned up 'student_grades.txt'.
========================================================`},{id:"ex2",title:"2. Char & Line Streams (fgetc / fgets)",file:S,filename:"CharLineStreamsDemo.c",description:"Demonstrates single-character stream transformation using int-safe fgetc()/fputc() and bounded safe line reading using fgets().",lineByLine:[{line:'fputs("Hello Coder & AccoTax...\\n", fp_out);',explanation:"Writes a complete string line to the output stream without adding any extra characters."},{line:"int ch; while ((ch = fgetc(fp_in)) != EOF)",explanation:"Reads one character at a time. The variable 'ch' MUST be an int so it can store EOF (-1) without overflow."},{line:"fputc(toupper(ch), fp_out);",explanation:"Converts each character to uppercase in memory and writes it out to the destination file stream."},{line:"while (fgets(line_buffer, sizeof(line_buffer), fp_in) != NULL)",explanation:"Reads an entire line into memory. Guarantees buffer safety by limiting input to sizeof(line_buffer) bytes."}],output:`========================================================
   CODER & ACCOTAX - CHARACTER & LINE STREAM I/O LAB    
========================================================

--- 1. CREATING SOURCE FILE USING fputs() ---
  Wrote 3 lines to 'source_text.txt'.

--- 2. CHARACTER-BY-CHARACTER COPY & UPPERCASE CONVERSION ---
  Converted and copied 119 characters to 'uppercase_copy.txt'.

--- 3. READING LINES SAFELY WITH fgets() ---
  [Line 1] HELLO CODER & ACCOTAX STUDENTS!
  [Line 2] LEARNING C PROGRAMMING IN BARRACKPORE.
  [Line 3] MASTERING SYSTEMS PROGRAMMING AND STREAM I/O.

  Cleaned up temporary demonstration files.
========================================================`},{id:"ex3",title:"3. CLI Text & Word Analyzer",file:j,filename:"WordCountAnalyzerDemo.c",description:"A complete industrial CLI file analytics engine that inspects a text file stream to calculate total line counts, word counts, alphabets, and digits.",lineByLine:[{line:"stats->characters++;",explanation:"Increments total character count for every byte read from the file stream."},{line:"if (ch == '\\n') stats->lines++;",explanation:"Detects newline characters to track the total number of lines in the document."},{line:"if (isspace(ch)) in_word = false; else if (!in_word) ...",explanation:"State machine tracking transitions from whitespace to letters to calculate total word count accurately."}],output:`========================================================
   CODER & ACCOTAX - CLI TEXT FILE ANALYZER LAB         
========================================================

--- FILE ANALYSIS REPORT: 'sample_document.txt' ---
  Total Lines       : 4
  Total Words       : 31
  Total Characters  : 265 bytes
  Alphabet Letters  : 209
  Numeric Digits    : 9
--------------------------------------------------------
  Cleaned up temporary document 'sample_document.txt'.
========================================================`}];return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_010 · Topic 2"}),e.jsx("span",{className:"bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Text Stream I/O"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Text File Stream Operations: Character, Line & Formatted I/O"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master reading and writing human-readable text files in C: Character-level I/O with ",e.jsx("code",{children:"fgetc()"})," / ",e.jsx("code",{children:"fputc()"}),", safe line-by-line reading with ",e.jsx("code",{children:"fgets()"})," / ",e.jsx("code",{children:"fputs()"}),", and structured parsing with ",e.jsx("code",{children:"fprintf()"})," / ",e.jsx("code",{children:"fscanf()"}),"."]})]}),e.jsxs("section",{className:"space-y-5 bg-gradient-to-br from-indigo-950/40 via-slate-800/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl p-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"In Very Simple Terms: The 3 Ways to Read & Write Text"}),e.jsx("p",{className:"text-indigo-300 text-xs md:text-sm font-medium",children:"Magnifying glass, Soup bowl, or Structured Form"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-sky-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," 1. Character by Character"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Functions: ",e.jsx("code",{children:"fgetc()"})," & ",e.jsx("code",{children:"fputc()"}),". Like reading a book with a magnifying glass one alphabet at a time. Returns an ",e.jsx("code",{children:"int"})," so it can signal ",e.jsx("code",{children:"EOF (-1)"})," when the file ends."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🥣"})," 2. Line by Line (Safe Bowl)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Functions: ",e.jsx("code",{children:"fgets()"})," & ",e.jsx("code",{children:"fputs()"}),". Reads an entire sentence until ",e.jsx("code",{children:"\\n"}),". You specify your bowl size (e.g., 128 bytes), so it ",e.jsx("strong",{children:"never overflows"})," your memory!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-purple-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📋"})," 3. Formatted Tables"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Functions: ",e.jsx("code",{children:"fprintf()"})," & ",e.jsx("code",{children:"fscanf()"}),". Like filling in or reading an official report card: ID numbers, names, and decimal averages separated by spaces or commas."]})]})]}),e.jsxs("div",{className:"bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-200",children:["⚠️ ",e.jsx("strong",{children:"Why is `fgetc` return type `int` instead of `char`?"})," Because ",e.jsx("code",{children:"EOF"})," is defined as ",e.jsx("code",{children:"-1"}),". An 8-bit unsigned char cannot distinguish between the byte ",e.jsx("code",{children:"0xFF (255)"})," and the end-of-file sentinel ",e.jsx("code",{children:"-1"}),"!"]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Text Stream Processing Mechanics"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsx("p",{children:"Text files store information encoded as sequences of ASCII or UTF-8 characters organized into lines separated by newline terminators. Understanding how to parse, validate, and format text streams safely without buffer overflows is essential for building log analyzers, configuration parsers, and data ingestion pipelines."}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-emerald-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-emerald-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsxs("p",{children:["In our Barrackpore lab, Tuhina and Debangshu used ",e.jsx("code",{children:'fscanf(fp, "%s", name)'})," to read student records. When a student name with spaces (like ",e.jsx("em",{children:'"Debangshu Roy"'}),") was encountered, ",e.jsx("code",{children:"fscanf"})," split the name into two fields and corrupted all subsequent numerical grades. Sukanta Hui demonstrated how to use ",e.jsx("code",{children:"fgets()"})," to read full lines safely and then parse with ",e.jsx("code",{children:"sscanf()"})," or bounded width specifiers, creating rock-solid file parsers."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Text Stream I/O Hierarchy"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#a5b4fc",className:"font-bold text-sm",children:"1. CHARACTER LEVEL"}),e.jsx("rect",{x:"20",y:"45",width:"210",height:"30",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"30",y:"65",fill:"#e0e7ff",className:"font-mono text-xs",children:"int fgetc(fp); (returns int!)"}),e.jsx("rect",{x:"20",y:"85",width:"210",height:"30",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"30",y:"105",fill:"#e0e7ff",className:"font-mono text-xs",children:"int fputc(c, fp);"}),e.jsx("text",{x:"20",y:"145",fill:"#c7d2fe",className:"text-xs",children:"Reads/writes 1 byte at a time until EOF (-1)."})]}),e.jsxs("g",{transform:"translate(325, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#6ee7b7",className:"font-bold text-sm",children:"2. LINE LEVEL (SAFE)"}),e.jsx("rect",{x:"20",y:"45",width:"210",height:"30",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"30",y:"65",fill:"#ecfdf5",className:"font-mono text-xs",children:"fgets(buf, max_len, fp);"}),e.jsx("rect",{x:"20",y:"85",width:"210",height:"30",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"30",y:"105",fill:"#ecfdf5",className:"font-mono text-xs",children:"fputs(str, fp);"}),e.jsx("text",{x:"20",y:"145",fill:"#a7f3d0",className:"text-xs",children:"Bounded line reading. Retains '\\n' and appends '\\0'."})]}),e.jsxs("g",{transform:"translate(610, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"180",rx:"10",fill:"#3b0764",stroke:"#d946ef",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#f5d0fe",className:"font-bold text-sm",children:"3. FORMATTED LEVEL"}),e.jsx("rect",{x:"20",y:"45",width:"210",height:"30",fill:"#581c87",rx:"4"}),e.jsx("text",{x:"30",y:"65",fill:"#fae8ff",className:"font-mono text-xs",children:'fprintf(fp, "%d %s", ...);'}),e.jsx("rect",{x:"20",y:"85",width:"210",height:"30",fill:"#581c87",rx:"4"}),e.jsx("text",{x:"30",y:"105",fill:"#fae8ff",className:"font-mono text-xs",children:'fscanf(fp, "%d %49s", ...);'}),e.jsx("text",{x:"20",y:"145",fill:"#f5d0fe",className:"text-xs",children:"Parses structured tokens with width safety (%49s)."})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: fgets() vs gets() Safety"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-emerald-300 text-sm",children:"Why fgets() is 100% Safe"}),e.jsxs("p",{className:"text-slate-300",children:[e.jsx("code",{children:"fgets(buffer, sizeof(buffer), fp)"})," takes the maximum destination buffer size as a strict argument. It will never write beyond ",e.jsx("code",{children:"sizeof(buffer) - 1"})," bytes, automatically appending the null terminator (",e.jsx("code",{children:"\\0"}),")."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-rose-300 text-sm",children:"Why gets() is Banned in Modern C"}),e.jsxs("p",{className:"text-slate-300",children:["The legacy function ",e.jsx("code",{children:"gets()"})," had no length limit, allowing attackers to overwrite return addresses on the stack. It was completely removed from the ISO C11 standard."]})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Text Stream I/O Demonstrations"]}),e.jsx("p",{className:"text-slate-300 text-sm mt-1",children:"Explore 3 comprehensive C programs with step-by-step line explanations and terminal outputs."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((n,s)=>e.jsx("button",{onClick:()=>i(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${t===s?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:n.title},n.id))})]}),e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/60 text-xs md:text-sm text-slate-300 flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"📋 Overview:"}),e.jsx("span",{children:r[t].description})]}),e.jsx(o,{fileModule:r[t].file,title:r[t].filename,editable:!1}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Plain-English Line-by-Line Code Breakdown:"]}),e.jsx("div",{className:"space-y-2",children:r[t].lineByLine.map((n,s)=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start gap-2 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80",children:[e.jsx("code",{className:"text-sky-300 font-mono text-[11px] sm:w-2/5 shrink-0 font-semibold bg-slate-900 px-2 py-1 rounded border border-slate-700/60",children:n.line}),e.jsx("span",{className:"text-slate-300 text-xs leading-relaxed",children:n.explanation})]},s))})]}),e.jsxs("div",{className:"rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-inner",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:r[t].output})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-rose-300",children:"Pitfall: Unbounded %s in fscanf"}),e.jsxs("p",{className:"text-slate-300",children:["Never use ",e.jsx("code",{children:'fscanf(fp, "%s", buf)'})," without a width limit. Always use ",e.jsx("code",{children:'fscanf(fp, "%49s", buf)'})," to prevent buffer overflows."]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-emerald-300",children:"Best Practice: Stripping Trailing Newlines"}),e.jsxs("p",{className:"text-slate-300",children:[e.jsx("code",{children:"fgets()"})," keeps the trailing ",e.jsx("code",{children:"\\n"})," in the buffer. Strip it using: ",e.jsx("code",{children:`buf[strcspn(buf, "\\n")] = '\\0';`}),"."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/60 p-5 rounded-2xl space-y-2 text-xs md:text-sm",children:[e.jsxs("h3",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Why does text mode convert line endings between Windows (",e.jsx("code",{children:"\\r\\n"}),", CRLF) and Linux (",e.jsx("code",{children:"\\n"}),", LF) automatically, and why does this subtle conversion corrupt binary files if opened without the ",e.jsx("code",{children:'"b"'})," mode flag?"]})]}),e.jsx("section",{children:e.jsx(l,{title:"Module 003_010 Topic 2 FAQs: Text Stream I/O Operations",questions:v})}),e.jsx("section",{children:e.jsx(d,{content:T,title:"Module 003_010 Topic 2 Note: Text Stream I/O Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_010_topic2_note.txt"})}),e.jsx("section",{children:e.jsx(c,{note:"When parsing real-world text feeds or CSV files, read entire lines with fgets() first, and then parse each token with sscanf() or strtok(). This prevents half-read corrupted states if a single field is malformed! — Sukanta Hui"})})]})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),R=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
#define FILENAME "students.dat"\r
#define MAX_NAME_LEN 50\r
\r
/* Student Record Structure */\r
typedef struct {\r
    int rollNumber;\r
    char name[MAX_NAME_LEN];\r
    float marks;\r
    char grade;\r
} Student;\r
\r
/* Helper function to display a student record */\r
void displayStudent(const Student *s, int index) {\r
    printf("[%d] Roll: %-4d | Name: %-18s | Marks: %5.2f | Grade: %c\\n",\r
           index, s->rollNumber, s->name, s->marks, s->grade);\r
}\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  C Binary File I/O: Struct Serialization (fwrite/fread)\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    /* 1. Array of structs in memory */\r
    Student roster[] = {\r
        {101, "Swadeep Sharma", 88.50f, 'A'},\r
        {102, "Tuhina Roy",     94.00f, 'E'},\r
        {103, "Abhronila Das",  91.25f, 'E'},\r
        {104, "Debangshu Pal",  82.75f, 'B'}\r
    };\r
    size_t totalStudents = sizeof(roster) / sizeof(roster[0]);\r
\r
    printf(">>> Step 1: Writing %zu student records to binary file '%s'...\\n", totalStudents, FILENAME);\r
    \r
    FILE *fpWrite = fopen(FILENAME, "wb");\r
    if (fpWrite == NULL) {\r
        perror("Error opening file for binary write");\r
        return EXIT_FAILURE;\r
    }\r
\r
    /* Write all elements in a single contiguous binary block */\r
    size_t writtenCount = fwrite(roster, sizeof(Student), totalStudents, fpWrite);\r
    printf("    fwrite successfully wrote %zu records (%zu bytes total).\\n", \r
           writtenCount, writtenCount * sizeof(Student));\r
    fclose(fpWrite);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 2: Reading individual records back using fread()...\\n\\n");\r
\r
    FILE *fpRead = fopen(FILENAME, "rb");\r
    if (fpRead == NULL) {\r
        perror("Error opening file for binary read");\r
        return EXIT_FAILURE;\r
    }\r
\r
    Student buffer;\r
    int recordIndex = 1;\r
\r
    /* Read record-by-record until fread return count < 1 */\r
    while (fread(&buffer, sizeof(Student), 1, fpRead) == 1) {\r
        displayStudent(&buffer, recordIndex++);\r
    }\r
\r
    fclose(fpRead);\r
\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Step 3: Verifying file size on disk vs calculated size...\\n");\r
    \r
    FILE *fpSize = fopen(FILENAME, "rb");\r
    if (fpSize != NULL) {\r
        fseek(fpSize, 0, SEEK_END);\r
        long fileSize = ftell(fpSize);\r
        printf("    sizeof(Student struct) = %zu bytes\\n", sizeof(Student));\r
        printf("    Expected file size     = %zu * %zu = %zu bytes\\n", \r
               totalStudents, sizeof(Student), totalStudents * sizeof(Student));\r
        printf("    Actual file size       = %ld bytes\\n", fileSize);\r
        fclose(fpSize);\r
    }\r
\r
    printf("\\n=== Binary I/O Demonstration Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,L=`/**\r
 * RawByteArrayDemo.c\r
 * Demonstrates direct memory block serialization of numeric arrays\r
 * and floating-point matrices using fread() and fwrite().\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define MATRIX_ROWS 3\r
#define MATRIX_COLS 3\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("    CODER & ACCOTAX - RAW BINARY ARRAY SERIALIZATION    \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *bin_file = "matrix_data.bin";\r
\r
    // 1. Initial 3x3 floating point transformation matrix\r
    double source_matrix[MATRIX_ROWS][MATRIX_COLS] = {\r
        {1.0, 0.0, 0.0},\r
        {0.0, 1.0, 0.0},\r
        {0.5, 0.5, 1.0}\r
    };\r
\r
    printf("--- 1. WRITING RAW 3x3 DOUBLE MATRIX TO DISK ---\\n");\r
    FILE *fp = fopen(bin_file, "wb"); // Notice "wb" mode for binary!\r
    if (fp == NULL) {\r
        perror("Error creating binary matrix file");\r
        return 1;\r
    }\r
\r
    // Write all 9 doubles (72 bytes) in one instant CPU-to-disk operation\r
    size_t written = fwrite(source_matrix, sizeof(double), MATRIX_ROWS * MATRIX_COLS, fp);\r
    fclose(fp);\r
    printf("  Successfully wrote %zu double elements (%zu bytes) to '%s'.\\n\\n",\r
           written, written * sizeof(double), bin_file);\r
\r
    // 2. Read back into a completely uninitialized destination buffer\r
    printf("--- 2. READING RAW BINARY MATRIX BACK INTO MEMORY ---\\n");\r
    double dest_matrix[MATRIX_ROWS][MATRIX_COLS];\r
\r
    fp = fopen(bin_file, "rb"); // Notice "rb" mode for reading binary!\r
    if (fp == NULL) {\r
        perror("Error opening binary matrix file");\r
        return 1;\r
    }\r
\r
    size_t read_count = fread(dest_matrix, sizeof(double), MATRIX_ROWS * MATRIX_COLS, fp);\r
    fclose(fp);\r
    printf("  Successfully read %zu double elements.\\n\\n", read_count);\r
\r
    // 3. Display matrix values to prove fidelity\r
    printf("--- 3. RECONSTRUCTED MATRIX IN RAM ---\\n");\r
    for (int r = 0; r < MATRIX_ROWS; r++) {\r
        printf("    [ ");\r
        for (int c = 0; c < MATRIX_COLS; c++) {\r
            printf("%6.2f ", dest_matrix[r][c]);\r
        }\r
        printf("]\\n");\r
    }\r
\r
    // Cleanup\r
    remove(bin_file);\r
    printf("\\n  Cleaned up binary matrix file '%s'.\\n", bin_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,C=`/**\r
 * BinaryHeaderProtocolDemo.c\r
 * Demonstrates designing a custom binary container file format with\r
 * Magic Number validation, schema versioning, and record chunk payloads.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdint.h>\r
#include <string.h>\r
\r
#define FILE_MAGIC 0x434F4445 // ASCII "CODE"\r
#define CURRENT_VERSION 2\r
\r
// Binary File Header (Fixed 16-byte metadata preamble)\r
typedef struct {\r
    uint32_t magic;         // 4 bytes: Identifier ("CODE")\r
    uint16_t version;       // 2 bytes: Schema version\r
    uint16_t record_count;  // 2 bytes: Total payload records\r
    uint32_t checksum;      // 4 bytes: Integrity check\r
    uint32_t reserved;      // 4 bytes: Future expansion padding\r
} __attribute__((packed)) FileHeader;\r
\r
// Payload Record\r
typedef struct {\r
    uint32_t id;\r
    char name[32];\r
    float marks;\r
} __attribute__((packed)) StudentRecord;\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("  CODER & ACCOTAX - BINARY FILE PROTOCOL & HEADER LAB   \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *custom_bin = "students_v2.db";\r
\r
    // 1. Prepare records\r
    StudentRecord students[2] = {\r
        {101, "Swadeep Sharma", 91.5f},\r
        {102, "Tuhina Mukherjee", 96.0f}\r
    };\r
\r
    // Calculate simple checksum\r
    uint32_t chk = 101 + 102 + (uint32_t)students[0].marks + (uint32_t)students[1].marks;\r
\r
    FileHeader header = {\r
        .magic = FILE_MAGIC,\r
        .version = CURRENT_VERSION,\r
        .record_count = 2,\r
        .checksum = chk,\r
        .reserved = 0\r
    };\r
\r
    printf("--- 1. WRITING STRUCTURED BINARY PROTOCOL FILE ---\\n");\r
    FILE *fp = fopen(custom_bin, "wb");\r
    if (fp == NULL) {\r
        perror("Failed to create binary protocol file");\r
        return 1;\r
    }\r
\r
    // Step A: Write 16-byte Header\r
    fwrite(&header, sizeof(FileHeader), 1, fp);\r
\r
    // Step B: Write Student Record Chunks\r
    fwrite(students, sizeof(StudentRecord), 2, fp);\r
    fclose(fp);\r
    printf("  Wrote Header (%zu bytes) + Payload (%zu bytes) to '%s'.\\n\\n",\r
           sizeof(FileHeader), sizeof(students), custom_bin);\r
\r
    // 2. Reading back with validation\r
    printf("--- 2. READING & VALIDATING BINARY HEADER ---\\n");\r
    fp = fopen(custom_bin, "rb");\r
    if (fp == NULL) {\r
        perror("Failed to read binary protocol file");\r
        return 1;\r
    }\r
\r
    FileHeader read_hdr;\r
    if (fread(&read_hdr, sizeof(FileHeader), 1, fp) != 1) {\r
        fprintf(stderr, "Failed to read header\\n");\r
        fclose(fp);\r
        return 1;\r
    }\r
\r
    // Verify Magic identifier\r
    if (read_hdr.magic != FILE_MAGIC) {\r
        fprintf(stderr, "[ERROR] Corrupted file! Magic 0x%X does not match expected 0x%X\\n",\r
                read_hdr.magic, FILE_MAGIC);\r
        fclose(fp);\r
        return 1;\r
    }\r
\r
    printf("  [HEADER OK] Magic: 0x%08X (\\"CODE\\") | Version: %u | Records: %u\\n",\r
           read_hdr.magic, read_hdr.version, read_hdr.record_count);\r
\r
    // Read payload records\r
    StudentRecord read_students[read_hdr.record_count];\r
    fread(read_students, sizeof(StudentRecord), read_hdr.record_count, fp);\r
    fclose(fp);\r
\r
    printf("\\n--- 3. DECODED PAYLOAD RECORDS ---\\n");\r
    for (int i = 0; i < read_hdr.record_count; i++) {\r
        printf("  [Record %d] ID: %u | Name: %-18s | Marks: %.1f\\n",\r
               i + 1, read_students[i].id, read_students[i].name, read_students[i].marks);\r
    }\r
\r
    // Cleanup\r
    remove(custom_bin);\r
    printf("\\n  Cleaned up custom protocol file '%s'.\\n", custom_bin);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,O=[{question:"What are the prototypes and return types of fwrite and fread in C?",answer:`Both functions are declared in <stdio.h> as:
size_t fwrite(const void *ptr, size_t size, size_t nmemb, FILE *stream);
size_t fread(void *ptr, size_t size, size_t nmemb, FILE *stream);
They return the number of full elements (not total bytes) successfully written or read.`},{question:"What does the return value of fread() indicate?",answer:"fread returns the count of complete elements transferred (up to nmemb). If the return value is less than nmemb, it indicates either an End-of-File (EOF) was encountered or a read error occurred. You must use feof() or ferror() to distinguish."},{question:"Why should we use binary mode ('rb', 'wb', 'ab') instead of text mode for struct serialization?",answer:"In text mode on Windows, newline characters (\\n) are automatically translated to carriage return + newline (\\r\\n), and byte 0x1A is treated as EOF. This character translation corrupts binary struct bytes, integer bit patterns, and float IEEE-754 bit representations."},{question:"What is structure padding and alignment, and how does it affect binary file portability?",answer:"Compilers insert padding bytes between struct members to align them on word boundaries (e.g. 4 or 8 bytes). Different compilers or CPU architectures (e.g., x86 32-bit vs x86-64 vs ARM) may have different padding rules, making raw struct dumps non-portable across different systems."},{question:"What is the danger of serializing a struct containing pointer members with fwrite?",answer:"Pointers hold transient virtual memory addresses. Writing a struct with a pointer only writes the 4/8-byte numerical address, not the data pointed to. When read back in another run or machine, that memory address is invalid, causing segmentation faults or garbage data."},{question:"How do you serialize structures that contain dynamically allocated strings or nested pointers?",answer:"You must use deep serialization: first write the length of the dynamic buffer (e.g., sizeof(int)), then write the actual string/buffer bytes with a second fwrite call. On reading, first read the length, allocate memory with malloc, and read the payload bytes."},{question:"Can fwrite write an entire array of 100 structs in a single call?",answer:"Yes. You can write: fwrite(studentArray, sizeof(Student), 100, fp); This performs a single contiguous memory block transfer from RAM to the OS file buffer, which is substantially faster than calling fwrite 100 times in a loop."},{question:"What is endianness, and how does it impact binary files?",answer:"Endianness refers to byte ordering in multi-byte data types (Little Endian vs Big Endian). A 4-byte integer like 0x12345678 is stored as 78 56 34 12 on x86/ARM (Little Endian). If read on a Big Endian CPU, it reads as 0x78563412 unless byte-swapped."},{question:"How can you pack a struct to eliminate padding bytes?",answer:"GCC and Clang support __attribute__((packed)), and MSVC supports #pragma pack(push, 1). This forces 1-byte alignment, removing internal holes. However, unaligned memory access may incur CPU performance penalties on some architectures."},{question:"Why is fwrite faster than formatted fprintf for large datasets?",answer:"fprintf requires parsing formatting strings, converting numbers to ASCII character sequences, and allocating temporary buffers. fwrite simply performs a direct memory copy (memcpy-like) of raw binary bytes into the stream buffer."},{question:"What happens if you pass NULL as the buffer pointer to fread or fwrite?",answer:"Passing NULL invokes Undefined Behavior (UB), almost always resulting in an immediate segmentation fault or access violation."},{question:"How does fwrite behave when the disk is completely full?",answer:"fwrite will write as many complete elements as can fit, then fail for subsequent elements. It returns a number less than nmemb, and ferror(fp) will evaluate to true (non-zero)."},{question:"What is the difference between fwrite(ptr, 1, totalBytes, fp) and fwrite(ptr, sizeof(Struct), count, fp)?",answer:"If writing fails halfway through an element, the first format returns the exact number of bytes written so far. The second format returns only the count of *fully written* structs. Functionally the disk writes identical bytes, but the return count reflects 1-byte units vs struct units."},{question:"Can binary files created with fwrite be viewed or edited in Notepad?",answer:"No. Binary files contain raw byte values (0x00 to 0xFF) including non-printable control codes, null bytes, and float representations. Notepad will display garbled glyphs and saving it will corrupt the binary structure."},{question:"How do you append a new struct record to an existing binary file?",answer:"Open the file with fopen(filename, 'ab') or 'ab+'. Then call fwrite(&newRecord, sizeof(Record), 1, fp); The file pointer is automatically anchored to the end of the file for write operations."},{question:"What happens if you read a file written with a 64-bit binary on a 32-bit compiled program?",answer:"If the struct contains pointers or long types (which are 8 bytes in 64-bit and 4 bytes in 32-bit), member offsets and struct sizes will differ, leading to severe field misalignment and garbage data."},{question:"What header types from <stdint.h> ensure consistent integer sizes for binary serialization?",answer:"Using fixed-width types like int32_t, uint32_t, int64_t, and int16_t guarantees exact byte sizes regardless of compiler target bitness (32-bit vs 64-bit)."},{question:"Is it safe to write a struct containing a union using fwrite?",answer:"Yes, but you must know which member of the union is active. The struct will write the entire size of the union (equal to its largest member). Storing a tag field (tagged union / enum) alongside is essential to interpret the data correctly on read."},{question:"Can fread cause a buffer overflow if the destination buffer is too small?",answer:"Yes. If the size * nmemb specified in fread exceeds the memory allocated at the destination pointer ptr, fread will overwrite adjacent memory, corrupting the stack or heap."},{question:"How do you count the total number of struct records in a binary file?",answer:"Seek to the end using fseek(fp, 0, SEEK_END); long size = ftell(fp); then calculate count = size / sizeof(Record); Ensure you rewind or seek back to the beginning before reading."},{question:"How does buffering work under the hood during fwrite?",answer:"fwrite copies bytes into an internal libc FILE buffer (typically 4KB or 8KB). When the buffer fills up, libc issues a write() / WriteFile() system call to transfer the block to the OS page cache."},{question:"What is data versioning in binary file headers?",answer:"Professional binary formats write a header struct containing a 'Magic Number' (e.g. 0x4D594442) and a 'Format Version' (e.g. 1, 2) at the start of the file. This allows future software to detect format mismatches and migrate legacy records."},{question:"Can we use memcmp to compare two struct variables read from a binary file?",answer:"Only if padding bytes were zeroed before writing (e.g., via memset(&rec, 0, sizeof(rec))). Otherwise, uninitialized garbage in padding bytes may cause memcmp to report inequality even if all active fields match."},{question:"What happens if a program crashes before fclose after multiple fwrite calls?",answer:"Data remaining in user-space libc stream buffers will be lost because it was never flushed to the OS kernel. Calling fflush(fp) periodically commits buffered data to the kernel."},{question:"What is the recommended idiom for reading all binary records with fread in a loop?",answer:"The recommended idiom is: while (fread(&record, sizeof(Record), 1, fp) == 1) { /* process record */ } This cleanly terminates when EOF is reached or a read error occurs."}],_=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 3 (MODULE 003_010)\r
BINARY STREAM I/O & STRUCT SERIALIZATION (FWRITE & FREAD)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. CORE CONCEPT & MOTIVATION\r
   - Text files store information as human-readable ASCII/UTF-8 character\r
     sequences (e.g. integer 123456 takes 6 bytes: '1','2','3','4','5','6').\r
   - Binary files store data exactly as it resides in RAM (e.g. int 123456\r
     takes 4 bytes: 0x40 0xE2 0x01 0x00 in Little Endian).\r
   - Direct memory block transfers via fread() and fwrite() bypass character\r
     encoding/decoding overhead, achieving peak I/O throughput.\r
\r
2. FUNCTION SIGNATURES\r
   size_t fwrite(const void *ptr, size_t size, size_t count, FILE *stream);\r
   size_t fread(void *ptr, size_t size, size_t count, FILE *stream);\r
   - ptr: Pointer to array or struct in memory.\r
   - size: Size of each element in bytes (usually sizeof(*ptr)).\r
   - count: Number of elements to transfer.\r
   - stream: Open file pointer in binary mode ("rb", "wb", "ab", "rb+", "wb+", "ab+").\r
   - Return Value: Number of full elements successfully read/written.\r
\r
3. GOLDEN RULES OF STRUCT SERIALIZATION\r
   - ALWAYS use fixed-size fields inside structs intended for disk serialization:\r
     char name[50]; instead of char *name;\r
   - NEVER serialize raw pointers: Pointers point to ephemeral virtual RAM\r
     addresses that become invalid immediately upon termination or relocation.\r
   - Zero out structs with memset(&rec, 0, sizeof(rec)) prior to population to\r
     avoid writing uninitialized garbage in memory alignment padding bytes.\r
   - Use <stdint.h> types (int32_t, uint32_t, etc.) for cross-platform bit consistency.\r
\r
4. IDIOMATIC READING LOOP\r
   Student s;\r
   while (fread(&s, sizeof(Student), 1, fp) == 1) {\r
       printf("Roll: %d, Name: %s\\n", s.rollNumber, s.name);\r
   }\r
\r
5. CALCULATING RECORD COUNT\r
   fseek(fp, 0, SEEK_END);\r
   long totalBytes = ftell(fp);\r
   long recordCount = totalBytes / sizeof(Student);\r
   rewind(fp);\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`;function k(){const[t,i]=a.useState(0),r=[{id:"ex1",title:"1. Struct Serialization (fread/fwrite)",file:R,filename:"BinaryStructIODemo.c",description:"Serializes arrays of complex student structures directly to disk in binary mode with fwrite() and restores them back into memory with fread().",lineByLine:[{line:'FILE *fp = fopen("students.bin", "wb");',explanation:"Opens the file in Binary Write mode ('wb'). This disables newline byte translations that would otherwise corrupt binary records."},{line:"fwrite(students, sizeof(Student), 3, fp);",explanation:"Writes all 3 student structs (144 bytes total) from RAM directly onto the disk in a single CPU instruction burst."},{line:"while (fread(&s, sizeof(Student), 1, fp) == 1)",explanation:"Golden binary reading loop! Reads exactly 1 struct (48 bytes) into variable 's'. Terminates cleanly the moment EOF is hit."}],output:`========================================================
   CODER & ACCOTAX - BINARY STRUCT I/O & SERIALIZATION  
========================================================

--- 1. SERIALIZING STRUCTURE ARRAY TO DISK (fwrite) ---
  Wrote 3 student records (144 bytes) to 'students.bin'.

--- 2. DESERIALIZING STRUCTURE ARRAY FROM DISK (fread) ---
  Successfully read 3 records from binary file:
  [Record 1] Roll: 101 | Name: Swadeep Sharma     | Marks: 88.50 | Status: Active
  [Record 2] Roll: 102 | Name: Tuhina Mukherjee   | Marks: 94.00 | Status: Active
  [Record 3] Roll: 103 | Name: Debangshu Roy      | Marks: 76.25 | Status: Inactive

  Cleaned up 'students.bin'.
========================================================`},{id:"ex2",title:"2. Raw Matrix Serialization",file:L,filename:"RawByteArrayDemo.c",description:"Demonstrates raw binary array and 2D floating-point matrix persistence with zero string-conversion overhead, preserving 100% mathematical precision.",lineByLine:[{line:"double source_matrix[3][3] = { ... };",explanation:"Declares a 3x3 matrix of double-precision floating numbers (72 raw bytes) in system memory."},{line:"fwrite(source_matrix, sizeof(double), 9, fp);",explanation:"Directly dumps all 9 doubles to disk. There is zero ASCII text formatting overhead, making it 10x to 100x faster than text I/O."},{line:"fread(dest_matrix, sizeof(double), 9, fp);",explanation:"Populates the uninitialized dest_matrix in RAM by pulling the raw bytes straight off storage."}],output:`========================================================
    CODER & ACCOTAX - RAW BINARY ARRAY SERIALIZATION    
========================================================

--- 1. WRITING RAW 3x3 DOUBLE MATRIX TO DISK ---
  Successfully wrote 9 double elements (72 bytes) to 'matrix_data.bin'.

--- 2. READING RAW BINARY MATRIX BACK INTO MEMORY ---
  Successfully read 9 double elements.

--- 3. RECONSTRUCTED MATRIX IN RAM ---
    [   1.00   0.00   0.00 ]
    [   0.00   1.00   0.00 ]
    [   0.50   0.50   1.00 ]

  Cleaned up binary matrix file 'matrix_data.bin'.
========================================================`},{id:"ex3",title:"3. Custom Binary File Header Protocol",file:C,filename:"BinaryHeaderProtocolDemo.c",description:"Designs a custom binary container format with a 16-byte metadata header, magic number (0x434F4445 / 'CODE'), schema versioning, and payload chunks.",lineByLine:[{line:"__attribute__((packed))",explanation:"Instructs the compiler to eliminate padding bytes between struct fields, ensuring binary file layout is consistent across 32-bit and 64-bit systems."},{line:"fwrite(&header, sizeof(FileHeader), 1, fp);",explanation:"Writes the 16-byte metadata preamble containing Magic ID ('CODE'), version number, and total record count."},{line:"if (read_hdr.magic != FILE_MAGIC) ...",explanation:"Validates that the file opened is genuine and not corrupted or belonging to another file format."}],output:`========================================================
  CODER & ACCOTAX - BINARY FILE PROTOCOL & HEADER LAB   
========================================================

--- 1. WRITING STRUCTURED BINARY PROTOCOL FILE ---
  Wrote Header (16 bytes) + Payload (80 bytes) to 'students_v2.db'.

--- 2. READING & VALIDATING BINARY HEADER ---
  [HEADER OK] Magic: 0x434F4445 ("CODE") | Version: 2 | Records: 2

--- 3. DECODED PAYLOAD RECORDS ---
  [Record 1] ID: 101 | Name: Swadeep Sharma     | Marks: 91.5
  [Record 2] ID: 102 | Name: Tuhina Mukherjee   | Marks: 96.0

  Cleaned up custom protocol file 'students_v2.db'.
========================================================`}];return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_010 · Topic 3"}),e.jsx("span",{className:"bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Binary Persistence"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Binary Stream I/O & Structure Serialization (fread & fwrite)"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Master high-performance binary persistence in C. Transfer exact RAM byte representations directly to and from secondary storage using ",e.jsx("code",{children:"fread()"})," and ",e.jsx("code",{children:"fwrite()"})," without string-parsing CPU overhead."]})]}),e.jsxs("section",{className:"space-y-5 bg-gradient-to-br from-purple-950/40 via-slate-800/40 to-slate-900 border border-purple-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl p-2 bg-purple-500/20 rounded-xl border border-purple-500/30",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"In Very Simple Terms: Text Mode vs Binary Mode"}),e.jsx("p",{className:"text-purple-300 text-xs md:text-sm font-medium",children:"English translation vs Instant RAM photograph"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📝"})," Text Mode (Slow Translation)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["When saving the number ",e.jsx("code",{children:"12345678"})," in text mode, C converts it into 8 individual character codes ('1','2','3'...). This takes CPU time and 8 whole bytes on disk!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-purple-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📸"})," Binary Mode (Instant Snapshot)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["Binary mode takes a direct memory snapshot of your variable in RAM. The integer ",e.jsx("code",{children:"12345678"})," is written as exactly 4 raw bytes. No formatting, no translation, ",e.jsx("strong",{children:"10x faster"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"💾"})," Photocopying a Struct (fwrite)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:[e.jsx("code",{children:"fwrite(&student, sizeof(Student), 1, fp)"})," is like photocopying an entire student ID card into a drawer with one quick motion. ",e.jsx("code",{children:"fread()"})," pulls the exact card back into RAM!"]})]})]}),e.jsxs("div",{className:"bg-purple-900/20 border border-purple-500/20 rounded-xl p-3 text-xs text-purple-200",children:["🔑 ",e.jsx("strong",{children:"The Binary Rule:"})," Always add ",e.jsx("code",{children:'"b"'})," to your fopen mode (e.g. ",e.jsx("code",{children:'"rb"'}),", ",e.jsx("code",{children:'"wb"'}),", ",e.jsx("code",{children:'"ab+"'}),'). Without "b", the operating system may alter byte values like ',e.jsx("code",{children:"0x0A (\\n)"})," into ",e.jsx("code",{children:"0x0D 0x0A (\\r\\n)"}),", corrupting binary integers and pointers!"]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Direct RAM Serialization & Memory Layout"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["Unlike text I/O which parses ASCII strings, binary I/O bypasses character conversion entirely. ",e.jsx("code",{children:"fwrite()"})," copies the raw bytes directly from a program's RAM buffer to disk, while ",e.jsx("code",{children:"fread()"})," reconstructs structures in memory in $O(1)$ hardware transfer time."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-purple-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-purple-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsxs("p",{children:["When benchmarking database performance with 100,000 student records in Barrackpore, Swadeep's ",e.jsx("code",{children:"fprintf/fscanf"})," program took 4.8 seconds to write and parse. Sukanta Hui transitioned the codebase to binary ",e.jsx("code",{children:"fwrite/fread"}),", cutting the runtime down to ",e.jsx("strong",{children:"0.04 seconds"}),"! Sukanta also showed Debangshu why ",e.jsx("code",{children:"#pragma pack(1)"})," is vital when exchanging binary files between 32-bit and 64-bit systems."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Binary Serialization Pipeline"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(40, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"230",height:"180",rx:"10",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#a5b4fc",className:"font-bold text-sm",children:"RAM: struct Student"}),e.jsx("rect",{x:"15",y:"45",width:"200",height:"25",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"62",fill:"#e0e7ff",className:"font-mono text-xs",children:"int roll = 101 (4B)"}),e.jsx("rect",{x:"15",y:"75",width:"200",height:"25",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"92",fill:"#e0e7ff",className:"font-mono text-xs",children:"char name[32] (32B)"}),e.jsx("rect",{x:"15",y:"105",width:"200",height:"25",fill:"#312e81",rx:"4"}),e.jsx("text",{x:"25",y:"122",fill:"#e0e7ff",className:"font-mono text-xs",children:"float marks = 94.0 (4B)"}),e.jsx("text",{x:"20",y:"160",fill:"#818cf8",className:"text-xs",children:"Total: 40 Bytes in RAM"})]}),e.jsxs("g",{transform:"translate(300, 100)",children:[e.jsx("rect",{x:"0",y:"0",width:"290",height:"80",rx:"8",fill:"#3b0764",stroke:"#d946ef",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"30",fill:"#f5d0fe",className:"font-bold text-xs font-mono",children:"fwrite(&s, 40, 1, fp);"}),e.jsx("text",{x:"15",y:"55",fill:"#e879f9",className:"text-xs",children:"Direct DMA byte stream copy (No text conversion)"})]}),e.jsxs("g",{transform:"translate(620, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"180",rx:"10",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#6ee7b7",className:"font-bold text-sm",children:"DISK: students.bin"}),e.jsx("rect",{x:"15",y:"45",width:"210",height:"110",fill:"#065f46",rx:"4"}),e.jsx("text",{x:"25",y:"70",fill:"#a7f3d0",className:"font-mono text-xs",children:"0x65 0x00 0x00 0x00 ..."}),e.jsx("text",{x:"25",y:"95",fill:"#a7f3d0",className:"font-mono text-xs",children:'"Swadeep Sharma\\0\\0..."'}),e.jsx("text",{x:"25",y:"120",fill:"#a7f3d0",className:"font-mono text-xs",children:"0x00 0x00 0xBC 0x42 ..."}),e.jsx("text",{x:"20",y:"170",fill:"#34d399",className:"text-xs",children:"Raw bit-exact byte persistence"})]})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Function Signatures & Return Values"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-purple-300 text-sm",children:"fwrite() Signature"}),e.jsx("code",{className:"text-amber-300 font-mono block bg-slate-950 p-2 rounded",children:"size_t fwrite(const void *ptr, size_t size, size_t count, FILE *stream);"}),e.jsxs("p",{className:"text-slate-300",children:["Returns the number of ",e.jsx("strong",{children:"full items"})," successfully written (NOT total bytes). If return value < count, a write error occurred."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-purple-300 text-sm",children:"fread() Signature"}),e.jsx("code",{className:"text-amber-300 font-mono block bg-slate-950 p-2 rounded",children:"size_t fread(void *ptr, size_t size, size_t count, FILE *stream);"}),e.jsx("p",{className:"text-slate-300",children:"Returns the number of items successfully read into memory. When reaching end-of-file, it returns a value less than count."})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Binary Stream Demonstrations"]}),e.jsx("p",{className:"text-slate-300 text-sm mt-1",children:"Explore 3 hands-on C programs with step-by-step line explanations and terminal outputs."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((n,s)=>e.jsx("button",{onClick:()=>i(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${t===s?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:n.title},n.id))})]}),e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/60 text-xs md:text-sm text-slate-300 flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"📋 Overview:"}),e.jsx("span",{children:r[t].description})]}),e.jsx(o,{fileModule:r[t].file,title:r[t].filename,editable:!1}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Plain-English Line-by-Line Code Breakdown:"]}),e.jsx("div",{className:"space-y-2",children:r[t].lineByLine.map((n,s)=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start gap-2 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80",children:[e.jsx("code",{className:"text-sky-300 font-mono text-[11px] sm:w-2/5 shrink-0 font-semibold bg-slate-900 px-2 py-1 rounded border border-slate-700/60",children:n.line}),e.jsx("span",{className:"text-slate-300 text-xs leading-relaxed",children:n.explanation})]},s))})]}),e.jsxs("div",{className:"rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-inner",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:r[t].output})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-rose-300",children:"Pitfall: Pointer Members in Serialized Structs"}),e.jsxs("p",{className:"text-slate-300",children:["Never serialize structs containing pointer fields (e.g., ",e.jsx("code",{children:"char *name;"}),"). ",e.jsx("code",{children:"fwrite"})," writes the 64-bit RAM memory address, which becomes an invalid dangling address when loaded in another run!"]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-emerald-300",children:"Best Practice: Structure Packing Padding (#pragma pack)"}),e.jsxs("p",{className:"text-slate-300",children:["Use ",e.jsx("code",{children:"#pragma pack(push, 1)"})," or fixed-width integer types (",e.jsx("code",{children:"uint32_t"}),") to guarantee cross-compiler struct alignment compatibility across different CPU architectures."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/60 p-5 rounded-2xl space-y-2 text-xs md:text-sm",children:[e.jsxs("h3",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"Why do high-throughput gaming engines and financial exchanges save game saves and order books in pure binary format rather than JSON or XML?"})]}),e.jsx("section",{children:e.jsx(l,{title:"Module 003_010 Topic 3 FAQs: Binary Stream I/O & Struct Serialization",questions:O})}),e.jsx("section",{children:e.jsx(d,{content:_,title:"Module 003_010 Topic 3 Note: Binary Stream I/O & Struct Serialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_010_topic3_note.txt"})}),e.jsx("section",{children:e.jsx(c,{note:"Binary I/O gives you bare-metal speed! Always verify that fread() and fwrite() return the exact number of elements you requested. If fread returns fewer elements, you either hit EOF or had a physical drive read error. — Sukanta Hui"})})]})}const X=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),F=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
#define DB_FILE "inventory.dat"\r
#define NAME_LEN 40\r
\r
/* Item Structure representing an inventory record */\r
typedef struct {\r
    int id;\r
    char name[NAME_LEN];\r
    int quantity;\r
    double price;\r
} Item;\r
\r
/* Helper to print an item */\r
void printItem(const Item *item, long recordNum, long byteOffset) {\r
    printf("Record #%-2ld (Offset %4ld bytes) -> ID: %-4d | %-20s | Qty: %-4d | Price: $%-7.2f\\n",\r
           recordNum, byteOffset, item->id, item->name, item->quantity, item->price);\r
}\r
\r
int main(void) {\r
    printf("=====================================================\\n");\r
    printf("  C Random Access File Positioning: fseek, ftell, rewind\\n");\r
    printf("=====================================================\\n\\n");\r
\r
    /* Initial dataset of 5 items */\r
    Item stock[] = {\r
        {1001, "Mechanical Keyboard", 45, 89.99},\r
        {1002, "Wireless Mouse",      120, 29.50},\r
        {1003, "4K UHD Monitor",      18, 349.00},\r
        {1004, "USB-C Hub Multiport", 85, 45.00},\r
        {1005, "Noise-Canceling Headset", 32, 129.95}\r
    };\r
    int totalRecords = sizeof(stock) / sizeof(stock[0]);\r
\r
    /* Step 1: Initialize database file with binary write */\r
    FILE *fp = fopen(DB_FILE, "wb+");\r
    if (fp == NULL) {\r
        perror("Error creating database file");\r
        return EXIT_FAILURE;\r
    }\r
\r
    fwrite(stock, sizeof(Item), totalRecords, fp);\r
    printf(">>> Initialized '%s' with %d records. Total File Size: %ld bytes.\\n\\n",\r
           DB_FILE, totalRecords, ftell(fp));\r
\r
    /* Step 2: Randomly read Record #3 (0-indexed index 2: 4K UHD Monitor) using SEEK_SET */\r
    int targetIndex = 2;\r
    long byteOffset = (long)(targetIndex * sizeof(Item));\r
    fseek(fp, byteOffset, SEEK_SET);\r
\r
    Item retrieved;\r
    fread(&retrieved, sizeof(Item), 1, fp);\r
    printf(">>> Jumped via SEEK_SET to byte %ld:\\n", byteOffset);\r
    printItem(&retrieved, targetIndex, byteOffset);\r
\r
    /* Step 3: Relative seek forward using SEEK_CUR */\r
    /* Current position is now at index 3 (after reading index 2).\r
       Let's jump +1 record forward to index 4 (last record). */\r
    fseek(fp, 0 * (long)sizeof(Item), SEEK_CUR); /* stays at index 3 */\r
    fseek(fp, 1 * (long)sizeof(Item), SEEK_CUR); /* skips index 3 to index 4 */\r
    long curPos = ftell(fp);\r
    fread(&retrieved, sizeof(Item), 1, fp);\r
    printf("\\n>>> Jumped +1 record forward via SEEK_CUR (offset %ld):\\n", curPos);\r
    printItem(&retrieved, 4, curPos);\r
\r
    /* Step 4: Seek from End using SEEK_END to read the last record directly */\r
    fseek(fp, -(long)sizeof(Item), SEEK_END);\r
    long endPos = ftell(fp);\r
    fread(&retrieved, sizeof(Item), 1, fp);\r
    printf("\\n>>> Jumped -sizeof(Item) from SEEK_END (offset %ld):\\n", endPos);\r
    printItem(&retrieved, totalRecords - 1, endPos);\r
\r
    /* Step 5: In-place update of Record #2 (Wireless Mouse: ID 1002) */\r
    int updateIndex = 1;\r
    long updateOffset = (long)(updateIndex * sizeof(Item));\r
    fseek(fp, updateOffset, SEEK_SET);\r
    fread(&retrieved, sizeof(Item), 1, fp);\r
\r
    printf("\\n>>> Updating Record #%d in-place:\\n", updateIndex);\r
    printf("    Before update -> Qty: %d, Price: $%.2f\\n", retrieved.quantity, retrieved.price);\r
\r
    /* Modify in RAM */\r
    retrieved.quantity += 50;   /* received fresh shipment */\r
    retrieved.price = 24.99;    /* promotional discount */\r
\r
    /* Move file pointer back to record position to overwrite */\r
    fseek(fp, updateOffset, SEEK_SET);\r
    fwrite(&retrieved, sizeof(Item), 1, fp);\r
    fflush(fp);\r
\r
    /* Step 6: Rewind and display entire updated file */\r
    printf("\\n-----------------------------------------------------\\n");\r
    printf(">>> Rewinding file with rewind() and displaying full database:\\n\\n");\r
    rewind(fp);\r
\r
    long recCount = 0;\r
    while (fread(&retrieved, sizeof(Item), 1, fp) == 1) {\r
        printItem(&retrieved, recCount, (long)(recCount * sizeof(Item)));\r
        recCount++;\r
    }\r
\r
    fclose(fp);\r
    printf("\\n=== Random Access Operations Completed Successfully ===\\n");\r
    return EXIT_SUCCESS;\r
}\r
`,D=`/**\r
 * FileReverseReaderDemo.c\r
 * Demonstrates random-access seeking from the end of a file (SEEK_END)\r
 * using negative byte offsets with fseek() to read characters and lines in reverse.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("   CODER & ACCOTAX - REVERSE FILE SEEKING LAB           \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *text_file = "reverse_sample.txt";\r
\r
    // 1. Create a sample text file\r
    FILE *fp = fopen(text_file, "w");\r
    if (fp == NULL) {\r
        perror("Error creating file");\r
        return 1;\r
    }\r
\r
    fputs("BARRACKPORE_SYSTEMS_LAB_2026", fp);\r
    fclose(fp);\r
\r
    // 2. Open and inspect total file size using ftell and SEEK_END\r
    fp = fopen(text_file, "r");\r
    if (fp == NULL) {\r
        perror("Error opening file for reverse reading");\r
        return 1;\r
    }\r
\r
    // Seek to the end of the file\r
    fseek(fp, 0, SEEK_END);\r
    long file_size = ftell(fp);\r
    printf("--- 1. FILE SIZE INSPECTION ---\\n");\r
    printf("  Target File : '%s'\\n", text_file);\r
    printf("  Total Size  : %ld bytes\\n\\n", file_size);\r
\r
    // 3. Read backward character by character\r
    printf("--- 2. READING CHARACTERS IN REVERSE ORDER ---\\n");\r
    printf("  Reverse Output: ");\r
\r
    for (long offset = 1; offset <= file_size; offset++) {\r
        // Move backward from SEEK_END\r
        fseek(fp, -offset, SEEK_END);\r
        int ch = fgetc(fp);\r
        if (ch != EOF) {\r
            putchar(ch);\r
        }\r
    }\r
    printf("\\n\\n");\r
\r
    // 4. Demonstrate rewind()\r
    printf("--- 3. RESETTING TO START WITH rewind() ---\\n");\r
    rewind(fp);\r
    printf("  After rewind(), ftell() position = %ld (Byte 0)\\n", ftell(fp));\r
    char first_ten[11] = {0};\r
    fread(first_ten, sizeof(char), 10, fp);\r
    printf("  First 10 characters: \\"%s\\"\\n", first_ten);\r
\r
    fclose(fp);\r
\r
    // Cleanup\r
    remove(text_file);\r
    printf("\\n  Cleaned up temporary file '%s'.\\n", text_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,B=`/**\r
 * InPlaceRecordModifierDemo.c\r
 * Demonstrates high-speed random access record mutation on disk.\r
 * Modifies an arbitrary record in place without reading or rewriting\r
 * the remaining file contents.\r
 *\r
 * Educator: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
#include <string.h>\r
\r
typedef struct {\r
    int id;\r
    char name[32];\r
    int score;\r
    char grade;\r
} StudentItem;\r
\r
void print_all_records(const char *filename) {\r
    FILE *fp = fopen(filename, "rb");\r
    if (fp == NULL) return;\r
\r
    StudentItem s;\r
    int index = 0;\r
    while (fread(&s, sizeof(StudentItem), 1, fp) == 1) {\r
        printf("  [Slot %d] ID: %d | Name: %-16s | Score: %3d | Grade: %c\\n",\r
               index++, s.id, s.name, s.score, s.grade);\r
    }\r
    fclose(fp);\r
}\r
\r
int main(void) {\r
    printf("========================================================\\n");\r
    printf("  CODER & ACCOTAX - IN-PLACE RECORD MODIFIER LAB        \\n");\r
    printf("========================================================\\n\\n");\r
\r
    const char *db_file = "students_db.bin";\r
\r
    // 1. Initialize binary file with 4 records\r
    StudentItem initial_data[4] = {\r
        {101, "Swadeep", 85, 'B'},\r
        {102, "Tuhina", 92, 'A'},\r
        {103, "Abhronila", 88, 'B'},\r
        {104, "Debangshu", 74, 'C'}\r
    };\r
\r
    FILE *fp = fopen(db_file, "wb");\r
    if (fp == NULL) {\r
        perror("Error creating database file");\r
        return 1;\r
    }\r
    fwrite(initial_data, sizeof(StudentItem), 4, fp);\r
    fclose(fp);\r
\r
    printf("--- 1. INITIAL DATABASE RECORDS ---\\n");\r
    print_all_records(db_file);\r
\r
    // 2. Perform in-place update of Slot 2 (Abhronila's re-evaluation)\r
    printf("\\n--- 2. UPDATING SLOT 2 (Abhronila) IN-PLACE VIA fseek() ---\\n");\r
    fp = fopen(db_file, "rb+"); // Read + Write binary\r
    if (fp == NULL) {\r
        perror("Error opening database in rb+ mode");\r
        return 1;\r
    }\r
\r
    int target_slot = 2; // 0-indexed\r
    long byte_offset = target_slot * sizeof(StudentItem);\r
\r
    // Seek directly to slot 2 in O(1) time\r
    fseek(fp, byte_offset, SEEK_SET);\r
\r
    // Read existing record\r
    StudentItem target;\r
    fread(&target, sizeof(StudentItem), 1, fp);\r
    printf("  Before: Name: %s, Score: %d, Grade: %c\\n", target.name, target.score, target.grade);\r
\r
    // Update fields in memory\r
    target.score = 98;\r
    target.grade = 'A';\r
\r
    // Seek back to the start of this slot before overwriting!\r
    fseek(fp, byte_offset, SEEK_SET);\r
\r
    // Write updated struct in-place\r
    fwrite(&target, sizeof(StudentItem), 1, fp);\r
    fclose(fp);\r
    printf("  After : Name: %s, Score: %d, Grade: %c\\n", target.name, target.score, target.grade);\r
    printf("  [SUCCESS] Overwrote slot %d at byte offset %ld directly on disk!\\n",\r
           target_slot, byte_offset);\r
\r
    // 3. Display updated database\r
    printf("\\n--- 3. DATABASE STATE AFTER IN-PLACE UPDATE ---\\n");\r
    print_all_records(db_file);\r
\r
    // Cleanup\r
    remove(db_file);\r
    printf("\\n  Cleaned up temporary database '%s'.\\n", db_file);\r
    printf("========================================================\\n");\r
\r
    return 0;\r
}\r
`,U=[{question:"What is random access in C file handling, and how does it differ from sequential access?",answer:"Sequential access reads or writes bytes strictly from start to finish in linear order. Random access allows jumping directly to any arbitrary byte offset in a file instantaneously without reading intermediate data, using functions like fseek() and ftell()."},{question:"What is the prototype and return value of fseek()?",answer:`int fseek(FILE *stream, long offset, int whence);
It returns 0 on success, and non-zero (-1) on error. On failure, errno is set (e.g. EINVAL or ESPIPE for pipes/sockets).`},{question:"What are the three standard origin constants used as the 'whence' parameter in fseek()?",answer:`1. SEEK_SET (0): Relative to the beginning of the file.
2. SEEK_CUR (1): Relative to the current file pointer position.
3. SEEK_END (2): Relative to the end of the file.`},{question:"What is the function of ftell()?",answer:`long ftell(FILE *stream);
It returns the current byte offset of the file position indicator from the beginning of the file, or -1L on error.`},{question:"What does the rewind() function do?",answer:`void rewind(FILE *stream);
It resets the file position indicator to the very beginning of the stream (equivalent to (void)fseek(stream, 0L, SEEK_SET)) and additionally clears both error and EOF indicators for the stream.`},{question:"How do you calculate the byte size of any file using fseek and ftell?",answer:`fseek(fp, 0, SEEK_END);
long fileSize = ftell(fp);
rewind(fp); // or fseek(fp, 0, SEEK_SET);
This moves the pointer to the end, reads the offset (total bytes), and returns the pointer to the start.`},{question:"How do you calculate the byte offset of the Nth record in a binary file?",answer:`For 0-indexed records: long offset = (long)N * sizeof(RecordType);
fseek(fp, offset, SEEK_SET);`},{question:"Can fseek seek past the end of a file?",answer:"Yes, seeking past EOF is permissible in C. If you subsequently write data beyond EOF, the OS creates a 'file hole' (sparse file) filled with zero bytes between the old EOF and the new write location."},{question:"Why does fseek have limitations in text mode on Windows?",answer:"In text mode on Windows, \\r\\n carriage-return conversions alter byte offsets dynamically. In text streams, fseek() is only guaranteed to work with SEEK_SET using an offset previously returned by ftell() on that same stream, or with an offset of 0."},{question:"What is the 2 GB / 4 GB file size limitation with fseek and ftell, and how is it solved?",answer:"Because ftell and fseek use signed 'long' (32-bit on Windows and 32-bit Linux), maximum addressable file size is 2 GB. POSIX provides fseeko() / ftello() with 64-bit 'off_t', and C standard provides fgetpos() / fsetpos() with 'fpos_t'."},{question:"What is the purpose of fgetpos() and fsetpos()?",answer:`int fgetpos(FILE *stream, fpos_t *pos);
int fsetpos(FILE *stream, const fpos_t *pos);
They record and restore file positions using an opaque fpos_t object that can handle extremely large files and non-trivial multibyte character shift states.`},{question:"How do you perform an in-place update of a single record in a binary file?",answer:`1. Open in update mode ('rb+' or 'r+b').
2. Seek to record: fseek(fp, index * sizeof(Rec), SEEK_SET);
3. Read record: fread(&rec, sizeof(Rec), 1, fp);
4. Modify record fields in RAM.
5. Seek back: fseek(fp, index * sizeof(Rec), SEEK_SET);
6. Overwrite: fwrite(&rec, sizeof(Rec), 1, fp);
7. Flush: fflush(fp);`},{question:"Why must you seek between a read and a write in update mode ('r+', 'w+', 'a+')?",answer:"The ANSI C standard requires that an input operation cannot be directly followed by an output operation without an intervening call to fflush, fseek, fsetpos, or rewind (and vice versa) to synchronize internal I/O stream buffers."},{question:"Can you use fseek on stdin, stdout, or network sockets?",answer:"No. Interactive streams like stdin, stdout, stderr, pipes, and sockets are non-seekable. Calling fseek on them fails and returns -1 with errno set to ESPIPE (Illegal seek)."},{question:"What is the difference between SEEK_CUR with a positive vs negative offset?",answer:"A positive offset moves the file indicator forward towards EOF; a negative offset moves the file indicator backward towards the start of the file."},{question:"How do you jump to read the very last record in a binary file?",answer:`fseek(fp, -(long)sizeof(Record), SEEK_END);
fread(&lastRec, sizeof(Record), 1, fp);`},{question:"What happens if you seek to a negative offset before SEEK_SET?",answer:"Seeking before the beginning of the file is an error. fseek returns -1, and the file position remains unchanged."},{question:"Does fseek clear the End-of-File (EOF) indicator?",answer:"Yes, successful calls to fseek, fsetpos, and rewind clear the EOF indicator on the stream."},{question:"Does fseek clear the error indicator (ferror)?",answer:"No. fseek does not clear error indicators. Only rewind() or clearerr() clears the ferror condition."},{question:"Why is random access in binary files O(1) time complexity?",answer:"Because all struct records have an identical fixed size, the byte address is computed with a simple multiplication: address = index * record_size. The OS file system maps this to disk sectors instantly without scanning."},{question:"Can variable-length text records support O(1) random access?",answer:"Not directly, because line lengths vary. To achieve fast random access on text or variable data, you must build an auxiliary index file storing fixed-size (Key, ByteOffset) pairs."},{question:"How does OS file buffering interact with fseek?",answer:"When fseek moves outside the current libc buffer window, the dirty buffer is flushed (if modified) and the buffer is discarded. The next read/write causes the OS to fetch a new 4KB/8KB disk sector."},{question:"What is a sparse file created by seeking past EOF?",answer:"A file where large blocks of zeros are stored efficiently as metadata without consuming physical disk allocation blocks until non-zero data is actually written to them."},{question:"How do you verify whether an fseek operation succeeded?",answer:"Always check the return value: if (fseek(fp, offset, whence) != 0) { perror('fseek failed'); /* handle error */ }"},{question:"What is the difference between 'r+' and 'w+' when performing random access?",answer:"'r+' opens an existing file without truncating it, allowing random reads and writes anywhere. 'w+' immediately truncates (wipes) the file to 0 bytes before opening, destroying existing content."}],M=`======================================================================\r
C LANGUAGE LESSON NOTE: TOPIC 4 (MODULE 003_010)\r
RANDOM ACCESS FILE POSITIONING (FSEEK, FTELL, REWIND, FGETPOS, FSETPOS)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE & SHYAMNAGAR)\r
======================================================================\r
\r
1. RANDOM ACCESS FUNDAMENTALS\r
   - Unlike sequential access (O(N) scanning from byte 0), random access\r
     moves the file position indicator directly to any arbitrary byte in O(1) time.\r
   - Ideal for indexed databases, binary search on sorted files, and in-place updates.\r
\r
2. KEY FUNCTIONS & CONSTANTS\r
   - fseek(FILE *fp, long offset, int whence);\r
     Returns 0 on success, non-zero on failure.\r
     Whence options:\r
       * SEEK_SET (0) -> Offset from Start of File\r
       * SEEK_CUR (1) -> Offset from Current Pointer Position\r
       * SEEK_END (2) -> Offset from End of File (EOF)\r
   - ftell(FILE *fp);\r
     Returns current byte position as long (or -1L on error).\r
   - rewind(FILE *fp);\r
     Equivalent to (void)fseek(fp, 0L, SEEK_SET) + clears EOF and error flags.\r
\r
3. ESSENTIAL FORMULAS\r
   - Jump to Nth record (0-indexed):\r
     fseek(fp, (long)N * sizeof(Record), SEEK_SET);\r
   - Calculate Total File Size:\r
     fseek(fp, 0, SEEK_END);\r
     long size = ftell(fp);\r
   - Jump to Last Record:\r
     fseek(fp, -(long)sizeof(Record), SEEK_END);\r
\r
4. IN-PLACE RECORD UPDATE WORKFLOW\r
   1. fseek to target record offset.\r
   2. fread record into RAM buffer.\r
   3. Modify struct members.\r
   4. fseek back to target record offset (CRITICAL: rewind file pointer).\r
   5. fwrite updated struct to disk.\r
   6. fflush(fp) to commit stream buffer to kernel.\r
\r
5. LARGE FILE POSITIONING\r
   - For files > 2GB (where 32-bit signed long overflows):\r
     Use fgetpos(fp, &pos) and fsetpos(fp, &pos) with fpos_t,\r
     or POSIX fseeko() / ftello() with off_t.\r
\r
======================================================================\r
Copyright (c) Sukanta Hui - C Programming Master Series\r
======================================================================\r
`;function W(){const[t,i]=a.useState(0),r=[{id:"ex1",title:"1. Direct Record Index Seeking",file:F,filename:"RandomAccessFileDemo.c",description:"Jumps to arbitrary record indexes in O(1) time using fseek(SEEK_SET), queries byte positions with ftell(), and resets with rewind().",lineByLine:[{line:"fseek(fp, index * sizeof(Employee), SEEK_SET);",explanation:"Calculates byte offset and commands the file system to position the cursor directly at Record 4 in O(1) instant time."},{line:"long pos = ftell(fp);",explanation:"Queries the stream indicator to confirm the exact byte offset (e.g. byte 144) before performing reads."},{line:"rewind(fp);",explanation:"Instantly resets the file stream position back to byte 0 (start of file) and clears stream EOF indicators."}],output:`========================================================
   CODER & ACCOTAX - RANDOM ACCESS FILE POSITIONING LAB 
========================================================

--- 1. INITIALIZING BINARY DATASET (5 RECORDS) ---
  Wrote 5 records (240 bytes) to 'employees.dat'.

--- 2. RANDOM SEEK: JUMPING DIRECTLY TO RECORD 4 (INDEX 3) ---
  Offset for record 3: 144 bytes
  Position before read (ftell): 144
  [Target Found] ID: 104 | Name: Debangshu Roy      | Dept: Security
  Position after read (ftell): 192

--- 3. JUMPING TO FIRST RECORD VIA rewind() ---
  After rewind(), ftell() returns: 0
  [Record 0] ID: 101 | Name: Swadeep Sharma     | Dept: Systems Eng

  Cleaned up 'employees.dat'.
========================================================`},{id:"ex2",title:"2. Reverse File Seeking (SEEK_END)",file:D,filename:"FileReverseReaderDemo.c",description:"Measures exact file size with fseek(0, SEEK_END) and ftell(), then reads characters in reverse order using negative seek offsets.",lineByLine:[{line:"fseek(fp, 0, SEEK_END); long sz = ftell(fp);",explanation:"The industry-standard 2-line pattern to query the total file size in bytes by jumping to the end and checking offset."},{line:"fseek(fp, -offset, SEEK_END);",explanation:"Uses a negative offset relative to SEEK_END to step backward character-by-character from the end toward the start."},{line:"int ch = fgetc(fp); putchar(ch);",explanation:"Reads each byte from the backward position and prints it to the terminal."}],output:`========================================================
   CODER & ACCOTAX - REVERSE FILE SEEKING LAB           
========================================================

--- 1. FILE SIZE INSPECTION ---
  Target File : 'reverse_sample.txt'
  Total Size  : 28 bytes

--- 2. READING CHARACTERS IN REVERSE ORDER ---
  Reverse Output: 6202_BAL_SMETSYS_EROPKCARAB

--- 3. RESETTING TO START WITH rewind() ---
  After rewind(), ftell() position = 0 (Byte 0)
  First 10 characters: "BARRACKPOR"

  Cleaned up temporary file 'reverse_sample.txt'.
========================================================`},{id:"ex3",title:"3. In-Place Record Mutation (rb+)",file:B,filename:"InPlaceRecordModifierDemo.c",description:"Performs in-place updates of a specific record in a persistent binary database without reading or rewriting any other part of the file.",lineByLine:[{line:'FILE *fp = fopen(db_file, "rb+");',explanation:"Opens the database in Read/Write Binary mode. Existing records are preserved and available for random seeking."},{line:"long byte_offset = target_slot * sizeof(StudentItem);",explanation:"Calculates the exact byte coordinate on disk where slot 2 (Abhronila) is stored."},{line:"fseek(fp, byte_offset, SEEK_SET);",explanation:"Jumps the disk pointer straight to that byte offset so we can read or write slot 2 directly."},{line:"fseek(fp, byte_offset, SEEK_SET); fwrite(&target, sizeof(StudentItem), 1, fp);",explanation:"Seeks back to the slot boundary and overwrites the struct in-place without touching any other records in the file."}],output:`========================================================
  CODER & ACCOTAX - IN-PLACE RECORD MODIFIER LAB        
========================================================

--- 1. INITIAL DATABASE RECORDS ---
  [Slot 0] ID: 101 | Name: Swadeep          | Score:  85 | Grade: B
  [Slot 1] ID: 102 | Name: Tuhina           | Score:  92 | Grade: A
  [Slot 2] ID: 103 | Name: Abhronila        | Score:  88 | Grade: B
  [Slot 3] ID: 104 | Name: Debangshu        | Score:  74 | Grade: C

--- 2. UPDATING SLOT 2 (Abhronila) IN-PLACE VIA fseek() ---
  Before: Name: Abhronila, Score: 88, Grade: B
  After : Name: Abhronila, Score: 98, Grade: A
  [SUCCESS] Overwrote slot 2 at byte offset 88 directly on disk!

--- 3. DATABASE STATE AFTER IN-PLACE UPDATE ---
  [Slot 0] ID: 101 | Name: Swadeep          | Score:  85 | Grade: B
  [Slot 1] ID: 102 | Name: Tuhina           | Score:  92 | Grade: A
  [Slot 2] ID: 103 | Name: Abhronila        | Score:  98 | Grade: A
  [Slot 3] ID: 104 | Name: Debangshu        | Score:  74 | Grade: C

  Cleaned up temporary database 'students_db.bin'.
========================================================`}];return e.jsxs("div",{className:"space-y-12 bg-slate-900 text-slate-200 p-4 md:p-8 rounded-2xl border border-slate-800",children:[e.jsxs("header",{className:"space-y-3 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Module 003_010 · Topic 4"}),e.jsx("span",{className:"bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-semibold",children:"Random Access Navigation"})]}),e.jsx("h1",{className:"text-3xl md:text-4xl font-extrabold text-white tracking-tight",children:"Random Access File Positioning: fseek(), ftell() & rewind()"}),e.jsxs("p",{className:"text-slate-400 text-base max-w-4xl leading-relaxed",children:["Navigate anywhere inside a file in constant $O(1)$ time. Master byte-offset manipulation with ",e.jsx("code",{children:"fseek()"}),", position inspection with ",e.jsx("code",{children:"ftell()"}),", and stream resets with ",e.jsx("code",{children:"rewind()"}),"."]})]}),e.jsxs("section",{className:"space-y-5 bg-gradient-to-br from-amber-950/40 via-slate-800/40 to-slate-900 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl p-2 bg-amber-500/20 rounded-xl border border-amber-500/30",children:"💡"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"In Very Simple Terms: Cassette Tape vs Digital Audio Player"}),e.jsx("p",{className:"text-amber-300 text-xs md:text-sm font-medium",children:"Why sequential reading is slow and how random seeking changes everything"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-rose-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📼"})," Sequential Access (Old Cassette)"]}),e.jsx("p",{className:"text-slate-300 text-xs leading-relaxed",children:"If you want to hear song #10 on an old cassette tape, you have to fast-forward through songs 1 to 9. In standard file reading, you would have to read and discard all earlier records."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🎛️"})," Random Access (fseek Remote)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:["With ",e.jsx("code",{children:"fseek(fp, index * sizeof(Record), SEEK_SET)"}),", you tap directly on record #50,000 in ",e.jsx("strong",{children:"1 microsecond"}),"! The disk arm jumps straight to that byte offset without reading anything else."]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/60 rounded-xl p-4 space-y-2",children:[e.jsxs("div",{className:"text-emerald-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📍"})," The Digital Meter (ftell & rewind)"]}),e.jsxs("p",{className:"text-slate-300 text-xs leading-relaxed",children:[e.jsx("code",{children:"ftell(fp)"})," is the dashboard odometer telling you: ",e.jsx("em",{children:'"You are currently at byte 144."'})," ",e.jsx("code",{children:"rewind(fp)"})," is the reset button that instantly snaps you back to byte 0!"]})]})]}),e.jsxs("div",{className:"bg-amber-900/20 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-200",children:["📍 ",e.jsx("strong",{children:"The 3 Seek Anchor Points:"}),e.jsxs("ul",{className:"mt-1.5 space-y-0.5 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("code",{children:"SEEK_SET"}),": Starting reference is the very beginning of the file (Byte 0)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"SEEK_CUR"}),": Starting reference is the current position where the cursor is right now."]}),e.jsxs("li",{children:[e.jsx("code",{children:"SEEK_END"}),": Starting reference is the end of the file (use negative offsets to move backwards)."]})]})]})]}),e.jsxs("section",{className:"space-y-4 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-300 flex items-center gap-2",children:[e.jsx("span",{children:"📖"})," Topic Description: Constant-Time Record Navigation & In-Place Updates"]}),e.jsxs("div",{className:"space-y-3 text-slate-300 text-sm md:text-base leading-relaxed",children:[e.jsxs("p",{children:["When managing persistent datasets containing millions of records, reading sequentially from the beginning is prohibitively slow ($O(N)$). Fixed-size binary records enable constant-time ($O(1)$) random seeking directly to byte offset: ",e.jsx("code",{children:"offset = index * sizeof(Record)"}),"."]}),e.jsxs("div",{className:"bg-slate-900/60 p-4 rounded-xl border-l-4 border-amber-500 text-xs md:text-sm text-slate-300 space-y-2",children:[e.jsx("p",{className:"font-semibold text-amber-300",children:"🏫 Classroom Story at Coder & AccoTax (Barrackpore):"}),e.jsxs("p",{children:["In our Barrackpore lab, Abhronila wanted to update student #450's grade. She originally opened the file, read 449 records into a massive array, updated #450, and rewrote all 500 records back to disk. Sukanta Hui introduced ",e.jsx("code",{children:"fseek()"})," in ",e.jsx("code",{children:'"rb+"'})," mode, demonstrating how to jump straight to byte ",e.jsx("code",{children:"450 * sizeof(StudentRecord)"})," and overwrite just that single 48-byte record in place without touching any other records!"]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"⚙️ Semantic Visual Diagram: Random Access Navigation Mechanics"}),e.jsx("div",{className:"bg-slate-950 p-6 rounded-2xl border border-slate-800 overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[750px] font-sans",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(50, 45)",children:[e.jsx("rect",{x:"0",y:"0",width:"220",height:"35",rx:"6",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"25",y:"22",fill:"#a5b4fc",className:"font-mono text-xs font-bold",children:"SEEK_SET (Offset 0)"}),e.jsx("rect",{x:"280",y:"0",width:"220",height:"35",rx:"6",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"305",y:"22",fill:"#6ee7b7",className:"font-mono text-xs font-bold",children:"SEEK_CUR (Current Byte)"}),e.jsx("rect",{x:"560",y:"0",width:"220",height:"35",rx:"6",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1.5"}),e.jsx("text",{x:"585",y:"22",fill:"#fca5a5",className:"font-mono text-xs font-bold",children:"SEEK_END (End of File)"})]}),e.jsxs("g",{transform:"translate(50, 110)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"70",rx:"8",fill:"#1e293b",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"15",y:"30",fill:"#94a3b8",className:"font-bold text-xs",children:"Record 0 [0 - 47B]"}),e.jsx("text",{x:"15",y:"52",fill:"#64748b",className:"font-mono text-xs",children:"ID: 101 (Swadeep)"}),e.jsx("rect",{x:"195",y:"0",width:"180",height:"70",rx:"8",fill:"#1e293b",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"210",y:"30",fill:"#94a3b8",className:"font-bold text-xs",children:"Record 1 [48 - 95B]"}),e.jsx("text",{x:"210",y:"52",fill:"#64748b",className:"font-mono text-xs",children:"ID: 102 (Tuhina)"}),e.jsx("rect",{x:"390",y:"0",width:"180",height:"70",rx:"8",fill:"#312e81",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("text",{x:"405",y:"30",fill:"#c7d2fe",className:"font-bold text-xs",children:"Record 2 [96 - 143B]"}),e.jsx("text",{x:"405",y:"52",fill:"#a5b4fc",className:"font-mono text-xs font-bold",children:"🎯 TARGET SEEK"}),e.jsx("rect",{x:"585",y:"0",width:"180",height:"70",rx:"8",fill:"#1e293b",stroke:"#475569",strokeWidth:"1.5"}),e.jsx("text",{x:"600",y:"30",fill:"#94a3b8",className:"font-bold text-xs",children:"Record 3 [144 - 191B]"}),e.jsx("text",{x:"600",y:"52",fill:"#64748b",className:"font-mono text-xs",children:"ID: 104 (Debangshu)"})]}),e.jsx("path",{d:"M 50 100 Q 250 85 480 105",fill:"none",stroke:"#f59e0b",strokeWidth:"2.5",strokeDasharray:"6,4"}),e.jsx("text",{x:"200",y:"90",fill:"#fbbf24",className:"font-mono text-xs font-bold",children:"fseek(fp, 2 * 48, SEEK_SET) → O(1) Jump"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-sky-300",children:"🔍 Deep Technical Breakdown: Seeking Math & Signatures"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm",children:"fseek()"}),e.jsx("code",{className:"text-emerald-300 font-mono block bg-slate-950 p-2 rounded",children:"int fseek(FILE *fp, long offset, int whence);"}),e.jsxs("p",{className:"text-slate-300",children:["Moves stream position to byte offset relative to ",e.jsx("code",{children:"whence"})," (",e.jsx("code",{children:"SEEK_SET"}),", ",e.jsx("code",{children:"SEEK_CUR"}),", ",e.jsx("code",{children:"SEEK_END"}),"). Returns 0 on success."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm",children:"ftell()"}),e.jsx("code",{className:"text-emerald-300 font-mono block bg-slate-950 p-2 rounded",children:"long ftell(FILE *fp);"}),e.jsxs("p",{className:"text-slate-300",children:["Returns current byte position offset (0-indexed). Frequently used with ",e.jsx("code",{children:"fseek(fp, 0, SEEK_END)"})," to determine file size."]})]}),e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700 space-y-2",children:[e.jsx("h3",{className:"font-bold text-amber-300 text-sm",children:"rewind()"}),e.jsx("code",{className:"text-emerald-300 font-mono block bg-slate-950 p-2 rounded",children:"void rewind(FILE *fp);"}),e.jsxs("p",{className:"text-slate-300",children:["Equivalent to ",e.jsx("code",{children:"(void)fseek(fp, 0L, SEEK_SET)"}),", and also clears error and EOF indicators for the stream."]})]})]})]}),e.jsxs("section",{className:"space-y-6 bg-slate-800/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg",children:[e.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Example Section: Random Access Demonstrations"]}),e.jsx("p",{className:"text-slate-300 text-sm mt-1",children:"Explore 3 practical C programs with step-by-step line explanations and terminal outputs."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:r.map((n,s)=>e.jsx("button",{onClick:()=>i(s),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${t===s?"bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700"}`,children:n.title},n.id))})]}),e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"bg-slate-900/60 p-3.5 rounded-xl border border-slate-700/60 text-xs md:text-sm text-slate-300 flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"📋 Overview:"}),e.jsx("span",{children:r[t].description})]}),e.jsx(o,{fileModule:r[t].file,title:r[t].filename,editable:!1}),e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 md:p-5 space-y-3 shadow-md",children:[e.jsxs("div",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5",children:[e.jsx("span",{children:"🔍"})," Plain-English Line-by-Line Code Breakdown:"]}),e.jsx("div",{className:"space-y-2",children:r[t].lineByLine.map((n,s)=>e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start gap-2 bg-slate-950/70 p-3 rounded-lg border border-slate-800/80",children:[e.jsx("code",{className:"text-sky-300 font-mono text-[11px] sm:w-2/5 shrink-0 font-semibold bg-slate-900 px-2 py-1 rounded border border-slate-700/60",children:n.line}),e.jsx("span",{className:"text-slate-300 text-xs leading-relaxed",children:n.explanation})]},s))})]}),e.jsxs("div",{className:"rounded-xl border border-slate-700 bg-slate-950 p-4 shadow-inner",children:[e.jsxs("div",{className:"text-xs font-semibold text-sky-400 mb-2 flex items-center gap-2",children:[e.jsx("span",{children:"🖥️"})," Expected Console Execution Output:"]}),e.jsx("pre",{className:"text-slate-200 text-xs md:text-sm font-mono leading-relaxed whitespace-pre overflow-x-auto",children:r[t].output})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-rose-400",children:"⚠️ Common Pitfalls & Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-rose-300",children:"Pitfall: Seeking in Text Mode"}),e.jsxs("p",{className:"text-slate-300",children:["On Windows text mode, newline translation (",e.jsx("code",{children:"\\r\\n"})," to ",e.jsx("code",{children:"\\n"}),") causes ",e.jsx("code",{children:"ftell()"})," byte offsets to not match physical file offsets. Always use binary mode (",e.jsx("code",{children:'"rb"'}),"/",e.jsx("code",{children:'"wb+"'}),") when seeking by calculated byte offsets."]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl space-y-1.5",children:[e.jsx("h3",{className:"font-bold text-emerald-300",children:"Best Practice: Flush Before Switching Read/Write"}),e.jsxs("p",{className:"text-slate-300",children:["When using update modes (",e.jsx("code",{children:'"rb+"'}),"), always call ",e.jsx("code",{children:"fseek()"}),", ",e.jsx("code",{children:"fsetpos()"}),", or ",e.jsx("code",{children:"fflush()"})," when alternating between reads and writes to synchronize stream buffers."]})]})]})]}),e.jsxs("section",{className:"bg-slate-800/30 border border-slate-700/60 p-5 rounded-2xl space-y-2 text-xs md:text-sm",children:[e.jsxs("h3",{className:"font-bold text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🤔"})," Think About This..."]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["What happens if you seek beyond the end of a file (e.g. ",e.jsx("code",{children:"fseek(fp, 1000, SEEK_END)"}),") and write a single byte? (Hint: The OS creates a ",e.jsx("em",{children:"sparse file"})," with a hole filled with zeroes!)."]})]}),e.jsx("section",{children:e.jsx(l,{title:"Module 003_010 Topic 4 FAQs: Random Access File Positioning",questions:U})}),e.jsx("section",{children:e.jsx(d,{content:M,title:"Module 003_010 Topic 4 Note: Random Access File Positioning",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"module_003_010_topic4_note.txt"})}),e.jsx("section",{children:e.jsx(c,{note:"To measure file size accurately in C, do: fseek(fp, 0, SEEK_END); long sz = ftell(fp); rewind(fp);. This 3-line idiom is used in compilers, game engines, and network servers worldwide. — Sukanta Hui"})})]})}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));export{G as T,H as a,K as b,X as c,Y as d};
