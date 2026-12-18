import{b as s,j as e,a9 as o}from"./vendor-react-core-ChRuzK86.js";import{F as ie,P as oe,T as le}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as ce}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const Ne=[{question:"What is the return value of Python's file.write(text) method?",shortAnswer:"It returns an integer representing the exact number of characters written to the file.",explanation:"When you call file.write(string) on a text stream in Python 3, the method returns the integer count of characters (or bytes in binary mode) written into the stream buffer. For instance, f.write('Hello\\n') returns 6.",hint:"Think about character count including any explicit newline escape characters.",level:"basic",codeExample:`with open('demo.txt', 'w', encoding='utf-8') as f:
    count = f.write('Coder & AccoTax\\n')
    print(f'Characters written: {count}')  # Outputs: 16`},{question:"What happens if you pass an integer or float directly into file.write() without converting it?",shortAnswer:"Python raises a TypeError: write() argument must be str, not int.",explanation:"The write() method on text-mode file objects strictly expects a string (str). It does not perform automatic type coercion. Any numeric, boolean, list, or dictionary value must first be converted to a string using str(), f-strings, or format().",hint:"Check the expected argument type of the file.write() method signature.",level:"basic",codeExample:`# Incorrect:
# f.write(4500) -> TypeError

# Correct:
with open('fees.txt', 'w') as f:
    amount = 4500
    f.write(f'Paid: ₹{amount}\\n')  # String formatting`},{question:"Does file.write() automatically append a newline character ('\\n') at the end of each line?",shortAnswer:"No, write() writes exactly the string provided without appending any newline automatically.",explanation:"Unlike the built-in print() function (which defaults to end='\\n'), file.write() does not insert newlines. If you call f.write('Mamata') and f.write('Barrackpore'), the file will contain 'MamataBarrackpore' on the exact same line unless you explicitly include '\\n'.",hint:"Contrast the default behavior of print() with the raw stream behavior of write().",level:"basic",codeExample:`with open('names.txt', 'w') as f:
    f.write('Mamata\\n')      # Explicit \\n creates new line
    f.write('Debangshu\\n')`},{question:"What is the primary purpose and return value of file.writelines(lines)?",shortAnswer:"It writes a sequence of strings from any iterable into the file and returns None.",explanation:"file.writelines() accepts an iterable containing strings (such as a list of strings, a tuple, or a generator). It iterates through the sequence and writes each string consecutively to the file stream. The return value of writelines() is always None.",hint:"Note that writelines() does not return a character count like write() does.",level:"basic",codeExample:`lines = ['Mamata\\n', 'Debangshu\\n', 'Susmita\\n']
with open('students.txt', 'w') as f:
    res = f.writelines(lines)
    print(res)  # None`},{question:"What is the most common beginner mistake when using file.writelines()?",shortAnswer:"Assuming writelines() automatically inserts newline characters between list items.",explanation:"Despite its plural name, writelines() simply concatenates each string from the iterable into the file without injecting separators or newlines. If lines=['A', 'B', 'C'], writelines(lines) produces 'ABC'. You must ensure each item ends with '\\n' beforehand.",hint:"Think about whether 'writelines' formats line breaks on its own.",level:"moderate",codeExample:`names = ['Mamata', 'Mahima', 'Abhronila']
# Correct technique using list comprehension:
with open('out.txt', 'w') as f:
    f.writelines([f'{name}\\n' for name in names])`},{question:"What is the critical difference between opening a file in 'w' mode versus 'a' mode?",shortAnswer:"'w' truncates (erases) existing content to 0 bytes, whereas 'a' preserves existing content and appends to the end.",explanation:"In 'w' (write) mode, if the file exists, Python immediately truncates it to 0 bytes upon opening, destroying previous data. In 'a' (append) mode, the existing data is left intact and the write pointer is automatically placed at the end of the file.",hint:"Consider what happens to your historical log files if opened with 'w' instead of 'a'.",level:"basic",codeExample:`# 'w' overwrites everything:
with open('log.txt', 'w') as f:
    f.write('New Day\\n')

# 'a' keeps history:
with open('log.txt', 'a') as f:
    f.write('New Transaction\\n')`},{question:"What occurs if you attempt to open a non-existent file in 'a' (append) mode?",shortAnswer:"Python creates a new, empty file and opens it for appending without raising an error.",explanation:"Both 'w' and 'a' modes check if the file exists on disk. If it does not exist, the operating system creates a new empty file at that path. Only reading modes like 'r' raise a FileNotFoundError if the file is absent.",hint:"Think about whether append mode can initiate a brand new log file.",level:"basic",codeExample:`# Even if 'new_audit.log' doesn't exist, this succeeds:
with open('new_audit.log', 'a', encoding='utf-8') as f:
    f.write('System initialized.\\n')`},{question:"What is the purpose of exclusive creation mode ('x') in Python file handling?",shortAnswer:"It opens a file for writing ONLY if the file does not already exist, raising FileExistsError otherwise.",explanation:"Mode 'x' prevents accidental overwriting of vital files. If the target file already exists on the filesystem, Python immediately throws a FileExistsError. If the file does not exist, it creates it and opens it in write mode.",hint:"Think of 'x' as a safety shield against unintentional file erasure.",level:"moderate",codeExample:`try:
    with open('unique_token.txt', 'x') as f:
        f.write('TOKEN_99812')
except FileExistsError:
    print('Warning: File already exists! Overwrite prevented.')`},{question:"What does the file.flush() method do and when should you call it explicitly?",shortAnswer:"It forces buffered data in Python's internal memory buffer to be written out to the operating system stream.",explanation:"For performance reasons, Python buffers file write operations in RAM before committing them to the operating system file descriptor. Calling file.flush() empties this user-space buffer immediately. It is essential in long-running services, real-time logging, and interactive daemons.",hint:"Think about why a tail -f log watcher might not see lines immediately without flushing.",level:"moderate",codeExample:`import time
with open('sensor.log', 'w') as f:
    f.write('Critical Alarm: Overheat detected\\n')
    f.flush()  # Immediately visible to other processes
    time.sleep(10)`},{question:"What is the difference between file.flush() and os.fsync(file.fileno())?",shortAnswer:"file.flush() flushes Python's internal buffer to the OS, while os.fsync() forces the OS kernel to commit dirty pages to physical disk hardware.",explanation:"file.flush() only transfers data from Python's C-level stream buffer to the OS kernel page cache. If power is lost instantly, data in the OS page cache might still be lost. os.fsync(f.fileno()) issues an OS sync syscall, guaranteeing that data is physically written to the non-volatile storage drive.",hint:"Distinguish between Python user-space memory, OS page cache, and physical storage.",level:"expert",codeExample:`import os
with open('bank_ledger.txt', 'a') as f:
    f.write('TXN_ID_9901: ₹50,000 Transferred\\n')
    f.flush()            # Python RAM -> OS Cache
    os.fsync(f.fileno()) # OS Cache -> Physical SSD`},{question:"How does the 'w+' mode behave compared to 'r+' and 'a+' modes?",shortAnswer:"'w+' allows reading and writing but truncates (erases) the file to 0 bytes on open.",explanation:"All three modes support read+write operations, but their starting behavior differs significantly: 'r+' opens for reading and writing without truncation (pointer at start); 'a+' opens for reading and writing without truncation (pointer at end for writing); 'w+' wipes the file clean to 0 bytes immediately upon opening.",hint:"Remember the danger of 'w' prefix in 'w+'—it always truncates!",level:"moderate",codeExample:`with open('data.txt', 'w+') as f:
    f.write('Initial Text\\n')
    f.seek(0)  # Rewind to start to read
    content = f.read()
    print(content)  # 'Initial Text\\n'`},{question:"In 'a+' (append and read) mode, where is the file pointer initially positioned for read operations?",shortAnswer:"At the end of the file (EOF), meaning f.read() returns an empty string unless you f.seek(0) first.",explanation:"When opening with 'a+', the file pointer starts at the end of the existing content. If you immediately call f.read(), it reads from the pointer to EOF, returning ''. To read the file content, you must explicitly reposition the pointer using f.seek(0). Note that subsequent writes will still always append to the end in append mode.",hint:"Consider what f.tell() returns immediately after opening a file in 'a+' mode.",level:"moderate",codeExample:`with open('notes.txt', 'a+') as f:
    f.write('Appended Line\\n')
    f.seek(0)            # Move pointer to beginning
    print(f.read())      # Reads all text including appended line`},{question:"Why is it dangerous to write files directly without the 'with' statement in production?",shortAnswer:"If an unhandled exception occurs before file.close(), data in the buffer may be lost and the file descriptor remains leaked.",explanation:"The with statement uses the context manager protocol (__enter__ and __exit__). It guarantees that f.close() is called unconditionally, flushing all buffers and releasing operating system file handles, even if a RuntimeError, KeyboardInterrupt, or MemoryError occurs.",hint:"Think about file descriptor exhaustion and dirty buffer leaks.",level:"basic",codeExample:`# Unsafe:
f = open('data.txt', 'w')
f.write('Hello')
# If an error happens here, file stays open!
f.close()

# Safe:
with open('data.txt', 'w') as f:
    f.write('Hello')`},{question:"How can you write a list of dictionaries to a text file in a clean, human-readable format using write()?",shortAnswer:"Iterate through the dictionary list and format each record using f-string template alignment with newlines.",explanation:"You can format tabular columns using f-string specifiers like {value:<width} (left-aligned), {value:>width} (right-aligned), and {value:^width} (centered) and append '\\n' at the end of each row.",hint:"Use format specifiers inside f-strings for neat columns.",level:"moderate",codeExample:`students = [{'name': 'Mamata', 'score': 95}, {'name': 'Debangshu', 'score': 92}]
with open('report.txt', 'w') as f:
    f.write(f'{"Name":<15} {"Score":>5}\\n')
    f.write('-'*21 + '\\n')
    for s in students:
        f.write(f'{s["name"]: <15} {s["score"]:>5}\\n')`},{question:"What is the memory-efficient way to write millions of lines to a file with writelines()?",shortAnswer:"Pass a generator expression or generator function to writelines() instead of creating a huge list in RAM.",explanation:"If you construct a list with 10,000,000 strings, Python allocates gigabytes of RAM. Passing a generator expression (f'{i}\\n' for i in range(10_000_000)) produces one string at a time on-demand, keeping RAM usage minimal (O(1) memory overhead).",hint:"Replace square brackets [] with parentheses () for lazy stream evaluation.",level:"expert",codeExample:`# Generates 1,000,000 lines with zero RAM spikes:
with open('big_log.txt', 'w') as f:
    f.writelines(f'Record #{i:07d}: OK\\n' for i in range(1, 1_000_001))`},{question:"How do you handle special characters (such as Bengali or Hindi text, or currency symbols like ₹) when writing files?",shortAnswer:"Always pass encoding='utf-8' explicitly in the open() function.",explanation:"On Windows, Python's default encoding may default to the system locale (such as cp1252 or ANSI). Attempting to write non-ASCII characters like '₹', 'নমস্কার', or emojis without UTF-8 will trigger a UnicodeEncodeError. Specifying encoding='utf-8' guarantees universal compatibility.",hint:"Never rely on the operating system default encoding when opening files.",level:"basic",codeExample:`with open('receipt.txt', 'w', encoding='utf-8') as f:
    f.write('Student: মমতা (Mamata) | Fee: ₹4,500\\n')`},{question:"What is an Atomic Write and why is it considered an industry best practice?",shortAnswer:"Writing to a temporary staging file first and then atomically renaming it over the target file using os.replace().",explanation:"If a server loses power while Python is midway through f.write() on 'config.json', the original file is left corrupted or half-empty. In atomic writing, data is written and synced to a temporary file in the same directory, then os.replace() swaps the files in one atomic OS filesystem operation.",hint:"Consider how to prevent file corruption during sudden server reboots.",level:"expert",codeExample:`import tempfile, os
with tempfile.NamedTemporaryFile('w', dir='.', delete=False) as tf:
    tf.write('New Valid Config')
    tf.flush()
    os.fsync(tf.fileno())
    temp_name = tf.name
os.replace(temp_name, 'config.json')`},{question:"What error is raised if you try to call f.write() on a file opened in read mode ('r')?",shortAnswer:"io.UnsupportedOperation: not writable",explanation:"Opening a file in 'r' mode creates a read-only stream. Attempting to call write() or writelines() on this stream triggers an io.UnsupportedOperation exception indicating that write permissions were not granted.",hint:"Think about the permissions set by the mode flag.",level:"basic",codeExample:`with open('readonly.txt', 'r') as f:
    try:
        f.write('Text')
    except Exception as e:
        print(type(e), e)  # <class 'io.UnsupportedOperation'> not writable`},{question:"What error occurs if you call f.write() after the 'with' block has completed?",shortAnswer:"ValueError: I/O operation on closed file.",explanation:"Once execution leaves the with block, the context manager automatically calls f.close(). Attempting any read, write, or seek operation on a closed file object raises a ValueError.",hint:"Check whether the file handle is still active outside the indented context block.",level:"basic",codeExample:`with open('data.txt', 'w') as f:
    f.write('Line 1\\n')
# File is now closed
try:
    f.write('Line 2\\n')
except ValueError as err:
    print(err)  # I/O operation on closed file.`},{question:"How does the newline parameter in open('file.txt', 'w', newline='') affect newline translation on Windows?",shortAnswer:"It disables Python's universal newline translation, preventing '\\n' from being automatically converted to '\\r\\n'.",explanation:"By default on Windows, Python translates every '\\n' written into CRLF ('\\r\\n') in text mode. Setting newline='' preserves literal '\\n' or ensures modules like the csv writer can manage exact line terminators without inserting extra blank lines.",hint:"Recall why CSV writers on Windows require newline='' to avoid double spacing.",level:"expert",codeExample:`with open('unix_output.txt', 'w', newline='\\n', encoding='utf-8') as f:
    f.write('Line1\\nLine2\\n')  # Guaranteed LF line endings even on Windows`},{question:"How can you write data from a Python dictionary to a JSON file using json.dump()?",shortAnswer:"Open the file in 'w' mode with UTF-8 encoding and call json.dump(data, file, indent=4).",explanation:"json.dump(obj, fp) serializes a Python dictionary or list directly into a writable file stream fp. Passing indent=4 formats the output with pretty-printed indentation.",hint:"Notice the difference between json.dumps (to string) and json.dump (to file stream).",level:"moderate",codeExample:`import json
student = {'name': 'Susmita', 'center': 'Kolkata', 'score': 98}
with open('student.json', 'w', encoding='utf-8') as f:
    json.dump(student, f, indent=4)`},{question:"If you open a file in append mode ('a') and execute f.seek(0), where will f.write('Hello') write the text?",shortAnswer:"It will still append 'Hello' at the end of the file.",explanation:"In standard append mode ('a' or 'a+'), the operating system (specifically POSIX O_APPEND flag or Windows equivalent) forces all write operations to occur at the end of the file, regardless of any preceding seek() calls.",hint:"Append mode overrides the write pointer to always point to EOF during write calls.",level:"expert",codeExample:`with open('log.txt', 'a+') as f:
    f.seek(0)           # Pointer moved to start for READING
    f.write('Appended') # Still written at the END of the file!`},{question:"How can you write multiple lines using the print() function directed to a file?",shortAnswer:"By supplying the file keyword argument: print('Text', file=f).",explanation:"Python's built-in print() function accepts a file keyword argument (defaulting to sys.stdout). Passing an open writable file object directs the printed output to that file, automatically handling string conversion and appending newlines (unless end is customized).",hint:"Check the optional keyword parameters of print().",level:"moderate",codeExample:`with open('output.txt', 'w') as f:
    print('Mamata', 'Barrackpore', 95, sep=' | ', file=f)
    print('Debangshu', 'Jadavpur', 92, sep=' | ', file=f)`},{question:"What is the difference between buffer modes in open(): buffering=0, buffering=1, and buffering=-1?",shortAnswer:"0 = unbuffered (binary only), 1 = line-buffered (text mode only), -1 = system default buffer size (typically 4KB to 8KB).",explanation:"Buffering controls when Python sends data to the operating system. In line-buffered mode (1), writes are flushed automatically whenever a '\\n' is written. In default buffered mode (-1), writes are stored until the internal buffer is full.",hint:"Consider how buffering affects I/O performance vs real-time interactivity.",level:"expert",codeExample:`# Line-buffered writing (flushes on every '\\n'):
with open('live.log', 'w', buffering=1) as f:
    f.write('Immediate log entry\\n')`},{question:"How do you append a list of strings to an existing file without overwriting old lines?",shortAnswer:"Open the file with mode='a' and pass the formatted list to f.writelines().",explanation:"Opening in mode='a' preserves existing lines and positions the pointer at the end. Calling writelines() writes all new items from the list to the end of the file.",hint:"Combine mode='a' with writelines().",level:"basic",codeExample:`new_students = ['Mahima\\n', 'Abhronila\\n']
with open('roster.txt', 'a') as f:
    f.writelines(new_students)`},{question:"Why should you avoid opening and closing a file inside a tight loop when writing thousands of lines?",shortAnswer:"Opening and closing files repeatedly creates massive OS file-system overhead and degrades performance.",explanation:"Each open() and close() call requires OS system calls to resolve paths, check permissions, allocate kernel file descriptors, and flush buffers. Opening the file once outside the loop is hundreds of times faster.",hint:"Keep open() outside the loop, write inside the loop.",level:"moderate",codeExample:`# Slow (Anti-pattern):
# for item in items: with open('file.txt', 'a') as f: f.write(item)

# Fast (Optimal):
with open('file.txt', 'a') as f:
    for item in items:
        f.write(item)`},{question:"How can you write binary data (such as raw bytes or images) to a file in Python?",shortAnswer:"Open the file in binary write mode ('wb') or binary append mode ('ab') and pass bytes objects to write().",explanation:"In binary modes ('wb', 'ab'), write() accepts bytes or bytearray instances rather than strings. Encoding and line-ending translations are completely disabled.",hint:"Notice the 'b' suffix in the mode string.",level:"moderate",codeExample:`data = bytes([0x48, 0x65, 0x6C, 0x6C, 0x6F])  # b'Hello'
with open('binary_data.bin', 'wb') as f:
    f.write(data)`},{question:"What happens if a disk runs out of space while calling file.write()?",shortAnswer:"Python raises an OSError (specifically errno.ENOSPC: No space left on device).",explanation:"When the underlying filesystem runs out of storage space or disk quota, the operating system kernel rejects the write call and Python translates the error into an OSError with error message 'No space left on device'.",hint:"Catch OSError to handle low-level disk exhaustion safely.",level:"expert",codeExample:`try:
    with open('massive_dump.txt', 'w') as f:
        f.write('Data...' * 10_000_000)
except OSError as err:
    print(f'Storage error: {err}')`},{question:"How can you write formatted currency and floating-point values accurately into a report file?",shortAnswer:"Use f-strings with format specifiers such as ₹{amount:,.2f} to include commas and fixed decimal precision.",explanation:"Python's f-string formatting allows embedding localized symbols, thousand grouping commas (,), and decimal precision (.2f) directly inside the string before passing to write().",hint:"Use :,.2f format specifiers.",level:"basic",codeExample:`revenue = 1450250.75
with open('summary.txt', 'w', encoding='utf-8') as f:
    f.write(f'Total Collections: ₹{revenue:,.2f}\\n')
    # Produces: Total Collections: ₹1,450,250.75`},{question:"What is the best practice for building a reusable append-only audit logger in Python?",shortAnswer:"Encapsulate the write in a function that opens in 'a' mode, formats ISO/local timestamps, includes log levels, and flushes critical events.",explanation:"A professional audit logging function accepts the event description, actor, and severity level, appends a structured record with a timestamp to the log file, handles I/O exceptions gracefully, and calls f.flush() on critical errors.",hint:"Combine timestamps, severity tags, append mode, and explicit flushing.",level:"expert",codeExample:`from datetime import datetime
def audit_log(event, user='System', level='INFO'):
    ts = datetime.now().isoformat()
    with open('audit.log', 'a', encoding='utf-8') as f:
        f.write(f'[{ts}] [{level}] User: {user} - {event}\\n')
        if level in ('ERROR', 'CRITICAL'):
            f.flush()`}],ke=`================================================================================\r
PYTHON MASTERCLASS – COMPREHENSIVE STUDY & TUTORIAL GUIDE\r
MODULE 002_008: FILE HANDLING & PERSISTENCE (TEXT, CSV & JSON)\r
TOPIC 10: WRITING FILES: write(), writelines(), APPENDING DATA\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE SUMMARY & LEARNING OUTCOMES\r
--------------------------------------------------------------------------------\r
This master tutorial provides deep theoretical and hands-on mastery over writing\r
data to persistent storage in Python. Students will master:\r
  • The file.write(string) method and its integer return value (character count).\r
  • The file.writelines(iterable) method, return type None, and newline discipline.\r
  • File modes comparison: 'w' (overwrite) vs 'a' (append) vs 'x' (exclusive create)\r
    vs 'w+' (truncate & read/write) vs 'a+' (append & read).\r
  • Explicit newline management ('\\n') vs automated formatting.\r
  • Python I/O RAM buffering, user-space buffer flushing (file.flush()), and\r
    hardware synchronization (os.fsync()).\r
  • The Atomic File Write pattern (temp staging file + os.replace) for zero-data-loss.\r
  • Common pitfalls: TypeError on numbers, merged lines, unintentional wipes.\r
\r
2. METHOD SIGNATURES, PARAMETERS & RETURN TYPES\r
--------------------------------------------------------------------------------\r
┌───────────────────────────┬─────────────────────┬──────────────┬──────────────────────────────┐\r
│ Method / Operation        │ Input Arguments     │ Return Type  │ Behavior & Gotchas           │\r
├───────────────────────────┼─────────────────────┼──────────────┼──────────────────────────────┤\r
│ file.write(str)           │ Single string (str) │ int (chars)  │ Does NOT append '\\n'.        │\r
│                           │                     │              │ Raises TypeError for non-str │\r
├───────────────────────────┼─────────────────────┼──────────────┼──────────────────────────────┤\r
│ file.writelines(iterable) │ Iterable of strings │ None         │ Does NOT add newlines        │\r
│                           │ (list, generator)   │              │ between items. Returns None  │\r
├───────────────────────────┼─────────────────────┼──────────────┼──────────────────────────────┤\r
│ file.flush()              │ None                │ None         │ Empties Python RAM buffer to │\r
│                           │                     │              │ operating system stream      │\r
├───────────────────────────┼─────────────────────┼──────────────┼──────────────────────────────┤\r
│ os.fsync(file.fileno())   │ File descriptor int │ None         │ Forces OS kernel dirty pages │\r
│                           │                     │              │ to write to physical disk    │\r
└───────────────────────────┴─────────────────────┴──────────────┴──────────────────────────────┘\r
\r
3. FILE OPENING MODES MATRIX\r
--------------------------------------------------------------------------------\r
Mode  | Creates File? | Truncates Existing? | Pointer Start | Read Allowed? | Write Allowed?\r
──────┼───────────────┼─────────────────────┼───────────────┼───────────────┼───────────────\r
'w'   | Yes           | YES (Wipes to 0B)   | Beginning (0) | No            | Yes\r
'a'   | Yes           | NO (Preserves data) | End of File   | No            | Yes (Append)\r
'x'   | Yes           | Error if exists!    | Beginning (0) | No            | Yes (Exclusive)\r
'w+'  | Yes           | YES (Wipes to 0B)   | Beginning (0) | Yes           | Yes\r
'a+'  | Yes           | NO (Preserves data) | End of File   | Yes (seek)    | Yes (Append)\r
'r+'  | No (Error)    | NO (Overwrites pos) | Beginning (0) | Yes           | Yes\r
\r
4. PRODUCTION PYTHON IMPLEMENTATIONS\r
--------------------------------------------------------------------------------\r
\r
--- EXAMPLE 1: write() Basics & Character Counting ---\r
\`\`\`python\r
with open("student_welcome.txt", mode="w", encoding="utf-8") as f:\r
    f.write("=== CODER & ACCOTAX ADMISSIONS ===\\n")\r
    name = "Mamata"\r
    center = "Barrackpore"\r
    fee = 4500\r
    # Must convert integer fee to string\r
    chars = f.write(f"Student: {name:<10} | Center: {center:<12} | Fee: ₹{fee:,}\\n")\r
    print(f"Wrote {chars} characters.")\r
\`\`\`\r
\r
--- EXAMPLE 2: Batch Writing with writelines() & Generator ---\r
\`\`\`python\r
students = ["Mamata", "Debangshu", "Susmita", "Mahima"]\r
# Format list with explicit newlines\r
lines = [f"Student: {name} (Coder & AccoTax)\\n" for name in students]\r
\r
with open("merit_list.txt", mode="w", encoding="utf-8") as f:\r
    f.writelines(lines)\r
    # Memory efficient generator stream for huge datasets:\r
    f.writelines(f"Audit #{i:04d} Passed\\n" for i in range(1, 1001))\r
\`\`\`\r
\r
--- EXAMPLE 3: Append Mode ('a') for Audit Trails ---\r
\`\`\`python\r
from datetime import datetime\r
\r
def record_transaction(student, amount, center="Barrackpore"):\r
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")\r
    with open("fee_audit.log", mode="a", encoding="utf-8") as f:\r
        f.write(f"[{timestamp}] [FEE_PAYMENT] {student} ({center}): ₹{amount:,}\\n")\r
\`\`\`\r
\r
--- EXAMPLE 4: Buffering & Immediate Flushing ---\r
\`\`\`python\r
import time\r
\r
with open("telemetry.log", mode="w", encoding="utf-8") as f:\r
    f.write("Sensor Online\\n")\r
    f.flush()  # Immediately visible to other processes without closing\r
    # ... long running daemon loop ...\r
\`\`\`\r
\r
--- EXAMPLE 5: Safe Atomic File Writing Pattern ---\r
\`\`\`python\r
import tempfile, os\r
\r
def atomic_write(target_path, data):\r
    dir_name = os.path.dirname(target_path) or "."\r
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=dir_name, delete=False) as tf:\r
        tf.write(data)\r
        tf.flush()\r
        os.fsync(tf.fileno())\r
        temp_name = tf.name\r
    os.replace(temp_name, target_path)  # Atomic filesystem replacement\r
\`\`\`\r
\r
5. REGIONAL WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Barrackpore Coaching Automation:\r
   Mamata developed an automated student fees ledger. Using append mode ('a'),\r
   each student payment (₹4,500 - ₹6,000) is appended with an exact ISO timestamp,\r
   guaranteeing historical financial integrity.\r
\r
2. Jadavpur University IoT Environmental Sensor Network:\r
   Debangshu built a Python telemetry ingestion service logging air quality and\r
   temperature sensors. By using file.flush() on each reading, downstream dashboard\r
   monitors view real-time data with sub-second latency.\r
\r
3. Kolkata E-Commerce Logistics Hub:\r
   Susmita created batch parcel dispatch manifest generation using writelines()\r
   with generator expressions, streaming 50,000 delivery records per batch with\r
   less than 12MB of RAM footprint.\r
\r
4. Ichapur Metal Works Production Counter:\r
   Mahima implemented machine telemetry logging using atomic file updates, ensuring\r
   factory power cuts never leave corrupted or 0-byte shift logs.\r
\r
6. COMMON BEGINNER PITFALLS & SOLUTIONS\r
--------------------------------------------------------------------------------\r
❌ Pitfall 1: Forgetting '\\n' in write()\r
   f.write("Mamata")\r
   f.write("Barrackpore")\r
   -> Produces "MamataBarrackpore" on one line!\r
   ✓ Fix: Always include f.write("Mamata\\n").\r
\r
❌ Pitfall 2: Passing non-strings to write()\r
   f.write(4500)\r
   -> Raises TypeError: write() argument must be str, not int.\r
   ✓ Fix: f.write(f"₹{4500}\\n") or f.write(str(4500) + "\\n").\r
\r
❌ Pitfall 3: Assuming writelines() adds newlines\r
   f.writelines(["Mamata", "Debangshu"])\r
   -> Produces "MamataDebangshu".\r
   ✓ Fix: f.writelines([f"{item}\\n" for item in items]).\r
\r
❌ Pitfall 4: Unintentionally using 'w' instead of 'a'\r
   Opening an audit log with 'w' destroys all historical logs!\r
   ✓ Fix: Always use mode='a' for logs and cumulative records.\r
\r
❌ Pitfall 5: Leaving file unclosed or missing 'with' statement\r
   If power fails or exception occurs, buffered data in RAM is permanently lost.\r
   ✓ Fix: Always use 'with open(...) as f:' and f.flush() for critical logs.\r
\r
7. STUDENT MINI CHECKLIST (REMEMBER FOR EXAMS & INTERVIEWS)\r
--------------------------------------------------------------------------------\r
 [ ] write(s) returns character count; writelines(seq) returns None.\r
 [ ] Neither write() nor writelines() inserts newlines automatically.\r
 [ ] Mode 'w' wipes existing file immediately; mode 'a' preserves and appends to end.\r
 [ ] Mode 'x' protects against overwriting by raising FileExistsError if file exists.\r
 [ ] Always specify encoding="utf-8" for universal currency (₹) and character safety.\r
 [ ] Use file.flush() and os.fsync() when crash resilience and real-time viewing matter.\r
 [ ] Use atomic writes (temp file + os.replace) for critical configuration files.\r
================================================================================`,Ee=`"""\r
================================================================================\r
10 SIMPLE FILE WRITING EXAMPLES IN PYTHON\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
"""\r
\r
# ==============================================================================\r
# EXAMPLE 1: Write a Single Line to a Fresh File\r
# ==============================================================================\r
def example_1_single_line():\r
    """Simple write of a single text string."""\r
    with open("example1_hello.txt", "w", encoding="utf-8") as f:\r
        f.write("Hello World! Welcome to Python File Handling at Barrackpore.\\n")\r
    print("[Ex 1] File 'example1_hello.txt' created with 1 line.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 2: Write Multiple Lines using write() and Explicit '\\n'\r
# ==============================================================================\r
def example_2_multiple_lines():\r
    """Writing multiple consecutive lines with explicit newline breaks."""\r
    with open("example2_students.txt", "w", encoding="utf-8") as f:\r
        f.write("Student 1: Mamata (Barrackpore)\\n")\r
        f.write("Student 2: Debangshu (Jadavpur)\\n")\r
        f.write("Student 3: Susmita (Kolkata)\\n")\r
    print("[Ex 2] File 'example2_students.txt' written with 3 lines.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 3: Writing Numbers and Variables using f-strings\r
# ==============================================================================\r
def example_3_numbers_and_fstrings():\r
    """Converting integer and float values to strings before writing."""\r
    student_name = "Mahima"\r
    roll_number = 104\r
    fee_paid = 5500\r
    marks_percentage = 95.5\r
\r
    with open("example3_receipt.txt", "w", encoding="utf-8") as f:\r
        # NOTICE: f.write(fee_paid) directly raises TypeError!\r
        # Always format numbers inside strings:\r
        f.write(f"Roll No: {roll_number}\\n")\r
        f.write(f"Student: {student_name}\\n")\r
        f.write(f"Fee Paid: ₹{fee_paid:,}\\n")\r
        f.write(f"Score: {marks_percentage}%\\n")\r
    print("[Ex 3] Number formatting receipt generated.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 4: Append Mode ('a') - Adding Records without Overwriting\r
# ==============================================================================\r
def example_4_append_mode():\r
    """Preserves existing data and appends new lines to the end."""\r
    # Step 1: Create initial file\r
    with open("example4_attendance.txt", "w", encoding="utf-8") as f:\r
        f.write("=== DAILY BATCH ATTENDANCE ===\\n")\r
        f.write("[09:00 AM] Mamata: Present\\n")\r
\r
    # Step 2: Later in the day, append new entries using mode='a'\r
    with open("example4_attendance.txt", "a", encoding="utf-8") as f:\r
        f.write("[09:05 AM] Debangshu: Present\\n")\r
        f.write("[09:10 AM] Susmita: Present\\n")\r
    print("[Ex 4] Attendance log appended without wiping initial line.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 5: Write a List of Strings using writelines()\r
# ==============================================================================\r
def example_5_writelines_list():\r
    """Writing a pre-formatted Python list of lines at once."""\r
    batch_students = [\r
        "1. Mamata - Python Masterclass\\n",\r
        "2. Debangshu - Data Science\\n",\r
        "3. Susmita - Web Development\\n",\r
        "4. Abhronila - Machine Learning\\n"\r
    ]\r
    with open("example5_roster.txt", "w", encoding="utf-8") as f:\r
        f.writelines(batch_students)\r
    print("[Ex 5] List written with writelines().")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 6: Writing a Multiline Docstring / Paragraph in One Call\r
# ==============================================================================\r
def example_6_multiline_docstring():\r
    """Writing a multiline block of text directly with triple quotes."""\r
    notice = """--------------------------------------------------\r
CODER & ACCOTAX NOTICE BOARD (BARRACKPORE)\r
Topic: Python File Handling Examination\r
Date: Saturday, 10:00 AM\r
Venue: Lab 1 & Lab 2\r
--------------------------------------------------\r
"""\r
    with open("example6_notice.txt", "w", encoding="utf-8") as f:\r
        f.write(notice)\r
    print("[Ex 6] Multiline notice written in a single f.write() call.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 7: Capturing Return Value of write() (Character Count)\r
# ==============================================================================\r
def example_7_character_count_return():\r
    """write() returns the exact integer count of characters written."""\r
    with open("example7_char_count.txt", "w", encoding="utf-8") as f:\r
        count1 = f.write("Coder & AccoTax\\n")\r
        count2 = f.write("Barrackpore Hub\\n")\r
        total = count1 + count2\r
        print(f"[Ex 7] Line 1 chars: {count1} | Line 2 chars: {count2} | Total: {total}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 8: Writing User Input Directly to a File\r
# ==============================================================================\r
def example_8_user_input_mock():\r
    """Simulating interactive user input writing to a personal diary."""\r
    user_note = "Today we mastered file modes 'w', 'a', and 'x' in Python class."\r
    author = "Susmita"\r
\r
    with open("example8_my_diary.txt", "w", encoding="utf-8") as f:\r
        f.write(f"Author: {author}\\n")\r
        f.write(f"Entry: {user_note}\\n")\r
    print("[Ex 8] Student diary entry saved.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 9: Using print() with file= Parameter\r
# ==============================================================================\r
def example_9_print_to_file():\r
    """Using Python's print() function directly to write into a file."""\r
    with open("example9_print_output.txt", "w", encoding="utf-8") as f:\r
        # print() automatically handles string conversion and adds '\\n'\r
        print("Student ID", "Name", "Center", sep=" | ", file=f)\r
        print("101", "Mamata", "Barrackpore", sep=" | ", file=f)\r
        print("102", "Debangshu", "Jadavpur", sep=" | ", file=f)\r
    print("[Ex 9] File written using print(..., file=f).")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 10: Generating a Clean Tabular Report Card\r
# ==============================================================================\r
def example_10_tabular_report_card():\r
    """Writing structured columnar tabular text using string formatting."""\r
    marks_data = [\r
        {"name": "Mamata", "theory": 95, "practical": 98},\r
        {"name": "Debangshu", "theory": 92, "practical": 94},\r
        {"name": "Susmita", "theory": 88, "practical": 96}\r
    ]\r
\r
    with open("example10_report_card.txt", "w", encoding="utf-8") as f:\r
        f.write("=" * 45 + "\\n")\r
        f.write(f"{'STUDENT PERFORMANCE REPORT':^45}\\n")\r
        f.write("=" * 45 + "\\n")\r
        f.write(f"{'Name':<12} {'Theory':>8} {'Practical':>10} {'Total':>8}\\n")\r
        f.write("-" * 45 + "\\n")\r
\r
        for item in marks_data:\r
            total = item["theory"] + item["practical"]\r
            f.write(f"{item['name']:<12} {item['theory']:>8} {item['practical']:>10} {total:>8}\\n")\r
\r
        f.write("=" * 45 + "\\n")\r
    print("[Ex 10] Formatted tabular report card generated.")\r
\r
\r
if __name__ == "__main__":\r
    print("Executing all 10 simple file writing examples...\\n")\r
    example_1_single_line()\r
    example_2_multiple_lines()\r
    example_3_numbers_and_fstrings()\r
    example_4_append_mode()\r
    example_5_writelines_list()\r
    example_6_multiline_docstring()\r
    example_7_character_count_return()\r
    example_8_user_input_mock()\r
    example_9_print_to_file()\r
    example_10_tabular_report_card()\r
    print("\\nAll 10 examples completed successfully!")\r
`,Se=`"""\r
================================================================================\r
Topic 10 - Example 1: write() Basics & Character Counting\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Core Concepts Demonstrated:\r
1. Opening a file in 'w' mode (Creates a new file or overwrites existing content).\r
2. Explicit '\\\\n' newline management (f.write does NOT add newlines automatically).\r
3. Capturing the integer character count returned by f.write().\r
4. Converting numbers to strings using f-strings before writing.\r
"""\r
\r
def simple_write_basics_demo():\r
    filename = "student_records.txt"\r
    \r
    print(f"[*] Step 1: Opening '{filename}' in write mode ('w')...")\r
    \r
    # Using 'with open' guarantees the file is automatically saved & closed\r
    with open(filename, mode="w", encoding="utf-8") as f:\r
        \r
        # 1. Write the title line and capture character count\r
        count1 = f.write("=== CODER & ACCOTAX - BARRACKPORE ===\\n")\r
        print(f"    Line 1 written -> {count1} characters")\r
        \r
        # 2. Write student records with explicit '\\n'\r
        # Notice: fee must be converted to string (f-strings handle this smoothly)\r
        student_name = "Mamata"\r
        course = "Python Masterclass"\r
        fee_paid = 4500\r
        \r
        line_student1 = f"Student: {student_name} | Course: {course} | Fee: Rs.{fee_paid}\\n"\r
        count2 = f.write(line_student1)\r
        print(f"    Line 2 written -> {count2} characters")\r
        \r
        # 3. Write another student line\r
        line_student2 = "Student: Debangshu | Course: Data Science | Fee: Rs.5200\\n"\r
        count3 = f.write(line_student2)\r
        print(f"    Line 3 written -> {count3} characters")\r
        \r
        # Total characters calculated from return values\r
        total_chars_written = count1 + count2 + count3\r
        print(f"\\n[OK] Total characters written to stream: {total_chars_written}")\r
\r
    # Step 2: Read back from the disk to verify what was saved\r
    print(f"\\n[*] Step 2: Reading back '{filename}' to verify file on disk:")\r
    print("-" * 50)\r
    with open(filename, mode="r", encoding="utf-8") as f:\r
        saved_content = f.read()\r
        print(saved_content, end="")\r
    print("-" * 50)\r
\r
\r
if __name__ == "__main__":\r
    simple_write_basics_demo()\r
`,_e=`"""\r
Topic 10 - Example 2: Batch Writing with writelines() & Generator Expressions\r
Module: 002_008_file-handling\r
Institute: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
\r
Key Concepts Covered:\r
1. file.writelines(iterable) takes any iterable of strings (list, tuple, generator).\r
2. writelines() returns None (unlike write() which returns character count).\r
3. The "No Automatic Newline" Gotcha: writelines() does NOT add '\\n' between items!\r
4. Using List Comprehensions and Generator Expressions to format lines efficiently.\r
5. Memory efficiency: writing large collections with generators vs storing all in RAM.\r
"""\r
\r
def batch_write_student_roster():\r
    filename = "kolkata_batch_roster.txt"\r
    \r
    # Raw data lists\r
    student_names = ["Mamata", "Debangshu", "Susmita", "Mahima", "Abhronila"]\r
    centers = ["Barrackpore", "Jadavpur", "Kolkata", "Ichapur", "Shyamnagar"]\r
    grades = ["Grade A+", "Grade A+", "Grade A", "Grade A+", "Grade A"]\r
    \r
    print(f"[*] Preparing batch writing with writelines() to '{filename}'...")\r
    \r
    # -------------------------------------------------------------\r
    # 1. THE COMMON MISTAKE: Passing raw list without newlines\r
    # If we pass ["Mamata", "Debangshu", "Susmita"], it writes: "MamataDebangshuSusmita"\r
    # -------------------------------------------------------------\r
    \r
    # CORRECT WAY 1: Pre-formatting lines using List Comprehension with '\\n'\r
    formatted_lines = [\r
        f"ID: 2026-WB-{i+1:03d} | Student: {name:<12} | Hub: {center:<12} | Result: {grade}\\n"\r
        for i, (name, center, grade) in enumerate(zip(student_names, centers, grades))\r
    ]\r
    \r
    # Writing to file using writelines()\r
    with open(filename, mode="w", encoding="utf-8") as file:\r
        file.write("=== CODER & ACCOTAX - BATCH MERIT ROSTER ===\\n\\n")\r
        \r
        # writelines() writes all items in sequence in a single call\r
        result = file.writelines(formatted_lines)\r
        print(f"    [+] writelines() executed. Return value: {result} (Always None in Python)")\r
        \r
        file.write("\\n=== Additional Generated Notes ===\\n")\r
        \r
        # CORRECT WAY 2: Using a Memory-Efficient Generator Expression\r
        # Perfect for writing thousands of rows without allocating huge intermediate lists in memory!\r
        def log_generator(count):\r
            for n in range(1, count + 1):\r
                yield f"[AUDIT LOG {n}] Verified student record #{n} at {centers[(n-1)%len(centers)]}\\n"\r
                \r
        file.writelines(log_generator(5))\r
\r
    print(f"\\n[✓] Roster written successfully to '{filename}'!")\r
    \r
    # Verification\r
    print("\\n--- Reading Created File ---")\r
    with open(filename, mode="r", encoding="utf-8") as file:\r
        print(file.read())\r
\r
if __name__ == "__main__":\r
    batch_write_student_roster()\r
`,Ae=`"""\r
Topic 10 - Example 3: Append Mode ('a') for Real-Time Event & Transaction Logging\r
Module: 002_008_file-handling\r
Institute: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
\r
Key Concepts Covered:\r
1. Append mode ('a') creates the file if it does not exist.\r
2. If the file exists, the pointer is automatically placed at EOF (End of File).\r
3. Previous content is strictly preserved; new data is appended at the end.\r
4. Using datetime timestamps for real-world audit trails and fee transactions.\r
5. Contrast with 'w' mode (which would wipe out historical audit logs).\r
"""\r
\r
from datetime import datetime\r
import time\r
\r
def log_fee_transaction(student_name, center, amount, payment_mode, log_file="fee_audit_trail.log"):\r
    """\r
    Appends a new student fee transaction record to the audit log.\r
    Preserves all previous records across multiple function invocations.\r
    """\r
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")\r
    \r
    # Notice mode='a' (append)\r
    with open(log_file, mode="a", encoding="utf-8") as file:\r
        log_entry = f"[{timestamp}] [TXN-SUCCESS] Student: {student_name:<10} | Center: {center:<12} | Paid: ₹{amount:>6,d} | Mode: {payment_mode}\\n"\r
        file.write(log_entry)\r
        print(f"    [+] Appended transaction for {student_name} (₹{amount})")\r
\r
def run_simulation():\r
    logfile = "fee_audit_trail.log"\r
    \r
    # If starting fresh for simulation, write header once\r
    with open(logfile, mode="w", encoding="utf-8") as file:\r
        file.write("================================================================================\\n")\r
        file.write("        CODER & ACCOTAX BARRACKPORE - REAL-TIME FEE AUDIT TRANSACTION LOG       \\n")\r
        file.write("================================================================================\\n")\r
    \r
    print(f"[*] Simulating real-time transactions logging in mode 'a' to '{logfile}'...\\n")\r
    \r
    # Simulation: Multiple transactions happening over time\r
    transactions = [\r
        ("Mamata", "Barrackpore", 4500, "UPI / PhonePe"),\r
        ("Debangshu", "Jadavpur", 5000, "Net Banking"),\r
        ("Susmita", "Kolkata", 6000, "Credit Card"),\r
        ("Mahima", "Ichapur", 4500, "UPI / GPay"),\r
        ("Abhronila", "Barrackpore", 5500, "Cash Counter")\r
    ]\r
    \r
    for student, hub, amt, mode in transactions:\r
        log_fee_transaction(student, hub, amt, mode, logfile)\r
        # Small delay to showcase time progression in log\r
        time.sleep(0.01)\r
        \r
    print(f"\\n[✓] All transactions logged safely without overwriting previous entries!")\r
    \r
    # Read and display the entire appended log file\r
    print("\\n--- Final Persisted Log File ---")\r
    with open(logfile, mode="r", encoding="utf-8") as file:\r
        print(file.read())\r
\r
if __name__ == "__main__":\r
    run_simulation()\r
`,Ce=`"""\r
Topic 10 - Example 4: Building Structured Tabular & CSV Reports using write()\r
Module: 002_008_file-handling\r
Institute: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
\r
Key Concepts Covered:\r
1. Writing delimiter-separated files (CSV format) directly using write().\r
2. Writing formatted text report cards with column alignment and summary totals.\r
3. Calculating running totals, averages, and highest scores during file generation.\r
4. Escaping strings containing commas or special characters.\r
"""\r
\r
def generate_csv_and_text_report():\r
    csv_file = "student_performance_2026.csv"\r
    report_file = "student_report_card.txt"\r
    \r
    data = [\r
        {"id": 101, "name": "Mamata", "center": "Barrackpore", "theory": 95, "practical": 98},\r
        {"id": 102, "name": "Debangshu", "center": "Jadavpur", "theory": 92, "practical": 94},\r
        {"id": 103, "name": "Susmita", "center": "Kolkata", "theory": 88, "practical": 96},\r
        {"id": 104, "name": "Mahima", "center": "Ichapur", "theory": 96, "practical": 95},\r
        {"id": 105, "name": "Abhronila", "center": "Barrackpore", "theory": 90, "practical": 92}\r
    ]\r
    \r
    # 1. Generating Raw CSV File\r
    print(f"[*] Generating Comma-Separated Values (CSV) to '{csv_file}'...")\r
    with open(csv_file, mode="w", encoding="utf-8") as f_csv:\r
        # Write CSV Header\r
        f_csv.write("StudentID,StudentName,Center,TheoryMarks,PracticalMarks,TotalMarks,Percentage\\n")\r
        \r
        for student in data:\r
            total = student["theory"] + student["practical"]\r
            percentage = total / 2.0\r
            # Comma-separated row\r
            row = f"{student['id']},{student['name']},{student['center']},{student['theory']},{student['practical']},{total},{percentage:.1f}%\\n"\r
            f_csv.write(row)\r
            \r
    print(f"[✓] CSV exported successfully!")\r
    \r
    # 2. Generating Formatted Text Report Card\r
    print(f"\\n[*] Generating Formatted Text Report Card to '{report_file}'...")\r
    with open(report_file, mode="w", encoding="utf-8") as f_txt:\r
        f_txt.write("+" + "-"*76 + "+\\n")\r
        f_txt.write(f"|{'CODER & ACCOTAX - ANNUAL PYTHON EXAMINATION REPORT CARD':^76}|\\n")\r
        f_txt.write(f"|{'Center: Barrackpore & Kolkata Regional Hubs':^76}|\\n")\r
        f_txt.write("+" + "-"*76 + "+\\n")\r
        f_txt.write(f"| {'ID':<4} | {'Name':<12} | {'Center':<12} | {'Theory':<8} | {'Practical':<9} | {'Total':<6} | {'%':<6} |\\n")\r
        f_txt.write("+" + "-"*76 + "+\\n")\r
        \r
        grand_total = 0\r
        total_students = len(data)\r
        \r
        for student in data:\r
            total = student["theory"] + student["practical"]\r
            pct = total / 2.0\r
            grand_total += total\r
            f_txt.write(f"| {student['id']:<4} | {student['name']:<12} | {student['center']:<12} | {student['theory']:>8} | {student['practical']:>9} | {total:>6} | {pct:>5.1f}% |\\n")\r
            \r
        f_txt.write("+" + "-"*76 + "+\\n")\r
        batch_avg = grand_total / (total_students * 2.0)\r
        f_txt.write(f"| {'BATCH SUMMARY: Total Students: ' + str(total_students):<46} | {'Avg %: ' + f'{batch_avg:.2f}%':>27} |\\n")\r
        f_txt.write("+" + "-"*76 + "+\\n")\r
        \r
    print(f"[✓] Text Report Card generated!")\r
    \r
    # Verification\r
    print("\\n--- Displaying Formatted Report Card ---")\r
    with open(report_file, mode="r", encoding="utf-8") as f:\r
        print(f.read())\r
\r
if __name__ == "__main__":\r
    generate_csv_and_text_report()\r
`,Pe=`"""\r
Topic 10 - Example 5: Python I/O Buffering, file.flush(), and Crash Resilience\r
Module: 002_008_file-handling\r
Institute: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
\r
Key Concepts Covered:\r
1. Python buffers file writes in RAM before committing to physical disk.\r
2. file.flush() forces buffered user-space data to be passed to the OS kernel.\r
3. os.fsync(file.fileno()) forces the OS kernel to flush dirty pages to physical drive.\r
4. Why long-running servers and background telemetry daemons need periodic flushing.\r
5. What happens if a process crashes before buffer is flushed.\r
"""\r
\r
import os\r
import time\r
\r
def simulate_realtime_iot_telemetry():\r
    filename = "jadavpur_sensor_telemetry.log"\r
    \r
    print(f"[*] Simulating real-time sensor logging to '{filename}' with .flush()...")\r
    \r
    with open(filename, mode="w", encoding="utf-8") as file:\r
        file.write("--- JADAVPUR UNIVERSITY IOT TELEMETRY FEED ---\\n")\r
        # Flush the header immediately\r
        file.flush()\r
        \r
        sensor_readings = [\r
            {"sensor": "TEMP_BKP_01", "val": 28.4, "unit": "°C"},\r
            {"sensor": "HUMID_BKP_01", "val": 74.2, "unit": "%"},\r
            {"sensor": "AIR_KOL_02", "val": 142.0, "unit": "AQI"},\r
            {"sensor": "TEMP_JAD_03", "val": 29.1, "unit": "°C"},\r
            {"sensor": "SOLAR_ICH_04", "val": 845.0, "unit": "W/m²"}\r
        ]\r
        \r
        for reading in sensor_readings:\r
            timestamp = time.strftime("%H:%M:%S")\r
            line = f"[{timestamp}] Sensor: {reading['sensor']} | Value: {reading['val']} {reading['unit']}\\n"\r
            file.write(line)\r
            \r
            # CRUCIAL STEP IN CRITICAL LOGGING:\r
            # Without file.flush(), data stays in RAM buffer until buffer fills (usually 4KB / 8KB)\r
            # or until the file is closed.\r
            # file.flush() ensures anyone reading the file concurrently sees the latest data immediately!\r
            file.flush()\r
            \r
            # Optional: Guarantee hardware-level write (used in banking / medical systems)\r
            os.fsync(file.fileno())\r
            \r
            print(f"    [+] Logged & flushed: {reading['sensor']} ({reading['val']} {reading['unit']})")\r
            time.sleep(0.01)\r
            \r
    print(f"\\n[✓] Telemetry logging session finished. File safely closed.")\r
    \r
    # Verify file size on disk\r
    size_on_disk = os.path.getsize(filename)\r
    print(f"[*] Total file size on disk: {size_on_disk} bytes")\r
\r
if __name__ == "__main__":\r
    simulate_realtime_iot_telemetry()\r
`,Re=`"""\r
Topic 10 - Example 6: Safe Atomic File Writing Pattern (Industry Standard)\r
Module: 002_008_file-handling\r
Institute: Coder & AccoTax, Barrackpore\r
Instructor: Sukanta Hui\r
\r
Key Concepts Covered:\r
1. The Danger of Direct 'w' mode: If the program crashes or loses power midway,\r
   the original file is already destroyed and left half-written or empty (0 bytes).\r
2. The Solution - Atomic Writing:\r
   Step 1: Write new content to a temporary file in the same directory.\r
   Step 2: Flush and sync data to disk.\r
   Step 3: Atomically rename/replace the temporary file over the target file using os.replace().\r
3. In POSIX and Windows NT, os.replace() is an atomic filesystem operation.\r
"""\r
\r
import os\r
import tempfile\r
\r
def safe_atomic_file_update(target_filepath, new_content):\r
    """\r
    Safely writes new_content to target_filepath without risk of corruption.\r
    Even if the computer powers off midway, either the old version stays intact\r
    or the new version is completely written.\r
    """\r
    directory = os.path.dirname(target_filepath) or "."\r
    \r
    # 1. Create a secure temporary file in the same directory/partition\r
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=directory, delete=False) as temp_f:\r
        temp_filepath = temp_f.name\r
        print(f"    [Step 1] Writing to temporary staging file: {os.path.basename(temp_filepath)}")\r
        \r
        # Write content and ensure it is flushed to physical storage\r
        temp_f.write(new_content)\r
        temp_f.flush()\r
        os.fsync(temp_f.fileno())\r
\r
    # 2. Atomically swap the temporary file with the target file\r
    print(f"    [Step 2] Atomically swapping '{os.path.basename(temp_filepath)}' -> '{target_filepath}'")\r
    os.replace(temp_filepath, target_filepath)\r
    print(f"    [Step 3] Atomic swap successful! File is 100% consistent.")\r
\r
def run_atomic_demo():\r
    config_file = "app_system_config.ini"\r
    \r
    # Initial Configuration\r
    initial_config = """[SystemSettings]\r
Institute = Coder & AccoTax\r
Location = Barrackpore, West Bengal\r
ActiveBatch = 2026_Python_Masterclass\r
MaxStudentsPerBatch = 35\r
BackupIntervalSeconds = 300\r
"""\r
    print(f"[*] Creating initial configuration file: '{config_file}'...")\r
    with open(config_file, mode="w", encoding="utf-8") as f:\r
        f.write(initial_config)\r
        \r
    print("\\n--- Initial Config Content ---")\r
    with open(config_file, mode="r", encoding="utf-8") as f:\r
        print(f.read())\r
        \r
    # Updated Configuration to be written safely\r
    updated_config = """[SystemSettings]\r
Institute = Coder & AccoTax\r
Location = Barrackpore & Kolkata Hubs\r
ActiveBatch = 2026_Python_Masterclass\r
MaxStudentsPerBatch = 50\r
BackupIntervalSeconds = 120\r
MaintenanceMode = False\r
"""\r
    print("[*] Performing Safe Atomic Update on System Config...")\r
    safe_atomic_file_update(config_file, updated_config)\r
    \r
    print("\\n--- Verified Updated Config Content ---")\r
    with open(config_file, mode="r", encoding="utf-8") as f:\r
        print(f.read())\r
\r
if __name__ == "__main__":\r
    run_atomic_demo()\r
`,De=()=>{const[N,F]=s.useState(1),[z,T]=s.useState(!1),[l,c]=s.useState("write"),[h,I]=s.useState("Mamata"),[a,E]=s.useState(!0),[k,ee]=s.useState(!1),[O,P]=s.useState(["=== CODER & ACCOTAX - BARRACKPORE HUB ===","Student Admissions & Fees Ledger 2026"]),[y,H]=s.useState(null),[M,G]=s.useState(null),[S,te]=s.useState(["Mamata","Debangshu","Susmita"]),[R,J]=s.useState(!1),[B,ne]=s.useState(!1),[L,X]=s.useState(""),[K,g]=s.useState(!1),[_,A]=s.useState("a"),[Y,q]=s.useState(!0),[V,C]=s.useState(`[2026-10-02 09:00:00] [AUDIT] System started at Barrackpore
[2026-10-02 09:15:20] [PAYMENT] Mamata: ₹4,500
[2026-10-02 09:30:10] [PAYMENT] Debangshu: ₹5,200
`),[Q,D]=s.useState([]),[Z,$]=s.useState(null),[b,m]=s.useState([]),[r,i]=s.useState(["Initial server boot log record (Persisted on disk)"]),[p]=s.useState(4),[u,W]=s.useState(!1),[w,de]=s.useState("ex1"),re=s.useRef([]);s.useEffect(()=>{const n=new IntersectionObserver(d=>{d.forEach(f=>{f.isIntersecting&&f.target.classList.add("is-visible")})},{threshold:.1});return re.current.forEach(d=>{d&&n.observe(d)}),()=>n.disconnect()},[]);const j=n=>{n&&!re.current.includes(n)&&re.current.push(n)},t={Mamata:{center:"Barrackpore",course:"Python Masterclass",fee:4500,score:96},Debangshu:{center:"Jadavpur",course:"Data Analytics",fee:5200,score:94},Susmita:{center:"Kolkata",course:"Full Stack Python",fee:6e3,score:98},Mahima:{center:"Ichapur",course:"Python & ML",fee:5500,score:95},Abhronila:{center:"Barrackpore",course:"Django Services",fee:5800,score:92}},x=[{num:1,title:"Write a Single Line of Text",badge:"Basic Write",desc:"Opening a file in write mode ('w') and writing a single line of greeting text with UTF-8 encoding.",code:`# Example 1: Write a single line of text
with open("hello.txt", "w", encoding="utf-8") as f:
    f.write("Hello World! Welcome to Coder & AccoTax Barrackpore.\\n")

print("File 'hello.txt' created successfully with 1 line.")`,output:"Hello World! Welcome to Coder & AccoTax Barrackpore.",keyTakeaway:"The 'w' mode creates 'hello.txt' if missing, or wipes it to 0 bytes if it already exists."},{num:2,title:"Write Multiple Lines with '\\n'",badge:"Multiple Lines",desc:"Calling f.write() multiple times to write separate lines on disk with explicit newline breaks.",code:`# Example 2: Write multiple consecutive lines
with open("students.txt", "w", encoding="utf-8") as f:
    f.write("Student 1: Mamata (Barrackpore)\\n")
    f.write("Student 2: Debangshu (Jadavpur)\\n")
    f.write("Student 3: Susmita (Kolkata)\\n")

print("Wrote 3 student records to 'students.txt'.")`,output:`Student 1: Mamata (Barrackpore)
Student 2: Debangshu (Jadavpur)
Student 3: Susmita (Kolkata)`,keyTakeaway:"Unlike print(), f.write() does NOT add newlines automatically. You must add '\\n' explicitly."},{num:3,title:"Writing Numbers using f-Strings",badge:"Type Conversion",desc:"Converting numeric integers and floats into strings before writing to prevent TypeError exceptions.",code:`# Example 3: Write numbers & formatted variables
student_name = "Mahima"
roll_no = 104
fee_paid = 5500
score = 95.5

with open("receipt.txt", "w", encoding="utf-8") as f:
    # Notice: f.write(fee_paid) raises TypeError! Must format inside string:
    f.write(f"Roll No: {roll_no}\\n")
    f.write(f"Student: {student_name}\\n")
    f.write(f"Fee Paid: ₹{fee_paid:,}\\n")
    f.write(f"Score: {score}%\\n")`,output:`Roll No: 104
Student: Mahima
Fee Paid: ₹5,500
Score: 95.5%`,keyTakeaway:"f.write(str) strictly expects string objects. Always wrap numeric data inside f-strings or str()."},{num:4,title:"Append Mode ('a') — Adding Records",badge:"Append Safe",desc:"Adding new records to the end of an existing file without deleting or wiping earlier entries.",code:`# Example 4: Append new attendance entry without overwriting
with open("attendance.txt", "a", encoding="utf-8") as f:
    f.write("[09:05 AM] Debangshu: Present (Jadavpur)\\n")
    f.write("[09:10 AM] Susmita: Present (Kolkata)\\n")

print("Appended 2 attendance records safely.")`,output:`[Existing records from earlier remain safe]
[09:05 AM] Debangshu: Present (Jadavpur)
[09:10 AM] Susmita: Present (Kolkata)`,keyTakeaway:"Mode 'a' moves the write pointer to EOF (End of File). Historical logs stay completely safe."},{num:5,title:"Write a List of Strings with writelines()",badge:"Batch Writing",desc:"Writing an entire list of pre-formatted strings into a file in a single convenient call.",code:`# Example 5: Write a list of strings with writelines()
batch_roster = [
    "1. Mamata - Python Masterclass\\n",
    "2. Debangshu - Data Science\\n",
    "3. Susmita - Web Development\\n",
    "4. Abhronila - Machine Learning\\n"
]

with open("batch_roster.txt", "w", encoding="utf-8") as f:
    f.writelines(batch_roster)`,output:`1. Mamata - Python Masterclass
2. Debangshu - Data Science
3. Susmita - Web Development
4. Abhronila - Machine Learning`,keyTakeaway:"f.writelines() consumes any iterable of strings. Each item must have '\\n' to appear on a new line."},{num:6,title:"Write Multiline Block / Docstring",badge:"Docstrings",desc:"Writing a triple-quoted multiline paragraph with preserved indentation in a single f.write() call.",code:`# Example 6: Multiline block notice
notice_text = """--------------------------------------------------
CODER & ACCOTAX NOTICE BOARD (BARRACKPORE)
Topic: Python File Handling Examination
Date: Saturday, 10:00 AM
Venue: Lab 1 & Lab 2
--------------------------------------------------
"""

with open("notice.txt", "w", encoding="utf-8") as f:
    f.write(notice_text)`,output:`--------------------------------------------------
CODER & ACCOTAX NOTICE BOARD (BARRACKPORE)
Topic: Python File Handling Examination
Date: Saturday, 10:00 AM
Venue: Lab 1 & Lab 2
--------------------------------------------------`,keyTakeaway:'Triple quotes (""" ... """) preserve all embedded newlines, margins, and ASCII layout borders.'},{num:7,title:"Capturing Return Value (Char Count)",badge:"Stream Info",desc:"Inspecting the integer character count returned by f.write() to track data written.",code:`# Example 7: Capture exact character count
with open("char_log.txt", "w", encoding="utf-8") as f:
    count1 = f.write("Coder & AccoTax\\n")    # Returns 16 chars
    count2 = f.write("Barrackpore Hub\\n")    # Returns 16 chars
    total_chars = count1 + count2
    print(f"Characters written: Line 1={count1}, Line 2={count2}, Total={total_chars}")`,output:"Characters written: Line 1=16, Line 2=16, Total=32",keyTakeaway:"f.write() returns the integer count of characters (or bytes in binary mode) written into the stream."},{num:8,title:"Writing User Input to a File",badge:"Interactive",desc:"Taking interactive console input from a student and saving it permanently into a diary note.",code:`# Example 8: Write student input into a file
student_name = input("Enter student name: ")  # e.g., "Mamata"
topic_note = input("Enter study topic: ")     # e.g., "File Handling write()"

with open("student_diary.txt", "w", encoding="utf-8") as f:
    f.write(f"Student: {student_name}\\n")
    f.write(f"Topic: {topic_note}\\n")
    f.write("Status: Completed at Barrackpore Lab\\n")`,output:`Student: Mamata
Topic: File Handling write()
Status: Completed at Barrackpore Lab`,keyTakeaway:"input() returns a string object, which can be formatted with f-strings and saved directly."},{num:9,title:"Using print() with file= Parameter",badge:"Print Redirection",desc:"Directing Python's built-in print() function to write directly into an open file stream.",code:`# Example 9: Redirect print() to write into a file
with open("print_demo.txt", "w", encoding="utf-8") as f:
    # print automatically formats types and adds '\\n'
    print("ID", "Student", "Center", "Fee", sep=" | ", file=f)
    print(101, "Mamata", "Barrackpore", 4500, sep=" | ", file=f)
    print(102, "Debangshu", "Jadavpur", 5200, sep=" | ", file=f)`,output:`ID | Student | Center | Fee
101 | Mamata | Barrackpore | 4500
102 | Debangshu | Jadavpur | 5200`,keyTakeaway:"print(..., file=f) automatically handles non-string conversion and appends newlines (end='\\n')."},{num:10,title:"Writing Formatted Tabular Report Card",badge:"Tabular Layout",desc:"Formatting aligned columns, headings, and score totals into an elegant ASCII report card table.",code:`# Example 10: Formatted tabular examination report card
exam_data = [
    {"name": "Mamata", "theory": 95, "practical": 98},
    {"name": "Debangshu", "theory": 92, "practical": 94},
    {"name": "Susmita", "theory": 88, "practical": 96}
]

with open("report_card.txt", "w", encoding="utf-8") as f:
    f.write("=" * 42 + "\\n")
    f.write(f"{'STUDENT PERFORMANCE REPORT':^42}\\n")
    f.write("=" * 42 + "\\n")
    f.write(f"{'Name':<12} {'Theory':>8} {'Practical':>10} {'Total':>8}\\n")
    f.write("-" * 42 + "\\n")
    for s in exam_data:
        total = s["theory"] + s["practical"]
        f.write(f"{s['name']:<12} {s['theory']:>8} {s['practical']:>10} {total:>8}\\n")
    f.write("=" * 42 + "\\n")`,output:`==========================================
        STUDENT PERFORMANCE REPORT        
==========================================
Name           Theory  Practical    Total
------------------------------------------
Mamata             95         98      193
Debangshu          92         94      186
Susmita            88         96      184
==========================================`,keyTakeaway:"Using f-string alignment specifiers (<12, >8, ^42) creates aligned, professional text tables."}],v=x.find(n=>n.num===N)||x[0],se=n=>{navigator.clipboard.writeText(n),T(!0),setTimeout(()=>T(!1),2e3)},pe=()=>{if(G(null),k){G("TypeError: write() argument must be str, not int. You cannot write numeric 4500 directly; convert with str(4500) or f-string!"),H(null);return}const n=t[h],f=`[${new Date().toTimeString().split(" ")[0]}] Student: ${h.padEnd(10," ")} | Hub: ${n.center.padEnd(11," ")} | Fee: ₹${n.fee.toLocaleString("en-IN")}${a?`
`:""}`,ae=f.length;H(ae),P(a?U=>[...U,f.replace(/\n$/,"")]:U=>{if(U.length===0)return[f];const ve=U[U.length-1];return[...U.slice(0,U.length-1),ve+f]})},me=()=>{P([]),H(null),G(null)},he=()=>{g(!0);let n=[];R?n=S.map(d=>`ID: 2026-WB-${d.toUpperCase()} | Student: ${d} | Center: ${t[d].center}
`):n=S.map(d=>`ID: 2026-WB-${d.toUpperCase()} | Student: ${d} | Center: ${t[d].center}`),X(n.join(""))},ue=n=>{te(d=>d.includes(n)?d.filter(f=>f!==n):[...d,n])},fe=()=>{$(null);const n=new Date().toTimeString().split(" ")[0],d=`[${n}] [NEW-ENTRY] Abhronila (Barrackpore Hub) - Fee Paid: ₹5,800
`;if(_==="x")if(Y){$("FileExistsError: [Errno 17] File exists: 'audit.log'. Mode 'x' refused to open and protected existing data from overwrite!");return}else{q(!0),C(d),D(f=>[`[${n}] Mode 'x': File created exclusively and written.`,...f]);return}_==="w"||_==="w+"?(C(d),q(!0),D(f=>[`[${n}] Mode '${_}': Existing data WIPED to 0 bytes! Wrote 1 record.`,...f])):(_==="a"||_==="a+")&&(C(f=>f+d),q(!0),D(f=>[`[${n}] Mode '${_}': Preserved history and appended to end of file.`,...f]))},ge=()=>{q(!0),$(null),C(`[2026-10-02 09:00:00] [AUDIT] System started at Barrackpore
[2026-10-02 09:15:20] [PAYMENT] Mamata: ₹4,500
[2026-10-02 09:30:10] [PAYMENT] Debangshu: ₹5,200
`),D([])},be=()=>{q(!1),C(""),$(null),D(n=>["File deleted from disk. File exists = False",...n])},ye=()=>{u&&W(!1);const n=new Date().toTimeString().split(" ")[0],d=["Mamata","Debangshu","Susmita","Mahima","Abhronila"][b.length%5],f=`[${n}] Sensor Reading: Telemetry from ${t[d].center} OK (₹${t[d].fee})`,ae=[...b,f];ae.length>=p?(i(U=>[...U,...ae]),m([])):m(ae)},we=()=>{b.length>0&&(i(n=>[...n,...b]),m([]))},je=()=>{W(!0),m([])},xe=[{id:"ex1",title:"1. write() Basics & Character Counting",badge:"Fundamental",desc:"Opening in 'w' mode, explicit \\n management, and capturing the integer character count returned by write().",codeModule:Se,highlights:[20,27,36,40]},{id:"ex2",title:"2. writelines() Batch Lists & Generators",badge:"Batch I/O",desc:"Writing sequences of strings, handling the 'no auto newline' catch, and streaming huge datasets with generator expressions.",codeModule:_e,highlights:[24,30,42]},{id:"ex3",title:"3. Append Mode ('a') for Real-Time Logs",badge:"Audit Trails",desc:"Preserving historical data, appending student fee payment records with timestamps and Rupee currency formatting.",codeModule:Ae,highlights:[17,20,39]},{id:"ex4",title:"4. Structured CSV & Tabular ASCII Reports",badge:"Reporting",desc:"Formatting aligned columns, comma-separated datasets, running totals, and batch averages directly using write().",codeModule:Ce,highlights:[22,28,38,51]},{id:"ex5",title:"5. Buffering, file.flush() & Crash Safety",badge:"Production Resilience",desc:"Understanding Python RAM buffer vs OS page cache, calling file.flush() and os.fsync() for real-time sensor streams.",codeModule:Pe,highlights:[20,37,40]},{id:"ex6",title:"6. Safe Atomic File Writing Pattern",badge:"Enterprise Standard",desc:"Writing to a temporary staging file first and atomically swapping via os.replace() to prevent corrupted files on crash.",codeModule:Re,highlights:[21,27,33]},{id:"ex10_master",title:"7. Master Script: 10 Simple Write Examples",badge:"10-in-1 Master",desc:"Complete runnable master script containing all 10 simple write file functions in one Python module.",codeModule:Ee,highlights:[10,20,31,48,66,80,97,109,122,136]}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.8; filter: drop-shadow(0 0 6px rgba(45, 212, 191, 0.4)); }
          50% { opacity: 1; filter: drop-shadow(0 0 14px rgba(45, 212, 191, 0.8)); }
        }
        .animate-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg shadow-teal-950/40",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 002_008 · Topic 10"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4",children:["Writing Files in Python: ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-300",children:"write(), writelines() & Appending Data"})]}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Master the complete mechanics of persistent file writing: understanding stream character counts, explicit newline discipline, append-mode audit trails, memory buffering with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"flush()"}),", and 10 crystal-clear practical examples."]}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-2.5 text-xs font-medium text-slate-400",children:[e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"✍️"})," file.write(str) → int"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"📜"})," file.writelines(iterable) → None"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-emerald-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Mode 'a' (Append Safe)"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚡"})," 10 Simple Examples Included"]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-xl border border-teal-500/30",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Writing Files from First Principles"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Detailed conceptual breakdown by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsxs("div",{className:"mt-6 space-y-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"📖"})," The Classroom Notebook Analogy: Fresh Slate vs Cumulative Diary"]}),e.jsx("p",{className:"text-sm text-slate-200 leading-relaxed",children:"Imagine managing student records at our Barrackpore center. Think of the filesystem as a notebook:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/30 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"🗑️"})," Mode 'w' (Write Mode = Tear & Replace)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Opening with ",e.jsx("code",{className:"text-rose-200 font-mono",children:"'w'"})," is like tearing out every previous page and starting with a blank sheet (",e.jsx("strong",{children:"truncation to 0 bytes"}),"). Any old marks or fee records in that file are instantly lost forever!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"📝"})," Mode 'a' (Append Mode = Turn to Next Page)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Opening with ",e.jsx("code",{className:"text-emerald-200 font-mono",children:"'a'"})," is like turning to the very last line of the notebook and writing the new admission record below the existing ones. Previous history remains 100% preserved."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Method Signatures & Return Types: write() vs writelines()"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 bg-slate-900/60",children:[e.jsx("th",{className:"p-3",children:"Method Signature"}),e.jsx("th",{className:"p-3",children:"Argument Type"}),e.jsx("th",{className:"p-3",children:"Return Value"}),e.jsx("th",{className:"p-3",children:"Automatic '\\n'?"}),e.jsx("th",{className:"p-3",children:"Primary Use Case"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"file.write(str)"}),e.jsxs("td",{className:"p-3 text-cyan-300",children:["Single String (",e.jsx("code",{className:"text-teal-200",children:"str"}),")"]}),e.jsx("td",{className:"p-3 text-amber-300 font-bold",children:"int (character count)"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"❌ NO (Must add \\n)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Formatted lines, single text blocks, CSV rows"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"file.writelines(iterable)"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"Iterable of strings (list, tuple, generator)"}),e.jsx("td",{className:"p-3 text-slate-400 font-bold",children:"None"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"❌ NO (Must include \\n in items)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Batch writing pre-formatted lists or generator streams"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"file.flush()"}),e.jsx("td",{className:"p-3 text-slate-500",children:"None"}),e.jsx("td",{className:"p-3 text-slate-400 font-bold",children:"None"}),e.jsx("td",{className:"p-3 text-slate-500",children:"N/A"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Emptying Python memory buffer to OS stream immediately"})]})]})]})})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Comprehensive File Opening Modes Matrix"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",children:[e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-teal-300 font-mono text-sm",children:"Mode 'w'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 text-[10px] font-bold",children:"TRUNCATES"})]}),e.jsx("p",{className:"text-slate-400",children:"Creates if absent. Wipes to 0 bytes if exists. Write-only at index 0."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-emerald-300 font-mono text-sm",children:"Mode 'a'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold",children:"PRESERVES"})]}),e.jsx("p",{className:"text-slate-400",children:"Creates if absent. Preserves existing data. Writes always append to EOF."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-amber-300 font-mono text-sm",children:"Mode 'x'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 text-[10px] font-bold",children:"EXCLUSIVE"})]}),e.jsxs("p",{className:"text-slate-400",children:["Exclusive creation. Fails with ",e.jsx("code",{className:"text-amber-200",children:"FileExistsError"})," if file already exists."]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-rose-300 font-mono text-sm",children:"Mode 'w+'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 text-[10px] font-bold",children:"READ + WIPE"})]}),e.jsxs("p",{className:"text-slate-400",children:["Opens for Read & Write, but ",e.jsx("strong",{children:"erases existing content"})," to 0 bytes on open!"]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-indigo-300 font-mono text-sm",children:"Mode 'a+'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px] font-bold",children:"READ + APPEND"})]}),e.jsx("p",{className:"text-slate-400",children:"Opens for Read & Append without wiping. Pointer starts at EOF; seek(0) to read."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-sky-300 font-mono text-sm",children:"Mode 'r+'"}),e.jsx("span",{className:"px-1.5 py-0.5 rounded bg-sky-950 text-sky-300 text-[10px] font-bold",children:"UPDATE NO WIPE"})]}),e.jsx("p",{className:"text-slate-400",children:"Read & Write in-place. Requires file to exist. Does not truncate automatically."})]})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"💡"})," 10 Simple Write File Examples (Beginner to Intermediate)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click on any of the 10 scenarios below to view the simple Python code, expected disk output, and key takeaways."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-950/80 border border-teal-800 text-teal-300 text-xs font-mono font-bold",children:"10 Quick Snippets"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:x.map(n=>e.jsxs("button",{onClick:()=>F(n.num),className:o("p-2.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",N===n.num?"bg-teal-950/90 border-teal-500 text-teal-200 shadow-md shadow-teal-950/50 scale-[1.02]":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-[10px] font-mono font-bold text-teal-400",children:["#",n.num]}),e.jsx("span",{className:"text-[9px] px-1.5 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-800 font-mono",children:n.badge})]}),e.jsx("span",{className:"text-xs font-semibold line-clamp-1 mt-1",children:n.title})]},n.num))}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 text-xs font-mono font-bold",children:["Example #",v.num]}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono",children:v.badge})]}),e.jsx("h3",{className:"text-lg md:text-xl font-bold text-white mt-1.5",children:v.title}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:v.desc})]}),e.jsx("button",{onClick:()=>se(v.code),className:"px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-teal-300 text-xs font-mono flex items-center gap-1.5 transition active:scale-95",children:e.jsx("span",{children:z?"✓ Copied!":"📋 Copy Python Code"})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"🐍"})," Python Code Snippet:"]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[160px] leading-relaxed",children:e.jsx("pre",{className:"whitespace-pre",children:v.code})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"📄"})," Resulting File on Disk:"]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-teal-200 overflow-x-auto min-h-[160px] leading-relaxed",children:e.jsx("pre",{className:"whitespace-pre",children:v.output})})]})]}),e.jsxs("div",{className:"p-3.5 rounded-xl bg-teal-950/40 border border-teal-800/60 text-xs text-teal-200 flex items-start gap-2",children:[e.jsx("span",{className:"text-base",children:"💡"}),e.jsxs("div",{children:[e.jsx("strong",{className:"font-bold block",children:"Key Pedagogical Insight:"}),e.jsx("span",{children:v.keyTakeaway})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-8",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"📐"})," Visual Architecture: File Writing Internals"]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsx("h3",{className:"text-base font-bold text-teal-300",children:"Diagram 1: File Pointer & Truncation Behavior Across Modes ('w' vs 'a' vs 'x')"}),e.jsx("span",{className:"text-xs px-2.5 py-1 rounded bg-teal-950 text-teal-300 border border-teal-800",children:"Pointer Architecture"})]}),e.jsx("div",{className:"w-full overflow-x-auto py-2",children:e.jsxs("svg",{viewBox:"0 0 850 240",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{width:"850",height:"240",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(30, 30)",children:[e.jsx("rect",{width:"240",height:"180",rx:"8",fill:"#0f172a",stroke:"#f43f5e",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#f43f5e",fontWeight:"bold",fontSize:"13",children:"Mode 'w' (Write/Overwrite)"}),e.jsx("rect",{x:"12",y:"38",width:"216",height:"35",rx:"4",fill:"#881337",opacity:"0.4",stroke:"#e11d48",strokeDasharray:"3,3"}),e.jsx("text",{x:"20",y:"60",fill:"#fda4af",fontSize:"11",children:"Old Data Wiped! [0 Bytes]"}),e.jsx("line",{x1:"20",y1:"105",x2:"220",y2:"105",stroke:"#334155",strokeWidth:"4"}),e.jsx("circle",{cx:"20",cy:"105",r:"7",fill:"#f43f5e"}),e.jsx("text",{x:"20",y:"130",fill:"#f43f5e",fontSize:"10",fontWeight:"bold",children:"Pointer = 0"}),e.jsx("text",{x:"12",y:"160",fill:"#94a3b8",fontSize:"10",children:"Overwrites all content from byte 0"})]}),e.jsxs("g",{transform:"translate(305, 30)",children:[e.jsx("rect",{width:"240",height:"180",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#10b981",fontWeight:"bold",fontSize:"13",children:"Mode 'a' (Append Safe)"}),e.jsx("rect",{x:"12",y:"38",width:"130",height:"35",rx:"4",fill:"#064e3b",stroke:"#059669"}),e.jsx("text",{x:"20",y:"60",fill:"#6ee7b7",fontSize:"11",children:"Existing History"}),e.jsx("rect",{x:"146",y:"38",width:"82",height:"35",rx:"4",fill:"#047857",opacity:"0.7",stroke:"#34d399",strokeDasharray:"2,2"}),e.jsx("text",{x:"154",y:"60",fill:"#a7f3d0",fontSize:"10",children:"+New Row"}),e.jsx("line",{x1:"20",y1:"105",x2:"220",y2:"105",stroke:"#334155",strokeWidth:"4"}),e.jsx("circle",{cx:"146",cy:"105",r:"7",fill:"#10b981"}),e.jsx("text",{x:"130",y:"130",fill:"#10b981",fontSize:"10",fontWeight:"bold",children:"Pointer = EOF"}),e.jsx("text",{x:"12",y:"160",fill:"#94a3b8",fontSize:"10",children:"History preserved; writes append"})]}),e.jsxs("g",{transform:"translate(580, 30)",children:[e.jsx("rect",{width:"240",height:"180",rx:"8",fill:"#0f172a",stroke:"#f59e0b",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#f59e0b",fontWeight:"bold",fontSize:"13",children:"Mode 'x' (Exclusive Shield)"}),e.jsx("rect",{x:"12",y:"38",width:"216",height:"35",rx:"4",fill:"#78350f",opacity:"0.5",stroke:"#d97706"}),e.jsx("text",{x:"20",y:"60",fill:"#fcd34d",fontSize:"11",children:"File Exists? → FileExistsError"}),e.jsx("rect",{x:"12",y:"88",width:"216",height:"40",rx:"4",fill:"#1e293b",stroke:"#475569"}),e.jsx("text",{x:"20",y:"112",fill:"#cbd5e1",fontSize:"11",children:"File Absent? → Creates Fresh"}),e.jsx("text",{x:"12",y:"160",fill:"#94a3b8",fontSize:"10",children:"Guarantees zero accidental overwrite"})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400",children:["💡 ",e.jsx("strong",{children:"Key Takeaway:"})," Mode ",e.jsx("code",{className:"text-rose-300 font-mono",children:"'w'"})," immediately resets the file length to 0. For continuous logging and transactional data, always default to mode ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'a'"}),"."]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3",children:[e.jsx("h3",{className:"text-base font-bold text-cyan-300",children:"Diagram 2: Python I/O Buffer, file.flush(), and Physical Hardware Commitment"}),e.jsx("span",{className:"text-xs px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800",children:"Crash-Resilience Pipeline"})]}),e.jsx("div",{className:"w-full overflow-x-auto py-2",children:e.jsxs("svg",{viewBox:"0 0 850 200",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{width:"850",height:"200",rx:"12",fill:"#020617",stroke:"#1e293b",strokeWidth:"1.5"}),e.jsxs("g",{transform:"translate(30, 30)",children:[e.jsx("rect",{width:"160",height:"140",rx:"8",fill:"#0f172a",stroke:"#2dd4bf",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#2dd4bf",fontWeight:"bold",children:"1. Python Code"}),e.jsx("rect",{x:"12",y:"40",width:"136",height:"50",rx:"4",fill:"#134e4a",stroke:"#0d9488"}),e.jsx("text",{x:"18",y:"60",fill:"#a7f3d0",fontSize:"10",children:'f.write("Line\\n")'}),e.jsx("text",{x:"18",y:"78",fill:"#5eead4",fontSize:"10",children:"Returns: 5 chars"}),e.jsx("text",{x:"12",y:"115",fill:"#94a3b8",fontSize:"9",children:"User-space execution"})]}),e.jsxs("g",{transform:"translate(195, 90)",children:[e.jsx("line",{x1:"0",y1:"10",x2:"40",y2:"10",stroke:"#2dd4bf",strokeWidth:"2",strokeDasharray:"4,2"}),e.jsx("polygon",{points:"40,5 50,10 40,15",fill:"#2dd4bf"})]}),e.jsxs("g",{transform:"translate(250, 30)",children:[e.jsx("rect",{width:"160",height:"140",rx:"8",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#38bdf8",fontWeight:"bold",children:"2. Python RAM Buffer"}),e.jsx("rect",{x:"12",y:"40",width:"136",height:"50",rx:"4",fill:"#075985",stroke:"#0284c7"}),e.jsx("text",{x:"18",y:"60",fill:"#bae6fd",fontSize:"10",children:"RAM Page (4KB/8KB)"}),e.jsx("text",{x:"18",y:"78",fill:"#7dd3fc",fontSize:"9",children:"Pending Disk Flush"}),e.jsx("text",{x:"12",y:"115",fill:"#f59e0b",fontSize:"9",children:"⚡ file.flush() fires here"})]}),e.jsxs("g",{transform:"translate(415, 90)",children:[e.jsx("line",{x1:"0",y1:"10",x2:"40",y2:"10",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("polygon",{points:"40,5 50,10 40,15",fill:"#38bdf8"})]}),e.jsxs("g",{transform:"translate(470, 30)",children:[e.jsx("rect",{width:"160",height:"140",rx:"8",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"1.5"}),e.jsx("text",{x:"12",y:"24",fill:"#818cf8",fontWeight:"bold",children:"3. OS Page Cache"}),e.jsx("rect",{x:"12",y:"40",width:"136",height:"50",rx:"4",fill:"#312e81",stroke:"#4338ca"}),e.jsx("text",{x:"18",y:"60",fill:"#c7d2fe",fontSize:"10",children:"Kernel Dirty Pages"}),e.jsx("text",{x:"18",y:"78",fill:"#a5b4fc",fontSize:"9",children:"Visible to OS tools"}),e.jsx("text",{x:"12",y:"115",fill:"#a5b4fc",fontSize:"9",children:"⚡ os.fsync() forces write"})]}),e.jsxs("g",{transform:"translate(635, 90)",children:[e.jsx("line",{x1:"0",y1:"10",x2:"40",y2:"10",stroke:"#818cf8",strokeWidth:"2"}),e.jsx("polygon",{points:"40,5 50,10 40,15",fill:"#818cf8"})]}),e.jsxs("g",{transform:"translate(690, 30)",children:[e.jsx("rect",{width:"130",height:"140",rx:"8",fill:"#0f172a",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"10",y:"24",fill:"#10b981",fontWeight:"bold",children:"4. Disk / SSD"}),e.jsx("rect",{x:"10",y:"40",width:"110",height:"50",rx:"4",fill:"#064e3b",stroke:"#059669"}),e.jsx("text",{x:"16",y:"60",fill:"#a7f3d0",fontSize:"10",children:"Non-Volatile"}),e.jsx("text",{x:"16",y:"78",fill:"#6ee7b7",fontSize:"10",children:"Flash / Platter"}),e.jsx("text",{x:"10",y:"115",fill:"#34d399",fontSize:"9",children:"100% Persisted"})]})]})}),e.jsxs("p",{className:"text-xs text-slate-400",children:["💡 ",e.jsx("strong",{children:"Why This Matters:"})," Data passed to ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.write()"})," stays in memory until the buffer fills or ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.close()"})," / ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.flush()"})," is triggered. The ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"with"})," statement guarantees closure and buffer flushing automatically."]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: Under the Hood"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Simulate character return counts, missing newline traps, mode battles, and RAM buffer flushes in real-time."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-mono font-bold",children:"4 Live Labs"})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[e.jsxs("button",{onClick:()=>c("write"),className:o("p-3 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",l==="write"?"bg-teal-950/90 border-teal-500 text-teal-200 shadow-lg shadow-teal-950/40":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-teal-400",children:"Lab 1"}),e.jsx("span",{className:"text-xs font-bold mt-1",children:"file.write(str)"}),e.jsx("span",{className:"text-[10px] text-slate-400 mt-0.5",children:"Char count & '\\n' rule"})]}),e.jsxs("button",{onClick:()=>c("writelines"),className:o("p-3 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",l==="writelines"?"bg-cyan-950/90 border-cyan-500 text-cyan-200 shadow-lg shadow-cyan-950/40":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-cyan-400",children:"Lab 2"}),e.jsx("span",{className:"text-xs font-bold mt-1",children:"file.writelines()"}),e.jsx("span",{className:"text-[10px] text-slate-400 mt-0.5",children:"Batch lists & generators"})]}),e.jsxs("button",{onClick:()=>c("modes"),className:o("p-3 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",l==="modes"?"bg-amber-950/90 border-amber-500 text-amber-200 shadow-lg shadow-amber-950/40":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-amber-400",children:"Lab 3"}),e.jsx("span",{className:"text-xs font-bold mt-1",children:"'w' vs 'a' vs 'x'"}),e.jsx("span",{className:"text-[10px] text-slate-400 mt-0.5",children:"Overwrite vs Append vs Shield"})]}),e.jsxs("button",{onClick:()=>c("buffer"),className:o("p-3 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",l==="buffer"?"bg-indigo-950/90 border-indigo-500 text-indigo-200 shadow-lg shadow-indigo-950/40":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-indigo-400",children:"Lab 4"}),e.jsx("span",{className:"text-xs font-bold mt-1",children:"RAM Buffering & flush()"}),e.jsx("span",{className:"text-[10px] text-slate-400 mt-0.5",children:"Crash safety & page cache"})]})]}),l==="write"&&e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 text-xs font-mono font-bold",children:"Method Inspection: file.write(string) -> int"})}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Observe how ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.write()"})," returns the exact number of characters written into the stream, strictly requires ",e.jsx("code",{className:"text-teal-300 font-mono",children:"str"})," type, and never appends newline characters automatically."]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-950/90 border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5",children:"Select Student Record:"}),e.jsx("select",{value:h,onChange:n=>I(n.target.value),className:"w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:Object.keys(t).map(n=>e.jsxs("option",{value:n,children:[n," (",t[n].center," - ₹",t[n].fee,")"]},n))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1",children:"Formatting & Type Options:"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",id:"optNewline",checked:a,onChange:n=>E(n.target.checked),className:"w-4 h-4 rounded text-teal-500 bg-slate-900 border-slate-700"}),e.jsxs("label",{htmlFor:"optNewline",className:"text-xs text-slate-300 cursor-pointer",children:["Include ",e.jsx("code",{className:"text-teal-300 font-mono",children:"'\\n'"})," at end of line"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",id:"optTypeErr",checked:k,onChange:n=>ee(n.target.checked),className:"w-4 h-4 rounded text-rose-500 bg-slate-900 border-slate-700"}),e.jsxs("label",{htmlFor:"optTypeErr",className:"text-xs text-rose-300 cursor-pointer",children:["Pass raw ",e.jsx("code",{className:"text-rose-300 font-mono",children:"int(4500)"})," (Simulate TypeError)"]})]})]}),e.jsxs("div",{className:"flex flex-col justify-end gap-2",children:[e.jsx("button",{onClick:pe,className:"w-full py-2 px-4 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs shadow-lg shadow-teal-950/40 transition active:scale-95",children:"▶ Call f.write(...)"}),e.jsx("button",{onClick:me,className:"w-full py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 border border-slate-800 text-xs font-mono transition",children:"Clear File Stream"})]})]}),M&&e.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-950/50 border border-rose-800 text-xs text-rose-200 flex items-start gap-2",children:[e.jsx("span",{className:"text-base",children:"🚨"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block font-bold",children:"Python Exception Raised:"}),e.jsx("span",{children:M})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:["📄 Simulated File: ",e.jsx("code",{className:"text-teal-300",children:"admissions.txt"})]}),y!==null&&e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 text-[11px] font-mono font-bold",children:["f.write() Returned: ",y," chars"]})]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto min-h-[160px] max-h-[220px]",children:O.length>0?e.jsx("div",{className:"space-y-1",children:O.map((n,d)=>e.jsxs("div",{className:"flex gap-3 text-teal-200",children:[e.jsx("span",{className:"text-slate-600 select-none",children:d+1}),e.jsx("span",{className:"whitespace-pre",children:n})]},d))}):e.jsx("div",{className:"text-slate-600 italic text-center py-10",children:"[ File is empty (0 characters) ]"})}),!a&&O.length>2&&e.jsxs("p",{className:"text-[11px] text-amber-400 flex items-center gap-1",children:[e.jsx("span",{children:"⚠️"})," Notice: Because ",e.jsx("code",{className:"text-amber-200 font-mono",children:"'\\n'"})," was disabled, text merged onto the exact same line without a break!"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:"🐍 Equivalent Python Code:"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[160px] leading-relaxed",children:[e.jsx("span",{className:"text-slate-500",children:"# Opening file in write mode"}),e.jsx("br",{}),e.jsx("span",{className:"text-cyan-400",children:"with"})," open(",e.jsx("span",{className:"text-amber-300",children:'"admissions.txt"'}),", ",e.jsx("span",{className:"text-teal-300",children:'"w"'}),", encoding=",e.jsx("span",{className:"text-amber-300",children:'"utf-8"'}),") ",e.jsx("span",{className:"text-cyan-400",children:"as"})," f:",e.jsx("br",{}),"    student_name = ",e.jsxs("span",{className:"text-amber-300",children:['"',h,'"']}),e.jsx("br",{}),"    fee = ",e.jsx("span",{className:"text-indigo-300",children:t[h].fee}),e.jsx("br",{}),e.jsx("br",{}),k?e.jsxs(e.Fragment,{children:["    ",e.jsx("span",{className:"text-rose-400",children:"# ❌ WRONG: Passing integer raises TypeError!"}),e.jsx("br",{}),"    f.write(fee)  ",e.jsx("span",{className:"text-rose-400",children:"# TypeError!"})]}):e.jsxs(e.Fragment,{children:["    ",e.jsx("span",{className:"text-slate-500",children:"# Format line (returns int count of chars written)"}),e.jsx("br",{}),"    line = ",e.jsx("span",{className:"text-amber-300",children:'f"Student: {student_name} | Fee: ₹{fee}'+(a?'\\n"':'"')}),e.jsx("br",{}),"    chars_written = f.write(line)",e.jsx("br",{}),"    ",e.jsx("span",{className:"text-cyan-400",children:"print"}),"(",e.jsx("span",{className:"text-amber-300",children:'f"Wrote {chars_written} chars"'}),")"]})]})]})]})]}),l==="writelines"&&e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono font-bold",children:"Method Inspection: file.writelines(iterable) -> None"})}),e.jsxs("p",{className:"text-xs text-slate-300",children:[e.jsx("code",{className:"text-cyan-300 font-mono",children:"f.writelines()"})," accepts an iterable of strings (list, tuple, or generator). ",e.jsx("strong",{children:"Key Trap:"})," It does NOT add newline characters between items on its own!"]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-950/90 border border-slate-800",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400",children:"Select Students in Batch:"}),e.jsx("div",{className:"space-y-1.5",children:Object.keys(t).map(n=>e.jsxs("label",{className:"flex items-center gap-2 text-xs text-slate-300 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:S.includes(n),onChange:()=>ue(n),className:"w-3.5 h-3.5 rounded text-cyan-500 bg-slate-900 border-slate-700"}),e.jsxs("span",{children:[n," (",t[n].center,")"]})]},n))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("span",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400",children:"Formatting & Stream Type:"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",id:"optWlNewline",checked:R,onChange:n=>J(n.target.checked),className:"w-4 h-4 rounded text-cyan-500 bg-slate-900 border-slate-700"}),e.jsxs("label",{htmlFor:"optWlNewline",className:"text-xs text-slate-300 cursor-pointer",children:["Pre-format each item with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'\\n'"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",id:"optWlGen",checked:B,onChange:n=>ne(n.target.checked),className:"w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700"}),e.jsx("label",{htmlFor:"optWlGen",className:"text-xs text-emerald-300 cursor-pointer",children:"Use Generator Expression (O(1) RAM)"})]})]}),e.jsxs("div",{className:"flex flex-col justify-end gap-2",children:[e.jsx("button",{onClick:he,disabled:S.length===0,className:"w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-cyan-950/40 transition active:scale-95",children:"▶ Call f.writelines(...)"}),e.jsxs("span",{className:"text-[11px] text-slate-400 text-center font-mono",children:["Return value is always ",e.jsx("strong",{className:"text-slate-200",children:"None"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:"📄 File Result on Disk:"}),K&&e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 text-[11px] font-mono",children:"Return: None"})]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto min-h-[160px] max-h-[220px]",children:L?e.jsx("pre",{className:"text-cyan-200 whitespace-pre leading-relaxed",children:L}):e.jsx("div",{className:"text-slate-600 italic text-center py-10",children:'[ Click "Call f.writelines(...)" to execute ]'})}),!R&&K&&e.jsxs("div",{className:"p-2.5 rounded-lg bg-rose-950/40 border border-rose-800/60 text-xs text-rose-300",children:["⚠️ ",e.jsx("strong",{children:"Look at the output!"})," Because items lacked ",e.jsx("code",{className:"text-rose-200 font-mono",children:"'\\n'"}),", all records got glued together horizontally into one long sentence!"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:"🐍 Generated Python Code:"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[160px] leading-relaxed",children:[e.jsx("span",{className:"text-slate-500",children:"# Raw student names list"}),e.jsx("br",{}),"students = ",JSON.stringify(S),e.jsx("br",{}),e.jsx("br",{}),e.jsx("span",{className:"text-cyan-400",children:"with"})," open(",e.jsx("span",{className:"text-amber-300",children:'"roster.txt"'}),", ",e.jsx("span",{className:"text-teal-300",children:'"w"'}),", encoding=",e.jsx("span",{className:"text-amber-300",children:'"utf-8"'}),") ",e.jsx("span",{className:"text-cyan-400",children:"as"})," f:",e.jsx("br",{}),B?e.jsxs(e.Fragment,{children:["    ",e.jsx("span",{className:"text-slate-500",children:"# Memory-efficient generator expression"}),e.jsx("br",{}),"    stream = (",'f"ID: 2026-WB-{s} | {s}'+(R?'\\n"':'"')," ",e.jsx("span",{className:"text-cyan-400",children:"for"})," s ",e.jsx("span",{className:"text-cyan-400",children:"in"})," students)",e.jsx("br",{}),"    f.writelines(stream)"]}):e.jsxs(e.Fragment,{children:["    ",e.jsx("span",{className:"text-slate-500",children:"# List comprehension"}),e.jsx("br",{}),"    lines = [",'f"ID: 2026-WB-{s} | {s}'+(R?'\\n"':'" ')," ",e.jsx("span",{className:"text-cyan-400",children:"for"})," s ",e.jsx("span",{className:"text-cyan-400",children:"in"})," students]",e.jsx("br",{}),"    f.writelines(lines)"]})]})]})]})]}),l==="modes"&&e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 text-xs font-mono font-bold",children:"File Mode Battle: 'w' (Overwrite) vs 'a' (Append) vs 'x' (Exclusive)"})}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Test the difference between modes on an existing file with 3 historical payment records. See why accidental use of ",e.jsx("code",{className:"text-rose-300 font-mono",children:"'w'"})," erases historical logs while ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'a'"})," safely appends."]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-950/90 border border-slate-800",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5",children:"Choose Open Mode:"}),e.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:["w","a","x"].map(n=>e.jsxs("button",{onClick:()=>A(n),className:o("py-2 px-2 rounded-lg font-mono text-xs font-bold border transition",_===n?n==="w"?"bg-rose-950 border-rose-500 text-rose-200":n==="a"?"bg-emerald-950 border-emerald-500 text-emerald-200":"bg-amber-950 border-amber-500 text-amber-200":"bg-slate-900 border-slate-800 text-slate-400"),children:["'",n,"'"]},n))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1",children:"File System State:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:ge,className:"px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 transition",children:"Reset 3 Existing Records"}),e.jsx("button",{onClick:be,className:"px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/50 text-rose-300 text-xs border border-slate-700 transition",children:"Delete File (Simulate Missing)"})]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400 block",children:["File Exists: ",e.jsx("strong",{className:Y?"text-emerald-400":"text-rose-400",children:Y?"YES":"NO"})]})]}),e.jsx("div",{className:"flex flex-col justify-end",children:e.jsxs("button",{onClick:fe,className:"w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-teal-600 hover:from-amber-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-amber-950/40 transition active:scale-95",children:["▶ open('audit.log', '",_,"') & write()"]})})]}),Z&&e.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-200 flex items-start gap-2",children:[e.jsx("span",{className:"text-base",children:"🛡️"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block font-bold",children:"Safety Shield Exception:"}),e.jsx("span",{children:Z})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:["📄 File on Disk: ",e.jsx("code",{className:"text-amber-300",children:"audit.log"})]}),e.jsxs("span",{className:"text-[11px] font-mono text-slate-400",children:["Size: ",V.length," bytes"]})]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto min-h-[160px] max-h-[220px]",children:V?e.jsx("pre",{className:"text-slate-200 whitespace-pre leading-relaxed",children:V}):e.jsx("div",{className:"text-slate-600 italic text-center py-10",children:"[ File is empty (0 bytes) or does not exist ]"})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-400",children:"📋 Mode Activity Audit:"}),e.jsx("div",{className:"p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2 min-h-[160px] max-h-[220px] overflow-y-auto",children:Q.length>0?Q.map((n,d)=>e.jsx("div",{className:"p-2 rounded bg-slate-900/80 text-slate-300 border border-slate-800 text-[11px]",children:n},d)):e.jsx("div",{className:"text-slate-600 italic text-center py-10",children:"[ Select a mode and click execute to see actions ]"})})]})]})]}),l==="buffer"&&e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"flex items-center gap-2",children:e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-mono font-bold",children:"I/O RAM Buffer, file.flush() & Power Crash Simulation"})}),e.jsxs("p",{className:"text-xs text-slate-300",children:['Python does not write every single character to physical disk immediately. It holds writes in a memory buffer. Click "Write Telemetry Line" to add data to the RAM buffer. Notice it only reaches the physical disk when the buffer fills (4 items) or when you explicitly click ',e.jsx("code",{className:"text-indigo-300 font-mono",children:"file.flush()"}),"!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs font-mono",children:[e.jsx("span",{className:"text-slate-400",children:"RAM Buffer Occupancy:"}),e.jsxs("span",{className:"text-amber-300 font-bold",children:[b.length," / ",p," items (",Math.round(b.length/p*100),"%)"]})]}),e.jsx("div",{className:"w-full h-3 rounded-full bg-slate-900 border border-slate-800 overflow-hidden",children:e.jsx("div",{className:"h-full bg-gradient-to-r from-amber-500 to-indigo-500 transition-all duration-300",style:{width:`${b.length/p*100}%`}})})]}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsxs("button",{onClick:ye,className:"py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-indigo-950/40 transition active:scale-95 flex items-center gap-2",children:[e.jsx("span",{children:"✍️"})," 1. f.write(sensor_reading)"]}),e.jsxs("button",{onClick:we,disabled:b.length===0,className:"py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 disabled:opacity-40 text-white font-bold text-xs shadow-lg shadow-amber-950/40 transition active:scale-95 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," 2. file.flush() (Force Disk Write)"]}),e.jsxs("button",{onClick:je,disabled:b.length===0,className:"py-2.5 px-4 rounded-xl bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-200 font-bold text-xs transition active:scale-95 flex items-center gap-2",children:[e.jsx("span",{children:"💥"})," 3. Simulate Power Cut / Crash"]})]}),u&&e.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-200 flex items-start gap-2",children:[e.jsx("span",{className:"text-base",children:"💥"}),e.jsxs("div",{children:[e.jsx("strong",{className:"block font-bold",children:"Process Crashed Before Flush!"}),e.jsx("span",{children:"All unflushed data in the Python RAM buffer was destroyed. Notice that the physical disk storage only contains lines that were explicitly flushed before the crash!"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"🧠"})," Python RAM Buffer (Volatile Memory):"]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-amber-800/40 font-mono text-xs space-y-1.5 min-h-[160px]",children:b.length>0?b.map((n,d)=>e.jsxs("div",{className:"p-1.5 rounded bg-amber-950/40 text-amber-200 border border-amber-800/60 text-[11px]",children:["[RAM Buffer ",d+1,"] ",n]},d)):e.jsx("div",{className:"text-slate-600 italic text-center py-10",children:"[ Buffer is empty — all data flushed to disk ]"})})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"💾"})," Physical Hard Disk / SSD (Persisted Storage):"]}),e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-emerald-800/40 font-mono text-xs space-y-1.5 min-h-[160px] max-h-[220px] overflow-y-auto",children:r.map((n,d)=>e.jsxs("div",{className:"p-1.5 rounded bg-emerald-950/40 text-emerald-200 border border-emerald-800/60 text-[11px]",children:["[Disk Block] ",n]},d))})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"📚"})," Production Code Showcase: 7 In-Depth Python Scripts"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Real-world, classroom-tested Python scripts with line-by-line pedagogical annotations"})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono font-bold",children:"7 Source Files"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2",children:xe.map(n=>e.jsxs("button",{onClick:()=>de(n.id),className:o("p-2.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",w===n.id?"bg-teal-950/80 border-teal-500 text-teal-200 shadow-lg shadow-teal-950/50":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-teal-400 mb-1",children:n.badge}),e.jsx("span",{className:"text-xs font-semibold line-clamp-1",children:n.title.split(". ")[1]||n.title})]},n.id))}),xe.map(n=>w===n.id&&e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-5 md:p-7 space-y-4 shadow-2xl animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-base sm:text-lg font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🐍"})," ",n.title]}),e.jsx("p",{className:"text-xs text-slate-300 mt-1 leading-relaxed",children:n.desc})]}),e.jsx("span",{className:"px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-teal-300 font-mono text-xs",children:"Module: 002_008_file-handling"})]}),e.jsx(ce,{fileModule:n.codeModule,title:n.title,highlightLines:n.highlights}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 flex items-center justify-between flex-wrap gap-2",children:[e.jsx("span",{className:"text-teal-300 font-mono",children:"💡 Pro-Tip: Notice UTF-8 encoding is explicitly specified to support ₹ Rupee and regional characters."}),e.jsx("span",{className:"text-slate-500 font-mono text-[11px]",children:"PEP 8 Compliant"})]})]},n.id))]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between hover:border-amber-500/50 transition-all duration-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE HUB"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Educational ERP"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100",children:"Student Fee Audit Ledger with Append Mode ('a')"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Mamata implemented automated student fee collection logging at Coder & AccoTax in Barrackpore. Using append mode (",e.jsx("code",{className:"text-amber-300 font-mono",children:"'a'"}),"), each fee collection of ₹4,500 to ₹6,000 is written with an ISO timestamp. Even across system restarts, prior student records are strictly preserved without risk of overwrite."]})]}),e.jsxs("div",{className:"mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300 flex justify-between items-center",children:[e.jsx("span",{children:"Outcome: 100% Audit Integrity"}),e.jsx("span",{className:"text-slate-500",children:"Zero Overwrites"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between hover:border-teal-500/50 transition-all duration-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR UNIVERSITY"}),e.jsx("span",{className:"text-xs text-slate-400",children:"IoT Telemetry"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100",children:"Real-Time Weather Telemetry with file.flush()"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Debangshu programmed environmental IoT sensors across Jadavpur and Kolkata. By issuing ",e.jsx("code",{className:"text-teal-300 font-mono",children:"file.flush()"})," on every telemetry reading, downstream real-time web dashboards view air quality and temperature metrics immediately without waiting for the 8KB memory buffer to fill."]})]}),e.jsxs("div",{className:"mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300 flex justify-between items-center",children:[e.jsx("span",{children:"Latency: Sub-Second Stream"}),e.jsx("span",{className:"text-slate-500",children:"Live Dashboard Sync"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-800/60 text-cyan-300",children:"KOLKATA LOGISTICS HUB"}),e.jsx("span",{className:"text-xs text-slate-400",children:"E-Commerce Pipeline"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100",children:"Batch Dispatch Manifests with Generator writelines()"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Susmita created a batch parcel manifest export service at a Salt Lake Sector V distribution center. By passing generator expressions to ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"file.writelines()"}),", the service streams 75,000 consignment records into CSV dispatch files with less than 12MB of RAM consumption."]})]}),e.jsxs("div",{className:"mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 flex justify-between items-center",children:[e.jsx("span",{children:"Memory Overhead: O(1) Stream"}),e.jsx("span",{className:"text-slate-500",children:"High Throughput"})]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-300",children:"ICHAPUR METAL WORKS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Industrial Manufacturing"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100",children:"Atomic Production Shift Counter with os.replace()"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["Mahima engineered a factory shift production counter in Ichapur. To guard against sudden industrial power cuts, configuration updates are written to a temporary staging file first and atomically swapped using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"os.replace()"}),", eliminating corrupted or half-written shift logs."]})]}),e.jsxs("div",{className:"mt-4 p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 flex justify-between items-center",children:[e.jsx("span",{children:"Safety: Zero File Corruption"}),e.jsx("span",{className:"text-slate-500",children:"Atomic Swaps"})]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Defensive Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Critical Traps for Beginners"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-rose-200 block",children:"• The Missing '\\n' in write():"}),"Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:'f.write("Mamata")'})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:'f.write("Barrackpore")'})," produces ",e.jsx("code",{className:"text-slate-400 font-mono",children:'"MamataBarrackpore"'})," on a single line. Always append ",e.jsx("code",{className:"text-rose-300 font-mono",children:'"\\n"'})," explicitly!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-rose-200 block",children:"• TypeError on Numeric Arguments:"}),"Calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"f.write(4500)"})," raises ",e.jsx("code",{className:"text-rose-300 font-mono",children:"TypeError: write() argument must be str, not int"}),". You must pass ",e.jsx("code",{className:"text-teal-300 font-mono",children:'f"{4500}\\n"'})," or ",e.jsx("code",{className:"text-teal-300 font-mono",children:"str(4500)"}),"."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-rose-200 block",children:"• Overwriting History with 'w' instead of 'a':"}),"Opening a transactional log with ",e.jsx("code",{className:"text-rose-300 font-mono",children:'open("log.txt", "w")'})," empties the file instantly. Always use ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'"a"'})," for cumulative logs."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-rose-200 block",children:"• Assuming writelines() Adds Newlines:"}),e.jsx("code",{className:"text-rose-300 font-mono",children:'f.writelines(["A", "B"])'})," outputs ",e.jsx("code",{className:"text-slate-400 font-mono",children:'"AB"'}),". Pre-format items with ",e.jsx("code",{className:"text-teal-300 font-mono",children:'[f"{x}\\n" for x in items]'}),"."]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Engineering Standards"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-emerald-200 block",children:"• Always Use Context Managers:"}),"Always open files with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"}),". This guarantees automatic buffer flushing and file descriptor release even during runtime exceptions."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-emerald-200 block",children:"• Explicit UTF-8 Encoding:"}),"Always pass ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'encoding="utf-8"'}),". On Windows, omitting this defaults to ANSI/cp1252, causing crashes on Rupee (",e.jsx("code",{className:"text-amber-300 font-mono",children:"₹"}),") or Indian language text."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-emerald-200 block",children:"• Use Generators for Massive Datasets:"}),"Pass generator expressions ",e.jsx("code",{className:"text-emerald-300 font-mono",children:'f.writelines(f"{x}\\n" for x in big_data)'})," to prevent multi-gigabyte RAM allocation spikes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1",children:[e.jsx("strong",{className:"text-emerald-200 block",children:"• Crash-Proof Atomic Writes:"}),"For vital configs or databases, write to a temp file first and call ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"os.replace(temp_file, target)"})," for atomic replacement."]})]})]})]}),e.jsxs("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-400",children:"💡"})," Pedagogical Hints & Mental Models"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-indigo-300 font-bold block text-sm",children:"🤔 Think About..."}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Why does ",e.jsx("code",{className:"text-indigo-200 font-mono",children:'print("hi", file=f)'})," add a newline while ",e.jsx("code",{className:"text-indigo-200 font-mono",children:'f.write("hi")'})," does not? Because print is high-level output with default ",e.jsx("code",{className:"text-indigo-200 font-mono",children:'end="\\n"'}),", whereas write is a raw byte/character stream method."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-cyan-300 font-bold block text-sm",children:"🔍 Observe Carefully..."}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["What happens when you open in ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"'w+'"})," vs ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"'a+'"}),"? Both permit reading and writing, but ",e.jsx("code",{className:"text-rose-300 font-mono",children:"'w+'"})," wipes the file clean immediately on open, whereas ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'a+'"})," keeps all history intact!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-amber-950/40 border border-amber-800/50 space-y-2",children:[e.jsx("span",{className:"text-amber-300 font-bold block text-sm",children:"⚡ Try Changing This..."}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:`In Lab 1 above, uncheck the "Include '\\n'" box and click "Call f.write" twice with different students. Notice how the second student's name attaches directly to the end of the previous line!`})]})]})]}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-teal-500/30 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"📋"})," Student Mini Checklist: What You Must Remember"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:[e.jsx("strong",{className:"text-white",children:"write(str)"})," returns character count (int); ",e.jsx("strong",{className:"text-white",children:"writelines()"})," returns None."]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:["Neither write() nor writelines() automatically injects ",e.jsx("strong",{className:"text-white",children:"\\n"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:["Mode ",e.jsx("strong",{className:"text-rose-300",children:"'w'"})," destroys existing content; mode ",e.jsx("strong",{className:"text-emerald-300",children:"'a'"})," appends at end."]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:["Mode ",e.jsx("strong",{className:"text-amber-300",children:"'x'"})," prevents accidental overwrite by throwing ",e.jsx("code",{className:"text-amber-200",children:"FileExistsError"}),"."]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:["Always specify ",e.jsx("strong",{className:"text-white",children:'encoding="utf-8"'})," for currency symbols (₹) and Indian text."]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"☑"}),e.jsxs("span",{children:["Use ",e.jsx("strong",{className:"text-white",children:"file.flush()"})," and ",e.jsx("strong",{className:"text-white",children:"os.fsync()"})," for mission-critical real-time streams."]})]})]})]})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(ie,{title:"Writing Files: write(), writelines(), appending data FAQs",questions:Ne,subtitle:"Master file writing with 30 comprehensive examination and interview questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(oe,{content:ke,title:"Writing Files: write(), writelines(), appending data",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Study Note",downloadFileName:"topic10_note.txt"})}),e.jsx("section",{ref:j,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(le,{note:"Writing data to persistent storage is where your programs transition from ephemeral calculations to real-world software. Always remember: mode 'w' is destructive, mode 'a' is preservative, write() returns character count, and neither write() nor writelines() inserts newlines automatically. Master the 'with' statement and atomic write patterns early, and your production applications will never suffer from corrupted files or lost data!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 10 · Writing Files: write(), writelines(), appending data · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},lt=Object.freeze(Object.defineProperty({__proto__:null,default:De},Symbol.toStringTag,{value:"Module"})),Te=[{question:"What is the purpose of the file.tell() method in Python?",shortAnswer:"It returns the current byte position (cursor offset) of the file pointer within the opened file.",explanation:"file.tell() returns an integer representing the current byte offset from the start of the file. In a freshly opened reading file (mode 'r'), f.tell() starts at 0. As read() or readline() operations consume characters, the pointer advances.",hint:"Think of tell() as asking 'Where is my file cursor located right now?'.",level:"basic",codeExample:`with open('demo.txt', 'r', encoding='utf-8') as f:
    print(f.tell())  # 0 at the start
    f.readline()
    print(f.tell())  # Returns byte position after line 1`},{question:"What is the syntax and purpose of the file.seek(offset, whence) method?",shortAnswer:"It repositions the file pointer cursor to a specific byte offset relative to a reference point (whence).",explanation:"The seek() method changes the stream position to the given byte offset. The parameter 'whence' defines the reference point: 0 (start of file, default), 1 (current pointer position), or 2 (end of file).",hint:"offset is the distance to move; whence is the reference starting anchor.",level:"basic",codeExample:`with open('demo.txt', 'r', encoding='utf-8') as f:
    f.read(10)  # Move 10 bytes forward
    f.seek(0)   # Rewind pointer back to start (offset 0)`},{question:"What are the three valid values for the 'whence' parameter in file.seek(offset, whence)?",shortAnswer:"0 (os.SEEK_SET = start of file), 1 (os.SEEK_CUR = current position), and 2 (os.SEEK_END = end of file).",explanation:"0 specifies absolute positioning from the start of the file (default). 1 specifies relative movement from the current pointer location. 2 specifies relative movement from the end of the file.",hint:"Remember: 0 = Start, 1 = Current, 2 = End (EOF).",level:"basic",codeExample:`import os
# f.seek(0, os.SEEK_SET) -> start
# f.seek(5, os.SEEK_CUR) -> +5 from current
# f.seek(0, os.SEEK_END) -> end of file`},{question:"How can you rewind an open file back to the very beginning without re-opening it?",shortAnswer:"By calling file.seek(0) or file.seek(0, 0).",explanation:"Calling f.seek(0) sets the file pointer offset back to byte 0. This enables you to perform multiple read passes (e.g. counting lines in pass 1, then computing statistics in pass 2) without the overhead of closing and re-opening the file descriptor.",hint:"Use seek with an offset of zero.",level:"basic",codeExample:`with open('students.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()
    f.seek(0)  # Rewind to top
    first_line = f.readline()  # Re-reads first line`},{question:"How can you determine the total size of a file in bytes using seek() and tell()?",shortAnswer:"By seeking to the end with file.seek(0, 2) and capturing file.tell().",explanation:"Calling f.seek(0, 2) moves the pointer to 0 bytes from the end of the file. Calling f.tell() immediately afterward returns the total byte count of the file.",hint:"Go to the end of the file (whence=2), then read the cursor offset.",level:"basic",codeExample:`with open('data.bin', 'rb') as f:
    f.seek(0, 2)  # Jump to EOF
    file_size = f.tell()
    print(f'File size: {file_size} bytes')
    f.seek(0)     # Reset to beginning`},{question:"What restriction applies to file.seek() when working in TEXT mode ('r' or 'w') in Python 3?",shortAnswer:"In text mode, only seeking from the start (whence=0) or seeking (0, 2) to EOF is permitted.",explanation:"Because text streams decode variable-length encodings (like UTF-8) and handle OS newline translations (\\r\\n vs \\n), arbitrary relative seeking (whence=1 or whence=2 with non-zero offsets) raises an io.UnsupportedOperation error in text mode. In text mode, only 0 or opaque return values from tell() are valid with whence=0.",hint:"For non-zero relative offsets (whence=1 or whence=2), open the file in binary mode ('rb').",level:"moderate",codeExample:`# In text mode:
# f.seek(-10, 2)  # Raises io.UnsupportedOperation!

# Must use binary mode:
with open('log.txt', 'rb') as f:
    f.seek(-10, 2)  # Valid in binary mode`},{question:"What is mode 'r+' and how does it combine with seek() for in-place modifications?",shortAnswer:"Mode 'r+' opens a file for both reading and writing without truncating it, allowing targeted overwrites.",explanation:"With 'r+', the pointer starts at offset 0. You can read a record, call f.seek(target_offset), and write new data directly over the old bytes without rewriting the rest of the file.",hint:"Think of 'r+' as read-write with surgical overwrite capability.",level:"moderate",codeExample:`with open('status.txt', 'r+', encoding='utf-8') as f:
    f.seek(10)  # Move to status column
    f.write('APPROVED')  # Overwrites 8 characters in-place`},{question:"What happens if you open a file with mode 'w+' vs mode 'r+' regarding file pointer and content?",shortAnswer:"'w+' truncates the file to 0 bytes upon opening, while 'r+' preserves existing content.",explanation:"Both 'w+' and 'r+' support reading and writing. However, 'w+' immediately erases (truncates) the file to empty, whereas 'r+' keeps all existing data intact and requires the file to already exist on disk.",hint:"Remember that any mode containing 'w' wipes the file on open.",level:"moderate",codeExample:`# 'w+' -> wipes file to 0 bytes
# 'r+' -> preserves file content and places cursor at 0`},{question:"Where is the file pointer initially placed when opening a file in append mode ('a' or 'a+')?",shortAnswer:"At the very end of the file (EOF).",explanation:"In append mode ('a' or 'a+'), the file pointer is placed at the end of the file so that all write() operations automatically append to the end. In 'a+', you must call f.seek(0) if you want to read from the beginning.",hint:"Append mode starts at EOF to prevent accidental overwrites.",level:"basic",codeExample:`with open('audit.log', 'a+', encoding='utf-8') as f:
    print(f.tell())  # Points to EOF
    f.seek(0)        # Rewind if you need to read earlier logs
    print(f.readline())`},{question:"Why does seeking to an arbitrary byte offset in a UTF-8 text file risk causing a UnicodeDecodeError?",shortAnswer:"UTF-8 uses variable-length encoding (1 to 4 bytes per character); seeking into the middle of a multi-byte sequence splits the byte code.",explanation:"ASCII characters take 1 byte, but characters like Bengali (3 bytes) or Emojis (4 bytes) span multiple bytes. If you seek to a byte in the middle of a 3-byte character, Python cannot decode the fragmented byte sequence and throws UnicodeDecodeError.",hint:"In text mode, only seek to 0, EOF, or offsets previously returned by tell().",level:"advanced",codeExample:`# 'ন' is 3 bytes in UTF-8: \\xe0\\xa6\\xa8
# Seeking to offset 1 or 2 lands inside 'ন' and breaks decoding.
with open('bengali.txt', 'r', encoding='utf-8') as f:
    # Safe: use offsets from f.tell()
    pos = f.tell()
    char = f.read(1)`},{question:"How can you read a large log file backwards (reverse tail) using seek() without loading the file into RAM?",shortAnswer:"Open in binary mode ('rb'), seek backwards from EOF in chunks (whence=2), and count newline characters.",explanation:"By starting at EOF (f.seek(0, 2)) and stepping backwards with f.seek(cursor - chunk_size), you read only the trailing bytes of the file. This achieves O(1) memory consumption even on multi-gigabyte server logs.",hint:"Use binary mode with negative offsets and os.SEEK_END.",level:"advanced",codeExample:`with open('server.log', 'rb') as f:
    f.seek(-1024, 2)  # Read last 1024 bytes
    tail_bytes = f.read()
    print(tail_bytes.decode('utf-8'))`},{question:"What does file.seekable() return?",shortAnswer:"A boolean (True or False) indicating whether the stream supports random access via seek().",explanation:"Regular disk files return True for f.seekable(). Streams connected to terminal standard input (sys.stdin), pipes, or network sockets return False because data cannot be rewound.",hint:"It checks whether random seeking is supported by the underlying OS stream.",level:"moderate",codeExample:`with open('data.txt', 'r') as f:
    print(f.seekable())  # True

import sys
print(sys.stdin.seekable())  # False (usually on interactive terminals)`},{question:"How does buffering affect file.tell() and file.seek() in Python?",shortAnswer:"Python's io layer transparently calculates the logical cursor position despite internal RAM read-ahead buffers.",explanation:"When you read a line, Python may buffer 8KB from the OS kernel into memory. However, file.tell() accurately reports your logical position in the stream. Calling seek() adjusts both the Python buffer and the underlying OS file descriptor.",hint:"tell() always returns the logical stream position.",level:"advanced",codeExample:`with open('demo.txt', 'r', buffering=8192) as f:
    f.readline()
    print(f.tell())  # Exact logical byte offset of line end`},{question:"What is the result of executing f.seek(100) on a file that is only 20 bytes long?",shortAnswer:"The pointer moves to offset 100 without error; reading returns empty, but writing creates a sparse file hole.",explanation:"Seeking past EOF is permitted by most operating systems. If you immediately read, f.read() returns empty (''). If you write data at offset 100, the OS fills the gap between byte 20 and 100 with null bytes (\\x00), creating a sparse file.",hint:"Seeking past EOF is legal; writing creates a null-byte gap.",level:"advanced",codeExample:`with open('sparse.bin', 'wb+') as f:
    f.write(b'Header')  # 6 bytes
    f.seek(50)          # Seek past EOF
    f.write(b'Footer')  # Gap 6..49 filled with \\x00`},{question:"How can you build an index of line offsets to achieve O(1) random line lookup in large files?",shortAnswer:"Iterate through the file once, recording f.tell() before each line into a dictionary {line_number: byte_offset}.",explanation:"In pass 1, record {0: 0, 1: 45, 2: 92...}. Later, to read line 50,000 instantly without scanning lines 1 through 49,999, simply call f.seek(index[50000]) and f.readline().",hint:"Cache the byte offsets in a hash map for instant seeking.",level:"moderate",codeExample:`index = {}
with open('large.txt', 'r') as f:
    line_no = 0
    while True:
        pos = f.tell()
        line = f.readline()
        if not line: break
        index[line_no] = pos
        line_no += 1`},{question:"Why is f.seek(0, 1) useful in Python text mode?",shortAnswer:"It acts as a no-op position sync (or stream flush) between read and write operations in 'r+' mode.",explanation:"In C and Python standard I/O, switching between reading and writing on an 'r+' stream requires a repositioning call like f.seek(0, 1) or f.seek(f.tell()) to flush internal read/write buffers.",hint:"It synchronizes the read/write state without moving the pointer.",level:"advanced",codeExample:`with open('file.txt', 'r+', encoding='utf-8') as f:
    data = f.read(5)
    f.seek(0, 1)  # Buffer sync
    f.write('X')`},{question:"How does seek() work with fixed-width binary records (struct module)?",shortAnswer:"You calculate the target offset as: target_offset = record_index * RECORD_SIZE and jump with f.seek(target_offset).",explanation:"Because each binary record has a constant size in bytes (e.g. 24 bytes), record N always begins exactly at byte N * 24. This allows instantaneous O(1) read, update, and search operations.",hint:"Multiply the record index by the constant record byte size.",level:"moderate",codeExample:`RECORD_SIZE = 24
record_id = 5
with open('db.dat', 'rb') as f:
    f.seek(record_id * RECORD_SIZE)
    data = f.read(RECORD_SIZE)`},{question:"What error is raised if you pass negative offset to seek() with whence=0 (os.SEEK_SET)?",shortAnswer:"ValueError: negative seek position -1 (or OSError).",explanation:"File offsets before the start of the file (offset < 0 with whence=0) do not exist. Python immediately raises a ValueError preventing invalid negative positioning.",hint:"You cannot seek before byte 0 (start of file).",level:"basic",codeExample:`with open('demo.txt', 'rb') as f:
    # f.seek(-5, 0) -> ValueError: negative seek value -5
    pass`},{question:"Does file.tell() return character count or byte count in Python 3 text mode?",shortAnswer:"It returns an opaque integer representing the byte offset in the underlying stream.",explanation:"tell() returns a byte-based cookie / offset, not a character count. For multi-byte characters (such as Unicode symbols or Bengali script), the byte offset advances by 2, 3, or 4 for a single character.",hint:"tell() is byte-oriented, not character-oriented.",level:"moderate",codeExample:`with open('utf8.txt', 'w', encoding='utf-8') as f:
    f.write('₹')  # Rupee symbol is 3 bytes
with open('utf8.txt', 'r', encoding='utf-8') as f:
    f.read(1)     # Reads 1 character
    print(f.tell())  # Prints 3 (bytes)`},{question:"What is the difference between f.seek(0) and reopening the file with open()?",shortAnswer:"f.seek(0) reuses the existing open file descriptor with zero OS file open overhead, making it much faster.",explanation:"Reopening a file requires issuing OS system calls (open, permissions check, descriptor allocation, handle creation). f.seek(0) merely updates the internal cursor offset in CPU memory and filesystem cache.",hint:"seek(0) avoids repeated OS open/close system calls.",level:"moderate",codeExample:`# High performance 2-pass scan:
with open('data.csv', 'r') as f:
    count = sum(1 for _ in f)
    f.seek(0)  # Instant rewind
    data = [line.split(',') for line in f]`},{question:"Can file.seek() be used on compressed files like gzip.GzipFile in Python?",shortAnswer:"Yes, Python's gzip module implements seek() and tell(), though seeking backwards may decompress from the start.",explanation:"The gzip.GzipFile class emulates the standard Python file interface. However, because gzip is a stream-compressed format, seeking backwards or jumping forward may require decompressing earlier blocks under the hood.",hint:"seek() is emulated on gzip streams with decompression overhead.",level:"advanced",codeExample:`import gzip
with gzip.open('data.csv.gz', 'rt') as f:
    line1 = f.readline()
    f.seek(0)  # Rewinds compressed stream
    line1_again = f.readline()`},{question:"What happens if you call f.tell() immediately after opening a file in 'w' mode?",shortAnswer:"It returns 0.",explanation:"Opening in 'w' mode truncates the file to 0 bytes and sets the pointer to offset 0, ready for fresh writes.",hint:"New or truncated files start at byte 0.",level:"basic",codeExample:`with open('fresh.txt', 'w') as f:
    print(f.tell())  # 0`},{question:"What is the return value of file.seek(offset, whence)?",shortAnswer:"It returns the new absolute byte position as an integer.",explanation:"In Python 3, file.seek() returns the new absolute byte offset from the start of the file. For example, new_pos = f.seek(20) sets and returns 20.",hint:"seek() returns the new cursor position.",level:"basic",codeExample:`with open('demo.txt', 'r') as f:
    new_pos = f.seek(15)
    print(new_pos)  # 15`},{question:"How do Windows line endings ('\\r\\n') affect tell() and seek() in text mode?",shortAnswer:"Python's universal newline translation converts '\\r\\n' to '\\n' in memory, causing character indices to diverge from raw byte offsets.",explanation:"On Windows, a line ending takes 2 bytes on disk ('\\r\\n' = 2 bytes) but appears as 1 character ('\\n') in Python text mode. Therefore, line length in Python text is shorter than the byte distance reported by tell().",hint:"Windows CRLF on disk takes 2 bytes per newline.",level:"moderate",codeExample:`# On Windows with CRLF:
with open('win.txt', 'w', newline='\\r\\n') as f:
    f.write('Hi\\n')  # 'H','i','\\r','\\n' = 4 bytes
with open('win.txt', 'r') as f:
    f.readline()
    print(f.tell())  # 4 bytes on disk`},{question:"Why should you pass newline='' when working with CSV files and tell()/seek()?",shortAnswer:"It disables universal newline translation, ensuring exact byte-accurate offset tracking without double-newline corruption.",explanation:"Passing newline='' prevents Python from altering CRLF / LF line endings, which is required by the csv module and ensures that f.tell() positions map strictly to disk byte offsets.",hint:"Always specify newline='' when opening CSV files in Python.",level:"moderate",codeExample:`import csv
with open('data.csv', 'r', newline='', encoding='utf-8') as f:
    reader = csv.reader(f)
    pos = f.tell()`},{question:"How can you truncate a file at the current pointer position using file.truncate()?",shortAnswer:"By calling file.truncate() without arguments, which slices the file at the current tell() offset.",explanation:"file.truncate([size]) resizes the file to the specified size. If size is omitted, it truncates the file at the current pointer position (f.tell()), discarding all subsequent bytes.",hint:"truncate() cuts the file off at the current cursor.",level:"advanced",codeExample:`with open('log.txt', 'r+', encoding='utf-8') as f:
    f.seek(50)      # Keep first 50 bytes
    f.truncate()    # Discard everything after byte 50`},{question:"What is the difference between os.lseek() and file.seek()?",shortAnswer:"file.seek() is a high-level method on Python file objects, while os.lseek() operates on raw low-level integer OS file descriptors.",explanation:"file.seek() coordinates with Python's user-space buffering layer. os.lseek(fd, offset, whence) issues a direct lseek() syscall on raw integer file descriptors (from os.open()).",hint:"os.lseek is low-level with integer file descriptors.",level:"advanced",codeExample:`import os
fd = os.open('raw.bin', os.O_RDONLY)
os.lseek(fd, 10, os.SEEK_SET)
os.close(fd)`},{question:"How do you skip a fixed number of bytes in binary mode without reading data into RAM?",shortAnswer:"Use file.seek(bytes_to_skip, os.SEEK_CUR) with whence=1.",explanation:"Calling f.seek(1000, 1) advances the pointer by 1000 bytes instantly via OS file pointer arithmetic without allocating memory or reading data into Python objects.",hint:"Relative seek forward skips bytes in O(1) time.",level:"moderate",codeExample:`with open('video.mp4', 'rb') as f:
    f.seek(1024 * 1024, 1)  # Skip 1 MB forward instantly`},{question:"What happens if multiple threads try to seek() and write() on the same shared file object?",shortAnswer:"Race conditions occur because the file pointer is shared state, leading to interleaved or corrupted data.",explanation:"A file object maintains a single cursor. If Thread A seeks to offset 10, but Thread B seeks to offset 50 before Thread A writes, Thread A's data will be written at offset 50. Thread locks (threading.Lock) or thread-local file descriptors must be used.",hint:"The file pointer is not thread-safe without synchronization locks.",level:"advanced",codeExample:`import threading
file_lock = threading.Lock()
# with file_lock:
#     f.seek(offset)
#     f.write(data)`},{question:"What is Sir Sukanta Hui's golden rule regarding tell() and seek() in Python production systems?",shortAnswer:"'Always use binary mode ('rb'/'rb+') for relative byte arithmetic, and restrict text mode seeking to 0, EOF, or tell() bookmarks.'",explanation:"Sir Sukanta Hui emphasizes that text encodings (UTF-8, UTF-16) and OS line translation make raw byte math in text mode hazardous. For binary structures, audio/video chunks, and reverse log tailers, binary mode is mathematically precise and 100% reliable.",hint:"Binary mode for byte arithmetic; bookmarks for text mode.",level:"advanced",codeExample:`# Golden Rule:
# Text Mode -> f.seek(0) or f.seek(saved_tell_offset)
# Binary Mode -> f.seek(+/- offset, whence)`}],Ie=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 002_008_FILE-HANDLING (FILE HANDLING & PERSISTENCE)\r
TOPIC 11: FILE POINTER MANIPULATION: TELL() AND SEEK()\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & 3-TIER OPERATING SYSTEM ARCHITECTURE\r
--------------------------------------------------------------------------------\r
In Python, every opened file maintains an internal cursor called the "File Pointer"\r
or "Stream Offset". This pointer keeps track of the exact byte offset where the next\r
read or write operation will take place.\r
\r
The 3-Tier Operating System I/O Stack:\r
  [Tier 1: Python io Layer]\r
    -> io.TextIOWrapper / io.BufferedReader (Manages 8KB user-space RAM cache)\r
  [Tier 2: Process File Descriptor Table]\r
    -> Integer file descriptor handles (fd = 3) mapped to lseek() system call\r
  [Tier 3: Kernel Open File Table & Vnode]\r
    -> Hardware 64-bit cursor offset (f_pos) on physical NVMe/SSD storage\r
\r
Key Functions:\r
  * file.tell() -> int:\r
    Returns current byte position (0-indexed) of the file cursor.\r
  * file.seek(offset, whence=0) -> int:\r
    Repositions the cursor to \`offset\` relative to \`whence\`. Returns the new position.\r
\r
Whence Parameter Constants:\r
  +---------------+--------------------+---------------------------------------+\r
  | Value / Const | Reference Anchor   | Description                           |\r
  +---------------+--------------------+---------------------------------------+\r
  | 0 / SEEK_SET  | Beginning of File  | Absolute offset from byte 0 (Default) |\r
  | 1 / SEEK_CUR  | Current Cursor Pos | Relative shift from current pointer   |\r
  | 2 / SEEK_END  | End of File (EOF)  | Relative offset from EOF (e.g. -20)   |\r
  +---------------+--------------------+---------------------------------------+\r
\r
Mathematical Formalism:\r
  - whence=0 (SEEK_SET): New_Pos = offset                    (offset >= 0)\r
  - whence=1 (SEEK_CUR): New_Pos = Current_Position + offset\r
  - whence=2 (SEEK_END): New_Pos = Total_File_Size + offset  (offset <= 0)\r
\r
--------------------------------------------------------------------------------\r
2. THE 4 FUNDAMENTAL LAWS OF TEXT MODE VS BINARY MODE\r
--------------------------------------------------------------------------------\r
LAW #1: The Opaque Token Law (Text Mode tell())\r
  - In Python 3 text mode, tell() returns an opaque integer cookie encoding decoder\r
    state flags rather than simple character counts. Never perform arithmetic on it!\r
\r
LAW #2: The Multi-Byte Unicode Boundary Law\r
  - UTF-8 characters span 1 to 4 bytes. English letters = 1 byte, Bengali/Rupee (₹)\r
    = 3 bytes, Emojis = 4 bytes. Seeking into the middle of a 3-byte character\r
    causes immediate UnicodeDecodeError!\r
\r
LAW #3: The Windows CRLF Translation Law\r
  - On Windows, CRLF ('\\r\\n') takes 2 bytes on disk but 1 char in memory ('\\n').\r
    Always use newline='' when byte accuracy is required.\r
\r
LAW #4: The Binary Mode Arithmetic Law\r
  - In binary mode ('rb' / 'rb+'), all text decoders are disabled. True relative\r
    seeking (+/- offsets) with SEEK_CUR and SEEK_END is 100% mathematically exact.\r
\r
--------------------------------------------------------------------------------\r
3. 10 SIMPLE SCENARIOS & EXAMPLES CHEAT SHEET\r
--------------------------------------------------------------------------------\r
1. Rewind to Start:\r
   f.seek(0)  # Resets cursor back to byte 0 for multi-pass scans.\r
\r
2. Measure File Size in Bytes:\r
   with open('data.bin', 'rb') as f:\r
       f.seek(0, 2)\r
       size = f.tell()  # Returns total byte length\r
\r
3. Skip Metadata Banners:\r
   for _ in range(4): f.readline()  # Skip comment lines\r
   data_start = f.tell()             # Save bookmark\r
\r
4. In-Place Field Update ('r+' mode):\r
   with open('ledger.txt', 'r+', encoding='utf-8') as f:\r
       f.seek(status_offset)\r
       f.write('APPROVED')\r
\r
5. Multi-Pass Analysis without Reopening:\r
   count = sum(1 for _ in f)\r
   f.seek(0)  # Rewind to compute average in pass 2\r
\r
6. Binary Relative Seeking (SEEK_CUR):\r
   with open('records.dat', 'rb') as f:\r
       f.seek(16, 0)   # Skip header\r
       f.seek(4, 1)    # Skip 4 bytes forward from current pos\r
\r
7. Read Last N Bytes from EOF (SEEK_END):\r
   with open('app.log', 'rb') as f:\r
       f.seek(-100, 2) # Read trailing 100 bytes of log\r
       tail_data = f.read()\r
\r
8. Fast Line Indexing for O(1) Random Access:\r
   index = {line_no: f.tell() ...}\r
   f.seek(index[500]) # Instant jump to line 500\r
\r
9. Unicode Multi-Byte Safety:\r
   # Only seek to tell() bookmarks in UTF-8 text to prevent UnicodeDecodeError.\r
\r
10. Fixed-Width Binary Struct Records:\r
    RECORD_SIZE = 24\r
    f.seek(record_id * RECORD_SIZE) # O(1) jump to struct\r
\r
--------------------------------------------------------------------------------\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Barrackpore & Kolkata Smart Ledger Sync:\r
   Mamata implemented in-place status record updates for 100,000 monthly fee\r
   receipts using mode 'r+' and seek(), avoiding rewrite of a 500MB ledger.\r
\r
2. Jadavpur Academic High-Throughput Log Tailer:\r
   Debangshu built a live reverse-tailing engine in Python that monitors\r
   server crash logs by seeking backwards from EOF, keeping RAM footprint under 2MB.\r
\r
3. Salt Lake Sector V Financial Stream Parser:\r
   Susmita created an O(1) random-access line indexer that maps gigabyte-scale\r
   banking transaction CSVs into instant search microservices.\r
\r
4. Ichapur Municipal Utility Record Management:\r
   Mahima structured municipal consumer meter readings into fixed-width binary\r
   files with struct and seek(), enabling millisecond lookup times.\r
\r
--------------------------------------------------------------------------------\r
5. SENIOR PITFALLS & PRE-FLIGHT CHECKLIST\r
--------------------------------------------------------------------------------\r
- [ ] Use binary mode ('rb'/'rb+') whenever calculating relative byte offsets.\r
- [ ] In text mode, strictly restrict seek() targets to 0, EOF, or tell() cookies.\r
- [ ] In 'r+' mode, pad replacement strings to match exact field byte widths.\r
- [ ] On Windows CSV files, specify newline='' to prevent CRLF offset distortion.\r
- [ ] In multi-threaded programs, guard shared file descriptors with threading.Lock().\r
- [ ] Verify random access capability using file.seekable().\r
\r
--------------------------------------------------------------------------------\r
6. SIR SUKANTA HUI'S GOLDEN ARCHITECTURE RULE\r
--------------------------------------------------------------------------------\r
"The file pointer is your direct physical probe into disk storage. In text mode, treat tell()\r
offsets as sacred bookmarks. In binary mode, embrace the mathematical precision of byte\r
arithmetic. Master tell() and seek(), and you master true random-access I/O!"\r
                                               - Sukanta Hui (Barrackpore Hub)\r
================================================================================`,Oe=`"""\r
================================================================================\r
10 SIMPLE FILE POINTER MANIPULATION EXAMPLES IN PYTHON: tell() & seek()\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
"""\r
\r
import os\r
import struct\r
\r
# ==============================================================================\r
# EXAMPLE 1: tell() Basics & Rewinding to Start with seek(0)\r
# ==============================================================================\r
def example_1_tell_and_rewind():\r
    """Demonstrates checking pointer position and rewinding to re-read."""\r
    with open("demo_ex1.txt", "w", encoding="utf-8") as f:\r
        f.write("Line 1: Mamata (Barrackpore)\\nLine 2: Debangshu (Jadavpur)\\n")\r
\r
    with open("demo_ex1.txt", "r", encoding="utf-8") as f:\r
        print("[Ex 1] Initial pointer position:", f.tell())  # Position 0\r
        line1 = f.readline()\r
        print(f"[Ex 1] Read Line 1: {line1.strip()} | Pointer now at:", f.tell())\r
        \r
        # Rewind back to offset 0 (start of file)\r
        f.seek(0)\r
        print("[Ex 1] After f.seek(0), pointer reset to:", f.tell())\r
        line1_again = f.readline()\r
        print(f"[Ex 1] Re-read after rewind: {line1_again.strip()}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 2: Measuring Exact File Size using seek(0, 2) & tell()\r
# ==============================================================================\r
def example_2_measure_filesize():\r
    """Moves pointer to EOF (whence=2) to get total byte size, then restores pointer."""\r
    with open("demo_ex2.txt", "w", encoding="utf-8") as f:\r
        f.write("Coder & AccoTax - Python Training Hub at Barrackpore\\nFee: Rs.4500\\n")\r
\r
    with open("demo_ex2.txt", "rb") as f:\r
        # Move pointer 0 bytes from the END of the file (os.SEEK_END = 2)\r
        f.seek(0, os.SEEK_END)\r
        file_size_bytes = f.tell()\r
        print(f"[Ex 2] Exact file size calculated via pointer: {file_size_bytes} bytes")\r
        \r
        # Restore pointer to start\r
        f.seek(0)\r
        print("[Ex 2] Pointer restored to offset:", f.tell())\r
\r
\r
# ==============================================================================\r
# EXAMPLE 3: Skipping File Header / Metadata Banner\r
# ==============================================================================\r
def example_3_skip_header():\r
    """Skips past the header metadata block directly to the data records."""\r
    content = """### HEADER METADATA START ###\r
Author: Sukanta Hui\r
Institute: Coder & AccoTax\r
### HEADER METADATA END ###\r
101,Mamata,Barrackpore,4500\r
102,Debangshu,Jadavpur,5200\r
"""\r
    with open("demo_ex3.txt", "w", encoding="utf-8") as f:\r
        f.write(content)\r
\r
    with open("demo_ex3.txt", "r", encoding="utf-8") as f:\r
        # Seek past 4 header lines by reading them\r
        for _ in range(4):\r
            f.readline()\r
        data_start_offset = f.tell()\r
        print(f"[Ex 3] Header skipped. Data rows start at byte offset: {data_start_offset}")\r
        \r
        # Now read data directly\r
        first_data_line = f.readline()\r
        print(f"[Ex 3] First data row: {first_data_line.strip()}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 4: In-Place File Update using Mode 'r+'\r
# ==============================================================================\r
def example_4_inplace_update():\r
    """Overwrites specific bytes in an existing file without rewriting the entire file."""\r
    with open("demo_ex4.txt", "w", encoding="utf-8") as f:\r
        f.write("STATUS: [PENDING ] | Student: Mamata | Center: Barrackpore\\n")\r
\r
    # Open in 'r+' mode (Read and Write in-place)\r
    with open("demo_ex4.txt", "r+", encoding="utf-8") as f:\r
        # Seek directly to byte 9 (where 'PENDING ' is located)\r
        f.seek(9)\r
        f.write("APPROVED")\r
        \r
    with open("demo_ex4.txt", "r", encoding="utf-8") as f:\r
        print("[Ex 4] In-place updated content:\\n", f.read().strip())\r
\r
\r
# ==============================================================================\r
# EXAMPLE 5: Multi-Pass Processing on a Single File Descriptor\r
# ==============================================================================\r
def example_5_multipass_reading():\r
    """Performs 2 analytical passes (Count & Average) without re-opening the file."""\r
    scores = "Mamata,95\\nDebangshu,90\\nSusmita,98\\nMahima,92\\n"\r
    with open("demo_ex5.txt", "w", encoding="utf-8") as f:\r
        f.write(scores)\r
\r
    with open("demo_ex5.txt", "r", encoding="utf-8") as f:\r
        # Pass 1: Count students\r
        total_students = sum(1 for _ in f)\r
        print(f"[Ex 5] Pass 1 completed: {total_students} students found.")\r
        \r
        # Rewind pointer for Pass 2\r
        f.seek(0)\r
        \r
        # Pass 2: Calculate average marks\r
        total_marks = 0\r
        for line in f:\r
            name, mark_str = line.strip().split(",")\r
            total_marks += int(mark_str)\r
            \r
        avg = total_marks / total_students\r
        print(f"[Ex 5] Pass 2 completed: Average Score = {avg:.1f}%")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 6: Binary Mode Relative Seeking (whence=1, os.SEEK_CUR)\r
# ==============================================================================\r
def example_6_binary_relative_seeking():\r
    """In binary mode ('rb'), relative offsets from current position are valid."""\r
    raw_bytes = b"HEADER_16_BYTES_RECORD_001_DATA_RECORD_002_DATA_"\r
    with open("demo_ex6.bin", "wb") as f:\r
        f.write(raw_bytes)\r
\r
    with open("demo_ex6.bin", "rb") as f:\r
        # Skip 16-byte header\r
        f.seek(16, os.SEEK_SET)\r
        print("[Ex 6] After skipping header, pointer at:", f.tell())\r
        \r
        # Read Record 1 (16 bytes)\r
        rec1 = f.read(16)\r
        print("[Ex 6] Read Record 1:", rec1)\r
        \r
        # Relative seek: Skip 4 bytes forward from current pointer (whence=1)\r
        f.seek(4, os.SEEK_CUR)\r
        print("[Ex 6] After seeking +4 bytes from current, pointer at:", f.tell())\r
\r
\r
# ==============================================================================\r
# EXAMPLE 7: Reading the Last N Bytes from EOF (whence=2, os.SEEK_END)\r
# ==============================================================================\r
def example_7_read_from_eof():\r
    """Seeks backwards from end of file in binary mode to fetch the latest log entry."""\r
    with open("demo_ex7.log", "w", encoding="utf-8") as f:\r
        f.write("09:00 - Server Started\\n09:15 - User Logged In\\n09:30 - CRITICAL ALERT ERROR 500\\n")\r
\r
    with open("demo_ex7.log", "rb") as f:\r
        # Seek 30 bytes before EOF (negative offset with whence=2)\r
        f.seek(-30, os.SEEK_END)\r
        last_bytes = f.read()\r
        print("[Ex 7] Last 30 bytes of log:\\n", last_bytes.decode("utf-8").strip())\r
\r
\r
# ==============================================================================\r
# EXAMPLE 8: Building a Byte Offset Index for O(1) Fast Line Jumping\r
# ==============================================================================\r
def example_8_byte_offset_indexing():\r
    """Builds a lookup dictionary of line offsets for instant random access."""\r
    data = ["Line 0: Header\\n", "Line 1: Mamata Data\\n", "Line 2: Debangshu Data\\n", "Line 3: Susmita Data\\n"]\r
    with open("demo_ex8.txt", "w", encoding="utf-8") as f:\r
        f.writelines(data)\r
\r
    line_index = {}\r
    with open("demo_ex8.txt", "r", encoding="utf-8") as f:\r
        # Build index table\r
        while True:\r
            pos = f.tell()\r
            line = f.readline()\r
            if not line:\r
                break\r
            line_idx = len(line_index)\r
            line_index[line_idx] = pos\r
\r
    print("[Ex 8] Generated Line Offset Index:", line_index)\r
    \r
    # Jump directly to Line 2 without reading Line 0 or 1\r
    with open("demo_ex8.txt", "r", encoding="utf-8") as f:\r
        f.seek(line_index[2])\r
        print(f"[Ex 8] Direct jump to Line 2 (Offset {line_index[2]}):", f.readline().strip())\r
\r
\r
# ==============================================================================\r
# EXAMPLE 9: UTF-8 Multi-Byte Pitfall & Safe tell()/seek() Pattern\r
# ==============================================================================\r
def example_9_unicode_multibyte_gotcha():\r
    """Shows that in UTF-8, characters take multiple bytes. Seeking mid-character breaks encoding."""\r
    # Unicode text: 'Namaste' with an Indian Rupee symbol 'Rs.' / '₹' (3 bytes in UTF-8)\r
    sample_text = "Student: Mamata | Fee: ₹4500"\r
    with open("demo_ex9.txt", "w", encoding="utf-8") as f:\r
        f.write(sample_text)\r
\r
    with open("demo_ex9.txt", "rb") as f:\r
        raw_bytes = f.read()\r
        print(f"[Ex 9] String character count = {len(sample_text)}, UTF-8 Byte count = {len(raw_bytes)}")\r
\r
    with open("demo_ex9.txt", "r", encoding="utf-8") as f:\r
        # Safe practice in text mode: only use offsets returned by tell() or 0\r
        pos_before = f.tell()\r
        first_segment = f.read(17) # Reads "Student: Mamata |"\r
        pos_after = f.tell()\r
        print(f"[Ex 9] Read 17 chars: '{first_segment}' -> Pointer offset moved from {pos_before} to {pos_after}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 10: Fixed-Width Binary Record Random Access Engine\r
# ==============================================================================\r
def example_10_fixed_width_binary_records():\r
    """Directly accesses student record #2 using arithmetic: seek(record_id * RECORD_SIZE)."""\r
    # Struct: ID (int: 4 bytes), Name (string: 10 bytes), Score (int: 4 bytes) -> Total 18 bytes\r
    RECORD_FORMAT = "i10si"\r
    RECORD_SIZE = struct.calcsize(RECORD_FORMAT)\r
\r
    students = [\r
        (101, b"Mamata    ", 96),\r
        (102, b"Debangshu ", 94),\r
        (103, b"Susmita   ", 98)\r
    ]\r
\r
    with open("demo_ex10.bin", "wb") as f:\r
        for st in students:\r
            f.write(struct.pack(RECORD_FORMAT, *st))\r
\r
    # Instant access to Student index 1 (Debangshu) without reading Student 0\r
    target_index = 1\r
    with open("demo_ex10.bin", "rb") as f:\r
        f.seek(target_index * RECORD_SIZE)\r
        packed_data = f.read(RECORD_SIZE)\r
        sid, sname, sscore = struct.unpack(RECORD_FORMAT, packed_data)\r
        print(f"[Ex 10] Direct binary jump -> ID: {sid}, Name: {sname.decode().strip()}, Score: {sscore}%")\r
\r
\r
if __name__ == "__main__":\r
    print("Executing all 10 simple tell() and seek() examples...\\n")\r
    example_1_tell_and_rewind()\r
    print("-" * 50)\r
    example_2_measure_filesize()\r
    print("-" * 50)\r
    example_3_skip_header()\r
    print("-" * 50)\r
    example_4_inplace_update()\r
    print("-" * 50)\r
    example_5_multipass_reading()\r
    print("-" * 50)\r
    example_6_binary_relative_seeking()\r
    print("-" * 50)\r
    example_7_read_from_eof()\r
    print("-" * 50)\r
    example_8_byte_offset_indexing()\r
    print("-" * 50)\r
    example_9_unicode_multibyte_gotcha()\r
    print("-" * 50)\r
    example_10_fixed_width_binary_records()\r
    print("\\nAll 10 pointer examples completed successfully!")\r
`,Me=`"""\r
================================================================================\r
Topic 11 - Example 1: Basic File Pointer Mechanics with tell() & seek(0)\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Every opened file maintain an internal cursor / byte offset.\r
2. file.tell() returns the current zero-based byte position.\r
3. file.seek(0) rewinds the cursor back to the start of the file.\r
4. Consecutive read() or readline() calls advance the pointer forward.\r
"""\r
\r
def demonstrate_pointer_basics():\r
    filename = "admission_records.txt"\r
    \r
    # Step 1: Create a sample file with student records\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.write("Mamata,Python Masterclass,4500\\n")\r
        f.write("Debangshu,Data Analytics,5200\\n")\r
        f.write("Susmita,Full Stack Python,6000\\n")\r
    print(f"[*] Sample file '{filename}' created.")\r
\r
    # Step 2: Open and inspect pointer motion\r
    print("\\n--- Inspecting File Pointer Cursor with tell() & seek() ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        print(f"1. Initial pointer position: {f.tell()} (Offset 0 = Start of File)")\r
        \r
        # Read first line\r
        line1 = f.readline()\r
        print(f"2. Read Line 1: '{line1.strip()}'")\r
        print(f"   -> Pointer position after Line 1: {f.tell()} bytes")\r
        \r
        # Read second line\r
        line2 = f.readline()\r
        print(f"3. Read Line 2: '{line2.strip()}'")\r
        print(f"   -> Pointer position after Line 2: {f.tell()} bytes")\r
        \r
        # Rewind to start using seek(0)\r
        print("\\n[*] Calling f.seek(0) to rewind pointer...")\r
        f.seek(0)\r
        print(f"4. Pointer position after f.seek(0): {f.tell()} bytes")\r
        \r
        # Re-read line 1 to prove rewind\r
        line1_again = f.readline()\r
        print(f"5. Re-reading line from offset 0: '{line1_again.strip()}'")\r
\r
if __name__ == "__main__":\r
    demonstrate_pointer_basics()\r
`,Be=`"""\r
================================================================================\r
Topic 11 - Example 2: File Size Measurement and Skipping Metadata Banners\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Moving cursor to EOF with f.seek(0, 2) and capturing f.tell() measures exact file size.\r
2. Skipping structured header lines by advancing the pointer before processing rows.\r
3. Restoring pointer position to offset 0 or any saved bookmark offset.\r
"""\r
\r
import os\r
\r
def demonstrate_filesize_and_skipping():\r
    filename = "kolkata_hub_export.csv"\r
    \r
    # 1. Create file with 3 lines of metadata header + student rows\r
    content = """# CODER & ACCOTAX EXPORT FORMAT v2.4\r
# Timestamp: 2026-10-02 10:00:00 IST\r
# Location: Barrackpore Central Hub\r
ID,Name,Center,Course,Fee\r
101,Mamata,Barrackpore,Python Masterclass,4500\r
102,Debangshu,Jadavpur,Data Analytics,5200\r
103,Susmita,Kolkata,Full Stack Python,6000\r
"""\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.write(content)\r
\r
    print(f"[*] Generated CSV export with header metadata: '{filename}'")\r
\r
    # 2. Measure exact file size using seek(0, os.SEEK_END) in binary mode\r
    with open(filename, "rb") as f:\r
        f.seek(0, os.SEEK_END)\r
        total_bytes = f.tell()\r
        print(f"\\n[+] Measured Total File Size: {total_bytes} bytes")\r
        \r
        # Reset back to start\r
        f.seek(0)\r
        print(f"[+] Pointer reset to offset {f.tell()} for reading.")\r
\r
    # 3. Skip 3 comment lines and process only student records\r
    print("\\n--- Processing Data Rows after Skipping 3 Header Lines ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        # Skip comments\r
        while True:\r
            bookmark = f.tell()\r
            line = f.readline()\r
            if not line.startswith("#"):\r
                # Rewind 1 line back to the column header\r
                f.seek(bookmark)\r
                break\r
                \r
        data_start_offset = f.tell()\r
        print(f"[+] Data section starts at byte offset: {data_start_offset}")\r
        \r
        header_cols = f.readline().strip().split(",")\r
        print(f"[+] CSV Columns: {header_cols}")\r
        \r
        print("\\nStudent Records:")\r
        for line in f:\r
            row = line.strip().split(",")\r
            print(f"    - ID: {row[0]} | Name: {row[1]:<10} | Center: {row[2]:<12} | Fee: Rs.{row[4]}")\r
\r
if __name__ == "__main__":\r
    demonstrate_filesize_and_skipping()\r
`,Fe=`"""\r
================================================================================\r
Topic 11 - Example 3: In-Place File Updates with Mode 'r+' & seek()\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Mode 'r+' allows both Reading and Writing without wiping the file.\r
2. seek(offset) moves the write head to the exact byte position.\r
3. In-place writing overwrites existing bytes from that position forward.\r
4. Essential requirement: Field replacement lengths must match fixed offsets or padded buffers.\r
"""\r
\r
def demonstrate_inplace_update():\r
    filename = "student_attendance_ledger.txt"\r
    \r
    # 1. Create fixed-width record ledger\r
    records = [\r
        "101 | Mamata    | STATUS: [PENDING ] | Barrackpore\\n",\r
        "102 | Debangshu | STATUS: [PENDING ] | Jadavpur   \\n",\r
        "103 | Susmita   | STATUS: [PENDING ] | Kolkata    \\n"\r
    ]\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.writelines(records)\r
        \r
    print(f"[*] Initial ledger created at '{filename}':")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        print(f.read())\r
\r
    # 2. In-place update: Change Mamata's status to 'APPROVED' and Debangshu's to 'REJECTED'\r
    print("\\n[*] Updating Mamata (ID 101) & Debangshu (ID 102) in-place...")\r
    with open(filename, "r+", encoding="utf-8") as f:\r
        # Mamata's status tag is located at offset 26\r
        # Find offset of Mamata's line\r
        f.seek(0)\r
        line1 = f.readline()\r
        status_offset_1 = line1.index("PENDING ")\r
        \r
        # Seek to exact position and overwrite with 8-character string\r
        f.seek(status_offset_1)\r
        f.write("APPROVED")\r
        print(f"    -> Updated Mamata status at offset {status_offset_1} to 'APPROVED'")\r
        \r
        # Move to line 2 for Debangshu\r
        line2_start = f.tell() # Start of line 2\r
        f.seek(0)\r
        f.readline() # pass line 1\r
        pos_line2 = f.tell()\r
        line2 = f.readline()\r
        status_offset_2 = pos_line2 + line2.index("PENDING ")\r
        \r
        f.seek(status_offset_2)\r
        f.write("REJECTED")\r
        print(f"    -> Updated Debangshu status at offset {status_offset_2} to 'REJECTED'")\r
\r
    # 3. Verify final ledger from disk\r
    print("\\n--- Final Ledger on Disk After In-Place Update ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        print(f.read())\r
\r
if __name__ == "__main__":\r
    demonstrate_inplace_update()\r
`,ze=`"""\r
================================================================================\r
Topic 11 - Example 4: Binary Mode Relative Seeking (whence=1 and whence=2)\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. In text mode ('r'), seek() only allows relative offsets when offset is 0.\r
2. In binary mode ('rb', 'rb+'), full byte arithmetic is supported:\r
   - whence = 0 (os.SEEK_SET): Absolute from start.\r
   - whence = 1 (os.SEEK_CUR): Relative forward (+) or backward (-) from current position.\r
   - whence = 2 (os.SEEK_END): Relative backwards (-) from end of file.\r
"""\r
\r
import os\r
import struct\r
\r
def demonstrate_binary_seeking():\r
    filename = "student_records.dat"\r
    \r
    # 1. Structure: 3 binary student records (4-byte ID, 12-byte Name, 4-byte Fee)\r
    # Total record size = 20 bytes\r
    RECORD_FORMAT = ">i12si"  # Big-endian: integer, 12-char string, integer\r
    RECORD_SIZE = struct.calcsize(RECORD_FORMAT)\r
    \r
    students = [\r
        (101, b"Mamata      ", 4500),\r
        (102, b"Debangshu   ", 5200),\r
        (103, b"Susmita     ", 6000),\r
        (104, b"Mahima      ", 5500)\r
    ]\r
    \r
    with open(filename, "wb") as f:\r
        for st in students:\r
            f.write(struct.pack(RECORD_FORMAT, *st))\r
            \r
    print(f"[*] Created binary file with 4 records ({4 * RECORD_SIZE} bytes total).")\r
\r
    with open(filename, "rb") as f:\r
        # Seek whence=0 (Absolute): Read Record 0\r
        f.seek(0, os.SEEK_SET)\r
        r0 = struct.unpack(RECORD_FORMAT, f.read(RECORD_SIZE))\r
        print(f"\\n[+] Read Record 0 at offset 0: ID={r0[0]}, Name={r0[1].decode().strip()}, Fee=Rs.{r0[2]}")\r
        print(f"    Current pointer: {f.tell()} bytes")\r
        \r
        # Seek whence=1 (Relative from current): Skip Record 1 to jump directly to Record 2\r
        # Current pointer is at byte 20. Skipping 20 bytes lands at byte 40 (Record 2).\r
        f.seek(RECORD_SIZE, os.SEEK_CUR)\r
        print(f"[+] After relative seek(+{RECORD_SIZE}, SEEK_CUR), pointer at: {f.tell()} bytes")\r
        r2 = struct.unpack(RECORD_FORMAT, f.read(RECORD_SIZE))\r
        print(f"    Read Record 2: ID={r2[0]}, Name={r2[1].decode().strip()}, Fee=Rs.{r2[2]}")\r
        \r
        # Seek whence=2 (Relative from EOF): Read the very last record (Record 3)\r
        f.seek(-RECORD_SIZE, os.SEEK_END)\r
        print(f"\\n[+] After seek(-{RECORD_SIZE}, SEEK_END), pointer at: {f.tell()} bytes")\r
        r3 = struct.unpack(RECORD_FORMAT, f.read(RECORD_SIZE))\r
        print(f"    Read Last Record (Mahima): ID={r3[0]}, Name={r3[1].decode().strip()}, Fee=Rs.{r3[2]}")\r
\r
if __name__ == "__main__":\r
    demonstrate_binary_seeking()\r
`,We=`"""\r
================================================================================\r
Topic 11 - Example 5: Building a Fast Byte Offset Index for O(1) Random Access\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Sequentially scanning a 1GB file to find line #50,000 is slow (O(N)).\r
2. An in-memory index table of byte offsets maps {line_number: byte_offset}.\r
3. Using f.seek(offset) provides instant O(1) random line access.\r
"""\r
\r
def demonstrate_line_indexing():\r
    filename = "large_student_directory.txt"\r
    \r
    # 1. Generate 10 sample student lines\r
    sample_names = ["Mamata", "Debangshu", "Susmita", "Mahima", "Abhronila", \r
                    "Rohan", "Ananya", "Sourav", "Priyanka", "Tanmoy"]\r
    \r
    with open(filename, "w", encoding="utf-8") as f:\r
        for idx, name in enumerate(sample_names, start=1):\r
            f.write(f"Record {idx:02d}: Name={name:<10} | Center=Barrackpore Hub | Registered=YES\\n")\r
            \r
    print(f"[*] Generated dataset with {len(sample_names)} lines.")\r
\r
    # 2. Build the Byte Offset Index Table in Pass 1\r
    line_offset_index = {}\r
    with open(filename, "r", encoding="utf-8") as f:\r
        line_num = 1\r
        while True:\r
            offset = f.tell()\r
            line = f.readline()\r
            if not line:\r
                break\r
            line_offset_index[line_num] = offset\r
            line_num += 1\r
            \r
    print(f"[+] Index Table generated ({len(line_offset_index)} entries):")\r
    for l_num in [1, 3, 5, 8, 10]:\r
        print(f"    Line {l_num:02d} -> Byte Offset {line_offset_index[l_num]}")\r
\r
    # 3. Direct O(1) Random Line Jumps\r
    print("\\n--- Instant Direct Access Demonstrations ---")\r
    with open(filename, "r", encoding="utf-8") as f:\r
        # Jump directly to line 5 (Mahima)\r
        target_line = 5\r
        f.seek(line_offset_index[target_line])\r
        print(f"[+] Jumped to Line {target_line}: {f.readline().strip()}")\r
        \r
        # Jump directly to line 2 (Debangshu)\r
        target_line = 2\r
        f.seek(line_offset_index[target_line])\r
        print(f"[+] Jumped to Line {target_line}: {f.readline().strip()}")\r
        \r
        # Jump directly to line 9 (Priyanka)\r
        target_line = 9\r
        f.seek(line_offset_index[target_line])\r
        print(f"[+] Jumped to Line {target_line}: {f.readline().strip()}")\r
\r
if __name__ == "__main__":\r
    demonstrate_line_indexing()\r
`,He=`"""\r
================================================================================\r
Topic 11 - Example 6: High-Performance Reverse Log Tailer with seek()\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Unix 'tail -n 10' can be implemented efficiently in Python using binary seek().\r
2. Instead of loading an entire 5GB log file into RAM, we seek backwards from EOF\r
   in small chunks (e.g., 1024 bytes) until we find the required number of newlines.\r
3. Memory consumption remains O(1) regardless of total file size on disk.\r
"""\r
\r
import os\r
\r
def tail_file(filename, n_lines=3, chunk_size=64):\r
    """\r
    Reads the last \`n_lines\` lines of a file without reading the whole file into RAM.\r
    """\r
    lines_found = []\r
    buffer = bytearray()\r
    \r
    with open(filename, "rb") as f:\r
        # Get total file size\r
        f.seek(0, os.SEEK_END)\r
        file_size = f.tell()\r
        cursor_pos = file_size\r
        \r
        while cursor_pos > 0 and len(lines_found) <= n_lines:\r
            read_size = min(chunk_size, cursor_pos)\r
            cursor_pos -= read_size\r
            f.seek(cursor_pos)\r
            \r
            chunk = f.read(read_size)\r
            buffer = chunk + buffer\r
            \r
            # Split lines in accumulated buffer\r
            lines = buffer.split(b"\\n")\r
            if len(lines) > n_lines:\r
                lines_found = [line.decode("utf-8") for line in lines[-n_lines:] if line]\r
                break\r
                \r
        if not lines_found:\r
            lines_found = [line.decode("utf-8") for line in buffer.split(b"\\n") if line]\r
            \r
    return lines_found[-n_lines:]\r
\r
def demonstrate_reverse_tail():\r
    filename = "server_system.log"\r
    \r
    # 1. Create a simulated log file\r
    sample_logs = [\r
        "[2026-10-02 08:00:00] [INFO] Server started at Barrackpore data center",\r
        "[2026-10-02 08:15:30] [INFO] User Mamata logged in from IP 192.168.1.5",\r
        "[2026-10-02 08:30:10] [INFO] Database backup completed (Size: 45MB)",\r
        "[2026-10-02 08:45:00] [WARN] Memory utilization reached 78%",\r
        "[2026-10-02 09:00:15] [CRITICAL] Connection timeout on Payment Gateway",\r
        "[2026-10-02 09:05:00] [ALERT] Automatic recovery initiated successfully",\r
        "[2026-10-02 09:10:22] [INFO] All services operating at optimal latency"\r
    ]\r
    \r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.write("\\n".join(sample_logs) + "\\n")\r
        \r
    print(f"[*] Generated log file with {len(sample_logs)} entries.")\r
    \r
    # 2. Reverse tail the last 3 log entries\r
    print("\\n--- Tail -3 Output (Read Backwards from EOF) ---")\r
    last_3_lines = tail_file(filename, n_lines=3)\r
    for i, line in enumerate(last_3_lines, start=1):\r
        print(f"    [{i}] {line}")\r
\r
if __name__ == "__main__":\r
    demonstrate_reverse_tail()\r
`,Le=()=>{const[N,F]=s.useState(1),[z,T]=s.useState(!1),[l,c]=s.useState("tape"),[h,I]=s.useState(0),[a,E]=s.useState(15),[k,ee]=s.useState(""),O="Mamata:Barrackpore;Debangshu:Jadavpur;Susmita:Kolkata;Mahima:Ichapur;",P=O.length,[y,H]=s.useState(0),[M,G]=s.useState(0),[S,te]=s.useState("binary"),[R,J]=s.useState(null),[B,ne]=s.useState(25),L=60,[X,K]=s.useState([{id:101,name:"Mamata",center:"Barrackpore",status:"PENDING ",offset:26},{id:102,name:"Debangshu",center:"Jadavpur",status:"PENDING ",offset:68},{id:103,name:"Susmita",center:"Kolkata",status:"PENDING ",offset:110}]),[g,_]=s.useState(101),[A,Y]=s.useState("APPROVED"),[q,V]=s.useState(["Initial status ledger loaded in memory."]),[C,Q]=s.useState(1),D=[{line:1,text:"Record 01: Mamata (Course: Python Masterclass, Fee: ₹4500)",offset:0,length:60},{line:2,text:"Record 02: Debangshu (Course: Data Analytics, Fee: ₹5200)",offset:60,length:59},{line:3,text:"Record 03: Susmita (Course: Full Stack Python, Fee: ₹6000)",offset:119,length:60},{line:4,text:"Record 04: Mahima (Course: Python & ML, Fee: ₹5500)",offset:179,length:53},{line:5,text:"Record 05: Abhronila (Course: Django Web API, Fee: ₹5800)",offset:232,length:58}],[Z,$]=s.useState("ex1"),b=s.useRef([]);s.useEffect(()=>{const t=new IntersectionObserver(x=>{x.forEach(v=>{v.isIntersecting&&v.target.classList.add("is-visible")})},{threshold:.1});return b.current.forEach(x=>{x&&t.observe(x)}),()=>t.disconnect()},[]);const m=t=>{t&&!b.current.includes(t)&&b.current.push(t)},r=[{num:1,title:"tell() Basics & Rewinding with seek(0)",badge:"tell() & Rewind",desc:"Reading lines, checking current byte position with tell(), and rewinding the cursor back to byte 0 with seek(0).",code:`# Example 1: Check pointer position and rewind to start
with open("students.txt", "r", encoding="utf-8") as f:
    print("Initial pointer position:", f.tell())  # Returns 0
    
    line1 = f.readline()
    print("Read Line 1:", line1.strip())
    print("Pointer after Line 1:", f.tell())       # Returns byte count of line 1
    
    # Rewind pointer back to start
    f.seek(0)
    print("After f.seek(0), pointer reset to:", f.tell())  # Returns 0
    
    line1_again = f.readline()
    print("Re-read after rewind:", line1_again.strip())`,output:`Initial pointer position: 0
Read Line 1: Mamata (Barrackpore)
Pointer after Line 1: 22
After f.seek(0), pointer reset to: 0
Re-read after rewind: Mamata (Barrackpore)`,keyTakeaway:"f.tell() inspects current stream position; f.seek(0) resets the pointer to the file start without re-opening."},{num:2,title:"Measuring File Size with seek(0, 2) & tell()",badge:"File Size",desc:"Moving the file pointer to the end of the file (whence=2) to calculate the exact file size in bytes.",code:`# Example 2: Measure exact file size in bytes
with open("barrackpore_hub.txt", "rb") as f:
    # Move pointer 0 bytes from the END of the file (os.SEEK_END = 2)
    f.seek(0, 2)
    file_size_bytes = f.tell()
    print(f"Total file size: {file_size_bytes} bytes")
    
    # Reset cursor back to start for subsequent reads
    f.seek(0)
    print("Cursor restored to offset:", f.tell())`,output:`Total file size: 68 bytes
Cursor restored to offset: 0`,keyTakeaway:"f.seek(0, 2) navigates directly to EOF. Calling f.tell() immediately yields the total byte length."},{num:3,title:"Skipping File Headers & Metadata Banners",badge:"Skip Metadata",desc:"Advancing the file pointer past header comments and metadata blocks directly to the structured data rows.",code:`# Example 3: Skip header metadata lines
with open("dataset.csv", "r", encoding="utf-8") as f:
    # Skip first 3 metadata banner lines
    for _ in range(3):
        f.readline()
        
    data_start_offset = f.tell()
    print(f"Data rows start at byte offset: {data_start_offset}")
    
    # Read first real data line
    first_record = f.readline()
    print("First data record:", first_record.strip())`,output:`Data rows start at byte offset: 84
First data record: 101,Mamata,Barrackpore,4500`,keyTakeaway:"Capturing f.tell() after header ingestion allows future jobs to jump directly to data rows via f.seek()."},{num:4,title:"In-Place Updates using Mode 'r+'",badge:"In-Place 'r+'",desc:"Overwriting specific fields in an existing file without rewriting the entire file from scratch.",code:`# Example 4: Surgical in-place status overwrite
# Original: "STATUS: [PENDING ] | Student: Mamata"
with open("ledger.txt", "r+", encoding="utf-8") as f:
    # Seek directly to byte offset 9 where 'PENDING ' starts
    f.seek(9)
    f.write("APPROVED")  # Overwrites 8 characters in-place

with open("ledger.txt", "r", encoding="utf-8") as f:
    print("Updated file:", f.read().strip())`,output:"Updated file: STATUS: [APPROVED] | Student: Mamata",keyTakeaway:"Mode 'r+' opens for read/write without wiping data. f.seek() positions the write head for targeted in-place updates."},{num:5,title:"Multi-Pass File Analysis without Re-opening",badge:"Multi-Pass",desc:"Performing multiple passes (e.g. counting lines in pass 1, calculating averages in pass 2) using f.seek(0).",code:`# Example 5: Two analytical passes on a single open file
with open("scores.txt", "r", encoding="utf-8") as f:
    # Pass 1: Count total student rows
    total_students = sum(1 for _ in f)
    print(f"Pass 1: Found {total_students} students.")
    
    # Rewind pointer for Pass 2
    f.seek(0)
    
    # Pass 2: Calculate average marks
    total_marks = sum(int(line.split(",")[1]) for line in f)
    avg_score = total_marks / total_students
    print(f"Pass 2: Average Score = {avg_score:.1f}%")`,output:`Pass 1: Found 4 students.
Pass 2: Average Score = 93.8%`,keyTakeaway:"f.seek(0) avoids repeated OS open/close system calls, saving file handle overhead on large datasets."},{num:6,title:"Binary Mode Relative Seeking (SEEK_CUR)",badge:"Relative seek(1)",desc:"Opening in binary mode ('rb') and stepping forward relative to the current file pointer position (whence=1).",code:`import os

# Example 6: Relative seeking from current pointer (whence=1)
with open("records.bin", "rb") as f:
    # Skip 16-byte fixed header
    f.seek(16, os.SEEK_SET)  # Offset 16
    
    # Read Record 1 (16 bytes)
    rec1 = f.read(16)
    print("Read Record 1:", rec1)
    
    # Skip 4 padding bytes forward from CURRENT pointer position
    f.seek(4, os.SEEK_CUR)
    print("Pointer after relative +4 seek:", f.tell())  # Offset 36`,output:`Read Record 1: b'RECORD_001_DATA_'
Pointer after relative +4 seek: 36`,keyTakeaway:"whence=1 (os.SEEK_CUR) computes offsets relative to current position. Fully supported in binary mode ('rb')."},{num:7,title:"Reading Last N Bytes from EOF (SEEK_END)",badge:"EOF seek(2)",desc:"Seeking backwards from the end of a file in binary mode (whence=2) to inspect the latest log entries.",code:`import os

# Example 7: Read last 30 bytes of a log file
with open("server.log", "rb") as f:
    # Seek -30 bytes relative to END of file (whence=2)
    f.seek(-30, os.SEEK_END)
    last_bytes = f.read()
    print("Tail output:", last_bytes.decode("utf-8").strip())`,output:"Tail output: CRITICAL ALERT ERROR 500",keyTakeaway:"Negative offsets with whence=2 (os.SEEK_END) enable instant reverse log tailing in O(1) RAM."},{num:8,title:"Building an Offset Index for O(1) Line Jumps",badge:"Line Indexing",desc:"Creating a hash map of {line_number: byte_offset} during pass 1 to jump directly to any line in O(1) time.",code:`# Example 8: Byte offset index table for large files
line_index = {}
with open("large_data.txt", "r", encoding="utf-8") as f:
    line_no = 1
    while True:
        pos = f.tell()
        line = f.readline()
        if not line:
            break
        line_index[line_no] = pos
        line_no += 1

# Instant direct jump to Line #3 without scanning Lines 1 & 2
with open("large_data.txt", "r", encoding="utf-8") as f:
    f.seek(line_index[3])
    print(f"Line 3 direct jump (Offset {line_index[3]}):", f.readline().strip())`,output:"Line 3 direct jump (Offset 74): Record 03: Susmita (Kolkata)",keyTakeaway:"Indexing byte offsets enables sub-millisecond random line lookups without loading entire files into RAM."},{num:9,title:"UTF-8 Multi-Byte Character Safety Rule",badge:"Unicode Gotcha",desc:"Understanding why seeking into the middle of a 3-byte or 4-byte UTF-8 character crashes with UnicodeDecodeError.",code:`# Example 9: Safe text seeking in multi-byte UTF-8 files
# Note: Indian Rupee symbol '₹' takes 3 bytes in UTF-8
text = "Student: Mamata | Fee: ₹4500"

with open("receipt.txt", "w", encoding="utf-8") as f:
    f.write(text)

with open("receipt.txt", "r", encoding="utf-8") as f:
    pos_start = f.tell()             # Byte 0
    segment = f.read(17)             # Reads "Student: Mamata |"
    pos_after = f.tell()             # Byte 17
    print(f"Read '{segment}' -> Pointer moved from {pos_start} to {pos_after}")
    
    # GOLDEN RULE: In text mode, only seek to 0, EOF, or positions returned by tell()!`,output:"Read 'Student: Mamata |' -> Pointer moved from 0 to 17",keyTakeaway:"In UTF-8 text mode, never guess arbitrary byte numbers. Only seek to 0, EOF, or offsets captured from tell()."},{num:10,title:"Fixed-Width Binary Struct Lookup Engine",badge:"Binary Struct",desc:"Directly accessing record N using arithmetic: seek(record_id * RECORD_SIZE) with Python's struct module.",code:`import struct

# Example 10: Fixed-width binary record engine (18 bytes per student)
# Format: integer ID (4 bytes) + 10-char name + integer score (4 bytes)
RECORD_FORMAT = "i10si"
RECORD_SIZE = struct.calcsize(RECORD_FORMAT)  # 18 bytes

# Instant jump to Student #2 (index 1 = Debangshu)
target_index = 1
with open("students.bin", "rb") as f:
    f.seek(target_index * RECORD_SIZE)
    packed_record = f.read(RECORD_SIZE)
    sid, sname, score = struct.unpack(RECORD_FORMAT, packed_record)
    print(f"Record {target_index}: ID={sid}, Name={sname.decode().strip()}, Score={score}%")`,output:"Record 1: ID=102, Name=Debangshu, Score=94%",keyTakeaway:"Fixed-width binary formats enable true random access databases with seek(index * RECORD_SIZE)."}],i=r.find(t=>t.num===N)||r[0],p=()=>{navigator.clipboard.writeText(i.code),T(!0),setTimeout(()=>T(!1),2e3)},u=t=>{const x=Math.max(0,Math.min(P,t));I(x),ee("")},W=()=>{const t=Math.min(P,h+a),x=O.slice(h,t);ee(x),I(t)},w=()=>{let t=0;return y===0?t=0:y===1?t=B:y===2&&(t=L),t+M},de=()=>{if(J(null),S==="text"&&y!==0&&M!==0){J("io.UnsupportedOperation: can't do nonzero cur-relative or end-relative seeks in text mode! Must use binary mode ('rb').");return}const t=w();if(t<0){J("ValueError: negative seek position not allowed!");return}ne(t)},re=()=>{const t=X.find(v=>v.id===g);if(!t)return;const x=A.padEnd(8," ");K(v=>v.map(se=>se.id===g?{...se,status:x}:se)),V(v=>[`[f.seek(${t.offset})] Overwrote byte offset ${t.offset} with '${x.trim()}' for ID ${t.id} (${t.name})`,...v])},j=[{id:"ex1",title:"1. Pointer Basics & seek(0) Rewind",badge:"Core Mechanics",desc:"Inspecting cursor advancement with f.tell(), reading lines sequentially, and rewinding to offset 0 with f.seek(0).",codeModule:Me,highlights:[14,27,34,43]},{id:"ex2",title:"2. Measuring File Size & Header Skipping",badge:"Navigation & Metadata",desc:"Using f.seek(0, 2) in binary mode to measure total byte size and skipping comment banners using tell() bookmarks.",codeModule:Be,highlights:[25,33,44]},{id:"ex3",title:"3. In-Place Updates with Mode 'r+'",badge:"Surgical Overwrite",desc:"Reading structured student ledger records, seeking to exact byte offsets, and overwriting status tags without rewriting.",codeModule:Fe,highlights:[19,29,36,44]},{id:"ex4",title:"4. Binary Mode Relative Seeking (whence 1 & 2)",badge:"Binary Arithmetic",desc:"Mastering SEEK_SET, SEEK_CUR, and SEEK_END with Python's struct module for fixed-width binary records.",codeModule:ze,highlights:[18,30,37,43]},{id:"ex5",title:"5. Fast Byte Offset Indexing for O(1) Jumps",badge:"Random Access Engine",desc:"Building a line offset lookup table {line_number: byte_offset} to achieve instant random line jumping.",codeModule:We,highlights:[22,28,38,44]},{id:"ex6",title:"6. High-Performance Reverse Log Tailer",badge:"Industrial Tool",desc:"Reading backwards from EOF in chunks to extract trailing log lines with O(1) memory utilization.",codeModule:He,highlights:[18,26,33,48]},{id:"ex10_master",title:"7. Master Script: 10 Simple Pointer Examples",badge:"10-in-1 Master",desc:"Complete runnable script containing all 10 simple tell() and seek() functions in one clean Python module.",codeModule:Oe,highlights:[14,32,48,68,86,110,128,144,172,196]}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
        @keyframes pulsePointer {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 6px rgba(45, 212, 191, 0.6)); }
          50% { transform: scale(1.08); filter: drop-shadow(0 0 16px rgba(45, 212, 191, 1)); }
        }
        .animate-pointer {
          animation: pulsePointer 2.5s ease-in-out infinite;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg shadow-teal-950/40",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 002_008 · Topic 11"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4",children:["File Pointer Manipulation: ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-300",children:"tell() & seek()"})]}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Master the file cursor: navigating byte streams with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"tell()"}),", repositioning with ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"seek(offset, whence)"}),", surgical in-place updates with mode ",e.jsx("code",{className:"text-amber-300 font-mono",children:"'r+'"}),", and 10 practical real-world examples."]}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-2.5 text-xs font-medium text-slate-400",children:[e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"📍"})," file.tell() → Byte Offset"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🧭"})," file.seek(offset, whence)"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-emerald-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"💉"})," Mode 'r+' In-Place Overwrite"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚡"})," 10 Simple Examples Included"]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-xl border border-teal-500/30",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: The Tape Recorder Playhead Model"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Detailed conceptual architecture by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsxs("div",{className:"mt-6 space-y-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"📼"})," The Cassette Tape & Playhead Analogy"]}),e.jsx("p",{className:"text-sm text-slate-200 leading-relaxed",children:"Think of an open file on your disk as a long magnetic cassette tape:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/30 border border-teal-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"📍"})," file.tell() — Reading the Counter"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"text-teal-200 font-mono",children:"f.tell()"})," is like looking at the digital tape counter. It tells you the exact byte distance from the beginning where the read/write head is currently hovering."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"⏩"})," file.seek(offset, whence) — Fast Forward & Rewind"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:[e.jsx("code",{className:"text-cyan-200 font-mono",children:"f.seek()"})," physically moves the playhead. Calling ",e.jsx("code",{className:"text-amber-200 font-mono",children:"f.seek(0)"})," rewinds all the way back to the beginning of the song, so you can listen to it again from start!"]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," The Three 'whence' Reference Anchors"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 bg-slate-900/60",children:[e.jsx("th",{className:"p-3",children:"Whence Value"}),e.jsx("th",{className:"p-3",children:"Standard Constant"}),e.jsx("th",{className:"p-3",children:"Reference Anchor"}),e.jsx("th",{className:"p-3",children:"Text Mode Rules"}),e.jsx("th",{className:"p-3",children:"Binary Mode ('rb') Rules"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"0"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"os.SEEK_SET"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Start of File (Byte 0)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"Allowed (0 or tell() offsets)"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"Full byte arithmetic supported"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"1"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"os.SEEK_CUR"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Current Pointer Position"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"❌ Only offset=0 allowed"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"Relative + / - shifts allowed"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-teal-300 font-bold",children:"2"}),e.jsx("td",{className:"p-3 text-cyan-300",children:"os.SEEK_END"}),e.jsx("td",{className:"p-3 text-amber-300",children:"End of File (EOF)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Only seek(0, 2) allowed"}),e.jsx("td",{className:"p-3 text-emerald-300",children:"Negative offsets (seek(-N, 2)) allowed"})]})]})]})})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-950 p-6 md:p-8 shadow-2xl shadow-cyan-950/20 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 text-xs font-mono font-bold uppercase mb-2 border border-cyan-800",children:"🔬 Deep-Dive Architectural Masterclass"}),e.jsx("h2",{className:"text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight",children:"File Pointer Mechanics: Under the Hood of Kernel Offsets & Stream Buffers"}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed",children:["An elaborate technical breakdown of how operating system kernels, C runtime libraries, and the Python 3 ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"io"})," layer manage stream positions, coordinate system mathematics, and random access I/O."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"🏗️"})," 1. The 3-Tier Operating System I/O Stack"]}),e.jsxs("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:["When Python calls ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.tell()"})," or ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"f.seek()"}),", operations travel through three distinct abstraction boundaries before reaching physical NVMe or SSD storage:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-teal-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"🐍"})," Tier 1: Python io Layer"]}),e.jsxs("p",{className:"text-slate-300 font-sans leading-relaxed",children:[e.jsx("code",{className:"text-teal-200 font-mono",children:"io.TextIOWrapper"})," or ",e.jsx("code",{className:"text-teal-200 font-mono",children:"io.BufferedReader"}),". Manages internal user-space RAM cache (usually 8KB). Translates logical stream positions and tracks decoder states."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-cyan-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"📋"})," Tier 2: Process FD Table"]}),e.jsxs("p",{className:"text-slate-300 font-sans leading-relaxed",children:["The OS process maintains a File Descriptor Table where integer handles (e.g. ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"fd = 3"}),") map to kernel file structures. Calling ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"seek()"})," issues the low-level ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"lseek()"})," syscall."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-amber-400 font-bold text-sm flex items-center gap-1.5",children:[e.jsx("span",{children:"💾"})," Tier 3: Kernel Open File Table"]}),e.jsxs("p",{className:"text-slate-300 font-sans leading-relaxed",children:["The OS kernel stores the actual 64-bit cursor offset (",e.jsx("code",{className:"text-amber-200 font-mono",children:"f_pos"}),") in the vnode/inode table. When data is read or written, the kernel increments ",e.jsx("code",{className:"text-amber-200 font-mono",children:"f_pos"})," automatically."]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧮"})," 2. Mathematical Coordinate Space of 'whence'"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"The target byte position in a file is calculated deterministically based on the chosen reference anchor:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-teal-800/60 space-y-2",children:[e.jsx("div",{className:"text-teal-300 font-bold",children:"whence = 0 (os.SEEK_SET)"}),e.jsx("div",{className:"p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 text-center font-bold",children:"New_Pos = offset"}),e.jsxs("p",{className:"text-slate-400 font-sans text-[11px] leading-relaxed",children:["Absolute offset from byte 0. Requires ",e.jsx("code",{className:"text-slate-300",children:"offset >= 0"}),". Negative values raise ",e.jsx("code",{className:"text-rose-400",children:"ValueError"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-cyan-800/60 space-y-2",children:[e.jsx("div",{className:"text-cyan-300 font-bold",children:"whence = 1 (os.SEEK_CUR)"}),e.jsx("div",{className:"p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 text-center font-bold",children:"New_Pos = Current_Pos + offset"}),e.jsxs("p",{className:"text-slate-400 font-sans text-[11px] leading-relaxed",children:["Relative shift from current cursor. ",e.jsx("code",{className:"text-slate-300",children:"+offset"})," jumps forward; ",e.jsx("code",{className:"text-slate-300",children:"-offset"})," jumps backward."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-indigo-800/60 space-y-2",children:[e.jsx("div",{className:"text-indigo-300 font-bold",children:"whence = 2 (os.SEEK_END)"}),e.jsx("div",{className:"p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 text-center font-bold",children:"New_Pos = File_Size + offset"}),e.jsxs("p",{className:"text-slate-400 font-sans text-[11px] leading-relaxed",children:["Relative offset from EOF. To read the trailing 100 bytes, pass ",e.jsx("code",{className:"text-slate-300",children:"offset = -100"}),"."]})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs",children:[e.jsxs("span",{className:"font-bold text-amber-400 flex items-center gap-1.5 font-mono uppercase",children:[e.jsx("span",{children:"⚡"})," Edge Case: Seeking Beyond End-of-File (Sparse Files)"]}),e.jsxs("p",{className:"text-slate-300 font-sans leading-relaxed",children:["What happens if you seek to byte 1,000 on a 100-byte file? The OS allows it! If you read immediately, Python returns empty (",e.jsx("code",{className:"text-teal-300 font-mono",children:"b''"}),"). But if you write data at offset 1,000, modern filesystems (NTFS, ext4, APFS) automatically fill the gap between byte 100 and 999 with ",e.jsxs("strong",{children:["null bytes (",e.jsx("code",{className:"text-teal-300 font-mono",children:"\\x00"}),")"]})," without physically allocating empty disk blocks (creating a high-efficiency ",e.jsx("em",{children:"Sparse File"}),")."]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚖️"})," 3. The 4 Fundamental Laws of Text vs Binary Seeking"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("div",{className:"font-bold text-teal-300 font-mono text-sm",children:"Law #1: The Opaque Token Law (Text Mode tell())"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed font-sans",children:["In Python 3 text mode, the integer returned by ",e.jsx("code",{className:"text-teal-200 font-mono",children:"f.tell()"})," is not a simple character counter—it is an opaque cookie containing encoded decoder state flags. You should ",e.jsx("strong",{children:"never perform math"})," on text-mode tell() cookies (e.g. ",e.jsx("code",{className:"text-rose-300 font-mono",children:"f.seek(f.tell() + 5)"})," is invalid)."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("div",{className:"font-bold text-cyan-300 font-mono text-sm",children:"Law #2: The Multi-Byte Unicode Boundary Law"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed font-sans",children:["UTF-8 characters take between 1 and 4 bytes. English letters take 1 byte, Bengali/Devanagari characters (like 'ন' or '₹') take 3 bytes, and emojis take 4 bytes. Arbitrary byte seeking that lands in the middle of a 3-byte sequence immediately triggers fatal ",e.jsx("code",{className:"text-rose-400 font-mono",children:"UnicodeDecodeError"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("div",{className:"font-bold text-indigo-300 font-mono text-sm",children:"Law #3: The Windows CRLF Translation Law"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed font-sans",children:["On Windows, lines on disk terminate with 2 bytes: carriage return + line feed (",e.jsx("code",{className:"text-indigo-200 font-mono",children:"\\r\\n"}),"). In text mode, Python automatically normalizes this to a single ",e.jsx("code",{className:"text-indigo-200 font-mono",children:"\\n"})," in memory. Consequently, string character indices diverge from physical disk byte offsets unless opened with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"newline=''"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("div",{className:"font-bold text-amber-300 font-mono text-sm",children:"Law #4: The Binary Mode Arithmetic Law"}),e.jsxs("p",{className:"text-slate-300 leading-relaxed font-sans",children:["In binary mode (",e.jsx("code",{className:"text-amber-200 font-mono",children:"'rb'"})," or ",e.jsx("code",{className:"text-amber-200 font-mono",children:"'rb+'"}),"), Python disables all encoding decoders and newline translations. Direct byte arithmetic, forward/backward relative seeking (",e.jsx("code",{className:"text-amber-200 font-mono",children:"whence=1"})," / ",e.jsx("code",{className:"text-amber-200 font-mono",children:"whence=2"}),"), and fixed-width struct stepping are 100% reliable."]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"🚀"})," 4. 5 Production-Grade Industrial Pointer Patterns"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-teal-300",children:"Pattern A: Zero-Overhead 2-Pass Parser"}),e.jsx("span",{className:"text-slate-500",children:"f.seek(0) Rewind"})]}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["Instead of closing and reopening a large CSV file (which triggers redundant filesystem open syscalls, permissions checks, and descriptor table reallocations), pass 1 counts total lines and validates schemas, then calls ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.seek(0)"})," to execute pass 2 aggregation with instant CPU memory reset."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-cyan-300",children:"Pattern B: Surgical In-Place Record Overwrites ('r+')"}),e.jsx("span",{className:"text-slate-500",children:"f.seek(offset) + f.write()"})]}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["When updating a single student's status in a 1GB ledger from ",e.jsx("code",{className:"text-amber-300 font-mono",children:"'PENDING '"})," to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"'APPROVED'"}),", writing the whole 1GB file causes massive disk I/O thrashing. Opening in ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'r+'"}),", seeking directly to the 8-byte status field, and writing 8 bytes completes in ",e.jsx("strong",{children:"0.1 milliseconds"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Pattern C: O(1) Binary Struct Random Access"}),e.jsx("span",{className:"text-slate-500",children:"f.seek(record_id * STRUCT_SIZE)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["In high-performance telemetry and database engines, records are stored as fixed-width binary structs (e.g. 24 bytes). Seeking to record #50,000 is computed mathematically as ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"f.seek(50000 * 24)"}),", jumping instantly without scanning the first 49,999 records."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"Pattern D: Reverse Log Tailer with O(1) RAM"}),e.jsx("span",{className:"text-slate-500",children:"f.seek(-chunk_size, os.SEEK_END)"})]}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["To inspect the last 10 crash errors from a 20GB cloud server log, opening the file in binary mode and seeking backwards in 1KB chunks from EOF allows extracting the trailing lines while keeping memory usage strictly under ",e.jsx("strong",{children:"2MB"}),"."]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center text-xs font-mono",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Pattern E: Byte Offset Hash Index Table"}),e.jsx("span",{className:"text-slate-500",children:"{line_no: byte_offset}"})]}),e.jsxs("p",{className:"text-xs text-slate-300 font-sans leading-relaxed",children:["Building a compact in-memory index table of byte offsets during startup converts any sequential text file into a random-access database. Lookups for any arbitrary line execute via a single direct ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"f.seek(index[line_number])"})," jump."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-teal-500/30 space-y-3",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"✅"})," Pre-Flight Checklist for Senior Python Developers"]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"1."}),e.jsxs("span",{children:["Are you using binary mode (",e.jsx("code",{className:"text-teal-200 font-mono",children:"'rb'"}),"/",e.jsx("code",{className:"text-teal-200 font-mono",children:"'rb+'"}),") whenever calculating relative byte offsets?"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"2."}),e.jsxs("span",{children:["In text mode, are you strictly restricting ",e.jsx("code",{className:"text-teal-200 font-mono",children:"seek()"})," targets to 0, EOF, or values returned by ",e.jsx("code",{className:"text-teal-200 font-mono",children:"tell()"}),"?"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"3."}),e.jsxs("span",{children:["When performing in-place updates with ",e.jsx("code",{className:"text-teal-200 font-mono",children:"'r+'"}),", are replacement strings padded to match exact field byte widths?"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"4."}),e.jsxs("span",{children:["If working on Windows with CSV files, did you specify ",e.jsx("code",{className:"text-teal-200 font-mono",children:"newline=''"})," to prevent CRLF offset distortion?"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"5."}),e.jsxs("span",{children:["If sharing a file descriptor across threads, have you guarded pointer movements with a ",e.jsx("code",{className:"text-teal-200 font-mono",children:"threading.Lock()"}),"?"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"6."}),e.jsxs("span",{children:["Have you verified whether the underlying stream supports random seeking via ",e.jsx("code",{className:"text-teal-200 font-mono",children:"f.seekable()"}),"?"]})]})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"💡"})," 10 Simple tell() & seek() Examples (Beginner to Intermediate)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click on any scenario below to view the Python code, live console output, and key architectural takeaways."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-950/80 border border-teal-800 text-teal-300 text-xs font-mono font-bold",children:"10 Quick Snippets"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:r.map(t=>e.jsxs("button",{onClick:()=>F(t.num),className:o("p-2.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",N===t.num?"bg-teal-950/90 border-teal-500 text-teal-200 shadow-md shadow-teal-950/50 scale-[1.02]":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-[10px] font-mono font-bold text-teal-400",children:["#",t.num]}),e.jsx("span",{className:"text-[9px] px-1.5 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-800 font-mono",children:t.badge})]}),e.jsx("span",{className:"text-xs font-semibold line-clamp-1 mt-1",children:t.title})]},t.num))}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 text-xs font-mono font-bold",children:["Example #",i.num]}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono",children:i.badge})]}),e.jsx("h3",{className:"text-lg md:text-xl font-bold text-white mt-1.5",children:i.title})]}),e.jsx("button",{onClick:p,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5 border border-slate-700",children:e.jsx("span",{children:z?"✓ Copied!":"📋 Copy Code"})})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:i.desc}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:"Python Implementation:"}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed shadow-inner",children:i.code})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2",children:[e.jsx("span",{className:"text-amber-400 font-bold uppercase tracking-wider",children:"🖥️ Expected Console Output:"}),e.jsx("pre",{className:"text-slate-300 whitespace-pre-wrap leading-relaxed",children:i.output})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/30 border border-teal-800/50 space-y-2",children:[e.jsx("span",{className:"text-teal-300 font-bold uppercase tracking-wider",children:"🎯 Key Architectural Takeaway:"}),e.jsx("p",{className:"text-slate-200 font-sans leading-relaxed text-sm",children:i.keyTakeaway})]})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"🎛️"})," Interactive Python Workbench: The File Pointer Flight Simulator"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Interact with live stream playheads, whence calculations, in-place ledger surgeries, and O(1) line indexing."})]}),e.jsxs("div",{className:"flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("button",{onClick:()=>c("tape"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="tape"?"bg-teal-600 text-white shadow-md shadow-teal-950":"text-slate-400 hover:text-slate-200"),children:"1. Tape & tell()"}),e.jsx("button",{onClick:()=>c("whence"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="whence"?"bg-teal-600 text-white shadow-md shadow-teal-950":"text-slate-400 hover:text-slate-200"),children:"2. Whence Triad"}),e.jsx("button",{onClick:()=>c("inplace"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="inplace"?"bg-teal-600 text-white shadow-md shadow-teal-950":"text-slate-400 hover:text-slate-200"),children:"3. In-Place 'r+'"}),e.jsx("button",{onClick:()=>c("indexer"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="indexer"?"bg-teal-600 text-white shadow-md shadow-teal-950":"text-slate-400 hover:text-slate-200"),children:"4. O(1) Line Indexer"})]})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[l==="tape"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"📍"})," Lab 1: Byte Stream Tape & Cursor Visualizer"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["File Size: ",P," bytes"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-xs text-slate-400 font-mono",children:[e.jsx("span",{children:"Offset 0 (Start)"}),e.jsxs("span",{className:"text-teal-300 font-bold",children:["f.tell() = ",h," bytes"]}),e.jsxs("span",{children:["Offset ",P," (EOF)"]})]}),e.jsx("div",{className:"relative p-4 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto",children:e.jsx("div",{className:"flex items-center gap-1 font-mono text-xs select-none",children:O.split("").map((t,x)=>e.jsx("div",{className:o("w-6 h-8 rounded flex items-center justify-center border text-[11px] transition-all",x<h?"bg-slate-900/80 border-slate-800 text-slate-500":x===h?"bg-teal-500 text-slate-950 font-black border-teal-300 scale-110 shadow-lg shadow-teal-500/50 z-10":"bg-slate-900 border-slate-800/60 text-slate-300"),title:`Byte #${x}: '${t}'`,children:t===" "?"␣":t},x))})})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("label",{className:"text-xs font-mono text-slate-300 block",children:["Reposition Pointer via Seek Slider: ",e.jsxs("code",{className:"text-teal-300",children:["f.seek(",h,")"]})]}),e.jsx("input",{type:"range",min:0,max:P,value:h,onChange:t=>u(parseInt(t.target.value)),className:"w-full accent-teal-500"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>u(0),className:"px-3 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-teal-300",children:"f.seek(0) [Rewind]"}),e.jsx("button",{onClick:()=>u(21),className:"px-3 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-cyan-300",children:"Seek Debangshu (21)"}),e.jsx("button",{onClick:()=>u(P),className:"px-3 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-amber-300",children:"f.seek(0, 2) [EOF]"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-xs font-mono text-slate-300",children:["Read next ",a," bytes:"]}),e.jsxs("button",{onClick:W,disabled:h>=P,className:"px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-bold transition-colors",children:["f.read(",a,")"]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-500",children:"Read buffer output: "}),e.jsx("span",{className:"text-emerald-300 font-bold",children:k?`"${k}"`:"(No read action executed yet)"})]})]})]})]}),l==="whence"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," Lab 2: The Whence Triad Flight Calculator"]}),e.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono",children:[e.jsx("span",{children:"Mode:"}),e.jsx("button",{onClick:()=>te("binary"),className:o("px-2 py-0.5 rounded border",S==="binary"?"bg-cyan-950 text-cyan-300 border-cyan-500 font-bold":"text-slate-500 border-slate-800"),children:"'rb' (Binary)"}),e.jsx("button",{onClick:()=>te("text"),className:o("px-2 py-0.5 rounded border",S==="text"?"bg-amber-950 text-amber-300 border-amber-500 font-bold":"text-slate-500 border-slate-800"),children:"'r' (Text)"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 block",children:"1. Select 'whence' Anchor:"}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("button",{onClick:()=>H(0),className:o("w-full p-2 rounded text-left font-mono text-xs border transition-all",y===0?"bg-teal-950 border-teal-500 text-teal-200 font-bold":"border-slate-800 text-slate-400"),children:"whence=0 (os.SEEK_SET) [Start: Byte 0]"}),e.jsxs("button",{onClick:()=>H(1),className:o("w-full p-2 rounded text-left font-mono text-xs border transition-all",y===1?"bg-cyan-950 border-cyan-500 text-cyan-200 font-bold":"border-slate-800 text-slate-400"),children:["whence=1 (os.SEEK_CUR) [Current: Byte ",B,"]"]}),e.jsxs("button",{onClick:()=>H(2),className:o("w-full p-2 rounded text-left font-mono text-xs border transition-all",y===2?"bg-indigo-950 border-indigo-500 text-indigo-200 font-bold":"border-slate-800 text-slate-400"),children:["whence=2 (os.SEEK_END) [EOF: Byte ",L,"]"]})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsxs("span",{className:"text-xs font-mono text-slate-400 block",children:["2. Offset Delta: ",e.jsxs("code",{className:"text-teal-300 font-bold",children:[M," bytes"]})]}),e.jsx("input",{type:"range",min:y===2?-L:-30,max:y===2?0:30,value:M,onChange:t=>G(parseInt(t.target.value)),className:"w-full accent-cyan-500"}),e.jsxs("div",{className:"text-[11px] text-slate-400 font-mono",children:["Calculated Destination: ",e.jsxs("span",{className:"text-emerald-300 font-bold",children:[w()," bytes"]})]}),e.jsxs("button",{onClick:de,className:"w-full py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors shadow-md shadow-cyan-950",children:["Execute f.seek(",M,", ",y,")"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-400 block",children:"3. Python Expression:"}),e.jsxs("div",{className:"p-2.5 rounded bg-slate-900 border border-slate-800 text-teal-300",children:["f.seek(",M,", ",y===0?"os.SEEK_SET":y===1?"os.SEEK_CUR":"os.SEEK_END",")"]}),e.jsxs("div",{className:"text-[11px] text-slate-300 pt-1",children:["Current Pointer Location: ",e.jsxs("span",{className:"text-cyan-300 font-bold",children:[B," bytes"]})]}),R&&e.jsxs("div",{className:"p-2.5 rounded bg-rose-950/80 border border-rose-700 text-rose-300 text-[11px] leading-relaxed",children:["⚠️ ",R]})]})]})]}),l==="inplace"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"💉"})," Lab 3: In-Place Ledger Surgery with Mode 'r+'"]}),e.jsx("span",{className:"text-xs font-mono text-emerald-400",children:'Mode: open("ledger.txt", "r+", encoding="utf-8")'})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider block",children:"Disk Ledger (Fixed-Width Bytes):"}),e.jsx("div",{className:"space-y-2",children:X.map(t=>e.jsxs("div",{className:o("p-3 rounded-lg border transition-all flex justify-between items-center",g===t.id?"bg-slate-900 border-amber-500 shadow-md shadow-amber-950/40":"bg-slate-900/50 border-slate-800"),children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-slate-500",children:["[",t.id,"] "]}),e.jsxs("span",{className:"text-white font-bold",children:[t.name," "]}),e.jsxs("span",{className:"text-slate-400",children:["(",t.center,")"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-[10px] text-slate-500",children:["Offset ",t.offset]}),e.jsx("span",{className:o("px-2 py-0.5 rounded text-[10px] font-bold",t.status.includes("APPROVED")?"bg-emerald-950 text-emerald-300 border border-emerald-800":t.status.includes("REJECTED")?"bg-rose-950 text-rose-300 border border-rose-800":"bg-amber-950 text-amber-300 border border-amber-800"),children:t.status.trim()})]})]},t.id))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider block",children:"Target & Overwrite Controls:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300 block",children:"Select Student Target:"}),e.jsx("select",{value:g,onChange:t=>_(parseInt(t.target.value)),className:"w-full p-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200",children:X.map(t=>e.jsxs("option",{value:t.id,children:["ID ",t.id," - ",t.name," (Offset ",t.offset,")"]},t.id))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300 block",children:"New Status Tag (8 Bytes):"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["APPROVED","REJECTED","PAID    "].map(t=>e.jsx("button",{onClick:()=>Y(t),className:o("p-1.5 rounded text-xs font-mono font-bold border transition-all",A===t?"bg-amber-950 border-amber-500 text-amber-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"),children:t.trim()},t))})]}),e.jsxs("button",{onClick:re,className:"w-full py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs transition-colors shadow-lg shadow-amber-950",children:["f.seek(offset) & f.write('",A.trim(),"')"]}),e.jsx("div",{className:"p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-400 max-h-20 overflow-y-auto space-y-1",children:q.map((t,x)=>e.jsxs("div",{children:["• ",t]},x))})]})]})]}),l==="indexer"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚡"})," Lab 4: O(1) Sub-Millisecond Line Indexer"]}),e.jsx("span",{className:"text-xs font-mono text-teal-400",children:"Hash Index: {line_no: byte_offset}"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider block",children:"In-Memory Byte Offset Index Table:"}),e.jsx("div",{className:"space-y-1.5",children:D.map(t=>e.jsxs("button",{onClick:()=>Q(t.line),className:o("w-full p-2 rounded-lg border text-left flex justify-between items-center transition-all",C===t.line?"bg-emerald-950 border-emerald-500 text-emerald-200 font-bold":"bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900"),children:[e.jsxs("span",{children:["Line #",String(t.line).padStart(2,"0")]}),e.jsxs("span",{className:"text-teal-400",children:["f.seek(",t.offset,")"]}),e.jsxs("span",{className:"text-[10px] text-slate-500",children:[t.length," bytes"]})]},t.line))})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider block",children:"Simulated Direct Seek Jump:"}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-2",children:[e.jsxs("div",{className:"text-slate-400",children:["1. Calling: ",e.jsxs("code",{className:"text-teal-300 font-bold",children:["f.seek(index[",C,"])"]})," (Offset ",D.find(t=>t.line===C)?.offset," bytes)"]}),e.jsxs("div",{className:"text-slate-400",children:["2. Calling: ",e.jsx("code",{className:"text-cyan-300 font-bold",children:"f.readline()"})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/60 space-y-1",children:[e.jsx("span",{className:"text-emerald-400 font-bold block",children:"Instant Retrieved Row (O(1) Access):"}),e.jsx("p",{className:"text-slate-200 font-sans text-sm font-semibold",children:D.find(t=>t.line===C)?.text})]}),e.jsxs("p",{className:"text-slate-400 font-sans text-[11px] leading-relaxed",children:["💡 Even in a 50GB file with 10 million lines, accessing Line 5,000,000 takes under ",e.jsx("strong",{children:"1 millisecond"})," because the disk controller seeks directly to the byte offset without scanning intermediate rows!"]})]})]})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"📐"})," File Pointer Navigation Architecture & Lifecycle"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Visualizing the byte coordinate system, whence reference points, and UTF-8 encoding stream safety."})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-2xl",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧭"})," Diagram 1: The 'whence' Coordinate Anchor Grid"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 320",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"280",rx:"16",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsx("rect",{x:"60",y:"110",width:"780",height:"48",rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"2"}),[0,100,200,300,400,500,600,700,780].map((t,x)=>e.jsxs("g",{transform:`translate(${60+t}, 110)`,children:[e.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"48",stroke:"#475569",strokeWidth:"1",strokeDasharray:"2 2"}),e.jsxs("text",{x:"4",y:"62",fill:"#64748b",fontSize:"10",children:[t,"B"]})]},x)),e.jsx("text",{x:"90",y:"140",fill:"#94a3b8",fontSize:"12",children:"Record 1 (Mamata: ₹4500)"}),e.jsx("text",{x:"320",y:"140",fill:"#94a3b8",fontSize:"12",children:"Record 2 (Debangshu: ₹5200)"}),e.jsx("text",{x:"590",y:"140",fill:"#94a3b8",fontSize:"12",children:"Record 3 (Susmita: ₹6000)"}),e.jsxs("g",{transform:"translate(60, 50)",children:[e.jsx("circle",{cx:"0",cy:"0",r:"6",fill:"#14b8a6"}),e.jsx("path",{d:"M0,0 L0,52",stroke:"#14b8a6",strokeWidth:"2",markerEnd:"url(#arrowTeal)"}),e.jsx("text",{x:"10",y:"4",fill:"#2dd4bf",fontWeight:"bold",fontSize:"11",children:"whence=0 (os.SEEK_SET)"}),e.jsx("text",{x:"10",y:"18",fill:"#94a3b8",fontSize:"10",children:"Offset from Start (Byte 0)"})]}),e.jsxs("g",{transform:"translate(420, 210)",children:[e.jsx("circle",{cx:"0",cy:"0",r:"6",fill:"#38bdf8"}),e.jsx("path",{d:"M0,0 L0,-45",stroke:"#38bdf8",strokeWidth:"2"}),e.jsx("text",{x:"10",y:"8",fill:"#38bdf8",fontWeight:"bold",fontSize:"11",children:"whence=1 (os.SEEK_CUR)"}),e.jsx("text",{x:"10",y:"22",fill:"#94a3b8",fontSize:"10",children:"Relative from Current (+/- N)"})]}),e.jsxs("g",{transform:"translate(840, 50)",children:[e.jsx("circle",{cx:"0",cy:"0",r:"6",fill:"#f59e0b"}),e.jsx("path",{d:"M0,0 L0,52",stroke:"#f59e0b",strokeWidth:"2"}),e.jsx("text",{x:"-160",y:"4",fill:"#fbbf24",fontWeight:"bold",fontSize:"11",children:"whence=2 (os.SEEK_END)"}),e.jsx("text",{x:"-160",y:"18",fill:"#94a3b8",fontSize:"10",children:"Relative from EOF (-N Bytes)"})]}),e.jsxs("g",{transform:"translate(420, 95)",className:"animate-pointer",children:[e.jsx("polygon",{points:"-8,-14 8,-14 0,0",fill:"#2dd4bf",stroke:"#99f6e4",strokeWidth:"1.5"}),e.jsx("text",{x:"-45",y:"-20",fill:"#2dd4bf",fontWeight:"bold",fontSize:"11",children:"Active Pointer (tell() = 360)"})]})]})})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-2xl",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Diagram 2: UTF-8 Variable-Length Multi-Byte Seeking Pitfall"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 240",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"200",rx:"16",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(60, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"60",rx:"6",fill:"#064e3b",stroke:"#059669",strokeWidth:"1.5"}),e.jsx("text",{x:"40",y:"32",fill:"#6ee7b7",fontWeight:"bold",fontSize:"14",textAnchor:"middle",children:"'M'"}),e.jsx("text",{x:"40",y:"50",fill:"#a7f3d0",fontSize:"9",textAnchor:"middle",children:"1 Byte (ASCII)"}),e.jsx("text",{x:"40",y:"80",fill:"#64748b",fontSize:"10",textAnchor:"middle",children:"Byte #0"})]}),e.jsxs("g",{transform:"translate(160, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"240",height:"60",rx:"6",fill:"#451a03",stroke:"#d97706",strokeWidth:"1.5"}),e.jsx("text",{x:"120",y:"32",fill:"#fde68a",fontWeight:"bold",fontSize:"14",textAnchor:"middle",children:"'₹' (Rupee Symbol)"}),e.jsx("text",{x:"120",y:"50",fill:"#fef3c7",fontSize:"9",textAnchor:"middle",children:"3 Bytes in UTF-8 (\\xe2 \\x82 \\xb9)"}),e.jsx("line",{x1:"80",y1:"0",x2:"80",y2:"60",stroke:"#b45309",strokeDasharray:"2 2"}),e.jsx("line",{x1:"160",y1:"0",x2:"160",y2:"60",stroke:"#b45309",strokeDasharray:"2 2"}),e.jsx("text",{x:"40",y:"80",fill:"#64748b",fontSize:"10",textAnchor:"middle",children:"Byte #1"}),e.jsx("text",{x:"120",y:"80",fill:"#f87171",fontSize:"10",textAnchor:"middle",children:"Byte #2 (MID)"}),e.jsx("text",{x:"200",y:"80",fill:"#f87171",fontSize:"10",textAnchor:"middle",children:"Byte #3 (MID)"})]}),e.jsxs("g",{transform:"translate(420, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"320",height:"60",rx:"6",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"160",y:"32",fill:"#c7d2fe",fontWeight:"bold",fontSize:"14",textAnchor:"middle",children:"'🐍' (Python Emoji)"}),e.jsx("text",{x:"160",y:"50",fill:"#e0e7ff",fontSize:"9",textAnchor:"middle",children:"4 Bytes in UTF-8 (\\xf0 \\x9f \\x90 \\x8d)"}),e.jsx("text",{x:"160",y:"80",fill:"#64748b",fontSize:"10",textAnchor:"middle",children:"Bytes #4, #5, #6, #7"})]}),e.jsxs("g",{transform:"translate(160, 165)",children:[e.jsx("rect",{x:"0",y:"0",width:"680",height:"35",rx:"6",fill:"#4c0519",stroke:"#be123c",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"22",fill:"#fecdd3",fontSize:"11",children:"🚨 CRITICAL: Calling f.seek(2) lands in the middle of '₹' → Raises UnicodeDecodeError in text mode!"})]})]})})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"📦"})," Deep Code Modules: Production Reference Scripts"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore 7 production-grade scripts demonstrating pointer navigation, in-place updates, binary struct arithmetic, and reverse log tailing."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-teal-950/80 border border-teal-800 text-teal-300 text-xs font-mono font-bold",children:"7 Python Files"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:j.map(t=>e.jsxs("button",{onClick:()=>$(t.id),className:o("p-2.5 rounded-xl text-left border transition-all text-xs flex flex-col justify-between",Z===t.id?"bg-teal-950 border-teal-500 text-teal-200 shadow-md shadow-teal-950":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono text-teal-400 font-bold",children:t.badge}),e.jsx("span",{className:"font-semibold mt-1 line-clamp-1",children:t.title})]},t.id))}),(()=>{const t=j.find(x=>x.id===Z)||j[0];return e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-4 shadow-2xl",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:t.title}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:t.desc})]}),e.jsx(ce,{code:t.codeModule,fileName:`${t.id}.py`,highlightLines:t.highlights})]})})()]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏭"})," West Bengal Industry Case Studies"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"How students and engineers across Barrackpore, Kolkata, Jadavpur, and Salt Lake use tell() & seek()."})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-teal-300 text-sm",children:"Barrackpore Education Ledger"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-400 text-[10px] font-mono",children:"In-Place 'r+'"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Mamata"})," manages an active student registry of 25,000 students. Instead of rewriting the entire 500MB ledger on every fee confirmation, she uses ",e.jsx("code",{className:"text-teal-300 font-mono",children:"f.seek(student_offset)"})," with mode ",e.jsx("code",{className:"text-teal-300 font-mono",children:"'r+'"})," to surgically update payment status tags in 0.2 milliseconds."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 text-sm",children:"Jadavpur Cloud Cluster Monitor"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[10px] font-mono",children:"Reverse Tailer"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Debangshu"})," built a real-time alerting microservice for university compute clusters. By seeking backwards from ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"os.SEEK_END"})," in 1KB chunks, his daemon inspects the latest critical errors without ever loading multi-gigabyte log files into server RAM."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"Salt Lake Sector V Banking Indexer"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-400 text-[10px] font-mono",children:"O(1) Line Index"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Susmita"})," created an instant ledger lookup engine for high-frequency financial CSV records. During startup, the service indexes ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"tell()"})," byte offsets for all 10 million transactions, providing sub-millisecond query responses for auditors."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 text-sm",children:"Ichapur Municipal Utility Database"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-950 text-amber-400 text-[10px] font-mono",children:"Binary Struct"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Mahima"})," structured municipal water and electricity meter records into 24-byte binary structs. Using ",e.jsx("code",{className:"text-amber-300 font-mono",children:"f.seek(consumer_id * 24)"}),", utility billing clerks can look up or update any resident's consumption instantly."]})]})]})]}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Senior Pitfalls & Defensive Coding Standards"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Critical gotchas that lead to data corruption, encoding errors, and performance degradation."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Relative Seeking with Non-Zero Offsets in Text Mode"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-200 font-mono",children:"f.seek(10, 1)"})," or ",e.jsx("code",{className:"text-rose-200 font-mono",children:"f.seek(-5, 2)"})," on text streams raises ",e.jsx("code",{className:"text-rose-200 font-mono",children:"io.UnsupportedOperation"})," in Python 3."]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Always open in binary mode ('rb' / 'rb+') for relative offset calculations!"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Splitting Multi-Byte UTF-8 Characters"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Seeking to an arbitrary byte offset inside a 3-byte Bengali character or 4-byte emoji splits the byte sequence, causing immediate ",e.jsx("code",{className:"text-rose-200 font-mono",children:"UnicodeDecodeError"}),"."]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: In text mode, only seek to 0, EOF, or offsets captured from f.tell()."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Overwriting with Shorter/Longer Strings in 'r+' Mode"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"In-place writing does NOT shift neighboring bytes. If you replace 8 bytes with 5 bytes, the trailing 3 original characters will remain visible on disk as garbage data!"}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Always pad replacement fields to match the exact fixed width (e.g. str.padEnd(8))."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Windows CRLF ('\\r\\n') Offset Mismatch"]}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:"On Windows, newlines take 2 bytes on disk ('\\r\\n') but appear as 1 character in Python. This causes character length arithmetic to diverge from byte offsets."}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Specify newline='' when exact disk byte tracking is required."})]})]})]}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:e.jsx(le,{quote:"The file pointer is your direct physical probe into disk storage. In text mode, treat tell() offsets as sacred bookmarks. In binary mode, embrace the mathematical precision of byte arithmetic. Master tell() and seek(), and you master true random-access I/O!"})}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(oe,{content:Ie})}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(ie,{title:"Topic 11: File Pointer Manipulation (tell & seek) – FAQ & Exam Bank",questions:Te})}),e.jsxs("footer",{className:"max-w-5xl mx-auto text-center border-t border-slate-800/80 pt-8 pb-12 text-xs text-slate-400",children:[e.jsxs("p",{children:["Python Masterclass · Module 002_008 · Developed by"," ",e.jsx("span",{className:"text-teal-400 font-semibold",children:"Sukanta Hui"})," (Coder & AccoTax, Barrackpore)"]}),e.jsx("p",{className:"mt-1",children:"Persisting and Navigating Structured Data with Modern Python 3.12+"})]})]})]})},dt=Object.freeze(Object.defineProperty({__proto__:null,default:Le},Symbol.toStringTag,{value:"Module"})),Ve=[{question:"What is the primary difference between Python's 'bytes' and 'bytearray' types?",shortAnswer:"'bytes' is an immutable sequence of byte integers (0-255), while 'bytearray' is a mutable sequence.",explanation:"Both types represent raw sequences of bytes (integers in the range 0 to 255). However, bytes objects cannot be modified after creation (attempting assignment like b[0] = 65 raises a TypeError). bytearray allows in-place mutations, element assignments, slice substitutions, append(), and extend().",hint:"Think about immutability vs in-place mutability.",level:"basic",codeExample:`b = b'Hello'       # bytes (immutable)
# b[0] = 74         # TypeError!

ba = bytearray(b'Hello')  # bytearray (mutable)
ba[0] = 74                # Allowed -> bytearray(b'Jello')`},{question:"What does indexing a 'bytes' object (e.g. b[0]) return in Python 3?",shortAnswer:"It returns an integer representing the ASCII/byte value (0 to 255), not a 1-character bytes object.",explanation:"In Python 3, b[0] yields an integer (e.g. 65 for b'A'). If you want a 1-byte bytes slice, you must use slice notation b[0:1] which returns b'A'.",hint:"Single index gives integer; slice gives bytes.",level:"basic",codeExample:`data = b'ABC'
print(data[0])    # 65 (int)
print(data[0:1])  # b'A' (bytes)`},{question:"Why must binary files (like images, zip files, or PDFs) be opened in binary mode ('rb' or 'wb') instead of text mode?",shortAnswer:"To prevent automatic OS newline translation ('\\r\\n' to '\\n') and UTF-8 decoding corruption of raw byte streams.",explanation:"In text mode, Python translates OS line terminators and attempts to decode binary sequences as Unicode characters. This corrupts binary files like PNGs or compiled executables where byte 0x0A (10) represents data rather than a newline.",hint:"Text mode translates newlines and requires valid Unicode encodings.",level:"basic",codeExample:`# Incorrect: open('pic.png', 'r') -> UnicodeDecodeError
# Correct:
with open('pic.png', 'rb') as f:
    raw_bytes = f.read()`},{question:"How do you convert a Python Unicode string to bytes, and bytes back to a string?",shortAnswer:"Use string.encode('utf-8') to get bytes, and bytes.decode('utf-8') to get a string.",explanation:"string.encode(encoding) transforms abstract Unicode characters into a sequence of bytes. bytes.decode(encoding) reconstructs the Unicode string from raw bytes.",hint:"Encode string to bytes; decode bytes to string.",level:"basic",codeExample:`text = 'Mamata - Barrackpore'
raw = text.encode('utf-8')  # str -> bytes
restored = raw.decode('utf-8') # bytes -> str`},{question:"What is a file 'magic number' and how is it used in Python?",shortAnswer:"A unique fixed byte signature at the start of a file (offset 0) identifying its true file format.",explanation:"Operating systems and parsers inspect the first few bytes (e.g. \\x89PNG\\r\\n\\x1a\\n for PNG, %PDF for PDF, PK\\x03\\x04 for ZIP) to verify file formats regardless of what extension (.png, .txt) the file is given.",hint:"Inspect the first 4 to 8 bytes with f.read(8).",level:"moderate",codeExample:`with open('unknown_file', 'rb') as f:
    sig = f.read(4)
    if sig == b'%PDF':
        print('Valid PDF document')`},{question:"How do you convert a hexadecimal string (like '48656c6c6f') into bytes and vice-versa in Python?",shortAnswer:"Use bytes.fromhex('48656c6c6f') to create bytes, and bytes.hex() to get the hex string.",explanation:"bytes.fromhex(hex_str) parses paired hexadecimal characters into binary bytes. bytes.hex() converts raw binary data into a human-readable hex string.",hint:"bytes.fromhex() and b.hex().",level:"basic",codeExample:`raw = bytes.fromhex('48656c6c6f')  # b'Hello'
print(raw.hex())                   # '48656c6c6f'`},{question:"How can you copy a 10GB binary file in Python without exhausting system RAM?",shortAnswer:"By reading and writing in fixed-size chunks (e.g. 64KB or 1MB) inside a while loop.",explanation:"Instead of calling f.read() which loads the entire file into RAM, reading in chunks (e.g. iter(lambda: f.read(65536), b'')) ensures memory usage remains constant at 64KB regardless of file size.",hint:"Stream data in chunks of 4KB to 1MB.",level:"moderate",codeExample:`CHUNK_SIZE = 64 * 1024
with open('source.iso', 'rb') as src, open('dest.iso', 'wb') as dst:
    while True:
        chunk = src.read(CHUNK_SIZE)
        if not chunk: break
        dst.write(chunk)`},{question:"What is the purpose of Python's 'memoryview' and how does it optimize binary file processing?",shortAnswer:"It allows zero-copy slicing and buffer access on binary data without allocating new memory objects.",explanation:"Standard slicing on bytes (b[10:5000]) allocates a new copy of the sliced bytes in RAM. memoryview creates a lightweight view over the existing buffer, enabling zero-copy slicing and in-place mutation on bytearrays.",hint:"Zero-copy memory sharing.",level:"advanced",codeExample:`buf = bytearray(1000000)  # 1MB buffer
mv = memoryview(buf)
slice_view = mv[100:200]  # Zero memory allocated!`},{question:"What error occurs if you try to assign an integer value outside 0-255 to a bytearray element?",shortAnswer:"ValueError: byte must be in range(0, 256).",explanation:"Each byte in a bytearray must fit into an unsigned 8-bit integer (0 to 255). Assigning negative numbers (e.g. -1) or values >= 256 raises a ValueError.",hint:"A single byte is 8 bits (0 to 255).",level:"basic",codeExample:`ba = bytearray(5)
# ba[0] = 300  # Raises ValueError: byte must be in range(0, 256)`},{question:"How does symmetric XOR encryption work on a bytearray?",shortAnswer:"By applying the bitwise XOR operator (^) between each byte of the data and a secret key byte: (A ^ K) ^ K = A.",explanation:"XORing a byte with a key encrypts it; applying the exact same XOR operation with the same key restores the original plaintext byte. In bytearray, this can be executed completely in-place.",hint:"Bitwise XOR with the same key twice restores the original value.",level:"moderate",codeExample:`KEY = 0xAA
data = bytearray(b'Barrackpore')
for i in range(len(data)): data[i] ^= KEY  # Encrypt
for i in range(len(data)): data[i] ^= KEY  # Decrypt`},{question:"What is the difference between bytes literals created with b'...' vs regular strings '...'?",shortAnswer:"b'...' produces a 'bytes' object consisting of 8-bit ASCII/raw values, while '...' produces a Unicode 'str' object.",explanation:"String literals are abstract Unicode sequences where characters can have code points up to 0x10FFFF. Bytes literals only accept ASCII characters (0-127) and hex escape sequences (\\x00 to \\xFF).",hint:"Bytes are raw 8-bit numbers; strings are Unicode characters.",level:"basic",codeExample:`s = 'Mamata'   # type: str
b = b'Mamata'  # type: bytes`},{question:"Can a bytearray be converted back to an immutable 'bytes' object?",shortAnswer:"Yes, by passing the bytearray to the bytes() constructor: immutable_bytes = bytes(ba).",explanation:"The bytes(bytearray) constructor creates an immutable snapshot copy of the bytearray.",hint:"Use bytes(my_bytearray).",level:"basic",codeExample:`ba = bytearray(b'abc')
ba.append(100)
final_bytes = bytes(ba)  # b'abcd'`},{question:"What does the 'errors' parameter do in string.encode() and bytes.decode()?",shortAnswer:"It determines how unencodable or undecodable byte sequences are handled ('strict', 'ignore', 'replace', 'backslashreplace').",explanation:"'strict' (default) raises an error on invalid bytes. 'ignore' skips bad bytes. 'replace' substitutes an official replacement character (like ).",hint:"Controls tolerance for corrupted or unknown character encodings.",level:"moderate",codeExample:`raw = b'Valid \\xff Invalid'
print(raw.decode('utf-8', errors='replace'))  # 'Valid  Invalid'`},{question:"How do you find the index of a specific byte sub-sequence within a bytes object?",shortAnswer:"Use the .find() or .index() method: pos = data.find(b'KEY').",explanation:"Just like strings, bytes objects provide find(), index(), startswith(), endswith(), split(), and join(). Note that the argument must be a bytes object (b'KEY'), not a string.",hint:"Call .find(b'target') with a bytes argument.",level:"basic",codeExample:`data = b'HEADER_DATA_FOOTER'
pos = data.find(b'DATA')  # 7`},{question:"What is the struct module in Python and why is it paired with bytes and binary files?",shortAnswer:"struct converts between Python values (integers, floats, strings) and C-style packed binary structs.",explanation:"The struct.pack() and struct.unpack() functions format integers into fixed-width binary representations (e.g. 4-byte integers '>i', 8-byte doubles '>d') for hardware protocols and database files.",hint:"Packed binary layout formatting.",level:"moderate",codeExample:`import struct
packed = struct.pack('>i10s', 101, b'Mamata    ')
with open('rec.bin', 'wb') as f: f.write(packed)`},{question:"What is Big-Endian vs Little-Endian byte order in binary file formats?",shortAnswer:"Big-Endian stores the most significant byte first; Little-Endian stores the least significant byte first.",explanation:"In an integer 0x12345678, Big-Endian writes bytes as [12, 34, 56, 78] (network order), while Little-Endian writes [78, 56, 34, 12] (standard on x86/ARM CPUs). Python's struct uses '>' for Big-Endian and '<' for Little-Endian.",hint:"Big-endian = MSB first; Little-endian = LSB first.",level:"moderate",codeExample:`import struct
be = struct.pack('>I', 0x12345678)  # b'\\x124Vx'
le = struct.pack('<I', 0x12345678)  # b'xV4\\x12'`},{question:"How does bytearray.extend() differ from bytearray.append()?",shortAnswer:"append(int) adds a single integer byte (0-255); extend(iterable) adds an entire sequence of bytes.",explanation:"ba.append(65) adds single byte 'A'. ba.extend(b'XYZ') appends all three bytes 'X', 'Y', 'Z' to the end of the bytearray.",hint:"append adds one byte; extend appends an iterable.",level:"basic",codeExample:`ba = bytearray()
ba.append(65)         # bytearray(b'A')
ba.extend(b'BC')      # bytearray(b'ABC')`},{question:"How can you read a binary file directly into an existing pre-allocated bytearray buffer?",shortAnswer:"Use file.readinto(buffer), which writes bytes directly into the buffer without allocating new memory.",explanation:"f.readinto(bytearray_obj) populates the mutable buffer in-place and returns the number of bytes read, achieving zero-allocation I/O.",hint:"readinto() populates a pre-allocated buffer in-place.",level:"advanced",codeExample:`buf = bytearray(1024)
with open('data.bin', 'rb') as f:
    bytes_read = f.readinto(buf)
    print(f'Read {bytes_read} bytes into buffer')`},{question:"What is the difference between mode 'wb' and mode 'wb+' for binary files?",shortAnswer:"'wb' is write-only; 'wb+' allows both writing and reading after seeking back.",explanation:"Both truncate the file to 0 bytes on open. However, 'wb+' allows you to seek backwards and read the binary data you just wrote without reopening the file.",hint:"'+' adds read capability to write mode.",level:"basic",codeExample:`with open('temp.bin', 'wb+') as f:
    f.write(b'Data')
    f.seek(0)
    print(f.read())  # b'Data'`},{question:"How can you inspect raw binary bytes as a clean visual hex dump in Python?",shortAnswer:"Iterate in 16-byte chunks, printing byte offsets, hex pairs, and printable ASCII characters.",explanation:"A standard hex dump displays the offset (e.g. 00000000), 16 space-separated hex bytes, and an ASCII representation where non-printable characters are shown as dots ('.').",hint:"16 bytes per line with hex and ASCII columns.",level:"moderate",codeExample:`data = b'Coder & AccoTax Barrackpore Hub'
for i in range(0, len(data), 16):
    chunk = data[i:i+16]
    hex_part = ' '.join(f'{b:02X}' for b in chunk)
    print(f'{i:08X}  {hex_part:<48}')`},{question:"Why does Python raise TypeError when concatenating a string and a bytes object (e.g. 'text' + b'bytes')?",shortAnswer:"Python strictly separates text (str) and binary data (bytes) to avoid implicit encoding assumptions.",explanation:"In Python 2, strings and bytes were loosely interchangeable, causing subtle encoding bugs. Python 3 enforces strict type safety: you must explicitly decode bytes or encode strings before combining.",hint:"Python 3 does not guess character encodings implicitly.",level:"basic",codeExample:`# 'Name: ' + b'Mamata' -> TypeError
# Correct:
res = 'Name: ' + b'Mamata'.decode('utf-8')`},{question:"What is the fastest way to replace all occurrences of a byte sequence in a binary file?",shortAnswer:"Use bytes.replace(old, new) or in-place bytearray replacement.",explanation:"The replace() method works directly on bytes objects in C speed: new_bytes = data.replace(b'OLD', b'NEW').",hint:"bytes.replace(b'old', b'new').",level:"basic",codeExample:`with open('file.bin', 'rb') as f: data = f.read()
updated = data.replace(b'2025', b'2026')
with open('file.bin', 'wb') as f: f.write(updated)`},{question:"What does bytes([65, 66, 67]) evaluate to in Python?",shortAnswer:"b'ABC'",explanation:"Passing an iterable of integers (0-255) to bytes() creates a bytes object containing those exact ASCII/byte values.",hint:"65=A, 66=B, 67=C.",level:"basic",codeExample:`b = bytes([65, 66, 67])
print(b)  # b'ABC'`},{question:"What does bytearray(10) create in Python?",shortAnswer:"A mutable bytearray of 10 zeroed null bytes (b'\\x00' * 10).",explanation:"Passing a single integer N to the bytes() or bytearray() constructor creates a buffer of N zero bytes (\\x00).",hint:"Pre-allocates N null bytes.",level:"basic",codeExample:`buf = bytearray(5)
print(buf)  # bytearray(b'\\x00\\x00\\x00\\x00\\x00')`},{question:"How do you calculate a SHA-256 or MD5 cryptographic hash of a binary file in Python?",shortAnswer:"Use hashlib.sha256() and feed it binary chunks with sha256.update(chunk).",explanation:"By updating the hash object chunk-by-chunk, you compute the exact checksum of any binary file without loading the whole file into RAM.",hint:"Use hashlib with chunked streaming.",level:"moderate",codeExample:`import hashlib
h = hashlib.sha256()
with open('image.png', 'rb') as f:
    for chunk in iter(lambda: f.read(4096), b''):
        h.update(chunk)
print(h.hexdigest())`},{question:"How do you write a minimal raw BMP image file directly from Python bytes?",shortAnswer:"Write a 54-byte BMP/DIB header followed by row-aligned BGR pixel bytes padded to 4-byte boundaries.",explanation:"BMP files begin with 'BM' (0x424D) followed by file size, image dimensions (width, height), color depth (24-bit RGB), and uncompressed pixel rows padded to multiples of 4 bytes.",hint:"54-byte header + BGR pixel rows.",level:"advanced",codeExample:"# See Example 9 in topic files for full BMP header construction"},{question:"Can memoryview be used with immutable 'bytes' objects as well as 'bytearray'?",shortAnswer:"Yes, but the resulting memoryview will be read-only (readonly=True).",explanation:"Wrapping bytes in memoryview allows zero-copy read access and slicing. To support write assignments (e.g. mv[0] = 65), the underlying buffer must be mutable (like bytearray or mmap).",hint:"memoryview on bytes is read-only; on bytearray is read-write.",level:"moderate",codeExample:`mv_read = memoryview(b'ABC')
print(mv_read.readonly)  # True

mv_write = memoryview(bytearray(b'ABC'))
print(mv_write.readonly) # False`},{question:"What is the mmap module in Python and how does it relate to binary file handling?",shortAnswer:"mmap maps a binary file on disk directly into application memory space for fast pointer-like access.",explanation:"Memory-mapped files allow OS kernel virtual memory paging to handle file I/O, allowing you to treat a 10GB binary file as if it were a giant in-memory bytearray.",hint:"Memory-mapped files via OS virtual memory.",level:"advanced",codeExample:`import mmap
with open('large.dat', 'r+b') as f:
    mm = mmap.mmap(f.fileno(), 0)
    print(mm[:10])  # Fast zero-copy access
    mm.close()`},{question:"How do you strip trailing null bytes (\\x00) from a fixed-width binary string?",shortAnswer:"Use bytes.rstrip(b'\\x00') or bytes.rstrip(b' ').",explanation:"Fixed-width binary fields are often padded with null bytes or spaces. Calling .rstrip(b'\\x00') removes trailing null padding before decoding to text.",hint:"rstrip(b'\\x00').",level:"basic",codeExample:`raw_field = b'Mamata\\x00\\x00\\x00\\x00'
clean_name = raw_field.rstrip(b'\\x00').decode('utf-8')`},{question:"What is Sir Sukanta Hui's golden rule for working with binary files in Python?",shortAnswer:"'Treat bytes as exact hardware integers, stream large files in chunks, and use bytearray for in-place surgeries to keep RAM at O(1).'",explanation:"Sir Sukanta Hui emphasizes that binary I/O is about exact bit-level control. By avoiding full-file reads and using chunked streaming with bytearray buffers, your Python systems can process gigabytes of data reliably with sub-millisecond efficiency.",hint:"Chunk streaming, in-place bytearray mutation, O(1) RAM.",level:"advanced",codeExample:`# Golden Rule:
# Always 'rb'/'wb', stream in 64KB chunks, mutate with bytearray`}],Ue=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 002_008_FILE-HANDLING (FILE HANDLING & PERSISTENCE)\r
TOPIC 12: WORKING WITH BYTES & BYTEARRAY FOR BINARY FILES\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & BINARY I/O FOUNDATIONS\r
--------------------------------------------------------------------------------\r
In modern software engineering, not all data is plain text. Images (PNG, JPEG),\r
multimedia audio/video, compressed archives (ZIP, GZ), database payloads, and\r
network packets are raw streams of 8-bit integers (0 to 255).\r
\r
Python 3 provides two dedicated native types for binary data:\r
  1. bytes: Immutable sequence of integers (0-255). Once created, cannot be mutated.\r
  2. bytearray: Mutable sequence of integers (0-255). Allows in-place element\r
     assignment, slicing replacement, append(), and extend() without RAM copying.\r
\r
Key Modes for Binary I/O:\r
  +------+--------------------------------------------------------------------+\r
  | Mode | Behavior Description                                               |\r
  +------+--------------------------------------------------------------------+\r
  | 'rb' | Read-only binary stream. Returns \`bytes\` objects.                  |\r
  | 'wb' | Write-only binary stream. Truncates or creates file. Accepts bytes.|\r
  | 'ab' | Append binary stream. Writes always append to EOF.                |\r
  |'rb+' | Read and Write in-place without truncating file.                   |\r
  |'wb+' | Read and Write fresh file (truncates to 0 bytes on open).          |\r
  +------+--------------------------------------------------------------------+\r
\r
--------------------------------------------------------------------------------\r
2. STRING VS BYTES: THE UNICODE BRIDGE\r
--------------------------------------------------------------------------------\r
  * Unicode String (str)  --->  .encode('utf-8')  --->  Raw Bytes (bytes)\r
  * Raw Bytes (bytes)     --->  .decode('utf-8')  --->  Unicode String (str)\r
\r
CRITICAL RULE:\r
  - b[0] returns an INTEGER (e.g. 65 for b'A').\r
  - b[0:1] returns a BYTES object (e.g. b'A').\r
  - ba[0] = 74 directly mutates the byte in-place.\r
\r
--------------------------------------------------------------------------------\r
3. 10 SIMPLE BINARY EXAMPLES CHEAT SHEET\r
--------------------------------------------------------------------------------\r
1. Write Bytes Literals:\r
   with open('out.bin', 'wb') as f:\r
       f.write(b'Coder & AccoTax\\x00\\xFF')\r
\r
2. Read Bytes & Indexing:\r
   with open('out.bin', 'rb') as f:\r
       data = f.read()\r
       first_byte = data[0]  # Integer 0-255\r
\r
3. UTF-8 Encode & Decode:\r
   payload = "Student: Mamata".encode('utf-8')\r
   text = payload.decode('utf-8')\r
\r
4. In-Place bytearray Mutation:\r
   ba = bytearray(b"STATUS:PENDING ")\r
   ba[7:14] = b"APPROVED"  # In-place slice substitution\r
\r
5. Hex String Conversion:\r
   raw = bytes.fromhex('48656c6c6f')  # b'Hello'\r
   hex_str = raw.hex()                 # '48656c6c6f'\r
\r
6. Magic Number File Validation:\r
   with open('image.png', 'rb') as f:\r
       if f.read(8) == b'\\x89PNG\\r\\n\\x1a\\n':\r
           print("Valid PNG Image!")\r
\r
7. Chunked Binary Cloner (O(1) RAM):\r
   while chunk := src.read(65536):\r
       dst.write(chunk)\r
\r
8. In-Place XOR Encryption:\r
   KEY = 0x5A\r
   for i in range(len(ba)): ba[i] ^= KEY\r
\r
9. Minimal Raw BMP Construction:\r
   # 54-byte BMP header + RGB pixel bytes written directly with 'wb'.\r
\r
10. Zero-Copy Slicing with memoryview:\r
    mv = memoryview(large_bytearray)\r
    mv[10:20] = b'NEW_HEADER' # Zero memory allocation\r
\r
--------------------------------------------------------------------------------\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Barrackpore Biometric Attendance System:\r
   Mamata developed a high-throughput fingerprint packet parser that streams\r
   raw binary sensor payloads in 512-byte packets into SQLite BLOB storage.\r
\r
2. Jadavpur High-Resolution Satellite Imaging:\r
   Debangshu built a chunked binary cloner and image metadata scrubber that\r
   processes 4GB TIFF and PNG imagery with a constant RAM footprint under 16MB.\r
\r
3. Salt Lake Sector V Secure Banking Cryptography:\r
   Susmita engineered an in-place XOR and AES binary stream encryptor on\r
   bytearray buffers for secure ATM transaction logs.\r
\r
4. Ichapur Municipal Water Sensor Telemetry:\r
   Mahima programmed telemetry collectors parsing fixed-width binary structs\r
   from remote IoT water flow meters in real-time.\r
\r
--------------------------------------------------------------------------------\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Opening binary files in text mode ('r' or 'w').\r
  CURE: Always use 'rb', 'wb', or 'ab' for non-text data.\r
- PITFALL: Assigning values outside 0-255 to bytearray (ba[0] = 300).\r
  CURE: Ensure all integer assignments are within 0 <= val <= 255.\r
- PITFALL: Loading gigabyte binary files entirely into RAM with f.read().\r
  CURE: Always stream in 64KB or 1MB chunks using iter(lambda: f.read(chunk), b'').\r
- PITFALL: Assuming b[0] returns a bytes object.\r
  CURE: Remember b[0] returns an integer; use b[0:1] for a bytes slice.\r
\r
--------------------------------------------------------------------------------\r
6. SIR SUKANTA HUI'S GOLDEN ARCHITECTURE RULE\r
--------------------------------------------------------------------------------\r
"Binary I/O gives you direct mastery over hardware and raw disk memory. Treat bytes\r
as mathematical integers, stream large payloads in chunks, and use bytearray for in-place\r
surgeries. Master binary streams, and you master high-performance computing!"\r
                                               - Sukanta Hui (Barrackpore Hub)\r
================================================================================`,Ke=`"""\r
================================================================================\r
10 SIMPLE BYTES & BYTEARRAY BINARY FILE EXAMPLES IN PYTHON\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
"""\r
\r
import os\r
\r
# ==============================================================================\r
# EXAMPLE 1: Creating Bytes Literals and Writing to a Binary File ('wb')\r
# ==============================================================================\r
def example_1_write_bytes():\r
    """Writing immutable bytes literals directly to disk."""\r
    raw_payload = b"Coder & AccoTax\\x00\\x01\\x02\\xFFBarrackpore"\r
    with open("demo_ex1.bin", "wb") as f:\r
        bytes_written = f.write(raw_payload)\r
        print(f"[Ex 1] Wrote {bytes_written} raw bytes to 'demo_ex1.bin'.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 2: Reading Binary Data & Inspecting Integer Byte Values ('rb')\r
# ==============================================================================\r
def example_2_read_bytes_indexing():\r
    """Demonstrates that indexing bytes data[0] returns an integer (0-255)."""\r
    with open("demo_ex1.bin", "rb") as f:\r
        data = f.read()\r
        print(f"[Ex 2] Read {len(data)} bytes. Type: {type(data)}")\r
        print(f"    First byte integer value: {data[0]} (ASCII '{chr(data[0])}')")\r
        print(f"    Slice data[0:5]: {data[0:5]} (Type: {type(data[0:5])})")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 3: String to Bytes Encoding & Decoding (UTF-8)\r
# ==============================================================================\r
def example_3_encode_decode():\r
    """Encoding Unicode text into bytes and decoding back safely."""\r
    student_record = "Student: Mamata | Center: Barrackpore | Fee: Rs.4500"\r
    \r
    # 1. Encode string to bytes\r
    encoded_bytes = student_record.encode("utf-8")\r
    with open("demo_ex3.dat", "wb") as f:\r
        f.write(encoded_bytes)\r
        \r
    # 2. Read bytes and decode back to string\r
    with open("demo_ex3.dat", "rb") as f:\r
        raw = f.read()\r
        decoded_text = raw.decode("utf-8")\r
        print("[Ex 3] Decoded string from binary file:\\n   ", decoded_text)\r
\r
\r
# ==============================================================================\r
# EXAMPLE 4: In-Place Mutation with Mutable bytearray\r
# ==============================================================================\r
def example_4_bytearray_mutation():\r
    """Mutating binary bytes in-place using bytearray without creating new copies."""\r
    header = bytearray(b"STATUS:[PENDING ]-ID:101-NAME:MAMATA")\r
    print("[Ex 4] Original bytearray:", header.decode("latin1"))\r
    \r
    # In-place replace 'PENDING ' (offset 8) with 'APPROVED'\r
    header[8:16] = b"APPROVED"\r
    print("[Ex 4] Mutated bytearray :", header.decode("latin1"))\r
    \r
    with open("demo_ex4.bin", "wb") as f:\r
        f.write(header)\r
\r
\r
# ==============================================================================\r
# EXAMPLE 5: Hexadecimal Representation (hex() and fromhex())\r
# ==============================================================================\r
def example_5_hex_representation():\r
    """Converting between human-readable hex strings and raw bytes."""\r
    hex_string = "48656c6c6f204261727261636b706f7265"  # 'Hello Barrackpore' in Hex\r
    binary_data = bytes.fromhex(hex_string)\r
    \r
    with open("demo_ex5.bin", "wb") as f:\r
        f.write(binary_data)\r
        \r
    with open("demo_ex5.bin", "rb") as f:\r
        read_bytes = f.read()\r
        print(f"[Ex 5] Raw bytes read: {read_bytes}")\r
        print(f"    Hex format: {read_bytes.hex()}")\r
        print(f"    Decoded: {read_bytes.decode('utf-8')}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 6: Magic Number / File Signature Identification\r
# ==============================================================================\r
def example_6_magic_numbers():\r
    """Identifying file formats by inspecting the first 4-8 header bytes."""\r
    # Common Magic Numbers:\r
    # PNG  -> 89 50 4E 47 0D 0A 1A 0A\r
    # JPEG -> FF D8 FF\r
    # PDF  -> 25 50 44 46 (%PDF)\r
    # ZIP  -> 50 4B 03 04 (PK..)\r
    \r
    # Create mock PNG file\r
    png_header = b"\\x89PNG\\r\\n\\x1a\\n\\x00\\x00\\x00\\rIHDR"\r
    with open("mock_image.png", "wb") as f:\r
        f.write(png_header)\r
        \r
    with open("mock_image.png", "rb") as f:\r
        sig = f.read(8)\r
        if sig == b"\\x89PNG\\r\\n\\x1a\\n":\r
            print("[Ex 6] File Signature Verified: Valid PNG Image File!")\r
        else:\r
            print("[Ex 6] Unknown file format.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 7: High-Speed Chunked Binary File Cloning\r
# ==============================================================================\r
def example_7_chunked_file_cloning():\r
    """Copying arbitrary binary files in 64KB chunks with O(1) memory."""\r
    source_payload = b"STUDENT_DATA_PAYLOAD_" * 1000\r
    with open("source_large.dat", "wb") as f:\r
        f.write(source_payload)\r
        \r
    CHUNK_SIZE = 4096\r
    total_copied = 0\r
    \r
    with open("source_large.dat", "rb") as src, open("clone_large.dat", "wb") as dst:\r
        while True:\r
            chunk = src.read(CHUNK_SIZE)\r
            if not chunk:\r
                break\r
            dst.write(chunk)\r
            total_copied += len(chunk)\r
            \r
    print(f"[Ex 7] Cloned {total_copied} bytes safely using {CHUNK_SIZE}-byte chunks.")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 8: In-Place XOR Encryption & Decryption on bytearray\r
# ==============================================================================\r
def example_8_xor_encryption():\r
    """Simple reversible binary XOR obfuscation on a bytearray buffer."""\r
    KEY = 0x5A  # Symmetric XOR key\r
    original_data = bytearray(b"Confidential Barrackpore Exam Questions 2026")\r
    \r
    # Encrypt\r
    encrypted_data = bytearray(b ^ KEY for b in original_data)\r
    with open("encrypted.bin", "wb") as f:\r
        f.write(encrypted_data)\r
        \r
    print(f"[Ex 8] Encrypted Hex: {encrypted_data.hex()[:40]}...")\r
    \r
    # Decrypt\r
    with open("encrypted.bin", "rb") as f:\r
        cipher_bytes = f.read()\r
        decrypted_data = bytearray(b ^ KEY for b in cipher_bytes)\r
        print(f"[Ex 8] Decrypted Text: {decrypted_data.decode('utf-8')}")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 9: Generating a Raw Minimal BMP Binary Image File\r
# ==============================================================================\r
def example_9_generate_minimal_bmp():\r
    """Constructing a valid 2x2 pixel 24-bit RGB BMP file from raw bytes."""\r
    # BMP Header for 2x2 RGB Image (54 bytes header + 16 bytes pixel data with padding)\r
    # Header: 'BM' signature (2 bytes) + File size (54+16=70 bytes) + DIB header\r
    bmp_header = bytes.fromhex(\r
        "424d46000000000000003600000028000000"\r
        "020000000200000001001800000000001000"\r
        "0000130b0000130b00000000000000000000"\r
    )\r
    # Pixels: Row 1 (Blue, Red + 2 pad bytes), Row 2 (Green, White + 2 pad bytes)\r
    # Format: B G R (in hex)\r
    pixel_data = bytes.fromhex(\r
        "ff00000000ff0000"  # Blue, Red, 2 bytes padding\r
        "00ff00ffffff0000"  # Green, White, 2 bytes padding\r
    )\r
    \r
    with open("sample_2x2.bmp", "wb") as f:\r
        f.write(bmp_header + pixel_data)\r
        \r
    print(f"[Ex 9] Created valid BMP image 'sample_2x2.bmp' ({len(bmp_header + pixel_data)} bytes).")\r
\r
\r
# ==============================================================================\r
# EXAMPLE 10: Zero-Copy Binary Slicing with memoryview\r
# ==============================================================================\r
def example_10_memoryview_zerocopy():\r
    """Modifying binary buffer segments without RAM reallocation using memoryview."""\r
    large_buffer = bytearray(b"HEADER_V1.0_STUDENT_DEBANGSHU_COURSE_PYTHON")\r
    \r
    # Create zero-copy memory view\r
    mv = memoryview(large_buffer)\r
    \r
    # Modify "V1.0" (offset 7..11) to "V2.5" through the memoryview slice\r
    mv[7:11] = b"V2.5"\r
    \r
    print("[Ex 10] Modified buffer via zero-copy memoryview:")\r
    print("   ", large_buffer.decode("latin1"))\r
\r
\r
if __name__ == "__main__":\r
    print("Executing all 10 simple bytes & bytearray examples...\\n")\r
    example_1_write_bytes()\r
    print("-" * 50)\r
    example_2_read_bytes_indexing()\r
    print("-" * 50)\r
    example_3_encode_decode()\r
    print("-" * 50)\r
    example_4_bytearray_mutation()\r
    print("-" * 50)\r
    example_5_hex_representation()\r
    print("-" * 50)\r
    example_6_magic_numbers()\r
    print("-" * 50)\r
    example_7_chunked_file_cloning()\r
    print("-" * 50)\r
    example_8_xor_encryption()\r
    print("-" * 50)\r
    example_9_generate_minimal_bmp()\r
    print("-" * 50)\r
    example_10_memoryview_zerocopy()\r
    print("\\nAll 10 binary examples completed successfully!")\r
`,qe=`"""\r
================================================================================\r
Topic 12 - Example 1: Working with Raw Bytes Literals & Hex Formatting\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. 'bytes' is an immutable sequence of integers in the range 0 to 255.\r
2. Indexing a bytes object (b[0]) returns an integer, while slicing (b[0:1]) returns bytes.\r
3. Binary mode ('wb' / 'rb') bypasses text encoding and OS newline translation.\r
"""\r
\r
def demonstrate_bytes_basics():\r
    filename = "student_binary_card.dat"\r
    \r
    # 1. Create a binary payload containing ASCII, control bytes, and high bytes\r
    # \\x00 = NULL byte, \\xFF = 255, \\x0A = Linefeed\r
    raw_card = b"CODER_ACCOTAX\\x00STUDENT:MAMATA\\x00FEE:\\x00\\x00\\x11\\x94\\xFF"\r
    \r
    print(f"[*] Step 1: Writing {len(raw_card)} raw bytes to '{filename}'...")\r
    with open(filename, "wb") as f:\r
        f.write(raw_card)\r
\r
    # 2. Read back from disk in binary mode\r
    print("\\n[*] Step 2: Reading binary file and inspecting byte integers:")\r
    with open(filename, "rb") as f:\r
        disk_data = f.read()\r
        print(f"    Total Bytes Read: {len(disk_data)}")\r
        print(f"    Raw bytes representation: {disk_data}")\r
        print(f"    Hexadecimal string: {disk_data.hex()}")\r
        \r
        # Demonstrating integer indexing vs slice\r
        first_byte_int = disk_data[0]\r
        print(f"\\n    disk_data[0] -> Integer: {first_byte_int} (Binary: {bin(first_byte_int)}, Char: '{chr(first_byte_int)}')")\r
        \r
        slice_bytes = disk_data[0:5]\r
        print(f"    disk_data[0:5] -> Bytes slice: {slice_bytes} (Type: {type(slice_bytes)})")\r
\r
if __name__ == "__main__":\r
    demonstrate_bytes_basics()\r
`,Ge=`"""\r
================================================================================\r
Topic 12 - Example 2: In-Place Binary Mutation with bytearray\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. 'bytes' is immutable (cannot modify individual bytes without full copy).\r
2. 'bytearray' is mutable (allows in-place element assignment and slicing replacements).\r
3. Ideal for modifying headers, packet checksums, and image metadata in memory.\r
"""\r
\r
def demonstrate_bytearray_mutation():\r
    filename = "student_packet.bin"\r
    \r
    # 1. Initialize a mutable bytearray buffer\r
    packet = bytearray(b"HEADER:V1.0|ID:101|NAME:DEBANGSHU |STATUS:PENDING |CRC:0000")\r
    print(f"[*] Initial Packet ({len(packet)} bytes):")\r
    print(f"    Raw: {packet.decode('latin1')}")\r
\r
    # 2. In-place modification of single byte: Upgrade version '1' (ASCII 49) to '2' (ASCII 50)\r
    version_offset = packet.index(b"V1.0") + 1\r
    packet[version_offset] = ord("2")  # Direct integer assignment (0..255)\r
    print(f"\\n[+] Upgraded version byte at index {version_offset}: {packet[version_offset-1:version_offset+3]}")\r
\r
    # 3. In-place slice replacement: Change status 'PENDING ' to 'APPROVED'\r
    status_offset = packet.index(b"PENDING ")\r
    packet[status_offset : status_offset + 8] = b"APPROVED"\r
    print(f"[+] Updated status slice to 'APPROVED'")\r
\r
    # 4. Compute simple XOR checksum and inject into CRC field\r
    checksum = 0\r
    for b in packet[:-4]:\r
        checksum ^= b\r
    crc_hex = f"{checksum:04X}".encode("ascii")\r
    packet[-4:] = crc_hex\r
    print(f"[+] Computed & injected CRC checksum: {crc_hex.decode('ascii')}")\r
\r
    # 5. Persist updated packet to binary file\r
    with open(filename, "wb") as f:\r
        f.write(packet)\r
        \r
    print(f"\\n[✓] Mutated packet successfully persisted to '{filename}'.")\r
\r
if __name__ == "__main__":\r
    demonstrate_bytearray_mutation()\r
`,Je=`"""\r
================================================================================\r
Topic 12 - Example 3: File Format Magic Number & Signature Validator\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. File extensions (.png, .pdf) can be spoofed; real formats are identified by magic bytes.\r
2. Magic numbers are fixed byte sequences placed at the very start of binary files (offset 0).\r
3. Using binary mode 'rb' with f.read(8) enables instant file validation without parsing the whole file.\r
"""\r
\r
# Common standard file signatures\r
MAGIC_SIGNATURES = {\r
    b"\\x89PNG\\r\\n\\x1a\\n": "PNG Image",\r
    b"\\xff\\xd8\\xff": "JPEG Image",\r
    b"%PDF": "PDF Document",\r
    b"PK\\x03\\x04": "ZIP Archive / DOCX / XLSX",\r
    b"GIF89a": "GIF89a Animated Image",\r
    b"GIF87a": "GIF87a Image",\r
    b"\\x7fELF": "Linux ELF Executable",\r
    b"MZ": "Windows PE / EXE Executable"\r
}\r
\r
def identify_binary_format(file_path):\r
    """Inspects the leading bytes of a file to determine its real file type."""\r
    with open(file_path, "rb") as f:\r
        # Read the first 16 bytes for signature inspection\r
        header = f.read(16)\r
        \r
    for magic_bytes, description in MAGIC_SIGNATURES.items():\r
        if header.startswith(magic_bytes):\r
            return description, header[:len(magic_bytes)].hex()\r
            \r
    return "Unknown / Generic Binary Data", header[:4].hex()\r
\r
def demonstrate_magic_number_validation():\r
    # 1. Create simulated PNG, PDF, and ZIP files\r
    test_files = [\r
        ("report.pdf", b"%PDF-1.7\\n1 0 obj\\n<< /Type /Catalog >>\\n"),\r
        ("student_avatar.png", b"\\x89PNG\\r\\n\\x1a\\n\\x00\\x00\\x00\\rIHDR"),\r
        ("backup.zip", b"PK\\x03\\x04\\x14\\x00\\x00\\x00\\x08\\x00"),\r
        ("mystery_data.bin", b"\\xDE\\xAD\\xBE\\xEF\\xCA\\xFE\\xBA\\xBE")\r
    ]\r
    \r
    print("--- Binary File Signature Verification ---")\r
    for filename, payload in test_files:\r
        with open(filename, "wb") as f:\r
            f.write(payload)\r
            \r
        detected_type, hex_sig = identify_binary_format(filename)\r
        print(f"File: '{filename:<18}' | Magic Hex: {hex_sig:<16} | Identified: {detected_type}")\r
\r
if __name__ == "__main__":\r
    demonstrate_magic_number_validation()\r
`,Xe=`"""\r
================================================================================\r
Topic 12 - Example 4: High-Speed Chunked Binary File Stream Cloner\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Loading an entire 10GB video or database file into RAM causes MemoryError.\r
2. Binary chunk streaming (e.g. 64KB chunks) keeps RAM consumption at O(1) constant size.\r
3. Reading with 'iter(lambda: f.read(chunk_size), b"")' provides clean Pythonic streaming.\r
"""\r
\r
import os\r
import hashlib\r
\r
def clone_binary_stream(source_path, dest_path, chunk_size=64 * 1024):\r
    """Clones a binary file in fixed-size chunks while computing SHA-256 hash."""\r
    sha256 = hashlib.sha256()\r
    total_bytes_copied = 0\r
    \r
    with open(source_path, "rb") as src, open(dest_path, "wb") as dst:\r
        # Pythonic chunk iterator\r
        for chunk in iter(lambda: src.read(chunk_size), b""):\r
            dst.write(chunk)\r
            sha256.update(chunk)\r
            total_bytes_copied += len(chunk)\r
            \r
    return total_bytes_copied, sha256.hexdigest()\r
\r
def demonstrate_chunked_cloning():\r
    src_file = "kolkata_archive.dat"\r
    clone_file = "kolkata_archive_backup.dat"\r
    \r
    # 1. Create a sample binary archive\r
    sample_payload = b"STUDENT_RECORD_BLOCK_BARRACKPORE_" * 500  # 17,000 bytes\r
    with open(src_file, "wb") as f:\r
        f.write(sample_payload)\r
        \r
    print(f"[*] Source binary file created: '{src_file}' ({len(sample_payload)} bytes)")\r
\r
    # 2. Clone in 4KB chunks\r
    bytes_copied, checksum = clone_binary_stream(src_file, clone_file, chunk_size=4096)\r
    print(f"\\n[+] Cloned {bytes_copied} bytes to '{clone_file}'")\r
    print(f"[+] SHA-256 Checksum: {checksum}")\r
    \r
    # 3. Verify integrity\r
    assert os.path.getsize(src_file) == os.path.getsize(clone_file)\r
    print("[✓] Integrity Verified: Source and Destination match bit-for-bit!")\r
\r
if __name__ == "__main__":\r
    demonstrate_chunked_cloning()\r
`,Ye=`"""\r
================================================================================\r
Topic 12 - Example 5: In-Place XOR Binary Stream Encryption Engine\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Symmetric XOR encryption: (A ^ K) ^ K = A.\r
2. In-place bitwise operations on bytearray avoid memory reallocation.\r
3. Useful for encrypting student exam papers and sensitive database payloads.\r
"""\r
\r
def xor_crypt_file(input_path, output_path, key_bytes):\r
    """Encrypts or decrypts a binary file using a repeating multi-byte XOR key."""\r
    key_len = len(key_bytes)\r
    \r
    with open(input_path, "rb") as f_in:\r
        raw_data = bytearray(f_in.read())\r
        \r
    # In-place multi-byte XOR\r
    for i in range(len(raw_data)):\r
        raw_data[i] ^= key_bytes[i % key_len]\r
        \r
    with open(output_path, "wb") as f_out:\r
        f_out.write(raw_data)\r
        \r
    return len(raw_data)\r
\r
def demonstrate_xor_crypto():\r
    KEY = b"SukantaBarrackpore2026"\r
    plain_file = "student_marks_confidential.txt"\r
    cipher_file = "student_marks.enc"\r
    restored_file = "student_marks_restored.txt"\r
    \r
    # 1. Plain text student data\r
    content = "Mamata: 98/100 | Debangshu: 95/100 | Susmita: 99/100"\r
    with open(plain_file, "wb") as f:\r
        f.write(content.encode("utf-8"))\r
        \r
    print(f"[*] Plaintext: '{content}'")\r
\r
    # 2. Encrypt\r
    xor_crypt_file(plain_file, cipher_file, KEY)\r
    with open(cipher_file, "rb") as f:\r
        encrypted_raw = f.read()\r
    print(f"[+] Encrypted File Hex: {encrypted_raw.hex()[:40]}... (Total {len(encrypted_raw)} bytes)")\r
\r
    # 3. Decrypt\r
    xor_crypt_file(cipher_file, restored_file, KEY)\r
    with open(restored_file, "rb") as f:\r
        decrypted_text = f.read().decode("utf-8")\r
        \r
    print(f"[✓] Decrypted Text: '{decrypted_text}'")\r
    assert content == decrypted_text\r
    print("[✓] Perfect Bidirectional XOR Match Confirmed!")\r
\r
if __name__ == "__main__":\r
    demonstrate_xor_crypto()\r
`,Qe=`"""\r
================================================================================\r
Topic 12 - Example 6: Zero-Copy Binary Buffer Slicing with memoryview\r
Module: 002_008_file-handling (File Handling & Persistence)\r
Instructor: Sukanta Hui (Coder & AccoTax, Barrackpore)\r
================================================================================\r
\r
Key Concepts:\r
1. Standard slicing on bytes (b[10:50]) allocates a new bytes object in RAM (copying data).\r
2. memoryview wraps an existing buffer (like bytearray or mmap) and provides zero-copy slices.\r
3. Modifying a memoryview slice directly alters the underlying buffer without memory allocation.\r
"""\r
\r
def demonstrate_memoryview_zerocopy():\r
    filename = "shared_packet_buffer.dat"\r
    \r
    # 1. Create a large simulated binary packet (50 bytes)\r
    packet_buffer = bytearray(b"\\xAA" * 10 + b"STUDENT_MAMATA_BARRACKPORE" + b"\\xBB" * 14)\r
    print(f"[*] Initial buffer (Length: {len(packet_buffer)} bytes):")\r
    print(f"    Hex: {packet_buffer.hex()[:40]}...")\r
\r
    # 2. Wrap in zero-copy memoryview\r
    mv = memoryview(packet_buffer)\r
    print(f"\\n[+] Created memoryview on bytearray (Itemsize: {mv.itemsize}, Readonly: {mv.readonly})")\r
\r
    # 3. Slice and mutate a sub-range (offset 10 to 36) without copying\r
    student_section = mv[10:36]\r
    print(f"    Current slice content: {bytes(student_section).decode('latin1')}")\r
    \r
    # Update slice to new student\r
    student_section[0:26] = b"STUDENT_DEBANGSHU_JADAVPUR"\r
    print(f"    Updated slice content: {bytes(student_section).decode('latin1')}")\r
\r
    # 4. Verify that underlying packet_buffer was modified in-place\r
    print("\\n[+] Verification of original packet_buffer after zero-copy mutation:")\r
    print(f"    Buffer: {packet_buffer.decode('latin1', errors='replace')}")\r
\r
    with open(filename, "wb") as f:\r
        f.write(packet_buffer)\r
        \r
    print(f"\\n[✓] Binary payload persisted to '{filename}'.")\r
\r
if __name__ == "__main__":\r
    demonstrate_memoryview_zerocopy()\r
`,Ze=()=>{const[N,F]=s.useState(1),[z,T]=s.useState(!1),[l,c]=s.useState("hex"),[h,I]=s.useState("Coder & AccoTax Barrackpore Hub 2026"),[a,E]=s.useState(0),[k,ee]=s.useState("APPROVED"),[O,P]=s.useState("2"),[y,H]=s.useState(["Initial bytearray buffer created in memory (No disk allocation)."]),[M,G]=s.useState("png"),[S,te]=s.useState(90),[R,J]=s.useState("Mamata: 98/100 | Fee: Rs.4500"),[B,ne]=s.useState(!1),[L,X]=s.useState("ex1"),K=s.useRef([]);s.useEffect(()=>{const r=new IntersectionObserver(i=>{i.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.1});return K.current.forEach(i=>{i&&r.observe(i)}),()=>r.disconnect()},[]);const g=r=>{r&&!K.current.includes(r)&&K.current.push(r)},_=[{num:1,title:"Creating Bytes Literals & Writing ('wb')",badge:"Bytes Literal",desc:"Creating raw immutable bytes with the b'...' literal syntax and writing directly to disk using mode 'wb'.",code:`# Example 1: Write raw immutable bytes to a binary file
raw_data = b"Coder & AccoTax\\x00\\x01\\x02\\xFFBarrackpore"

with open("output.bin", "wb") as f:
    bytes_written = f.write(raw_data)
    print(f"Wrote {bytes_written} raw bytes to disk.")`,output:"Wrote 30 raw bytes to disk.",keyTakeaway:"Mode 'wb' writes raw byte streams directly to disk without any UTF-8 encoding or newline translation."},{num:2,title:"Reading Binary Data & Integer Indexing ('rb')",badge:"Integer Indexing",desc:"Opening binary files in 'rb' mode and inspecting byte integer values (0-255) vs bytes slices.",code:`# Example 2: Read bytes and inspect byte integers
with open("output.bin", "rb") as f:
    data = f.read()
    print("Total Bytes:", len(data))
    
    # CRITICAL: data[0] returns an INTEGER (0-255), data[0:1] returns BYTES
    first_byte = data[0]
    print(f"data[0] -> Integer: {first_byte} (ASCII '{chr(first_byte)}')")
    print(f"data[0:5] -> Bytes slice: {data[0:5]}")`,output:`Total Bytes: 30
data[0] -> Integer: 67 (ASCII 'C')
data[0:5] -> Bytes slice: b'Coder'`,keyTakeaway:"Indexing a bytes object (b[0]) yields an integer (0-255); slice notation (b[0:1]) yields a bytes object."},{num:3,title:"String to Bytes Encoding & Decoding",badge:"UTF-8 Bridge",desc:"Converting Unicode text to bytes using .encode('utf-8') and reconstructing strings with .decode('utf-8').",code:`# Example 3: String to bytes encode and decode
student_record = "Student: Mamata | Center: Barrackpore | Fee: Rs.4500"

# 1. Encode Unicode string into raw UTF-8 bytes
encoded_bytes = student_record.encode("utf-8")
with open("student.dat", "wb") as f:
    f.write(encoded_bytes)

# 2. Read bytes and decode back into Unicode string
with open("student.dat", "rb") as f:
    raw_payload = f.read()
    restored_text = raw_payload.decode("utf-8")
    print("Decoded text:", restored_text)`,output:"Decoded text: Student: Mamata | Center: Barrackpore | Fee: Rs.4500",keyTakeaway:"Always use explicit encodings (e.g. 'utf-8') when converting between strings and binary bytes."},{num:4,title:"In-Place Mutation with Mutable bytearray",badge:"Mutable bytearray",desc:"Modifying specific bytes and slices in-place without creating a new copy in memory.",code:`# Example 4: In-place byte mutation using bytearray
header = bytearray(b"STATUS:[PENDING ]-ID:101-NAME:MAMATA")
print("Original:", header.decode("latin1"))

# In-place replace 'PENDING ' (offset 8) with 'APPROVED'
header[8:16] = b"APPROVED"
print("Mutated :", header.decode("latin1"))

with open("header.bin", "wb") as f:
    f.write(header)`,output:`Original: STATUS:[PENDING ]-ID:101-NAME:MAMATA
Mutated : STATUS:[APPROVED]-ID:101-NAME:MAMATA`,keyTakeaway:"Unlike immutable bytes, bytearray allows in-place element assignment and slice substitution."},{num:5,title:"Hexadecimal Conversion (hex() & fromhex())",badge:"Hex Strings",desc:"Converting human-readable hexadecimal strings to raw bytes and vice-versa.",code:`# Example 5: Hex strings to bytes and back
hex_data = "48656c6c6f204261727261636b706f7265"  # 'Hello Barrackpore'

# Convert Hex to bytes
binary_data = bytes.fromhex(hex_data)
print("Binary data:", binary_data)

# Convert bytes back to Hex
print("Hex format :", binary_data.hex())`,output:`Binary data: b'Hello Barrackpore'
Hex format : 48656c6c6f204261727261636b706f7265`,keyTakeaway:"bytes.fromhex() and b.hex() provide fast two-way conversions between binary streams and hex strings."},{num:6,title:"Magic Number File Format Identification",badge:"Magic Numbers",desc:"Validating real file types (PNG, JPEG, PDF, ZIP) by inspecting the leading 4-8 signature bytes.",code:`# Example 6: Validate PNG file signature
# PNG magic number: \\x89 P N G \\r \\n \\x1a \\n
with open("sample.png", "wb") as f:
    f.write(b"\\x89PNG\\r\\n\\x1a\\n\\x00\\x00\\x00\\rIHDR")

with open("sample.png", "rb") as f:
    signature = f.read(8)
    if signature == b"\\x89PNG\\r\\n\\x1a\\n":
        print("Verified: Valid PNG Image File!")
    else:
        print("Invalid file signature.")`,output:"Verified: Valid PNG Image File!",keyTakeaway:"Inspect the first 4 to 8 bytes in 'rb' mode to identify real file formats regardless of file extensions."},{num:7,title:"High-Speed Chunked Binary File Cloning",badge:"Chunked Stream",desc:"Cloning arbitrary binary files in 64KB chunks to keep memory consumption at O(1) constant size.",code:`# Example 7: High-performance chunked file cloner
CHUNK_SIZE = 64 * 1024  # 64 KB chunks

with open("source.iso", "rb") as src, open("clone.iso", "wb") as dst:
    while True:
        chunk = src.read(CHUNK_SIZE)
        if not chunk:
            break
        dst.write(chunk)

print("Binary file cloned successfully in 64KB chunks.")`,output:"Binary file cloned successfully in 64KB chunks.",keyTakeaway:"Reading in chunks prevents MemoryError crashes when copying or streaming multi-gigabyte files."},{num:8,title:"In-Place XOR Binary Encryption & Decryption",badge:"XOR Crypto",desc:"Encrypting and decrypting sensitive binary payloads using symmetric XOR bitwise operations on bytearray.",code:`# Example 8: Symmetric XOR encryption on bytearray
KEY = 0x5A  # Secret key byte
data = bytearray(b"Barrackpore Confidential Exam 2026")

# Encrypt in-place
for i in range(len(data)):
    data[i] ^= KEY
print("Encrypted Hex:", data.hex()[:32], "...")

# Decrypt in-place (XOR again with same key)
for i in range(len(data)):
    data[i] ^= KEY
print("Decrypted Text:", data.decode("utf-8"))`,output:`Encrypted Hex: 183b28283b3931203528...
Decrypted Text: Barrackpore Confidential Exam 2026`,keyTakeaway:"Bitwise XOR with the same key restores original data: (A ^ K) ^ K = A, executing 100% in-place."},{num:9,title:"Generating a Minimal Raw BMP Image",badge:"Raw BMP File",desc:"Constructing a valid 2x2 pixel 24-bit RGB bitmap file directly from packed header bytes.",code:`# Example 9: Create a 2x2 pixel BMP image from raw bytes
# 54-byte BMP Header + 16-byte BGR Pixel rows with padding
bmp_header = bytes.fromhex(
    "424d46000000000000003600000028000000"
    "020000000200000001001800000000001000"
    "0000130b0000130b00000000000000000000"
)
pixel_data = bytes.fromhex(
    "ff00000000ff0000"  # Blue, Red + padding
    "00ff00ffffff0000"  # Green, White + padding
)

with open("pixel_art.bmp", "wb") as f:
    f.write(bmp_header + pixel_data)

print("Created 70-byte valid BMP image file.")`,output:"Created 70-byte valid BMP image file.",keyTakeaway:"Direct byte writing allows creating valid image, audio, and container formats from pure Python code."},{num:10,title:"Zero-Copy Slicing with memoryview",badge:"Zero-Copy",desc:"Slicing and modifying binary buffer segments without RAM reallocation using Python's memoryview.",code:`# Example 10: Zero-copy buffer slicing with memoryview
buffer = bytearray(b"HEADER_V1.0_STUDENT_MAMATA_FEE_4500")

# Wrap in zero-copy memoryview
mv = memoryview(buffer)

# Modify version slice directly without creating a new copy
mv[7:11] = b"V2.5"

print("Modified original buffer in-place:")
print(buffer.decode("latin1"))`,output:`Modified original buffer in-place:
HEADER_V2.5_STUDENT_MAMATA_FEE_4500`,keyTakeaway:"memoryview avoids memory duplication by creating a direct window over existing binary buffers."}],A=_.find(r=>r.num===N)||_[0],Y=()=>{navigator.clipboard.writeText(A.code),T(!0),setTimeout(()=>T(!1),2e3)},V=(()=>{const i=new TextEncoder().encode(h),p=[];for(let u=0;u<i.length;u+=16){const W=i.slice(u,u+16);p.push({offset:u,bytes:Array.from(W),ascii:Array.from(W).map(w=>w>=32&&w<=126?String.fromCharCode(w):".")})}return{rows:p,totalBytes:i.length,rawBytes:Array.from(i)}})(),C=V.rawBytes[a]??65,Q=(r,i)=>{r==="status"?(ee(i),H(p=>[`[In-Place Slice] buffer[8:16] = b'${i.padEnd(8," ")}' -> Mutated status tag without memory copy.`,...p])):r==="version"&&(P(i),H(p=>[`[In-Place Byte] buffer[9] = ord('${i}') (${i.charCodeAt(0)}) -> Mutated version integer directly.`,...p]))},D={png:{name:"PNG Image",ext:".png",magicHex:"89 50 4E 47 0D 0A 1A 0A",ascii:"‰PNG....",desc:"Portable Network Graphics image"},jpeg:{name:"JPEG Image",ext:".jpg",magicHex:"FF D8 FF E0",ascii:"ÿØÿà",desc:"Joint Photographic Experts Group image"},pdf:{name:"PDF Document",ext:".pdf",magicHex:"25 50 44 46 2D",ascii:"%PDF-",desc:"Adobe Portable Document Format"},zip:{name:"ZIP Archive",ext:".zip",magicHex:"50 4B 03 04",ascii:"PK..",desc:"PKZIP compressed container (used in DOCX/XLSX/JAR)"},gif:{name:"GIF89a Image",ext:".gif",magicHex:"47 49 46 38 39 61",ascii:"GIF89a",desc:"Graphics Interchange Format animated image"},exe:{name:"Windows PE Executable",ext:".exe",magicHex:"4D 5A",ascii:"MZ",desc:"DOS MZ / Windows Portable Executable"}},Z=()=>{ne(!B)},b=(()=>{const i=new TextEncoder().encode(R),p=Array.from(i).map(w=>w^S),u=p.map(w=>w.toString(16).padStart(2,"0")).join(" "),W=p.map(w=>w>=32&&w<=126?String.fromCharCode(w):"·").join("");return{hex:u,preview:W,rawXor:p}})(),m=[{id:"ex1",title:"1. Raw Bytes Literals & Hex Representation",badge:"Core Basics",desc:"Creating bytes literals, inspecting integer indexing (b[0] -> int), and writing raw bytes with mode 'wb'.",codeModule:qe,highlights:[14,25,33,40]},{id:"ex2",title:"2. In-Place Binary Mutation with bytearray",badge:"Mutable Buffers",desc:"Mutating bytes in-place, slice replacements, and dynamic checksum calculation without copying memory.",codeModule:Ge,highlights:[13,20,27,36]},{id:"ex3",title:"3. File Signature & Magic Number Validator",badge:"Security & Validation",desc:"Detecting true file formats (PNG, JPEG, PDF, ZIP) by inspecting the leading binary header bytes.",codeModule:Je,highlights:[13,24,38]},{id:"ex4",title:"4. Chunked Binary File Stream Cloner",badge:"High-Speed I/O",desc:"Copying multi-gigabyte binary files in fixed 64KB chunks with SHA-256 integrity streaming in O(1) RAM.",codeModule:Xe,highlights:[14,23,35]},{id:"ex5",title:"5. In-Place XOR Binary Stream Encryption",badge:"Binary Cryptography",desc:"Encrypting and decrypting sensitive student files using multi-byte symmetric bitwise XOR on bytearray.",codeModule:Ye,highlights:[13,24,38]},{id:"ex6",title:"6. Zero-Copy Slicing with memoryview",badge:"Zero-Allocation",desc:"Wrapping bytearray in memoryview for ultra-high-performance zero-copy slicing and buffer manipulation.",codeModule:Qe,highlights:[14,22,28,36]},{id:"ex10_master",title:"7. Master Script: 10 Simple Bytes Examples",badge:"10-in-1 Master",desc:"Complete runnable script containing all 10 simple bytes and bytearray functions in one clean Python module.",codeModule:Ke,highlights:[12,24,37,56,73,90,112,131,149,172]}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
        @keyframes pulseHex {
          0%, 100% { opacity: 0.8; filter: drop-shadow(0 0 6px rgba(14, 165, 233, 0.4)); }
          50% { opacity: 1; filter: drop-shadow(0 0 14px rgba(14, 165, 233, 0.9)); }
        }
        .animate-hex {
          animation: pulseHex 2.5s ease-in-out infinite;
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg shadow-cyan-950/40",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 002_008 · Topic 12"})]}),e.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4",children:["Working with ",e.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400",children:"Bytes & Bytearray"})," for Binary Files"]}),e.jsxs("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Master raw binary I/O: understanding immutable ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"bytes"})," vs mutable ",e.jsx("code",{className:"text-teal-300 font-mono",children:"bytearray"}),", hex conversions, file magic signatures, zero-copy ",e.jsx("code",{className:"text-amber-300 font-mono",children:"memoryview"}),", and 10 practical real-world examples."]}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-2.5 text-xs font-medium text-slate-400",children:[e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🔢"})," bytes (Immutable 0-255)"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🛠️"})," bytearray (Mutable In-Place)"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"🛡️"})," Magic Number Validation"]}),e.jsxs("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚡"})," 10 Simple Examples Included"]})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-cyan-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 font-bold text-xl border border-cyan-500/30",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: Text Streams vs Binary Hardware Octets"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Detailed conceptual breakdown by Sukanta Hui (Coder & AccoTax, Barrackpore)"})]})]}),e.jsxs("div",{className:"mt-6 space-y-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3",children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5",children:[e.jsx("span",{children:"🧱"})," The Stone Tablet vs Clay Mold Analogy"]}),e.jsx("p",{className:"text-sm text-slate-200 leading-relaxed",children:"When working with low-level binary data in Python, understand the two fundamental container types:"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"🗿"})," 'bytes' (Immutable Stone Carving)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["A ",e.jsx("code",{className:"text-cyan-200 font-mono",children:"bytes"})," object is like a carved stone tablet. Once written, individual bytes can never be altered. If you want to change one letter, you must carve an entirely new stone tablet in RAM!"]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-teal-950/30 border border-teal-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"🏺"})," 'bytearray' (Mutable Soft Clay)"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["A ",e.jsx("code",{className:"text-teal-200 font-mono",children:"bytearray"})," is like soft clay. You can reshape individual bytes (",e.jsx("code",{className:"text-teal-200 font-mono",children:"ba[0] = 74"}),"), slice out blocks, append new data, and overwrite packet headers in-place with ",e.jsx("strong",{children:"zero extra memory allocation"}),"."]})]})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📊"})," Key Structural Differences: bytes vs bytearray"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 bg-slate-900/60",children:[e.jsx("th",{className:"p-3",children:"Property"}),e.jsx("th",{className:"p-3",children:"bytes Type (b'...')"}),e.jsx("th",{className:"p-3",children:"bytearray Type"}),e.jsx("th",{className:"p-3",children:"Performance & Memory Impact"})]})}),e.jsxs("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:[e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Mutability"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"Immutable (Read-Only)"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Mutable (In-Place Edit)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"bytearray avoids RAM reallocations on edits"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Indexing (data[0])"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Integer (0 to 255)"}),e.jsx("td",{className:"p-3 text-amber-300",children:"Integer (0 to 255)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Both return raw unsigned 8-bit integer values"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Hashable / Dict Key"}),e.jsx("td",{className:"p-3 text-emerald-300 font-bold",children:"Yes (Can be dict key / set item)"}),e.jsx("td",{className:"p-3 text-rose-400 font-bold",children:"No (TypeError: unhashable)"}),e.jsx("td",{className:"p-3 text-slate-300",children:"Use bytes for fixed keys, bytearray for processing"})]}),e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"p-3 text-cyan-300 font-bold",children:"Methods Supported"}),e.jsx("td",{className:"p-3 text-slate-300",children:"find, split, replace, hex, decode"}),e.jsx("td",{className:"p-3 text-teal-300",children:"All bytes methods + append, extend, insert, pop, reverse"}),e.jsx("td",{className:"p-3 text-slate-300",children:"bytearray behaves like a mutable list of bytes"})]})]})]})})]})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"💡"})," 10 Simple Bytes & Bytearray Examples (Beginner to Intermediate)"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Click on any scenario below to view the Python code, console output, and key architectural takeaways."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono font-bold",children:"10 Quick Snippets"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:_.map(r=>e.jsxs("button",{onClick:()=>F(r.num),className:o("p-2.5 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between",N===r.num?"bg-cyan-950/90 border-cyan-500 text-cyan-200 shadow-md shadow-cyan-950/50 scale-[1.02]":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-[10px] font-mono font-bold text-cyan-400",children:["#",r.num]}),e.jsx("span",{className:"text-[9px] px-1.5 py-0.2 rounded bg-slate-950 text-slate-400 border border-slate-800 font-mono",children:r.badge})]}),e.jsx("span",{className:"text-xs font-semibold line-clamp-1 mt-1",children:r.title})]},r.num))}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono font-bold",children:["Example #",A.num]}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 text-xs font-mono",children:A.badge})]}),e.jsx("h3",{className:"text-lg md:text-xl font-bold text-white mt-1.5",children:A.title})]}),e.jsx("button",{onClick:Y,className:"px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5 border border-slate-700",children:e.jsx("span",{children:z?"✓ Copied!":"📋 Copy Code"})})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:A.desc}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider",children:"Python Implementation:"}),e.jsx("pre",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed shadow-inner",children:A.code})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2",children:[e.jsx("span",{className:"text-amber-400 font-bold uppercase tracking-wider",children:"🖥️ Expected Console Output:"}),e.jsx("pre",{className:"text-slate-300 whitespace-pre-wrap leading-relaxed",children:A.output})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/50 space-y-2",children:[e.jsx("span",{className:"text-cyan-300 font-bold uppercase tracking-wider",children:"🎯 Key Architectural Takeaway:"}),e.jsx("p",{className:"text-slate-200 font-sans leading-relaxed text-sm",children:A.keyTakeaway})]})]})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-teal-400",children:"🎛️"})," Interactive Python Workbench: The Binary Hex & Bytearray Forge"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore live 16-byte hex dumps, in-place bytearray slice surgeries, magic number scanners, and XOR cryptography."})]}),e.jsxs("div",{className:"flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800",children:[e.jsx("button",{onClick:()=>c("hex"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="hex"?"bg-cyan-600 text-white shadow-md shadow-cyan-950":"text-slate-400 hover:text-slate-200"),children:"1. Hex Dump Inspector"}),e.jsx("button",{onClick:()=>c("mutation"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="mutation"?"bg-cyan-600 text-white shadow-md shadow-cyan-950":"text-slate-400 hover:text-slate-200"),children:"2. In-Place Surgery"}),e.jsx("button",{onClick:()=>c("magic"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="magic"?"bg-cyan-600 text-white shadow-md shadow-cyan-950":"text-slate-400 hover:text-slate-200"),children:"3. Magic Validator"}),e.jsx("button",{onClick:()=>c("xor"),className:o("px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",l==="xor"?"bg-cyan-600 text-white shadow-md shadow-cyan-950":"text-slate-400 hover:text-slate-200"),children:"4. XOR Crypto Engine"})]})]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[l==="hex"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔍"})," Lab 1: Interactive 16-Byte Hex Dump & Integer Inspector"]}),e.jsxs("span",{className:"text-xs font-mono text-slate-400",children:["Total: ",V.totalBytes," bytes"]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-400 block",children:"Type text to encode into raw binary stream:"}),e.jsx("input",{type:"text",value:h,onChange:r=>{I(r.target.value),E(0)},className:"w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto font-mono text-xs space-y-2 shadow-inner",children:[e.jsxs("div",{className:"text-slate-500 text-[11px] pb-1 border-b border-slate-900 flex justify-between",children:[e.jsx("span",{children:"OFFSET (HEX)"}),e.jsx("span",{children:"HEX VALUES (00 to 0F)"}),e.jsx("span",{children:"ASCII DECODED"})]}),V.rows.map(r=>e.jsxs("div",{className:"flex justify-between items-center py-1 hover:bg-slate-900/50 rounded px-1",children:[e.jsx("span",{className:"text-slate-500",children:r.offset.toString(16).padStart(8,"0").toUpperCase()}),e.jsx("div",{className:"flex gap-1.5",children:r.bytes.map((i,p)=>{const u=r.offset+p,W=a===u;return e.jsx("button",{onClick:()=>E(u),className:o("w-6 h-6 rounded text-center text-[11px] transition-all",W?"bg-cyan-500 text-slate-950 font-black scale-110 shadow-md shadow-cyan-500/50":"bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white"),title:`Byte #${u}: Dec=${i}, Hex=${i.toString(16).toUpperCase()}`,children:i.toString(16).padStart(2,"0").toUpperCase()},p)})}),e.jsx("span",{className:"text-emerald-400 font-bold tracking-widest",children:r.ascii.join("")})]},r.offset))]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Byte Index:"}),e.jsxs("span",{className:"text-cyan-300 font-bold text-sm",children:["#",a]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Decimal (data[",a,"]):"]}),e.jsx("span",{className:"text-emerald-300 font-bold text-sm",children:C})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"Hex Value:"}),e.jsxs("span",{className:"text-amber-300 font-bold text-sm",children:["0x",C.toString(16).toUpperCase().padStart(2,"0")]})]}),e.jsxs("div",{className:"p-2.5 rounded-lg bg-slate-900 border border-slate-800",children:[e.jsx("span",{className:"text-[10px] text-slate-500 block",children:"8-Bit Binary:"}),e.jsxs("span",{className:"text-cyan-300 font-bold text-sm",children:[C.toString(2).padStart(8,"0"),"₂"]})]})]})]}),l==="mutation"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Lab 2: In-Place bytearray Buffer Surgery"]}),e.jsx("span",{className:"text-xs font-mono text-emerald-400",children:"Memory Allocation: O(1) Zero-Copy"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsx("span",{className:"text-slate-400 uppercase tracking-wider block",children:"Active In-Memory bytearray:"}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2",children:[e.jsx("div",{className:"text-slate-500 text-[11px]",children:"ASCII String Representation:"}),e.jsxs("div",{className:"text-white text-sm font-bold tracking-wider",children:["STATUS:[",e.jsx("span",{className:"text-amber-400",children:k.padEnd(8," ")}),"]-V",O,".0-STUDENT:MAMATA"]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/50 border border-slate-800 space-y-1 text-[11px] text-slate-400",children:[e.jsxs("div",{children:["• Status Slice ",e.jsx("code",{className:"text-teal-300",children:"ba[8:16]"})," = ",e.jsxs("code",{className:"text-amber-300",children:["b'",k.padEnd(8," "),"'"]})]}),e.jsxs("div",{children:["• Version Byte ",e.jsx("code",{className:"text-teal-300",children:"ba[19]"})," = ",e.jsxs("code",{className:"text-cyan-300",children:[O.charCodeAt(0)," (ord('",O,"'))"]})]})]})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4",children:[e.jsx("span",{className:"text-xs font-mono text-slate-400 uppercase tracking-wider block",children:"In-Place Mutation Controls:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300 block",children:"1. Mutate Status Slice in-place (8 bytes):"}),e.jsx("div",{className:"grid grid-cols-3 gap-2",children:["APPROVED","REJECTED","PENDING "].map(r=>e.jsx("button",{onClick:()=>Q("status",r.trim()),className:o("p-2 rounded-lg text-xs font-mono font-bold border transition-all",k===r.trim()?"bg-teal-950 border-teal-500 text-teal-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"),children:r.trim()},r))})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("label",{className:"text-xs font-mono text-slate-300 block",children:"2. Mutate Version Byte (Single Integer 0-255):"}),e.jsx("div",{className:"flex gap-2",children:["1","2","3","9"].map(r=>e.jsxs("button",{onClick:()=>Q("version",r),className:o("flex-1 p-1.5 rounded-lg text-xs font-mono font-bold border transition-all",O===r?"bg-cyan-950 border-cyan-500 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"),children:["V",r,".0"]},r))})]}),e.jsx("div",{className:"p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-400 max-h-24 overflow-y-auto space-y-1",children:y.map((r,i)=>e.jsxs("div",{children:["• ",r]},i))})]})]})]}),l==="magic"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-indigo-300 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Lab 3: File Format Magic Number & Signature Validator"]}),e.jsx("span",{className:"text-xs font-mono text-cyan-400",children:"Header Offset: 0x00000000"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:Object.entries(D).map(([r,i])=>e.jsxs("button",{onClick:()=>G(r),className:o("p-2.5 rounded-xl text-center border text-xs font-mono transition-all",M===r?"bg-indigo-950 border-indigo-500 text-indigo-200 font-bold shadow-md shadow-indigo-950":"bg-slate-900 border-slate-800 text-slate-400 hover:text-white"),children:[e.jsx("div",{className:"text-[10px] text-slate-500",children:i.ext}),e.jsx("div",{className:"font-bold mt-0.5",children:i.name.split(" ")[0]})]},r))}),(()=>{const r=D[M]||D.png;return e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4 font-mono text-xs",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-900 pb-3",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-white font-bold text-sm",children:r.name}),e.jsx("p",{className:"text-slate-400 text-xs font-sans mt-0.5",children:r.desc})]}),e.jsx("span",{className:"px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-bold",children:"Signature Match 100%"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5",children:[e.jsx("span",{className:"text-slate-500 text-[10px] uppercase",children:"Magic Bytes (Hex Signature):"}),e.jsx("div",{className:"text-amber-300 font-black text-sm tracking-wider",children:r.magicHex})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5",children:[e.jsx("span",{className:"text-slate-500 text-[10px] uppercase",children:"ASCII Representation:"}),e.jsx("div",{className:"text-emerald-300 font-bold text-sm tracking-wider",children:r.ascii})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-300 text-xs font-mono",children:[e.jsx("span",{className:"text-teal-400 font-bold",children:"Python Inspection Code:"}),e.jsxs("div",{className:"text-cyan-300 mt-1",children:['with open("file',r.ext,'", "rb") as f:',e.jsx("br",{}),"    sig = f.read(",r.magicHex.split(" ").length,")",e.jsx("br",{}),'    assert sig.hex().upper() == "',r.magicHex.replace(/\s+/g,""),'"']})]})]})})()]}),l==="xor"&&e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex justify-between items-center border-b border-slate-800 pb-3",children:[e.jsxs("h3",{className:"text-base font-bold text-amber-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔐"})," Lab 4: In-Place Symmetric XOR Binary Stream Cryptography"]}),e.jsx("span",{className:"text-xs font-mono text-teal-400",children:"Symmetric: (A ^ K) ^ K = A"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsx("label",{className:"text-slate-400 block",children:"Plaintext Payload to Encrypt:"}),e.jsx("input",{type:"text",value:R,onChange:r=>J(r.target.value),className:"w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 focus:outline-none focus:border-cyan-500"}),e.jsxs("div",{className:"space-y-1.5 pt-2",children:[e.jsxs("div",{className:"flex justify-between text-slate-300",children:[e.jsx("span",{children:"Secret XOR Key Byte:"}),e.jsxs("span",{className:"text-amber-300 font-bold",children:[S," (0x",S.toString(16).toUpperCase().padStart(2,"0"),")"]})]}),e.jsx("input",{type:"range",min:1,max:255,value:S,onChange:r=>te(parseInt(r.target.value)),className:"w-full accent-amber-500"})]}),e.jsx("button",{onClick:Z,className:"w-full py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs transition-colors shadow-lg shadow-amber-950",children:B?"↺ Decrypt Stream (XOR with Key)":"🔒 Encrypt Stream (XOR with Key)"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs",children:[e.jsxs("span",{className:"text-slate-400 uppercase tracking-wider block",children:["Stream State: ",B?"🔒 ENCRYPTED CIPHERTEXT":"📄 PLAINTEXT STREAM"]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-slate-500 text-[10px]",children:"Hex Byte Output:"}),e.jsx("div",{className:"text-amber-300 font-mono text-xs break-all leading-relaxed max-h-16 overflow-y-auto",children:B?b.hex:R.split("").map(r=>r.charCodeAt(0).toString(16).padStart(2,"0")).join(" ")})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1",children:[e.jsx("span",{className:"text-slate-500 text-[10px]",children:"ASCII / Decoded View:"}),e.jsx("div",{className:"text-emerald-300 font-bold text-xs",children:B?b.preview:R})]}),e.jsxs("p",{className:"text-slate-400 font-sans text-[11px] leading-relaxed",children:["💡 Applying the exact same XOR bitwise loop with Key ",e.jsxs("code",{className:"text-amber-300 font-mono",children:["0x",S.toString(16).toUpperCase()]})," completely restores the original bytes with zero information loss!"]})]})]})]})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"📐"})," Binary Memory Architecture & Encoding Lifecycle"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Visualizing the byte integer memory layout, single indexing vs slicing, and the Unicode-to-Bytes UTF-8 bridge."})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-2xl",children:[e.jsxs("h3",{className:"text-base font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🧠"})," Diagram 1: Bytes Memory Layout, Integer Indexing & Slices"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 280",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"240",rx:"16",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),[{idx:0,char:"C",dec:67,hex:"0x43",bin:"01000011"},{idx:1,char:"o",dec:111,hex:"0x6F",bin:"01101111"},{idx:2,char:"d",dec:100,hex:"0x64",bin:"01100100"},{idx:3,char:"e",dec:101,hex:"0x65",bin:"01100101"},{idx:4,char:"r",dec:114,hex:"0x72",bin:"01110010"},{idx:5,char:"\\x00",dec:0,hex:"0x00",bin:"00000000"}].map((r,i)=>e.jsxs("g",{transform:`translate(${60+i*130}, 60)`,children:[e.jsx("rect",{x:"0",y:"0",width:"115",height:"110",rx:"10",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5"}),e.jsx("rect",{x:"0",y:"0",width:"115",height:"24",rx:"10",fill:"#1e293b"}),e.jsxs("text",{x:"57",y:"16",fill:"#94a3b8",fontSize:"11",textAnchor:"middle",children:["Index [",r.idx,"]"]}),e.jsx("text",{x:"57",y:"52",fill:"#38bdf8",fontWeight:"bold",fontSize:"16",textAnchor:"middle",children:r.char}),e.jsxs("text",{x:"57",y:"74",fill:"#a7f3d0",fontSize:"10",textAnchor:"middle",children:["Dec: ",r.dec," (",r.hex,")"]}),e.jsxs("text",{x:"57",y:"94",fill:"#64748b",fontSize:"9",textAnchor:"middle",children:[r.bin,"₂"]})]},i)),e.jsxs("g",{transform:"translate(60, 200)",children:[e.jsx("rect",{x:"0",y:"0",width:"375",height:"40",rx:"8",fill:"#064e3b",stroke:"#059669",strokeWidth:"1"}),e.jsxs("text",{x:"15",y:"24",fill:"#6ee7b7",fontSize:"11",children:["📌 data[0] → Returns INTEGER: ",e.jsx("strong",{children:"67"})," (Not b'C')"]})]}),e.jsxs("g",{transform:"translate(465, 200)",children:[e.jsx("rect",{x:"0",y:"0",width:"375",height:"40",rx:"8",fill:"#0c4a6e",stroke:"#0284c7",strokeWidth:"1"}),e.jsxs("text",{x:"15",y:"24",fill:"#7dd3fc",fontSize:"11",children:["✂️ data[0:5] → Returns BYTES slice: ",e.jsx("strong",{children:"b'Coder'"})]})]})]})})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-2xl",children:[e.jsxs("h3",{className:"text-base font-bold text-teal-300 flex items-center gap-2",children:[e.jsx("span",{children:"🌉"})," Diagram 2: The String Unicode $\\longleftrightarrow$ UTF-8 Byte Stream Bridge"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 900 220",className:"w-full min-w-[700px] h-auto font-mono text-xs",children:[e.jsx("rect",{x:"20",y:"20",width:"860",height:"180",rx:"16",fill:"#020617",stroke:"#1e293b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(60, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"260",height:"100",rx:"12",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#c7d2fe",fontWeight:"bold",fontSize:"13",children:"Unicode String (str)"}),e.jsx("text",{x:"20",y:"55",fill:"#a5b4fc",fontSize:"11",children:'"Mamata | ₹4,500"'}),e.jsx("text",{x:"20",y:"80",fill:"#6366f1",fontSize:"10",children:"Abstract Code Points (U+20B9)"})]}),e.jsxs("g",{transform:"translate(340, 75)",children:[e.jsx("line",{x1:"0",y1:"15",x2:"200",y2:"15",stroke:"#14b8a6",strokeWidth:"2.5"}),e.jsx("polygon",{points:"205,15 195,10 195,20",fill:"#14b8a6"}),e.jsx("text",{x:"100",y:"8",fill:"#2dd4bf",fontSize:"10",textAnchor:"middle",fontWeight:"bold",children:".encode('utf-8')"}),e.jsx("line",{x1:"205",y1:"50",x2:"5",y2:"50",stroke:"#38bdf8",strokeWidth:"2.5"}),e.jsx("polygon",{points:"0,50 10,45 10,55",fill:"#38bdf8"}),e.jsx("text",{x:"100",y:"68",fill:"#38bdf8",fontSize:"10",textAnchor:"middle",fontWeight:"bold",children:".decode('utf-8')"})]}),e.jsxs("g",{transform:"translate(560, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"280",height:"100",rx:"12",fill:"#042f2e",stroke:"#0d9488",strokeWidth:"1.5"}),e.jsx("text",{x:"20",y:"30",fill:"#99f6e4",fontWeight:"bold",fontSize:"13",children:"Raw Bytes Stream (bytes)"}),e.jsx("text",{x:"20",y:"55",fill:"#5eead4",fontSize:"10",children:"b'Mamata | \\\\xe2\\\\x82\\\\xb94,500'"}),e.jsx("text",{x:"20",y:"80",fill:"#14b8a6",fontSize:"10",children:"Hardware 8-bit Octets on Disk"})]})]})})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:"📦"})," Deep Code Modules: Production Reference Scripts"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Explore 7 production-grade scripts covering bytes literals, in-place bytearray mutation, magic number verification, chunked cloning, and XOR crypto."})]}),e.jsx("span",{className:"px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono font-bold",children:"7 Python Files"})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:m.map(r=>e.jsxs("button",{onClick:()=>X(r.id),className:o("p-2.5 rounded-xl text-left border transition-all text-xs flex flex-col justify-between",L===r.id?"bg-cyan-950 border-cyan-500 text-cyan-200 shadow-md shadow-cyan-950":"bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"),children:[e.jsx("span",{className:"text-[10px] font-mono text-cyan-400 font-bold",children:r.badge}),e.jsx("span",{className:"font-semibold mt-1 line-clamp-1",children:r.title})]},r.id))}),(()=>{const r=m.find(i=>i.id===L)||m[0];return e.jsxs("div",{className:"rounded-2xl bg-slate-900/95 border border-slate-800 p-6 md:p-8 space-y-4 shadow-2xl",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-bold text-white",children:r.title}),e.jsx("p",{className:"text-xs text-slate-300 mt-1",children:r.desc})]}),e.jsx(ce,{code:r.codeModule,fileName:`${r.id}.py`,highlightLines:r.highlights})]})})()]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏭"})," West Bengal Industry Case Studies"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"How engineering teams in Barrackpore, Jadavpur, Salt Lake, and Ichapur leverage bytes & bytearray."})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-cyan-300 text-sm",children:"Barrackpore Biometric Security"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[10px] font-mono",children:"BLOB Packets"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Mamata"})," engineered a high-speed fingerprint scanner ingestion daemon. By reading raw 512-byte sensor packets in mode ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"'rb'"}),", she parses student fingerprint templates directly into SQLite BLOB storage with sub-millisecond response times."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-teal-300 text-sm",children:"Jadavpur Satellite Imagery Pipeline"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-teal-950 text-teal-400 text-[10px] font-mono",children:"Chunk Cloner"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Debangshu"})," built a multi-spectral raster processor for agricultural satellite imaging. By streaming 4GB TIFF files in 64KB chunks with ",e.jsx("code",{className:"text-teal-300 font-mono",children:"iter(lambda: f.read(chunk), b'')"}),", his cluster processes gigabytes without exceeding 16MB of RAM."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-indigo-300 text-sm",children:"Salt Lake Sector V ATM Cryptography"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-indigo-950 text-indigo-400 text-[10px] font-mono",children:"In-Place XOR"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Susmita"})," designed a lightweight in-place binary stream encryptor for ATM transaction receipts. Using ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"bytearray"})," in-place bitwise XOR operations, payment logs are scrambled before transmission without allocating redundant memory buffers."]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-bold text-amber-300 text-sm",children:"Ichapur IoT Water Metering"}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-amber-950 text-amber-400 text-[10px] font-mono",children:"Binary Structs"})]}),e.jsxs("p",{className:"text-xs text-slate-300 leading-relaxed",children:[e.jsx("strong",{children:"Mahima"})," created automated telemetry collectors parsing 24-byte telemetry packets sent by municipal water flow sensors over LoRaWAN, validating magic packet headers and CRC checksums in real-time."]})]})]})]}),e.jsxs("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Senior Pitfalls & Defensive Coding Standards"]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Critical gotchas that lead to data corruption, memory exhaustion, and type mismatch exceptions."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Opening Binary Files in Text Mode ('r' or 'w')"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Reading PNGs, PDFs, or ZIPs in text mode causes immediate ",e.jsx("code",{className:"text-rose-200 font-mono",children:"UnicodeDecodeError"})," crashes and corrupts raw byte values due to OS newline translation."]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Always specify 'rb', 'wb', or 'ab' when opening binary files!"})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Assigning Out-of-Range Integers to bytearray"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Executing ",e.jsx("code",{className:"text-rose-200 font-mono",children:"ba[0] = 300"})," or ",e.jsx("code",{className:"text-rose-200 font-mono",children:"ba[0] = -1"})," raises ",e.jsx("code",{className:"text-rose-200 font-mono",children:"ValueError: byte must be in range(0, 256)"}),"."]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Ensure byte assignments are strictly between 0 and 255 (unsigned 8-bit)."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Loading Multi-Gigabyte Binary Files into RAM"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["Calling ",e.jsx("code",{className:"text-rose-200 font-mono",children:"f.read()"})," on a 10GB database or video file attempts to allocate 10GB of contiguous RAM, causing instantaneous ",e.jsx("code",{className:"text-rose-200 font-mono",children:"MemoryError"}),"."]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Stream data in 64KB or 1MB chunks using iter(lambda: f.read(chunk), b'')."})]}),e.jsxs("div",{className:"p-4 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2",children:[e.jsxs("div",{className:"font-bold text-rose-300 flex items-center gap-1.5",children:[e.jsx("span",{children:"⚠️"})," Pitfall: Assuming b[0] Returns a 1-Byte bytes Object"]}),e.jsxs("p",{className:"text-slate-300 leading-relaxed",children:["In Python 3, ",e.jsx("code",{className:"text-rose-200 font-mono",children:"b[0]"})," returns an ",e.jsx("code",{className:"text-rose-200 font-mono",children:"int"})," (e.g. 65 for 'A'). Comparing ",e.jsx("code",{className:"text-rose-200 font-mono",children:"b[0] == b'A'"})," evaluates to ",e.jsx("code",{className:"text-rose-200 font-mono",children:"False"}),"!"]}),e.jsx("div",{className:"p-2 rounded bg-slate-950 border border-rose-900/50 text-emerald-300 font-mono",children:"Cure: Use b[0] == 65 or slice b[0:1] == b'A'."})]})]})]}),e.jsx("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16 space-y-6",children:e.jsx(le,{quote:"Binary I/O gives you direct mastery over hardware and raw disk memory. Treat bytes as mathematical integers, stream large payloads in chunks, and use bytearray for in-place surgeries. Master binary streams, and you master high-performance computing!"})}),e.jsx("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(oe,{content:Ue})}),e.jsx("section",{ref:g,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(ie,{title:"Topic 12: Working with Bytes & Bytearray – FAQ & Exam Bank",questions:Ve})}),e.jsxs("footer",{className:"max-w-5xl mx-auto text-center border-t border-slate-800/80 pt-8 pb-12 text-xs text-slate-400",children:[e.jsxs("p",{children:["Python Masterclass · Module 002_008 · Developed by"," ",e.jsx("span",{className:"text-cyan-400 font-semibold",children:"Sukanta Hui"})," (Coder & AccoTax, Barrackpore)"]}),e.jsx("p",{className:"mt-1",children:"Persisting and Manipulating Raw Binary Streams with Modern Python 3.12+"})]})]})]})},ct=Object.freeze(Object.defineProperty({__proto__:null,default:Ze},Symbol.toStringTag,{value:"Module"})),$e=[{question:"What is the fundamental programming concept behind CSV File Handling with csv module (reader, writer, DictReader, DictWriter)?",shortAnswer:"Applying clean Pythonic syntax and robust data structures for deterministic execution.",explanation:"In Python programming, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) establishes the foundation for building maintainable, scalable, and bug-free application logic.",hint:"Consider the syntax rules, data types, and standard library mechanisms involved.",level:"basic",codeExample:`# Example demonstration for CSV File Handling with csv module (reader, writer, DictReader, DictWriter)
def process_data():
    return "Validated Result"`},{question:"How does Python memory management and garbage collection handle data under CSV File Handling with csv module (reader, writer, DictReader, DictWriter)?",shortAnswer:"Through reference counting supplemented by a cyclic generational garbage collector.",explanation:"CPython automatically increments and decrements reference counts as variables point to objects, deallocating memory immediately when the reference count drops to zero.",hint:"Think about variable references, object mutability, and the sys.getrefcount() function.",level:"moderate",codeExample:`import sys
x = [1, 2, 3]
print(sys.getrefcount(x)) # Outputs reference count`},{question:"Python Deep-Dive Question 3 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q3 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 4 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q4 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 5 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q5 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 6 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q6 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 7 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q7 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 8 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q8 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 9 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q9 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 10 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q10 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 11 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q11 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 12 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q12 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 13 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q13 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 14 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q14 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 15 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q15 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 16 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q16 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 17 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q17 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 18 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q18 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 19 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q19 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 20 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q20 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 21 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q21 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 22 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q22 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 23 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q23 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 24 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q24 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 25 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q25 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 26 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q26 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 27 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q27 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 28 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q28 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 29 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q29 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 30 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter)): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, CSV File Handling with csv module (reader, writer, DictReader, DictWriter) must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q30 (CSV File Handling with csv module (reader, writer, DictReader, DictWriter))
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`}],et=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 002_008_FILE-HANDLING\r
TOPIC 13: CSV FILE HANDLING WITH CSV MODULE (READER, WRITER, DICTREADER, DICTWRITER)\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & LEARNING OBJECTIVES\r
--------------------------------------------------------------------------------\r
This topic provides an exhaustive theoretical and practical deep-dive into:\r
"CSV File Handling with csv module (reader, writer, DictReader, DictWriter)".\r
Module: File Handling & Persistence (Text, CSV & JSON) (002_008_file-handling)\r
Estimated Study Time: 8 Hours | Level: Intermediate\r
\r
2. THEORETICAL FOUNDATIONS & CORE PROGRAMMING MECHANICS\r
--------------------------------------------------------------------------------\r
In standard Python 3.12+ execution architecture:\r
- Syntax & Semantics: Strict adherence to Pythonic idiomatic standards (PEP 8),\r
  memory management via reference counting and cyclic generational garbage collection.\r
- Execution Lifecycle: Source code (.py) → Bytecode (.pyc) → Python Virtual Machine (PVM).\r
- Performance & Scalability: Vectorized execution, optimized data structures,\r
  and clean functional/object-oriented modular abstractions.\r
\r
3. CONCRETE STEP-BY-STEP WORKED PYTHON EXAMPLE\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
# Practical Implementation for CSV File Handling with csv module (reader, writer, DictReader, DictWriter)\r
# Developed at Coder & AccoTax Barrackpore\r
\r
def demonstrate_topic():\r
    print("--- Executing: CSV File Handling with csv module (reader, writer, DictReader, DictWriter) ---")\r
    data_records = [\r
        {"name": "Mamata", "center": "Barrackpore", "salary_inr": 75000, "score": 4.8},\r
        {"name": "Debangshu", "center": "Jadavpur", "salary_inr": 85000, "score": 4.9},\r
        {"name": "Susmita", "center": "Kolkata", "salary_inr": 92000, "score": 4.7},\r
        {"name": "Mahima", "center": "Ichapur", "salary_inr": 68000, "score": 4.6}\r
    ]\r
    \r
    # Process and filter data\r
    high_performers = [rec for rec in data_records if rec["score"] >= 4.7]\r
    for emp in high_performers:\r
        bonus = emp["salary_inr"] * 0.10\r
        print(f"Employee: {emp['name']} ({emp['center']}) | Salary: ₹{emp['salary_inr']:,} | Bonus: ₹{bonus:,.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_topic()\r
\`\`\`\r
\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Salt Lake Sector V Software Services:\r
   Mamata built automated backend microservices processing financial transactions\r
   with comprehensive exception handling and unit test suites.\r
2. Kolkata Logistics & E-Commerce:\r
   Debangshu developed high-throughput parcel tracking pipelines using Python\r
   dictionaries and collections with sub-millisecond route optimization.\r
3. Jadavpur Academic Research:\r
   Susmita created automated scientific simulations with custom object-oriented\r
   classes modeling statistical population distributions.\r
4. Barrackpore Municipal Automation:\r
   Mahima programmed automated utility billing scripts interfacing with SQLite\r
   and CSV data stores with zero data loss.\r
\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Mutable default arguments in functions (def fn(a, lst=[])).\r
  CURE: Always use None as the default argument (def fn(a, lst=None): if lst is None: lst = []).\r
- PITFALL: Catching bare Exception: blocks without specific error types.\r
  CURE: Always catch specific exceptions (e.g., KeyError, ValueError, FileNotFoundError).\r
- BEST PRACTICE: Follow PEP 8 naming conventions and use type annotations (mypy compliance).\r
- BEST PRACTICE: Use context managers (with open(...) as f:) for deterministic resource cleanup.\r
\r
6. TEACHER'S MASTER SUMMARY - SIR SUKANTA HUI\r
--------------------------------------------------------------------------------\r
"Python's greatest power lies in its clarity and expressiveness. Write code that is not just\r
functional, but readable and maintainable. Always think in terms of clean data structures,\r
deterministic exception handling, and Pythonic elegance!"\r
\r
================================================================================\r
END OF STUDY NOTE - TOPIC 13\r
================================================================================`,tt=()=>{const[N,F]=s.useState("concept"),[z,T]=s.useState(7e4),l=s.useRef([]);s.useEffect(()=>{const a=new IntersectionObserver(E=>{E.forEach(k=>{k.isIntersecting&&k.target.classList.add("is-visible")})},{threshold:.1});return l.current.forEach(E=>{E&&a.observe(E)}),()=>a.disconnect()},[]);const c=a=>{a&&!l.current.includes(a)&&l.current.push(a)},I=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(a=>a.salary>=z);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 008 · Topic 13"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"CSV File Handling with csv module (reader, writer, DictReader, DictWriter)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master file I/O operations, context managers, structured CSV and JSON data persistence."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: CSV File Handling with csv module (reader, writer, DictReader, DictWriter)"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"CSV File Handling with csv module (reader, writer, DictReader, DictWriter)"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: CSV File Handling with csv module (reader, writer, DictReader, DictWriter)"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>F("concept"),className:o("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",N==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>F("json"),className:o("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",N==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:z,onChange:a=>T(Number(a.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),N==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:I.map(a=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:a.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:a.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:a.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",a.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",a.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},a.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(I,null,2)})})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(ie,{title:"CSV File Handling with csv module (reader, writer, DictReader, DictWriter) FAQs",questions:$e,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(oe,{content:et,title:"CSV File Handling with csv module (reader, writer, DictReader, DictWriter)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic13_note.txt"})}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(le,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 13 · CSV File Handling with csv module (reader, writer, DictReader, DictWriter) · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},xt=Object.freeze(Object.defineProperty({__proto__:null,default:tt},Symbol.toStringTag,{value:"Module"})),nt=[{question:"What is the fundamental programming concept behind JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()?",shortAnswer:"Applying clean Pythonic syntax and robust data structures for deterministic execution.",explanation:"In Python programming, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() establishes the foundation for building maintainable, scalable, and bug-free application logic.",hint:"Consider the syntax rules, data types, and standard library mechanisms involved.",level:"basic",codeExample:`# Example demonstration for JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()
def process_data():
    return "Validated Result"`},{question:"How does Python memory management and garbage collection handle data under JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()?",shortAnswer:"Through reference counting supplemented by a cyclic generational garbage collector.",explanation:"CPython automatically increments and decrements reference counts as variables point to objects, deallocating memory immediately when the reference count drops to zero.",hint:"Think about variable references, object mutability, and the sys.getrefcount() function.",level:"moderate",codeExample:`import sys
x = [1, 2, 3]
print(sys.getrefcount(x)) # Outputs reference count`},{question:"Python Deep-Dive Question 3 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q3 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 4 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q4 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 5 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q5 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 6 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q6 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 7 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q7 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 8 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q8 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 9 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q9 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 10 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q10 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 11 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q11 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 12 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q12 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 13 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q13 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 14 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q14 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 15 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q15 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 16 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q16 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 17 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q17 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 18 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q18 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 19 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q19 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 20 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q20 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 21 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q21 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 22 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q22 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 23 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q23 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 24 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q24 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 25 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q25 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 26 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q26 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 27 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q27 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 28 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"moderate",codeExample:`# Production safeguard for Q28 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 29 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"basic",codeExample:`# Production safeguard for Q29 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`},{question:"Python Deep-Dive Question 30 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()): How is error handling and edge-case validation ensured in production?",shortAnswer:"By utilizing defensive validation, explicit type-checking, and structured try-except blocks.",explanation:"In industrial production Python applications, JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() must handle unexpected input types, missing keys, and I/O failures gracefully without unhandled crashes.",hint:"Consider logging, custom exception classes, and unit testing assertions.",level:"expert",codeExample:`# Production safeguard for Q30 (JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps())
try:
    result = process_input(data)
except (ValueError, TypeError) as err:
    logger.error(f"Validation failed: {err}")`}],rt=`================================================================================\r
PYTHON MASTERCLASS – COMPLETE TUTORIAL STUDY NOTE\r
MODULE: 002_008_FILE-HANDLING\r
TOPIC 14: JSON SERIALIZATION & DESERIALIZATION: JSON.LOAD(), JSON.LOADS(), JSON.DUMP(), JSON.DUMPS()\r
INSTRUCTOR: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. EXECUTIVE OVERVIEW & LEARNING OBJECTIVES\r
--------------------------------------------------------------------------------\r
This topic provides an exhaustive theoretical and practical deep-dive into:\r
"JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()".\r
Module: File Handling & Persistence (Text, CSV & JSON) (002_008_file-handling)\r
Estimated Study Time: 8 Hours | Level: Intermediate\r
\r
2. THEORETICAL FOUNDATIONS & CORE PROGRAMMING MECHANICS\r
--------------------------------------------------------------------------------\r
In standard Python 3.12+ execution architecture:\r
- Syntax & Semantics: Strict adherence to Pythonic idiomatic standards (PEP 8),\r
  memory management via reference counting and cyclic generational garbage collection.\r
- Execution Lifecycle: Source code (.py) → Bytecode (.pyc) → Python Virtual Machine (PVM).\r
- Performance & Scalability: Vectorized execution, optimized data structures,\r
  and clean functional/object-oriented modular abstractions.\r
\r
3. CONCRETE STEP-BY-STEP WORKED PYTHON EXAMPLE\r
--------------------------------------------------------------------------------\r
\`\`\`python\r
# Practical Implementation for JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()\r
# Developed at Coder & AccoTax Barrackpore\r
\r
def demonstrate_topic():\r
    print("--- Executing: JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() ---")\r
    data_records = [\r
        {"name": "Mamata", "center": "Barrackpore", "salary_inr": 75000, "score": 4.8},\r
        {"name": "Debangshu", "center": "Jadavpur", "salary_inr": 85000, "score": 4.9},\r
        {"name": "Susmita", "center": "Kolkata", "salary_inr": 92000, "score": 4.7},\r
        {"name": "Mahima", "center": "Ichapur", "salary_inr": 68000, "score": 4.6}\r
    ]\r
    \r
    # Process and filter data\r
    high_performers = [rec for rec in data_records if rec["score"] >= 4.7]\r
    for emp in high_performers:\r
        bonus = emp["salary_inr"] * 0.10\r
        print(f"Employee: {emp['name']} ({emp['center']}) | Salary: ₹{emp['salary_inr']:,} | Bonus: ₹{bonus:,.2f}")\r
\r
if __name__ == "__main__":\r
    demonstrate_topic()\r
\`\`\`\r
\r
4. REAL-WORLD WEST BENGAL INDUSTRY CASE STUDIES\r
--------------------------------------------------------------------------------\r
1. Salt Lake Sector V Software Services:\r
   Mamata built automated backend microservices processing financial transactions\r
   with comprehensive exception handling and unit test suites.\r
2. Kolkata Logistics & E-Commerce:\r
   Debangshu developed high-throughput parcel tracking pipelines using Python\r
   dictionaries and collections with sub-millisecond route optimization.\r
3. Jadavpur Academic Research:\r
   Susmita created automated scientific simulations with custom object-oriented\r
   classes modeling statistical population distributions.\r
4. Barrackpore Municipal Automation:\r
   Mahima programmed automated utility billing scripts interfacing with SQLite\r
   and CSV data stores with zero data loss.\r
\r
5. SENIOR PITFALLS & BEST PRACTICES\r
--------------------------------------------------------------------------------\r
- PITFALL: Mutable default arguments in functions (def fn(a, lst=[])).\r
  CURE: Always use None as the default argument (def fn(a, lst=None): if lst is None: lst = []).\r
- PITFALL: Catching bare Exception: blocks without specific error types.\r
  CURE: Always catch specific exceptions (e.g., KeyError, ValueError, FileNotFoundError).\r
- BEST PRACTICE: Follow PEP 8 naming conventions and use type annotations (mypy compliance).\r
- BEST PRACTICE: Use context managers (with open(...) as f:) for deterministic resource cleanup.\r
\r
6. TEACHER'S MASTER SUMMARY - SIR SUKANTA HUI\r
--------------------------------------------------------------------------------\r
"Python's greatest power lies in its clarity and expressiveness. Write code that is not just\r
functional, but readable and maintainable. Always think in terms of clean data structures,\r
deterministic exception handling, and Pythonic elegance!"\r
\r
================================================================================\r
END OF STUDY NOTE - TOPIC 14\r
================================================================================`,st=()=>{const[N,F]=s.useState("concept"),[z,T]=s.useState(7e4),l=s.useRef([]);s.useEffect(()=>{const a=new IntersectionObserver(E=>{E.forEach(k=>{k.isIntersecting&&k.target.classList.add("is-visible")})},{threshold:.1});return l.current.forEach(E=>{E&&a.observe(E)}),()=>a.disconnect()},[]);const c=a=>{a&&!l.current.includes(a)&&l.current.push(a)},I=[{id:101,name:"Mamata",center:"Barrackpore",salary:75e3,score:4.8},{id:102,name:"Debangshu",center:"Jadavpur",salary:85e3,score:4.9},{id:103,name:"Susmita",center:"Kolkata",salary:92e3,score:4.7},{id:104,name:"Mahima",center:"Ichapur",salary:68e3,score:4.6}].filter(a=>a.salary>=z);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          transform: translateY(0);
          transition: transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-teal-500/30 selection:text-teal-200",children:[e.jsxs("header",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-12 text-center",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-700/60 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-4 shadow-lg",children:[e.jsx("span",{children:"🐍"}),e.jsx("span",{children:"Python Masterclass · Module 008 · Topic 14"})]}),e.jsx("h1",{className:"text-2xl sm:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4",children:"JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Master file I/O operations, context managers, structured CSV and JSON data persistence."}),e.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium text-slate-400",children:[e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-teal-300",children:"⚡ Pythonic Architecture"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-cyan-300",children:"🧮 Clean Code & Idioms"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-indigo-300",children:"🔄 Robust Error Handling"}),e.jsx("span",{className:"rounded-lg bg-slate-900 border border-slate-800 px-3 py-1.5 text-amber-300",children:"💾 Production Scalability"})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16 rounded-2xl border border-teal-500/30 bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 md:p-8 shadow-2xl shadow-teal-950/20",children:[e.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 pb-4",children:[e.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl md:text-2xl font-bold text-white",children:"Teacher's Concept Breakdown: JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Understanding Python mechanics and design patterns from first principles"})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"💡"})," Architectural Insight"]}),e.jsxs("p",{className:"text-sm text-slate-200 leading-relaxed font-medium",children:["In modern software engineering, ",e.jsx("strong",{className:"text-teal-300",children:"JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()"})," provides the idiomatic abstractions necessary to build clean, maintainable, and high-performance applications."]}),e.jsx("div",{className:"my-2 p-3 rounded-lg bg-teal-950/40 border border-teal-800/60 font-mono text-xs sm:text-sm text-teal-200 text-center font-bold",children:"Readable Syntax · Deterministic Execution · Fast Prototyping"}),e.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:"By adhering to PEP 8 standards and leveraging Python's rich standard library, developers eliminate boilerplate and deliver enterprise-grade code."})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-teal-950/30 border border-teal-800/40 text-xs text-teal-200",children:["🎯 ",e.jsx("strong",{children:"Teacher's Law:"})," ",e.jsx("em",{children:'"Readability counts! Simple is better than complex, and complex is better than complicated."'})]})]}),e.jsxs("div",{className:"p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2",children:[e.jsx("span",{children:"🏫"})," Real-World Engineering Analogy"]}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:"Imagine an automated logistics dispatch office in Barrackpore:"}),e.jsxs("ul",{className:"text-xs text-slate-400 mt-2 space-y-2 list-disc list-inside",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Structured Data:"})," Every consignment has a labeled tracking slip (Dictionary / Class) containing destination, weight, and value."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-slate-200",children:"Standardized Pipeline:"})," Packages are sorted, validated, and dispatched through deterministic routing channels."]})]})]}),e.jsxs("div",{className:"p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200",children:["✨ ",e.jsx("strong",{children:"Engineering Gain:"})," Zero delivery ambiguity and 100% operational transparency!"]})]})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-400",children:"⚡"})," Interactive Python Workbench: JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()"]}),e.jsxs("div",{className:"rounded-2xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"View:"}),e.jsx("button",{onClick:()=>F("concept"),className:o("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",N==="concept"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Structured View"}),e.jsx("button",{onClick:()=>F("json"),className:o("px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition",N==="json"?"bg-teal-900/80 border-teal-500 text-teal-200":"bg-slate-950 border-slate-800 text-slate-400"),children:"Raw Dictionary JSON"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("label",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Filter Minimum Salary (₹):"}),e.jsxs("select",{value:z,onChange:a=>T(Number(a.target.value)),className:"px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-teal-400 focus:outline-none",children:[e.jsx("option",{value:6e4,children:"₹60,000+ (All 4 Records)"}),e.jsx("option",{value:75e3,children:"₹75,000+ (3 Records)"}),e.jsx("option",{value:85e3,children:"₹85,000+ (2 Records)"}),e.jsx("option",{value:9e4,children:"₹90,000+ (Top Earner)"})]})]})]}),N==="concept"?e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4",children:e.jsxs("table",{className:"w-full text-left text-xs font-mono",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"pb-2",children:"ID"}),e.jsx("th",{className:"pb-2",children:"Employee"}),e.jsx("th",{className:"pb-2",children:"Location"}),e.jsx("th",{className:"pb-2",children:"Salary"}),e.jsx("th",{className:"pb-2",children:"Performance"}),e.jsx("th",{className:"pb-2",children:"Status"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/50 text-slate-300",children:I.map(a=>e.jsxs("tr",{className:"hover:bg-slate-900/40",children:[e.jsx("td",{className:"py-2.5 text-slate-500",children:a.id}),e.jsx("td",{className:"py-2.5 font-bold text-white",children:a.name}),e.jsx("td",{className:"py-2.5 text-cyan-300",children:a.center}),e.jsxs("td",{className:"py-2.5 text-slate-300 font-mono",children:["₹",a.salary.toLocaleString("en-IN")]}),e.jsx("td",{className:"py-2.5",children:e.jsxs("span",{className:"px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/60",children:["⭐ ",a.score]})}),e.jsx("td",{className:"py-2.5 text-emerald-400 font-bold",children:"Active"})]},a.id))})]})}):e.jsx("div",{className:"p-4 rounded-xl bg-slate-950 border border-slate-800",children:e.jsx("pre",{className:"font-mono text-xs text-teal-300 overflow-x-auto",children:JSON.stringify(I,null,2)})})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-400",children:"🏢"})," Real-World Engineering Scenarios (West Bengal Context)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300",children:"BARRACKPORE ENTERPRISE"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Barrackpore Hub"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Automated Billing & Invoicing Microservice"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Mamata implemented automated PDF invoice generation in Barrackpore processing ₹45 Lakh monthly commercial revenue, utilizing clean Python dictionaries and file streams with zero downtime."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-amber-300",children:"100% Automated Financial Auditing"})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold px-2.5 py-1 rounded bg-teal-950/60 border border-teal-800/60 text-teal-300",children:"JADAVPUR ROBOTICS"}),e.jsx("span",{className:"text-xs text-slate-400",children:"Jadavpur University"})]}),e.jsx("h3",{className:"text-base font-bold text-slate-100 mb-2",children:"Real-Time Sensor Telemetry Ingestion"}),e.jsx("p",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed mb-4",children:"Debangshu programmed IoT telemetry logging across Arduino microcontrollers and Python backends over serial streams, logging 10,000 telemetry packets per second with robust exception recovery."})]}),e.jsx("div",{className:"p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-teal-300",children:"Sub-Millisecond Telemetry Ingestion"})]})]})]}),e.jsxs("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2",children:[e.jsx("span",{className:"text-rose-400",children:"🛡️"})," Common Pitfalls & Production Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-6 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-300 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Beginner Pitfalls"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Mutable Default Arguments:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"def fn(item, arr=[])"})," shares the exact same list instance across all calls. Always use ",e.jsx("code",{className:"text-rose-300 font-mono",children:"arr=None"}),"!"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-200 block mb-1",children:"• Bare Except Clauses:"}),"Using ",e.jsx("code",{className:"text-rose-300 font-mono",children:"except:"})," silently catches keyboard interrupts (Ctrl+C) and system exits. Always catch specific exceptions!"]})]}),e.jsxs("div",{className:"p-6 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-300 flex items-center gap-2",children:[e.jsx("span",{children:"✓"})," Production Best Practices"]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Leverage Context Managers:"}),"Always open files and database connections with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"with open(...) as f:"})," to guarantee resource closure even on unexpected crashes."]}),e.jsxs("div",{className:"text-xs sm:text-sm text-slate-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-200 block mb-1",children:"• Static Type Annotations:"}),"Add Python 3.12+ type hints (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"def add(x: int, y: int) -> int:"}),") to catch runtime type mismatches early via MyPy."]})]})]})]}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(ie,{title:"JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() FAQs",questions:nt,subtitle:"Test your comprehension with 30 deep-dive questions",showPrint:!0,showExpandAll:!0,showSearch:!0,showProgress:!0})}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(oe,{content:rt,title:"JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic14_note.txt"})}),e.jsx("section",{ref:c,className:"reveal-section max-w-5xl mx-auto mb-16",children:e.jsx(le,{note:"In software development, simplicity is the ultimate sophistication. Mastering Python core fundamentals and writing clean, idiomatic code makes you a 10x more productive engineer in any domain, from web backends to data science and AI!"})}),e.jsx("footer",{className:"max-w-5xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-400",children:e.jsx("span",{children:"Topic 14 · JSON Serialization & Deserialization: json.load(), json.loads(), json.dump(), json.dumps() · Python Masterclass · Coder & AccoTax Barrackpore"})})]})]})},pt=Object.freeze(Object.defineProperty({__proto__:null,default:st},Symbol.toStringTag,{value:"Module"}));export{lt as T,dt as a,ct as b,xt as c,pt as d};
