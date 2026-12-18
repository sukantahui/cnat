import{j as e,b as l,a9 as d}from"./vendor-react-core-ChRuzK86.js";const u=`#!/bin/bash
# sort_basic.sh - Basic alphabetical sort
cat > fruits.txt <<EOF
banana
Apple
grape
cherry
Date
EOF

echo "=== Original order ==="
cat fruits.txt

echo -e "\\n=== Sorted alphabetically (ASCII order) ==="
sort fruits.txt

# Cleanup
rm fruits.txt`,g=`#!/bin/bash
# sort_reverse.sh - Reverse order with -r
cat > numbers.txt <<EOF
5
2
8
1
9
EOF

echo "=== Numeric values (alphabetical sort is wrong) ==="
sort numbers.txt

echo -e "\\n=== Reverse order ==="
sort -r numbers.txt

# Cleanup
rm numbers.txt`,b=`#!/bin/bash
# sort_numeric.sh - Numeric sort vs alphabetical
cat > data.txt <<EOF
10
2
100
20
1
EOF

echo "=== Alphabetical (lexicographic) sort ==="
sort data.txt

echo -e "\\n=== Numeric sort (-n) ==="
sort -n data.txt

echo -e "\\n=== Reverse numeric sort ==="
sort -nr data.txt

# Cleanup
rm data.txt`,y=`#!/bin/bash
# sort_case_insensitive.sh - Ignore case with -f
cat > words.txt <<EOF
zebra
Apple
banana
Grape
Date
EOF

echo "=== Default case‑sensitive sort ==="
sort words.txt

echo -e "\\n=== Case‑insensitive sort (-f) ==="
sort -f words.txt

echo -e "\\n=== Using \`-f\` with reverse ==="
sort -fr words.txt

# Cleanup
rm words.txt`,w=`#!/bin/bash
# sort_random.sh - Random sort (shuffle lines)
seq 1 10 > numbers.txt

echo "=== Random shuffle (sort -R) ==="
echo "First run:"
sort -R numbers.txt
echo -e "\\nSecond run (different order):"
sort -R numbers.txt

# Note: \`shuf\` is more random, but \`sort -R\` works on most systems
# Cleanup
rm numbers.txt`,v=`#!/bin/bash
# sort_human_numeric.sh - Human‑readable numeric suffixes
cat > sizes.txt <<EOF
2K
1M
500
3G
100K
EOF

echo "=== Default alphabetical sort (wrong) ==="
sort sizes.txt

echo -e "\\n=== Human‑numeric sort (-h) ==="
sort -h sizes.txt

echo -e "\\n=== Reverse human‑numeric ==="
sort -hr sizes.txt

# Cleanup
rm sizes.txt`,j=`#!/bin/bash
# sort_stable.sh - Stable sort (-s) and unique (-u)
cat > duplicates.txt <<EOF
apple 10
banana 20
apple 30
cherry 15
apple 5
EOF

echo "=== Default sort (order of ties not preserved) ==="
sort duplicates.txt

echo -e "\\n=== Stable sort (-s) preserves original order for ties ==="
sort -s -k1,1 duplicates.txt

echo -e "\\n=== Unique (-u) removes duplicate lines (keeping first) ==="
sort -u duplicates.txt

# Demo: sorting without -u removes duplicates entirely
echo -e "\\n=== Unique sorted output ==="
sort -u fruits.txt 2>/dev/null || echo "fruits.txt not found"

# Cleanup
rm duplicates.txt`,k=[{question:"What is the default sorting order of `sort`?",shortAnswer:"Alphabetical (lexicographic) based on current locale.",explanation:"Uppercase letters come before lowercase in ASCII (A-Z, a-z).",hint:"Use `-f` to ignore case.",level:"basic",codeExample:"sort file.txt"},{question:"How to sort in reverse order?",shortAnswer:"`sort -r file.txt`.",explanation:"`-r` reverses the comparison result, giving descending order.",hint:"Combine with `-n` for descending numeric.",level:"basic",codeExample:"sort -r numbers.txt"},{question:"What is the difference between `sort` and `sort -n` on numbers?",shortAnswer:"`sort` does lexicographic (string) ordering; `-n` sorts numerically.",explanation:"Example: `10` appears before `2` in string order because '1' < '2'.",hint:"Always use `-n` for numeric fields.",level:"basic",codeExample:"echo -e '10\\n2' | sort -n   # 2,10"},{question:"How to make sort case‑insensitive?",shortAnswer:"`sort -f file.txt`.",explanation:"`-f` folds lowercase to uppercase for comparison.",hint:"Short for `--ignore-case`.",level:"basic",codeExample:"sort -f words.txt"},{question:"What does `sort -u` do?",shortAnswer:"Outputs only the first of identical lines (removes duplicates).",explanation:"Equivalent to `sort | uniq` but more efficient.",hint:"Requires input to be sorted, which `sort` does.",level:"intermediate",codeExample:"sort -u duplicates.txt"},{question:"How to shuffle lines randomly using sort?",shortAnswer:"`sort -R file.txt`.",explanation:"`-R` uses a hash of each line (not truly random but shuffles).",hint:"For more randomness, use `shuf`.",level:"intermediate",codeExample:"sort -R names.txt   # random order"},{question:"What is the purpose of `-h` in sort?",shortAnswer:"Sorts human‑readable numbers with suffixes (K, M, G, etc.).",explanation:"`1K` (1024) vs `2M` (2048) – compares numeric values.",hint:"Useful for `ls -lh` output.",level:"advanced",codeExample:"sort -h sizes.txt"},{question:"How to sort a file and overwrite the original file?",shortAnswer:"Use `sort -o file file`.",explanation:"`-o` allows output to be one of the input files (safe).",hint:"`sort file > file` will truncate first; never do that.",level:"intermediate",codeExample:"sort -o data.txt data.txt"},{question:"What does `sort -s` (stable) mean?",shortAnswer:"Preserves the original relative order of lines that compare equal.",explanation:"Without `-s`, the order of ties is unspecified.",hint:"Useful when you need deterministic output.",level:"advanced",codeExample:"sort -s -k2,2 file.txt"},{question:"How to sort numbers with decimal points (e.g., 1.5, 2.3) correctly?",shortAnswer:"`sort -n` works with decimal numbers (floating point).",explanation:"`-n` interprets numbers, including decimals, as numeric values.",hint:"For versions where `-n` may not handle decimals, use `-g` (general numeric).",level:"intermediate",codeExample:"echo -e '1.5\\n2.3\\n1.2' | sort -n"},{question:"What is the effect of `-d` (dictionary order) option?",shortAnswer:"Considers only blanks and alphanumeric characters for comparison.",explanation:"Punctuation is ignored; only letters, digits, spaces count.",hint:"`sort -d file`",level:"advanced",codeExample:"echo 'a.b' | sort -d   # same as 'ab'"},{question:"How to sort large files that don't fit in memory?",shortAnswer:"`sort` automatically uses external temporary files (-T for directory).",explanation:"It splits, sorts, and merges using disk as needed.",hint:"Use `--buffer-size` to control memory usage.",level:"expert",codeExample:"sort --temporary-directory=/tmp huge.csv"},{question:"What does `LC_ALL=C sort` do?",shortAnswer:"Forces sorting in traditional ASCII order (byte values).",explanation:"Avoids locale‑specific collation (e.g., `é` may sort differently).",hint:"Use for reproducible sorts across systems.",level:"advanced",codeExample:"LC_ALL=C sort file.txt"},{question:"How to merge two already sorted files efficiently?",shortAnswer:"`sort -m sorted1 sorted2`.",explanation:"`-m` merges without re‑sorting each file individually.",hint:"Much faster than `cat files | sort`.",level:"advanced",codeExample:"sort -m part1 part2 > combined"},{question:"Why does `sort` sometimes change order of equal lines?",shortAnswer:"Because sort is not guaranteed to be stable unless `-s` is used.",explanation:"Equal lines may be reordered due to internal sorting algorithm.",hint:"Use `-s` if stability matters.",level:"intermediate",codeExample:"sort -s -k1,1 file   # stable first field sort"},{question:"How to sort by a specific column (field)?",shortAnswer:"Use `-k` (to be covered in next topic). Example: `sort -k2,2 data.txt`.",explanation:"`-k2` sorts by second field; default delimiter is whitespace.",hint:"We'll learn column sorting in Topic6.",level:"basic",codeExample:"sort -k2 -n data.txt   # numeric second field"},{question:"What does `sort -V` (version sort) do?",shortAnswer:"Handles version numbers like `1.2`, `1.10`, `2.0` correctly.",explanation:"`1.10` comes after `1.2` because it's version‑aware.",hint:"Useful for sorting software package lists.",level:"advanced",codeExample:"sort -V versions.txt"},{question:"How to sort by month name (Jan, Feb, Mar)?",shortAnswer:"`sort -M file.txt`.",explanation:"`-M` sorts by month name (three‑letter abbreviation).",hint:"Ignores case; Jan, Feb, Mar...",level:"advanced",codeExample:"sort -M months.txt"},{question:"What is the difference between `-n` and `-g`?",shortAnswer:"`-n` sorts numeric (floating point, but limited). `-g` is general numeric, may be slower but handles scientific notation.",explanation:"`-g` uses `strtold` for conversion, `-n` uses `strtod`.",hint:"For most cases, `-n` is sufficient.",level:"expert",codeExample:"sort -g numbers.txt"},{question:"How to sort and keep only unique lines, ignoring case?",shortAnswer:"`sort -f -u file.txt`.",explanation:"`-f` folds case for comparison, `-u` outputs unique lines.",hint:"Equivalent to `sort -f | uniq -i`.",level:"intermediate",codeExample:"sort -fu words.txt"},{question:"Can sort handle null characters as line delimiters?",shortAnswer:"Yes, with `-z` (zero‑terminated lines).",explanation:"`sort -z` treats input as NUL‑terminated, not newline.",hint:"Used with `find -print0` and `xargs -0`.",level:"expert",codeExample:"find . -print0 | sort -z"},{question:"What is the purpose of `--debug` in GNU sort?",shortAnswer:"Prints debug information showing how keys are extracted and compared.",explanation:"Helps understand why sorting behaves a certain way.",hint:"Useful for debugging complex `-k` specifications.",level:"expert",codeExample:"sort --debug -k2 file.txt"},{question:"How to sort large files faster by using more memory?",shortAnswer:"Use `-S` to specify buffer size: `sort -S 50% hugefile`.",explanation:"Larger buffer reduces external merges.",hint:"Don't exceed available RAM.",level:"expert",codeExample:"sort -S 2G --parallel=4 huge.csv"},{question:"How to sort in parallel (multiple CPU cores)?",shortAnswer:"Use `--parallel=N` (GNU sort).",explanation:"Default is number of cores.",hint:"Speeds up sorting of very large files.",level:"expert",codeExample:"sort --parallel=8 huge.txt"},{question:"What is the difference between `sort -k2` and `sort -k2,2`?",shortAnswer:"`-k2` means start at field 2 and go to end of line; `-k2,2` means only field 2.",explanation:"The second field alone vs. field 2 to line end.",hint:"Be careful with multi‑field keys.",level:"advanced",codeExample:"sort -k2,2 -k1,1   # sort by field2 then field1"},{question:"How to sort using a custom delimiter (e.g., colon)?",shortAnswer:"Use `-t` to specify delimiter: `sort -t':' -k2 /etc/passwd`.",explanation:"`-t` sets field separator for `-k`.",hint:"We'll cover in Topic6.",level:"intermediate",codeExample:"sort -t',' -k3 -n data.csv"},{question:"How to sort by IP addresses correctly (not lexicographic)?",shortAnswer:"Use `sort -t . -k1,1n -k2,2n -k3,3n -k4,4n ips.txt`.",explanation:"Numeric sort on each octet.",hint:"Or use `sort -V` if version sort works for IPs.",level:"expert",codeExample:"sort -t. -k1,1n -k2,2n -k3,3n -k4,4n ips.txt"},{question:"What is the default field separator for `sort -k`?",shortAnswer:"Whitespace (space or tab).",explanation:"Multiple consecutive spaces count as one separator.",hint:"Use `-b` to ignore leading blanks.",level:"basic",codeExample:"sort -k2 file.txt"},{question:"How to remove duplicate lines after sorting but keep only one copy of each?",shortAnswer:"`sort -u file.txt`.",explanation:"Outputs first occurrence of each unique line.",hint:"Equivalent to `sort | uniq` but more efficient.",level:"basic",codeExample:"sort -u names.txt"},{question:"How to sort by month and day date (e.g., Jan 15, Feb 10)?",shortAnswer:"`sort -M -k2 -k3` is not enough; use `ls -l` with `numfmt` or custom script.",explanation:"Complex; consider using `date` to convert to epoch.",hint:"For logs, `sort -k1M -k2n` may work.",level:"expert",codeExample:"# sort -k1M -k2n dates.txt"}],h=({fileModule:i,title:r,highlightLines:s=[]})=>{const[o,t]=l.useState(!1),n=()=>{navigator.clipboard.writeText(i),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:r}),e.jsx("button",{onClick:n,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:o?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:i.split(`
`).map((c,a)=>e.jsx("div",{className:d(s.includes(a+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:c},a))})})]})},N=({title:i,questions:r})=>{const[s,o]=l.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:i}),e.jsx("div",{className:"space-y-4",children:r.map((t,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>o(s===n?null:n),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:d("w-5 h-5 transition-transform duration-300",s===n&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===n&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},n))})]})},S=()=>{const r=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"280",viewBox:"0 0 600 280",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"280",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"Unsorted:"}),e.jsx("rect",{x:"30",y:"55",width:"150",height:"120",rx:"6",fill:"#fee2e2",className:"dark:fill-red-900/30"}),e.jsx("text",{x:"45",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#dc2626",children:"banana"}),e.jsx("text",{x:"45",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#dc2626",children:"Apple"}),e.jsx("text",{x:"45",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#dc2626",children:"grape"}),e.jsx("text",{x:"45",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#dc2626",children:"cherry"}),e.jsx("text",{x:"45",y:"155",fontSize:"12",fontFamily:"monospace",fill:"#dc2626",children:"Date"}),e.jsx("line",{x1:"195",y1:"115",x2:"235",y2:"115",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowSort)"}),e.jsx("text",{x:"250",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"sort (default):"}),e.jsx("rect",{x:"250",y:"55",width:"150",height:"120",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/30"}),e.jsx("text",{x:"265",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Apple"}),e.jsx("text",{x:"265",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Date"}),e.jsx("text",{x:"265",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"banana"}),e.jsx("text",{x:"265",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"cherry"}),e.jsx("text",{x:"265",y:"155",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"grape"}),e.jsx("rect",{x:"430",y:"55",width:"140",height:"28",rx:"4",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"440",y:"75",fontSize:"12",fill:"#4f46e5",children:"sort -r (reverse)"}),e.jsx("rect",{x:"430",y:"90",width:"140",height:"28",rx:"4",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"440",y:"110",fontSize:"12",fill:"#4f46e5",children:"sort -n (numeric)"}),e.jsx("rect",{x:"430",y:"125",width:"140",height:"28",rx:"4",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"440",y:"145",fontSize:"12",fill:"#4f46e5",children:"sort -f (case‑insensitive)"}),e.jsx("rect",{x:"430",y:"160",width:"140",height:"28",rx:"4",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"440",y:"180",fontSize:"12",fill:"#4f46e5",children:"sort -R (random)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowSort",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400",children:"Sorting File Content (Alphabetical & Numerical Sorting)"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `sort` – organise any text data alphabetically, numerically, or randomly, and prepare data for analysis."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 sort Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort [OPTION]... [FILE]..."}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Alphabetical sort (default)"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort file.txt"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Reverse order"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort -r file.txt"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Numeric sort (treat numbers as values, not strings)"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort -n numbers.txt"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Case‑insensitive sort"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort -f words.txt"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Random sort (shuffle)"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort -R file.txt"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"# Stable sort (preserve original order for ties)"}),e.jsx("code",{className:"text-orange-600 dark:text-orange-400",children:"sort -s file.txt"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Prints sorted concatenation of files; exit 0 unless error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To reorder lines in files according to configurable rules – essential for data preparation, generating reports, and feeding into `uniq`."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How sort Works"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Alphabetical (default):"})," Sorts based on the locale's collating order. Uppercase letters typically come before lowercase (ASCII order). Use `-f` for case‑insensitive."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Numeric (`-n`):"})," Sorts numerically, treating numbers as values, not strings. Example: `10` comes after `2` when numeric, but `10` would come before `2` if lexicographic (because '1' &lt '2')."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Reverse (`-r`):"})," Reverses the comparison order; high to low or Z to A."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Random (`-R`):"})," Shuffles lines (uses hash of lines, not truly random but sufficient)."]}),e.jsx("div",{className:"mt-4 p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg border-l-4 border-orange-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Ichapur High School:"})," A teacher has a list of student marks: `45, 78, 92, 67`. To find the top 3, she uses `sort -n marks.txt | tail -3`. For alphabetical class roster: `sort students.txt`. Combine with `uniq` to list unique cities after sorting."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: sort in Action"}),e.jsxs("div",{className:"grid-cols-1 md:grid-cols-1 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:u,title:"🔤 Alphabetical Sort (default)",highlightLines:[10,14]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:g,title:"🔄 Reverse Order (-r)",highlightLines:[10,14]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:b,title:"🔢 Numeric Sort (-n vs default)",highlightLines:[10,14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:y,title:"🔡 Case‑Insensitive (-f)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:w,title:"🎲 Random Sort (-R)",highlightLines:[10,14]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:v,title:"📊 Human‑Numeric (-h)",highlightLines:[12,16]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(h,{fileModule:j,title:"⚖️ Stable Sort (-s) & Unique (-u)",highlightLines:[12,16,20,24]})})]})]}),e.jsxs("div",{className:"reveal-section grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Remove duplicates:"})," `sort file.txt | uniq` (sort required for uniq)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sort by column:"})," `sort -k2,2 data.txt` (next topic)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Human‑readable sizes:"})," `sort -h` handles `1K`, `2M`, `3G` correctly."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Dictionary order (ignore punctuation):"})," `sort -d`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Merge already sorted files:"})," `sort -m sorted1 sorted2` (fast)."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting `-n` for numbers:"})," `10` comes before `2` when lexicographic sorting."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Locale affecting uppercase/lowercase order:"})," Some locales may sort `a` after `A`; use `LC_ALL=C` for ASCII order."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assume sort is stable:"})," By default, stable only with `-s`. Ties may be reordered."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `-R` for cryptographic randomness:"})," It's not; for real random, use `shuf`. But `-R` is fine for shuffling."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Always use `-n` for numeric data to avoid incorrect ordering."}),e.jsx("p",{children:"✔️ For portable ASCII sorting, set `LC_ALL=C` before calling sort."}),e.jsx("p",{children:"✔️ Use `-u` instead of piping to `uniq` when you only need unique sorted output."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ For large files, `sort` automatically uses temporary disk space if needed."}),e.jsx("p",{children:"✔️ Specify `-T` directory for temporary files (`--temporary-directory`)."}),e.jsx("p",{children:"✔️ Use `-k` for column sorting (next topic) for structured data."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can sort a file alphabetically with `sort file`."}),e.jsx("li",{children:"☐ I can sort in reverse with `sort -r`."}),e.jsx("li",{children:"☐ I can sort numerically with `sort -n`."}),e.jsx("li",{children:"☐ I can sort case‑insensitively with `sort -f`."}),e.jsx("li",{children:"☐ I can shuffle lines with `sort -R`."}),e.jsx("li",{children:"☐ I can remove duplicates with `sort -u`."}),e.jsx("li",{children:"☐ I understand the difference between lexicographic and numeric sorting."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:'You have a file with lines: "10", "2", "20", "100". If you run sort, the order is "10", "100", "2", "20". Why? How would you get "2", "10", "20", "100"? Now suppose the numbers have leading spaces: " 10", " 2", " 20", "100". How does sort behave? Try sort -n and sort -n -k1?'})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-orange-700 dark:text-orange-300",children:["Sukanta Hui — Master Educator (since 1998, ",r," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for sort Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Naihati, I gave students a list of exam scores (100, 89, 120, 45). They used `sort` and got `100,120,45,89` – perplexed until I taught `sort -n`. That moment of real‑world discovery sticks."'}),e.jsx("li",{children:"Demonstrate that `sort -u` is equivalent to `sort | uniq` but faster (single pass)."}),e.jsx("li",{children:"Classroom exercise: Take a list of fruits with mixed case, ask students to sort case‑insensitively and then reversely."}),e.jsx("li",{children:"Explain the environment variable `LC_ALL`: `LC_ALL=C sort file` ensures ASCII order across all systems."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:`"Sorting is the backbone of data processing. Master it, and you'll organise any data set effortlessly." — Sukanta Sir`})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(N,{title:"❓ sort Command – 30 Expert FAQs",questions:k})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 5: Sorting File Content – Organise Your World"})]})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),E=`#!/bin/bash
# sort_basic_column.sh - Basic column sorting with -k
cat > students.txt <<EOF
Swadeep 20 85
Tuhina 21 92
Abhronila 19 78
Debangshu 22 88
EOF

echo "=== Original order ==="
cat students.txt

echo -e "\\n=== Sort by name (field 1) ==="
sort -k1,1 students.txt

echo -e "\\n=== Sort by age (field 2) ==="
sort -k2,2 students.txt

echo -e "\\n=== Sort by score (field 3) but without numeric (lexicographic, wrong!) ==="
sort -k3,3 students.txt

# Cleanup
rm students.txt`,C=`#!/bin/bash
# sort_numeric_column.sh - Numeric sorting on a column
cat > scores.txt <<EOF
John 85
Alice 92
Bob 78
Eve 100
EOF

echo "=== Default lexicographic (9 comes after 100?) ==="
sort -k2,2 scores.txt

echo -e "\\n=== Numeric sort on field 2 ==="
sort -k2,2n scores.txt

echo -e "\\n=== Reverse numeric (highest score first) ==="
sort -k2,2nr scores.txt

# Cleanup
rm scores.txt`,A=`#!/bin/bash
# sort_multiple_keys.sh - Sorting by multiple columns
cat > employees.txt <<EOF
IT Swadeep 50000
HR Tuhina 45000
IT Abhronila 55000
HR Debangshu 48000
IT Moumita 52000
EOF

echo "=== Sort by department (field 1) then by salary (field 3) numeric ==="
sort -k1,1 -k3,3n employees.txt

echo -e "\\n=== Sort by department ascending, salary descending ==="
sort -k1,1 -k3,3nr employees.txt

# Cleanup
rm employees.txt`,F=`#!/bin/bash
# sort_custom_delimiter.sh - Using -t for CSV/comma separation
cat > data.csv <<EOF
Swadeep,20,85
Tuhina,21,92
Abhronila,19,78
Debangshu,22,88
EOF

echo "=== CSV: default delimiter doesn't work ==="
sort -k2 data.csv

echo -e "\\n=== Sort by age (field 2) with comma delimiter ==="
sort -t',' -k2,2n data.csv

echo -e "\\n=== Sort by score (field 3) descending ==="
sort -t',' -k3,3nr data.csv

# Cleanup
rm data.csv`,q=`#!/bin/bash
# sort_ignore_blanks.sh - Handling leading spaces with -b
cat > messy.txt <<EOF
  apple
   banana
 apple
  cherry
EOF

echo "=== Without -b (spaces affect order) ==="
sort messy.txt

echo -e "\\n=== With -b (ignore leading blanks) ==="
sort -b messy.txt

echo -e "\\n=== Using key-specific -b (field 1, ignore leading blanks) ==="
sort -k1,1b messy.txt

# Cleanup
rm messy.txt`,I=`#!/bin/bash
# sort_month_column.sh - Sorting by month name (-M)
cat > dates.txt <<EOF
Jan 15
Mar 10
Feb 20
Dec 5
EOF

echo "=== Default alpha sort (not correct month order) ==="
sort dates.txt

echo -e "\\n=== Month sort (-M) ==="
sort -k1,1M dates.txt

echo -e "\\n=== Month and day numeric ==="
sort -k1,1M -k2,2n dates.txt

# Cleanup
rm dates.txt`,U=`#!/bin/bash
# sort_complex_demo.sh - IP sorting, version sort, nested keys
# 1. Sorting IP addresses by numeric octets
cat > ips.txt <<EOF
192.168.1.10
10.0.0.1
192.168.2.5
172.16.0.1
EOF

echo "=== IP sort (correct) ==="
sort -t. -k1,1n -k2,2n -k3,3n -k4,4n ips.txt

# 2. Version sort (-V)
echo -e "\\n=== Version sort ==="
cat > versions.txt <<EOF
1.2
1.10
2.0
1.2.1
EOF
sort -V versions.txt

# 3. Combined keys with global options
echo -e "\\n=== Department (field 1), then Salary (field 3) descending, using tab delimiter ==="
cat > payroll.tsv <<EOF
IT	Swadeep	50000
HR	Tuhina	45000
IT	Abhronila	55000
HR	Debangshu	48000
EOF
sort -k1,1 -k3,3nr payroll.tsv

# Cleanup
rm ips.txt versions.txt payroll.tsv`,L=[{question:"How to sort a file by the second column (field)?",shortAnswer:"`sort -k2,2 file.txt`",explanation:"`-k2,2` selects the second field (default whitespace delimiter) as the sort key.",hint:"Always specify both start and end for exact column.",level:"basic",codeExample:"sort -k2,2 data.txt"},{question:"What is the difference between `-k2` and `-k2,2`?",shortAnswer:"`-k2` sorts from field 2 to end of line; `-k2,2` sorts only field 2.",explanation:"`-k2` may include later fields, affecting tie‑breaking.",hint:"Use `-k2,2` for single‑column sort.",level:"intermediate",codeExample:"# Compare: sort -k2 vs sort -k2,2"},{question:"How to sort by column 3 numerically in descending order?",shortAnswer:"`sort -k3,3nr file`.",explanation:"`-n` for numeric, `-r` for reverse; attach flags immediately after key.",hint:"Order matters: `-k3,3rn` also works.",level:"basic",codeExample:"sort -k2,2nr scores.txt"},{question:"How to sort a CSV file by the second column (comma as delimiter)?",shortAnswer:"`sort -t',' -k2,2 data.csv`.",explanation:"`-t','` sets comma as field separator.",hint:"Make sure no spaces after commas in CSV.",level:"intermediate",codeExample:"sort -t',' -k3,3n student.csv"},{question:"How to sort by multiple columns (e.g., department then salary)?",shortAnswer:"`sort -k1,1 -k3,3n employees.txt`.",explanation:"First key is department (field 1), second is salary numeric (field 3).",hint:"Order of `-k` options defines precedence.",level:"intermediate",codeExample:"sort -k2,2 -k1,1 data.txt"},{question:"How to sort by a column but ignore leading spaces in that column?",shortAnswer:"Use `-b` flag either globally or inside key: `-k2,2b`.",explanation:"`-b` ignores leading blanks when determining field start.",hint:"Useful for irregularly aligned columns.",level:"advanced",codeExample:"sort -k2,2b messy.txt"},{question:"What does `-k1.2,1.4` mean in sort?",shortAnswer:"Sorts by characters 2‑4 of the first field (not whole field).",explanation:"`.` allows character‑level indexing within a field.",hint:"Rarely used but powerful for fixed‑width data.",level:"expert",codeExample:"cut -c2-4 file | sort"},{question:"How to sort by month name (e.g., Jan, Feb, Mar)?",shortAnswer:"`sort -k1,1M dates.txt`.",explanation:"`-M` sorts by month name (three‑letter abbreviation).",hint:"Works with full month names as well (January, February).",level:"advanced",codeExample:"sort -k3,3M log.txt"},{question:"What does `global` vs `key‑specific` options mean in sort?",shortAnswer:"Global options like `-n` apply to all keys. Key‑specific like `-k2,2n` apply only to that key.",explanation:"Mix both: `sort -n -k2` (global numeric) vs `sort -k2,2n` (numeric only on field2).",hint:"Key‑specific overrides global for that key.",level:"advanced",codeExample:"sort -n -k2,2 -k3,3 file  # numeric on both keys"},{question:"How to sort IP addresses correctly (dotted quad)?",shortAnswer:"`sort -t. -k1,1n -k2,2n -k3,3n -k4,4n ips.txt`.",explanation:"Treat each octet as numeric field separated by `-t.`.",hint:"Also possible with `-V` (version sort) for simple cases.",level:"expert",codeExample:"sort -t. -k1,1n -k2,2n -k3,3n -k4,4n ips.txt"},{question:"How to sort by version numbers (1.2, 1.10, 2.0)?",shortAnswer:"`sort -V versions.txt`.",explanation:"`-V` handles version‑aware sorting (GNU).",hint:"Better than `-n` for dotted versions.",level:"advanced",codeExample:"sort -V pkglist.txt"},{question:"What does `--debug` option in sort show?",shortAnswer:"Prints detailed information about key extraction and comparisons.",explanation:"Helps understand why sorting results are as they are.",hint:"Useful for debugging complex `-k` specifications.",level:"expert",codeExample:"sort --debug -k2,2 file.txt"},{question:"How to sort a file by multiple keys, but with different directions per key?",shortAnswer:"Add `r` to specific keys: `sort -k1,1 -k2,2nr`.",explanation:"First key ascending (default), second numeric descending.",hint:"Equivalent to `--key=1,1 --key=2,2nr`.",level:"intermediate",codeExample:"sort -k1,1 -k3,3nr data.txt"},{question:"How to sort by a column and also remove duplicates based on that column?",shortAnswer:"Use `-u` with sort, but note `-u` applies to entire line, not column. To dedup by column, use `sort | uniq` or `awk`.",explanation:"`sort -u` removes duplicate lines; not column‑based dedup.",hint:"For column unique, use `sort -k1,1 | uniq -f0` or `awk`.",level:"advanced",codeExample:"sort -u -k2,2 file.txt   # wrong: whole line dedup"},{question:"How to sort by a column that has numeric values with units (e.g., 10K, 5M)?",shortAnswer:"Use `sort -h` (human‑numeric) on that column: `sort -k2,2h`.",explanation:"Handles K, M, G suffixes.",hint:"Avoid mixing with `-n`.",level:"advanced",codeExample:"sort -k2,2h sizes.txt"},{question:"How to sort a file by a column but only when lines match a pattern?",shortAnswer:"Pre‑filter with `grep` before sorting: `grep 'pattern' file | sort -k2,2`.",explanation:"Sort sees only matching lines.",hint:"Or use `sed` to remove non‑matching lines.",level:"intermediate",codeExample:"grep 'ERROR' log.txt | sort -k4,4"},{question:"Why does `sort -k2,2n` sometimes mis‑sort numbers with leading zeros?",shortAnswer:"Leading zeros are fine; `-n` ignores them. If still wrong, check field delimiter or extra spaces.",explanation:"`-n` interprets `010` as 10, correct.",hint:"Use `-g` for general numeric if issues.",level:"basic",codeExample:`echo '010
2' | sort -n   # 2,10`},{question:"How to sort by a column that contains NULL or empty values?",shortAnswer:"Empty fields sort to the beginning (default) or end with `-r`.",explanation:"Empty strings are less than any character.",hint:"Use `--debug` to see how empty fields are compared.",level:"advanced",codeExample:`echo 'a

b' | sort   # blank line first`},{question:"How to sort by a column that has both numbers and text (mixed types)?",shortAnswer:"Mixed types cause lexicographic order; use `-n` to force numeric, but non‑numeric will be treated as zero.",explanation:"Better to separate data or use `awk` to convert.",hint:"Preprocess with `sed` to prefix zeros for numbers.",level:"expert",codeExample:"# Not reliable; redesign data"},{question:"What is the purpose of `-s` when sorting by multiple columns?",shortAnswer:"Makes sort stable: preserves original order for lines that compare equal in all keys.",explanation:"Without `-s`, order of ties is unspecified.",hint:"Used with `-k` to guarantee deterministic results.",level:"advanced",codeExample:"sort -s -k2,2 -k1,1 file"},{question:"How to sort by a column that uses a multi‑character delimiter (e.g., `::`)?",shortAnswer:"Use `awk` to convert to single‑char delimiter, then sort. Example: `awk -F'::' '{print $2}' file`.",explanation:"`-t` only accepts single character.",hint:"`sed 's/::/|/g' file | sort -t'|' -k2`",level:"expert",codeExample:"sed 's/::/|/g' data | sort -t'|' -k2"},{question:"How to sort a file by column but ignore case in that column only?",shortAnswer:"Use `-f` inside key: `-k2,2f`.",explanation:"`-f` folds case for that key only.",hint:"Global `-f` also works but affects all keys.",level:"advanced",codeExample:"sort -k2,2f words.txt"},{question:"How to sort by a column that contains dates in DD/MM/YYYY format?",shortAnswer:"Convert to YYYYMMDD then sort: `awk '{split($3,d,\"/\"); print d[3] d[2] d[1], $0}' file | sort | cut -d' ' -f2-`",explanation:"Complex; use external tools.",hint:"Or use `date` to convert to epoch.",level:"expert",codeExample:"# Too complex for one command"},{question:"Why does `sort -k2,2n` sometimes treat `-1` as `0`?",shortAnswer:"`-n` does handle negative numbers correctly. Check if there are non‑numeric characters.",explanation:"If a line has `-1` with a trailing space or other char, it may be considered invalid.",hint:"Use `--debug` to diagnose.",level:"advanced",codeExample:`echo '-1
2' | sort -n   # -1,2`},{question:"How to sort by a column that is not the first column but has leading spaces in the line?",shortAnswer:"Use `-b` to ignore leading blanks when determining field start.",explanation:"`-k2,2b` will ignore spaces before field 2.",hint:"Also `-t$'\\t'` if using tabs.",level:"intermediate",codeExample:"sort -k2,2b messy.txt"},{question:"How to sort by column and also output only that column?",shortAnswer:"Pipe sorted output to `cut`: `sort -k2,2 file | cut -f2`.",explanation:"Sort then select.",hint:"Use `--output-delimiter` if needed.",level:"basic",codeExample:"sort -k3,3n data | cut -f3"},{question:"How to sort a huge file by a column without loading entire file into memory?",shortAnswer:"`sort` automatically uses external temporary files. Specify `-T` for directory.",explanation:"`sort` is designed for large files.",hint:"Use `-S` for buffer size, `-T` for temp location.",level:"expert",codeExample:"sort -T /bigtmp -k2,2 huge.csv"},{question:"What is the difference between sorting by `-k2` and `-k2,2` when lines have variable number of fields?",shortAnswer:"`-k2` will compare from field2 to line end, so if field3 differs, it breaks ties; `-k2,2` ignores later fields.",explanation:"Choose based on whether later fields should influence order.",hint:"Usually want `-k2,2`.",level:"advanced",codeExample:`echo 'a 1 9
b 1 8' | sort -k2   # 1 9 then 1 8? may differ`},{question:"How to sort by column but treat the entire line as secondary key?",shortAnswer:"Use `-k2,2 -s` so that primary key is column2, then stable sort preserves input order for ties.",explanation:"`-s` with a single key makes the whole line act as implicit secondary key (original order).",hint:"Use `-s` for deterministic results.",level:"expert",codeExample:"sort -k2,2 -s file"},{question:"How to sort by column and then remove duplicate lines based on that column only?",shortAnswer:"Use `awk` to print only first occurrence of each key: `sort -k2,2 file | awk '!seen[$2]++'`.",explanation:"`sort` arranges, `awk` filters by first occurrence.",hint:"Works with any delimiter by adjusting `$2`.",level:"expert",codeExample:"sort -t',' -k3,3n data.csv | awk -F',' '!seen[$3]++'"},{question:"How to sort mixed alphanumeric strings (e.g., file1, file10, file2) naturally?",shortAnswer:"Use `sort -V` (version sort) which handles numbers inside strings.",explanation:"`-V` splits string into numeric and non‑numeric parts.",hint:"Also `ls -v` does similar.",level:"advanced",codeExample:`echo -e 'file1
file10
file2' | sort -V`}],f=({fileModule:i,title:r,highlightLines:s=[]})=>{const[o,t]=l.useState(!1),n=()=>{navigator.clipboard.writeText(i),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:r}),e.jsx("button",{onClick:n,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:o?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:i.split(`
`).map((c,a)=>e.jsx("div",{className:d(s.includes(a+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:c},a))})})]})},O=({title:i,questions:r})=>{const[s,o]=l.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:i}),e.jsx("div",{className:"space-y-4",children:r.map((t,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>o(s===n?null:n),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:d("w-5 h-5 transition-transform duration-300",s===n&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===n&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},n))})]})},_=()=>{const r=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"300",viewBox:"0 0 600 300",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"300",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"Student Data:"}),e.jsx("rect",{x:"30",y:"55",width:"350",height:"25",rx:"3",fill:"#cbd5e1",className:"dark:fill-gray-600"}),e.jsx("text",{x:"40",y:"73",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-200",children:"Name      Age  Score"}),e.jsx("rect",{x:"30",y:"85",width:"350",height:"20",fill:"white",className:"dark:fill-gray-800"}),e.jsx("text",{x:"40",y:"100",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Tuhina    21   92"}),e.jsx("rect",{x:"30",y:"110",width:"350",height:"20",fill:"#f8fafc",className:"dark:fill-gray-750"}),e.jsx("text",{x:"40",y:"125",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Swadeep   20   85"}),e.jsx("rect",{x:"30",y:"135",width:"350",height:"20",fill:"white",className:"dark:fill-gray-800"}),e.jsx("text",{x:"40",y:"150",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Abhronila 19   78"}),e.jsx("rect",{x:"30",y:"160",width:"350",height:"20",fill:"#f8fafc",className:"dark:fill-gray-750"}),e.jsx("text",{x:"40",y:"175",fontSize:"12",fontFamily:"monospace",fill:"#0f172a",className:"dark:fill-gray-100",children:"Debangshu 22   88"}),e.jsx("line",{x1:"400",y1:"140",x2:"440",y2:"140",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowCol)"}),e.jsx("text",{x:"460",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"sort -k3 -n"}),e.jsx("rect",{x:"460",y:"55",width:"130",height:"130",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/30"}),e.jsx("text",{x:"470",y:"75",fontSize:"11",fontFamily:"monospace",fill:"#16a34a",children:"Abhronila 19 78"}),e.jsx("text",{x:"470",y:"95",fontSize:"11",fontFamily:"monospace",fill:"#16a34a",children:"Swadeep 20 85"}),e.jsx("text",{x:"470",y:"115",fontSize:"11",fontFamily:"monospace",fill:"#16a34a",children:"Debangshu 22 88"}),e.jsx("text",{x:"470",y:"135",fontSize:"11",fontFamily:"monospace",fill:"#16a34a",children:"Tuhina 21 92"}),e.jsx("text",{x:"470",y:"155",fontSize:"10",fill:"#6b7280",children:"(ascending by Score)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowCol",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})})})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400",children:"Sorting Based on Specific Columns"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `sort -k` and `-t` to sort tabular data by any column, mix keys, and control field boundaries."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 Column Sorting Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"sort -k POS[,POS] [OPTIONS] [FILE]"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"# Sort by second column (default whitespace delimiter)"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"sort -k2 data.txt"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"# Sort by third column numerically"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"sort -k3 -n data.txt"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"# Sort by column 2, then by column 1"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"sort -k2,2 -k1,1 data.txt"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"# Custom delimiter (comma)"}),e.jsx("code",{className:"text-teal-600 dark:text-teal-400",children:"sort -t',' -k3 -n data.csv"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Prints sorted lines; exit 0 unless error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To sort tabular data (CSV, TSV, log files, etc.) by specific fields, enabling advanced report generation and data analysis."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How Column Sorting Works"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Key specification (`-k`):"})," The `-k` option defines which field(s) to sort by. Basic: `-k2` means “from field 2 to the end of the line”. To limit to a single field: `-k2,2`. You can also specify start and stop characters within a field: `-k1.2,1.4` (start at character 2 of field 1, end at character 4)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Field delimiter (`-t`):"})," By default, fields are separated by whitespace (space or tab). Use `-t` to define a custom delimiter, e.g., `-t','` for CSV."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Multiple sort keys:"})," Provide multiple `-k` options; earlier keys have higher precedence. Example: `sort -k2 -k1` sorts by field 2, then by field 1."]}),e.jsx("div",{className:"mt-4 p-4 bg-teal-50 dark:bg-teal-950/30 rounded-lg border-l-4 border-teal-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Barrackpore College:"})," A teacher has a CSV of student marks: `Name,Age,Score`. She wants to sort by Score (descending) and then by Age (ascending) to see youngest high‑scorers first: `sort -t',' -k3,3rn -k2,2n students.csv`. This uses reverse numeric on field 3 and numeric on field 2."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: Column Sorting"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:E,title:"📊 Basic Column Sort (-k2)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:C,title:"🔢 Numeric Column Sort (-k3 -n)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:A,title:"🔑 Multiple Keys (-k2 -k1)",highlightLines:[14,19]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:F,title:"📁 Custom Delimiter (-t)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:q,title:"🎯 Ignore Leading Blanks (-b)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:I,title:"📅 Month Column Sort (-M)",highlightLines:[12,16]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(f,{fileModule:U,title:"🧩 Complex Sorting: IPs, Versions, Combined Keys",highlightLines:[14,20,26]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use `-k2,2` not `-k2`"})," to restrict to a single column (prevents spillover)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine flags inside a key:"})," `sort -k3,3nr` (numeric, reverse) – order of flags matters."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sort by IP addresses:"})," `sort -t. -k1,1n -k2,2n -k3,3n -k4,4n`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Stable multi‑key sort:"})," Use `-s` to preserve original order for ties in earlier keys."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Debug with `--debug`:"})," See which keys are used and how they are compared."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting `-k` endpoint:"})," `-k2` sorts from field 2 to end of line, which may include later fields unintentionally."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Mixing numeric and lexicographic:"})," Use `-n` on numeric columns, otherwise `10` sorts before `2`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Case sensitivity in keys:"})," Use `-f` inside key: `-k2,2f` for case‑insensitive sort on that field."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Delimiters are single characters:"})," Cannot use multiple characters like `::`."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Always specify both start and end fields (e.g., `-k3,3`) to avoid ambiguity."}),e.jsx("p",{children:"✔️ Use `-t` explicitly for CSV, TSV, or any non‑whitespace delimiter."}),e.jsx("p",{children:"✔️ When combining options like reverse and numeric, put them after the key: `-k3,3nr`."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Use `-s` with multiple keys for deterministic output when ties exist."}),e.jsx("p",{children:"✔️ Test with `head` and `--debug` before applying to large files."}),e.jsx("p",{children:"✔️ For version numbers, use `-V` instead of `-n` (e.g., `1.10` vs `1.2`)."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can sort by the 2nd column with `-k2,2`."}),e.jsx("li",{children:"☐ I can sort numerically by a column with `-k3,3n`."}),e.jsx("li",{children:"☐ I can use multiple keys (e.g., `-k2,2 -k1,1`)."}),e.jsx("li",{children:"☐ I can set a delimiter with `-t` (e.g., `-t','`)."}),e.jsx("li",{children:"☐ I can sort by month name with `-M`."}),e.jsx("li",{children:"☐ I can combine flags inside a key: `-k3,3nr`."}),e.jsx("li",{children:"☐ I can ignore leading blanks with `-b` or inside key: `-k2,2b`."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:'You have a CSV file: "Name, Score, Grade". Write a command to sort by Grade (descending), and for equal grades, by Score (ascending). Try using -k3,3r -k2,2n. What if the file uses space as delimiter and there are leading spaces? How does -b help? If you omit the end field (e.g., -k2), what will happen to lines with more than 2 fields?'})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-teal-700 dark:text-teal-300",children:["Sukanta Hui — Master Educator (since 1998, ",r," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for Column Sorting:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:"\"At Shyamnagar, students often struggle with multi‑key sorts. I give them a sales CSV and ask: 'Sort by region, then by highest sales within each region.' They learn to use `-k1,1 -k3,3nr` – and the power of stable sorting.\""}),e.jsx("li",{children:"Emphasise the difference between `-k2` and `-k2,2` by showing an example where extra fields cause unwanted ordering."}),e.jsx("li",{children:"Classroom exercise: Sort the `/etc/passwd` file by UID (field 3) numerically, then by username (field 1)."}),e.jsx("li",{children:"Show `--debug` live to demystify key extraction."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:`"Column sorting turns raw data into actionable insights – one of the most practical skills you'll learn." — Sukanta Sir`})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(O,{title:"❓ Column Sorting – 30 Expert FAQs",questions:L})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 6: Sorting Based on Specific Columns – Precision Control Over Tabular Data"})]})]})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),H=`#!/bin/bash
# diff_basic.sh - Basic diff output (normal format)
cat > file1.txt <<EOF
apple
banana
cherry
date
EOF

cat > file2.txt <<EOF
apple
banana
grape
date
EOF

echo "=== File1 ==="
cat file1.txt
echo "=== File2 ==="
cat file2.txt

echo -e "\\n=== diff file1.txt file2.txt ==="
diff file1.txt file2.txt

# Cleanup
rm file1.txt file2.txt`,T=`#!/bin/bash
# diff_context.sh - Context diff (-c)
cat > old.txt <<EOF
Line 1
Line 2
Line 3
Line 4
Line 5
EOF

cat > new.txt <<EOF
Line 1
Line 2 changed
Line 3
Line 4
Line 5 new
EOF

echo "=== Context diff (-c) ==="
diff -c old.txt new.txt

# Cleanup
rm old.txt new.txt`,D=`#!/bin/bash
# diff_unified.sh - Unified diff (-u)
cat > original.sh <<EOF
#!/bin/bash
echo "Hello"
echo "World"
exit 0
EOF

cat > modified.sh <<EOF
#!/bin/bash
echo "Hello"
echo "Universe"
exit 0
EOF

echo "=== Unified diff (-u) ==="
diff -u original.sh modified.sh

# Cleanup
rm original.sh modified.sh`,B=`#!/bin/bash
# diff_side_by_side.sh - Side-by-side diff (-y)
cat > left.txt <<EOF
Alice
Bob
Charlie
David
EOF

cat > right.txt <<EOF
Alice
Robert
Charlie
David
EOF

echo "=== Side-by-side diff (default width) ==="
diff -y left.txt right.txt

echo -e "\\n=== With width control (--width=40) ==="
diff -y --width=40 left.txt right.txt

# Cleanup
rm left.txt right.txt`,M=`#!/bin/bash
# diff_ignore_case.sh - Case-insensitive diff (-i)
cat > text1.txt <<EOF
Hello World
Unix is Great
EOF

cat > text2.txt <<EOF
hello world
unix is great
EOF

echo "=== Default diff (case-sensitive) ==="
diff text1.txt text2.txt

echo -e "\\n=== Case-insensitive diff (-i) ==="
diff -i text1.txt text2.txt

# Cleanup
rm text1.txt text2.txt`,W=`#!/bin/bash
# diff_ignore_whitespace.sh - Ignoring whitespace changes
cat > spaced.txt <<EOF
Hello   world
Unix    is  powerful
EOF

cat > nospaces.txt <<EOF
Hello world
Unix is powerful
EOF

echo "=== Default diff (sees whitespace difference) ==="
diff spaced.txt nospaces.txt

echo -e "\\n=== Ignore all whitespace (-w) ==="
diff -w spaced.txt nospaces.txt

echo -e "\\n=== Ignore blank lines (-B) ==="
# Create files with/without blank lines
echo -e "Line1\\n\\nLine2" > withblank.txt
echo -e "Line1\\nLine2" > noblank.txt
diff -B withblank.txt noblank.txt

# Cleanup
rm spaced.txt nospaces.txt withblank.txt noblank.txt`,z=`#!/bin/bash
# diff_patch.sh - Creating and applying patches
cat > v1.sh <<EOF
#!/bin/bash
echo "Version 1"
echo "Hello"
exit 0
EOF

cat > v2.sh <<EOF
#!/bin/bash
echo "Version 2"
echo "Hello World"
exit 0
EOF

echo "=== Create unified patch ==="
diff -u v1.sh v2.sh > changes.patch
cat changes.patch

echo -e "\\n=== Apply patch to v1.sh to get v2.sh ==="
cp v1.sh patched.sh
patch patched.sh < changes.patch
echo "Patched file content:"
cat patched.sh

echo -e "\\n=== Reverse patch (undo changes) ==="
patch -R patched.sh < changes.patch
echo "After revert:"
cat patched.sh

# Cleanup
rm v1.sh v2.sh changes.patch patched.sh`,P=`#!/bin/bash
# diff_recursive.sh - Comparing directories with -r
mkdir -p dir1/sub dir2/sub
echo "Hello" > dir1/file.txt
echo "Hello World" > dir2/file.txt
echo "Common" > dir1/sub/common.txt
echo "Common" > dir2/sub/common.txt

echo "=== Recursive diff of directories ==="
diff -r dir1 dir2

echo -e "\\n=== Recursive diff with brief summary (-q) ==="
diff -qr dir1 dir2

# Cleanup
rm -rf dir1 dir2`,R=`#!/bin/bash
# diff_practical.sh - Real-world use cases
# 1. Compare two sorted reports
echo "=== 1. Report comparison ==="
cat > report1.csv <<EOF
Name,Score
Swadeep,85
Tuhina,92
EOF
cat > report2.csv <<EOF
Name,Score
Tuhina,92
Swadeep,86
EOF
echo "Lines only in report1:"
diff report1.csv report2.csv | grep '^<' | cut -c3-
echo "Lines only in report2:"
diff report1.csv report2.csv | grep '^>' | cut -c3-

# 2. Checking if config file changed
echo -e "\\n=== 2. Detecting config changes (exit status) ==="
cp report1.csv config1.txt
cp config1.txt config2.txt
echo "extra line" >> config2.txt
if diff -q config1.txt config2.txt >/dev/null; then
    echo "Configs are identical"
else
    echo "Configs differ"
fi

# 3. Using diff to find missing entries in one file compared to another
echo -e "\\n=== 3. Find lines in fileA not in fileB ==="
cat > fileA.txt <<EOF
apple
banana
cherry
date
EOF
cat > fileB.txt <<EOF
apple
cherry
EOF
# diff --new-line-format='' --old-line-format='%L' fileA.txt fileB.txt 2>/dev/null
# Simpler: comm -23 <(sort fileA.txt) <(sort fileB.txt)
comm -23 <(sort fileA.txt) <(sort fileB.txt) | sed 's/^/Missing: /'

# Cleanup
rm report1.csv report2.csv config1.txt config2.txt fileA.txt fileB.txt`,Y=[{question:"What does `diff file1 file2` output by default?",shortAnswer:"Normal diff format: lines with `a` (add), `c` (change), `d` (delete).",explanation:"Output shows line numbers and the differing lines prefixed by `<` (file1) and `>` (file2).",hint:"Use `-c` or `-u` for more readable formats.",level:"basic",codeExample:"diff old.txt new.txt"},{question:"What is the exit status of diff when files are identical?",shortAnswer:"0",explanation:"Exit 0: no differences. Exit 1: differences found. Exit >1: error.",hint:"Useful in scripts to check if files changed.",level:"basic",codeExample:"if diff -q a b; then echo 'same'; fi"},{question:"How to get a unified diff (standard for patches)?",shortAnswer:"`diff -u file1 file2`.",explanation:"Unified diff shows context and uses `-` and `+` markers.",hint:"Git uses unified diff format.",level:"basic",codeExample:"diff -u version1.c version2.c > patch.diff"},{question:"What is the difference between `-c` and `-u`?",shortAnswer:"`-c` (context) shows more context lines with `!` for changed; `-u` (unified) is more compact.",explanation:"Both show before/after context, but unified is preferred for patches.",hint:"Use `-u` for version control.",level:"intermediate",codeExample:"diff -c a b; diff -u a b"},{question:"How to compare two files side by side?",shortAnswer:"`diff -y file1 file2`.",explanation:"Displays two columns; `|` indicates different, `<` only in left, `>` only in right.",hint:"Use `--width` to adjust column width.",level:"basic",codeExample:"diff -y left.txt right.txt"},{question:"How to ignore case differences when comparing?",shortAnswer:"`diff -i file1 file2`.",explanation:"Treats lower and upper case as equivalent.",hint:"Useful for comparing configuration files.",level:"intermediate",codeExample:"diff -i file1 file2"},{question:"How to ignore whitespace differences (spaces, tabs)?",shortAnswer:"`diff -w` (ignore all whitespace) or `-b` (ignore changes in amount of whitespace).",explanation:"`-w` treats spaces, tabs as equal; `-b` ignores changes in number of spaces (but not addition/removal).",hint:"Use `-w` for documents with different formatting.",level:"advanced",codeExample:"diff -w formatted1.txt formatted2.txt"},{question:"How to create a patch file from diff output?",shortAnswer:"Redirect diff output: `diff -u old new > patch.diff`.",explanation:"Unified diff format is patch‑compatible.",hint:"Apply with `patch < patch.diff`.",level:"basic",codeExample:"diff -u script.sh script_new.sh > patch.diff"},{question:"How to apply a patch to a file?",shortAnswer:"`patch originalfile < patchfile`.",explanation:"Original file is modified according to the patch.",hint:"Use `-p0` or `-p1` to strip path prefixes.",level:"intermediate",codeExample:"patch file.txt < changes.diff"},{question:"How to reverse a patch (undo changes)?",shortAnswer:"`patch -R original < patchfile`.",explanation:"`-R` reverses the patch.",hint:"Also `patch --reverse`.",level:"advanced",codeExample:"patch -R file.txt < changes.diff"},{question:"How to compare directories recursively?",shortAnswer:"`diff -r dir1 dir2`.",explanation:"Recursively compares files in subdirectories.",hint:"Use `-q` for brief summary.",level:"intermediate",codeExample:"diff -r project_old project_new"},{question:"How to exclude certain files in directory comparison?",shortAnswer:"`diff -r -x '*.log' dir1 dir2`.",explanation:"`-x` excludes files matching pattern.",hint:"Can be used multiple times.",level:"advanced",codeExample:"diff -r -x '*.tmp' -x '*.bak' dir1 dir2"},{question:"What does `diff -q file1 file2` do?",shortAnswer:"Only reports whether files differ, not the differences.",explanation:"`-q` (quiet) exits 0 if identical, 1 if different.",hint:"Fast check for scripts.",level:"basic",codeExample:"diff -q config1 config2 && echo 'same'"},{question:"How to show only lines that are in file1 but not in file2?",shortAnswer:"`diff file1 file2 | grep '^<' | cut -c3-`.",explanation:"Lines from first file start with `<`.",hint:"`comm -23` is another method.",level:"advanced",codeExample:"diff --old-line-format='%L' --new-line-format='' file1 file2"},{question:"How to ignore blank lines in diff?",shortAnswer:"`diff -B file1 file2`.",explanation:"Ignores insertion or deletion of empty lines.",hint:"Combine with `-w` for strict content comparison.",level:"advanced",codeExample:"diff -B no_blank.txt with_blank.txt"},{question:"What is the meaning of `3c3` in normal diff output?",shortAnswer:"Line 3 changed; line 3 in both files.",explanation:"`c` means change. Format: `line_range_a command line_range_b`.",hint:"`a` add, `d` delete, `c` change.",level:"basic",codeExample:"# part of diff output"},{question:"How to get colored diff output?",shortAnswer:"`diff --color=always file1 file2`.",explanation:"GNU diff supports color highlighting.",hint:"Set alias: `alias diff='diff --color=auto'`.",level:"intermediate",codeExample:"diff --color=always a b"},{question:"Can diff compare binary files? What happens?",shortAnswer:"By default says `Binary files differ`. Use `-a` to treat as text.",explanation:"For binary comparison, use `cmp` or `diff -a`.",hint:"`-a` forces text mode, may produce garbage.",level:"advanced",codeExample:"diff -a binary1 binary2"},{question:"What does `diff --unchanged-line-format` do?",shortAnswer:"Controls formatting of unchanged lines; rarely used.",explanation:"Advanced feature to customise diff output.",hint:"Useful for generating machine‑readable diffs.",level:"expert",codeExample:"# Advanced scripting"},{question:"How to diff two files but ignore certain regex patterns (e.g., timestamps)?",shortAnswer:"Pre‑process with `sed` or `grep -v` before diff: `diff <(sed 's/[0-9]\\+/XXX/g' file1) <(sed 's/[0-9]\\+/XXX/g' file2)`",explanation:"Process substitution removes patterns before comparison.",hint:"Use `--ignore-matching-lines` (GNU) if available.",level:"expert",codeExample:"diff -I '^Date:' file1 file2  # GNU diff"},{question:"How to compare two CSV files but ignore the order of rows?",shortAnswer:"Sort both first: `diff <(sort file1.csv) <(sort file2.csv)`.",explanation:"Sorting normalises row order before comparison.",hint:"Use `-t, -k` for proper CSV sorting.",level:"advanced",codeExample:"diff <(sort data1.csv) <(sort data2.csv)"},{question:"What is the difference between `diff -u` and `git diff`?",shortAnswer:"Git diff uses unified diff format with additional metadata.",explanation:"Git diff includes mode changes, rename detection, etc.",hint:"Both are readable by `patch`.",level:"basic",codeExample:"git diff > changes.patch"},{question:"How to see only the names of files that differ in two directories?",shortAnswer:"`diff -qr dir1 dir2`.",explanation:"`-q` suppresses per‑file diff output, `-r` recurses.",hint:"Useful to list changed files.",level:"intermediate",codeExample:"diff -qr backup1 backup2"},{question:"What does `diff -w` do with files that have different line endings (CRLF vs LF)?",shortAnswer:"It ignores differences in spaces/tabs, but not newline characters. Use `-b` or `--strip-trailing-cr`.",explanation:"For line ending differences, convert both to same format first.",hint:"`dos2unix file` before diff.",level:"advanced",codeExample:"diff -w <(dos2unix -c mac file1) <(dos2unix -c mac file2)"},{question:"How to display line numbers in diff output?",shortAnswer:"Use `-n` (rcs) or `-c`/`-u` already include line numbers.",explanation:"Normal diff shows line numbers in headers.",hint:"Unified diff shows line numbers per hunk.",level:"basic",codeExample:"diff -u file1 file2"},{question:"What is the `--new-file` option in diff?",shortAnswer:"Treat absent files as empty (for dir comparison).",explanation:"When comparing directories, missing files are treated as empty, showing all content as added.",hint:"Useful to show full new file.",level:"advanced",codeExample:"diff -r --new-file dir1 dir2"},{question:"How to diff two files and output only the differences (no context)?",shortAnswer:"`diff --unchanged-line-format='' --old-line-format='- %L' --new-line-format='+ %L' file1 file2`.",explanation:"Custom format suppresses unchanged lines.",hint:"Complex; usually `diff -u` is sufficient.",level:"expert",codeExample:"# Not common"},{question:"What is the purpose of `--label` in diff?",shortAnswer:"Assigns custom labels to files instead of filenames.",explanation:"Used in patch headers to control naming.",hint:"`diff -u --label 'version1' --label 'version2' old new`.",level:"advanced",codeExample:"diff -u --label 'old' --label 'new' file1 file2"},{question:"How to compare two files ignoring leading spaces?",shortAnswer:"`diff -b file1 file2`.",explanation:"`-b` ignores changes in amount of white space.",hint:"`-w` is stronger, ignoring all whitespace.",level:"intermediate",codeExample:"diff -b file1 file2"},{question:"What does `diff -a` do when comparing text files?",shortAnswer:"Treats files as text even if they contain binary data.",explanation:"Forces text mode, useful for files that diff guesses are binary.",hint:"Use with caution: output may be messy.",level:"advanced",codeExample:"diff -a binary_like.txt file.txt"}],m=({fileModule:i,title:r,highlightLines:s=[]})=>{const[o,t]=l.useState(!1),n=()=>{navigator.clipboard.writeText(i),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:r}),e.jsx("button",{onClick:n,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:o?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:i.split(`
`).map((c,a)=>e.jsx("div",{className:d(s.includes(a+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:c},a))})})]})},$=({title:i,questions:r})=>{const[s,o]=l.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:i}),e.jsx("div",{className:"space-y-4",children:r.map((t,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>o(s===n?null:n),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:d("w-5 h-5 transition-transform duration-300",s===n&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===n&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},n))})]})},V=()=>{const r=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"280",viewBox:"0 0 600 280",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"280",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File A:"}),e.jsx("rect",{x:"30",y:"55",width:"200",height:"130",rx:"6",fill:"#e0e7ff",className:"dark:fill-indigo-900/30"}),e.jsx("text",{x:"40",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Hello world"}),e.jsx("text",{x:"40",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Unix is powerful"}),e.jsx("text",{x:"40",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Linux is great"}),e.jsx("text",{x:"40",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Open source"}),e.jsx("text",{x:"40",y:"155",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"Community driven"}),e.jsx("text",{x:"370",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File B:"}),e.jsx("rect",{x:"370",y:"55",width:"200",height:"130",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/30"}),e.jsx("text",{x:"380",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Hello world"}),e.jsx("text",{x:"380",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Unix is powerful"}),e.jsx("text",{x:"380",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Linux is awesome"}),e.jsx("text",{x:"380",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"Community driven"}),e.jsx("line",{x1:"240",y1:"75",x2:"360",y2:"75",stroke:"#cbd5e1",strokeWidth:"1"}),e.jsx("line",{x1:"240",y1:"95",x2:"360",y2:"95",stroke:"#cbd5e1",strokeWidth:"1"}),e.jsx("line",{x1:"240",y1:"115",x2:"360",y2:"115",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;8",dur:"0.8s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"240",y1:"135",x2:"360",y2:"135",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;8",dur:"0.8s",begin:"0.2s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"240",y1:"155",x2:"360",y2:"155",stroke:"#cbd5e1",strokeWidth:"1"}),e.jsx("text",{x:"260",y:"115",fontSize:"18",fill:"#ef4444",textAnchor:"middle",children:"-"}),e.jsx("text",{x:"340",y:"115",fontSize:"18",fill:"#ef4444",textAnchor:"middle",children:"+"}),e.jsx("text",{x:"300",y:"135",fontSize:"12",fill:"#ef4444",textAnchor:"middle",children:"(changed line)"}),e.jsx("text",{x:"300",y:"210",fontSize:"13",fill:"#f59e0b",textAnchor:"middle",children:"diff fileA fileB"})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400",children:"Comparing Files Line by Line using diff"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `diff` – find differences between files, generate patches, review code changes, and understand various output formats."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 diff Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff [OPTION]... FILE1 FILE2"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"# Default output (normal format)"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff file1.txt file2.txt"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"# Context format (-c)"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff -c file1.txt file2.txt"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"# Unified format (-u) – standard for patches"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff -u file1.txt file2.txt"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"# Side‑by‑side comparison (-y)"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff -y file1.txt file2.txt"}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"# Ignore whitespace, case, etc."}),e.jsx("code",{className:"text-indigo-600 dark:text-indigo-400",children:"diff -iw file1.txt file2.txt"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Exit 0 if files identical, 1 if different, ",">","1 on error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To compare text files, identify added/removed/changed lines, create patches, review code changes, and verify file integrity."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 Understanding diff Output"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Normal format (default):"})," Uses letters `a` (add), `d` (delete), `c` (change) with line numbers and the actual lines prefixed by `<` (from first file) and `>` (from second file)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Context format (`-c`):"})," Shows lines from both files around each change, with `!` for changed, `+` for added, `-` for removed. Includes a header with file timestamps."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Unified format (`-u`):"})," More compact, showing changed lines with `-` (removed) and `+` (added). Preferred for patches and version control (git uses unified diff)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Side‑by‑side (`-y`):"})," Displays files in two columns; marks differences with `|`, `<`, `>`."]}),e.jsx("div",{className:"mt-4 p-4 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg border-l-4 border-indigo-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Shyamnagar IT Park:"})," Two programmers work on the same script. After merging, they run `diff -u version1.sh version2.sh` to see changes, then apply the patch with `patch`. Teachers at Barrackpore use `diff` to compare student assignment submissions for plagiarism detection."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: diff in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:H,title:"📄 Basic diff (normal format)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:T,title:"📊 Context diff (-c)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:D,title:"📋 Unified diff (-u)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:B,title:"🖥️ Side‑by‑side (-y)",highlightLines:[14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:M,title:"🔡 Ignore case (-i)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:W,title:"␡ Ignore whitespace (-w, -b, -B)",highlightLines:[14,18,22]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:z,title:"📌 Creating & applying patches",highlightLines:[14,20,26]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:P,title:"📁 Recursive diff (-r) for directories",highlightLines:[12,18]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(m,{fileModule:R,title:"🧪 Practical: Comparing configs, code versions, reports",highlightLines:[14,22,30,38]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsx("li",{children:e.jsx("strong",{children:"Use `-u` for human‑readable diffs and patches."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Quick check if files differ:"})," `diff -q file1 file2` (only reports whether they differ)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignore all whitespace:"})," `diff -w` (great for comparing formatted documents)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Exclude certain files in directories:"}),' `diff -r -x "*.log" dir1 dir2`.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Colorized diff:"})," `diff --color=always file1 file2` (GNU diff)."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing `<` and `>`:"})," `<` lines are from first file, `>` from second."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using `-w` when whitespace differences are irrelevant:"})," May report false positives."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming diff works for binary files:"})," For binary, use `cmp` or `diff -a` (treat as text)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Patch application order:"})," Patches must be applied to the original file; use `patch < patchfile` carefully."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Use unified diff (`-u`) for version control and code reviews."}),e.jsx("p",{children:"✔️ Test patches on a copy before applying to original files."}),e.jsx("p",{children:"✔️ Use `--ignore-blank-lines` (`-B`) to ignore empty lines when appropriate."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ For directory comparisons, use `-r` and `-x` to exclude irrelevant files."}),e.jsx("p",{children:"✔️ Combine with `grep` to filter differences: `diff file1 file2 | grep '^>'`."}),e.jsx("p",{children:"✔️ Store patches with `.patch` or `.diff` extension for clarity."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can run basic diff and interpret normal output (`a`,`d`,`c`)."}),e.jsx("li",{children:"☐ I can use context diff (`-c`) and unified diff (`-u`)."}),e.jsx("li",{children:"☐ I can view side‑by‑side differences (`-y`)."}),e.jsx("li",{children:"☐ I can ignore case (`-i`) and whitespace (`-w`, `-b`)."}),e.jsx("li",{children:"☐ I can create a patch and apply it with `patch`."}),e.jsx("li",{children:"☐ I can compare directories recursively (`-r`)."}),e.jsx("li",{children:"☐ I know that exit status tells if files differ."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:"You have two configuration files from different servers. They have the same lines but in different order. How do diff behave? Would -y help? How can you see only lines that are present in one file but not the other? (Hint: diff -u and then filter lines starting with  or "-"). Try also diff --unchanged-line-format='' --old-line-format='- %L' --new-line-format='+ %L' file1 file2."})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-indigo-700 dark:text-indigo-300",children:["Sukanta Hui — Master Educator (since 1998, ",r," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for diff Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Naihati, I give students two nearly identical Python scripts – one with a bug. They use `diff -u` to spot the difference, which is much faster than manual proofreading."'}),e.jsx("li",{children:"Demonstrate that `diff` is the foundation of version control systems like Git. Show how `git diff` mirrors `diff -u`."}),e.jsx("li",{children:"Classroom exercise: Provide two versions of a students' attendance list (role numbers in different orders) and ask students to find who joined and who left using `diff`."}),e.jsx("li",{children:"Emphasise exit status: using `diff -q` in shell scripts to detect changes."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"`diff` is the detective of the Unix world – it finds every single change no matter how subtle." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx($,{title:"❓ diff Command – 30 Expert FAQs",questions:Y})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 7: Comparing Files with diff – Spot Every Difference"})]})]})},ge=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),G=`#!/bin/bash
# cmp_basic.sh - Basic byte comparison
echo "Hello World" > file1.txt
echo "Hello World" > file2.txt
echo "Hello Worlx" > file3.txt

echo "=== Identical files ==="
cmp file1.txt file2.txt
echo "Exit status: $?"

echo -e "\\n=== Different files ==="
cmp file1.txt file3.txt
echo "Exit status: $?"

# Cleanup
rm file1.txt file2.txt file3.txt`,K=`#!/bin/bash
# cmp_verbose.sh - Verbose output with -b (show byte values)
echo "Hello World" > A.txt
echo "Hella World" > B.txt  # 'o' vs 'a' at position 5 (1-indexed: H e l l o => byte 5 is 'o')
echo "=== Default cmp (byte and line number) ==="
cmp A.txt B.txt

echo -e "\\n=== Verbose cmp -b (show octal and ASCII of differing bytes) ==="
cmp -b A.txt B.txt

# Compare -i (interactive) not available; but -l lists all differences
echo -e "\\n=== List all differing bytes (-l) ==="
cmp -l A.txt B.txt

# Cleanup
rm A.txt B.txt`,Q=`#!/bin/bash
# cmp_limit_bytes.sh - Limit comparison to N bytes (-n)
echo "ABCDEFGHIJ" > short1.txt
echo "ABCDEFGHIJ" > short2.txt
echo "ABCDEFGHIJ" > short3.txt
echo "XYZ" >> short3.txt  # extra bytes

echo "=== Compare only first 5 bytes (identical) ==="
cmp -n 5 short1.txt short2.txt
echo "Exit: $?"

echo -e "\\n=== Compare only first 5 bytes (identical even if files differ later) ==="
cmp -n 5 short1.txt short3.txt
echo "Exit: $?"

echo -e "\\n=== Compare first 10 bytes (will find difference at byte 11? No -n 10 stops before extra) ==="
cmp -n 10 short1.txt short3.txt
echo "Exit: $?"

# Cleanup
rm short1.txt short2.txt short3.txt`,X=`#!/bin/bash
# cmp_ignore_blanks.sh – cmp has no whitespace ignore; this script demonstrates that difference.
echo "Hello World" > wspace.txt
echo "Hello   World" > wspace2.txt

echo "=== cmp cannot ignore whitespace; byte 7 differs (space vs two spaces) ==="
cmp wspace.txt wspace2.txt
echo "Exit: $?"

echo -e "\\n=== For whitespace‑insensitive compare, use diff -w ==="
diff -w wspace.txt wspace2.txt
echo "Diff exit: $?"

# Cleanup
rm wspace.txt wspace2.txt`,J=`#!/bin/bash
# cmp_binary.sh - Binary file comparison
# Create two small binary files (using dd)
dd if=/dev/zero of=bin1.bin bs=1 count=16 2>/dev/null
dd if=/dev/zero of=bin2.bin bs=1 count=16 2>/dev/null
# Modify bin2.bin at offset 8
printf '\\x01' | dd of=bin2.bin bs=1 seek=8 count=1 conv=notrunc 2>/dev/null

echo "=== Compare binary files ==="
cmp bin1.bin bin2.bin

echo -e "\\n=== Verbose binary diff (-b) shows octal values ==="
cmp -b bin1.bin bin2.bin

echo -e "\\n=== List all differing bytes (-l) ==="
cmp -l bin1.bin bin2.bin

# Cleanup
rm bin1.bin bin2.bin`,Z=`#!/bin/bash
# cmp_diff_contrast.sh – Compare cmp vs diff on text files
cat > poem1.txt <<EOF
Roses are red
Violets are blue
Sugar is sweet
And so are you
EOF

cat > poem2.txt <<EOF
Roses are red
Violets are blue
And so are you
EOF

echo "=== cmp (binary) on text files ==="
cmp poem1.txt poem2.txt
echo "Exit: $? (differs at byte 47, line 3)"

echo -e "\\n=== diff (line‑oriented) ==="
diff poem1.txt poem2.txt

# Cleanup
rm poem1.txt poem2.txt`,ee=`#!/bin/bash
# cmp_practical.sh – Real‑world integrity and skip offsets
# 1. Check if two files are identical (exit status in script)
echo "=== 1. Integrity check ==="
echo "Content" > original.txt
cp original.txt copy.txt
if cmp -s original.txt copy.txt; then
    echo "Files are identical"
else
    echo "Files differ"
fi
rm original.txt copy.txt

# 2. Compare files with headers to skip
echo -e "\\n=== 2. Skip first 10 bytes of each file ==="
printf "HEADER1234" > header.bin
dd if=/dev/urandom of=content1.bin bs=1 count=50 2>/dev/null
cat header.bin content1.bin > fileA.bin
dd if=/dev/urandom of=content2.bin bs=1 count=50 2>/dev/null
cat header.bin content2.bin > fileB.bin
echo "Compare entire files (headers same, content differs):"
cmp fileA.bin fileB.bin
echo "Compare starting after header (skip 10 bytes each):"
cmp fileA.bin fileB.bin 10 10
echo "Exit status: $? (0 if only content differs? Actually 1 because content differs after skip)"

# 3. Find first differing byte without verbose
echo -e "\\n=== 3. Locate difference in large files (simulate) ==="
dd if=/dev/zero of=big1 bs=1M count=1 2>/dev/null
dd if=/dev/zero of=big2 bs=1M count=1 2>/dev/null
# corrupt big2 at offset 500000
printf '\\x99' | dd of=big2 bs=1 seek=500000 count=1 conv=notrunc 2>/dev/null
cmp big1 big2 | head -1
rm big1 big2

# Cleanup
rm header.bin content1.bin content2.bin fileA.bin fileB.bin`,te=[{question:"What does `cmp file1 file2` output by default?",shortAnswer:"The byte number and line number of the first difference.",explanation:"Output format: `file1 file2 differ: byte XXX, line YY`.",hint:"No output if files are identical.",level:"basic",codeExample:"cmp a.txt b.txt"},{question:"What is the exit status of cmp when files are identical?",shortAnswer:"0",explanation:"Exit 0: same; 1: differ; >1: error.",hint:"Useful in shell scripts.",level:"basic",codeExample:"if cmp -s file1 file2; then echo 'same'; fi"},{question:"How to suppress output and only get exit status?",shortAnswer:"`cmp -s file1 file2`.",explanation:"`-s` (silent) suppresses messages, only return code.",hint:"Use in scripts.",level:"basic",codeExample:"cmp -s file1 file2 || echo 'files differ'"},{question:"How to see the actual differing byte values in octal?",shortAnswer:"`cmp -b file1 file2`.",explanation:"`-b` prints the byte values (octal) and ASCII representation.",hint:"Useful for binary data.",level:"intermediate",codeExample:"cmp -b binary1 binary2"},{question:"How to list all differing bytes (not just first)?",shortAnswer:"`cmp -l file1 file2`.",explanation:"`-l` (verbose) prints byte number and differing byte values for each difference.",hint:"For many differences, output can be large.",level:"advanced",codeExample:"cmp -l file1 file2 | head -10"},{question:"How to limit comparison to first N bytes?",shortAnswer:"`cmp -n N file1 file2`.",explanation:"`-n` stops after comparing N bytes from each file.",hint:"Fast check of headers.",level:"intermediate",codeExample:"cmp -n 1000 boot1.img boot2.img"},{question:"How to skip bytes at the beginning of files?",shortAnswer:"`cmp file1 file2 SKIP1 SKIP2`.",explanation:"SKIP1 and SKIP2 are offsets (in bytes) to start comparison.",hint:"Useful for skipping file headers.",level:"advanced",codeExample:"cmp file1 file2 512 512   # skip first 512 bytes"},{question:"Can cmp compare binary files? If so, how?",shortAnswer:"Yes, cmp works on any file type (binary or text). No special flag needed.",explanation:"Cmp compares byte by byte, not line oriented.",hint:"Better than diff for binaries.",level:"basic",codeExample:"cmp image1.jpg image2.jpg"},{question:"What is the difference between cmp and diff for text files?",shortAnswer:"cmp finds first byte difference; diff shows line‑based changes (adds, removes, context).",explanation:"Cmp is precise and fast, diff is readable.",hint:"Use cmp for exact binary equality, diff for understanding changes.",level:"intermediate",codeExample:"# cmp: byte offset; diff: line changes"},{question:"Why does cmp sometimes report a difference at EOF (end of file)?",shortAnswer:"When one file is longer than the other, cmp sees the extra bytes as differences.",explanation:"It reports the first extra byte (EOF of shorter file).",hint:"Use `-n` to compare only up to shorter length.",level:"advanced",codeExample:"cmp short.txt long.txt   # shows diff at byte length+1"},{question:"How to compare two files but ignore trailing newline differences?",shortAnswer:`Cmp cannot ignore newlines, but you can pre‑process: \`cmp <(printf '%s' "$(cat file1)") <(printf '%s' "$(cat file2)")\`.`,explanation:"Removes trailing newlines before comparison.",hint:"Simpler: use diff -b or -w.",level:"expert",codeExample:"# Complex; use diff for text"},{question:"What does `cmp -i OFFSET` do? (Note: some versions support `--ignore-initial`)",shortAnswer:"Skips the first OFFSET bytes of both files (like positional skip).",explanation:"GNU cmp supports `-i OFFSET` (skip OFFSET bytes).",hint:"Alternative to positional arguments.",level:"advanced",codeExample:"cmp -i 100 file1 file2"},{question:"How to get the byte offset of the first difference without extra text?",shortAnswer:"Use `cmp -l file1 file2 | head -1 | awk '{print $1}'`.",explanation:"Parse `-l` output to extract first byte number.",hint:"Or `cmp -n 1` to force early diff? Not trivial.",level:"expert",codeExample:"cmp -l a b 2>/dev/null | head -1 | cut -d' ' -f1"},{question:"What is the maximum file size cmp can handle?",shortAnswer:"No intrinsic limit; it streams bytes, works with huge files.",explanation:"Memory usage is minimal; can compare terabyte files.",hint:"But linear scan may be slow.",level:"expert",codeExample:"cmp huge1.dat huge2.dat   # works"},{question:"How to compare two files and show differing bytes in hex instead of octal?",shortAnswer:"Cmp only outputs octal by default. Use `cmp -l file1 file2 | awk '{printf \"%8d 0x%02x 0x%02x\\n\", $1, $2, $3}'`.",explanation:"Awk converts decimal to hex.",hint:"Or use `xxd` after locating differences.",level:"expert",codeExample:"# Custom script"},{question:"How to use cmp in a find command to detect changed files?",shortAnswer:"`find . -name '*.bak' -exec cmp -s {} {}.orig \\; -print`.",explanation:"Prints files that differ from their original.",hint:"Combine with `-execdir`.",level:"advanced",codeExample:"find . -name '*.txt' -exec cmp -s {} {}.old \\; -o -print"},{question:"Why does cmp sometimes output 'cmp: EOF on file1'?",shortAnswer:"One file is a prefix of the other; cmp reaches end of shorter file before the other.",explanation:"Indicates that the longer file has extra data after the shorter ends.",hint:"`-n` can limit comparison to the shorter length.",level:"intermediate",codeExample:"# Example: short file is complete prefix"},{question:"How to compare files using cmp but ignore a certain range of bytes (e.g., timestamps at a fixed offset)?",shortAnswer:"Use skip offsets: `cmp file1 file2 0 0` to start at beginning, but cannot skip a middle range. Use `dd` to extract segments.",explanation:"Complex; better to pre‑process with `dd` or `truncate`.",hint:"Not a direct cmp feature.",level:"expert",codeExample:"dd if=file1 bs=1 skip=10 count=100 2>/dev/null | cmp - dd if=file2 bs=1 skip=10 count=100 2>/dev/null"},{question:"Can cmp compare more than two files at once?",shortAnswer:"No, only two files. Use loops or `md5sum` for multiple files.",explanation:"Compare pairwise.",hint:"For many files, checksums are more efficient.",level:"basic",codeExample:"for f in *.bin; do cmp ref.bin $f; done"},{question:"How to make cmp treat files as text and output line numbers correctly when there are binary bytes?",shortAnswer:"Cmp always counts newline bytes to determine line number. Binary bytes that are not newline still advance line number only when newline appears.",explanation:"Line number is based on newline count, not text lines.",hint:"For binary, ignore line number.",level:"intermediate",codeExample:"cmp binary.bin text.txt"},{question:"What is the difference between `cmp -s` and redirecting output to `/dev/null`?",shortAnswer:"`cmp -s` also suppresses error messages (like EOF) and sets exit code correctly. Redirecting stdout may still print errors to stderr.",explanation:"`-s` is cleaner.",hint:"Always use `-s` in scripts.",level:"basic",codeExample:"cmp -s a b || echo 'differ'"},{question:"How to compare two files and output the first differing character (as a symbol)?",shortAnswer:"`cmp -b file1 file2 | awk '{print $5}'` may give the character; but better to use hexdump.",explanation:"Parsing cmp -b output is unreliable.",hint:"Use `cmp -l` and `xxd`.",level:"expert",codeExample:"pos=$(cmp -l a b | head -1 | cut -f1); xxd -s $((pos-1)) -l 1 a"},{question:"Why does cmp report 'cmp: file1: No such file or directory'?",shortAnswer:"File does not exist; check path.",explanation:"Not a cmp feature; shell error.",hint:"Ensure files exist before comparing.",level:"basic",codeExample:"cmp missing.txt existing.txt"},{question:"How to compare two files and return the number of differing bytes (not just first)?",shortAnswer:"`cmp -l file1 file2 | wc -l`.",explanation:"Counts lines equals number of differing bytes.",hint:"Useful for quantifying similarity.",level:"advanced",codeExample:"diff_cnt=$(cmp -l a b 2>/dev/null | wc -l)"},{question:"What does `cmp --help` show?",shortAnswer:"Shows usage summary and available options.",explanation:"Standard for GNU cmp.",hint:"Also `man cmp`.",level:"basic",codeExample:"cmp --help"},{question:"Can cmp be used to compare partitions or block devices? e.g., `/dev/sda1` vs `/dev/sdb1`",shortAnswer:"Yes, but be cautious; cmp reads raw device data.",explanation:"Example: `cmp -n 1M /dev/sda1 /dev/sdb1` compares first 1MB.",hint:"Requires root access for devices.",level:"expert",codeExample:"sudo cmp -n 1048576 /dev/sda1 /dev/sdb1"},{question:"What is the purpose of `--ignore-initial=SKIP1:SKIP2`?",shortAnswer:"Skips SKIP1 bytes from first file, SKIP2 from second file before comparing.",explanation:"GNU extension, similar to positional skip arguments.",hint:"More flexible than plain skip numbers.",level:"advanced",codeExample:"cmp --ignore-initial=100:200 file1 file2"},{question:"How to compare two directories with cmp (recursively)?",shortAnswer:"Cmp cannot directly compare directories; use `find` + `cmp` or `diff -r`.",explanation:"Example: `find dir1 -type f -exec cmp {} dir2/\\{\\} \\;`",hint:"Better to use `diff -r`.",level:"advanced",codeExample:"# Complex"},{question:"Why does `cmp -l` output byte numbers in decimal but values in octal?",shortAnswer:"Historical reasons; octal for byte values is common in Unix.",explanation:"Decimal offset, octal byte values.",hint:"Use `awk` to convert to hex if needed.",level:"intermediate",codeExample:`cmp -l a b | awk '{printf "%d 0x%02x\\n", $1, $2}'`},{question:"How to use cmp to verify a file against a known signature (first few bytes)?",shortAnswer:"`cmp -n 4 file.bin signature.bin`.",explanation:"Check only the first 4 bytes (magic number).",hint:"Common for file type detection.",level:"intermediate",codeExample:"cmp -n 4 file.pdf '%PDF'"}],x=({fileModule:i,title:r,highlightLines:s=[]})=>{const[o,t]=l.useState(!1),n=()=>{navigator.clipboard.writeText(i),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:r}),e.jsx("button",{onClick:n,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:o?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:i.split(`
`).map((c,a)=>e.jsx("div",{className:d(s.includes(a+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:c},a))})})]})},se=({title:i,questions:r})=>{const[s,o]=l.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:i}),e.jsx("div",{className:"space-y-4",children:r.map((t,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>o(s===n?null:n),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:d("w-5 h-5 transition-transform duration-300",s===n&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===n&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},n))})]})},ne=()=>{const r=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"260",viewBox:"0 0 600 260",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"260",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File A:"}),e.jsx("rect",{x:"30",y:"55",width:"250",height:"30",rx:"4",fill:"#e0e7ff",className:"dark:fill-indigo-900/40"}),e.jsx("text",{x:"40",y:"75",fontSize:"14",fontFamily:"monospace",fill:"#4f46e5",children:"H e l l o   W o r l d"}),e.jsx("text",{x:"40",y:"100",fontSize:"10",fill:"#4f46e5",children:"1 2 3 4 5 6 7 8 9 10 11"}),e.jsx("text",{x:"30",y:"140",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File B:"}),e.jsx("rect",{x:"30",y:"155",width:"250",height:"30",rx:"4",fill:"#dcfce7",className:"dark:fill-green-900/40"}),e.jsx("text",{x:"40",y:"175",fontSize:"14",fontFamily:"monospace",fill:"#16a34a",children:"H e l p o   W o r l d"}),e.jsx("text",{x:"40",y:"200",fontSize:"10",fill:"#16a34a",children:"1 2 3 4 5 6 7 8 9 10 11"}),e.jsx("rect",{x:"158",y:"53",width:"18",height:"34",fill:"none",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;6",dur:"0.6s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"158",y:"153",width:"18",height:"34",fill:"none",stroke:"#ef4444",strokeWidth:"2",strokeDasharray:"3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;6",dur:"0.6s",repeatCount:"indefinite"})}),e.jsx("text",{x:"300",y:"100",fontSize:"14",fill:"#ef4444",children:"char 4: 'l' vs 'p'"}),e.jsx("text",{x:"300",y:"180",fontSize:"14",fill:"#ef4444",children:"difference at byte 4"}),e.jsx("rect",{x:"400",y:"35",width:"160",height:"30",rx:"6",fill:"#fef9c3",className:"dark:fill-yellow-900/40"}),e.jsx("text",{x:"480",y:"55",fontSize:"13",fontFamily:"monospace",fill:"#854d0e",textAnchor:"middle",children:"cmp -b A B"})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400",children:"Comparing Files Character by Character using cmp"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `cmp` – binary‑safe, byte‑level file comparison to find the exact position of the first difference."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 cmp Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp [OPTION]... FILE1 [FILE2 [SKIP1 [SKIP2]]]"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"# Basic comparison – prints first differing byte and line"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp file1.txt file2.txt"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"# Verbose: print byte number and differing byte values"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp -b file1.txt file2.txt"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"# Suppress output, only return exit status (-s)"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp -s file1.txt file2.txt"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"# Limit comparison to first N bytes (-n)"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp -n 100 file1.txt file2.txt"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"# Skip bytes at start (2nd and 3rd args)"}),e.jsx("code",{className:"text-pink-600 dark:text-pink-400",children:"cmp file1.txt file2.txt 10 20"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Exit 0 if identical, 1 if different, >1 on error."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To find the exact byte offset where two files differ – crucial for binary file verification, integrity checks, and finding corrupted data."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How cmp Compares"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Byte‑by‑byte (binary) comparison:"})," Unlike `diff` which is line‑oriented, `cmp` compares files at the byte level, making it suitable for binary files (executables, images, archives) as well as text."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Output format:"})," By default, prints the byte number and line number of the first difference: `file1 file2 differ: byte 10, line 2`. The `-b` flag also shows the actual differing byte values (in octal)."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Skipping bytes:"})," You can give skip offsets to start comparison at specific positions – useful for comparing headers or embedded data."]}),e.jsx("div",{className:"mt-4 p-4 bg-pink-50 dark:bg-pink-950/30 rounded-lg border-l-4 border-pink-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Barrackpore College:"})," A student downloaded a large binary file but suspects corruption. He uses `cmp -b original.bin downloaded.bin` to find the first differing byte position. In system administration, `cmp` is used to verify file integrity after backups."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: cmp in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:G,title:"🔍 Basic cmp (byte & line number)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:K,title:"📖 Verbose output (-b, -i)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:Q,title:"⏱️ Limit bytes (-n)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:X,title:"␡ Ignore (no) – cmp has no whitespace ignore",highlightLines:[10,14]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:J,title:"💾 Binary file comparison",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:Z,title:"⚖️ cmp vs diff (contrast)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(x,{fileModule:ee,title:"🧪 Practical: Integrity check, skip offsets, exit status",highlightLines:[12,18,24]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Quiet mode for scripts:"})," `cmp -s file1 file2` (suppress output, just exit status)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Show differing bytes easily:"})," `cmp -b file1 file2` prints byte values (octal) and ASCII."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Skip headers:"})," `cmp file1 file2 100 100` to ignore first 100 bytes of each file."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Compare only first N bytes:"})," `cmp -n 1024 file1 file2` – fast integrity check of headers."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use with `dd` to extract differing block:"})," `dd if=file1 bs=1 skip=OFFSET count=1 2>/dev/null`."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming cmp works line‑by‑line:"})," It's byte‑oriented; newline bytes are just bytes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using `-s` in scripts:"})," cmp prints error message on mismatch; use `-s` to suppress."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing byte offset with line offset:"})," Default output shows byte number (1‑based) and line number (1‑based)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"No options to ignore whitespace or case:"})," Use `diff` for those; cmp is strict."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ For binary integrity checks, use `cmp -s` and test exit status."}),e.jsx("p",{children:"✔️ When comparing large files, limit with `-n` to first few bytes for performance."}),e.jsx("p",{children:"✔️ Use `-b` to see the actual differing byte values (helps diagnose encoding issues)."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ For text, `diff` is usually more informative; use `cmp` when byte precision matters."}),e.jsx("p",{children:"✔️ In scripts, prefer `cmp -s` over checking output strings."}),e.jsx("p",{children:"✔️ Use skip offsets to compare sections of files (e.g., data after headers)."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I can compare two files and get the first differing byte/line."}),e.jsx("li",{children:"☐ I can use `cmp -b` to see the byte values."}),e.jsx("li",{children:"☐ I can suppress output with `cmp -s` for scripting."}),e.jsx("li",{children:"☐ I can limit comparison to N bytes with `-n`."}),e.jsx("li",{children:"☐ I can skip bytes at the beginning of each file."}),e.jsx("li",{children:"☐ I understand that exit status 0 = identical, 1 = different, >1 = error."}),e.jsx("li",{children:"☐ I know when to use `cmp` vs `diff`."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:"You have two 1GB disk images that should be identical except for the first 512 bytes (boot record). How would you use cmp to verify that the rest of the file matches? Explore using skip offsets: cmp -i 512 image1 image2 512. Now suppose you want to find the exact position where they differ, but only if the difference occurs after byte 1000 – can cmp do that? (Hint: skip offsets, then run normally)."})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-pink-700 dark:text-pink-300",children:["Sukanta Hui — Master Educator (since 1998, ",r," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for cmp Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Shyamnagar, I give students two almost identical binary files (one corrupted) and ask them to locate the exact byte offset. They learn `cmp -b` and understand that computers compare at byte level."'}),e.jsx("li",{children:"Emphasise that `cmp` is the tool for binary files, while `diff` is for text."}),e.jsx("li",{children:"Classroom exercise: Create two files with a single byte difference, ask students to find it using `cmp -l` (list all differing bytes)."}),e.jsx("li",{children:"Show `cmp -s` in shell scripts for file change detection."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"`cmp` tells you exactly where things go wrong – byte by byte. It\'s the detective of the file system." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(se,{title:"❓ cmp Command – 30 Expert FAQs",questions:te})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 8: Comparing Files with cmp – Byte‑Level Precision"})]})]})},be=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})),ie=`#!/bin/bash
# comm_basic.sh - Basic comm usage
cat > file1.txt <<EOF
apple
banana
cherry
date
EOF

cat > file2.txt <<EOF
banana
cherry
fig
grape
EOF

echo "=== Original files (unsorted) ==="
echo "File1:"
cat file1.txt
echo "File2:"
cat file2.txt

echo -e "\\n=== Sort files first ==="
sort file1.txt -o file1_sorted.txt
sort file2.txt -o file2_sorted.txt

echo -e "\\n=== comm (three columns) ==="
comm file1_sorted.txt file2_sorted.txt

# Cleanup
rm file1.txt file2.txt file1_sorted.txt file2_sorted.txt`,re=`#!/bin/bash
# comm_suppress_columns.sh - Suppressing columns
cat > setA.txt <<EOF
apple
banana
cherry
EOF
sort setA.txt -o setA_sorted.txt

cat > setB.txt <<EOF
banana
cherry
date
EOF
sort setB.txt -o setB_sorted.txt

echo "=== comm -1 (suppress column 1) ==="
comm -1 setA_sorted.txt setB_sorted.txt

echo -e "\\n=== comm -2 (suppress column 2) ==="
comm -2 setA_sorted.txt setB_sorted.txt

echo -e "\\n=== comm -3 (suppress column 3 – common lines) ==="
comm -3 setA_sorted.txt setB_sorted.txt

echo -e "\\n=== comm -23 (lines only in setA) ==="
comm -23 setA_sorted.txt setB_sorted.txt

echo -e "\\n=== comm -13 (lines only in setB) ==="
comm -13 setA_sorted.txt setB_sorted.txt

echo -e "\\n=== comm -12 (common lines) ==="
comm -12 setA_sorted.txt setB_sorted.txt

# Cleanup
rm setA.txt setB.txt setA_sorted.txt setB_sorted.txt`,oe=`#!/bin/bash
# comm_unsorted_input.sh – Demo of incorrect output when input is not sorted
cat > unsorted1.txt <<EOF
banana
apple
date
EOF

cat > unsorted2.txt <<EOF
apple
cherry
date
EOF

echo "=== Unsorted files (comm may give wrong results) ==="
comm unsorted1.txt unsorted2.txt

echo -e "\\n=== After sorting ==="
sort unsorted1.txt -o sorted1.txt
sort unsorted2.txt -o sorted2.txt
comm sorted1.txt sorted2.txt

# Cleanup
rm unsorted1.txt unsorted2.txt sorted1.txt sorted2.txt`,ae=`#!/bin/bash
# comm_different_delimiters.sh - Using comm with non‑default delimiters via sort
cat > data1.tsv <<EOF
001	apple
002	banana
003	cherry
EOF

cat > data2.tsv <<EOF
002	banana
003	cherry
004	date
EOF

echo "=== We want to compare by first column (tab‑separated) ==="
echo "Extract first column, sort, then comm:"
cut -f1 data1.tsv | sort > col1.txt
cut -f1 data2.tsv | sort > col2.txt

echo "Lines only in data1 (by ID):"
comm -23 col1.txt col2.txt

echo "Lines only in data2 (by ID):"
comm -13 col1.txt col2.txt

# Cleanup
rm data1.tsv data2.tsv col1.txt col2.txt`,le=`#!/bin/bash
# comm_case_insensitive.sh - Case‑insensitive comparison (pre‑process)
cat > mixed1.txt <<EOF
Apple
banana
Cherry
EOF

cat > mixed2.txt <<EOF
apple
BANANA
date
EOF

echo "=== Original comm (case‑sensitive) ==="
sort mixed1.txt -o sorted1.txt
sort mixed2.txt -o sorted2.txt
comm sorted1.txt sorted2.txt

echo -e "\\n=== Case‑insensitive by converting to lowercase ==="
tr '[:upper:]' '[:lower:]' < mixed1.txt | sort > lower1.txt
tr '[:upper:]' '[:lower:]' < mixed2.txt | sort > lower2.txt
comm lower1.txt lower2.txt

# Cleanup
rm mixed1.txt mixed2.txt sorted1.txt sorted2.txt lower1.txt lower2.txt`,de=`#!/bin/bash
# comm_compare_directories.sh - Compare file lists from two directories
mkdir -p dir1 dir2
touch dir1/a.txt dir1/b.txt dir1/c.txt
touch dir2/b.txt dir2/c.txt dir2/d.txt

echo "=== File lists ==="
ls dir1 > list1.txt
ls dir2 > list2.txt

echo "Files only in dir1:"
comm -23 <(sort list1.txt) <(sort list2.txt)

echo "Files only in dir2:"
comm -13 <(sort list1.txt) <(sort list2.txt)

echo "Files common to both:"
comm -12 <(sort list1.txt) <(sort list2.txt)

# Cleanup
rm -rf dir1 dir2 list1.txt list2.txt`,ce=`#!/bin/bash
# comm_practical.sh – Set operations (union, intersection, difference)
cat > old_list.txt <<EOF
Alice
Bob
Charlie
David
EOF

cat > new_list.txt <<EOF
Bob
Charlie
Eve
Frank
EOF

# Sort both
sort old_list.txt -o old_sorted.txt
sort new_list.txt -o new_sorted.txt

echo "=== Set operations using comm ==="
echo "Unsubscribed (in old but not new):"
comm -23 old_sorted.txt new_sorted.txt

echo -e "\\nNew subscribers (in new but not old):"
comm -13 old_sorted.txt new_sorted.txt

echo -e "\\nRemained subscribed (common):"
comm -12 old_sorted.txt new_sorted.txt

# Union (all unique lines) – not directly comm, use sort -u
echo -e "\\nUnion (all unique subscribers):"
sort -u old_sorted.txt new_sorted.txt

# Check if old_list is a subset of new_list
echo -e "\\nIs old list subset of new list?"
if [ -z "$(comm -23 old_sorted.txt new_sorted.txt)" ]; then
    echo "Yes, all old subscribers are in new list."
else
    echo "No, some old subscribers are missing."
fi

# Cleanup
rm old_list.txt new_list.txt old_sorted.txt new_sorted.txt`,me=[{question:"What does `comm file1 file2` output by default?",shortAnswer:"Three columns: lines only in file1, lines only in file2, and lines common to both.",explanation:"Columns separated by tabs. Column 1: only file1; Column 2: only file2; Column 3: both files.",hint:"Files must be sorted.",level:"basic",codeExample:"comm file1.txt file2.txt"},{question:"What happens if input files are not sorted?",shortAnswer:"comm output is undefined/wrong; it may misclassify lines.",explanation:"comm relies on sorted order to compare line by line.",hint:"Always sort before using comm.",level:"basic",codeExample:"# Run sort first: comm <(sort f1) <(sort f2)"},{question:"How to suppress the first column (lines only in first file)?",shortAnswer:"`comm -1 file1 file2`.",explanation:"`-1` hides column 1.",hint:"Combine: `comm -23` = lines only in file1.",level:"basic",codeExample:"comm -1 file1 file2"},{question:"How to get only lines common to both files (intersection)?",shortAnswer:"`comm -12 file1 file2`.",explanation:"Suppress columns 1 and 2, leaving only column 3.",hint:"Equivalent to `grep -Fxf` but faster on sorted files.",level:"intermediate",codeExample:"comm -12 sorted1 sorted2"},{question:"How to get lines that are only in the first file (set difference)?",shortAnswer:"`comm -23 file1 file2`.",explanation:"Suppress columns 2 and 3, leaving column 1.",hint:"Similar to `grep -vxFf file2 file1` but requires sorting.",level:"intermediate",codeExample:"comm -23 file1 file2"},{question:"How to get lines that are only in the second file?",shortAnswer:"`comm -13 file1 file2`.",explanation:"Suppress columns 1 and 3, leaving column 2.",hint:"Output: lines in file2 not in file1.",level:"intermediate",codeExample:"comm -13 file1 file2"},{question:"Can `comm` handle duplicate lines in input files?",shortAnswer:"Yes, but output may include duplicates; often better to `sort -u` first.",explanation:"comm processes each line sequentially, duplicates will appear multiple times in output.",hint:"Use `uniq` before comm if you want set semantics.",level:"advanced",codeExample:"comm <(sort -u f1) <(sort -u f2)"},{question:"How to make `comm` case‑insensitive?",shortAnswer:"Pre‑process files with `tr '[:upper:]' '[:lower:]'` or `sed 's/.*/\\L&/'` (GNU sed).",explanation:"Comm is case‑sensitive by default; convert both files to same case.",hint:"Example: `comm <(tr 'A-Z' 'a-z' < file1 | sort) <(tr 'A-Z' 'a-z' < file2 | sort)`",level:"advanced",codeExample:"# Use process substitution with tr"},{question:"What does `comm -23 <(sort f1) <(sort f2)` do?",shortAnswer:"Shows lines present in f1 but not in f2 (difference), after sorting.",explanation:"Process substitution sorts on the fly without modifying original files.",hint:"Very common pattern.",level:"advanced",codeExample:"comm -23 <(sort file1) <(sort file2)"},{question:"How to get the union of two files (all unique lines) using comm?",shortAnswer:"`comm -3 file1 file2 | sed 's/^\\t//'` then merge columns; simpler: `sort -u file1 file2`.",explanation:"comm -3 suppresses common lines, but outputs column1 and column2; removing the leading tabs can be messy.",hint:"Use `sort -u` for union.",level:"advanced",codeExample:"sort -u file1 file2   # union"},{question:"What is the exit status of `comm` when files are identical?",shortAnswer:"0 (success).",explanation:"comm exits 0 unless error; it doesn't use exit status to indicate differences (unlike diff).",hint:"Check output, not exit code.",level:"basic",codeExample:"if comm -12 file1 file2 >/dev/null; then echo 'common lines exist'; fi"},{question:"How to ignore leading spaces when using comm?",shortAnswer:"Pre‑process with `sed 's/^[[:space:]]*//'` before sorting.",explanation:"Whitespace affects sorting; strip it for comparison.",hint:"Use `sort -b` to ignore leading blanks.",level:"advanced",codeExample:"comm <(sed 's/^ *//' file1 | sort) <(sed 's/^ *//' file2 | sort)"},{question:"Can `comm` compare files with different delimiters (e.g., CSV)?",shortAnswer:"Indirectly: extract the column to compare, then comm on the extracted lists.",explanation:"Comm works on entire lines; use cut/awk to get the key field, then sort and comm.",hint:"Example: `cut -d',' -f1 file1 | sort`",level:"intermediate",codeExample:"comm <(cut -d',' -f1 file1 | sort) <(cut -d',' -f1 file2 | sort)"},{question:"How to find lines that are in file1 but not in file2 using `comm` but ignoring a specific column?",shortAnswer:"Use `awk` or `cut` to extract the relevant part of each line, then comm.",explanation:"Comm compares entire lines; reduce each line to the field you care about.",hint:"Create temporary files with the simplified lines.",level:"expert",codeExample:"awk '{print $2}' file1 | sort > key1; awk '{print $2}' file2 | sort > key2; comm -23 key1 key2"},{question:"What is the difference between `comm -23` and `diff` for showing lines only in first file?",shortAnswer:"`comm -23` shows only the lines themselves; `diff` shows context and line numbers.",explanation:"Diff is for understanding changes, comm is for set operations.",hint:"Use comm when you just need the list of lines.",level:"intermediate",codeExample:"# comm: lines only in file1; diff: '< line' format"},{question:"How to make `comm` treat tabs as delimiters for columns in output?",shortAnswer:"It already does; each column is separated by a tab. You can't change the delimiter.",explanation:"comm's output delimiter is fixed to tab; use `tr` or `sed` to convert to other delimiters.",hint:"Example: `comm file1 file2 | tr '\\t' ','` for CSV.",level:"advanced",codeExample:"comm file1 file2 | sed 's/\\t/|/g'"},{question:"Why does `comm` sometimes output a blank line at the top?",shortAnswer:"If one file has a leading empty line (or starts with tab?), but not typical; usually due to empty lines in input.",explanation:"Empty lines are compared like any other line; they may appear in output.",hint:"Use `grep -v '^$'` to remove empty lines before processing.",level:"intermediate",codeExample:"comm <(grep -v '^$' file1 | sort) <(grep -v '^$' file2 | sort)"},{question:"How to compare two large sorted files with `comm` efficiently?",shortAnswer:"comm is already efficient; it streams through both files in O(n+m) time.",explanation:"No need to load entire files into memory.",hint:"For huge files, avoid sorting on the fly if they are already sorted.",level:"expert",codeExample:"comm already_sorted1 already_sorted2"},{question:"What is the purpose of `--total` option (GNU comm)?",shortAnswer:"Prints a summary line with counts of lines in each column.",explanation:"Shows how many lines are in column1, column2, column3.",hint:"Example: `comm --total file1 file2`.",level:"advanced",codeExample:"comm --total -23 file1 file2   # counts only unique in file1"},{question:"How to use `comm` with standard input? (e.g., `comm - <(sort file2)`)",shortAnswer:"Use `-` as filename for stdin: `sort file1 | comm - <(sort file2)`.",explanation:"The dash reads from stdin as first file.",hint:"Combine with pipes.",level:"advanced",codeExample:"grep 'pattern' file1 | sort | comm -23 - <(sort file2)"},{question:"Can `comm` handle files encoded with UTF‑8 special characters?",shortAnswer:"Yes, comm works on byte level; if sorting is correct, it works.",explanation:"But be careful of locale: use `LC_ALL=C sort` for deterministic order.",hint:"Ensure sort uses same locale as comm.",level:"advanced",codeExample:"LC_ALL=C comm <(LC_ALL=C sort file1) <(LC_ALL=C sort file2)"},{question:"How to find lines that are present in one file but not another, ignoring line order differences (after sorting)?",shortAnswer:"Sort both files first, then `comm -23`.",explanation:"Sorting normalises order; comm shows difference based on content.",hint:"Exactly the purpose of comm.",level:"basic",codeExample:"comm -23 <(sort file1) <(sort file2)"},{question:"What is the difference between `comm` and `diff` for sorted files?",shortAnswer:"`comm` focuses on set membership (columns of lines), `diff` shows changes in context.",explanation:"Comm is for line‑based set operations; diff for editing.",hint:"Use comm when you want 'which lines are common/different'.",level:"intermediate",codeExample:"# comm: columnar; diff: patch format"},{question:"How to check if two sorted files are identical using `comm`?",shortAnswer:"`comm -12 file1 file2` should output all lines; or `comm -23` and `-13` should be empty.",explanation:"If no lines are unique, the files are identical set‑wise (if no duplicates).",hint:"Use `diff -q` for quick check.",level:"basic",codeExample:`if [ -z "$(comm -23 file1 file2)" ] && [ -z "$(comm -13 file1 file2)" ]; then echo 'same'; fi`},{question:"What does the `-i` option do in `comm` (if any)?",shortAnswer:"Standard comm does not have `-i`. Case‑insensitive requires pre‑processing.",explanation:"GNU comm has no case‑insensitive flag.",hint:"Use `tr` or `sed` to convert case.",level:"basic",codeExample:"# Not available"},{question:"How to compare two files but ignore a certain prefix (e.g., line numbers) using comm?",shortAnswer:"Use `sed` to strip the prefix before comparing.",explanation:"Example: `sed 's/^[0-9]\\+ //' file1 | sort > file1_stripped`",hint:"Keep original files intact.",level:"expert",codeExample:"comm <(sed 's/^[0-9]\\+ //' file1 | sort) <(sed 's/^[0-9]\\+ //' file2 | sort)"},{question:"How to find lines that are common in three files using comm?",shortAnswer:"Pairwise: `comm -12 file1 file2 > common12` then `comm -12 common12 file3`.",explanation:"comm works on two files only; chain them.",hint:"Use intermediate temporary files.",level:"advanced",codeExample:"comm -12 f1 f2 | comm -12 - f3"},{question:"What is the memory usage of `comm` on very large files?",shortAnswer:"Low; it only holds one line from each file at a time.",explanation:"Streaming algorithm, O(1) memory.",hint:"Suitable for terabyte sorted files.",level:"expert",codeExample:"comm big1 big2   # efficient"},{question:"How to output only the second column (lines only in file2) without leading tab?",shortAnswer:"Use `comm -13 file1 file2 | sed 's/^\\t//'`.",explanation:"Column 2 output is indented with one tab; remove it.",hint:"Or use `comm -1 -3` (same as `-13`).",level:"intermediate",codeExample:"comm -13 f1 f2 | cut -f2"},{question:"Can `comm` be used to compare two directories by file names?",shortAnswer:"Yes: create sorted lists of filenames, then comm.",explanation:"Example: `comm -23 <(ls dir1 | sort) <(ls dir2 | sort)` to see files only in dir1.",hint:"Use `find` for recursive comparison.",level:"basic",codeExample:"comm -23 <(ls dir1) <(ls dir2)"}],p=({fileModule:i,title:r,highlightLines:s=[]})=>{const[o,t]=l.useState(!1),n=()=>{navigator.clipboard.writeText(i),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsxs("div",{className:"rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",children:[e.jsx("span",{className:"text-sm font-mono font-medium text-gray-700 dark:text-gray-200",children:r}),e.jsx("button",{onClick:n,className:"text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors",children:o?"Copied!":"Copy"})]}),e.jsx("pre",{className:"p-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-900",children:e.jsx("code",{children:i.split(`
`).map((c,a)=>e.jsx("div",{className:d(s.includes(a+1)&&"bg-yellow-200 dark:bg-yellow-900/30"),children:c},a))})})]})},he=({title:i,questions:r})=>{const[s,o]=l.useState(null);return e.jsxs("div",{className:"my-8",children:[e.jsx("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100",children:i}),e.jsx("div",{className:"space-y-4",children:r.map((t,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>o(s===n?null:n),className:"w-full text-left px-6 py-4 font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-center",children:[e.jsx("span",{children:t.question}),e.jsx("svg",{className:d("w-5 h-5 transition-transform duration-300",s===n&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]}),s===n&&e.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 animate-[fadeIn_0.3s_ease-out]",children:[e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Short:"})," ",t.shortAnswer]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-200 mb-2",children:[e.jsx("span",{className:"font-semibold",children:"Explanation:"})," ",t.explanation]}),t.hint&&e.jsxs("p",{className:"text-sm text-indigo-600 dark:text-indigo-400 italic mb-2",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),t.codeExample&&e.jsx("pre",{className:"bg-gray-800 text-gray-100 p-3 rounded text-sm overflow-x-auto mt-2",children:e.jsx("code",{children:t.codeExample})})]})]},n))})]})},fe=()=>{const r=new Date().getFullYear()-1998,s=()=>e.jsx("div",{className:"flex justify-center my-8",children:e.jsxs("svg",{width:"600",height:"260",viewBox:"0 0 600 260",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{width:"600",height:"260",rx:"12",fill:"#f8fafc",className:"dark:fill-gray-800"}),e.jsx("text",{x:"30",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File A (sorted):"}),e.jsx("rect",{x:"30",y:"55",width:"160",height:"100",rx:"6",fill:"#e0e7ff",className:"dark:fill-indigo-900/30"}),e.jsx("text",{x:"40",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"apple"}),e.jsx("text",{x:"40",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"banana"}),e.jsx("text",{x:"40",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"cherry"}),e.jsx("text",{x:"40",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#4f46e5",children:"date"}),e.jsx("text",{x:"230",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"File B (sorted):"}),e.jsx("rect",{x:"230",y:"55",width:"160",height:"100",rx:"6",fill:"#dcfce7",className:"dark:fill-green-900/30"}),e.jsx("text",{x:"240",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"banana"}),e.jsx("text",{x:"240",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"cherry"}),e.jsx("text",{x:"240",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"fig"}),e.jsx("text",{x:"240",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#16a34a",children:"grape"}),e.jsx("text",{x:"430",y:"40",fontSize:"14",fill:"#0f172a",className:"dark:fill-gray-200",children:"comm A B:"}),e.jsx("rect",{x:"430",y:"55",width:"140",height:"100",rx:"6",fill:"#fef9c3",className:"dark:fill-yellow-900/40"}),e.jsx("text",{x:"440",y:"75",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"apple"}),e.jsx("text",{x:"440",y:"95",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"    banana"}),e.jsx("text",{x:"440",y:"115",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"    cherry"}),e.jsx("text",{x:"440",y:"135",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"date"}),e.jsx("text",{x:"440",y:"155",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"        fig"}),e.jsx("text",{x:"440",y:"175",fontSize:"12",fontFamily:"monospace",fill:"#854d0e",children:"        grape"}),e.jsx("text",{x:"500",y:"210",fontSize:"11",fill:"#6b7280",children:"Column 1: only in A"}),e.jsx("text",{x:"500",y:"225",fontSize:"11",fill:"#6b7280",children:"Column 2: only in B"}),e.jsx("text",{x:"500",y:"240",fontSize:"11",fill:"#6b7280",children:"Column 3: common (tab prefixed)"})]})});return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans leading-relaxed transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12",children:[e.jsxs("div",{className:"reveal-section text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400",children:"Comparing Sorted Files Using comm"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Master `comm` – compare two sorted files line by line, showing lines unique to each file or common to both."})]}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.1s"},children:e.jsx(s,{})}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.15s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"📜 comm Command Syntax"}),e.jsxs("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded-lg space-y-2",children:[e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm [OPTION]... FILE1 FILE2"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"# Default: three‑column output"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm file1.txt file2.txt"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"# Suppress column 1 (lines only in FILE1)"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm -1 file1.txt file2.txt"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"# Suppress column 2 (lines only in FILE2)"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm -2 file1.txt file2.txt"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"# Suppress column 3 (common lines)"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm -3 file1.txt file2.txt"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"# Combine suppress options: lines only in FILE1"}),e.jsx("code",{className:"text-blue-600 dark:text-blue-400",children:"comm -23 file1.txt file2.txt"})]}),e.jsxs("p",{className:"mt-4",children:[e.jsx("span",{className:"font-semibold",children:"Return type:"})," Exit 0 unless error; writes three‑column output to stdout."]}),e.jsxs("p",{className:"mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Purpose:"})," To compare two sorted files and identify lines that are unique to each or common – essential for set operations (union, intersection, difference)."]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300",style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-4",children:"🧠 How comm Works"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Sorted input requirement:"})," Both files must be sorted lexicographically (same order as `sort`). Otherwise, comm's output is undefined."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Three‑column output (default):"})," Column 1: lines only in FILE1; Column 2: lines only in FILE2; Column 3: lines common to both. Columns are separated by tabs."]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Suppressing columns:"})," Use `-1`, `-2`, `-3` to suppress respective columns. This allows extracting set differences: `comm -23` = lines in FILE1 but not FILE2; `comm -13` = lines in FILE2 but not FILE1; `comm -12` = common lines."]}),e.jsx("div",{className:"mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border-l-4 border-blue-500",children:e.jsxs("p",{className:"text-sm",children:[e.jsx("strong",{children:"Real‑world at Shyamnagar IT Park:"})," Two system administrators maintain lists of allowed IPs. They want to find IPs present in the first list but missing in the second. After sorting both files, they use `comm -23 allowed_old.txt allowed_new.txt`. Teachers at Barrackpore use `comm` to compare student attendance lists across two months."]})})]}),e.jsxs("div",{className:"reveal-section space-y-6",style:{animationDelay:"0.25s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Live Examples: comm in Action"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5",children:[e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:ie,title:"📄 Basic comm (three columns)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:re,title:"🔇 Suppressing columns (-1, -2, -3)",highlightLines:[12,16,20]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:oe,title:"⚠️ Unsorted input (incorrect output)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:ae,title:"📑 Different delimiters (using sort -t $'\\\\t')",highlightLines:[14,18]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:le,title:"🔠 Case‑insensitive comparison (pre‑process with tr)",highlightLines:[12,16]})}),e.jsx("div",{className:"hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:de,title:"📁 Comparing directories (generate file lists)",highlightLines:[14,20]})}),e.jsx("div",{className:"md:col-span-2 hover:scale-[1.01] transition-transform duration-300",children:e.jsx(p,{fileModule:ce,title:"🧪 Practical: Set operations (union, intersection, difference)",highlightLines:[14,22,30]})})]})]}),e.jsxs("div",{className:"reveal-section grid grid-cols-1 md:grid-cols-2 gap-6",style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"💎 Pro Tips & Tricks"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Set difference:"})," `comm -23 file1 file2` → lines in file1 not in file2."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Intersection (common lines):"})," `comm -12 file1 file2` (suppress cols 1&2)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Union (all lines, no duplicates):"})," `comm -3 file1 file2 | sed 's/^\\\\t//'` (needs cleanup)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Sort without affecting original:"})," `comm -23 <(sort file1) <(sort file2)`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignore leading whitespace:"})," Pre‑process with `sed 's/^[[:space:]]*//'` before sorting."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-5 rounded-xl hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold flex items-center gap-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-200",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using unsorted input:"})," comm will produce misleading output; always sort first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Locale differences:"})," Sorting order may differ between locales; use `LC_ALL=C` for consistent ASCII order."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Trailing whitespace:"})," Spaces change sorting; use `sort -b` or pre‑process."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Case sensitivity:"})," comm is case‑sensitive; pre‑process with `tr '[:upper:]' '[:lower:]'` if needed."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Column confusion:"})," Remember column order: 1=only in file1, 2=only in file2, 3=both."]})]})]})]}),e.jsxs("div",{className:"reveal-section bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6",style:{animationDelay:"0.35s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-3",children:"✅ Best Practices"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-between",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Always sort both files before using comm (or use process substitution)."}),e.jsx("p",{children:"✔️ Use `LC_ALL=C` for portable sorting across systems."}),e.jsx("p",{children:"✔️ For large files, sort in‑place or use temporary sorted copies."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:"✔️ Combine with `uniq` if files contain duplicate lines (comm expects unique? It can handle duplicates but output becomes more complex)."}),e.jsx("p",{children:"✔️ Use `comm -12` to find common lines efficiently."}),e.jsx("p",{children:"✔️ For checking if a file is subset of another: `comm -23 file1 file2 | wc -l`."})]})]}),e.jsxs("div",{className:"mt-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"📝 Mini Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2",children:[e.jsx("li",{children:"☐ I understand that input must be sorted."}),e.jsx("li",{children:"☐ I can read three‑column comm output."}),e.jsx("li",{children:"☐ I can suppress columns with `-1`, `-2`, `-3`."}),e.jsx("li",{children:"☐ I can find lines only in file1 (`comm -23`)."}),e.jsx("li",{children:"☐ I can find common lines (`comm -12`)."}),e.jsx("li",{children:"☐ I can sort files with `sort` before using comm."}),e.jsx("li",{children:"☐ I know how to handle case‑insensitivity and whitespace."})]})]})]}),e.jsxs("div",{className:"reveal-section bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-5 rounded-r-xl",style:{animationDelay:"0.4s"},children:[e.jsx("h3",{className:"text-lg font-bold flex items-center gap-2",children:"💭 Think About…"}),e.jsx("p",{className:"mt-1",children:"You have two lists of email subscribers (old_list.txt, new_list.txt). You need to find: (a) who unsubscribed (in old but not in new), (b) who newly subscribed (in new but not in old), (c) who remained subscribed (common). How would you use comm if both files are sorted? What if the files contain duplicates? Explore comm -23 and comm -13."})]}),e.jsx("div",{className:"reveal-section rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-6 border border-gray-300 dark:border-gray-600 hover:shadow-xl transition-all duration-300 cursor-pointer",style:{animationDelay:"0.45s"},children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsxs("p",{className:"font-medium text-blue-700 dark:text-blue-300",children:["Sukanta Hui — Master Educator (since 1998, ",r," years of experience)"]}),e.jsxs("p",{className:"mt-2 text-gray-700 dark:text-gray-200",children:[e.jsx("strong",{children:"Expertise:"})," Programming Language, RDBMS, Operating System, Web Development | ",e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in | 📞 7003756860"]}),e.jsxs("div",{className:"mt-3 bg-white/60 dark:bg-black/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"🎓 Teacher's Advice for comm Command:"})}),e.jsxs("ul",{className:"list-disc ml-5 mt-1 space-y-1",children:[e.jsx("li",{children:'"At Ichapur, I ask students to compare two roll number lists to find absentees. `comm -23` is their new best friend."'}),e.jsx("li",{children:"Emphasise that `comm` is like a Venn diagram in text – three sets."}),e.jsx("li",{children:"Classroom exercise: given two sorted files of student names, use `comm` to find who is in both classes (intersection) and who is only in the first class (difference)."}),e.jsx("li",{children:"Show the necessity of sorting by manually unsorting and seeing garbage output."})]}),e.jsx("p",{className:"mt-2 italic text-sm",children:'"`comm` is the set theory of the command line – master it to master data comparison." — Sukanta Sir'})]})]})]})}),e.jsx("div",{className:"reveal-section",style:{animationDelay:"0.5s"},children:e.jsx(he,{title:"❓ comm Command – 30 Expert FAQs",questions:me})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-6 border-t border-gray-200 dark:border-gray-800",children:"Topic 9: Comparing Sorted Files Using comm – Set Operations at the Command Line"})]})]})},ye=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"}));export{pe as T,ue as a,ge as b,be as c,ye as d};
