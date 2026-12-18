import{j as e,b as o,a9 as c}from"./vendor-react-core-ChRuzK86.js";const f=`#!/bin/bash
# head_examples.sh - Demonstrate head command
cat > sample.txt <<EOF
Line 1
Line 2
Line 3
Line 4
Line 5
Line 6
Line 7
Line 8
Line 9
Line 10
Line 11
Line 12
Line 13
Line 14
Line 15
EOF

echo "=== First 10 lines (default) ==="
head sample.txt

echo -e "\\n=== First 3 lines ==="
head -3 sample.txt

echo -e "\\n=== All lines except last 5 (GNU head) ==="
head -n -5 sample.txt

# Cleanup
rm sample.txt`,g=`#!/bin/bash
# tail_examples.sh - Demonstrate tail command
cat > log.txt <<EOF
[INFO] Start
[INFO] Processing
[ERROR] Disk full
[WARN] Low memory
[INFO] Retry
[ERROR] Timeout
[INFO] Shutdown
EOF

echo "=== Last 10 lines (default) ==="
tail log.txt

echo -e "\\n=== Last 3 lines ==="
tail -3 log.txt

echo -e "\\n=== Starting from line 3 (skip first 2) ==="
tail -n +3 log.txt

# Uncomment to show follow (-f) – interrupts with Ctrl+C
# echo -e "\\n=== Following file (press Ctrl+C to stop) ==="
# tail -f log.txt &

# Cleanup
rm log.txt`,b=`#!/bin/bash
# cut_by_bytes.sh - Cut by byte positions
cat > data.txt <<EOF
1234567890
abcdefghij
HelloWorld
EOF

echo "=== Byte positions 1-5 ==="
cut -b 1-5 data.txt

echo -e "\\n=== Bytes 3,5,7 ==="
cut -b 3,5,7 data.txt

echo -e "\\n=== Bytes 5 to end ==="
cut -b 5- data.txt

# Cleanup
rm data.txt`,w=`#!/bin/bash
# cut_by_chars.sh - Cut by character positions (for multi-byte languages)
cat > unicode.txt <<EOF
αβγδε
Hello
世界你好
EOF

echo "=== Character positions 1-2 ==="
cut -c 1-2 unicode.txt

echo -e "\\n=== Characters 2,4 ==="
cut -c 2,4 unicode.txt

# Note: -c works with multibyte, -b would break characters
# Cleanup
rm unicode.txt`,y=`#!/bin/bash
# cut_by_fields.sh - Cut fields with delimiter
cat > students.csv <<EOF
Name,Age,Grade
Swadeep,20,A
Tuhina,21,A+
Abhronila,19,B
Debangshu,22,A
EOF

echo "=== Default delimiter (tab) won't work for CSV ==="
cut -f 1 students.csv

echo -e "\\n=== Using comma delimiter: extract Name and Grade ==="
cut -d',' -f1,3 students.csv

echo -e "\\n=== Using output delimiter: replace comma with space ==="
cut -d',' -f1,3 --output-delimiter=' ' students.csv

echo -e "\\n=== Fields 2 to end ==="
cut -d',' -f2- students.csv

# Cleanup
rm students.csv`,j=`#!/bin/bash
# select_rows_columns.sh - Combine head/tail with cut
cat > sales.csv <<EOF
Date,Product,Quantity,Price
2025-01-01,Widget,10,100
2025-01-02,Gadget,5,200
2025-01-03,Widget,7,150
2025-01-04,Thingy,3,300
2025-01-05,Widget,12,120
EOF

echo "=== First 2 rows (including header) ==="
head -2 sales.csv

echo -e "\\n=== First 3 rows, only Product and Quantity ==="
head -3 sales.csv | cut -d',' -f2,3

echo -e "\\n=== Skip header, get last 2 rows, only Quantity and Price ==="
tail -n +2 sales.csv | tail -2 | cut -d',' -f3,4

# Cleanup
rm sales.csv`,v=`#!/bin/bash
# practical_log_analysis.sh - Real-world log analysis pipeline
cat > server.log <<EOF
2025-01-15 10:00:01 192.168.1.10 GET /index.html 200
2025-01-15 10:00:05 192.168.1.20 POST /login 401
2025-01-15 10:01:00 192.168.1.10 GET /about 200
2025-01-15 10:02:30 192.168.1.30 GET /index.html 404
2025-01-15 10:03:00 192.168.1.20 GET /home 200
2025-01-15 10:05:00 192.168.1.10 POST /submit 500
2025-01-15 10:06:00 192.168.1.40 GET /index.html 200
2025-01-15 10:07:00 192.168.1.20 GET /admin 403
2025-01-15 10:08:00 192.168.1.10 POST /logout 200
2025-01-15 10:10:00 192.168.1.30 GET /index.html 200
EOF

echo "=== Show last 5 log entries ==="
tail -5 server.log

echo -e "\\n=== Extract only IP addresses and status codes (last 5 entries) ==="
tail -5 server.log | cut -d' ' -f3,7

echo -e "\\n=== Count of 404 errors in last 10 lines ==="
tail -10 server.log | grep "404" | wc -l

# Simulate live monitoring (won't run in script, just demo)
echo -e "\\n=== Live monitoring command (press Ctrl+C): ==="
echo "tail -f server.log | cut -d' ' -f3,7 --output-delimiter=' -> '"

# Cleanup
rm server.log`,k=[{question:"What does `head -n 5 file` do?",shortAnswer:"Shows first 5 lines of the file.",explanation:"-n specifies the number of lines. Default is 10.",hint:"Negative values (head -n -5) show all but last 5 lines (GNU).",level:"basic",codeExample:"head -3 data.txt"},{question:"How to show the last 20 lines with `tail`?",shortAnswer:"`tail -20 file` or `tail -n 20 file`",explanation:"Both are valid; -n is optional for positive numbers.",hint:"Use `tail -n +2` to skip first line.",level:"basic",codeExample:"tail -20 log.txt"},{question:"What is the difference between `cut -b` and `cut -c`?",shortAnswer:"`-b` works on bytes, `-c` on characters (handles multi-byte correctly).",explanation:"For ASCII, they are identical. For UTF-8, `-c` respects character boundaries.",hint:"Use `-c` for human‑readable text.",level:"intermediate",codeExample:"cut -c 1-5 file"},{question:"How to extract the 2nd and 4th columns from a CSV file?",shortAnswer:"`cut -d',' -f2,4 file.csv`",explanation:"`-d` sets delimiter, `-f` lists fields.",hint:"No spaces after comma in `-f2,4`.",level:"basic",codeExample:"cut -d',' -f2,4 data.csv"},{question:"How to make `cut` use space as delimiter but handle multiple spaces?",shortAnswer:"Pipe through `tr -s ' '` first to squeeze spaces: `tr -s ' ' | cut -d' ' -f2`",explanation:"Cut treats each space as delimiter, so consecutive spaces create empty fields.",hint:"Alternative: `awk '{print $2}'` is easier.",level:"advanced",codeExample:"echo 'a    b    c' | tr -s ' ' | cut -d' ' -f2"},{question:"What does `tail -f` do?",shortAnswer:"Follows the file as it grows, outputting new lines in real time.",explanation:"Useful for monitoring log files. Press Ctrl+C to stop.",hint:"Combine with `grep` to filter live logs.",level:"intermediate",codeExample:"tail -f /var/log/syslog"},{question:"How to show a range of lines, e.g., lines 5-10?",shortAnswer:"Combine head and tail: `head -10 file | tail -6`",explanation:"First get first 10 lines, then take last 6 of those (lines 5-10).",hint:"Alternative: `sed -n '5,10p' file`.",level:"intermediate",codeExample:"head -10 data.txt | tail -6"},{question:"What is the default delimiter for `cut -f`?",shortAnswer:"Tab character.",explanation:"If you don't specify `-d`, cut splits on tabs.",hint:"Use `-d$'\\t'` explicitly if needed.",level:"basic",codeExample:"cut -f1 tab_separated.txt"},{question:"How to change the output delimiter in `cut`?",shortAnswer:"Use `--output-delimiter='string'`",explanation:"Replaces the input delimiter with the given string in the output.",hint:"Example: `cut -d',' -f1,3 --output-delimiter='|'`.",level:"intermediate",codeExample:"cut -d':' -f1,3 --output-delimiter=' ' /etc/passwd"},{question:"Why does `cut -d' ' -f2` fail on lines with multiple spaces?",shortAnswer:"Because `cut` treats each space as a delimiter, creating empty fields.",explanation:"To fix, pre‑process with `tr -s ' '` or use `awk`.",hint:"`awk '{print $2}'` ignores leading/trailing spaces.",level:"advanced",codeExample:`# cut fails: echo 'a  b  c' | cut -d' ' -f2
# works: echo 'a  b  c' | tr -s ' ' | cut -d' ' -f2`},{question:"How to skip the header line before processing with `cut`?",shortAnswer:"Use `tail -n +2 file | cut ...`",explanation:"`tail -n +2` outputs from line 2 to end.",hint:"Combine with `head` if you also need first N rows after header.",level:"basic",codeExample:"tail -n +2 data.csv | cut -d',' -f2"},{question:"What is the difference between `cut -c1-` and `cut -c1-10`?",shortAnswer:"`-c1-` prints from character 1 to end of line; `-c1-10` prints first 10 characters.",explanation:"Omitted end means 'to the end'.",hint:"Similarly `-c-10` prints from start to character 10.",level:"basic",codeExample:"cut -c5- file   # from char5 to end"},{question:"How to select non‑contiguous columns with `cut`?",shortAnswer:"List them with commas: `-f1,3,5`",explanation:"You can also mix ranges: `-f1-3,5,7-9`.",hint:"Order doesn't matter; output appears in the order of fields as they appear in the line? Actually GNU cut respects the order you specify.",level:"intermediate",codeExample:"cut -d',' -f1,4,2 data.csv   # prints fields 1,4,2 in that order"},{question:"What does `head -n -0` do?",shortAnswer:"Outputs nothing (since removing 0 lines from end).",explanation:"Negative numbers remove lines from the end. `head -n -5` removes last 5 lines.",hint:"Not POSIX; GNU extension.",level:"advanced",codeExample:"head -n -0 file   # empty output"},{question:"How to use `cut` with pipe from `grep`?",shortAnswer:"`grep 'pattern' file | cut -d',' -f2`",explanation:"Pipe filters lines, then cut extracts columns.",hint:"Classic pipeline for log analysis.",level:"basic",codeExample:"grep 'ERROR' server.log | cut -d' ' -f4"},{question:"What is the maximum number of bytes `cut -b` can handle?",shortAnswer:"Line length is limited by system memory, but practically no hard limit.",explanation:"cut reads line by line, so memory per line is the constraint.",hint:"For huge lines, use `awk` or `sed`.",level:"advanced",codeExample:"# Works on any length line"},{question:"How to display both first 3 and last 3 lines of a file?",shortAnswer:"`(head -3; tail -3) < file` or `head -3 file; tail -3 file`",explanation:"Using a subshell with redirection reads the file only once.",hint:"Or just two separate commands.",level:"intermediate",codeExample:"(head -3; tail -3) < largefile.txt"},{question:"What is the difference between `tail -n +5` and `tail -n 5`?",shortAnswer:"`tail -n +5` starts from line 5 (skip first 4); `tail -n 5` shows last 5 lines.",explanation:"The plus sign changes meaning: `+K` starts at line K.",hint:"`tail -n +1` shows the whole file.",level:"intermediate",codeExample:"tail -n +5 data.txt   # lines 5 through end"},{question:"How to use `cut` with a delimiter that is a space but also preserve empty fields?",shortAnswer:"Cut cannot preserve consecutive delimiters. Use `awk -F' ' '{print $2}'` instead.",explanation:"Awk handles multiple delimiters by default.",hint:"If you must use cut, pre‑process with `sed 's/ /|/g'`.",level:"expert",codeExample:"echo 'a  b  c' | awk '{print $2}'   # prints 'b'"},{question:"What happens if you specify a field number that doesn't exist in a line?",shortAnswer:"cut prints nothing for that line (empty line).",explanation:"No error; missing fields result in empty output.",hint:"Use `grep` to filter lines with enough fields first.",level:"advanced",codeExample:"echo 'a,b' | cut -d',' -f3   # empty output"},{question:"How to use `head` and `tail` with multiple files?",shortAnswer:"`head -3 file1 file2` prints each file's first 3 lines with a header.",explanation:"The header line `==> file1 <==` helps distinguish.",hint:"Use `-q` to suppress headers.",level:"basic",codeExample:"head -2 *.txt"},{question:"Why does `cut -c 1-` sometimes output extra spaces?",shortAnswer:"Because the original line had trailing spaces/newline; cut preserves them.",explanation:"Cut does not trim whitespace.",hint:"Use `sed 's/[[:space:]]*$//'` to trim.",level:"intermediate",codeExample:"echo 'hello   ' | cut -c1- | cat -A   # shows trailing spaces"},{question:"How to select the last field of each line with `cut`?",shortAnswer:"You can't directly. Use `awk '{print $NF}'` or `rev | cut -d' ' -f1 | rev`.",explanation:"Cut doesn't support 'last field' notation.",hint:"Rev reverses line, cut first field, rev back.",level:"expert",codeExample:"echo 'a b c' | rev | cut -d' ' -f1 | rev   # prints 'c'"},{question:"What is the difference between `head -c 10` and `head -n 10`?",shortAnswer:"`-c` counts bytes/characters, `-n` counts lines.",explanation:"`head -c 10` prints first 10 bytes of the file, possibly part of a line.",hint:"Useful for binary files.",level:"advanced",codeExample:"head -c 100 file.bin"},{question:"How to show only the second line of a file using `head` and `tail`?",shortAnswer:"`head -2 file | tail -1`",explanation:"First get first 2 lines, then take the last of those (line 2).",hint:"Alternative: `sed -n '2p' file`.",level:"basic",codeExample:"head -2 data.txt | tail -1"},{question:"What is the performance of `cut` compared to `awk` for column extraction?",shortAnswer:"`cut` is generally faster for simple fixed delimiter extraction.",explanation:"Cut is lightweight, while awk is more powerful but slower.",hint:"For huge files, use cut when possible.",level:"expert",codeExample:"time cut -d',' -f2 big.csv > /dev/null"},{question:"How to use `cut` with a delimiter that is a colon and include multiple colons?",shortAnswer:"Same as any delimiter: `cut -d':' -f1,3 /etc/passwd`",explanation:"Colon is fine; no escaping needed.",hint:"Works for any single character except newline.",level:"basic",codeExample:"cut -d':' -f1 /etc/passwd   # usernames"},{question:"What does `tail -f file | grep --line-buffered 'pattern'` do?",shortAnswer:"Follows file and outputs lines matching pattern in real time.",explanation:"`--line-buffered` forces grep to flush output immediately.",hint:"Essential for live log monitoring.",level:"advanced",codeExample:"tail -f app.log | grep --line-buffered 'ERROR'"},{question:"How to extract columns from a file that uses multiple different delimiters?",shortAnswer:"Pre‑process with `sed` to standardise delimiters, then use `cut`.",explanation:"Example: `sed 's/[|;]/ /g' file | cut -d' ' -f2`",hint:"Better to use `awk` with regex field separator.",level:"expert",codeExample:"sed 's/[|;]/ /g' data.txt | cut -d' ' -f3"},{question:"What is the purpose of `--complement` in GNU cut?",shortAnswer:"Selects all fields/bytes/characters except those specified.",explanation:"Example: `cut -f2 --complement` prints all fields except field 2.",hint:"Useful for dropping columns.",level:"advanced",codeExample:"cut -d',' -f2 --complement data.csv   # remove column 2"}],h=({fileModule:n,title:i,highlightLines:s=[]})=>{const[l,t]=o.useState(!1),a=()=>{navigator.clipboard.writeText(n),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:i}),e.jsx("button",{onClick:a,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:l?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:n.split(`
`).map((d,r)=>e.jsx("div",{className:c(s.includes(r+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:d},r))})})]})},N=({title:n,questions:i})=>{const[s,l]=o.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:n}),e.jsx("div",{className:"space-y-4",children:i.map((t,a)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>l(s===a?null:a),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:c("w-5 h-5 transition-transform duration-300",s===a&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===a&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},a))})]})},E=()=>{const i=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"320",viewBox:"0 0 600 320",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"320",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsxs("g",{fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-200",children:[e.jsx("rect",{x:"50",y:"40",width:"500",height:"20",fill:"#e2e8f0",className:"dark:fill-gray-700"}),e.jsx("text",{x:"55",y:"55",children:"Name      Age  Grade"}),e.jsx("rect",{x:"50",y:"65",width:"500",height:"20",fill:"white",className:"dark:fill-gray-800"}),e.jsx("text",{x:"55",y:"80",children:"Swadeep   20   A"}),e.jsx("rect",{x:"50",y:"90",width:"500",height:"20",fill:"#f1f5f9",className:"dark:fill-gray-750"}),e.jsx("text",{x:"55",y:"105",children:"Tuhina    21   A+"}),e.jsx("rect",{x:"50",y:"115",width:"500",height:"20",fill:"white",className:"dark:fill-gray-800"}),e.jsx("text",{x:"55",y:"130",children:"Abhronila 19   B"}),e.jsx("rect",{x:"50",y:"140",width:"500",height:"20",fill:"#f1f5f9",className:"dark:fill-gray-750"}),e.jsx("text",{x:"55",y:"155",children:"Debangshu 22   A"})]}),e.jsx("rect",{x:"48",y:"38",width:"504",height:"44",fill:"none",stroke:"#4f46e5",strokeWidth:"3",strokeDasharray:"5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;10",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"50",y:"210",fontSize:"13",fill:"#4f46e5",children:"Row selection: head -2"}),e.jsx("rect",{x:"48",y:"38",width:"60",height:"124",fill:"none",stroke:"#10b981",strokeWidth:"3",strokeDasharray:"5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;10",dur:"2s",begin:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"50",y:"240",fontSize:"13",fill:"#10b981",children:"Column selection: cut -d' ' -f1"}),e.jsx("text",{x:"50",y:"280",fontSize:"14",fontWeight:"bold",fill:"#f59e0b",children:"head -2 | cut -d' ' -f1,3"}),e.jsx("text",{x:"50",y:"300",fontSize:"12",fill:"#f59e0b",children:"→ first two rows, only Name and Grade"})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .reveal-section {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-section { animation: none; opacity: 1; transform: translateY(0); }
        }
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400",children:"Row‑wise & Column‑wise Data Selection"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master the basics of data slicing: select specific rows with `head`/`tail` and specific columns with `cut`."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 Prototypes / Signatures"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"head [-n lines] [file...]           # first N lines (default 10)"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"tail [-n lines] [file...]           # last N lines"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"cut -c LIST [file...]               # select by character positions"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"cut -d DELIMITER -f LIST [file...]  # select by fields (columns)"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," All commands write the selected data to stdout; exit 0 on success."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To extract subsets of data – first/last rows for quick inspection, specific columns for further analysis. Foundation of data manipulation pipelines."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 Row & Column Selection Explained"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Row selection:"})," ",e.jsx("code",{children:"head"})," gives you the top of a file (useful for previewing headers), ",e.jsx("code",{children:"tail"})," gives the bottom (useful for checking recent logs). Both default to 10 lines but accept ",e.jsx("code",{children:"-n"})," to specify count."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Column selection:"})," ",e.jsx("code",{children:"cut"})," extracts columns. Two modes:"]}),e.jsxs("ul",{className:"list-disc list-inside mb-3 space-y-1 ml-4",children:[e.jsxs("li",{children:[e.jsx("code",{children:"-c LIST"})," – character positions (e.g., ",e.jsx("code",{children:"cut -c 1-5,10-15"}),")"]}),e.jsxs("li",{children:[e.jsx("code",{children:"-d DELIMITER -f LIST"})," – field (column) based on a delimiter (e.g., CSV, tab). Default delimiter is tab."]})]}),e.jsx("div",{className:"mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border-l-4 border-blue-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Barrackpore College:"})," A teacher has a large CSV of student scores. She uses ",e.jsx("code",{children:"head -5 marks.csv"})," to verify columns, then ",e.jsx("code",{children:"cut -d',' -f2,4 marks.csv"})," to extract only names and grades for a report."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: head, tail, cut"}),e.jsxs("div",{className:"grid-cols-1 md:grid-cols-1 gap-1",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:f,title:"📄 head – first N lines",highlightLines:[8,12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:g,title:"📄 tail – last N lines & follow",highlightLines:[8,13,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:b,title:"✂️ cut -b (bytes)",highlightLines:[10,13]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:w,title:"✂️ cut -c (characters)",highlightLines:[8,12]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:y,title:"✂️ cut -f (fields, delimiter)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:j,title:"🔗 Combine head/tail + cut",highlightLines:[12,17]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:v,title:"📊 Practical: Log Analysis Pipeline",highlightLines:[14,20,26]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-1 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"head -n -5"})," shows all lines except last 5 (GNU)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"tail -f"})," follows growing file – perfect for live logs."]}),e.jsxs("li",{children:[e.jsx("code",{children:"cut -d' ' -f1-4"})," prints fields 1 through 4."]}),e.jsxs("li",{children:[e.jsx("code",{children:"cut -c 5-"})," prints from character 5 to end of each line."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"--output-delimiter"})," to change output separator in cut."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Space as delimiter in cut:"})," ",e.jsx("code",{children:"cut -d' ' -f2"})," treats consecutive spaces as separate delimiters. Use ",e.jsx("code",{children:"tr -s ' '"})," first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Cut does not re‑order columns:"})," ",e.jsx("code",{children:"-f2,1"})," still outputs column 2 then 1 but prints original order? Actually it prints in the order given (GNU). Check man."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Default tail shows last 10 lines, not first."})," Confusing for beginners."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using head/tail on binary files"})," may produce terminal‑breaking output. Use ",e.jsx("code",{children:"strings"})," first."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices & Beginner‑Safe Habits"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("p",{children:["✔️ Preview large files with ",e.jsx("code",{children:"head"})," before processing with ",e.jsx("code",{children:"cut"}),"."]}),e.jsxs("p",{children:["✔️ Use ",e.jsx("code",{children:"tail -n +2"})," to skip header row (start from line 2)."]}),e.jsxs("p",{children:["✔️ Quote delimiters that are special to shell: ",e.jsx("code",{children:"cut -d '|'"}),"."]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("p",{children:["✔️ Combine with ",e.jsx("code",{children:"sed"})," to normalise whitespace before cutting fields."]}),e.jsxs("p",{children:["✔️ Always check the number of columns with ",e.jsx("code",{children:"head -1 | wc -c"})," before using ",e.jsx("code",{children:"cut -c"}),"."]})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-1 gap-1 mt-2",children:[e.jsxs("li",{children:["☐ I can show first 5 lines with ",e.jsx("code",{children:"head -5"}),"."]}),e.jsxs("li",{children:["☐ I can show last 20 lines with ",e.jsx("code",{children:"tail -20"}),"."]}),e.jsxs("li",{children:["☐ I can follow a log with ",e.jsx("code",{children:"tail -f"}),"."]}),e.jsxs("li",{children:["☐ I can extract columns by character positions (",e.jsx("code",{children:"-c"}),")."]}),e.jsxs("li",{children:["☐ I can extract fields by delimiter (",e.jsx("code",{children:"-d',' -f2"}),")."]}),e.jsxs("li",{children:["☐ I can pipe ",e.jsx("code",{children:"head"})," into ",e.jsx("code",{children:"cut"})," to preview first few columns."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:`You have a CSV file with 1 million rows. You only need to see the "email" column (the 3rd column) for the first 50 rows. Can you write a single pipeline? What if the CSV uses "|" as delimiter? Try changing the delimiter option in cut. Observe: cut -d'|' -f3. Now imagine the file uses multiple spaces – how would you handle that?`})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-blue-700 dark:text-blue-300",children:["Sukanta Hui — Master Educator (since 1998, ",i," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for Row & Column Selection:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:`"At Naihati, I give students a messy attendance log and ask: 'Who were present yesterday?' They need to use tail to get the last day's entries, then cut to extract names – they learn pipelines naturally."`}),e.jsxs("li",{children:["Always demonstrate ",e.jsx("code",{children:"head -5 file | cut ..."})," – it's the most common real‑world pattern for data exploration."]}),e.jsx("li",{children:"Remind that `cut` cannot reorder columns; for that you need `awk` or `paste`. Build curiosity for later topics."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"Data selection is like using a scalpel – precise and powerful. Master head, tail, and cut, and you will slice through any text file with ease." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(N,{title:"❓ Row & Column Selection – 30 Expert FAQs",questions:k})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 0: Row‑wise & Column‑wise Data Selection – The Foundation of Text Processing"})]})]})},de=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),S=`#!/bin/bash
# cut_delimiters.sh - Using different delimiters with -d
cat > data.txt <<EOF
apple,banana,cherry
one|two|three
first:second:third
EOF

echo "=== Comma delimiter ==="
cut -d',' -f2 data.txt

echo -e "\\n=== Pipe delimiter (note quoting) ==="
cut -d'|' -f2 data.txt

echo -e "\\n=== Colon delimiter ==="
cut -d':' -f2 data.txt

echo -e "\\n=== Multiple fields with comma delimiter ==="
cut -d',' -f1,3 data.txt

# Cleanup
rm data.txt`,C=`#!/bin/bash
# cut_complement.sh - Using --complement to exclude fields
cat > employees.txt <<EOF
ID:Name:Dept:Salary
101:Swadeep:IT:50000
102:Tuhina:HR:45000
103:Abhronila:Finance:55000
EOF

echo "=== All fields ==="
cut -d':' -f1-4 employees.txt

echo -e "\\n=== Exclude Salary (field 4) ==="
cut -d':' -f4 --complement employees.txt

echo -e "\\n=== Exclude ID and Dept (fields 1 and 3) ==="
cut -d':' -f1,3 --complement employees.txt

# Cleanup
rm employees.txt`,A=`#!/bin/bash
# cut_output_delimiter.sh - Change output separator
cat > data.csv <<EOF
Name,Age,City
Swadeep,20,Barrackpore
Tuhina,21,Shyamnagar
EOF

echo "=== Default output delimiter (same as input) ==="
cut -d',' -f1,3 data.csv

echo -e "\\n=== Change output delimiter to '|' ==="
cut -d',' -f1,3 --output-delimiter='|' data.csv

echo -e "\\n=== Change output delimiter to space ==="
cut -d',' -f2,3 --output-delimiter=' ' data.csv

echo -e "\\n=== Multiple character delimiter? Not possible. Use sed after cut. ==="
cut -d',' -f1-3 --output-delimiter=' -> ' data.csv

# Cleanup
rm data.csv`,F=`#!/bin/bash
# cut_field_ranges.sh - Field ranges and lists
cat > data.txt <<EOF
1 2 3 4 5 6 7 8 9 10
a b c d e f g h i j
EOF

echo "=== Fields 1-3 (using tab delimiter) ==="
cut -f1-3 data.txt

echo -e "\\n=== Fields 2,4,6-8 ==="
cut -f2,4,6-8 data.txt

echo -e "\\n=== Fields 5 to end ==="
cut -f5- data.txt

echo -e "\\n=== Fields up to 4 (1-4) ==="
cut -f-4 data.txt

# Cleanup
rm data.txt`,_=`#!/bin/bash
# cut_practical_cases.sh - Real-world scenarios
# 1. Extract usernames from /etc/passwd style
cat > passwd.txt <<EOF
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
Swadeep:x:1001:1001:Swadeep:/home/swadeep:/bin/bash
EOF

echo "=== Usernames (field 1) from passwd ==="
cut -d':' -f1 passwd.txt

# 2. HTTP access log: extract IP and status code
cat > access.log <<EOF
192.168.1.10 - - [01/Jan/2025] "GET /index.html" 200 1024
192.168.1.20 - - [01/Jan/2025] "POST /login" 401 512
EOF

echo -e "\\n=== IP and Status from Apache log (space delimiter) ==="
cut -d' ' -f1,9 access.log

# 3. Fixed-width file: extract characters 2-5
cat > fixed.txt <<EOF
ABCDEFGH
12345678
EOF

echo -e "\\n=== Fixed-width: characters 2-5 ==="
cut -c2-5 fixed.txt

# Cleanup
rm passwd.txt access.log fixed.txt`,T=`#!/bin/bash
# cut_pipeline_tricks.sh - Advanced pipelines
cat > sales.csv <<EOF
Date,Product,Quantity,Price
2025-01-01,Widget,10,100
2025-01-02,Gadget,5,200
2025-01-03,Widget,7,150
2025-01-04,Thingy,3,300
EOF

echo "=== 1. Extract Product and Quantity, then sort by Quantity ==="
cut -d',' -f2,3 sales.csv | tail -n +2 | sort -t',' -k2 -n

echo -e "\\n=== 2. Show only products sold > 5 units ==="
cut -d',' -f2,3 sales.csv | tail -n +2 | awk -F',' '$2>5 {print $1}'

echo -e "\\n=== 3. Transform CSV to space-separated with custom header ==="
echo "Product Price"
cut -d',' -f2,3 --output-delimiter=' ' sales.csv | tail -n +2

echo -e "\\n=== 4. Count of each product (using cut + sort + uniq) ==="
cut -d',' -f2 sales.csv | tail -n +2 | sort | uniq -c

# Cleanup
rm sales.csv`,I=[{question:"What does `cut -d',' -f2 file` do?",shortAnswer:"Extracts the second comma‑separated field from each line.",explanation:"`-d` sets delimiter to comma, `-f2` selects the second field.",hint:"Field numbering starts at 1.",level:"basic",codeExample:"echo 'a,b,c' | cut -d',' -f2   # b"},{question:"How to extract multiple non‑contiguous fields with cut?",shortAnswer:"Use comma‑separated list: `-f1,3,5`.",explanation:"You can also mix ranges: `-f1-3,5,7-9`.",hint:"No spaces after commas.",level:"basic",codeExample:"cut -d':' -f1,3,5 /etc/passwd"},{question:"What is the default field delimiter for cut?",shortAnswer:"Tab character.",explanation:"If you don't specify `-d`, cut expects tabs as field separators.",hint:"Use `-d$'\\t'` explicitly if needed.",level:"basic",codeExample:"cut -f2 tab_separated.txt"},{question:"How to change the output delimiter in cut?",shortAnswer:"Use `--output-delimiter='string'`.",explanation:"Works only in field mode (`-f`), not in character/byte mode.",hint:"Example: `--output-delimiter='|'`",level:"intermediate",codeExample:"cut -d',' -f1,3 --output-delimiter='|' data.csv"},{question:"What does `cut --complement -f2` do?",shortAnswer:"Prints all fields except field 2.",explanation:"`--complement` inverts the selection.",hint:"Useful for dropping columns.",level:"intermediate",codeExample:"echo 'a,b,c' | cut -d',' --complement -f2   # a,c"},{question:"How to extract characters 5 to 10 from each line?",shortAnswer:"`cut -c5-10 file`.",explanation:"Ranges are inclusive.",hint:"`-c5-` means from character 5 to end of line.",level:"basic",codeExample:"echo 'hello world' | cut -c7-11   # 'world'"},{question:"What is the difference between `-c` and `-b` in cut?",shortAnswer:"`-c` works on characters (respects multibyte), `-b` works on raw bytes.",explanation:"For ASCII, they are identical. For UTF‑8, `-b` might cut inside a multibyte char → corrupted output.",hint:"Use `-c` for human‑readable text.",level:"intermediate",codeExample:"echo 'αβγ' | cut -b1   # partial byte; use -c1 for 'α'"},{question:"Can cut reorder fields? For example, print field 3 then field 1?",shortAnswer:"GNU cut respects the order you specify: `cut -f3,1` prints field 3, then field 1.",explanation:"Other implementations may always print in original order. Test on your system.",hint:"For portability, use `awk '{print $3,$1}'`.",level:"advanced",codeExample:"echo 'a b c' | cut -d' ' -f3,1   # GNU: c a"},{question:"How to extract fields from a file with spaces as delimiter but multiple spaces?",shortAnswer:"`cut` treats each space as separate delimiter → empty fields. Use `tr -s ' '` first: `tr -s ' ' | cut -d' ' -f2`",explanation:"Better: use `awk '{print $2}'` which handles multiple spaces automatically.",hint:"`awk` is more robust.",level:"advanced",codeExample:"echo 'a   b   c' | tr -s ' ' | cut -d' ' -f2"},{question:"What happens if a line has fewer fields than requested?",shortAnswer:"cut prints nothing for that line (empty line).",explanation:"No error; missing fields result in blank output.",hint:"Filter first with `awk -F',' 'NF>=3' file` if needed.",level:"advanced",codeExample:"echo 'a,b' | cut -d',' -f3   # empty output"},{question:"How to use cut with `-d` for a delimiter that is a newline?",shortAnswer:"Not possible; cut works line‑by‑line and cannot change line delimiter.",explanation:"Use `tr` or `sed` to replace newlines first if needed.",hint:"For record separators other than newline, use `awk`.",level:"expert",codeExample:"# Not possible"},{question:"What is the purpose of `--output-delimiter` with character/byte mode?",shortAnswer:"It does nothing; `--output-delimiter` only works with field mode (`-f`).",explanation:"In character/byte mode, output is concatenated without separators.",hint:"No workaround; if you need separators, use `sed` or `awk`.",level:"advanced",codeExample:"cut -c1-3 --output-delimiter='|' file   # ignores output-delimiter"},{question:"How to print fields 1,2,3,5,7-9 with cut?",shortAnswer:"`cut -d',' -f1-3,5,7-9 file`.",explanation:"Ranges and single fields can be mixed with commas.",hint:"Ranges are inclusive.",level:"intermediate",codeExample:"cut -f1-3,5,7-9 data.tsv"},{question:"Why does cut sometimes output nothing even though fields exist?",shortAnswer:"You might have forgotten `-d` and cut is using default delimiter (tab).",explanation:"Check your delimiter and ensure it matches the file.",hint:"Use `cat -A file` to see tabs (displayed as `^I`).",level:"basic",codeExample:"cat -A file | cut -f2"},{question:"How to get the last field of each line using cut?",shortAnswer:"Cut doesn't support 'last field'. Use `rev | cut -d' ' -f1 | rev`.",explanation:"Reverse the line, cut first field (which was last), reverse back.",hint:"Or use `awk '{print $NF}'`.",level:"advanced",codeExample:"echo 'a b c' | rev | cut -d' ' -f1 | rev   # c"},{question:"What is the performance of cut compared to other tools?",shortAnswer:"cut is very fast for simple column extraction, often faster than awk.",explanation:"It is written in C and optimised for streaming, line‑by‑line processing.",hint:"Use cut when you don't need complex field processing.",level:"expert",codeExample:"time cut -d',' -f2 huge.csv"},{question:"How to cut by byte positions but handle multibyte gracefully?",shortAnswer:"You can't; use `-c` for character‑aware cutting. Or use `iconv -f UTF-8 -t ASCII//TRANSLIT` to convert first.",explanation:"Byte cutting on UTF‑8 may break characters.",hint:"Avoid `-b` unless you know the file is ASCII.",level:"expert",codeExample:"iconv -f UTF-8 -t ASCII//TRANSLIT file | cut -b1-10"},{question:"How to remove the first column (field) using cut?",shortAnswer:"`cut -f2- file` (if tab delimiter) or `cut -d',' -f2- file` for CSV.",explanation:"`-f2-` means fields 2 to end.",hint:"Or `cut --complement -f1`",level:"intermediate",codeExample:"echo 'a,b,c' | cut -d',' -f2-   # b,c"},{question:"What does `cut -c-10` mean?",shortAnswer:"Characters from start to position 10 (first 10 characters).",explanation:"`-c-10` is a range from 1 to 10 inclusive.",hint:"Same as `cut -c1-10`.",level:"basic",codeExample:"echo '1234567890abc' | cut -c-10   # 1234567890"},{question:"How to use cut with a delimiter that is a backslash?",shortAnswer:"Escape it: `cut -d'\\' -f2 file`.",explanation:"Backslash is special to shell and to cut; need proper quoting.",hint:"Use single quotes and double backslash.",level:"advanced",codeExample:"echo 'a\\b\\c' | cut -d'\\' -f2   # b"},{question:"Can cut handle multi‑character delimiters (e.g., '::')?",shortAnswer:"No, cut only supports single‑character delimiters.",explanation:"For multi‑character delimiters, use `awk` with `-F'::'` or `sed`.",hint:"`cut` is limited; time to learn `awk`.",level:"advanced",codeExample:"# Use awk: awk -F'::' '{print $2}' file"},{question:"What is the difference between `cut -f1,2` and `cut -f1,2 --output-delimiter=','` when input delimiter is tab?",shortAnswer:"Without `--output-delimiter`, output uses tab to separate fields. With `,`, it uses commas.",explanation:"You can change the output format without changing the input.",hint:"Useful for converting TSV to CSV.",level:"intermediate",codeExample:"cut -f1,2 --output-delimiter=',' file.tsv > file.csv"},{question:"How to extract a range of characters excluding a middle part (e.g., characters 1-5 and 10-15)?",shortAnswer:"`cut -c1-5,10-15 file`.",explanation:"Specify multiple ranges separated by commas.",hint:"Works for both `-c` and `-f`.",level:"basic",codeExample:"cut -c1-5,10-15 fixed_width.txt"},{question:"Why does `cut -d' ' -f2` fail on lines like 'a  b  c'?",shortAnswer:"Because consecutive spaces create empty fields. `-f2` prints empty if there are multiple spaces before the second token.",explanation:"`cut` treats each space as delimiter → fields: space, space, etc.",hint:"Use `tr -s ' '` or `awk '{print $2}'`.",level:"advanced",codeExample:"echo 'a  b  c' | cut -d' ' -f2   # empty output"},{question:"How to use cut with standard input (no file)?",shortAnswer:"Just pipe into cut: `echo 'a,b,c' | cut -d',' -f2`.",explanation:"If no file is given, cut reads from stdin.",hint:"Can also use `cut -d',' -f2 < file`.",level:"basic",codeExample:"cat file | cut -d' ' -f1"},{question:"What is the maximum field number cut can handle?",shortAnswer:"Limited by system memory and line length, but practically no fixed limit.",explanation:"cut reads lines one at a time, so field numbers can be very large.",hint:"However, huge field numbers will be slow.",level:"expert",codeExample:"# Works: cut -f1000000 huge_file (if line has that many fields)"},{question:"How to preserve the original line when a field is missing and still output something?",shortAnswer:`cut cannot; it outputs empty line. Use awk for conditional output: awk -F',' '{print ($3?$3:"N/A")}'`,explanation:"awk gives you full control.",hint:"For complex logic, switch to awk.",level:"expert",codeExample:`echo 'a,b' | awk -F',' '{print ($3?$3:"empty")}'   # empty`},{question:"How to use `cut` with null byte as delimiter (e.g., output of `find -print0`)?",shortAnswer:"GNU cut supports -z (zero‑terminated lines) but not null delimiter for fields. Use awk -F'\\\\0'.",explanation:"Null‑delimited data is rare; cut isn't designed for it.",hint:"Use xargs -0 for such cases.",level:"expert",codeExample:"find . -print0 | cut -z -d'/' -f2   # may not work as expected"},{question:"What does `cut -f1 --complement` do?",shortAnswer:"Prints all fields except field 1.",explanation:"Equivalent to cut -f2- but clearer intent for removing column 1.",hint:"Use --complement for better readability when excluding columns.",level:"intermediate",codeExample:"echo 'a b c' | cut -d' ' -f1 --complement   # b c"},{question:"How to extract the 3rd character from each line using cut?",shortAnswer:"cut -c3 file.",explanation:"Single position, no range needed.",hint:"Remember counting starts at 1.",level:"basic",codeExample:"echo 'abcde' | cut -c3   # c"}],p=({fileModule:n,title:i,highlightLines:s=[]})=>{const[l,t]=o.useState(!1),a=()=>{navigator.clipboard.writeText(n),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:i}),e.jsx("button",{onClick:a,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:l?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:n.split(`
`).map((d,r)=>e.jsx("div",{className:c(s.includes(r+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:d},r))})})]})},U=({title:n,questions:i})=>{const[s,l]=o.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:n}),e.jsx("div",{className:"space-y-4",children:i.map((t,a)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>l(s===a?null:a),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:c("w-5 h-5 transition-transform duration-300",s===a&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===a&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},a))})]})},q=()=>{const i=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"280",viewBox:"0 0 600 280",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"280",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"Input:"}),e.jsx("rect",{x:"80",y:"25",width:"450",height:"28",rx:"4",fill:"#e2e8f0",className:"dark:fill-gray-700"}),e.jsx("text",{x:"90",y:"45",fontSize:"13",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Field1:Field2:Field3:Field4:Field5"}),e.jsx("rect",{x:"30",y:"80",width:"540",height:"120",rx:"8",fill:"#f1f5f9",className:"dark:fill-gray-800",stroke:"#cbd5e1",strokeWidth:"1"}),e.jsx("text",{x:"50",y:"105",fontSize:"14",fontWeight:"bold",fill:"#4f46e5",children:"cut -d ':' -f 1,3,5"}),e.jsx("text",{x:"50",y:"125",fontSize:"12",fill:"#475569",className:"dark:fill-gray-400",children:"→ Extract fields 1,3,5 (Field1, Field3, Field5)"}),e.jsx("text",{x:"50",y:"150",fontSize:"14",fontWeight:"bold",fill:"#10b981",children:"cut -c 1-5,10-14"}),e.jsx("text",{x:"50",y:"170",fontSize:"12",fill:"#475569",className:"dark:fill-gray-400",children:"→ Extract character positions 1‑5 and 10‑14"}),e.jsx("text",{x:"50",y:"195",fontSize:"14",fontWeight:"bold",fill:"#f59e0b",children:"cut -f 2 --complement"}),e.jsx("text",{x:"50",y:"215",fontSize:"12",fill:"#475569",className:"dark:fill-gray-400",children:"→ All fields except field 2"}),e.jsx("rect",{x:"30",y:"80",width:"540",height:"120",rx:"8",fill:"none",stroke:"#f59e0b",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;200",dur:"4s",repeatCount:"indefinite"})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .reveal-section {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-section { animation: none; opacity: 1; transform: translateY(0); }
        }
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400",children:"Using cut Command with Different Options"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `cut` – the Swiss Army knife for extracting columns: delimiters, ranges, complement, and custom outputs."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 cut Command Syntax Variations"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut OPTION... [FILE]..."}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Field mode (column extraction)"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut -d DELIMITER -f LIST [FILE]"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut -f LIST [FILE]               # delimiter is TAB"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Character/byte mode"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut -c LIST [FILE]               # by character positions"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut -b LIST [FILE]               # by byte positions"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Additional options"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut --complement -f LIST [FILE]  # select all except LIST"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"cut --output-delimiter=STRING    # change output separator"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Prints selected parts of each line; exit 0 unless error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," Efficiently extract columns, character ranges, or byte sequences from text files – ideal for data processing, log analysis, and format conversion."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 Understanding cut Options"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Field mode (`-f`):"})," Splits each line into fields based on a delimiter (`-d`). Default delimiter is tab. Useful for CSV, TSV, `/etc/passwd` (colon), and log files with consistent separators."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Character/Byte mode (`-c`, `-b`):"})," Extracts fixed‑width columns by character or byte position. `-c` respects multibyte characters (UTF‑8), `-b` works on raw bytes."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Complement (`--complement`):"})," Inverts selection – prints all fields/characters except those listed. Great for removing columns."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Output delimiter (`--output-delimiter`):"})," Changes the separator used when printing selected fields. Default is the input delimiter."]}),e.jsx("div",{className:"mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border-l-4 border-green-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Shyamnagar IT Park:"})," A developer needs to generate a report from a pipe‑separated log. She uses `cut -d'|' -f2,4,6` to extract specific columns, then `--output-delimiter=';'` to produce a semicolon‑separated CSV. Later, to hide a sensitive column, she uses `cut --complement -f3`."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: cut Options in Action"}),e.jsxs("div",{className:"grid-cols-1 md:grid-cols-1 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:S,title:"🔧 Different Delimiters (-d)",highlightLines:[10,14,18,24]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:C,title:"🔄 Complement (--complement)",highlightLines:[10,15]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:A,title:"📤 Output Delimiter (--output-delimiter)",highlightLines:[10,15]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:F,title:"📏 Field Ranges (1-3, 5, 7-)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:_,title:"🧪 Practical Use Cases",highlightLines:[14,20,26]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:T,title:"🔗 Pipeline Tricks & Performance",highlightLines:[12,18,24,30]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/20 dark:to-teal-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use `--output-delimiter` to transform formats:"})," Convert CSV to space‑separated quickly."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine `--complement` to drop columns:"})," `cut --complement -f2,5` keeps everything except columns 2 and 5."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Quote delimiters that are shell special:"})," `cut -d '|'` / `cut -d '$'` / `cut -d '!'`."]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `-c` for fixed‑width log files where columns align by character."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Speed tip:"})," `cut` is faster than `awk` for simple column extraction on huge files."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Multiple spaces as delimiter:"})," `cut` treats each space separately → empty fields. Use `tr -s ' '` or `awk`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to specify `-d` when delimiter is not tab:"})," Defaults to tab, resulting in only one field."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `-f` without `-d` on CSV:"})," It won't split on commas."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `--output-delimiter` works with `-c`:"})," It does not; it's only for field mode."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `-b` vs `-c` with Unicode:"})," `-b` can cut in the middle of a multibyte character → corrupted output."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Always specify `-d` explicitly when not using tab."}),e.jsx("p",{children:"✔️ For multi‑character delimiters, use `awk` (cut only supports single character)."}),e.jsx("p",{children:"✔️ Use `head` to preview before cutting: `head -5 file | cut ...`."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Quote delimiter to avoid shell interpretation: `-d ';'`."}),e.jsx("p",{children:"✔️ Use `--complement` for readability instead of listing many fields."}),e.jsx("p",{children:"✔️ For fixed‑width columns, `-c` is more intuitive than `-b` for humans."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can extract fields with `-d` and `-f`."}),e.jsx("li",{children:"☐ I can use ranges: `-f1-3,5,7-`."}),e.jsx("li",{children:"☐ I can exclude fields with `--complement`."}),e.jsx("li",{children:"☐ I can change output separator with `--output-delimiter`."}),e.jsx("li",{children:"☐ I can extract characters with `-c` and bytes with `-b`."}),e.jsx("li",{children:"☐ I understand the difference between `-c` (UTF‑8 safe) and `-b` (byte level)."}),e.jsx("li",{children:"☐ I know that cut does NOT reorder fields – they print in the order they appear in the line (or as specified? GNU cut respects LIST order)."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:'You have a file with lines like "ID:1234:Name:Swadeep:Score:85". Using cut, how would you extract only the name and score? What delimiter would you choose? Now, suppose you want the output to be "Swadeep scored 85". Can you combine cut with something else to rearrange the order? (Hint: cut alone cannot reorder; you might need paste or awk). Observe how --output-delimiter works – can you make it output a space and then the word "scored"?'})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-green-700 dark:text-green-300",children:["Sukanta Hui — Master Educator (since 1998, ",i," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for cut Command Options:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:"\"At Ichapur, I gave students a messy `/etc/passwd` dump and asked them to extract usernames and home directories. They quickly learned `-d':'` and `-f1,6`. Then I introduced `--output-delimiter=' -> '` to make the output readable.\""}),e.jsx("li",{children:"Emphasise that `cut` is limited to one character delimiter. When they encounter multi‑character delimiters, it's time to introduce `awk` in next topics."}),e.jsx("li",{children:"Classroom exercise: Take a CSV of student marks and use `cut --complement` to drop the 'ID' column, then `--output-delimiter='|'` to produce a pipe‑separated file."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"The power of `cut` is its simplicity – it does one thing perfectly. Master it, and you\'ll never fear column extraction again." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(U,{title:"❓ cut Command – 30 Expert FAQs",questions:I})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 1: Using cut command with different options – Precision Column Extraction"})]})]})},he=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),L=`#!/bin/bash
# paste_basic.sh - Basic paste with default tab delimiter
cat > names.txt <<EOF
Alice
Bob
Charlie
EOF

cat > scores.txt <<EOF
85
92
78
EOF

echo "=== Paste names and scores side by side ==="
paste names.txt scores.txt

echo -e "\\n=== Paste with custom delimiter (space) ==="
paste -d ' ' names.txt scores.txt

# Cleanup
rm names.txt scores.txt`,O=`#!/bin/bash
# paste_delimiters.sh - Using different delimiters
cat > col1.txt <<EOF
A
B
C
EOF

cat > col2.txt <<EOF
1
2
3
EOF

cat > col3.txt <<EOF
X
Y
Z
EOF

echo "=== Tab delimiter (default) ==="
paste col1.txt col2.txt col3.txt

echo -e "\\n=== Comma delimiter (CSV) ==="
paste -d ',' col1.txt col2.txt col3.txt

echo -e "\\n=== Custom delimiter '|' ==="
paste -d '|' col1.txt col2.txt col3.txt

echo -e "\\n=== Multiple delimiters (cyclical) ==="
# First separator between col1-col2 is ':', between col2-col3 is ',', then repeats
paste -d ':,' col1.txt col2.txt col3.txt

# Cleanup
rm col1.txt col2.txt col3.txt`,D=`#!/bin/bash
# paste_serial.sh - Serial mode (-s) merges lines of a single file across columns
cat > data.txt <<EOF
Line1
Line2
Line3
Line4
EOF

echo "=== Normal paste (one column) ==="
paste data.txt

echo -e "\\n=== Serial paste (-s): lines become columns in one row ==="
paste -s data.txt

echo -e "\\n=== Serial with custom delimiter ==="
paste -s -d ',' data.txt

echo -e "\\n=== Multiple files in serial mode ==="
cat > a.txt <<EOF
a1
a2
EOF
cat > b.txt <<EOF
b1
b2
EOF
paste -s a.txt b.txt

# Cleanup
rm data.txt a.txt b.txt`,P=`#!/bin/bash
# paste_multifile.sh - Pasting more than two files
cat > math.txt <<EOF
Algebra
Geometry
Calculus
EOF

cat > physics.txt <<EOF
Mechanics
Thermodynamics
Optics
EOF

cat > cs.txt <<EOF
Programming
Algorithms
Databases
EOF

echo "=== Paste three files ==="
paste math.txt physics.txt cs.txt

echo -e "\\n=== With semicolon delimiter ==="
paste -d ';' math.txt physics.txt cs.txt

# Cleanup
rm math.txt physics.txt cs.txt`,W=`#!/bin/bash
# paste_practical.sh - Real-world: building CSV from separate files
cat > names.txt <<EOF
Swadeep
Tuhina
Abhronila
Debangshu
EOF

cat > ages.txt <<EOF
20
21
19
22
EOF

cat > grades.txt <<EOF
A
A+
B
A
EOF

echo "=== Create CSV header + data ==="
echo "Name,Age,Grade" > report.csv
paste -d ',' names.txt ages.txt grades.txt >> report.csv
cat report.csv

echo -e "\\n=== Convert to space-separated for readability ==="
paste -d ' ' names.txt ages.txt grades.txt | column -t

# Cleanup
rm names.txt ages.txt grades.txt report.csv`,H=`#!/bin/bash
# paste_pipeline.sh - Using paste with pipes and process substitution
# Simulated: create two columns from different commands

echo "=== Column 1: current directory filenames (ls -1) ==="
ls -1 *.sh 2>/dev/null | head -5 > /tmp/col1.txt

echo "=== Column 2: file sizes (ls -l) ==="
ls -l *.sh 2>/dev/null | awk '{print $5}' | head -5 > /tmp/col2.txt

echo "=== Paste filenames and sizes side by side ==="
paste /tmp/col1.txt /tmp/col2.txt | column -t

# Using stdin with '-'
echo -e "\\n=== Paste output of echo with content of a file ==="
echo -e "Header\\nData1\\nData2" > /tmp/data.txt
echo "Title" | paste - /tmp/data.txt

# Process substitution example (bash only, not for sh)
echo -e "\\n=== Using process substitution (bash) ==="
if [ -n "$BASH_VERSION" ]; then
    paste <(echo -e "Name\\nAge") <(echo -e "Swadeep\\n20")
fi

# Cleanup
rm -f /tmp/col1.txt /tmp/col2.txt /tmp/data.txt`,z=[{question:"What does `paste file1 file2` do?",shortAnswer:"Merges corresponding lines from file1 and file2 side‑by‑side with tab delimiter.",explanation:"Line 1 of file1 is placed, then tab, then line 1 of file2.",hint:"Opposite of `cut`.",level:"basic",codeExample:"paste names.txt scores.txt"},{question:"How to change the delimiter when pasting?",shortAnswer:"Use `-d` option: `paste -d',' file1 file2`.",explanation:"The delimiter can be any character, or multiple characters (cyclically).",hint:"`-d '|'` for pipe‑separated.",level:"basic",codeExample:"paste -d':' file1 file2"},{question:"What does `paste -s file` do?",shortAnswer:"Serial mode: pastes all lines of the single file into one row (across columns).",explanation:"Converts a vertical list into a horizontal series.",hint:"Useful for transposing data.",level:"intermediate",codeExample:"paste -s -d',' data.txt   # one comma‑separated row"},{question:"How to paste three or more files together?",shortAnswer:"Simply list them: `paste file1 file2 file3`.",explanation:"Each file contributes one column; columns separated by delimiter.",hint:"All files are read in parallel line by line.",level:"basic",codeExample:"paste col1.txt col2.txt col3.txt"},{question:"What happens if files have different line counts?",shortAnswer:"paste outputs lines until the longest file ends, leaving empty fields for shorter files.",explanation:"Missing fields are empty (no delimiter between them?). Actually delimiter appears but nothing between.",hint:"Be careful; you may need to pad shorter files.",level:"intermediate",codeExample:`echo -e '1
2' | paste - <(echo 'a')   # Output: '1 a', then '2 '`},{question:"How to use standard input with paste?",shortAnswer:"Use `-` as filename: `command | paste - file2`.",explanation:"The `-` represents stdin, which is read as one of the columns.",hint:"Example: `cut -f1 file | paste - file2`.",level:"intermediate",codeExample:"echo 'hello' | paste - /tmp/other.txt"},{question:"Can paste take output from two commands directly? (process substitution)",shortAnswer:"Yes, in bash: `paste <(cmd1) <(cmd2)`.",explanation:"Process substitution creates temporary file descriptors that behave like files.",hint:"Useful for combining outputs without writing temp files.",level:"advanced",codeExample:"paste <(ls -1) <(ls -l | awk '{print $5}')"},{question:"What is the default delimiter for paste?",shortAnswer:"Tab character (\\t).",explanation:"Unless changed with `-d`, paste uses tab to separate columns.",hint:"Use `cat -A` to see tabs as `^I`.",level:"basic",codeExample:"paste file1 file2 | cat -A"},{question:"How to produce comma‑separated output (CSV) from paste?",shortAnswer:"Use `-d ','`.",explanation:"Example: `paste -d ',' names.txt scores.txt > output.csv`.",hint:"Combine with header row echoed first.",level:"basic",codeExample:"echo 'Name,Score' | cat - <(paste -d',' names.txt scores.txt)"},{question:"What does `paste -d ':,' file1 file2 file3` do?",shortAnswer:"Uses delimiters cyclically: `:` between col1 & col2, `,` between col2 & col3, then repeats for more files.",explanation:"If more than 2 files, the list of delimiters cycles.",hint:"Uncommon but powerful for complex formatting.",level:"expert",codeExample:"paste -d '|;' a b c   # a|b;c"},{question:"How to join two files but only the first N lines?",shortAnswer:"Use `head` on each file before pasting: `paste <(head -10 file1) <(head -10 file2)`.",explanation:"Or use `head` combined with process substitution.",hint:"Even works with different numbers of lines.",level:"advanced",codeExample:"paste <(head -5 file1) <(head -3 file2)"},{question:"What is the difference between `paste file1 file2` and `pr -T -s' ' file1 file2`?",shortAnswer:"Both merge files horizontally, but `pr` has more formatting options.",explanation:"`paste` is simpler and faster for plain merging.",hint:"Stick with `paste` for basic column Joins.",level:"advanced",codeExample:"pr -T -s' ' file1 file2"},{question:"How to use paste to add a header row to a dataset?",shortAnswer:"`echo -e 'Col1\\tCol2' | paste - data.txt`",explanation:"The `-` reads the header from stdin, then paste merges it as the first row.",hint:"Works with custom delimiters too.",level:"intermediate",codeExample:"echo 'Name,Score' | paste -d',' - data.csv"},{question:"Does paste modify the original files?",shortAnswer:"No, paste only reads files and writes to stdout, leaving originals unchanged.",explanation:"Redirect output to a new file to save.",hint:"Always safe to use without backup.",level:"basic",codeExample:"paste a b > combined.txt"},{question:"How to paste files in vertical direction (i.e., concatenate)?",shortAnswer:"`cat file1 file2` for vertical concatenation; `paste` is for horizontal.",explanation:"`paste` is the opposite of `cat` – it merges across, not down.",hint:"If you want rows, just use `cat`.",level:"basic",codeExample:"cat file1 file2 > vertical.txt"},{question:"How to create a table of contents from two lists using paste?",shortAnswer:"`paste -d '.' chapters.txt pages.txt > toc.txt`.",explanation:"Creates lines like `Chapter1.5` if chapters.txt has `Chapter1` and pages.txt has `5`.",hint:"Delimiter can be anything.",level:"intermediate",codeExample:"paste -d ' - ' titles.txt authors.txt"},{question:"What happens if you paste a single file without `-s`?",shortAnswer:"It outputs the file unchanged (one column).",explanation:"Pasting one file is equivalent to `cat` but each line becomes a single column.",hint:"Useful for aligning with `column -t`.",level:"basic",codeExample:"paste single.txt   # same as cat single.txt"},{question:"How to paste two files but swap the column order?",shortAnswer:"`paste file2 file1`.",explanation:"Order of files determines order of columns.",hint:"Can't reorder within a file; use `cut` before pasting.",level:"basic",codeExample:"paste scores.txt names.txt"},{question:"Why does `paste -d' ' file1 file2` produce double spaces sometimes?",shortAnswer:"Because the input lines may contain trailing spaces or the delimiter is added to existing spaces.",explanation:"Use `paste -d ' '` but if data has spaces, it's ambiguous.",hint:"Consider using a unique delimiter then translate.",level:"advanced",codeExample:"paste -d'|' file1 file2 | tr '|' ' '"},{question:"How to use paste to combine every two lines of a single file into one line?",shortAnswer:"`paste -d' ' - - < file` (two dashes).",explanation:"Each dash represents one column; two dashes read two lines per row.",hint:"Number of dashes = number of fields per row.",level:"expert",codeExample:"paste -d',' - - < file.txt   # two lines merged with comma"},{question:"What is the performance of paste on very large files?",shortAnswer:"Very efficient; reads files sequentially in parallel, line by line, using minimal memory.",explanation:"It doesn't load entire files, only current line(s).",hint:"Suitable for multi‑gigabyte files.",level:"expert",codeExample:"time paste huge1.txt huge2.txt > /dev/null"},{question:"How to pad shorter files with a default value instead of empty fields?",shortAnswer:"`paste` cannot pad; pre‑process with `awk` or `sed` to add missing lines.",explanation:"Example: `awk '{print $0} END {for(i=NR;i<max;i++) print \"\"}'`",hint:"Or use `pr` with `-e` and `-s`.",level:"expert",codeExample:"# Complex; consider using `join` for relational data."},{question:"What does `paste - - - < file` do with 3 dashes?",shortAnswer:"Reads three lines of file at a time and pastes them side‑by‑side in one row (three columns).",explanation:"Each dash is a placeholder for one column reading from stdin.",hint:"Useful for converting vertical to wide format.",level:"expert",codeExample:"seq 9 | paste - - -   # three rows, three columns"},{question:"How to combine `paste` with `column -t` for aligned output?",shortAnswer:"`paste file1 file2 | column -t`.",explanation:"`column -t` formats the tab‑separated output into nicely aligned columns.",hint:"Human‑readable tables without extra tools.",level:"intermediate",codeExample:"paste -d',' data1 data2 | column -t -s','"},{question:"Why does `paste -d',' file1 file2` sometimes create trailing commas?",shortAnswer:"Because one file may have fewer lines, leaving an empty field after the delimiter.",explanation:"Trailing delimiter appears only if the last field is missing.",hint:"Post‑process with `sed 's/,$//'`.",level:"advanced",codeExample:"paste -d',' a b | sed 's/,$//'"},{question:"How to use paste with process substitution in a POSIX‑compliant way?",shortAnswer:"POSIX doesn't have process substitution; use temporary files or named pipes.",explanation:"Bash and Zsh support it, but dash does not.",hint:"For portability, write to temp files first.",level:"expert",codeExample:"cmd1 > tmp1; cmd2 > tmp2; paste tmp1 tmp2; rm tmp1 tmp2"},{question:"How to paste files where the delimiter is a newline? (Impossible)",shortAnswer:"Not possible; paste works line‑by‑line; newline is the record separator.",explanation:"Use `tr` to change newline to something else first.",hint:"Or use `awk` with `ORS`.",level:"expert",codeExample:"# Not directly possible"},{question:"What does `paste -s -d '\\n' file` do?",shortAnswer:"Since newline is default, it's same as `paste -s` (puts lines in a row, but since delimiter is newline, it's just a single column? Actually `-s` with newline delimiter puts each original line on a new line; that is, no change. Wait: `-d '\\n'` is the default record separator, so `paste -s` without `-d` does nothing different from `cat`? Actually `-s` alone uses tab delimiter. With `-d '\\n'`, it separates fields by newlines, which would put each field on its own line – effectively original file unchanged. So it's a no‑op.",explanation:"It's confusing; better to avoid.",hint:"Stick to usual delimiters.",level:"expert",codeExample:"paste -s -d '|' file   # pipe‑separated row"},{question:"How to use paste to create a matrix from a list of numbers?",shortAnswer:"Use `paste - - - ...` with appropriate number of dashes.",explanation:"Example: `seq 9 | paste - - -` creates a 3x3 matrix.",hint:"Number of dashes = columns.",level:"advanced",codeExample:"seq 12 | paste - - - - | column -t"}],x=({fileModule:n,title:i,highlightLines:s=[]})=>{const[l,t]=o.useState(!1),a=()=>{navigator.clipboard.writeText(n),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:i}),e.jsx("button",{onClick:a,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:l?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:n.split(`
`).map((d,r)=>e.jsx("div",{className:c(s.includes(r+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:d},r))})})]})},$=({title:n,questions:i})=>{const[s,l]=o.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:n}),e.jsx("div",{className:"space-y-4",children:i.map((t,a)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>l(s===a?null:a),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:c("w-5 h-5 transition-transform duration-300",s===a&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===a&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},a))})]})},M=()=>{const i=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"280",viewBox:"0 0 600 280",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"280",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File A:"}),e.jsx("rect",{x:"80",y:"25",width:"150",height:"90",rx:"6",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"90",y:"50",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Alice"}),e.jsx("text",{x:"90",y:"70",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Bob"}),e.jsx("text",{x:"90",y:"90",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Charlie"}),e.jsx("text",{x:"30",y:"160",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File B:"}),e.jsx("rect",{x:"80",y:"145",width:"150",height:"90",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"90",y:"170",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"85"}),e.jsx("text",{x:"90",y:"190",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"92"}),e.jsx("text",{x:"90",y:"210",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"78"}),e.jsx("path",{d:"M 240 70 L 280 70",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowPaste)"}),e.jsx("path",{d:"M 240 190 L 280 190",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowPaste)"}),e.jsx("text",{x:"360",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"paste fileA fileB"}),e.jsx("rect",{x:"360",y:"55",width:"200",height:"90",rx:"6",fill:"#fef9c3",className:"dark:fill-yellow-900/40"}),e.jsx("text",{x:"370",y:"80",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"Alice 85"}),e.jsx("text",{x:"370",y:"100",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"Bob 92"}),e.jsx("text",{x:"370",y:"120",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"Charlie 78"}),e.jsx("circle",{cx:"280",cy:"70",r:"4",fill:"#f59e0b",children:e.jsx("animate",{attributeName:"r",values:"2;8;2",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"280",cy:"190",r:"4",fill:"#f59e0b",children:e.jsx("animate",{attributeName:"r",values:"2;8;2",dur:"1.5s",begin:"0.3s",repeatCount:"indefinite"})}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowPaste",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .reveal-section {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-section { animation: none; opacity: 1; transform: translateY(0); }
        }
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-yellow-600 dark:from-amber-400 dark:to-yellow-400",children:"Pasting and Merging Files Horizontally using paste"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Combine files side‑by‑side with `paste` – merge columns, customise delimiters, and create tabular data from separate sources."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 paste Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"paste [OPTION]... [FILE]..."}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"# Merge files side‑by‑side (default delimiter = tab)"}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"paste file1 file2"}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"# Change delimiter to comma (CSV output)"}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"paste -d ',' file1 file2"}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"# Paste one file multiple times (serial mode)"}),e.jsx("code",{className:"text-amber-600 dark:text-amber-400",children:"paste -s -d '|' file1"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Prints combined lines to stdout; exit 0 on success."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To merge corresponding lines from multiple files horizontally – like `cut` in reverse. Ideal for creating reports, combining split datasets, or generating CSV from separate columns."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How paste Works"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Basic paste:"})," Reads each file line‑by‑line and outputs them side‑by‑side, separated by a delimiter (tab by default). If files have different line counts, paste continues with the longer files, leaving empty fields for the shorter ones."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Delimiter (`-d`):"})," You can specify any character (or multiple characters cyclically) to separate columns. For example, `-d ','` produces CSV output."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Serial mode (`-s`):"})," Pastes lines from a single file sequentially (line 1 then line 2 etc. across columns), creating a single row with all lines."]}),e.jsx("div",{className:"mt-4 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border-l-4 border-amber-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Naihati High School:"})," A teacher has two lists: student names (`names.txt`) and their exam scores (`scores.txt`). Using `paste names.txt scores.txt | column -t` she quickly creates a readable grade sheet. Later, she converts it to CSV with `paste -d',' names.txt scores.txt`."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: paste in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:L,title:"📄 Basic paste (tab separator)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:O,title:"⚙️ Custom Delimiters (-d)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:D,title:"🔁 Serial Mode (-s)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:P,title:"📚 Multiple Files (3+) ",highlightLines:[14,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:W,title:"🧪 Practical: CSV Builder",highlightLines:[16,23]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:H,title:"🔗 Pipelines & Column Command",highlightLines:[14,20,26]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsx("li",{children:e.jsx("strong",{children:"Use `column -t` after paste for aligned output."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Multiple delimiters cyclically:"})," `-d ':,'` uses `:` between cols 1&2, `,` between cols 2&3, repeats."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Paste from stdin:"})," Use `-` as filename: `cut ... | paste - file2`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Create header row easily:"}),' `echo -e "Name\\tScore" | paste - names.txt scores.txt`.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `process substitution`:"})," `paste <(cmd1) <(cmd2)` (bash)."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Different line counts:"})," paste continues, leaving blanks – may be unexpected."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Trailing delimiters:"})," If files have different lengths, output may have trailing delimiters."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `-s` (serial) with default:"})," `paste -s` merges lines of one file across columns, not across files."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No reordering:"})," paste can't rearrange columns; use `cut` before pasting."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Large files:"})," paste is line‑buffered, fine for big data, but reading files sequentially."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Ensure files have same number of lines, or handle missing data downstream."}),e.jsx("p",{children:"✔️ Use `-d` to produce structured output (CSV, TSV, etc.) for later tools."}),e.jsx("p",{children:"✔️ Preview with `head` before pasting large files."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Combine with `column -t` for human‑readable aligned tables."}),e.jsx("p",{children:"✔️ For uneven line counts, use `sed` or `awk` to pad shorter files."}),e.jsx("p",{children:"✔️ Use `paste -s` to convert a column of data into a row."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can merge two files side‑by‑side with default tab delimiter."}),e.jsx("li",{children:"☐ I can change delimiter with `-d` (e.g., `-d','`)."}),e.jsx("li",{children:"☐ I understand the difference between normal and serial mode (`-s`)."}),e.jsx("li",{children:"☐ I can use `paste` with standard input using `-`."}),e.jsx("li",{children:"☐ I know that missing lines produce empty fields."}),e.jsx("li",{children:"☐ I can create a CSV from separate column files."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:`You have three files: first_names.txt (Swadeep, Tuhina, ...), last_names.txt (Hui, Chatterjee, ...), and scores.txt (85, 92, ...). How do you combine them into a single CSV with columns: "First,Last,Score"? Now suppose first_names.txt has 10 lines, scores has 12 lines – what will paste do with the extra two in scores? Try paste -d,' first_names.txt last_names.txt scores.txt | head -15.`})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-amber-700 dark:text-amber-300",children:["Sukanta Hui — Master Educator (since 1998, ",i," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for paste Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Barrackpore, I gave students two files – roll numbers and names – and asked them to create a single list. The lightbulb moment when they discovered `paste` is unforgettable."'}),e.jsx("li",{children:"Emphasise that `paste` is the counterpart to `cut`: one cuts columns, the other pastes columns together."}),e.jsx("li",{children:"Demonstrate serial mode (`-s`) by showing how to transpose a column into a row – great for building header lines."}),e.jsx("li",{children:"Classroom exercise: take the output of ls -1 and ls -l | awk '{print $5}' (sizes) and paste them side‑by‑side to compare filenames and sizes."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"`paste` is the unsung hero of report generation. Master it and you\'ll combine any columnar data with ease." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx($,{title:"❓ paste Command – 30 Expert FAQs",questions:z})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 2: Pasting and Merging Files Horizontally – Combine Columns Like a Pro"})]})]})},me=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),B=`#!/bin/bash
# split_basic.sh - Split by lines (default 1000, but here use small numbers for demo)
# Create a sample file with 15 lines
seq 1 15 > lines.txt

echo "=== Original file (15 lines) ==="
cat lines.txt

echo -e "\\n=== Split into files of 5 lines each ==="
split -l 5 lines.txt chunk_
ls chunk_*

echo -e "\\n=== Content of chunk_aa ==="
cat chunk_aa

echo -e "\\n=== Content of chunk_ab ==="
cat chunk_ab

# Cleanup
rm lines.txt chunk_*`,R=`#!/bin/bash
# split_by_bytes.sh - Split by byte size
# Create a sample binary file (text works too)
echo -n "1234567890ABCDEFGHIJ" > data.txt
ls -l data.txt

echo "=== Split into chunks of 5 bytes ==="
split -b 5 data.txt bytes_part_
ls -l bytes_part_*

echo -e "\\n=== Content of each chunk ==="
for f in bytes_part_*; do
    echo "$f: $(cat $f)"
done

# Cleanup
rm data.txt bytes_part_*`,Y=`#!/bin/bash
# split_custom_prefix.sh - Using custom prefix
seq 1 30 > bigfile.txt

echo "=== Split into 10-line chunks with prefix 'my_chunk_' ==="
split -l 10 bigfile.txt my_chunk_
ls my_chunk_*

echo -e "\\n=== First chunk ==="
cat my_chunk_aa

# Cleanup
rm bigfile.txt my_chunk_*`,G=`#!/bin/bash
# split_numeric_suffix.sh - Using -d for numeric suffixes
seq 1 25 > data.txt

echo "=== Split into 8-line chunks, numeric suffixes (default length 2) ==="
split -d -l 8 data.txt num_part_
ls num_part_*

echo -e "\\n=== Adjust suffix length with -a 3 ==="
split -d -a 3 -l 5 data.txt long_num_
ls long_num_*

# Cleanup
rm data.txt num_part_* long_num_*`,V=`#!/bin/bash
# split_filter.sh - Using --filter to process chunks immediately
seq 1 100 > logs.txt

echo "=== Split into 30-line chunks and compress each with gzip ==="
split -l 30 --filter='gzip > $FILE.gz' logs.txt compressed_

ls -lh compressed_*.gz

echo -e "\\n=== Decompress and view first chunk ==="
gunzip -c compressed_aa.gz | head -5

# Cleanup
rm logs.txt compressed_*.gz`,Q=`#!/bin/bash
# split_practical.sh - Real‑world: parallel processing + reassembly
# Create a large CSV of student records
cat > students.csv <<EOF
Name,Score
Swadeep,85
Tuhina,92
Abhronila,78
Debangshu,88
EOF
# Duplicate to 1000 lines for demo (but keep small for speed)
for i in {1..250}; do cat students.csv; done > large_students.csv

echo "=== Large file has $(wc -l < large_students.csv) lines ==="

echo -e "\\n=== Split into 200-line chunks ==="
split -l 200 large_students.csv batch_

echo "Chunks created: $(ls batch_* | wc -l) files"

echo -e "\\n=== Simulate parallel processing: add header to each chunk ==="
for f in batch_*; do
    (echo "ID,Name,Score" | cat - "$f" > "$f.tmp" && mv "$f.tmp" "$f") &
done
wait

echo -e "\\n=== Verify first chunk content ==="
head -3 batch_aa

echo -e "\\n=== Reassemble all chunks ==="
cat batch_* > reassembled.csv
echo "Reassembled file has $(wc -l < reassembled.csv) lines"

# Cleanup
rm students.csv large_students.csv batch_* reassembled.csv`,X=[{question:"What does `split -l 500 file.txt` do?",shortAnswer:"Splits file.txt into chunks of 500 lines each.",explanation:"Default is 1000 lines. Output files are named xaa, xab, etc.",hint:"Add a prefix: `split -l 500 file.txt chunk_`.",level:"basic",codeExample:"split -l 1000 big.log part_"},{question:"How to split a binary file into 1MB chunks?",shortAnswer:"`split -b 1M large.bin chunk_`",explanation:"Use suffixes: k, M, G for kilobytes, megabytes, gigabytes.",hint:"Ensure total chunks fit in disk space.",level:"basic",codeExample:"split -b 100k image.jpg img_"},{question:"What is the default chunk size for split when no option is given?",shortAnswer:"1000 lines.",explanation:"`split file` without `-l` or `-b` splits by 1000 lines.",hint:"Same as `split -l 1000 file`.",level:"basic",codeExample:"split data.txt   # creates xaa, xab, ..."},{question:"How to change the output file prefix?",shortAnswer:"Provide the prefix as the last argument: `split -l 500 input.txt myprefix_`.",explanation:"The prefix can be any string. Default is `x`.",hint:"Use meaningful prefixes to avoid confusion.",level:"basic",codeExample:"split -l 100 data.csv chunk_"},{question:"How to get numeric suffixes instead of alphabetic (aa, ab, ...)?",shortAnswer:"Use `-d` option: `split -d -l 500 file.txt part_`.",explanation:"Numeric suffixes start from 00. Use `-a N` to set length (e.g., `-a 3` gives 000,001).",hint:"Essential when more than 676 chunks (aa..zz).",level:"intermediate",codeExample:"split -d -a 4 -l 1000 huge.log log_"},{question:"How to split a file into a specific number of chunks (e.g., 5)?",shortAnswer:"Use `split -n l/5 file`.",explanation:"`-n` option splits by number of chunks. `l/5` means round‑robin lines into 5 files.",hint:"Also `-n 5` for byte‑level splitting (may break lines).",level:"advanced",codeExample:"split -n l/3 data.txt part_"},{question:"What is the difference between `-b` and `-C`?",shortAnswer:"`-b` splits strictly by bytes; `-C` tries to keep lines intact (line‑buffered).",explanation:"`-C` ensures no line is split, but chunk size is <= specified.",hint:"Use `-C` for text files when line integrity matters.",level:"advanced",codeExample:"split -C 1M large.log chunk_"},{question:"How to recombine split files back into the original?",shortAnswer:"`cat chunk_* > original`.",explanation:"Use `cat` in the correct order; default alphabetic order works if prefix consistent.",hint:"If numeric suffixes, `cat part_*` still works in numeric order (since 00,01,...).",level:"basic",codeExample:"cat part_* > reconstructed.csv"},{question:"What happens if you run split on a file without enough disk space?",shortAnswer:"split writes partial chunks until disk full, then fails with 'write error'.",explanation:"Check available space before splitting large files.",hint:"Use `df -h .` to see free space.",level:"intermediate",codeExample:"# Will fail if no space"},{question:"How to split a file but keep the header row in each chunk?",shortAnswer:"Use `tail -n +2` to remove header, split, then add header back per chunk.",explanation:"Example: `tail -n +2 data.csv | split -l 100 - chunk_ && for f in chunk_*; do (echo 'header' | cat - $f > $f.tmp && mv $f.tmp $f); done`",hint:"Or use `--filter` for one‑step processing.",level:"expert",codeExample:`tail -n +2 data.csv | split -l 500 --filter='{ echo "Header"; cat; } > $FILE'`},{question:"What does `split -d -a 3 -l 500 file part_` produce?",shortAnswer:"Files named part_000, part_001, part_002, ... up to part_999 (since 3 digits).",explanation:"`-d` numeric, `-a 3` suffix length 3, prefix `part_`.",hint:"Allows up to 1000 chunks.",level:"intermediate",codeExample:"split -d -a 4 -l 1000 data.txt chunk_"},{question:"Can split read from standard input? How?",shortAnswer:"Yes, use `-` as input file: `cat huge.log | split -l 1000 - chunk_`.",explanation:"The dash represents stdin.",hint:"Useful when piping from other commands.",level:"intermediate",codeExample:"grep 'ERROR' app.log | split -l 500 - error_chunk_"},{question:"How to split a file into chunks of a specific number of bytes but not split lines?",shortAnswer:"Use `split -C` (line‑buffered).",explanation:"`split -C 1M` produces chunks of up to 1MB, but lines are never split across chunks.",hint:"Slower than `-b` but safer for text.",level:"advanced",codeExample:"split -C 1M huge.sql chunk_"},{question:"What is the maximum number of chunks possible with default alphabetic suffixes?",shortAnswer:"676 (aa to zz).",explanation:"Two‑letter suffix from aa to zz. Use `-a` to increase length.",hint:"For more than 676, use `-d` or increase `-a`.",level:"expert",codeExample:"# 2 letters: 26*26=676"},{question:"How to split a file into N chunks regardless of size (balanced)?",shortAnswer:"`split -n l/N file` (line‑based round‑robin) or `split -n N file` (byte‑based).",explanation:"`-n l/N` distributes lines cyclically across N files; `-n N` splits by bytes (but may break lines).",hint:"Not perfect balance but good enough for many purposes.",level:"advanced",codeExample:"split -n l/4 balanced.txt part_"},{question:"What does the `--verbose` option do?",shortAnswer:"Prints a message for each output file created.",explanation:"Useful for monitoring when splitting huge files.",hint:"Combine with `-d` and `-a`.",level:"basic",codeExample:"split --verbose -l 1000 big.log chunk_"},{question:"How to split a file but ignore empty lines for chunk size?",shortAnswer:"Not directly; pre‑filter with `grep -v '^$'` before piping.",explanation:"Example: `grep -v '^$' file | split -l 100 - chunk_`",hint:"Empty lines are still counted as lines.",level:"advanced",codeExample:"sed '/^$/d' file | split -l 100 - chunk_"},{question:"Why does split sometimes produce fewer chunks than expected?",shortAnswer:"Because the last chunk may be smaller than the specified size.",explanation:"If total lines not multiple of chunk size, last chunk is remainder.",hint:"This is normal; check total lines with `wc -l`.",level:"basic",codeExample:"# If 150 lines, split -l 100 gives two chunks: 100 and 50 lines."},{question:"How to use split with `--filter` to gzip each chunk on the fly?",shortAnswer:"`split -l 1000 --filter='gzip > $FILE.gz' big.log`",explanation:"`$FILE` is the name of the output chunk; `gzip` compresses it.",hint:"Saves disk space and time.",level:"expert",codeExample:"split -b 10M --filter='xz > $FILE.xz' binary.bin"},{question:"Can split create chunks that have a specific extension (e.g., .txt)?",shortAnswer:"No, but you can rename after split or use `--filter` to add extension.",explanation:"Example: `split -l 1000 --filter='cat > $FILE.txt' file`.",hint:"The filter can do any processing.",level:"advanced",codeExample:"split -l 500 --filter='cat > $FILE.log' application.log"},{question:"What is the performance impact of splitting a very large file (e.g., 100GB)?",shortAnswer:"Split reads sequentially and writes multiple files; I/O bound. Use `-d` numeric suffixes for faster naming.",explanation:"On SSDs, splitting 100GB takes minutes; on HDDs longer.",hint:"For parallel processing, consider splitting without writing intermediate files (e.g., `split --filter='process'`).",level:"expert",codeExample:"time split -l 1000000 huge.csv part_"},{question:"How to split a file by line count but ensure each chunk starts with a header?",shortAnswer:"Use `split -l` with `--filter` to add header: `split -l 500 --filter='{ echo \"Header\"; cat; } > $FILE' data.csv`",explanation:"First chunk gets header; subsequent ones also get header, which may duplicate.",hint:"Better to split after removing header, then re‑add header to first chunk only.",level:"expert",codeExample:`tail -n +2 data.csv | split -l 500 --filter='{ [[ "$FILE" == "xaa" ]] && echo "Header"; cat; } > $FILE'`},{question:"What is the difference between `split -n N` and `split -l`?",shortAnswer:"`-n N` splits into exactly N chunks based on bytes (possible mid‑line). `-l` splits into variable number of line‑based chunks.",explanation:"`-n l/N` (line round‑robin) splits into fixed‑count line chunks, but lines are distributed cyclically, not sequentially.",hint:"For sequential line chunks, use `-l`.",level:"expert",codeExample:`# Sequential: split -l 1000 file
# Round‑robin: split -n l/10 file`},{question:"How to split a file but preserve the original file's mode/permissions?",shortAnswer:"Use `umask` or `chmod` after split; split creates files with default umask (666 minus umask).",explanation:"Split does not copy permissions from original.",hint:"After splitting, run `chmod --reference=original chunk_*`.",level:"advanced",codeExample:"chmod 644 chunk_*  # example"},{question:"What is the purpose of `-a` option?",shortAnswer:"Sets the length of the suffix (number of letters/digits used).",explanation:"Default is 2 (`aa`, `ab`). For more than 676 chunks, increase suffix length.",hint:"Use with `-d` for numeric suffixes.",level:"intermediate",codeExample:"split -a 4 -l 1000 long.txt part_"},{question:"How to split a file into chunks of exactly 1000 bytes without any line break?",shortAnswer:"Not possible with standard split; use `dd` or write a custom script.",explanation:"`split -b 1000` may break lines; but if you don't mind, it works.",hint:"For binary data, `-b` is fine.",level:"expert",codeExample:"# split -b 1000 file - will split at byte boundaries, possibly mid‑line."},{question:"Does split support splitting by number of records based on a regex delimiter?",shortAnswer:"No, split works only on line or byte boundaries. Use `csplit` for regex‑based splitting.",explanation:"`csplit` splits based on context (patterns).",hint:"`csplit` is more advanced but less common.",level:"expert",codeExample:"csplit file '/^Chapter/' '{*}'"},{question:"How to split a file and then process each chunk in parallel with GNU Parallel?",shortAnswer:"`split -l 1000 file chunk_ && parallel 'process {}' ::: chunk_*`",explanation:"Split creates chunks, then GNU Parallel runs a command on each.",hint:"Combine `--filter` to avoid writing to disk if possible.",level:"advanced",codeExample:"split -l 10000 big.log part_ && parallel --bar 'gzip {}' ::: part_*"},{question:"What is the behaviour of split when the input file is empty?",shortAnswer:"Creates no output files (since there are no lines/bytes).",explanation:"Exit status 0, no files created.",hint:"Use `-l 1` with empty file: no chunks.",level:"basic",codeExample:"touch empty; split -l 10 empty part_   # no files"},{question:"How to split a file but include a moving window (overlapping chunks)?",shortAnswer:"Not possible with split; use `awk` or `sed` scripts with sliding windows.",explanation:"Split creates disjoint chunks.",hint:"For overlapping, consider using `tail`/`head` combinations in a loop.",level:"expert",codeExample:"# Not a split task."}],u=({fileModule:n,title:i,highlightLines:s=[]})=>{const[l,t]=o.useState(!1),a=()=>{navigator.clipboard.writeText(n),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:i}),e.jsx("button",{onClick:a,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:l?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:n.split(`
`).map((d,r)=>e.jsx("div",{className:c(s.includes(r+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:d},r))})})]})},J=({title:n,questions:i})=>{const[s,l]=o.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:n}),e.jsx("div",{className:"space-y-4",children:i.map((t,a)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>l(s===a?null:a),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:c("w-5 h-5 transition-transform duration-300",s===a&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===a&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},a))})]})},K=()=>{const i=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"280",viewBox:"0 0 600 280",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"280",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"Large file (1000 lines)"}),e.jsx("rect",{x:"30",y:"55",width:"120",height:"160",rx:"6",fill:"#e2e8f0",className:"dark:fill-gray-700"}),e.jsx("text",{x:"60",y:"80",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Line 1"}),e.jsx("text",{x:"60",y:"100",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"..."}),e.jsx("text",{x:"60",y:"120",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Line 500"}),e.jsx("text",{x:"60",y:"140",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"..."}),e.jsx("text",{x:"60",y:"200",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Line 1000"}),e.jsx("text",{x:"180",y:"80",fontSize:"14",fontWeight:"bold",fill:"#f59e0b",children:"split -l 200 data.txt"}),e.jsx("path",{d:"M 155 140 L 195 140",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowSplit)"}),e.jsx("rect",{x:"210",y:"55",width:"100",height:"50",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"220",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"xaa (200 lines)"}),e.jsx("rect",{x:"210",y:"115",width:"100",height:"50",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"220",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"xab (200 lines)"}),e.jsx("rect",{x:"210",y:"175",width:"100",height:"50",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"220",y:"195",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"xac (200 lines)"}),e.jsx("text",{x:"240",y:"240",fontSize:"12",fill:"#6b7280",children:"... 5 chunks total"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowSplit",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .reveal-section {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-section { animation: none; opacity: 1; transform: translateY(0); }
        }
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-pink-600 dark:from-red-400 dark:to-pink-400",children:"Splitting Large Files using split Command"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Break massive files into manageable chunks by lines, bytes, or custom rules – essential for log rotation, data partitioning, and parallel processing."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 split Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"split [OPTION]... [INPUT [PREFIX]]"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"# Split by number of lines (default 1000)"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"split -l 500 bigfile.txt chunk_"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"# Split by bytes"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"split -b 1M largefile.bin part_"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"# Numeric suffixes instead of alphabetic"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"split -d -l 1000 data.txt output_"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"# Custom suffix length"}),e.jsx("code",{className:"text-red-600 dark:text-red-400",children:"split -a 4 -l 500 file.txt part"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Creates output files; no output to stdout unless `--verbose`."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To split large files into smaller pieces for easier transfer, parallel processing, or archival. Common in big data, log management, and batch jobs."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How split Works"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Line‑based splitting (`-l`):"})," Default splits every 1000 lines. Useful for text files (logs, CSVs) where each line is a record. Output files are named xaa, xab, ... unless you provide a PREFIX."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Byte‑based splitting (`-b`):"})," Splits by size (k, M, G suffixes). Ideal for binary files or when you need chunks of specific size."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Suffix options:"})," Use `-d` for numeric suffixes (00,01,...) instead of alphabetic (aa, ab,...). Use `-a N` to control suffix length (e.g., `-a 3` gives 000,001,...)."]}),e.jsx("div",{className:"mt-4 p-4 bg-red-50 dark:bg-red-950/30 rounded-lg border-l-4 border-red-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Shyamnagar IT Park:"})," A data engineer receives a 50GB CSV log file. To process it in parallel, she uses `split -l 1000000 huge.log part_` to create 1‑million‑line chunks, then runs analysis simultaneously on each chunk. Later, she recombines them with `cat part_* ",">"," original.log`."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: split in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:B,title:"📄 Basic split (by lines)",highlightLines:[12,17,22]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:R,title:"💾 Split by bytes (-b)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:Y,title:"🏷️ Custom Prefix",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:G,title:"🔢 Numeric Suffixes (-d)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:V,title:"🔧 Splitting with filter (--filter)",highlightLines:[14,20]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(u,{fileModule:Q,title:"🧪 Practical: Log Rotation & Parallel Processing",highlightLines:[14,20,28]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Recombine chunks:"})," `cat part_* ",">"," original`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use `-d` and `-a` for predictable naming:"})," `split -d -a 3 -l 1000 file part_` gives part_000, part_001..."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Split by number of chunks with `-n`:"})," `split -n l/3 file` splits into 3 chunks (more or less balanced)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"`--filter` to process each chunk immediately:"})," `split -l 1000 --filter='gzip ",">"," $FILE.gz' big.log`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overwrite chunks:"})," Use `--verbose` to see which files are created."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that split creates many files:"})," Can fill disk if too many small chunks."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not providing a prefix:"})," Chunks named xaa, xab may collide with other splits."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `-b` on text files:"})," May split in middle of a line, breaking line‑based tools."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming chunks are exactly the specified size:"})," Last chunk may be smaller."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overwriting without backups:"})," If you rerun split with same prefix, it overwrites."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Always use a meaningful prefix (e.g., `data_part_`)."}),e.jsx("p",{children:"✔️ For text files, split by lines (`-l`) to keep line integrity."}),e.jsx("p",{children:"✔️ For binary files, split by bytes (`-b`)."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Use `-d -a 4` for large splits (more than 1000 parts)."}),e.jsx("p",{children:"✔️ Test with a small file first to verify chunk naming."}),e.jsx("p",{children:"✔️ Keep a manifest of chunk names and sizes for reassembly."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can split a file into 500‑line chunks with `split -l 500`."}),e.jsx("li",{children:"☐ I can split a binary file into 1MB chunks with `split -b 1M`."}),e.jsx("li",{children:"☐ I can provide a custom prefix (e.g., `chunk_`)."}),e.jsx("li",{children:"☐ I can use numeric suffixes (`-d`) and control length (`-a`)."}),e.jsx("li",{children:"☐ I understand the difference between line and byte splitting."}),e.jsx("li",{children:"☐ I can recombine chunks with `cat`."}),e.jsx("li",{children:"☐ I can use `--filter` to compress each chunk on the fly."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:"You have a 10GB database dump file. You need to transfer it over a network that only allows 1GB per file. How would you split it and then reassemble on the other side? What if the file is text (SQL) and you need to ensure no statement is split across two files? Consider using split -l or split -C (line‑buffered)."})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-red-700 dark:text-red-300",children:["Sukanta Hui — Master Educator (since 1998, ",i," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for split Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Ichapur, I once asked students to split a 50,000‑line mark sheet into class‑wise chunks (200 lines each). They quickly mastered `split -l 200`. Then I asked them to add class prefixes – they learned `--filter` to rename chunks on the fly."'}),e.jsxs("li",{children:["Demonstrate that `cat x* ",">"," combined` works even when chunks are numbered – but only if the chunks are in order. Use `ls -v` for `xaa`, `xab` ordering."]}),e.jsx("li",{children:"Classroom exercise: Give them a large log file, ask to split into daily chunks (by date inside lines). Not directly possible with split – leads to learning grep/awk."}),e.jsx("li",{children:"Emphasise that split is a building block for parallel processing with GNU Parallel or xargs."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:`"Split makes big data manageable. Master it, and you'll tame any giant file." — Sukanta Sir`})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(J,{title:"❓ split Command – 30 Expert FAQs",questions:X})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 3: Splitting Large Files – Divide and Conquer Your Data"})]})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})),Z=`#!/bin/bash
# wc_basic.sh - Default wc (lines, words, characters)
cat > sample.txt <<EOF
Hello world
The quick brown fox
Unix is powerful
EOF

echo "=== Default wc output (lines, words, characters) ==="
wc sample.txt

echo -e "\\n=== Also works with multiple files ==="
cp sample.txt sample2.txt
wc sample.txt sample2.txt

# Cleanup
rm sample.txt sample2.txt`,ee=`#!/bin/bash
# wc_lines_only.sh - Count only lines with -l
cat > data.txt <<EOF
Line1
Line2
Line3
Line4
EOF

echo "=== Count lines ==="
wc -l data.txt

echo -e "\\n=== Count lines of multiple files ==="
cp data.txt data2.txt
wc -l data.txt data2.txt

echo -e "\\n=== Count lines from stdin ==="
echo -e "a\\nb\\nc" | wc -l

# Cleanup
rm data.txt data2.txt`,te=`#!/bin/bash
# wc_words_chars.sh - Count words (-w) and characters (-m)
cat > essay.txt <<EOF
The UNIX philosophy is to write programs that do one thing and do it well.
wc (word count) is a perfect example - it counts lines, words, and characters.
EOF

echo "=== Word count (-w) ==="
wc -w essay.txt

echo -e "\\n=== Character count (-m) ==="
wc -m essay.txt

echo -e "\\n=== Both in one command ==="
wc -wm essay.txt

# Cleanup
rm essay.txt`,se=`#!/bin/bash
# wc_bytes.sh - Difference between -c (bytes) and -m (characters)
cat > ascii.txt <<EOF
Hello
World
EOF

echo "=== ASCII file: -c and -m are same ==="
wc -c ascii.txt
wc -m ascii.txt

# Create UTF-8 file with Unicode characters
echo "αβγδε" > utf8.txt
echo "世界" >> utf8.txt

echo -e "\\n=== UTF-8 file: -c (bytes) vs -m (characters) ==="
echo "Bytes: $(wc -c < utf8.txt)"
echo "Characters: $(wc -m < utf8.txt)"

# Cleanup
rm ascii.txt utf8.txt`,ae=`#!/bin/bash
# wc_max_line_length.sh - Find longest line length with -L
cat > text.txt <<EOF
Short
A bit longer line
This is the longest line of the file
Another line
EOF

echo "=== Longest line length (in characters) ==="
wc -L text.txt

echo -e "\\n=== Useful for fixed-width file validation ==="
# Create fixed-width file (should have consistent length)
printf "%-10s\\n" "Col1" "Col2" > fixed.txt
wc -L fixed.txt

# Cleanup
rm text.txt fixed.txt`,ne=`#!/bin/bash
# wc_pipeline.sh - Using wc in pipelines
cat > data.txt <<EOF
apple
banana
apple
cherry
banana
apple
EOF

echo "=== Count lines containing 'apple' using grep|wc -l ==="
grep "apple" data.txt | wc -l

echo -e "\\n=== Better: use grep -c (faster) ==="
grep -c "apple" data.txt

echo -e "\\n=== Count total words across all .sh files ==="
echo "Total words in all .sh files: $(cat *.sh 2>/dev/null | wc -w)"

echo -e "\\n=== Count number of files in current directory ==="
ls -1 | wc -l

# Cleanup
rm data.txt`,ie=`#!/bin/bash
# wc_practical.sh - Real-world scenarios
# 1. Validate CSV has correct number of columns (using header line as reference)
cat > students.csv <<EOF
Name,Age,Grade
Swadeep,20,A
Tuhina,21,A+
Abhronila,19,B
Debangshu,22,A
EOF

echo "=== Expected columns: $(head -1 students.csv | tr ',' '\\n' | wc -l) ==="

echo -e "\\n=== Check each row has exactly 3 fields ==="
while IFS= read -r line; do
    fields=$(echo "$line" | tr ',' '\\n' | wc -l)
    if [ $fields -ne 3 ]; then
        echo "Line has $fields fields: $line"
    fi
done < students.csv
echo "Validation complete."

# 2. Monitor log growth (simulate)
echo -e "\\n=== Log file growth example ==="
cat > access.log <<EOF
2025-01-15 10:00:00 GET /index.html
2025-01-15 10:00:05 POST /login
EOF
echo "Current lines: $(wc -l < access.log)"
echo "Simulating growth..."
echo "2025-01-15 10:01:00 GET /about" >> access.log
echo "New lines: $(wc -l < access.log)"

# 3. Find largest file in directory by byte count
echo -e "\\n=== Find largest file (by bytes) ==="
# Create some dummy files
echo "small" > small.txt
dd if=/dev/zero of=medium.txt bs=1024 count=10 2>/dev/null
echo "largest file: $(ls -S | head -1) has $(wc -c < $(ls -S | head -1)) bytes"

# 4. Count total lines of all .txt files, excluding total line
echo -e "\\n=== Total lines in all .txt files ==="
wc -l *.txt 2>/dev/null | grep -v total | awk '{sum+=$1} END {print sum}'

# Cleanup
rm students.csv access.log small.txt medium.txt *.txt 2>/dev/null`,le=[{question:"What does `wc file.txt` output by default?",shortAnswer:"Three numbers: lines, words, characters (in that order).",explanation:"Output: `3 9 44 file.txt` means 3 lines, 9 words, 44 characters.",hint:"Order is always lines‑words‑characters.",level:"basic",codeExample:"wc data.txt"},{question:"How to count only lines in a file?",shortAnswer:"Use `wc -l file.txt`.",explanation:"`-l` stands for lines. Output is just the number of lines.",hint:"Often used in scripts to check file length.",level:"basic",codeExample:"line_count=$(wc -l < file.txt)"},{question:"What is the difference between `wc -c` and `wc -m`?",shortAnswer:"`-c` counts bytes, `-m` counts characters (multibyte safe).",explanation:"For ASCII they are equal. For UTF‑8, a character may be multiple bytes.",hint:"Use `-m` for human‑readable text.",level:"intermediate",codeExample:`echo 'αβγ' | wc -c   # 6 (bytes)
echo 'αβγ' | wc -m   # 3 (characters)`},{question:"How to count words in a file?",shortAnswer:"`wc -w file.txt`.",explanation:"Words are sequences of non‑whitespace separated by spaces, tabs, newlines.",hint:"Punctuation attached to words is included.",level:"basic",codeExample:"word_count=$(wc -w < essay.txt)"},{question:"What does `wc -L file.txt` show?",shortAnswer:"The length (in characters) of the longest line in the file.",explanation:"Useful for checking maximum line width in fixed‑width files.",hint:"If you need the line itself, combine with `awk`.",level:"intermediate",codeExample:"max_len=$(wc -L < wide_file.txt)"},{question:"How to count lines in all `.log` files and get a total?",shortAnswer:"`wc -l *.log` outputs line counts per file and a total line at the end.",explanation:"The last line is the sum of all lines.",hint:"Use `tail -1` to extract just the total.",level:"basic",codeExample:"total=$(wc -l *.log | tail -1 | awk '{print $1}')"},{question:"How to count lines without printing filenames?",shortAnswer:"Redirect file content via stdin: `wc -l < file.txt`.",explanation:"When using `<` redirection, wc doesn't know the filename, so it prints only the number.",hint:"Useful for storing count in a variable.",level:"basic",codeExample:"count=$(wc -l < data.txt)"},{question:"What is faster: `grep pattern file | wc -l` or `grep -c pattern file`?",shortAnswer:"`grep -c` is significantly faster because it doesn't spawn a separate process.",explanation:"`grep -c` counts matches internally without writing to a pipe.",hint:"Always use `grep -c` when possible.",level:"advanced",codeExample:`# Faster: grep -c 'ERROR' log.txt
# Slower: grep 'ERROR' log.txt | wc -l`},{question:"How to count the number of files in a directory?",shortAnswer:"`ls -1 | wc -l`.",explanation:"`ls -1` lists one file per line; wc -l counts lines.",hint:"Hidden files not included; use `ls -a` or `find`.",level:"basic",codeExample:"file_count=$(ls -1 | wc -l)"},{question:"Does `wc -l` count the last line if it has no trailing newline?",shortAnswer:"No, it will be one less than expected. Many tools add a newline, but not all.",explanation:"wc counts newline characters; if the file ends without newline, that line isn't counted.",hint:"Use `cat -A file` to see if last line ends with `$`.",level:"advanced",codeExample:`printf 'hello' | wc -l   # 0 (no newline)
printf 'hello\\n' | wc -l   # 1`},{question:"How to count characters in a string (not a file)?",shortAnswer:"Use `echo -n 'string' | wc -m`.",explanation:"`-n` suppresses trailing newline; otherwise the newline would be counted.",hint:"For word count, use `echo 'string' | wc -w`.",level:"intermediate",codeExample:"len=$(echo -n 'Hello' | wc -c)   # 5"},{question:"What is the output format of `wc` on multiple files?",shortAnswer:"Each line shows filename and counts; last line shows 'total' and summed counts.",explanation:"Example: `3 9 44 file1.txt; 2 5 30 file2.txt; 5 14 74 total`",hint:"Use `tail -1` to get total line.",level:"basic",codeExample:"wc *.txt | tail -1"},{question:"How to count only the total number of bytes used by all `.log` files?",shortAnswer:"`cat *.log | wc -c`.",explanation:"`cat` concatenates all files, then `wc -c` counts total bytes.",hint:"Be careful: huge files may cause memory issues? wc streams, so safe.",level:"advanced",codeExample:"total_bytes=$(cat *.log | wc -c)"},{question:"Why does `wc -m` sometimes differ from `wc -c`?",shortAnswer:"Because `-m` counts multibyte characters as one, while `-c` counts each byte individually.",explanation:"UTF‑8 uses 1‑4 bytes per character.",hint:"For non‑English text, use `-m`.",level:"intermediate",codeExample:`echo 'こんにちは' | wc -c   # 15 (5 chars * 3 bytes)
echo 'こんにちは' | wc -m   # 5`},{question:"How to count the number of lines in a huge file quickly?",shortAnswer:"`wc -l hugefile.txt`. It's very fast (optimised in C).",explanation:"wc reads the file once, counting newline characters.",hint:"Avoid `cat hugefile | wc -l` (extra process).",level:"basic",codeExample:"time wc -l huge.csv"},{question:"Can wc count lines in compressed files (`.gz`) without decompressing?",shortAnswer:"No, wc cannot read compressed files. Use `zcat file.gz | wc -l`.",explanation:"`zcat` decompresses to stdout, then wc counts.",hint:"For `.bz2`, use `bzcat`.",level:"advanced",codeExample:"zcat huge.log.gz | wc -l"},{question:"What is the limit of numbers wc can output?",shortAnswer:"Up to the maximum line/word/byte count the filesystem can represent (very large).",explanation:"wc uses internal 64‑bit counters, can handle files larger than 2GB.",hint:"No practical limit.",level:"expert",codeExample:"# Works for multi‑terabyte files"},{question:"How to count words but treat hyphenated words as two words?",shortAnswer:"wc already does: 'state‑of‑the‑art' is counted as three words (split on hyphen).",explanation:"Hyphen is a separator; not a letter or digit, so it splits words.",hint:"To treat hyphen as part of word, replace hyphens with a letter then count.",level:"advanced",codeExample:"echo 'state-of-the-art' | wc -w   # 3"},{question:"How to get only the word count from wc output (strip leading spaces)?",shortAnswer:"Use `wc -w < file.txt` (stdin redirection) or `wc -w file.txt | awk '{print $1}'`.",explanation:"When filename is given, wc outputs leading spaces; redirect to avoid.",hint:"`wc -w file.txt | cut -d' ' -f1` also works.",level:"intermediate",codeExample:"words=$(wc -w < file.txt)"},{question:"What is the purpose of `--files0-from` in GNU wc?",shortAnswer:"Reads a list of filenames from stdin, separated by null characters.",explanation:"Useful when dealing with filenames containing newlines or special characters.",hint:"Used with `find -print0`.",level:"expert",codeExample:"find . -name '*.txt' -print0 | wc --files0-from=- -l"},{question:"How to count the number of characters in all lines except newlines?",shortAnswer:"`tr -d '\\n' < file.txt | wc -c`.",explanation:"Remove newlines with `tr`, then count characters.",hint:"Same as total file size minus line count.",level:"advanced",codeExample:"total_chars=$(tr -d '\\n' < file | wc -c)"},{question:"Why does `wc -w` count '123' as a word?",shortAnswer:"Because a word is any non‑whitespace sequence; numbers count as words.",explanation:"`wc` does not distinguish alphabetic words; it's purely based on delimiters.",hint:"To count only alphabetic words, use `grep -o '[A-Za-z]\\+' | wc -l`.",level:"basic",codeExample:"echo 'abc 123 def' | wc -w   # 3"},{question:"How to count lines in a Git repository excluding `.git` directory?",shortAnswer:"`git ls-files | xargs wc -l`.",explanation:"`git ls-files` lists tracked files; `xargs wc -l` counts lines.",hint:"Use `git ls-files | grep '.js$' | xargs wc -l` for specific languages.",level:"advanced",codeExample:"git ls-files | xargs wc -l | tail -1"},{question:"What does `wc -L` output for an empty file?",shortAnswer:"0 (since no lines, maximum length is zero).",explanation:"An empty file has no lines, so longest line length is 0.",hint:"Useful as sentinel.",level:"intermediate",codeExample:"touch empty; wc -L empty   # 0"},{question:"How to count the number of times a specific character appears in a file?",shortAnswer:"Use `tr -cd 'x' | wc -c` to count character 'x'.",explanation:"`tr -cd` deletes all characters except 'x', then wc counts remaining.",hint:"Example: `tr -cd 'e' < file | wc -c` counts 'e'.",level:"advanced",codeExample:"count_e=$(tr -cd 'e' < file.txt | wc -c)"},{question:"Why is `wc -l` output sometimes one less than expected?",shortAnswer:"Likely because the last line lacks a trailing newline character.",explanation:"wc counts newline characters; if the last line doesn't end with newline, it's not counted.",hint:"Use `sed -n '$=' file.txt` for POSIX‑compliant line count that works regardless.",level:"intermediate",codeExample:"printf 'no newline' | wc -l   # 0"},{question:"How to count lines in all `.txt` files recursively?",shortAnswer:"`find . -name '*.txt' -exec wc -l {} + | tail -1`.",explanation:"`find` with `-exec` collects files, wc sums them, `tail -1` gives total.",hint:"Use `-print0` and `xargs -0` for robustness.",level:"advanced",codeExample:"find . -type f -name '*.txt' -print0 | xargs -0 wc -l | tail -1"},{question:"What does the `total` line in wc output represent when multiple files are given?",shortAnswer:"The sum of each count (lines, words, characters) across all files.",explanation:"It's not the total of the totals, but the actual sum of each column.",hint:"Useful for project statistics.",level:"basic",codeExample:"wc -l *.txt | tail -1"},{question:"How to make wc output only numbers (no filenames or spaces)?",shortAnswer:"Redirect file content: `wc -l < file.txt`.",explanation:"Without a filename argument, wc outputs only the number (no spaces).",hint:"Best for assigning to variables.",level:"basic",codeExample:"count=$(wc -l < file.txt)"},{question:"What is the difference between `wc -w` and counting words with `awk '{print NF}'`?",shortAnswer:"Both count words similarly, but `awk` can be customised for word boundaries.",explanation:"`wc -w` is faster and standard; `awk` can handle special cases (e.g., hyphen as non‑delimiter).",hint:"For 99% of cases, `wc -w` is sufficient.",level:"expert",codeExample:`echo 'hello-world' | wc -w   # 1
 echo 'hello-world' | awk '{print NF}'   # also 1`}],m=({fileModule:n,title:i,highlightLines:s=[]})=>{const[l,t]=o.useState(!1),a=()=>{navigator.clipboard.writeText(n),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:i}),e.jsx("button",{onClick:a,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:l?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:n.split(`
`).map((d,r)=>e.jsx("div",{className:c(s.includes(r+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:d},r))})})]})},re=({title:n,questions:i})=>{const[s,l]=o.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:n}),e.jsx("div",{className:"space-y-4",children:i.map((t,a)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>l(s===a?null:a),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:c("w-5 h-5 transition-transform duration-300",s===a&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===a&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},a))})]})},oe=()=>{const i=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"260",viewBox:"0 0 600 260",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"260",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"data.txt:"}),e.jsx("rect",{x:"30",y:"55",width:"300",height:"100",rx:"6",fill:"#e2e8f0",className:"dark:fill-gray-700"}),e.jsx("text",{x:"40",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Hello world"}),e.jsx("text",{x:"40",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"The quick brown fox"}),e.jsx("text",{x:"40",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Unix is powerful"}),e.jsx("rect",{x:"370",y:"55",width:"180",height:"40",rx:"6",fill:"#fef9c3",className:"dark:fill-yellow-900/40"}),e.jsx("text",{x:"460",y:"80",fontSize:"14",fontFamily:"monospace",fill:"#854d0e",textAnchor:"middle",children:"wc data.txt"}),e.jsx("text",{x:"370",y:"130",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"Output:"}),e.jsx("rect",{x:"370",y:"145",width:"180",height:"70",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"380",y:"165",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"3       9      44"}),e.jsx("text",{x:"380",y:"185",fontSize:"11",fill:"#16a34a",children:"lines  words  chars"}),e.jsx("text",{x:"380",y:"205",fontSize:"10",fill:"#6b7280",children:"(spaces count as characters)"}),e.jsx("circle",{cx:"460",cy:"200",r:"3",fill:"#16a34a",children:e.jsx("animate",{attributeName:"r",values:"2;6;2",dur:"1.5s",repeatCount:"indefinite"})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .reveal-section {
          animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .reveal-section { animation: none; opacity: 1; transform: translateY(0); }
        }
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400",children:"Counting Lines, Words, and Characters using wc"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `wc` – the essential tool for measuring file sizes, validating data integrity, and monitoring log growth."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 wc Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc [OPTION]... [FILE]..."}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Default: lines, words, characters (in that order)"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc file.txt"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Count only lines"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc -l file.txt"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Count only words"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc -w file.txt"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Count characters (or bytes with -c)"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc -m file.txt   # characters"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc -c file.txt   # bytes"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"# Longest line length"}),e.jsx("code",{className:"text-green-600 dark:text-green-400",children:"wc -L file.txt"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Prints counts (one or more numbers) to stdout; exit 0 unless file error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To count lines, words, characters, bytes, or maximum line length in files. Used for data validation, progress monitoring, log rotation triggers, and pipeline statistics."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 What wc Counts"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Lines (`-l`):"})," Counts newline characters. Each line ends with a newline; the last line may also have a newline (most tools add one)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Words (`-w`):"})," A word is a sequence of non‑whitespace characters separated by spaces, tabs, or newlines. Punctuation attached to words counts as part of the word."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Characters (`-m`):"})," Counts multibyte characters correctly (UTF‑8). `-c` counts raw bytes (may differ for non‑ASCII)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Max line length (`-L`):"})," Prints the length (in characters) of the longest line. Useful for checking column widths in fixed‑width files."]}),e.jsx("div",{className:"mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border-l-4 border-green-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Barrackpore College:"})," A teacher needs to know how many students scored above 80. She uses `grep -c ',[8-9][0-9]' marks.csv`. But when she wants total lines in the file: `wc -l marks.csv`. For a log file, she monitors growth with `watch -n 5 'wc -l /var/log/nginx/access.log'`."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: wc in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:Z,title:"📊 Default wc (lines, words, chars)",highlightLines:[8,12]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:ee,title:"📏 Count Lines Only (-l)",highlightLines:[8,12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:te,title:"📝 Words (-w) and Characters (-m)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:se,title:"💾 Bytes (-c) vs Characters (-m)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:ae,title:"📏 Longest Line (-L)",highlightLines:[10,14]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:ne,title:"🔗 Pipelines: grep | wc -l",highlightLines:[12,16,20]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:ie,title:"🧪 Practical: Monitoring, Validation, Statistics",highlightLines:[14,22,30,38]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Count files matching a pattern:"})," `ls *.log | wc -l`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Count lines containing pattern:"})," `grep -c 'ERROR' log.txt` (faster than `grep | wc -l`)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Watch log growth:"})," `watch -n 30 'wc -l /var/log/syslog'`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Get total characters in all files:"})," `cat *.txt | wc -c`"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Find longest line in a file:"})," `wc -L file` (useful for fixed‑width parsing)."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `-c` (bytes) with `-m` (chars)"})," – for UTF‑8, they differ."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `wc -l` on a file without trailing newline:"})," counts one fewer line than expected."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Piping `grep pattern | wc -l` instead of using `grep -c`"})," – slower and uses extra process."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `wc -w` counts only alphabetic words"})," – numbers and punctuation are included."]}),e.jsx("li",{children:e.jsx("strong",{children:"Forgetting that `wc` outputs filename when multiple files are given."})})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Use `wc -l` for line counts, `wc -c` for file sizes in scripts."}),e.jsx("p",{children:"✔️ Prefer `grep -c` over `grep | wc -l` for performance."}),e.jsx("p",{children:"✔️ Use `--files0-from` for large lists of files."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ For UTF‑8 text, use `-m` (characters) not `-c` (bytes)."}),e.jsxs("p",{children:['✔️ Combine with `find` for recursive counts: `find . -name "*.py" -exec wc -l '," +`."]}),e.jsx("p",{children:"✔️ Use `wc -L` to validate maximum line length before fixed‑width parsing."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can count lines with `wc -l`."}),e.jsx("li",{children:"☐ I can count words with `wc -w`."}),e.jsx("li",{children:"☐ I can count characters with `wc -m` and bytes with `wc -c`."}),e.jsx("li",{children:"☐ I know the difference between `-c` and `-m`."}),e.jsx("li",{children:"☐ I can find the longest line with `wc -L`."}),e.jsx("li",{children:"☐ I can pipe commands into `wc` (e.g., `ls | wc -l`)."}),e.jsx("li",{children:"☐ I can count lines matching a pattern with `grep -c`."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:"You have a file with 1000 lines. Some lines are very long (up to 5000 characters). You need to split it into chunks where each chunk has roughly the same total character count (not line count). How would you approximate the chunk sizes using wc -L? Can you think of a way to split by character count without breaking lines (hint: split -C)?"})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-green-700 dark:text-green-300",children:["Sukanta Hui — Master Educator (since 1998, ",i," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for wc Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:"\"At Shyamnagar, I gave students a folder of 50 lab reports and asked them to count total lines. They used `wc -l *.txt | tail -1` – perfect! Then I asked for only the Python files: `find . -name '*.py' | xargs wc -l`.\""}),e.jsx("li",{children:"Demonstrate that `wc` on multiple files prints a total line at the end – useful for project statistics."}),e.jsx("li",{children:"Classroom exercise: Count words in a paragraph, then compare with `wc -w`; discuss what counts as a word (hyphenated? apostrophes?)."}),e.jsx("li",{children:"Introduce `grep -c` as a faster alternative to `grep | wc -l` for performance‑conscious scripts."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:`"wc is the simplest tool in your toolbox, yet it's indispensable for everyday tasks." — Sukanta Sir`})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(re,{title:"❓ wc Command – 30 Expert FAQs",questions:le})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 4: Counting Lines, Words, and Characters – Measure Your Text Data"})]})]})},xe=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{de as T,he as a,me as b,pe as c,xe as d};
