import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{T as n}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as t}from"./FAQTemplate-16IfroqC.js";import{P as i}from"./PlainTextPrint-C6NaUtnE.js";import{P as s}from"./PythonFileLoader-DZ61U3Y_.js";import{S as r,dX as a,L as o,F as l,am as c,t as d,a9 as h}from"./vendor-icons-C-6Ij7BC.js";import"./PythonCodeBlock-DaO0drnB.js";import"./vendor-prism-CMwpo_qY.js";const p=[{id:1,question:"In a CBSE board question: 'Write a function count_words(filename) to count the occurrences of the word 'the' in a text file', which string method should be used to tokenize lines into words?",options:["line.split()","line.strip()","line.partition()","line.join()"],correctAnswer:0,explanation:"`line.split()` splits a string at whitespace boundaries, returning a list of individual words.",hint:"split() splits into words."},{id:2,question:`Consider the function:
\`\`\`python
def count_vowels(filename):
    count = 0
    with open(filename) as f:
        for ch in f.read():
            if ch.lower() in 'aeiou':
                count += 1
    return count
\`\`\`
What does this function compute?`,options:["Total lines with vowels","Total vowel characters in the entire file","Total words containing vowels","Count of uppercase vowels only"],correctAnswer:1,explanation:"Iterating over `f.read()` checks every individual character; `ch.lower() in 'aeiou'` counts all vowel instances.",hint:"Counts all vowel characters."},{id:3,question:"How should a line be checked to see if it starts with the letter 'A' or 'M' regardless of case?",options:["if line[0].upper() in ['A', 'M']:","if line.startswith(('A', 'M', 'a', 'm')):","Both Option 1 and Option 2 are correct","if line.count('A') > 0:"],correctAnswer:2,explanation:"Both `line[0].upper() in ['A', 'M']` and `line.startswith(('A', 'M', 'a', 'm'))` correctly detect matching initial characters.",hint:"Both approaches are valid."},{id:4,question:"What error occurs if you test `if line[0] == 'A':` on a file containing an empty line without checking line length?",options:["IndexError: string index out of range","ValueError","KeyError","No error, returns None"],correctAnswer:0,explanation:"If a line is completely empty (e.g. `line == ''`), indexing `line[0]` raises `IndexError: string index out of range`.",hint:"Empty string indexing error."},{id:5,question:"How do you safely check the first character of `line` to prevent `IndexError` on blank lines?",options:["if len(line) > 0 and line[0] == 'A':","if line and line[0] == 'A':","if line.startswith('A'):","All of the above"],correctAnswer:3,explanation:"All three methods protect against `IndexError`: `startswith('A')` safely returns False on empty strings, and short-circuit `len(line) > 0` guards indexing.",hint:"All three guard against empty lines."},{id:6,question:"In Python, which character method returns True if a character is an uppercase alphabet?",options:["ch.iscap()","ch.isupper()","ch.upper()","ch.case()"],correctAnswer:1,explanation:"`ch.isupper()` returns a boolean True if the character is an uppercase letter.",hint:"isupper method."},{id:7,question:"In Python, which method returns True if a character is a numeric digit (0-9)?",options:["ch.isnum()","ch.isdigit()","ch.numeric()","ch.int()"],correctAnswer:1,explanation:"`ch.isdigit()` returns True if all characters in the string are digits.",hint:"isdigit method."},{id:8,question:`Consider the code:
\`\`\`python
with open('story.txt') as f:
    text = f.read()
    words = text.split()
    print(len(words))
\`\`\`
What is printed?`,options:["Total lines in story.txt","Total characters in story.txt","Total whitespace-delimited words in story.txt","Total vowels in story.txt"],correctAnswer:2,explanation:"`text.split()` splits by arbitrary whitespace, and `len(words)` computes the total word count.",hint:"len of split words."},{id:9,question:"A CBSE question asks: 'Count how many times the word 'India' appears in diary.txt regardless of case (e.g. India, INDIA, india)'. What condition should be inside the loop over `words`?",options:["if w == 'India':","if w.lower() == 'india':","if 'india' in w:","if w.startswith('India'):"],correctAnswer:1,explanation:"Using `w.lower() == 'india'` ensures case-insensitive exact word matching.",hint:"w.lower() comparison."},{id:10,question:"What does the following function return?\n```python\ndef count_digits(fname):\n    with open(fname) as f:\n        return sum(1 for ch in f.read() if ch.isdigit())\n```",options:["Total numeric characters in fname","Total non-digit characters","Sum of digit values","Total lines"],correctAnswer:0,explanation:"A generator expression counts each character where `ch.isdigit()` is True.",hint:"Counts digit characters."},{id:11,question:"Consider a file `notes.txt` with content:\n```\nApple is sweet.\nBanana is yellow.\nAvocado is green.\n```\nHow many lines start with 'A'?",options:["1","2","3","0"],correctAnswer:1,explanation:"Line 1 ('Apple...') and Line 3 ('Avocado...') start with 'A', totaling 2 lines.",hint:"Apple and Avocado."},{id:12,question:"Assertion (A): Splitting a line with `line.split()` automatically strips out newline `\\n` characters from words.\nReason (R): `str.split()` treats all whitespace (spaces, tabs, newlines) as default delimiters.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Default `.split()` splits on any whitespace sequence, discarding `\\n` automatically from the returned tokens.",hint:"Whitespace includes newlines."},{id:13,question:"In a text file, how do you count the number of lines whose length is greater than 50 characters?",options:["count = sum(1 for line in f if len(line) > 50)","count = len(f.read()) > 50","count = f.readline() > 50","count = len(f.readlines())"],correctAnswer:0,explanation:"Iterating line-by-line and testing `len(line) > 50` accurately tallies long lines.",hint:"Iterate lines with len check."},{id:14,question:"Consider: `line = 'Hello, world!'`. `words = line.split()`. What is `words[0]`?",options:["'Hello'","'Hello,' (includes comma)","'H'","['Hello']"],correctAnswer:1,explanation:"Default `split()` splits on whitespace; punctuation attached to words is not removed, so `words[0]` is `'Hello,'`.",hint:"Punctuation stays attached."},{id:15,question:"How can attached punctuation like commas or periods be stripped from a word in Python?",options:[`w.strip(',.!?:;"')`,"w.split(',')","w.remove_punct()","w.pop()"],correctAnswer:0,explanation:"`w.strip(',.!?:;\"')` strips leading and trailing punctuation symbols.",hint:"strip with punctuation set."},{id:16,question:"What is the return value of `ch.isspace()` for `ch = '\\n'`?",options:["False","True","None","Raises TypeError"],correctAnswer:1,explanation:"Whitespace characters include space (`' '`), tab (`'\\t'`), and newline (`'\\n'`), so `isspace()` returns True.",hint:"Newline is whitespace."},{id:17,question:"A CBSE question asks: 'Display all words from a file book.txt whose length is less than 4'. What condition should be used?",options:["if len(w) < 4: print(w)","if w < 4: print(w)","if w.count() < 4: print(w)","if len(w) <= 4: print(w)"],correctAnswer:0,explanation:"`len(w) < 4` tests if the length of word string `w` is strictly less than 4.",hint:"Strictly less than 4."},{id:18,question:"How many uppercase letters are in the string `Python CS 083`?",options:["2","3","4","5"],correctAnswer:1,explanation:"The uppercase letters are 'P', 'C', and 'S' (total 3).",hint:"P, C, and S."},{id:19,question:`Consider the function:
\`\`\`python
def count_he_she(fname):
    count = 0
    with open(fname) as f:
        for word in f.read().split():
            if word.lower() in ['he', 'she']:
                count += 1
    return count
\`\`\`
What is the purpose of this function?`,options:["Counts occurrences of words 'he' and 'she' combined","Replaces 'he' with 'she'","Splits words by 'he'","Counts pronouns in lines"],correctAnswer:0,explanation:"The condition checks if each word is either 'he' or 'she' (case-insensitively) and increments count.",hint:"Counts 'he' or 'she'."},{id:20,question:"Which loop construct is best to display only lines ending with a period ('.')?",options:["for line in f: if line.strip().endswith('.'): print(line)","for line in f: if line.endswith('.'): print(line)","for w in f.read(): if w == '.': print(w)","for i in range(len(f)): print(f[i])"],correctAnswer:0,explanation:"Because `line` may end with `'\\n'`, calling `line.strip()` before `.endswith('.')` is required to check the actual text ending.",hint:"Strip before endswith."},{id:21,question:"Assertion (A): In text file analysis, `len(f.read())` returns total character count including spaces and newlines.\nReason (R): `read()` returns the raw entire string as stored on disk.",options:["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],correctAnswer:0,explanation:"Every byte corresponding to letters, numbers, spaces, and `\\n` is returned in the string.",hint:"read() preserves every character."},{id:22,question:"What will `sum(1 for line in f if not line.strip())` calculate on a text file?",options:["Total words","Total blank or empty lines","Total characters","Total non-empty lines"],correctAnswer:1,explanation:"If `line.strip()` is empty (`''`), `not line.strip()` evaluates to True, tallying blank lines.",hint:"Tally empty lines."},{id:23,question:"In a CBSE 3-mark question: 'Write a program to count total consonants in POEM.TXT'. How should consonants be identified?",options:["if ch.isalpha() and ch.lower() not in 'aeiou':","if ch not in 'aeiou':","if ch.isalnum():","if ch.islower():"],correctAnswer:0,explanation:"Must check `ch.isalpha()` first to exclude digits, spaces, and punctuation, then ensure it is not a vowel.",hint:"Must be alphabetic and not vowel."},{id:24,question:"Consider:\n```python\nwith open('data.txt') as f:\n    total = 0\n    for line in f:\n        total += len(line.split())\n```\nWhat does `total` represent?",options:["Total characters","Total lines","Total words in the file","Total bytes"],correctAnswer:2,explanation:"`len(line.split())` counts words per line; summing across lines gives total words.",hint:"Words per line sum."},{id:25,question:"In CBSE board marking schemes, what is typically awarded for opening the file correctly using `with open(...)`?",options:["0 marks","1/2 mark to 1 mark","Full 3 marks","Only given in practicals"],correctAnswer:1,explanation:"CBSE step marking consistently awards 1/2 to 1 mark for correct file opening and closure syntax.",hint:"Step marking awards open/close."}],u=`======================================================================\r
CBSE CLASS XII COMPUTER SCIENCE (CODE: 083)\r
UNIT I: COMPUTATIONAL THINKING AND PROGRAMMING - 2\r
TOPIC 8: STANDARD BOARD PROBLEMS - WORDS, LINES, CHARACTERS, VOWELS\r
======================================================================\r
\r
1. THE TOP 5 STANDARD CBSE BOARD PROBLEMS (SECTION C - 3 MARKS)\r
\r
   PROBLEM 1: COUNT OCCURRENCES OF A SPECIFIC WORD\r
   def count_word(filename, target_word):\r
       count = 0\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           for word in f.read().split():\r
               if word.lower() == target_word.lower():\r
                   count += 1\r
       return count\r
\r
   PROBLEM 2: DISPLAY LINES STARTING WITH 'A' OR 'M'\r
   def display_lines(filename):\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           for line in f:\r
               if line and line[0].upper() in ['A', 'M']:\r
                   print(line.strip())\r
\r
   PROBLEM 3: COUNT VOWELS AND CONSONANTS\r
   def count_vowels_consonants(filename):\r
       vowels, consonants = 0, 0\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           for ch in f.read():\r
               if ch.isalpha():\r
                   if ch.lower() in 'aeiou':\r
                       vowels += 1\r
                   else:\r
                       consonants += 1\r
       return vowels, consonants\r
\r
   PROBLEM 4: CHARACTER STATISTICS (UPPER, LOWER, DIGIT, SPECIAL)\r
   def char_stats(filename):\r
       u, l, d, s = 0, 0, 0, 0\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           for ch in f.read():\r
               if ch.isupper(): u += 1\r
               elif ch.islower(): l += 1\r
               elif ch.isdigit(): d += 1\r
               elif not ch.isspace(): s += 1\r
       return u, l, d, s\r
\r
   PROBLEM 5: DISPLAY WORDS WITH LENGTH LESS THAN 4\r
   def display_short_words(filename):\r
       with open(filename, 'r', encoding='utf-8') as f:\r
           for w in f.read().split():\r
               if len(w) < 4:\r
                   print(w)\r
\r
======================================================================\r
Prepared by Sukanta Hui | Coder & AccoTax | Barrackpore, West Bengal\r
======================================================================`,f=`"""\r
CBSE Class XII Computer Science (Code 083)\r
Topic 8: Standard Board Examination Text File Algorithms Laboratory\r
Author: Sukanta Hui, Coder & AccoTax, Barrackpore\r
"""\r
\r
def prepare_data(filename="board_sample.txt"):\r
    text = (\r
        "Army Public School Barrackpore is an outstanding educational institution.\\n"\r
        "All students study hard for the CBSE 083 examination in 2026.\\n"\r
        "Mathematics, Physics, Chemistry, and Computer Science form the core.\\n"\r
        "Make sure to practice file handling and SQL queries daily!\\n"\r
    )\r
    with open(filename, "w", encoding="utf-8") as f:\r
        f.write(text)\r
\r
def count_word_freq(filename, target="and"):\r
    count = 0\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for word in f.read().split():\r
            clean_word = word.strip(",.?!:;").lower()\r
            if clean_word == target.lower():\r
                count += 1\r
    return count\r
\r
def filter_lines_starting_with(filename, letters=("A", "M")):\r
    matched_lines = []\r
    with open(filename, "r", encoding="utf-8") as f:\r
        for line in f:\r
            stripped = line.strip()\r
            if stripped and stripped[0].upper() in letters:\r
                matched_lines.append(stripped)\r
    return matched_lines\r
\r
def analyze_character_statistics(filename):\r
    stats = {"uppercase": 0, "lowercase": 0, "digits": 0, "spaces": 0, "vowels": 0}\r
    with open(filename, "r", encoding="utf-8") as f:\r
        content = f.read()\r
        for ch in content:\r
            if ch.isupper(): stats["uppercase"] += 1\r
            if ch.islower(): stats["lowercase"] += 1\r
            if ch.isdigit(): stats["digits"] += 1\r
            if ch.isspace(): stats["spaces"] += 1\r
            if ch.lower() in "aeiou": stats["vowels"] += 1\r
    return stats\r
\r
if __name__ == "__main__":\r
    prepare_data()\r
    print("=" * 60)\r
    print("CBSE STANDARD TEXT FILE ALGORITHMS")\r
    print("=" * 60)\r
    \r
    # 1. Word frequency\r
    and_count = count_word_freq("board_sample.txt", "and")\r
    print(f"[1] Occurrences of word 'and': {and_count}")\r
    \r
    # 2. Filter lines starting with 'A' or 'M'\r
    lines = filter_lines_starting_with("board_sample.txt", ("A", "M"))\r
    print(f"[2] Lines starting with 'A' or 'M': ({len(lines)} found)")\r
    for l in lines:\r
        print(f"    >> {l}")\r
        \r
    # 3. Character breakdown\r
    stats = analyze_character_statistics("board_sample.txt")\r
    print(f"[3] Character Statistics Breakdown:")\r
    for k, v in stats.items():\r
        print(f"    - {k.capitalize()}: {v}")\r
`;function T(){return e.jsx("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden",children:[e.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"}),e.jsxs("div",{className:"relative z-10 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Unit I · File Handling · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-full",children:"Guaranteed 3-Mark Exam Topic"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"Standard Board Problems: Counting Words, Lines, Characters, Vowels & Specific Starting Letters"}),e.jsx("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed",children:"Master the exact algorithmic blueprints tested in CBSE Class XII Section C (3 Marks). Learn robust techniques for tokenizing words, handling punctuation, guarding against empty lines, and character classification."})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-sky-500/20 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(r,{size:18})," 1. Word Counting Algorithm"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Read file content, split by whitespace using ",e.jsx("code",{children:"f.read().split()"}),", strip trailing punctuation, and compare case-insensitively using ",e.jsx("code",{children:"w.lower() == target"}),"."]}),e.jsx("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-sky-300",children:"count = sum(1 for w in f.read().split() if w.lower() == 'the')"})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-emerald-500/20 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(a,{size:18})," 2. Line Filter Algorithm"]}),e.jsxs("p",{className:"text-xs text-slate-400 leading-relaxed",children:["Stream lines using ",e.jsx("code",{children:"for line in f:"}),", strip whitespace, guard against empty lines (",e.jsx("code",{children:"if line.strip():"}),"), and check initial letter via ",e.jsx("code",{children:"line[0].upper() in ['A', 'M']"}),"."]}),e.jsx("div",{className:"p-3 bg-slate-900 rounded font-mono text-xs text-emerald-300",children:"if line.strip() and line.strip()[0].upper() in 'AM':"})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(o,{size:18})," String Classification Methods (Cheat Sheet)"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 text-xs",children:[e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-mono font-bold text-sky-300",children:"ch.isupper()"}),e.jsxs("p",{className:"text-slate-400",children:["Evaluates to True if ",e.jsx("code",{children:"ch"})," is an uppercase ASCII or Unicode letter."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-mono font-bold text-sky-300",children:"ch.islower()"}),e.jsxs("p",{className:"text-slate-400",children:["Evaluates to True if ",e.jsx("code",{children:"ch"})," is a lowercase letter."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-mono font-bold text-amber-300",children:"ch.isdigit()"}),e.jsxs("p",{className:"text-slate-400",children:["Evaluates to True if ",e.jsx("code",{children:"ch"})," is a digit from '0' to '9'."]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5",children:[e.jsx("span",{className:"font-mono font-bold text-emerald-300",children:"ch.isalpha()"}),e.jsxs("p",{className:"text-slate-400",children:["Evaluates to True if ",e.jsx("code",{children:"ch"})," is alphabetic (vowel or consonant)."]})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h3",{className:"text-base font-bold text-white flex items-center gap-2",children:[e.jsx(l,{size:18,className:"text-sky-400"})," Standard Board Algorithms Laboratory"]}),e.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"standard_board_text_algorithms_lab.py"})]}),e.jsx(s,{fileModule:f,title:"standard_board_text_algorithms_lab.py",highlightLines:[18,29,39,44]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-950/20 border border-red-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-red-400 flex items-center gap-2",children:[e.jsx(c,{size:16})," Pitfalls"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Directly indexing ",e.jsx("code",{children:"line[0]"})," without checking if the line is empty (causes ",e.jsx("code",{children:"IndexError"}),")."]}),e.jsxs("li",{children:["• Forgetting ",e.jsx("code",{children:".lower()"})," when testing vowels, missing uppercase 'A', 'E', 'I', 'O', 'U'."]}),e.jsxs("li",{children:["• Counting words with ",e.jsx("code",{children:"line.count('the')"})," which matches substrings inside 'other', 'breathe', etc.!"]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sm font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx(d,{size:16})," Best Practices"]}),e.jsxs("ul",{className:"text-xs text-slate-300 space-y-2",children:[e.jsxs("li",{children:["• Always tokenize with ",e.jsx("code",{children:"f.read().split()"})," to match whole words rather than substrings."]}),e.jsxs("li",{children:["• Strip trailing punctuation from words with ",e.jsx("code",{children:"w.strip(',.?!:;')"})," before matching."]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{children:"line.strip()"})," to eliminate trailing newlines and whitespace before testing line starts."]})]})]})]}),e.jsxs("div",{className:"bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 text-xs text-slate-300 space-y-1.5",children:[e.jsxs("h4",{className:"font-bold text-sky-400 flex items-center gap-2",children:[e.jsx(h,{size:16})," CBSE Board Examination Warning on Substring Matching"]}),e.jsxs("p",{children:["NEVER use ",e.jsx("code",{children:'f.read().count("the")'}),' when asked to count the word "the"! That method will incorrectly count "the" inside words like "mother", "father", "together", and "theme"! You must tokenize words using ',e.jsx("code",{children:"f.read().split()"})," and check ",e.jsx("code",{children:'if w.lower() == "the":'}),"!"]})]}),e.jsx(t,{title:"CBSE Class XII CS 083 · Topic 8 FAQs: Standard Board Algorithms",questions:p}),e.jsx(i,{content:u,title:"CBSE Class XII CS 083 – Topic 8 Quick Revision Document",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Plain Text Note",downloadFileName:"topic8_board_problems.txt"}),e.jsx(n,{note:"To Mamata, Mahima, and Susmita: Question 28 or 29 in Section C is almost always one of these exact text file problems! Learn the difference between iterating by character (for vowels) and iterating by word via split(). Writing clean code with 'with open()' will guarantee you all 3 marks! — Sukanta Hui"})]})})}export{T as default};
