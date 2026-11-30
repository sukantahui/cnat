import{b as a,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as b}from"./FAQTemplate-16IfroqC.js";import{P as S}from"./PlainTextPrint-C6NaUtnE.js";import{A as h,d as q,u as M,an as _,af as N,ab as C,b as v,aD as E,h as F,F as j,a9 as A}from"./vendor-icons-C-6Ij7BC.js";const d=[{setId:1,title:"Set 1: File Modes, open(), close() & Basic Reading Methods",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What is the default mode when opening a file using Python's built-in open() function?
(a) 'w'
(b) 'r'
(c) 'a'
(d) 'rb'`,solution:"(b) 'r'. In Python, open('filename') defaults to read mode ('r') in text format.",markingScheme:"1 Mark for (b) 'r'."},{qNo:2,marks:1,question:"Differentiate between read() and readline() methods of file objects in Python.",solution:"read([n]) reads up to n bytes/characters (or the whole file as a single string if omitted), whereas readline([n]) reads characters up to and including the newline character (\\n) returning a single line as a string.",markingScheme:"1 Mark for clear difference in return value (entire text string vs single line string)."},{qNo:3,marks:1,question:`Which file mode opens a text file for reading and writing without truncating existing content if the file exists?
(a) 'w+'
(b) 'r+'
(c) 'a+'
(d) 'w'`,solution:"(b) 'r+'. 'r+' opens for both reading and writing with the file pointer at the beginning without truncating the file.",markingScheme:"1 Mark for (b) 'r+'."},{qNo:4,marks:1,question:"What happens if you open a non-existent file in 'w' mode versus 'r' mode?",solution:"In 'w' mode, Python creates a new empty file. In 'r' mode, Python raises a FileNotFoundError.",markingScheme:"1 Mark (0.5 for 'w' creates file, 0.5 for 'r' raises FileNotFoundError)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Suppose 'data.txt' contains:
Python 3.12
Computer Science
Find the output of:
f = open('data.txt', 'r')
s1 = f.read(6)
s2 = f.readline()
print(s1)
print(s2.strip())
f.close()`,solution:`f.read(6) reads first 6 characters: 'Python'
f.readline() continues from index 6 to the end of the line: ' 3.12\\n'
Output:
Python
3.12`,markingScheme:"1 Mark for 'Python', 1 Mark for '3.12'."},{qNo:6,marks:2,question:"Why is it best practice to use the 'with' statement when working with file objects in Python?",solution:"The 'with' statement creates a context manager that guarantees the file is properly closed automatically when the execution block exits, even if an exception occurs, preventing resource leaks.",markingScheme:"1 Mark for context management/automatic closure, 1 Mark for exception safety/resource cleanup."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Explain the role of tell() and seek() methods with their parameters in text file navigation.",solution:`1. tell(): Returns the current integer byte position of the file pointer.
2. seek(offset, whence): Moves the file pointer.
- offset: Number of bytes to move.
- whence: Reference point (0 = beginning [default], 1 = current position, 2 = end).
Note: In text mode in Python 3, non-zero offsets are only allowed when whence is 0 (beginning).`,markingScheme:"1 Mark for tell(), 1.5 Marks for seek() and parameters, 0.5 Mark for text mode limitation note."},{qNo:8,marks:3,question:"Write a function count_vowels(filename) that reads a text file and returns the total number of vowels (A, E, I, O, U, case-insensitive) present.",solution:`def count_vowels(filename):
    vowels = set('aeiouAEIOU')
    count = 0
    with open(filename, 'r') as f:
        text = f.read()
        for ch in text:
            if ch in vowels:
                count += 1
    return count`,markingScheme:"1 Mark for file opening with 'with', 1 Mark for iterating and checking vowels, 1 Mark for correct counting and return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete Python program with two user-defined functions:
1. create_log(filename): Accepts 5 lines of user input from the console and writes them to the specified text file.
2. filter_lines(src_file, target_file): Reads 'src_file' and copies only those lines that do NOT start with '#' (ignoring leading whitespace) to 'target_file'.
Display the contents of target_file after execution.`,solution:`def create_log(filename):
    with open(filename, 'w') as f:
        print('Enter 5 lines of log:')
        for _ in range(5):
            line = input()
            f.write(line + '\\n')

def filter_lines(src_file, target_file):
    with open(src_file, 'r') as fin, open(target_file, 'w') as fout:
        for line in fin:
            if not line.strip().startswith('#'):
                fout.write(line)

def main():
    create_log('raw_log.txt')
    filter_lines('raw_log.txt', 'clean_log.txt')
    print('Filtered File Contents:')
    with open('clean_log.txt', 'r') as f:
        print(f.read())`,markingScheme:"2 Marks for create_log() write logic, 2.5 Marks for filter_lines() condition and copy, 1.5 Marks for main driver and file display."}]}]},{setId:2,title:"Set 2: Text File Writing, writelines() & Word Counting",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Does the write() method in Python automatically append a newline ('\\n') character to the written string?",solution:"No. write() writes the exact string passed to it. Newline characters ('\\n') must be explicitly included.",markingScheme:"1 Mark for No with explanation."},{qNo:2,marks:1,question:`What parameter type does writelines() expect?
(a) A single string
(b) An iterable of strings (e.g. list or tuple of strings)
(c) An integer count
(d) A dictionary of keys`,solution:"(b) An iterable of strings. writelines() accepts any sequence/iterable of strings.",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:`Which mode opens a file for appending text while creating the file if it does not already exist?
(a) 'r'
(b) 'w'
(c) 'a'
(d) 'x'`,solution:"(c) 'a'. Append mode writes data to the end of the file and creates the file if it does not exist.",markingScheme:"1 Mark for (c) 'a'."},{qNo:4,marks:1,question:"What is the return value of file.write('Hello') in Python 3?",solution:"It returns the number of characters written (5 in this case).",markingScheme:"1 Mark for number of characters written."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the content of 'out.txt' after running:
lines = ['Alpha', 'Beta', 'Gamma']
with open('out.txt', 'w') as f:
    f.writelines(lines)`,solution:`writelines() does NOT add newlines between elements. All items are concatenated without separators.
File content: AlphaBetaGamma`,markingScheme:"1 Mark for recognizing no automatic newlines, 1 Mark for exact output: AlphaBetaGamma."},{qNo:6,marks:2,question:`Find the error in the following code and write the corrected version:
f = open('notes.txt', 'w')
f.write(100)
f.close()`,solution:`Error: write() argument must be str, not int (TypeError: write() argument must be str, not int).
Correction:
f.write(str(100)) or f.write('100')`,markingScheme:"1 Mark for identifying TypeError (int cannot be written), 1 Mark for str() conversion."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_words(filename) that reads 'filename' and returns the total number of words separated by whitespace.",solution:`def count_words(filename):
    with open(filename, 'r') as f:
        content = f.read()
        words = content.split()
        return len(words)`,markingScheme:"1 Mark for file reading, 1 Mark for split() usage, 1 Mark for returning count."},{qNo:8,marks:3,question:"Write a function count_word_frequency(filename, target_word) that counts how many times 'target_word' appears in a file (case-insensitive).",solution:`def count_word_frequency(filename, target_word):
    count = 0
    target = target_word.lower()
    with open(filename, 'r') as f:
        for line in f:
            words = line.split()
            for w in words:
                if w.strip('.,!?:;"').lower() == target:
                    count += 1
    return count`,markingScheme:"1 Mark for line-by-line reading, 1 Mark for lowercase comparison and punctuation stripping, 1 Mark for counting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A text file named 'story.txt' contains multiple lines of English text. Write a user-defined function stats_story() in Python that displays:
1. Total number of lines
2. Total number of words
3. Total number of characters (including spaces)
4. Total number of lines starting with uppercase 'T' or 't'`,solution:`def stats_story():
    lines_count = 0
    words_count = 0
    chars_count = 0
    t_lines_count = 0
    
    with open('story.txt', 'r') as f:
        for line in f:
            lines_count += 1
            chars_count += len(line)
            words_count += len(line.split())
            if line.strip() and line.strip()[0] in 'Tt':
                t_lines_count += 1
                
    print(f'Total Lines: {lines_count}')
    print(f'Total Words: {words_count}')
    print(f'Total Characters: {chars_count}')
    print(f'Lines starting with T/t: {t_lines_count}')`,markingScheme:"1.5 Marks for lines & chars counting, 1.5 Marks for words counting, 1.5 Marks for 'T/t' line detection, 1.5 Marks for neat output display."}]}]},{setId:3,title:"Set 3: seek(), tell() & Relative File Pointer Traversal",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does seek(0, 0) do to the file pointer?
(a) Moves it to the end of the file
(b) Moves it to the beginning of the file
(c) Keeps it at current position
(d) Closes the file`,solution:"(b) Moves it to the beginning of the file.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"What does tell() return when called immediately after opening a 500-byte file in 'a' mode?",solution:"500 (the end of the file, because append mode places the file pointer at the very end).",markingScheme:"1 Mark for 500 or 'end of file position'."},{qNo:3,marks:1,question:"Why does seek(10, 1) raise an UnsupportedOperation error in Python 3 text mode?",solution:"In Python 3 text mode, seeking relative to the current position (whence=1) or end (whence=2) with non-zero offsets is disallowed due to variable-width character encodings.",markingScheme:"1 Mark for explanation of text mode variable-width encoding restriction."},{qNo:4,marks:1,question:"What is the result of seek(0, 2)?",solution:"Moves the file pointer to the end of the file (0 bytes from whence 2).",markingScheme:"1 Mark for moves pointer to end of file."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Suppose 'sample.txt' has content: 'ABCDEFGH'. Trace output:
with open('sample.txt', 'r') as f:
    print(f.read(3))
    f.seek(1, 0)
    print(f.read(4))
    print(f.tell())`,solution:`1. f.read(3) -> 'ABC'
2. f.seek(1, 0) -> moves pointer to offset 1 ('B')
3. f.read(4) -> 'BCDE'
4. f.tell() -> current byte offset: 5
Output:
ABC
BCDE
5`,markingScheme:"0.5 Mark for ABC, 1 Mark for BCDE, 0.5 Mark for 5."},{qNo:6,marks:2,question:"Explain why flush() is useful when writing data to files in Python.",solution:"Python buffers file writes in memory for I/O efficiency. Calling flush() forces the buffer to immediately write all pending data to physical disk without closing the file.",markingScheme:"1 Mark for memory buffering concept, 1 Mark for forcing disk write without closure."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function display_last_n_lines(filename, n) that prints the last n lines of a text file.",solution:`def display_last_n_lines(filename, n):
    with open(filename, 'r') as f:
        lines = f.readlines()
        last_lines = lines[-n:] if n <= len(lines) else lines
        for line in last_lines:
            print(line, end='')`,markingScheme:"1 Mark for readlines(), 1.5 Marks for negative slicing [-n:], 0.5 Mark for proper display."},{qNo:8,marks:3,question:"Write a function replace_word(filename, old_word, new_word) that replaces all occurrences of old_word with new_word in place.",solution:`def replace_word(filename, old_word, new_word):
    with open(filename, 'r') as f:
        content = f.read()
    content = content.replace(old_word, new_word)
    with open(filename, 'w') as f:
        f.write(content)`,markingScheme:"1 Mark for reading content, 1 Mark for string replacement, 1 Mark for rewriting in 'w' mode."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a program that reads a text file 'exam.txt' and creates two new files:
1. 'upper.txt' containing all lines that begin with an uppercase letter.
2. 'other.txt' containing all remaining lines.
Also print the count of lines written to each file.`,solution:`def split_lines_by_case(source_file):
    upper_count = 0
    other_count = 0
    with open(source_file, 'r') as fin, \\
         open('upper.txt', 'w') as fupper, \\
         open('other.txt', 'w') as fother:
        for line in fin:
            stripped = line.strip()
            if stripped and stripped[0].isupper():
                fupper.write(line)
                upper_count += 1
            else:
                fother.write(line)
                other_count += 1
    print(f'Lines in upper.txt: {upper_count}')
    print(f'Lines in other.txt: {other_count}')`,markingScheme:"2 Marks for proper simultaneous file handles, 2 Marks for isupper() logic on stripped lines, 2 Marks for counting and printing."}]}]},{setId:4,title:"Set 4: Line Filtering, Uppercase/Vowel Detection & Character Counters",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does readline() return when the end of the file (EOF) is reached?
(a) '\\n'
(b) '' (empty string)
(c) None
(d) EOFError`,solution:"(b) '' (empty string). An empty line in a file returns '\\n', but reaching EOF returns ''.",markingScheme:"1 Mark for (b) '' (empty string)."},{qNo:2,marks:1,question:"Which string method removes trailing newline and whitespace characters when reading lines from a text file?",solution:"strip() or rstrip().",markingScheme:"1 Mark for strip() or rstrip()."},{qNo:3,marks:1,question:"State True or False: readlines() reads the entire file into a list of strings, with each line ending in a newline character unless it is the last line without one.",solution:"True.",markingScheme:"1 Mark for True."},{qNo:4,marks:1,question:"What is the advantage of iterating directly over a file object (e.g. for line in f:) instead of using f.readlines()?",solution:"Direct iteration uses a generator/buffer that streams one line at a time into memory, which is memory-efficient for large files.",markingScheme:"1 Mark for memory efficiency / lazy line-by-line reading."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
# assume notes.txt contains: Line1\\nLine2\\nLine3
with open('notes.txt', 'r') as f:
    lines = [l.strip() for l in f if '2' in l]
    print(lines)`,solution:"Output: ['Line2']",markingScheme:"2 Marks for ['Line2']."},{qNo:6,marks:2,question:"Write code to append the string 'END OF REPORT\\n' to an existing file 'report.txt'.",solution:`with open('report.txt', 'a') as f:
    f.write('END OF REPORT\\n')`,markingScheme:"1 Mark for 'a' mode, 1 Mark for write call with newline."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function count_case_chars(filename) that reads a file and displays the count of uppercase, lowercase, and digit characters.",solution:`def count_case_chars(filename):
    upper = lower = digits = 0
    with open(filename, 'r') as f:
        for ch in f.read():
            if ch.isupper(): upper += 1
            elif ch.islower(): lower += 1
            elif ch.isdigit(): digits += 1
    print(f'Upper: {upper}, Lower: {lower}, Digits: {digits}')`,markingScheme:"1 Mark for reading chars, 1.5 Marks for conditional checks, 0.5 Mark for printing."},{qNo:8,marks:3,question:"Write a function copy_non_empty(src, dest) that copies only non-blank lines from src to dest.",solution:`def copy_non_empty(src, dest):
    with open(src, 'r') as fin, open(dest, 'w') as fout:
        for line in fin:
            if line.strip():
                fout.write(line)`,markingScheme:"1 Mark for file opens, 1 Mark for strip() check, 1 Mark for write."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a function display_words_with_len(filename, min_len) in Python that reads 'filename' and displays all words whose length is greater than or equal to min_len, separated by a comma. Also display the total count of such qualifying words.",solution:`def display_words_with_len(filename, min_len):
    qualifying = []
    with open(filename, 'r') as f:
        for line in f:
            words = line.split()
            for w in words:
                clean_w = w.strip('.,!?:;"()[]{}')
                if len(clean_w) >= min_len:
                    qualifying.append(clean_w)
    print(', '.join(qualifying))
    print(f'Total matching words: {len(qualifying)}')`,markingScheme:"2 Marks for word splitting and cleaning, 2 Marks for length check & list accumulation, 2 Marks for formatted output & total count."}]}]},{setId:5,title:"Set 5: Text File Searching, Line Modification & Case Studies",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which mode must be used to open a file for updating (reading and appending)?
(a) 'a+'
(b) 'r+'
(c) 'w+'
(d) 'x+'`,solution:"(a) 'a+'. 'a+' opens for reading and appending without truncating existing data.",markingScheme:"1 Mark for (a) 'a+'."},{qNo:2,marks:1,question:`What is the return type of readlines()?
(a) str
(b) list
(c) tuple
(d) dict`,solution:"(b) list. It returns a list of strings where each string is a line from the file.",markingScheme:"1 Mark for (b) list."},{qNo:3,marks:1,question:"What does the parameter 2 in f.seek(0, 2) represent?",solution:"It represents reference point whence = os.SEEK_END (the end of the file).",markingScheme:"1 Mark for end of file reference."},{qNo:4,marks:1,question:"True or False: If a file opened in 'w' mode is closed and reopened in 'w' mode, previous contents are retained.",solution:"False. Opening in 'w' mode immediately truncates the file to 0 bytes.",markingScheme:"1 Mark for False with truncation explanation."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write Python statements to count how many times the word 'India' appears in 'country.txt'.",solution:`with open('country.txt', 'r') as f:
    count = f.read().split().count('India')
    print('Count:', count)`,markingScheme:"1 Mark for file reading & splitting, 1 Mark for count() invocation."},{qNo:6,marks:2,question:"Explain what happens when f.seek(5) is executed on a text file handle.",solution:"The file pointer is moved to byte offset 5 from the beginning of the file (default whence is 0). Subsequent read/write begins from byte 5.",markingScheme:"1 Mark for offset 5 from beginning, 1 Mark for subsequent I/O position."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function remove_comments(source_file, target_file) that copies lines from source_file to target_file, omitting any line where the first non-space character is '#'.",solution:`def remove_comments(source_file, target_file):
    with open(source_file, 'r') as fin, open(target_file, 'w') as fout:
        for line in fin:
            if not line.lstrip().startswith('#'):
                fout.write(line)`,markingScheme:"1 Mark for file handles, 1.5 Marks for lstrip().startswith('#') check, 0.5 Mark for write."},{qNo:8,marks:3,question:"Write a function hash_display(filename) that reads 'filename' and displays each character separated by '#', excluding spaces.",solution:`def hash_display(filename):
    with open(filename, 'r') as f:
        content = f.read()
        chars = [ch for ch in content if ch != ' ' and ch != '\\n']
        print('#'.join(chars))`,markingScheme:"1 Mark for file reading, 1 Mark for space/newline filtering, 1 Mark for join with '#' display."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python function count_words_ending_with(filename, letter) that:
1. Opens and reads 'filename'.
2. Finds and counts all words that end with the specified letter (case-insensitive).
3. Displays the qualifying words and the count.
4. Handles FileNotFoundError gracefully by displaying a user-friendly error message.`,solution:`def count_words_ending_with(filename, letter):
    target = letter.lower()
    try:
        with open(filename, 'r') as f:
            words = f.read().split()
            matching = [w for w in words if w.strip('.,!?"\\'').lower().endswith(target)]
            print('Matching words:', matching)
            print(f'Count of words ending with \\'{letter}\\': {len(matching)}')
    except FileNotFoundError:
        print(f'Error: File \\'{filename}\\' does not exist!')`,markingScheme:"1.5 Marks for try-except FileNotFoundError handling, 2 Marks for splitting & punctuation cleaning, 1.5 Marks for endswith check, 1 Mark for output."}]}]},{setId:6,title:"Set 6: File Exceptions, Safe File I/O & Line Numbering",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Which built-in exception is raised when trying to open a missing file in 'r' mode?",solution:"FileNotFoundError (subclass of OSError).",markingScheme:"1 Mark for FileNotFoundError."},{qNo:2,marks:1,question:"What does the flush() method do on a file stream?",solution:"Flushes the internal I/O write buffer directly to storage without closing the file.",markingScheme:"1 Mark for clearing write buffer to disk."},{qNo:3,marks:1,question:`What is the result of 'abc\\ndef'.splitlines()?
(a) ['abc\\n', 'def']
(b) ['abc', 'def']
(c) 'abcdef'
(d) ('abc', 'def')`,solution:"(b) ['abc', 'def']. splitlines() breaks on newlines and strips the newline character by default.",markingScheme:"1 Mark for (b)."},{qNo:4,marks:1,question:"State whether file.closed attribute is a boolean variable or a method call.",solution:"file.closed is a read-only boolean attribute (e.g. f.closed returns True/False), not a method.",markingScheme:"1 Mark for boolean attribute."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Trace the output:
f = open('temp.txt', 'w')
f.write('Hello World')
f.close()
print(f.closed)`,solution:`f.closed evaluates to True because f.close() was executed.
Output:
True`,markingScheme:"2 Marks for True with explanation."},{qNo:6,marks:2,question:"Write a safe file opening function that takes a filename and returns the content or None if not found.",solution:`def safe_read(filename):
    try:
        with open(filename, 'r') as f:
            return f.read()
    except FileNotFoundError:
        return None`,markingScheme:"1 Mark for try-except block, 1 Mark for returning content or None."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function add_line_numbers(src_file, dest_file) that copies src_file to dest_file, prefixing each line with its 1-based line number (e.g. '1: First line').",solution:`def add_line_numbers(src_file, dest_file):
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for idx, line in enumerate(fin, start=1):
            fout.write(f'{idx}: {line}')`,markingScheme:"1 Mark for file opens, 1 Mark for enumerate(fin, start=1), 1 Mark for writing formatted line."},{qNo:8,marks:3,question:"Write a function longest_word(filename) that returns the longest word found in a text file.",solution:`def longest_word(filename):
    with open(filename, 'r') as f:
        words = f.read().split()
        clean_words = [w.strip('.,!?;:"()') for w in words]
        return max(clean_words, key=len) if clean_words else ''`,markingScheme:"1 Mark for file read & split, 1 Mark for punctuation cleaning, 1 Mark for max(..., key=len)."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a complete program in Python with two functions:
1. create_diary(): Prompts the user to enter entries repeatedly until they type 'STOP'. Writes each entry with a timestamp prefix to 'diary.txt'.
2. search_diary(keyword): Reads 'diary.txt' and prints all entries containing the given keyword.`,solution:`import datetime

def create_diary():
    with open('diary.txt', 'a') as f:
        print('Enter diary notes (type STOP to end):')
        while True:
            entry = input('> ')
            if entry.strip().upper() == 'STOP':
                break
            ts = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            f.write(f'[{ts}] {entry}\\n')

def search_diary(keyword):
    found = False
    with open('diary.txt', 'r') as f:
        for line in f:
            if keyword.lower() in line.lower():
                print(line.strip())
                found = True
    if not found:
        print(f'No entries found matching \\'{keyword}\\'.')`,markingScheme:"2.5 Marks for create_diary() loop & timestamp writing, 2.5 Marks for search_diary() filtering, 1 Mark for clean user interface."}]}]},{setId:7,title:"Set 7: Character vs Word vs Line Metrics & String Transformations",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"If a text file contains 3 lines of 10 characters each, what will len(f.readlines()) return?",solution:"3 (the number of lines, as readlines() returns a list where each element is one line).",markingScheme:"1 Mark for 3."},{qNo:2,marks:1,question:`Which method is used to reposition the file pointer to the beginning of the file?
(a) f.reset()
(b) f.seek(0)
(c) f.rewind()
(d) f.tell(0)`,solution:"(b) f.seek(0).",markingScheme:"1 Mark for (b)."},{qNo:3,marks:1,question:"What is the encoding used by default in open() on modern Python 3 installations on most systems?",solution:"Platform dependent, typically UTF-8 (or system locale default like cp1252 on older Windows).",markingScheme:"1 Mark for UTF-8 / locale default."},{qNo:4,marks:1,question:"Can writelines() write a list of integers directly to a file?",solution:"No. writelines() requires an iterable of string objects. Passing integers raises a TypeError.",markingScheme:"1 Mark for No (raises TypeError; requires strings)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output of the following code snippet:
text = 'CBSE Class XII\\nComputer Science\\n'
with open('info.txt', 'w') as f:
    f.write(text)
with open('info.txt', 'r') as f:
    print(len(f.read().split()))`,solution:`f.read().split() splits by whitespace:
['CBSE', 'Class', 'XII', 'Computer', 'Science']
Length: 5
Output: 5`,markingScheme:"1 Mark for splitting tokens, 1 Mark for length 5."},{qNo:6,marks:2,question:"Write code to count blank lines in 'document.txt'.",solution:`with open('document.txt', 'r') as f:
    blank_count = sum(1 for line in f if line.strip() == '')
    print('Blank lines:', blank_count)`,markingScheme:"1 Mark for line iteration and strip() == '', 1 Mark for counting."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function capitalize_words(src_file, dest_file) that reads src_file, converts each word to title case, and writes the transformed text to dest_file.",solution:`def capitalize_words(src_file, dest_file):
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for line in fin:
            fout.write(line.title())`,markingScheme:"1 Mark for opening files, 1.5 Marks for line.title() conversion, 0.5 Mark for writing."},{qNo:8,marks:3,question:"Write a function count_occurrences(filename, target) that counts total occurrences of a substring target (not just standalone words) in a file.",solution:`def count_occurrences(filename, target):
    with open(filename, 'r') as f:
        content = f.read()
        return content.count(target)`,markingScheme:"1 Mark for reading content, 1.5 Marks for content.count(target), 0.5 Mark for return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a program in Python that analyzes a text file 'article.txt' and outputs:
(a) Total count of alphabetic characters
(b) Total count of digits
(c) Total count of whitespace characters (spaces, tabs, newlines)
(d) Total count of special punctuation symbols`,solution:`def analyze_characters(filename):
    alpha = digits = spaces = specials = 0
    with open(filename, 'r') as f:
        content = f.read()
        for ch in content:
            if ch.isalpha():
                alpha += 1
            elif ch.isdigit():
                digits += 1
            elif ch.isspace():
                spaces += 1
            else:
                specials += 1
    print(f'Alphabets: {alpha}')
    print(f'Digits: {digits}')
    print(f'Whitespace: {spaces}')
    print(f'Special Symbols: {specials}')`,markingScheme:"1.5 Marks for isalpha/isdigit, 1.5 Marks for isspace, 1.5 Marks for specials category, 1.5 Marks for clean reporting."}]}]},{setId:8,title:"Set 8: Advanced Text File Processing & Selective Line Extraction",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What does the 'w+' mode do if the specified file already exists?
(a) Appends to it
(b) Truncates it to 0 bytes and opens for read/write
(c) Raises an error
(d) Opens read-only`,solution:"(b) Truncates it to 0 bytes and opens for read/write.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Which method returns a list of all lines from the current file pointer position to EOF?",solution:"readlines().",markingScheme:"1 Mark for readlines()."},{qNo:3,marks:1,question:"What is the effect of calling file.close() multiple times on the same file object?",solution:"In Python, calling close() on an already closed file does not raise an exception; it is safe and does nothing.",markingScheme:"1 Mark for no exception / safe idempotent operation."},{qNo:4,marks:1,question:"State whether f.seek(-5, 0) is valid in Python.",solution:"No, seeking to a negative position from the beginning (whence 0) raises an OSError / ValueError (negative seek position).",markingScheme:"1 Mark for invalid / raises error."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
with open('msg.txt', 'w') as f:
    f.write('Good Morning India')
with open('msg.txt', 'r') as f:
    f.seek(5)
    print(f.read(7))`,solution:`Offset 5 starts at 'M'. Reading 7 characters yields 'Morning'.
Output:
Morning`,markingScheme:"2 Marks for 'Morning'."},{qNo:6,marks:2,question:"What is the difference between f.read() and f.read(10)?",solution:"f.read() reads all remaining characters until EOF, while f.read(10) reads at most 10 characters from the current position.",markingScheme:"1 Mark for f.read() reads all, 1 Mark for f.read(10) reads up to 10 chars."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function extract_emails(filename) that scans a text file and prints all words containing the '@' symbol and a '.' domain.",solution:`def extract_emails(filename):
    with open(filename, 'r') as f:
        words = f.read().split()
        for w in words:
            clean = w.strip('.,!?:;"()[]<>')
            if '@' in clean and '.' in clean.split('@')[-1]:
                print(clean)`,markingScheme:"1 Mark for reading words, 1.5 Marks for email format check, 0.5 Mark for printing."},{qNo:8,marks:3,question:"Write a function delete_word(filename, target_word) that removes all occurrences of target_word from the file.",solution:`def delete_word(filename, target_word):
    with open(filename, 'r') as f:
        text = f.read()
    words = text.split()
    filtered = [w for w in words if w != target_word]
    with open(filename, 'w') as f:
        f.write(' '.join(filtered))`,markingScheme:"1 Mark for read & split, 1 Mark for filtering out target_word, 1 Mark for rewriting."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write a Python program that processes 'students.txt' where each line has the format 'RollNo,Name,Marks'.
1. Find and display the name and marks of the student who scored the highest marks.
2. Calculate and display the class average marks.`,solution:`def analyze_student_records(filename):
    highest_marks = -1
    topper_name = ''
    total_marks = 0
    count = 0
    
    with open(filename, 'r') as f:
        for line in f:
            line = line.strip()
            if not line: continue
            parts = line.split(',')
            if len(parts) == 3:
                roll, name, marks_str = parts
                marks = float(marks_str)
                total_marks += marks
                count += 1
                if marks > highest_marks:
                    highest_marks = marks
                    topper_name = name
                    
    if count > 0:
        print(f'Topper: {topper_name} with {highest_marks} marks')
        print(f'Class Average: {total_marks / count:.2f}')
    else:
        print('No student records found.')`,markingScheme:"2 Marks for line parsing & comma splitting, 2 Marks for topper logic, 2 Marks for average calculation & output."}]}]},{setId:9,title:"Set 9: Multi-File Operations, Merging & Content Verification",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:"Can multiple files be opened simultaneously in a single with statement in Python?",solution:"Yes, syntax: with open('f1.txt') as f1, open('f2.txt', 'w') as f2: ...",markingScheme:"1 Mark for Yes with valid syntax."},{qNo:2,marks:1,question:"What is the function of the tell() method in file handling?",solution:"Returns the current byte offset position of the file pointer within the file.",markingScheme:"1 Mark for current byte position of file pointer."},{qNo:3,marks:1,question:"Which method reads a file line by line lazily when used in an iterator loop?",solution:"Iterating directly on the file object (e.g. for line in file_obj:).",markingScheme:"1 Mark for file object iteration."},{qNo:4,marks:1,question:"State whether open('data.txt', 'x') will overwrite the file if it already exists.",solution:"No. Exclusive creation mode 'x' raises a FileExistsError if the file already exists.",markingScheme:"1 Mark for No (raises FileExistsError)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write code to merge the contents of 'file1.txt' and 'file2.txt' into 'merged.txt'.",solution:`with open('merged.txt', 'w') as fout:
    for fname in ['file1.txt', 'file2.txt']:
        with open(fname, 'r') as fin:
            fout.write(fin.read())`,markingScheme:"1 Mark for opening merged file, 1 Mark for reading & appending both files."},{qNo:6,marks:2,question:"Explain what happens when seek(0, 1) is executed.",solution:"Moves the file pointer 0 bytes relative to its current position, leaving the pointer unchanged.",markingScheme:"1 Mark for relative to current position, 1 Mark for pointer stays unchanged."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function compare_files(file1, file2) that returns True if two files have identical content, else False.",solution:`def compare_files(file1, file2):
    with open(file1, 'r') as f1, open(file2, 'r') as f2:
        return f1.read() == f2.read()`,markingScheme:"1.5 Marks for opening both files, 1.5 Marks for comparing contents and returning boolean."},{qNo:8,marks:3,question:"Write a function count_lines_starting_with(filename, prefix) that counts how many lines begin with prefix.",solution:`def count_lines_starting_with(filename, prefix):
    count = 0
    with open(filename, 'r') as f:
        for line in f:
            if line.startswith(prefix):
                count += 1
    return count`,markingScheme:"1 Mark for line reading, 1 Mark for startswith check, 1 Mark for return."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a Python program with a function interleave_files(file1, file2, output_file) that combines two files line by line alternately into output_file. If one file has more lines, append the remaining lines at the end.",solution:`def interleave_files(file1, file2, output_file):
    with open(file1, 'r') as f1, open(file2, 'r') as f2, open(output_file, 'w') as fout:
        lines1 = f1.readlines()
        lines2 = f2.readlines()
        max_len = max(len(lines1), len(lines2))
        for i in range(max_len):
            if i < len(lines1):
                fout.write(lines1[i])
                if not lines1[i].endswith('\\n'): fout.write('\\n')
            if i < len(lines2):
                fout.write(lines2[i])
                if not lines2[i].endswith('\\n'): fout.write('\\n')`,markingScheme:"2 Marks for reading both files into lists, 2 Marks for alternating loop, 2 Marks for handling unequal lengths and newlines."}]}]},{setId:10,title:"Set 10: Comprehensive Text File Handling & Examination Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following is NOT a valid file open mode in Python?
(a) 'ab+'
(b) 'rw'
(c) 'r+'
(d) 'w+'`,solution:"(b) 'rw'. Python uses 'r+' or 'w+' for read/write modes; 'rw' is invalid syntax.",markingScheme:"1 Mark for (b) 'rw'."},{qNo:2,marks:1,question:"What does the readline() method return when called at EOF?",solution:"An empty string ('').",markingScheme:"1 Mark for empty string."},{qNo:3,marks:1,question:"Why should file objects always be closed?",solution:"To release system file descriptors, ensure all buffered writes are flushed to disk, and prevent file corruption or locking.",markingScheme:"1 Mark for resource release and flushing buffers."},{qNo:4,marks:1,question:"What is the return type of f.tell()?",solution:"Integer representing current byte offset.",markingScheme:"1 Mark for integer byte offset."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Find the output:
content = 'Hello World'
with open('greet.txt', 'w') as f:
    f.write(content)
with open('greet.txt', 'r') as f:
    f.seek(6)
    print(f.readline())`,solution:`Offset 6 starts at 'World'. readline() reads to end of line: 'World'.
Output:
World`,markingScheme:"2 Marks for 'World'."},{qNo:6,marks:2,question:"Explain the difference between r+ and w+ modes.",solution:"'r+' opens for reading and writing starting at the beginning without truncating the existing file. 'w+' truncates the existing file to 0 bytes (or creates it if missing) before opening for read and write.",markingScheme:"1 Mark for r+ retains existing content, 1 Mark for w+ truncates."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Write a function word_stats(filename) that displays the shortest word and the longest word in a text file.",solution:`def word_stats(filename):
    with open(filename, 'r') as f:
        words = [w.strip('.,!?:;"()') for w in f.read().split()]
        words = [w for w in words if w]
        if words:
            print('Shortest:', min(words, key=len))
            print('Longest:', max(words, key=len))
        else:
            print('File is empty')`,markingScheme:"1 Mark for cleaning words, 1 Mark for min(..., key=len), 1 Mark for max(..., key=len)."},{qNo:8,marks:3,question:"Write a function count_this_these(filename) that counts occurrences of words 'this' and 'these' (case-insensitive).",solution:`def count_this_these(filename):
    count = 0
    with open(filename, 'r') as f:
        for word in f.read().split():
            if word.strip('.,!?:;"').lower() in ('this', 'these'):
                count += 1
    return count`,markingScheme:"1 Mark for reading words, 1 Mark for checking ('this', 'these') lowercase, 1 Mark for return count."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:"Write a Python program with a function censor_words(src_file, dest_file, banned_list) that reads src_file and writes to dest_file, replacing every word present in banned_list with '****' while preserving line structure and punctuation.",solution:`def censor_words(src_file, dest_file, banned_list):
    banned_set = set(w.lower() for w in banned_list)
    with open(src_file, 'r') as fin, open(dest_file, 'w') as fout:
        for line in fin:
            words = line.split()
            censored_line = []
            for w in words:
                clean = w.strip('.,!?:;"()[]{}').lower()
                if clean in banned_set:
                    # Replace keeping trailing punctuation
                    trail = w[len(clean):] if w.lower().startswith(clean) else ''
                    censored_line.append('****' + trail)
                else:
                    censored_line.append(w)
            fout.write(' '.join(censored_line) + '\\n')`,markingScheme:"2 Marks for banned_set and line iteration, 2 Marks for checking word match, 2 Marks for writing censored line with line breaks."}]}]}],T=[{id:1,question:"Text File Handling Exam Blueprint Strategy Question 1: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:2,question:"Text File Handling Exam Blueprint Strategy Question 2: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:3,question:"Text File Handling Exam Blueprint Strategy Question 3: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:4,question:"Text File Handling Exam Blueprint Strategy Question 4: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:5,question:"Text File Handling Exam Blueprint Strategy Question 5: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:6,question:"Text File Handling Exam Blueprint Strategy Question 6: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:7,question:"Text File Handling Exam Blueprint Strategy Question 7: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:8,question:"Text File Handling Exam Blueprint Strategy Question 8: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:9,question:"Text File Handling Exam Blueprint Strategy Question 9: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:10,question:"Text File Handling Exam Blueprint Strategy Question 10: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:11,question:"Text File Handling Exam Blueprint Strategy Question 11: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:12,question:"Text File Handling Exam Blueprint Strategy Question 12: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:13,question:"Text File Handling Exam Blueprint Strategy Question 13: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:14,question:"Text File Handling Exam Blueprint Strategy Question 14: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:15,question:"Text File Handling Exam Blueprint Strategy Question 15: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:16,question:"Text File Handling Exam Blueprint Strategy Question 16: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:17,question:"Text File Handling Exam Blueprint Strategy Question 17: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:18,question:"Text File Handling Exam Blueprint Strategy Question 18: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:19,question:"Text File Handling Exam Blueprint Strategy Question 19: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:20,question:"Text File Handling Exam Blueprint Strategy Question 20: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:21,question:"Text File Handling Exam Blueprint Strategy Question 21: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:22,question:"Text File Handling Exam Blueprint Strategy Question 22: How should CBSE Class 12 candidates tackle Section B questions on line-by-line streaming vs readlines()?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:23,question:"Text File Handling Exam Blueprint Strategy Question 23: How should CBSE Class 12 candidates tackle Section C questions on word counting and punctuation stripping?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:24,question:"Text File Handling Exam Blueprint Strategy Question 24: How should CBSE Class 12 candidates tackle Section D questions on seek() and tell() byte offset calculations?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."},{id:25,question:"Text File Handling Exam Blueprint Strategy Question 25: How should CBSE Class 12 candidates tackle Section A questions on open modes and pointer positions?",options:["Follow standard step-marking: open file with context manager, handle exceptions, close cleanly","Use hardcoded absolute paths without try-finally or context manager","Rely solely on read() without checking for memory limits or EOF conditions","Omit file closure since Python automatically garbage collects file pointers"],correctAnswer:0,explanation:"CBSE marking scheme awards explicit step marks for using 'with open(...)', proper string slicing/methods, handling newlines properly, and providing clean function definitions.",hint:"Context management guarantees safe stream closure."}],B=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT I: TEXT FILE HANDLING (SAMPLE QUESTION PAPERS)\r
===================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
STRUCTURE OF EACH 20-MARK SET:\r
- Section A: 4 Questions x 1 Mark = 4 Marks (MCQs, conceptual checks)\r
- Section B: 2 Questions x 2 Marks = 4 Marks (Tracing, short answer, bug fixes)\r
- Section C: 2 Questions x 3 Marks = 6 Marks (Algorithms, word/vowel counts)\r
- Section D: 1 Question x 6 Marks = 6 Marks (Comprehensive modular program)\r
\r
CRITICAL RULES FOR TEXT FILES:\r
1. 'r' is default mode; FileNotFoundError occurs if file is missing.\r
2. 'w' creates or truncates the file to 0 bytes.\r
3. 'a' appends data to the end without truncation.\r
4. seek(offset, 0) moves from beginning. In text mode, non-zero offsets from current/end are invalid.\r
5. tell() returns the integer byte position of the file pointer.\r
6. 'with open(...) as f:' ensures deterministic file closure.\r
`;function I(){const[f,g]=a.useState(1),[w,m]=a.useState({}),[o,u]=a.useState(2700),[s,l]=a.useState(!1);a.useEffect(()=>{let n=null;return s&&o>0?n=setInterval(()=>{u(t=>t-1)},1e3):o===0&&l(!1),()=>clearInterval(n)},[s,o]);const r=d.find(n=>n.setId===f)||d[0],k=n=>{m(t=>({...t,[n]:!t[n]}))},x=()=>{l(!1),u(2700)},y=n=>{const t=Math.floor(n/60),i=n%60;return`${t.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsxs("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 p-8 opacity-10 pointer-events-none",children:e.jsx(h,{className:"w-64 h-64 text-indigo-400"})}),e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(h,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"Text File Handling: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master this module through 10 authentic 20-mark timed mock test papers. Each set strictly covers only previous topics of this module following the official CBSE blueprint: 4 objective 1-mark questions, 2 short-answer 2-mark questions, 2 analytical 3-mark questions, and 1 comprehensive 6-mark programming question."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(q,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(M,{className:`w-5 h-5 ${o<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${o<300?"text-rose-400":"text-amber-300"}`,children:y(o)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>l(!s),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:s?"Pause Timer":"Start Timer",children:s?e.jsx(_,{className:"w-4 h-4"}):e.jsx(N,{className:"w-4 h-4"})}),e.jsx("button",{onClick:x,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(C,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:d.map(n=>{const t=n.setId===f;return e.jsxs("button",{onClick:()=>{g(n.setId),m({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${t?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",n.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:n.title.split(":")[1]||n.title})]},n.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(v,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"Solve each paper in 45 minutes on lined answer sheets before checking model answers. Pay careful attention to syntax nuances, boundary conditions, and file pointer positions. Marks in CBSE are awarded on step-by-step correctness according to official criteria."})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:r.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",r.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",r.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:r.sections.map((n,t)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:n.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[n.questions.length," ",n.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:n.questions.map(i=>{const p=`${r.setId}_${i.qNo}`,c=!!w[p];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",i.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:i.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",i.marks," ",i.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>k(p),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:c?"Hide Model Solution":"View Solution & Marking Scheme"}),c?e.jsx(E,{className:"w-3.5 h-3.5"}):e.jsx(F,{className:"w-3.5 h-3.5"})]}),c&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:i.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:i.markingScheme})]})]})]})]},i.qNo)})})]},t))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(j,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(S,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:B})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(A,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your test readiness, question selection, and step-marking insights:"}),e.jsx(b,{questions:T})]})]})}export{I as default};
