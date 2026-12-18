import{b as h,j as e,a9 as o}from"./vendor-react-core-ChRuzK86.js";import{S as r}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const p=`# topic10_files/quoting_basic.sh\r
#!/bin/bash\r
# Basic quoting examples\r
\r
echo "=== Single Quotes (Literal) ==="\r
echo 'Hello $USER, today is $(date)'\r
echo 'Special chars: * ? [ ] { } $ \\ \`'\r
\r
echo -e "\\n=== Double Quotes (Interpreted) ==="\r
echo "Hello $USER, today is $(date +%F)"\r
echo "Special chars in double quotes: * ? [ ] { }"\r
\r
echo -e "\\n=== No Quotes (Shell Expands) ==="\r
echo Hello $USER, today is $(date +%F)\r
# Warning: This can cause problems with spaces or globs!\r
\r
echo -e "\\n=== Backslash Escape ==="\r
echo "Dollar sign: \\$HOME"\r
echo "Quote in double quotes: She said \\"Hello\\""\r
echo 'Single quote in single quotes: It'\\''s raining'`,u=`# topic10_files/quoting_variables.sh\r
#!/bin/bash\r
# Variables in different quoting contexts\r
\r
USER="Swadeep"\r
HOME="/home/students/swadeep"\r
FILES="file1 file2 file3"\r
\r
echo "=== Variable Expansion Examples ==="\r
\r
echo -e "\\n1. No quotes (DANGER - word splitting):"\r
echo $FILES  # Expands to three separate arguments\r
\r
echo -e "\\n2. Double quotes (SAFE - preserves as single string):"\r
echo "$FILES"  # Preserves as "file1 file2 file3"\r
\r
echo -e "\\n3. Single quotes (LITERAL - no expansion):"\r
echo '$FILES'  # Prints literal text: $FILES\r
\r
echo -e "\\n4. Mixed quoting:"\r
echo "User: '$USER', Home: \\"$HOME\\""\r
\r
echo -e "\\n5. Empty variable test:"\r
EMPTY=""\r
echo "Unquoted empty: $EMPTY"  # Shows nothing\r
echo "Quoted empty: '$EMPTY'"  # Shows empty quotes`,b=`# topic10_files/quoting_special_chars.sh\r
#!/bin/bash\r
# Special character handling with quotes\r
\r
echo "=== Globbing (Filename Expansion) ==="\r
\r
# Create test files\r
touch file1.txt file2.txt file3.txt "file with spaces.txt"\r
\r
echo -e "\\n1. No quotes (globbing happens):"\r
echo *.txt  # Expands to matching files\r
\r
echo -e "\\n2. Double quotes (no globbing):"\r
echo "*.txt"  # Literal *.txt\r
\r
echo -e "\\n3. Single quotes (no globbing):"\r
echo '*.txt'  # Literal *.txt\r
\r
echo -e "\\n4. Files with spaces (REQUIRES quotes):"\r
ls "file with spaces.txt"  # Works\r
# ls file with spaces.txt   # Would fail - 3 arguments!\r
\r
echo -e "\\n=== Other Special Characters ==="\r
\r
echo -e "\\n5. Pipe character:"\r
echo 'ls | grep txt'  # Literal - won't pipe\r
echo "ls | grep txt"  # Also literal in echo\r
# To execute pipe: eval "ls | grep txt"  # But be careful!\r
\r
echo -e "\\n6. Redirects:"\r
echo 'echo test > file.txt'  # Literal\r
# echo test > file.txt       # Actually creates file\r
\r
echo -e "\\n7. Semicolon (command separator):"\r
echo 'echo one; echo two'    # Literal\r
# echo one; echo two         # Executes two commands\r
\r
# Cleanup\r
rm -f file1.txt file2.txt file3.txt "file with spaces.txt"`,f=`# topic10_files/quoting_command_sub.sh\r
#!/bin/bash\r
# Command substitution in quotes\r
\r
echo "=== Command Substitution with Quotes ==="\r
\r
echo -e "\\n1. Double quotes with command substitution:"\r
echo "Today is: $(date +%A)"\r
echo "You are: $(whoami)@$(hostname)"\r
echo "Files: $(ls -1 | wc -l) in $(pwd)"\r
\r
echo -e "\\n2. Single quotes (no substitution):"\r
echo 'Today is: $(date +%A)'\r
echo 'You are: $(whoami)@$(hostname)'\r
\r
echo -e "\\n3. Nested quotes with command substitution:"\r
echo "User '$(whoami)' has home at \\"$(echo ~)\\""\r
\r
echo -e "\\n4. Command substitution in variable assignment:"\r
SERVER="$(hostname -s)"\r
UPTIME="$(uptime -p)"\r
echo "Server $SERVER has been up for $UPTIME"\r
\r
echo -e "\\n5. Quoting the result of command substitution:"\r
FILE_COUNT="$(ls -1 | wc -l)"\r
echo "File count: \\"$FILE_COUNT\\""  # Quotes around variable\r
\r
echo -e "\\n6. When NOT to quote command substitution:"\r
# For arithmetic, don't quote the $(( ))\r
RESULT=$(( $(date +%d) + 10 ))\r
echo "Ten days from now: day $RESULT"`,j=`# topic10_files/quoting_nested.sh\r
#!/bin/bash\r
# Nested quotes and complex cases\r
\r
echo "=== Nested Quotes (Complex Cases) ==="\r
\r
echo -e "\\n1. Double quotes inside single quotes:"\r
echo 'The message was: "Hello World"'\r
\r
echo -e "\\n2. Single quotes inside double quotes:"\r
echo "It's a beautiful day"\r
\r
echo -e "\\n3. Escaped quotes inside same-type quotes:"\r
echo "She said: \\"It's raining\\""\r
echo 'He replied: '\\''So take an umbrella'\\'''\r
\r
echo -e "\\n4. Multiple levels of nesting:"\r
echo "'"'"'"This gets confusing!"'"'"'"\r
\r
echo -e "\\n5. Using variables with nested quotes:"\r
NAME="Tuhina"\r
MESSAGE="Don't forget the meeting"\r
echo "$NAME said: \\"$MESSAGE\\""\r
\r
echo -e "\\n6. Here documents with quotes:"\r
cat << 'EOF'\r
This is a here-doc with 'single' and "double" quotes\r
Variable $HOME won't expand because of quoted EOF\r
EOF\r
\r
cat << EOF\r
This here-doc will expand variables like $HOME\r
And commands like $(date)\r
EOF\r
\r
echo -e "\\n7. ANSI-C quoting ($'...'):"\r
echo $'Line 1\\nLine 2\\tTabbed'\r
echo $'Special: \\xE2\\x98\\xBA \\u263A'  # Unicode smiley\r
\r
echo -e "\\n8. Locale-specific quoting ($\\"...\\"):"\r
# This requires proper locale setup\r
echo $"Hello"  # May translate if locale supports it`,y=`# topic10_files/quoting_pitfalls.sh\r
#!/bin/bash\r
# Common quoting pitfalls and how to avoid them\r
\r
echo "=== Common Quoting Pitfalls ==="\r
\r
echo -e "\\n1. Pitfall: Forgetting quotes with spaces"\r
touch "test file.txt"\r
# WRONG: ls test file.txt      # Looks for two files\r
# RIGHT:\r
ls "test file.txt"\r
\r
echo -e "\\n2. Pitfall: Single quotes inside single quotes"\r
# WRONG: echo 'It's broken'\r
# RIGHT:\r
echo "It's working"\r
echo 'It'\\''s also working'\r
\r
echo -e "\\n3. Pitfall: Variable expansion in single quotes"\r
NAME="Debangshu"\r
echo 'Hello $NAME'  # Wrong if you want expansion\r
echo "Hello $NAME"  # Right\r
\r
echo -e "\\n4. Pitfall: Globbing when you don't want it"\r
touch file1 file2 file3\r
COUNT=$(ls -1 | wc -l)\r
echo "File count: $COUNT"\r
echo "Files: *"  # Shows "Files: *"\r
echo "Files: "*  # Shows "Files: file1 file2 file3"\r
\r
echo -e "\\n5. Pitfall: Command substitution with special chars"\r
OUTPUT="$(ls -l)"\r
echo "$OUTPUT"  # Preserves newlines\r
echo $OUTPUT    # May collapse whitespace\r
\r
echo -e "\\n6. Pitfall: Empty variables"\r
EMPTY=""\r
echo "Test: $EMPTY"        # Shows: Test:\r
echo "Test: \${EMPTY:-default}"  # Shows: Test: default\r
\r
echo -e "\\n7. Pitfall: Over-quoting arithmetic"\r
X=5\r
Y=3\r
RESULT=$((X + Y))  # No quotes needed for arithmetic\r
echo "Result: $RESULT"\r
# WRONG: RESULT="$(($X + $Y))"  # Works but unnecessary quotes\r
\r
echo -e "\\n8. Pitfall: Quotes in eval"\r
CMD="echo 'Hello World'"\r
eval $CMD  # May not work as expected\r
# BETTER: eval "$CMD"\r
\r
echo -e "\\n9. Pitfall: Quotes in find -exec"\r
# WRONG: find . -name "*.txt" -exec echo {} \\;\r
# RIGHT: find . -name "*.txt" -exec echo "{}" \\;\r
\r
# Cleanup\r
rm -f "test file.txt" file1 file2 file3`,k=()=>{const[a,m]=h.useState("basic"),[t,i]=h.useState(null),x={basic:"Basic Quoting Examples",variables:"Variables in Quotes",special:"Special Characters",commandsub:"Command Substitution",nested:"Nested Quotes",pitfalls:"Common Pitfalls"},c=()=>e.jsx("div",{className:"w-full max-w-3xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-800 dark:to-indigo-900/20 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-500",children:e.jsxs("svg",{viewBox:"0 0 900 500",className:"w-full h-auto","aria-label":"Quoting Levels Visualization",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"singleQuoteGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10B981",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#059669",stopOpacity:"0.9"})]}),e.jsxs("linearGradient",{id:"doubleQuoteGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#3B82F6",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#1D4ED8",stopOpacity:"0.9"})]}),e.jsxs("linearGradient",{id:"escapeGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#F59E0B",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#D97706",stopOpacity:"0.9"})]}),e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6B7280"})}),e.jsx("pattern",{id:"literalPattern",patternUnits:"userSpaceOnUse",width:"20",height:"20",children:e.jsx("path",{d:"M0,0 L20,20 M20,0 L0,20",stroke:"#10B981",strokeWidth:"1",opacity:"0.3"})}),e.jsx("pattern",{id:"interpretPattern",patternUnits:"userSpaceOnUse",width:"20",height:"20",children:e.jsx("circle",{cx:"10",cy:"10",r:"2",fill:"#3B82F6",opacity:"0.3"})})]}),e.jsx("text",{x:"450",y:"40",textAnchor:"middle",fill:"#1F2937",fontSize:"20",fontWeight:"bold",className:"dark:fill-gray-200",children:"Shell Quoting Levels - From Most to Least Protective"}),e.jsxs("g",{className:"cursor-pointer transition-all duration-300",onMouseEnter:()=>i("single"),onMouseLeave:()=>i(null),transform:t==="single"?"scale(1.02)":"scale(1)",children:[e.jsx("rect",{x:"100",y:"80",width:"700",height:"80",rx:"15",fill:"url(#singleQuoteGradient)",stroke:"#059669",strokeWidth:t==="single"?"4":"2",filter:t==="single"?"url(#glow)":"none"}),e.jsx("text",{x:"450",y:"115",textAnchor:"middle",fill:"white",fontSize:"18",fontWeight:"bold",children:"Single Quotes: 'Everything is literal'"}),e.jsx("text",{x:"450",y:"140",textAnchor:"middle",fill:"#D1FAE5",fontSize:"14",children:"No variable expansion • No command substitution • No globbing"}),e.jsx("rect",{x:"100",y:"80",width:"700",height:"80",rx:"15",fill:"url(#literalPattern)",opacity:"0.2"}),e.jsxs("g",{transform:"translate(120 170)",children:[e.jsx("rect",{x:"0",y:"0",width:"660",height:"50",rx:"8",fill:"#064E3B",fillOpacity:"0.3"}),e.jsx("text",{x:"20",y:"20",fill:"#D1FAE5",fontSize:"14",fontWeight:"bold",children:"Example:"}),e.jsx("text",{x:"120",y:"20",fill:"#A7F3D0",fontSize:"14",fontFamily:"monospace",children:"echo '$HOME is $HOME'"}),e.jsx("text",{x:"20",y:"40",fill:"#D1FAE5",fontSize:"14",fontWeight:"bold",children:"Output:"}),e.jsx("text",{x:"120",y:"40",fill:"#A7F3D0",fontSize:"14",fontFamily:"monospace",children:"$HOME is $HOME"})]})]}),e.jsxs("g",{className:"cursor-pointer transition-all duration-300",onMouseEnter:()=>i("double"),onMouseLeave:()=>i(null),transform:`translate(0 130) ${t==="double"?"scale(1.02)":"scale(1)"}`,children:[e.jsx("rect",{x:"100",y:"80",width:"700",height:"80",rx:"15",fill:"url(#doubleQuoteGradient)",stroke:"#1D4ED8",strokeWidth:t==="double"?"4":"2",filter:t==="double"?"url(#glow)":"none"}),e.jsx("text",{x:"450",y:"115",textAnchor:"middle",fill:"white",fontSize:"18",fontWeight:"bold",children:'Double Quotes: "Interpret variables and commands"'}),e.jsx("text",{x:"450",y:"140",textAnchor:"middle",fill:"#DBEAFE",fontSize:"14",children:"Variable expansion ✓ • Command substitution ✓ • Globbing ✗"}),e.jsx("rect",{x:"100",y:"80",width:"700",height:"80",rx:"15",fill:"url(#interpretPattern)",opacity:"0.2"}),e.jsxs("g",{transform:"translate(120 170)",children:[e.jsx("rect",{x:"0",y:"0",width:"660",height:"50",rx:"8",fill:"#1E3A8A",fillOpacity:"0.3"}),e.jsx("text",{x:"20",y:"20",fill:"#DBEAFE",fontSize:"14",fontWeight:"bold",children:"Example:"}),e.jsx("text",{x:"120",y:"20",fill:"#BFDBFE",fontSize:"14",fontFamily:"monospace",children:'echo "Your home is $HOME"'}),e.jsx("text",{x:"20",y:"40",fill:"#DBEAFE",fontSize:"14",fontWeight:"bold",children:"Output:"}),e.jsx("text",{x:"120",y:"40",fill:"#BFDBFE",fontSize:"14",fontFamily:"monospace",children:"Your home is /home/user"})]})]}),e.jsxs("g",{className:"cursor-pointer transition-all duration-300",onMouseEnter:()=>i("escape"),onMouseLeave:()=>i(null),transform:`translate(0 260) ${t==="escape"?"scale(1.02)":"scale(1)"}`,children:[e.jsx("rect",{x:"100",y:"80",width:"700",height:"80",rx:"15",fill:"url(#escapeGradient)",stroke:"#D97706",strokeWidth:t==="escape"?"4":"2",filter:t==="escape"?"url(#glow)":"none"}),e.jsx("text",{x:"450",y:"115",textAnchor:"middle",fill:"white",fontSize:"18",fontWeight:"bold",children:"Backslash Escape: \\Character by character control"}),e.jsx("text",{x:"450",y:"140",textAnchor:"middle",fill:"#FEF3C7",fontSize:"14",children:"Escape next character • Preserve special meaning • Precise control"}),e.jsxs("g",{transform:"translate(120 170)",children:[e.jsx("rect",{x:"0",y:"0",width:"660",height:"50",rx:"8",fill:"#92400E",fillOpacity:"0.3"}),e.jsx("text",{x:"20",y:"20",fill:"#FEF3C7",fontSize:"14",fontWeight:"bold",children:"Example:"}),e.jsx("text",{x:"120",y:"20",fill:"#FDE68A",fontSize:"14",fontFamily:"monospace",children:"echo Path: $HOME or \\$HOME"}),e.jsx("text",{x:"20",y:"40",fill:"#FEF3C7",fontSize:"14",fontWeight:"bold",children:"Output:"}),e.jsx("text",{x:"120",y:"40",fill:"#FDE68A",fontSize:"14",fontFamily:"monospace",children:"Path: $HOME or $HOME"})]})]}),e.jsxs("g",{transform:"translate(50 0)",children:[e.jsx("text",{x:"0",y:"150",textAnchor:"start",fill:"#6B7280",fontSize:"12",fontWeight:"bold",transform:"rotate(-90 0 150)",children:"MOST PROTECTION"}),e.jsx("text",{x:"0",y:"280",textAnchor:"start",fill:"#6B7280",fontSize:"12",fontWeight:"bold",transform:"rotate(-90 0 280)",children:"BALANCED"}),e.jsx("text",{x:"0",y:"410",textAnchor:"start",fill:"#6B7280",fontSize:"12",fontWeight:"bold",transform:"rotate(-90 0 410)",children:"LEAST PROTECTION"}),e.jsx("line",{x1:"30",y1:"100",x2:"30",y2:"450",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"5,5"})]}),e.jsx("defs",{children:e.jsxs("filter",{id:"glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]})})]})});return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6",children:[e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-600 dark:from-indigo-400 dark:to-emerald-400",children:"Topic 10: Quoting Rules"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400",children:"Single quotes, double quotes and escaping characters - Controlling shell interpretation"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-8",children:[e.jsxs("div",{className:"lg:col-span-2 space-y-8",children:[e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.1s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-indigo-700 dark:text-indigo-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg",children:"📘"}),"Why Quoting Matters in Shell Scripts"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["Quoting controls ",e.jsx("strong",{children:"how the shell interprets special characters"}),` like spaces, dollar signs, asterisks, and more. It's the difference between telling the shell "treat this as data" versus "execute this as a command."`]}),e.jsxs("div",{className:"mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 rounded",children:[e.jsx("h3",{className:"font-bold text-indigo-800 dark:text-indigo-300 mb-2",children:"Real-world Analogy"}),e.jsxs("p",{className:"text-indigo-700 dark:text-indigo-400",children:["Think of ",e.jsx("strong",{children:"Abhronila"}),' writing a letter. If she writes "Call me at 7PM", her friend knows to call at 7. If she writes ',e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-800 px-1 rounded",children:'"Call me at $TIME"'}),' and $TIME=7PM, her friend sees "Call me at 7PM". If she writes ',e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-800 px-1 rounded",children:"'Call me at $TIME'"}),', her friend sees the literal text "$TIME". Quoting changes interpretation.']})]})]}),e.jsx("section",{className:"animate-[fadeInUp_0.8s_ease-out_0.2s_both]",children:e.jsx(c,{})}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg",children:"🔧"}),"How Shell Quoting Works"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl border border-emerald-200 dark:border-emerald-700 hover:border-emerald-400 dark:hover:border-emerald-400 transition-all duration-300",children:[e.jsx("div",{className:"text-center mb-3",children:e.jsx("span",{className:"text-3xl text-emerald-600 dark:text-emerald-400",children:"'"})}),e.jsx("h3",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-center",children:"Single Quotes"}),e.jsxs("ul",{className:"space-y-2 text-sm text-emerald-700 dark:text-emerald-400",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:e.jsx("strong",{children:"Everything literal"})})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"No variable expansion"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"No command substitution"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"No escape sequences"})]})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-400 transition-all duration-300",children:[e.jsx("div",{className:"text-center mb-3",children:e.jsx("span",{className:"text-3xl text-blue-600 dark:text-blue-400",children:'"'})}),e.jsx("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2 text-center",children:"Double Quotes"}),e.jsxs("ul",{className:"space-y-2 text-sm text-blue-700 dark:text-blue-400",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:e.jsx("strong",{children:"Interpret $, `, \\"})})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Variables expanded"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Commands substituted"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Globbing disabled"})]})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300",children:[e.jsx("div",{className:"text-center mb-3",children:e.jsx("span",{className:"text-3xl text-amber-600 dark:text-amber-400",children:"\\"})}),e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2 text-center",children:"Backslash Escape"}),e.jsxs("ul",{className:"space-y-2 text-sm text-amber-700 dark:text-amber-400",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:e.jsx("strong",{children:"Character-level control"})})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Escapes next character"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:'Works inside " " and unquoted'})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Line continuation with \\ at end"})]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg text-gray-800 dark:text-gray-200 mb-3",children:"When to Use Each Type"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2",children:"Use Single Quotes For:"}),e.jsxs("ul",{className:"space-y-1 text-sm text-emerald-700 dark:text-emerald-400",children:[e.jsx("li",{children:"• Hard-coded strings"}),e.jsx("li",{children:"• Regex patterns"}),e.jsx("li",{children:"• SQL queries in scripts"}),e.jsx("li",{children:"• File paths with spaces"})]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/10 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Use Double Quotes For:"}),e.jsxs("ul",{className:"space-y-1 text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("li",{children:"• Strings with variables"}),e.jsx("li",{children:"• Command substitution results"}),e.jsx("li",{children:"• File names with spaces"}),e.jsx("li",{children:"• Most echo statements"})]})]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Golden Rule"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"When in doubt, use double quotes."})," They prevent word splitting and globbing while still allowing variable expansion. Single quotes are for when you want ",e.jsx("em",{children:"exactly"})," what you type."]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-purple-100 dark:bg-purple-900 rounded-lg",children:"📝"}),"Interactive Examples"]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",children:Object.entries(x).map(([l,s],d)=>e.jsx("button",{onClick:()=>m(l),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a===l?"bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),style:{animationDelay:`${.5+d*.1}s`},children:s},l))}),e.jsxs("div",{className:"animate-[fadeIn_0.5s_ease-out]",children:[a==="basic"&&e.jsx(r,{fileModule:p,title:"Basic Quoting Differences",highlightLines:[2,5,8]}),a==="variables"&&e.jsx(r,{fileModule:u,title:"Variables in Different Quotes",highlightLines:[2,6,10]}),a==="special"&&e.jsx(r,{fileModule:b,title:"Special Character Handling",highlightLines:[2,6,10]}),a==="commandsub"&&e.jsx(r,{fileModule:f,title:"Command Substitution in Quotes",highlightLines:[2,6,10]}),a==="nested"&&e.jsx(r,{fileModule:j,title:"Nested Quotes (Complex Cases)",highlightLines:[2,8,14]}),a==="pitfalls"&&e.jsx(r,{fileModule:y,title:"Common Quoting Pitfalls",highlightLines:[2,8,14]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-red-100 dark:bg-red-900 rounded-lg",children:"⚠️"}),"Common Pitfalls & Mistakes"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded",children:[e.jsx("h3",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"1. Forgetting Quotes with Spaces"}),e.jsxs("p",{className:"text-red-700 dark:text-red-400",children:[e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:"cp file1 file2 new folder/"}),' will fail because "new folder" is two arguments. Use ',e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:'cp file1 file2 "new folder/"'})]})]}),e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded",children:[e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"2. Single Quotes Inside Single Quotes"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400",children:["You can't have ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"'It's raining'"})," because the middle quote ends the string. Use ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:`"It's raining"`})," or ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"'It'\\''s raining'"})]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded",children:[e.jsx("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"3. Over-quoting Arithmetic"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400",children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:'result="$(($x + $y))"'})," works, but ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:"result='$(($x + $y))'"})," gives literal text. Know when you want calculation vs literal."]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 rounded",children:[e.jsx("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"4. Misunderstanding Globbing"}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400",children:[e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"echo *.txt"})," expands to matching files. ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:'echo "*.txt"'}),' prints "*.txt". ',e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"echo '*.txt'"}),' also prints "*.txt".']})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.6s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-green-100 dark:bg-green-900 rounded-lg",children:"✅"}),"Best Practices for Shell Quoting"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-700 hover:border-green-400 dark:hover:border-green-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-green-800 dark:text-green-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"1."})," Quote All Variable Expansions"]}),e.jsxs("p",{className:"text-green-700 dark:text-green-400 text-sm",children:["Always use ",e.jsx("code",{className:"bg-green-100 dark:bg-green-800 px-1 rounded",children:'"$variable"'})," not ",e.jsx("code",{className:"bg-green-100 dark:bg-green-800 px-1 rounded",children:"$variable"})," to prevent word splitting."]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"2."})," Use Single Quotes for Literals"]}),e.jsx("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:"When you don't need variable expansion, use single quotes for clarity and safety."})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"3."})," Escape Dollar Signs in Regex"]}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400 text-sm",children:["In grep patterns, use ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"'\\$[0-9]'"}),' to match literal "$", not ',e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:'"$[0-9]"'})," which expands variables."]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"4."})," Use Heredocs for Multi-line"]}),e.jsx("p",{className:"text-amber-700 dark:text-amber-400 text-sm",children:"For multi-line strings with variables, use heredocs instead of complex quoting."})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Tip from Barrackpore Tech"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["At Barrackpore Tech Solutions, we enforce shellcheck in our CI/CD pipeline. It catches quoting errors before deployment. Teach ",e.jsx("strong",{children:"Swadeep and Tuhina"})," to run ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"shellcheck script.sh"})," on all their scripts."]})]})]}),e.jsx("section",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 shadow-xl animate-[fadeInUp_0.8s_ease-out_0.7s_both] hover:shadow-2xl transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold text-white mb-4",children:"Teacher's Note"}),e.jsxs("div",{className:"bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20",children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"The Quoting Mindset"}),e.jsxs("p",{className:"text-white/90 leading-relaxed",children:["Quoting isn't about memorizing rules—it's about understanding ",e.jsx("strong",{children:"when the shell interprets vs. when it preserves"}),'. Think of single quotes as a "literal bubble", double quotes as a "smart bubble" that understands variables, and backslash as a "character shield".']})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["When ",e.jsx("strong",{children:"Debangshu"}),' at Ichapur High School writes scripts, I tell him: "If you see unexpected spaces or globs, you forgot quotes."']})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["The most common error I see in 27 years: ",e.jsx("code",{className:"bg-white/20 px-1 rounded",children:"echo $PATH"})," vs ",e.jsx("code",{className:"bg-white/20 px-1 rounded",children:'echo "$PATH"'}),". The first splits by colons!"]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsx("p",{className:"text-white/80 text-sm",children:"Remember: Quoting is cheap. A few extra quotes prevent hours of debugging. When in doubt, quote it out!"})]})]}),e.jsx("div",{className:"mt-6 pt-4 border-t border-white/30",children:e.jsxs("div",{className:"text-white/70 text-sm",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Sukanta Hui"})," • 27 years experience"]}),e.jsx("p",{children:"sukantahui@codernaccotax.co.in • 7003756860"}),e.jsx("p",{children:"Expertise: Shell Scripting, System Administration, DevOps"})]})})]})]})]})})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.2s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"⚡"}),"Quick Reference Cheat Sheet"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-emerald-800/30 rounded-lg border border-emerald-700",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("code",{className:"text-sm text-emerald-300 font-mono",children:"'text'"}),e.jsx("span",{className:"text-xs bg-emerald-700 px-2 py-1 rounded",children:"Literal"})]}),e.jsx("p",{className:"text-emerald-200 text-xs",children:"No $, no `, no \\, no nothing"})]}),e.jsxs("div",{className:"p-3 bg-blue-800/30 rounded-lg border border-blue-700",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("code",{className:"text-sm text-blue-300 font-mono",children:'"text"'}),e.jsx("span",{className:"text-xs bg-blue-700 px-2 py-1 rounded",children:"Smart"})]}),e.jsx("p",{className:"text-blue-200 text-xs",children:"$ and ` work, \\ escapes, no globbing"})]}),e.jsxs("div",{className:"p-3 bg-amber-800/30 rounded-lg border border-amber-700",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("code",{className:"text-sm text-amber-300 font-mono",children:"\\t"}),e.jsx("span",{className:"text-xs bg-amber-700 px-2 py-1 rounded",children:"Escape"})]}),e.jsx("p",{className:"text-amber-200 text-xs",children:"Escapes next character only"})]}),e.jsxs("div",{className:"p-3 bg-purple-800/30 rounded-lg border border-purple-700",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("code",{className:"text-sm text-purple-300 font-mono",children:"$'t\\tn'"}),e.jsx("span",{className:"text-xs bg-purple-700 px-2 py-1 rounded",children:"ANSI-C"})]}),e.jsx("p",{className:"text-purple-200 text-xs",children:"Interpret escape sequences"})]}),e.jsxs("div",{className:"p-3 bg-rose-800/30 rounded-lg border border-rose-700",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsx("code",{className:"text-sm text-rose-300 font-mono",children:'$"text"'}),e.jsx("span",{className:"text-xs bg-rose-700 px-2 py-1 rounded",children:"Locale"})]}),e.jsx("p",{className:"text-rose-200 text-xs",children:"Translate for current locale"})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-white mb-2 text-sm",children:"Memory Aid"}),e.jsxs("p",{className:"text-gray-300 text-xs",children:[e.jsx("strong",{children:"S"}),"ingle = ",e.jsx("strong",{children:"S"}),"trict",e.jsx("br",{}),e.jsx("strong",{children:"D"}),"ouble = ",e.jsx("strong",{children:"D"}),"ynamic",e.jsx("br",{}),e.jsx("strong",{children:"B"}),"ackslash = ",e.jsx("strong",{children:"B"}),"lock next"]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-indigo-800 to-purple-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"🎯"}),"Special Characters Guide"]}),e.jsx("div",{className:"space-y-3",children:[{char:"$",name:"Variable",ex:"$HOME",quote:'"'},{char:"`",name:"Command Sub",ex:"`date`",quote:'"'},{char:"*",name:"Glob",ex:"*.txt",quote:`' or "`},{char:"?",name:"Wildcard",ex:"file?.txt",quote:`' or "`},{char:"[ ]",name:"Character Class",ex:"[a-z]",quote:`' or "`},{char:"{ }",name:"Brace Expansion",ex:"{1..3}",quote:`' or "`},{char:"|",name:"Pipe",ex:"cmd1 | cmd2",quote:`' or "`},{char:"&",name:"Background",ex:"cmd &",quote:`' or "`},{char:";",name:"Command Sep",ex:"cmd1; cmd2",quote:`' or "`},{char:"#",name:"Comment",ex:"# comment",quote:`' or "`}].map((l,s)=>e.jsxs("div",{className:"flex items-center justify-between p-2 bg-indigo-700/30 rounded border border-indigo-600 hover:border-indigo-400 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("code",{className:"text-sm text-indigo-300 font-mono bg-indigo-900/50 px-2 py-1 rounded",children:l.char}),e.jsx("span",{className:"text-sm text-indigo-200",children:l.name})]}),e.jsx("span",{className:"text-xs text-indigo-300 bg-indigo-800 px-2 py-1 rounded",children:l.quote})]},s))}),e.jsx("div",{className:"mt-6 p-3 bg-purple-700/40 rounded-lg",children:e.jsxs("p",{className:"text-purple-200 text-xs",children:[e.jsx("strong",{children:"Note:"})," Inside single quotes, all these are literal. Inside double quotes, only $ and ` are special."]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-800 to-green-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"📋"}),"Quoting Checklist"]}),e.jsx("div",{className:"space-y-3",children:["Did I quote all variable expansions?","Are there spaces in filenames?","Do I need variables expanded?","Am I using globs intentionally?","Any single quotes inside single quotes?","Should I use heredoc instead?","Have I tested with empty variables?","Does shellcheck pass?"].map((l,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-emerald-700/30 rounded-lg border border-emerald-600 hover:border-emerald-400 transition-all duration-300 animate-[fadeIn_0.5s_ease-out]",style:{animationDelay:`${.5+s*.1}s`},children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-emerald-400 bg-gray-800 border-gray-600 rounded"}),e.jsx("span",{className:"text-emerald-100 text-sm",children:l})]},s))}),e.jsxs("div",{className:"mt-6 p-4 bg-emerald-700/40 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-white mb-2 text-sm",children:"Pro Tip"}),e.jsxs("p",{className:"text-emerald-200 text-xs",children:["Use ",e.jsx("code",{className:"bg-emerald-800 px-1 rounded",children:"set -x"})," to see how shell interprets your commands with quotes."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-pink-800 to-rose-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"💡"}),"Think About..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-pink-700/30 rounded-lg border border-pink-600 hover:border-pink-400 transition-all duration-300",children:e.jsxs("p",{className:"text-pink-100 text-sm italic",children:['"What happens when you nest quotes? Try: ',e.jsx("code",{className:"bg-pink-800/50 px-1 rounded",children:`echo "'$HOME'"`})," vs ",e.jsx("code",{className:"bg-pink-800/50 px-1 rounded",children:`echo '"$HOME"'`}),'"']})}),e.jsx("div",{className:"p-4 bg-rose-700/30 rounded-lg border border-rose-600 hover:border-rose-400 transition-all duration-300",children:e.jsxs("p",{className:"text-rose-100 text-sm italic",children:['"How would ',e.jsx("strong",{children:"Abhronila"}),` write a grep command that searches for literal '$' in files at Shyamnagar Bank?"`]})}),e.jsx("div",{className:"p-4 bg-fuchsia-700/30 rounded-lg border border-fuchsia-600 hover:border-fuchsia-400 transition-all duration-300",children:e.jsxs("p",{className:"text-fuchsia-100 text-sm italic",children:['"Observe: ',e.jsx("code",{className:"bg-fuchsia-800/50 px-1 rounded",children:"PATH=/bin:/usr/bin"})," vs ",e.jsx("code",{className:"bg-fuchsia-800/50 px-1 rounded",children:"PATH='/bin:/usr/bin'"}),' - when does quoting matter here?"']})}),e.jsx("div",{className:"p-4 bg-red-700/30 rounded-lg border border-red-600 hover:border-red-400 transition-all duration-300",children:e.jsxs("p",{className:"text-red-100 text-sm italic",children:[`"What's the difference between `,e.jsx("code",{className:"bg-red-800/50 px-1 rounded",children:"\\n"})," in single vs double quotes? Try: ",e.jsx("code",{className:"bg-red-800/50 px-1 rounded",children:"echo 'line1\\nline2'"})," vs ",e.jsx("code",{className:"bg-red-800/50 px-1 rounded",children:"echo $'line1\\nline2'"}),'"']})})]}),e.jsx("div",{className:"mt-6 text-center",children:e.jsx("button",{className:"px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all duration-300 text-sm font-medium",children:"Experiment with These"})})]})]})]}),e.jsxs("div",{className:"flex justify-between items-center pt-8 border-t border-gray-300 dark:border-gray-700 animate-[fadeIn_0.8s_ease-out_0.8s_both]",children:[e.jsxs("a",{href:"#prev",className:"px-6 py-3 bg-gray-200 dark:bg-gray-800 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 group",children:[e.jsx("span",{className:"group-hover:-translate-x-1 transition-transform duration-300",children:"←"}),"Previous: Command Substitution"]}),e.jsx("div",{className:"text-center text-gray-600 dark:text-gray-400 text-sm",children:"Topic 10 of 41 • Quoting Rules"}),e.jsxs("a",{href:"#next",className:"px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-300 flex items-center gap-2 group",children:["Next: Conditional Statements",e.jsx("span",{className:"group-hover:translate-x-1 transition-transform duration-300",children:"→"})]})]})]}),e.jsx("style",{jsx:!0,children:`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),N=`# topic11_files/if_basic.sh\r
#!/bin/bash\r
# Basic if statement examples\r
\r
echo "=== Basic if Statements ==="\r
\r
# Example 1: Check if a number is positive\r
number=10\r
if [ $number -gt 0 ]; then\r
    echo "Number $number is positive"\r
fi\r
\r
# Example 2: Check if a file exists\r
filename="data.txt"\r
if [ -f "$filename" ]; then\r
    echo "File $filename exists"\r
fi\r
\r
# Example 3: Check if a string is empty\r
name="Swadeep"\r
if [ -n "$name" ]; then\r
    echo "Name is: $name"\r
fi\r
\r
# Example 4: Check if user is root\r
if [ "$(whoami)" = "root" ]; then\r
    echo "You are running as root"\r
fi\r
\r
# Example 5: One-line if (using ; then)\r
age=20\r
if [ $age -ge 18 ]; then echo "Adult"; fi`,v=`# topic11_files/if_else.sh\r
#!/bin/bash\r
# if-else statement examples\r
\r
echo "=== if-else Statements ==="\r
\r
# Example 1: Check file existence with else\r
file="report.txt"\r
if [ -f "$file" ]; then\r
    echo "File $file exists"\r
else\r
    echo "File $file does not exist"\r
    echo "Creating it now..."\r
    touch "$file"\r
fi\r
\r
# Example 2: Number comparison with else\r
score=85\r
if [ $score -ge 60 ]; then\r
    echo "Score: $score - PASS"\r
else\r
    echo "Score: $score - FAIL"\r
fi\r
\r
# Example 3: String comparison with else\r
user="abhronila"\r
if [ "$user" = "admin" ]; then\r
    echo "Welcome, administrator"\r
else\r
    echo "Welcome, regular user $user"\r
fi\r
\r
# Example 4: Check directory with else\r
dir="/home/students"\r
if [ -d "$dir" ]; then\r
    echo "Directory $dir exists"\r
    echo "Contents:"\r
    ls "$dir"\r
else\r
    echo "Directory $dir does not exist"\r
fi\r
\r
# Example 5: Check command success with else\r
if ping -c 1 google.com &> /dev/null; then\r
    echo "Network is reachable"\r
else\r
    echo "Network is not reachable"\r
fi`,w=`# topic11_files/if_elif_else.sh\r
#!/bin/bash\r
# if-elif-else chain examples\r
\r
echo "=== if-elif-else Chains ==="\r
\r
# Example 1: Grade classification\r
score=85\r
if [ $score -ge 90 ]; then\r
    grade="A"\r
    echo "Excellent! Grade: $grade"\r
elif [ $score -ge 80 ]; then\r
    grade="B"\r
    echo "Good! Grade: $grade"\r
elif [ $score -ge 70 ]; then\r
    grade="C"\r
    echo "Average. Grade: $grade"\r
elif [ $score -ge 60 ]; then\r
    grade="D"\r
    echo "Passing. Grade: $grade"\r
else\r
    grade="F"\r
    echo "Failed. Grade: $grade"\r
fi\r
\r
# Example 2: File type checking\r
file="document.pdf"\r
if [ -f "$file" ]; then\r
    echo "$file is a regular file"\r
elif [ -d "$file" ]; then\r
    echo "$file is a directory"\r
elif [ -L "$file" ]; then\r
    echo "$file is a symbolic link"\r
else\r
    echo "$file does not exist or is special"\r
fi\r
\r
# Example 3: User role checking\r
user_role="editor"\r
if [ "$user_role" = "admin" ]; then\r
    echo "Full system access granted"\r
elif [ "$user_role" = "editor" ]; then\r
    echo "Content editing access granted"\r
elif [ "$user_role" = "viewer" ]; then\r
    echo "Read-only access granted"\r
else\r
    echo "No access granted"\r
fi\r
\r
# Example 4: Time-based greeting\r
hour=$(date +%H)\r
if [ $hour -lt 12 ]; then\r
    echo "Good morning!"\r
elif [ $hour -lt 17 ]; then\r
    echo "Good afternoon!"\r
elif [ $hour -lt 21 ]; then\r
    echo "Good evening!"\r
else\r
    echo "Good night!"\r
fi\r
\r
# Example 5: Complex condition with logical operators\r
age=25\r
has_license=true\r
\r
if [ $age -ge 18 ] && [ "$has_license" = "true" ]; then\r
    echo "You can drive"\r
elif [ $age -ge 18 ] && [ "$has_license" = "false" ]; then\r
    echo "You need a license to drive"\r
else\r
    echo "You're too young to drive"\r
fi`,$=`# topic11_files/test_command.sh\r
#!/bin/bash\r
# test command examples\r
\r
echo "=== test Command Examples ==="\r
\r
# Example 1: Basic test command (same as [ ])\r
x=10\r
y=20\r
\r
if test $x -lt $y; then\r
    echo "$x is less than $y"\r
fi\r
\r
# Example 2: String comparison with test\r
name="Debangshu"\r
if test "$name" = "Debangshu"; then\r
    echo "Hello, $name"\r
fi\r
\r
# Example 3: File tests with test\r
file="script.sh"\r
if test -f "$file"; then\r
    echo "$file is a regular file"\r
fi\r
\r
if test -x "$file"; then\r
    echo "$file is executable"\r
fi\r
\r
# Example 4: Combining tests with logical operators\r
age=25\r
if test $age -ge 18 -a $age -le 65; then\r
    echo "Working age"\r
fi\r
\r
# Example 5: Negation with test\r
if ! test -d "/nonexistent"; then\r
    echo "/nonexistent is not a directory"\r
fi\r
\r
# Example 6: test vs [ ] comparison\r
echo -e "\\n=== test vs [ ] ==="\r
num=5\r
\r
# These are equivalent:\r
test $num -eq 5 && echo "test: Equal"\r
[ $num -eq 5 ] && echo "[ ]: Equal"\r
\r
# test command with -z (empty string)\r
empty=""\r
if test -z "$empty"; then\r
    echo "String is empty"\r
fi\r
\r
# test with -n (non-empty string)\r
nonempty="Hello"\r
if test -n "$nonempty"; then\r
    echo "String is not empty: $nonempty"\r
fi\r
\r
# Example 7: Exit status of test\r
test 10 -gt 5\r
echo "Exit status of 'test 10 -gt 5': $?"\r
\r
test 10 -lt 5\r
echo "Exit status of 'test 10 -lt 5': $?"`,S=`# topic11_files/brackets_comparison.sh\r
#!/bin/bash\r
# [ ] vs [[ ]] comparison\r
\r
echo "=== [ ] (test) vs [[ ]] (bash extended) ==="\r
\r
name="file.txt"\r
pattern="*.txt"\r
empty=""\r
spaced="hello world"\r
\r
echo -e "\\n1. Variable expansion (spaces):"\r
echo "   With [ ]:"\r
if [ $spaced = "hello world" ]; then\r
    echo "   [ ]: Strings are equal"\r
else\r
    echo "   [ ]: ERROR - needs quotes!"\r
fi\r
\r
if [ "$spaced" = "hello world" ]; then\r
    echo "   [ ] with quotes: Strings are equal"\r
fi\r
\r
echo "   With [[ ]]:"\r
if [[ $spaced = "hello world" ]]; then\r
    echo "   [[ ]]: Strings are equal (auto-quoting)"\r
fi\r
\r
echo -e "\\n2. Pattern matching:"\r
echo "   With [ ]:"\r
if [ "$name" = "*.txt" ]; then\r
    echo "   [ ]: Matches literally"\r
else\r
    echo "   [ ]: No match (literal comparison)"\r
fi\r
\r
echo "   With [[ ]]:"\r
if [[ $name == *.txt ]]; then\r
    echo "   [[ ]]: Pattern matches!"\r
fi\r
\r
echo -e "\\n3. Regex matching ([[ ]] only):"\r
email="user@example.com"\r
if [[ $email =~ ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$ ]]; then\r
    echo "   [[ ]]: Valid email format"\r
fi\r
\r
echo -e "\\n4. Logical operators:"\r
x=10\r
y=20\r
echo "   With [ ]:"\r
if [ $x -lt 15 -a $y -gt 15 ]; then\r
    echo "   [ ]: Both conditions true with -a"\r
fi\r
\r
if [ $x -lt 15 ] && [ $y -gt 15 ]; then\r
    echo "   [ ]: Both conditions true with &&"\r
fi\r
\r
echo "   With [[ ]]:"\r
if [[ $x -lt 15 && $y -gt 15 ]]; then\r
    echo "   [[ ]]: Both conditions true with &&"\r
fi\r
\r
echo -e "\\n5. String comparison operators:"\r
str1="apple"\r
str2="banana"\r
echo "   With [[ ]]:"\r
if [[ $str1 < $str2 ]]; then\r
    echo "   [[ ]]: $str1 comes before $str2"\r
fi\r
\r
echo -e "\\n6. No word splitting in [[ ]]:"\r
files="file1 file2 file3"\r
if [[ $files == "file1 file2 file3" ]]; then\r
    echo "   [[ ]]: No word splitting issues"\r
fi\r
\r
echo -e "\\n7. Parentheses in conditions:"\r
num=15\r
if [[ $num -gt 10 && ($num -lt 20 || $num -eq 15) ]]; then\r
    echo "   [[ ]]: Complex logic works"\r
fi\r
\r
echo -e "\\n=== Recommendations ==="\r
echo "1. Use [ ] for POSIX compatibility"\r
echo "2. Use [[ ]] for bash scripts (better features)"\r
echo "3. Always quote variables in [ ]"\r
echo "4. [[ ]] handles empty variables better"`,_=`# topic11_files/condition_pitfalls.sh\r
#!/bin/bash\r
# Common conditional statement pitfalls\r
\r
echo "=== Common Condition Pitfalls ==="\r
\r
echo -e "\\n1. Missing spaces around [ ]:"\r
x=5\r
# WRONG: if [$x -eq 5]; then  # Syntax error\r
# RIGHT:\r
if [ $x -eq 5 ]; then\r
    echo "Correct: Spaces around [ ]"\r
fi\r
\r
echo -e "\\n2. Using wrong operators:"\r
string="hello"\r
number=10\r
# WRONG: if [ $string -eq "hello" ]; then  # -eq is for numbers\r
# RIGHT:\r
if [ "$string" = "hello" ]; then\r
    echo "Correct: = for strings"\r
fi\r
\r
# WRONG: if [ $number = 10 ]; then  # = is for strings\r
# RIGHT:\r
if [ $number -eq 10 ]; then\r
    echo "Correct: -eq for numbers"\r
fi\r
\r
echo -e "\\n3. Unquoted variables with spaces:"\r
filename="my file.txt"\r
touch "$filename"\r
# WRONG: if [ -f $filename ]; then  # Expands to two arguments\r
# RIGHT:\r
if [ -f "$filename" ]; then\r
    echo "File exists (quoted variable)"\r
fi\r
rm "$filename"\r
\r
echo -e "\\n4. Forgetting then or fi:"\r
# WRONG: if [ true ] echo "yes"  # Missing then\r
# RIGHT:\r
if [ true ]; then echo "yes"; fi\r
\r
echo -e "\\n5. Using && inside [ ] incorrectly:"\r
a=1\r
b=2\r
# WRONG: if [ $a -eq 1 && $b -eq 2 ]; then  # Use -a or separate [ ]\r
# RIGHT:\r
if [ $a -eq 1 -a $b -eq 2 ]; then\r
    echo "Both conditions true (-a)"\r
fi\r
\r
# Also RIGHT:\r
if [ $a -eq 1 ] && [ $b -eq 2 ]; then\r
    echo "Both conditions true (&& between [ ])"\r
fi\r
\r
echo -e "\\n6. Testing empty strings incorrectly:"\r
empty=""\r
# PROBLEMATIC: if [ $empty ]; then  # Expands to [ ] which is false\r
# BETTER:\r
if [ -n "$empty" ]; then\r
    echo "String is not empty"\r
else\r
    echo "String is empty (correct test)"\r
fi\r
\r
echo -e "\\n7. Arithmetic in [ ]:"\r
x=5\r
y=10\r
# WRONG: if [ $x * 2 -eq $y ]; then  # * expands as glob\r
# RIGHT:\r
if [ $((x * 2)) -eq $y ]; then\r
    echo "Arithmetic works with $(( ))"\r
fi\r
\r
echo -e "\\n8. Comparing floats (bash only does integers):"\r
float1=3.14\r
float2=3.14\r
# WRONG: if [ $float1 -eq $float2 ]; then  # Error: integer expected\r
echo "Note: Bash only handles integer arithmetic"\r
\r
echo -e "\\n9. File test with variables that might be empty:"\r
file=""\r
# DANGEROUS: if [ -f $file ]; then  # Expands to [ -f ] which is true!\r
# SAFER:\r
if [ -n "$file" ] && [ -f "$file" ]; then\r
    echo "File exists"\r
else\r
    echo "Either file is empty or doesn't exist"\r
fi\r
\r
echo -e "\\n10. Using single = in [[ ]] for pattern match:"\r
filename="data.txt"\r
# WRONG: if [[ $filename = "*.txt" ]]; then  # Literal match\r
# RIGHT:\r
if [[ $filename == *.txt ]]; then\r
    echo "Pattern matches with =="\r
fi\r
\r
echo -e "\\n=== Best Practices Summary ==="\r
echo "1. Always quote variables in [ ]"\r
echo "2. Use [[ ]] in bash scripts"\r
echo "3. Check for empty variables before using"\r
echo "4. Use correct operators for data types"\r
echo "5. Test your conditions with edge cases"`,E=()=>{const[a,m]=h.useState("basic"),[t,i]=h.useState("string"),x={basic:"Basic if Statement",ifelse:"if-else Statement",elif:"if-elif-else Chain",test:"test Command",brackets:"[ ] vs [[ ]]",pitfalls:"Common Pitfalls"},c=[{id:"string",name:"String Conditions",icon:"🔤"},{id:"numeric",name:"Numeric Conditions",icon:"🔢"},{id:"file",name:"File Tests",icon:"📁"},{id:"logical",name:"Logical Operators",icon:"🔀"}],l=()=>e.jsx("div",{className:"w-full max-w-3xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-rose-50 dark:from-gray-800 dark:to-rose-900/20 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:shadow-lg hover:border-rose-300 dark:hover:border-rose-500",children:e.jsxs("svg",{viewBox:"0 0 800 500",className:"w-full h-auto","aria-label":"Conditional Statement Flow Diagram",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"conditionGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#3B82F6",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#8B5CF6",stopOpacity:"0.9"})]}),e.jsxs("linearGradient",{id:"trueGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10B981",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#059669",stopOpacity:"0.9"})]}),e.jsxs("linearGradient",{id:"falseGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#EF4444",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#DC2626",stopOpacity:"0.9"})]}),e.jsxs("linearGradient",{id:"elifGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#F59E0B",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#D97706",stopOpacity:"0.9"})]}),e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6B7280"})}),e.jsxs("filter",{id:"glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),e.jsx("text",{x:"400",y:"40",textAnchor:"middle",fill:"#1F2937",fontSize:"20",fontWeight:"bold",className:"dark:fill-gray-200",children:"Conditional Statement Decision Flow"}),e.jsx("circle",{cx:"400",cy:"100",r:"30",fill:"#3B82F6",stroke:"#1D4ED8",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"400",y:"105",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Start"}),e.jsxs("g",{transform:"translate(350 150)",children:[e.jsx("path",{d:"M50,0 L100,50 L50,100 L0,50 Z",fill:"url(#conditionGradient)",stroke:"#2563EB",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"50",y:"55",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Condition"}),e.jsx("text",{x:"50",y:"70",textAnchor:"middle",fill:"#DBEAFE",fontSize:"10",children:"if [ $age -ge 18 ]"})]}),e.jsxs("g",{children:[e.jsx("path",{d:"M400 180 Q400 200, 250 250",stroke:"#10B981",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",className:"motion-safe:animate-pulse"}),e.jsx("text",{x:"320",y:"220",fill:"#059669",fontSize:"12",fontWeight:"bold",children:"TRUE"}),e.jsx("rect",{x:"150",y:"250",width:"200",height:"60",rx:"10",fill:"url(#trueGradient)",stroke:"#059669",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"250",y:"280",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"if Block"}),e.jsx("text",{x:"250",y:"295",textAnchor:"middle",fill:"#D1FAE5",fontSize:"10",children:'echo "Adult"'})]}),e.jsxs("g",{children:[e.jsx("path",{d:"M400 180 Q400 200, 550 250",stroke:"#EF4444",strokeWidth:"3",fill:"none",markerEnd:"url(#arrowhead)",className:"motion-safe:animate-pulse"}),e.jsx("text",{x:"480",y:"220",fill:"#DC2626",fontSize:"12",fontWeight:"bold",children:"FALSE"}),e.jsx("rect",{x:"450",y:"250",width:"200",height:"60",rx:"10",fill:"url(#falseGradient)",stroke:"#DC2626",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"550",y:"280",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"else Block"}),e.jsx("text",{x:"550",y:"295",textAnchor:"middle",fill:"#FECACA",fontSize:"10",children:'echo "Minor"'})]}),e.jsxs("g",{transform:"translate(0 200)",children:[e.jsx("rect",{x:"300",y:"200",width:"200",height:"60",rx:"10",fill:"url(#elifGradient)",stroke:"#D97706",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"400",y:"225",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"elif Condition"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fill:"#FEF3C7",fontSize:"10",children:"elif [ $score -ge 60 ]"})]}),e.jsxs("g",{children:[e.jsx("circle",{cx:"250",cy:"350",r:"25",fill:"#10B981",stroke:"#059669",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"250",y:"355",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Exit"}),e.jsx("text",{x:"250",y:"380",textAnchor:"middle",fill:"#059669",fontSize:"10",children:"(if path)"}),e.jsx("circle",{cx:"550",cy:"350",r:"25",fill:"#EF4444",stroke:"#DC2626",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"550",y:"355",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Exit"}),e.jsx("text",{x:"550",y:"380",textAnchor:"middle",fill:"#DC2626",fontSize:"10",children:"(else path)"})]}),e.jsxs("g",{transform:"translate(50 400)",children:[e.jsx("rect",{x:"0",y:"0",width:"700",height:"80",rx:"8",fill:"#1F2937",fillOpacity:"0.1",stroke:"#4B5563",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"20",fill:"#374151",fontSize:"12",fontWeight:"bold",className:"dark:fill-gray-200",children:"Basic Syntax:"}),e.jsx("text",{x:"40",y:"40",fill:"#3B82F6",fontSize:"11",fontFamily:"monospace",children:"if condition; then commands; fi"}),e.jsx("text",{x:"20",y:"60",fill:"#374151",fontSize:"12",fontWeight:"bold",className:"dark:fill-gray-200",children:"With else:"}),e.jsx("text",{x:"40",y:"80",fill:"#10B981",fontSize:"11",fontFamily:"monospace",children:"if condition; then commands; else other; fi"})]})]})});return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6",children:[e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-indigo-600 dark:from-rose-400 dark:to-indigo-400",children:"Topic 11: Conditional Statements"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400",children:"if, elif, else, test, [ ] and [[ ]] - Making decisions in shell scripts"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-8",children:[e.jsxs("div",{className:"lg:col-span-2 space-y-8",children:[e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.1s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-rose-700 dark:text-rose-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-rose-100 dark:bg-rose-900 rounded-lg",children:"📘"}),"The Art of Decision Making in Shell"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["Conditional statements allow your scripts to ",e.jsx("strong",{children:"make decisions based on conditions"}),". They transform static scripts into intelligent programs that can adapt to different situations, validate inputs, handle errors, and control program flow."]}),e.jsxs("div",{className:"mt-6 p-4 bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500 rounded",children:[e.jsx("h3",{className:"font-bold text-rose-800 dark:text-rose-300 mb-2",children:"Real-world Analogy"}),e.jsxs("p",{className:"text-rose-700 dark:text-rose-400",children:["Imagine ",e.jsx("strong",{children:"Swadeep"})," deciding whether to take an umbrella: ",e.jsx("code",{className:"bg-rose-100 dark:bg-rose-800 px-1 rounded",children:'if [ "$weather" = "rainy" ]; then take umbrella; else leave umbrella; fi'}),". The script makes similar decisions based on conditions."]})]})]}),e.jsx("section",{className:"animate-[fadeInUp_0.8s_ease-out_0.2s_both]",children:e.jsx(l,{})}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-indigo-700 dark:text-indigo-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg",children:"🔧"}),"Types of Conditions & Operators"]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",children:c.map((s,d)=>e.jsxs("button",{onClick:()=>i(s.id),className:o("px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2",t===s.id?"bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),style:{animationDelay:`${.3+d*.1}s`},children:[e.jsx("span",{className:"text-lg",children:s.icon}),s.name]},s.id))}),e.jsxs("div",{className:"animate-[fadeIn_0.5s_ease-out]",children:[t==="string"&&e.jsxs("div",{className:"p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700",children:[e.jsx("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-4",children:"String Comparison Operators"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:"= or =="}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"Equal to"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:"!="}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"Not equal to"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:"-z"}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"String is empty"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:"-n"}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"String is not empty"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:"<"}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"Less than (ASCII)"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-blue-700 dark:text-blue-300",children:">"}),e.jsx("span",{className:"text-sm text-blue-600 dark:text-blue-400",children:"Greater than (ASCII)"})]})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-blue-100/50 dark:bg-blue-900/30 rounded",children:e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Example:"})," ",e.jsx("code",{className:"bg-blue-200 dark:bg-blue-800 px-1 rounded",children:'if [ "$name" = "Swadeep" ]; then'})]})})]}),t==="numeric"&&e.jsxs("div",{className:"p-6 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h3",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-4",children:"Numeric Comparison Operators"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-eq"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Equal to"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-ne"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Not equal to"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-lt"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Less than"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-le"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Less or equal"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-gt"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Greater than"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-emerald-700 dark:text-emerald-300",children:"-ge"}),e.jsx("span",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Greater or equal"})]})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-emerald-100/50 dark:bg-emerald-900/30 rounded",children:e.jsxs("p",{className:"text-sm text-emerald-700 dark:text-emerald-400",children:[e.jsx("strong",{children:"Example:"})," ",e.jsx("code",{className:"bg-emerald-200 dark:bg-emerald-800 px-1 rounded",children:"if [ $age -ge 18 ]; then"})]})})]}),t==="file"&&e.jsxs("div",{className:"p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700",children:[e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-4",children:"File Test Operators"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-e"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"File exists"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-f"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Regular file"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-d"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Directory"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-r"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Readable"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-w"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Writable"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-amber-700 dark:text-amber-300",children:"-x"}),e.jsx("span",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Executable"})]})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-amber-100/50 dark:bg-amber-900/30 rounded",children:e.jsxs("p",{className:"text-sm text-amber-700 dark:text-amber-400",children:[e.jsx("strong",{children:"Example:"})," ",e.jsx("code",{className:"bg-amber-200 dark:bg-amber-800 px-1 rounded",children:'if [ -f "/home/abhronila/data.txt" ]; then'})]})})]}),t==="logical"&&e.jsxs("div",{className:"p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-700",children:[e.jsx("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-4",children:"Logical Operators"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"&& or -a"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Logical AND"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"|| or -o"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Logical OR"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"!"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Logical NOT"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"( )"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Grouping"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"-o"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"OR (old style)"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-white/50 dark:bg-gray-800/50 rounded",children:[e.jsx("code",{className:"text-sm text-purple-700 dark:text-purple-300",children:"-a"}),e.jsx("span",{className:"text-sm text-purple-600 dark:text-purple-400",children:"AND (old style)"})]})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-purple-100/50 dark:bg-purple-900/30 rounded",children:e.jsxs("p",{className:"text-sm text-purple-700 dark:text-purple-400",children:[e.jsx("strong",{children:"Example:"})," ",e.jsx("code",{className:"bg-purple-200 dark:bg-purple-800 px-1 rounded",children:'if [ -f "$file" ] && [ -r "$file" ]; then'})]})})]})]})]}),e.jsxs("div",{className:"mt-6 grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"test Command"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["The original command for testing conditions. ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:'test "$x" -eq 5'})," is equivalent to ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:'[ "$x" -eq 5 ]'})]})]}),e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"[ ] vs [[ ]]"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"[ ]"})," is POSIX compatible. ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"[[ ]]"})," is bash-specific with enhanced features like regex matching."]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-purple-100 dark:bg-purple-900 rounded-lg",children:"📝"}),"Interactive Examples"]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",children:Object.entries(x).map(([s,d],n)=>e.jsx("button",{onClick:()=>m(s),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a===s?"bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),style:{animationDelay:`${.5+n*.1}s`},children:d},s))}),e.jsxs("div",{className:"animate-[fadeIn_0.5s_ease-out]",children:[a==="basic"&&e.jsx(r,{fileModule:N,title:"Basic if Statement",highlightLines:[2,4,6]}),a==="ifelse"&&e.jsx(r,{fileModule:v,title:"if-else Statement",highlightLines:[2,6,10]}),a==="elif"&&e.jsx(r,{fileModule:w,title:"if-elif-else Chain",highlightLines:[2,6,10,14]}),a==="test"&&e.jsx(r,{fileModule:$,title:"test Command Usage",highlightLines:[2,6,10]}),a==="brackets"&&e.jsx(r,{fileModule:S,title:"[ ] vs [[ ]] Comparison",highlightLines:[2,8,14]}),a==="pitfalls"&&e.jsx(r,{fileModule:_,title:"Common Condition Pitfalls",highlightLines:[2,8,14,20]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-red-100 dark:bg-red-900 rounded-lg",children:"⚠️"}),"Common Pitfalls & Mistakes"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded",children:[e.jsx("h3",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"1. Missing Spaces in [ ]"}),e.jsxs("p",{className:"text-red-700 dark:text-red-400",children:[e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:'[ "$x" = 5]'})," will fail. Must be ",e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:'[ "$x" = 5 ]'})," with spaces around brackets and operators."]})]}),e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded",children:[e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"2. Using Wrong Comparison Operators"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400",children:["Using ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"="})," for numbers or ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"-eq"})," for strings. Use ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"="})," for strings, ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"-eq"})," for numbers."]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded",children:[e.jsx("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"3. Unquoted Variables with Spaces"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400",children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:'[ $name = "John Doe" ]'})," fails if $name has spaces. Use ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:'[ "$name" = "John Doe" ]'})]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 rounded",children:[e.jsx("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"4. Forgetting then and fi"}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400",children:["Every ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"if"})," needs ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"then"})," and ends with ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"fi"}),". ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"elif"})," also needs ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"then"}),"."]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.6s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-green-100 dark:bg-green-900 rounded-lg",children:"✅"}),"Best Practices for Conditionals"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-700 hover:border-green-400 dark:hover:border-green-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-green-800 dark:text-green-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"1."})," Always Quote Variables"]}),e.jsxs("p",{className:"text-green-700 dark:text-green-400 text-sm",children:["Use ",e.jsx("code",{className:"bg-green-100 dark:bg-green-800 px-1 rounded",children:'[ "$var" = "value" ]'})," not ",e.jsx("code",{className:"bg-green-100 dark:bg-green-800 px-1 rounded",children:'[ $var = "value" ]'})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"2."})," Use [[ ]] for Bash Scripts"]}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:"[[ ]]"})," has better features and fewer surprises than ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:"[ ]"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"3."})," Check Exit Status Directly"]}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400 text-sm",children:["Use ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"if command; then"})," instead of ",e.jsx("code",{className:"bg-purple-100 dark:bg-purple-800 px-1 rounded",children:"if [ $? -eq 0 ]; then"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"4."})," Prefer Case for Multiple Values"]}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400 text-sm",children:["For many string comparisons, ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"case"})," is cleaner than long ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"if-elif"})," chains."]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Tip from Shyamnagar Systems"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["At Shyamnagar Systems, we use ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"set -euo pipefail"})," at the start of scripts. This makes scripts exit on errors, which works well with conditionals for error handling."]})]})]}),e.jsx("section",{className:"bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl p-8 shadow-xl animate-[fadeInUp_0.8s_ease-out_0.7s_both] hover:shadow-2xl transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold text-white mb-4",children:"Teacher's Note"}),e.jsxs("div",{className:"bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20",children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"The Conditional Mindset"}),e.jsxs("p",{className:"text-white/90 leading-relaxed",children:["Conditionals are where scripts gain ",e.jsx("strong",{children:"intelligence"}),". Think of them as decision points in a flowchart. The key is understanding that every condition evaluates to either true (exit status 0) or false (exit status non-zero)."]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["When teaching ",e.jsx("strong",{children:"Tuhina at Naihati College"}),`, I emphasize: "Read conditions aloud: 'If variable age is greater than or equal to 18, then...'"`]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["The single most important rule: ",e.jsx("strong",{children:"Always test your edge cases"}),". What if the variable is empty? What if it has spaces?"]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsx("p",{className:"text-white/80 text-sm",children:"Remember: In shell, success is 0, failure is non-zero. This is opposite from many programming languages but consistent with Unix philosophy."})]})]}),e.jsx("div",{className:"mt-6 pt-4 border-t border-white/30",children:e.jsxs("div",{className:"text-white/70 text-sm",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Sukanta Hui"})," • 27 years experience"]}),e.jsx("p",{children:"sukantahui@codernaccotax.co.in • 7003756860"}),e.jsx("p",{children:"Expertise: Shell Scripting, System Administration, DevOps"})]})})]})]})]})})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.2s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"⚡"}),"Quick Reference"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-3 bg-rose-800/30 rounded-lg border border-rose-700",children:[e.jsx("h3",{className:"font-bold text-rose-300 mb-2 text-sm",children:"Basic Syntax"}),e.jsx("code",{className:"text-xs text-rose-200 block bg-rose-900/50 p-2 rounded font-mono",children:`if condition; then
  commands
fi`})]}),e.jsxs("div",{className:"p-3 bg-indigo-800/30 rounded-lg border border-indigo-700",children:[e.jsx("h3",{className:"font-bold text-indigo-300 mb-2 text-sm",children:"With else"}),e.jsx("code",{className:"text-xs text-indigo-200 block bg-indigo-900/50 p-2 rounded font-mono",children:`if condition; then
  commands
else
  other_commands
fi`})]}),e.jsxs("div",{className:"p-3 bg-purple-800/30 rounded-lg border border-purple-700",children:[e.jsx("h3",{className:"font-bold text-purple-300 mb-2 text-sm",children:"With elif"}),e.jsx("code",{className:"text-xs text-purple-200 block bg-purple-900/50 p-2 rounded font-mono",children:`if condition1; then
  commands1
elif condition2; then
  commands2
else
  default_commands
fi`})]}),e.jsxs("div",{className:"p-3 bg-emerald-800/30 rounded-lg border border-emerald-700",children:[e.jsx("h3",{className:"font-bold text-emerald-300 mb-2 text-sm",children:"One-liner"}),e.jsx("code",{className:"text-xs text-emerald-200 block bg-emerald-900/50 p-2 rounded font-mono",children:'[ -f file.txt ] && echo "Exists" || echo "Missing"'})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-white mb-2 text-sm",children:"Memory Aid"}),e.jsxs("p",{className:"text-gray-300 text-xs",children:[e.jsx("strong",{children:"if"})," starts it",e.jsx("br",{}),e.jsx("strong",{children:"then"})," does it",e.jsx("br",{}),e.jsx("strong",{children:"elif"})," tries again",e.jsx("br",{}),e.jsx("strong",{children:"else"})," does other",e.jsx("br",{}),e.jsx("strong",{children:"fi"})," ends it"]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-indigo-800 to-purple-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"🎯"}),"Operator Quick Guide"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-indigo-700/30 rounded border border-indigo-600",children:[e.jsxs("div",{className:"flex justify-between items-center mb-1",children:[e.jsx("span",{className:"text-sm text-indigo-300",children:"String equal"}),e.jsx("code",{className:"text-xs text-indigo-200 bg-indigo-800 px-2 py-1 rounded",children:"="})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-sm text-indigo-300",children:"Numeric equal"}),e.jsx("code",{className:"text-xs text-indigo-200 bg-indigo-800 px-2 py-1 rounded",children:"-eq"})]})]}),e.jsxs("div",{className:"p-3 bg-purple-700/30 rounded border border-purple-600",children:[e.jsxs("div",{className:"flex justify-between items-center mb-1",children:[e.jsx("span",{className:"text-sm text-purple-300",children:"File exists"}),e.jsx("code",{className:"text-xs text-purple-200 bg-purple-800 px-2 py-1 rounded",children:"-e"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-sm text-purple-300",children:"Directory"}),e.jsx("code",{className:"text-xs text-purple-200 bg-purple-800 px-2 py-1 rounded",children:"-d"})]})]}),e.jsxs("div",{className:"p-3 bg-rose-700/30 rounded border border-rose-600",children:[e.jsxs("div",{className:"flex justify-between items-center mb-1",children:[e.jsx("span",{className:"text-sm text-rose-300",children:"AND (bash)"}),e.jsx("code",{className:"text-xs text-rose-200 bg-rose-800 px-2 py-1 rounded",children:"&&"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-sm text-rose-300",children:"OR (bash)"}),e.jsx("code",{className:"text-xs text-rose-200 bg-rose-800 px-2 py-1 rounded",children:"||"})]})]}),e.jsxs("div",{className:"p-3 bg-emerald-700/30 rounded border border-emerald-600",children:[e.jsxs("div",{className:"flex justify-between items-center mb-1",children:[e.jsx("span",{className:"text-sm text-emerald-300",children:"Empty string"}),e.jsx("code",{className:"text-xs text-emerald-200 bg-emerald-800 px-2 py-1 rounded",children:"-z"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-sm text-emerald-300",children:"Non-empty"}),e.jsx("code",{className:"text-xs text-emerald-200 bg-emerald-800 px-2 py-1 rounded",children:"-n"})]})]})]}),e.jsx("div",{className:"mt-6 p-3 bg-purple-700/40 rounded-lg",children:e.jsxs("p",{className:"text-purple-200 text-xs",children:[e.jsx("strong",{children:"Pro Tip:"})," In [[ ]], use ",e.jsx("code",{className:"bg-purple-800 px-1 rounded",children:"=="})," for pattern matching: ",e.jsx("code",{className:"bg-purple-800 px-1 rounded",children:"[[ $file == *.txt ]]"})]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-800 to-green-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"📋"}),"Conditional Checklist"]}),e.jsx("div",{className:"space-y-3",children:["Are all variables quoted?","Correct operator for data type?","Spaces around [ ] and operators?","then and fi present?","Tested with empty values?","Tested with spaces in values?","Using [[ ]] for bash scripts?","Exit status checked properly?"].map((s,d)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-emerald-700/30 rounded-lg border border-emerald-600 hover:border-emerald-400 transition-all duration-300 animate-[fadeIn_0.5s_ease-out]",style:{animationDelay:`${.5+d*.1}s`},children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-emerald-400 bg-gray-800 border-gray-600 rounded"}),e.jsx("span",{className:"text-emerald-100 text-sm",children:s})]},d))}),e.jsxs("div",{className:"mt-6 p-4 bg-emerald-700/40 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-white mb-2 text-sm",children:"Debugging Tip"}),e.jsxs("p",{className:"text-emerald-200 text-xs",children:["Add ",e.jsx("code",{className:"bg-emerald-800 px-1 rounded",children:"set -x"})," before conditionals to see how they evaluate."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-pink-800 to-rose-900 rounded-2xl p-6 shadow-xl hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"💡"}),"Think About..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-pink-700/30 rounded-lg border border-pink-600 hover:border-pink-400 transition-all duration-300",children:e.jsxs("p",{className:"text-pink-100 text-sm italic",children:[`"What's the difference between `,e.jsx("code",{className:"bg-pink-800/50 px-1 rounded",children:"[ $x ]"})," and ",e.jsx("code",{className:"bg-pink-800/50 px-1 rounded",children:'[ -n "$x" ]'}),' when $x is empty?"']})}),e.jsx("div",{className:"p-4 bg-rose-700/30 rounded-lg border border-rose-600 hover:border-rose-400 transition-all duration-300",children:e.jsxs("p",{className:"text-rose-100 text-sm italic",children:['"How would ',e.jsx("strong",{children:"Abhronila"}),` write a script that checks if a student's score is between 60 and 100 (inclusive)?"`]})}),e.jsx("div",{className:"p-4 bg-fuchsia-700/30 rounded-lg border border-fuchsia-600 hover:border-fuchsia-400 transition-all duration-300",children:e.jsxs("p",{className:"text-fuchsia-100 text-sm italic",children:['"Try: ',e.jsx("code",{className:"bg-fuchsia-800/50 px-1 rounded",children:"if [ ]; then echo true; else echo false; fi"}),' - what happens and why?"']})}),e.jsx("div",{className:"p-4 bg-red-700/30 rounded-lg border border-red-600 hover:border-red-400 transition-all duration-300",children:e.jsxs("p",{className:"text-red-100 text-sm italic",children:['"What advantage does ',e.jsx("code",{className:"bg-red-800/50 px-1 rounded",children:"[[ $file == *.txt ]]"})," have over ",e.jsx("code",{className:"bg-red-800/50 px-1 rounded",children:'[ "$file" = "*.txt" ]'}),'?"']})})]}),e.jsx("div",{className:"mt-6 text-center",children:e.jsx("button",{className:"px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all duration-300 text-sm font-medium",children:"Explore These Questions"})})]})]})]}),e.jsxs("div",{className:"flex justify-between items-center pt-8 border-t border-gray-300 dark:border-gray-700 animate-[fadeIn_0.8s_ease-out_0.8s_both]",children:[e.jsxs("a",{href:"#prev",className:"px-6 py-3 bg-gray-200 dark:bg-gray-800 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 group",children:[e.jsx("span",{className:"group-hover:-translate-x-1 transition-transform duration-300",children:"←"}),"Previous: Quoting Rules"]}),e.jsx("div",{className:"text-center text-gray-600 dark:text-gray-400 text-sm",children:"Topic 11 of 41 • Conditional Statements"}),e.jsxs("a",{href:"#next",className:"px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-all duration-300 flex items-center gap-2 group",children:["Next: File and Directory Tests",e.jsx("span",{className:"group-hover:translate-x-1 transition-transform duration-300",children:"→"})]})]})]}),e.jsx("style",{jsx:!0,children:`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `})]})},K=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),C=`#!/bin/bash
# Check if configuration file exists
CONFIG_FILE="/etc/myapp/config.json"

if [ -f "$CONFIG_FILE" ]; then
    echo "Configuration file found. Loading settings..."
    source "$CONFIG_FILE"
else
    echo "Error: Configuration file not found at $CONFIG_FILE"
    echo "Creating default configuration..."
    create_default_config
fi`,T=`#!/bin/bash
# Safely create backup directory
BACKUP_DIR="/var/backups/$(date +%Y%m%d)"

if [ ! -d "$BACKUP_DIR" ]; then
    echo "Creating backup directory: $BACKUP_DIR"
    mkdir -p "$BACKUP_DIR"
else
    echo "Backup directory already exists: $BACKUP_DIR"
fi

# Now safe to use the directory
cp -r /data/* "$BACKUP_DIR/"`,I=`#!/bin/bash
# Process only non-empty log files
LOG_DIR="/var/log/myapp"

for log_file in "$LOG_DIR"/*.log; do
    if [ -s "$log_file" ]; then
        echo "Processing: $log_file"
        analyze_log "$log_file"
    else
        echo "Skipping empty file: $log_file"
    fi
done`,L=`#!/bin/bash
# Complex validation: file exists AND is readable AND is not empty
DATA_FILE="/home/user/data.csv"

if [ -f "$DATA_FILE" ] && [ -r "$DATA_FILE" ] && [ -s "$DATA_FILE" ]; then
    echo "Data file is valid and ready for processing"
    process_data "$DATA_FILE"
else
    echo "Error: Data file validation failed"
    
    if [ ! -f "$DATA_FILE" ]; then
        echo "  - File does not exist"
    elif [ ! -r "$DATA_FILE" ]; then
        echo "  - File is not readable"
    elif [ ! -s "$DATA_FILE" ]; then
        echo "  - File is empty"
    fi
    
    exit 1
fi`,A=`#!/bin/bash
# Check file permissions before execution
SCRIPT_PATH="/usr/local/bin/myscript.sh"

if [ ! -f "$SCRIPT_PATH" ]; then
    echo "Error: Script not found at $SCRIPT_PATH"
    exit 1
fi

if [ ! -x "$SCRIPT_PATH" ]; then
    echo "Error: Script is not executable"
    echo "Attempting to make it executable..."
    chmod +x "$SCRIPT_PATH"
    
    # Verify the change worked
    if [ -x "$SCRIPT_PATH" ]; then
        echo "Script is now executable"
    else
        echo "Failed to make script executable"
        exit 1
    fi
fi

# Now safe to execute
"$SCRIPT_PATH" "$@"`,M=`#!/bin/bash
# Handle symbolic links properly
LINK_PATH="/tmp/mylink"

if [ -L "$LINK_PATH" ]; then
    echo "$LINK_PATH is a symbolic link"
    REAL_PATH=$(readlink -f "$LINK_PATH")
    echo "Points to: $REAL_PATH"
    
    # Check if the target exists
    if [ -e "$LINK_PATH" ]; then
        echo "Link target exists"
        process_file "$REAL_PATH"
    else
        echo "Warning: Link target does not exist (broken link)"
    fi
elif [ -f "$LINK_PATH" ]; then
    echo "$LINK_PATH is a regular file"
    process_file "$LINK_PATH"
else
    echo "$LINK_PATH is not a file or link"
fi`,P=()=>{const[a,m]=h.useState("f"),t=[{operator:"-f",name:"Regular File",description:"Tests if the path exists and is a regular file"},{operator:"-d",name:"Directory",description:"Tests if the path exists and is a directory"},{operator:"-e",name:"Exists",description:"Tests if the path exists (file or directory)"},{operator:"-s",name:"Non-empty",description:"Tests if the file exists and has size greater than 0"},{operator:"-r",name:"Readable",description:"Tests if the file exists and is readable"},{operator:"-w",name:"Writable",description:"Tests if the file exists and is writable"},{operator:"-x",name:"Executable",description:"Tests if the file exists and is executable"},{operator:"-L",name:"Symbolic Link",description:"Tests if the path exists and is a symbolic link"},{operator:"-O",name:"Owned by User",description:"Tests if the file exists and is owned by the current user"}];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"File and Directory Tests: -f, -d, -e, -s"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Learn how to check file types, permissions, and existence in shell scripts using test operators. Essential for robust script writing that handles filesystem operations safely."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),"Test Operator Prototype"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("h3",{className:"font-medium text-gray-700 dark:text-gray-300",children:"Signature"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:"test -f filename"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:"[ -f filename ]"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:"[[ -f filename ]]"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h3",{className:"font-medium text-gray-700 dark:text-gray-300",children:"Return Type"}),e.jsxs("div",{className:"p-3 bg-gray-100 dark:bg-gray-700 rounded",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400 font-mono",children:"Exit Status 0:"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300 ml-2",children:"Test condition is TRUE"})]}),e.jsxs("div",{className:"p-3 bg-gray-100 dark:bg-gray-700 rounded",children:[e.jsx("span",{className:"text-red-600 dark:text-red-400 font-mono",children:"Exit Status 1:"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300 ml-2",children:"Test condition is FALSE"})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Common Test Operators"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:t.map((i,x)=>e.jsxs("button",{onClick:()=>m(i.operator),className:o("p-4 rounded-xl transition-all duration-300 transform hover:scale-105",a===i.operator?"bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${x*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("div",{className:"font-mono text-lg font-bold mb-1",children:i.operator}),e.jsx("div",{className:"font-medium",children:i.name}),e.jsx("div",{className:"text-sm opacity-90",children:i.description})]},i.operator))})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-4",children:"Detailed Explanation"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-2",children:"Purpose"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"File and directory test operators allow shell scripts to check file system objects before performing operations on them. This prevents errors when files don't exist, aren't readable, or aren't the expected type."})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-2",children:"When & Why to Use"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Before reading from a file to ensure it exists and is readable"}),e.jsx("li",{children:"Before writing to a file to check permissions or create parent directories"}),e.jsx("li",{children:"In backup scripts to verify source files before copying"}),e.jsx("li",{children:"In installation scripts to check for existing configurations"}),e.jsx("li",{children:"To validate user input that represents file paths"})]})]}),e.jsxs("div",{className:"relative p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-4",children:"Decision Flow"}),e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4",children:[e.jsxs("div",{className:"text-center p-4 bg-white dark:bg-gray-700 rounded-lg shadow",children:[e.jsx("div",{className:"font-mono text-lg font-bold text-blue-600 dark:text-blue-400",children:"-f"}),e.jsx("div",{className:"text-sm",children:"Regular File"})]}),e.jsx("svg",{className:"w-8 h-8 text-gray-400 dark:text-gray-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})}),e.jsxs("div",{className:"text-center p-4 bg-white dark:bg-gray-700 rounded-lg shadow",children:[e.jsx("div",{className:"font-mono text-lg font-bold text-green-600 dark:text-green-400",children:"-d"}),e.jsx("div",{className:"text-sm",children:"Directory"})]}),e.jsx("svg",{className:"w-8 h-8 text-gray-400 dark:text-gray-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})}),e.jsxs("div",{className:"text-center p-4 bg-white dark:bg-gray-700 rounded-lg shadow",children:[e.jsx("div",{className:"font-mono text-lg font-bold text-red-600 dark:text-red-400",children:"-e"}),e.jsx("div",{className:"text-sm",children:"Exists Check"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Basic File Check"}),e.jsx(r,{fileModule:C,title:"Checking configuration file exists",highlightLines:[3,4,5]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila is writing a script that needs to read configuration from ",e.jsx("code",{className:"text-sm",children:"config.json"})," in Barrackpore. This check prevents errors if the file is missing."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Directory Creation with Check"}),e.jsx(r,{fileModule:T,title:"Safe directory creation",highlightLines:[3,4,5,6]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Debangshu needs to create a backup directory in Ichapur. This check avoids overwriting existing backups and ensures the directory is created only if needed."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"File Size Check"}),e.jsx(r,{fileModule:I,title:"Processing only non-empty files",highlightLines:[3,4,5]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina is processing log files from Shyamnagar. The ",e.jsx("code",{className:"text-sm",children:"-s"})," test ensures empty log files are skipped."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Usage Patterns"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Multiple Condition Tests"}),e.jsx(r,{fileModule:L,title:"Complex file validation",highlightLines:[3,4,5,6,7]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Combine multiple tests using ",e.jsx("code",{className:"text-sm",children:"&&"})," (AND) and ",e.jsx("code",{className:"text-sm",children:"||"})," (OR) for comprehensive validation."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Check File Permissions"}),e.jsx(r,{fileModule:A,title:"Permission validation before execution",highlightLines:[3,4,5,6,7,8]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Symbolic Link Handling"}),e.jsx(r,{fileModule:M,title:"Dealing with symbolic links",highlightLines:[3,4,5,6,7,8]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Beginner Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Forgetting spaces around brackets: ",e.jsx("code",{className:"text-sm",children:"[-f file]"})," vs ",e.jsx("code",{className:"text-sm",children:"[ -f file ]"})]}),e.jsxs("li",{children:["Using ",e.jsx("code",{className:"text-sm",children:"-e"})," when you really need ",e.jsx("code",{className:"text-sm",children:"-f"})," or ",e.jsx("code",{className:"text-sm",children:"-d"})]}),e.jsxs("li",{children:["Not quoting variables: ",e.jsx("code",{className:"text-sm",children:"[ -f $FILE ]"})," fails if $FILE has spaces"]}),e.jsxs("li",{children:["Confusing ",e.jsx("code",{className:"text-sm",children:"-s"})," (size) with success checks"]})]})]}),e.jsxs("div",{className:"p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Misconceptions"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-yellow-700 dark:text-yellow-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"text-sm",children:"-e"})," returns true for broken symbolic links"]}),e.jsxs("li",{children:[e.jsx("code",{className:"text-sm",children:"-s"})," checks for size > 0, not just existence"]}),e.jsx("li",{children:"Permission tests check effective user permissions, not file mode bits"}),e.jsxs("li",{children:["Tests don't follow symbolic links by default (use ",e.jsx("code",{className:"text-sm",children:"-h"})," or ",e.jsx("code",{className:"text-sm",children:"-L"}),")"]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Coding Standards"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Always quote variables: ",e.jsx("code",{className:"text-sm",children:'[ -f "$FILE" ]'})]}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-sm",children:"[[ ]]"})," for Bash scripts (safer with patterns)"]}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-sm",children:"[ ]"})," for POSIX compatibility"]}),e.jsxs("li",{children:["Prefer explicit tests over implicit: ",e.jsx("code",{className:"text-sm",children:"-f"})," over just ",e.jsx("code",{className:"text-sm",children:"-e"})]})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Readability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Add comments explaining why a test is needed"}),e.jsxs("li",{children:["Use meaningful variable names: ",e.jsx("code",{className:"text-sm",children:"config_file"})," not ",e.jsx("code",{className:"text-sm",children:"f"})]}),e.jsx("li",{children:"Group related tests with logical operators"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Maintainability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Define test conditions as variables for reuse"}),e.jsx("li",{children:"Create helper functions for complex validations"}),e.jsx("li",{children:"Log test results for debugging"}),e.jsx("li",{children:"Handle edge cases (spaces, special characters)"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Beginner-Safe Habits"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Test scripts with both existing and missing files"}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-sm",children:"set -u"})," to catch unset variables"]}),e.jsx("li",{children:"Validate all user-provided paths"}),e.jsx("li",{children:"Provide clear error messages when tests fail"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," What happens when you test a symbolic link with ",e.jsx("code",{className:"text-sm",children:"-f"}),"? Does it test the link itself or the target?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," The difference between ",e.jsx("code",{className:"text-sm",children:"[ -e broken_link ]"}),"and ",e.jsx("code",{className:"text-sm",children:"[ -L broken_link ]"})," when the link target is missing."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A test from ",e.jsx("code",{className:"text-sm",children:"[ ]"})," to ",e.jsx("code",{className:"text-sm",children:"[[ ]]"}),"and see how it handles variables with spaces without quotes."]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Always quote variables in tests"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{className:"text-sm",children:"-f"})," for files, ",e.jsx("code",{className:"text-sm",children:"-d"})," for directories"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"text-sm",children:"-e"})," checks existence, ",e.jsx("code",{className:"text-sm",children:"-s"})," checks size"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Test permissions before file operations"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["File tests are the ",e.jsx("strong",{children:"gatekeepers"})," of robust shell scripts. In production systems at Naihati, I've seen scripts fail because developers assumed files existed. Always validate before you operate. Remember: ",e.jsx("code",{className:"text-sm",children:"-f"})," and ",e.jsx("code",{className:"text-sm",children:"-d"}),"are more specific than ",e.jsx("code",{className:"text-sm",children:"-e"})," - use them when you know the expected type."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Swadeep and Abhronila, I emphasize: "Test early, fail gracefully." Create test scripts that deliberately use missing files, broken permissions, and empty files. This builds defensive scripting habits that prevent production outages.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Remember This"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"text-sm",children:"[[ ]]"})," is Bash-specific but safer. ",e.jsx("code",{className:"text-sm",children:"[ ]"}),"is POSIX but requires careful quoting. Choose based on your script's portability requirements. For internal tools at Barrackpore, I use ",e.jsx("code",{className:"text-sm",children:"[[ ]]"}),". For distribution, I stick with ",e.jsx("code",{className:"text-sm",children:"[ ]"}),"."]})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `})]})},X=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),F=`#!/bin/bash
# Process all PNG images in directory (Barrackpore project)
IMAGE_DIR="/home/students/barrackpore_project/images"

echo "Starting image conversion for Barrackpore project..."
count=0

for image in "$IMAGE_DIR"/*.png; do
    if [ -f "$image" ]; then
        # Extract filename without extension
        filename=$(basename "$image" .png)
        
        # Convert PNG to JPEG
        convert "$image" "$IMAGE_DIR/$filename.jpg"
        
        echo "Converted: $filename.png → $filename.jpg"
        count=$((count + 1))
    fi
done

echo "Conversion complete! Processed $count images."`,U=`#!/bin/bash
# Read server list and check status (Ichapur data center)
SERVER_LIST="/etc/ichapur_servers.txt"
LOG_FILE="/var/log/server_health.log"

echo "Starting server health check for Ichapur data center..."
timestamp=$(date "+%Y-%m-%d %H:%M:%S")
echo "[$timestamp] Health check started" >> "$LOG_FILE"

# Read servers line by line
while IFS= read -r server || [ -n "$server" ]; do
    # Skip empty lines and comments
    [[ -z "$server" || "$server" =~ ^# ]] && continue
    
    echo "Checking $server..."
    
    if ping -c 2 -W 1 "$server" > /dev/null 2>&1; then
        status="UP"
        echo "  ✓ $server is responding"
    else
        status="DOWN"
        echo "  ✗ $server is not responding"
    fi
    
    # Log result
    echo "[$timestamp] $server: $status" >> "$LOG_FILE"
    
    # Small delay to avoid overwhelming network
    sleep 0.5
    
done < "$SERVER_LIST"

echo "Health check complete. Results logged to $LOG_FILE"`,W=`#!/bin/bash
# Wait for database service to become available (Naihati deployment)
DATABASE_HOST="db.naihati.internal"
MAX_ATTEMPTS=30
ATTEMPT=1

echo "Waiting for database service at $DATABASE_HOST..."

until nc -z "$DATABASE_HOST" 5432; do
    if (( ATTEMPT > MAX_ATTEMPTS )); then
        echo "Error: Database not available after $MAX_ATTEMPTS attempts"
        exit 1
    fi
    
    echo "Attempt $ATTEMPT/$MAX_ATTEMPTS: Database not ready, waiting 5 seconds..."
    sleep 5
    ATTEMPT=$((ATTEMPT + 1))
done

echo "Database is available! Starting migration scripts..."
# Run database migrations here`,O=`#!/bin/bash
# Nested loops for complex processing
CLASSES=("ClassA" "ClassB" "ClassC")
SUBJECTS=("Math" "Science" "English")
YEARS=("2023" "2024")

echo "Processing student reports for multiple classrooms..."

for class in "\${CLASSES[@]}"; do
    echo "=== Processing $class ==="
    
    for subject in "\${SUBJECTS[@]}"; do
        echo "  Subject: $subject"
        
        for year in "\${YEARS[@]}"; do
            report_file="/reports/$class/$subject/$year.txt"
            
            if [ -f "$report_file" ]; then
                # Count students who passed
                passing_count=$(grep -c "PASS" "$report_file")
                total_count=$(wc -l < "$report_file")
                
                pass_percentage=$((passing_count * 100 / total_count))
                echo "    Year $year: $passing_count/$total_count passed ($pass_percentage%)"
            else
                echo "    Year $year: Report not found"
            fi
        done
    done
done

echo "Report processing complete!"`,R=()=>{const[a,m]=h.useState("for"),[t,i]=h.useState(1),x=[{type:"for",name:"For Loop",description:"Iterates over a list of items",useCase:"When you know exactly what items to process",color:"from-blue-500 to-cyan-600",icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})})},{type:"while",name:"While Loop",description:"Repeats while condition is true",useCase:"When you need to loop until a condition changes",color:"from-green-500 to-emerald-600",icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})},{type:"until",name:"Until Loop",description:"Repeats until condition becomes true",useCase:"When you need to wait for a condition to be met",color:"from-orange-500 to-red-600",icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})})}],c=[{name:"File Processing",description:"Process all files in a directory",loopType:"for",example:'for file in *.txt; do process "$file"; done'},{name:"Line Reading",description:"Read file line by line",loopType:"while",example:'while IFS= read -r line; do echo "$line"; done < file.txt'},{name:"Retry Logic",description:"Retry operation until success",loopType:"until",example:"until ping -c1 host; do sleep 5; done"},{name:"Counter Loop",description:"Loop with numeric sequence",loopType:"for",example:'for i in {1..10}; do echo "Iteration $i"; done'},{name:"Infinite Loop",description:"Loop until explicit break",loopType:"while",example:"while true; do process_data; sleep 60; done"},{name:"Array Iteration",description:"Loop through array elements",loopType:"for",example:'for item in "${array[@]}"; do echo "$item"; done'}],l=()=>{t<5?i(t+1):i(1)};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Loops: for, while, until with Practical Patterns"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the art of repetition in shell scripting. Learn how to automate repetitive tasks, process collections of data, and implement retry logic using Bash's powerful looping constructs."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-purple-600 dark:text-purple-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"})}),"Loop Types Overview"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-6",children:x.map((s,d)=>e.jsxs("button",{onClick:()=>m(s.type),className:o("p-5 rounded-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center text-center",a===s.type?`bg-gradient-to-r ${s.color} text-white shadow-lg`:"bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${d*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("div",{className:"mb-3",children:s.icon}),e.jsx("div",{className:"font-mono text-lg font-bold mb-1",children:s.name}),e.jsx("div",{className:"text-sm mb-2",children:s.description}),e.jsx("div",{className:"text-xs opacity-80 bg-black/10 dark:bg-white/10 px-2 py-1 rounded",children:s.useCase})]},s.type))}),e.jsxs("div",{className:"mt-6 p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white",children:"Loop Execution Flow"}),e.jsx("button",{onClick:l,className:"px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-300",children:"Next Iteration"})]}),e.jsx("div",{className:"flex items-center space-x-2 mb-4",children:[1,2,3,4,5].map(s=>e.jsx("div",{className:o("flex-1 h-2 rounded-full transition-all duration-500",s<=t?"bg-gradient-to-r from-green-500 to-emerald-600":"bg-gray-300 dark:bg-gray-600")},s))}),e.jsx("div",{className:"text-center",children:e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Iteration: ",e.jsxs("span",{className:"font-bold text-blue-600 dark:text-blue-400",children:[t,"/5"]})]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Loop Prototypes"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:o("p-4 rounded-xl transition-all duration-300",a==="for"?"bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-2 border-blue-200 dark:border-blue-700":"bg-gray-100 dark:bg-gray-700"),children:[e.jsxs("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"For Loop Syntax"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded mb-3",children:`for variable in list; do
    # Commands
    echo "$variable"
done`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded",children:`for (( i=0; i<10; i++ )); do
    echo "Iteration $i"
done`})]}),e.jsxs("div",{className:o("p-4 rounded-xl transition-all duration-300",a==="while"?"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-700":"bg-gray-100 dark:bg-gray-700"),children:[e.jsxs("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"While Loop Syntax"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded mb-3",children:`while [ condition ]; do
    # Commands
    echo "Running..."
done`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded",children:`while IFS= read -r line; do
    echo "$line"
done < input.txt`})]}),e.jsxs("div",{className:o("p-4 rounded-xl transition-all duration-300",a==="until"?"bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-2 border-orange-200 dark:border-orange-700":"bg-gray-100 dark:bg-gray-700"),children:[e.jsxs("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),"Until Loop Syntax"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded mb-3",children:`until [ condition ]; do
    # Commands
    echo "Waiting..."
done`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-50 dark:bg-gray-800 p-3 rounded",children:`until ping -c1 host > /dev/null; do
    sleep 5
done`})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Practical Loop Patterns"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8",children:c.map((s,d)=>e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl shadow hover:shadow-lg transition-all duration-300 hover:-translate-y-1",style:{animationDelay:`${d*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-3",children:[e.jsx("div",{className:o("p-2 rounded-lg mr-3",s.loopType==="for"&&"bg-blue-100 dark:bg-blue-900/30",s.loopType==="while"&&"bg-green-100 dark:bg-green-900/30",s.loopType==="until"&&"bg-orange-100 dark:bg-orange-900/30"),children:e.jsx("span",{className:o("font-mono text-xs font-bold",s.loopType==="for"&&"text-blue-600 dark:text-blue-400",s.loopType==="while"&&"text-green-600 dark:text-green-400",s.loopType==="until"&&"text-orange-600 dark:text-orange-400"),children:s.loopType})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white",children:s.name}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:s.description})]})]}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:s.example})]},s.name))})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"For Loop: Processing Files"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"File Operations"})]}),e.jsx(r,{fileModule:F,title:"Convert image files in Barrackpore project",highlightLines:[5,6,7,8]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to convert all PNG images in the Shyamnagar project directory to JPEG format. The for loop automatically processes each file matching the pattern."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"While Loop: Reading Configuration"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Data Processing"})]}),e.jsx(r,{fileModule:U,title:"Read server list from Ichapur data center",highlightLines:[5,6,7,8,9]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Debangshu manages multiple servers in the Ichapur data center. The while loop reads each server hostname from a file and performs health checks."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Until Loop: Service Availability Check"}),e.jsx("span",{className:"px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium",children:"System Monitoring"})]}),e.jsx(r,{fileModule:W,title:"Wait for database service to become available in Naihati",highlightLines:[5,6,7,8,9,10]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila needs to wait for the database service to start before running migration scripts in the Naihati deployment environment. The until loop retries until successful."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Advanced Pattern: Nested Loops"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium",children:"Complex Processing"})]}),e.jsx(r,{fileModule:O,title:"Process student data across multiple classrooms",highlightLines:[5,6,7,8,9,10,11,12]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Loop Control Statements"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"p-2 bg-red-100 dark:bg-red-900/30 rounded-lg mr-3",children:e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"break"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white",children:"Break Statement"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Exit the loop immediately"})]})]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded",children:`for file in *.log; do
    if [ ! -s "$file" ]; then
        echo "Found empty log file"
        break  # Exit loop
    fi
done`})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-3",children:e.jsx("span",{className:"font-bold text-blue-600 dark:text-blue-400",children:"continue"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white",children:"Continue Statement"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Skip to next iteration"})]})]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded",children:`for i in {1..10}; do
    if (( i % 2 == 0 )); then
        continue  # Skip even numbers
    fi
    echo "Odd: $i"
done`})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Infinite Loops"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Forgetting to update the condition in while/until loops"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`count=1
while [ $count -le 10 ]; do
    echo "Count: $count"
    # Forgot: count=$((count + 1))
done`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Always ensure loop conditions eventually become false"]})]}),e.jsxs("div",{className:"p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Word Splitting Issues"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," For loops splitting filenames with spaces"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`for file in *.txt; do  # Splits "my file.txt" into "my" and "file.txt"
    echo "$file"
done`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Use ",e.jsx("code",{className:"text-sm",children:"find"})," with ",e.jsx("code",{className:"text-sm",children:"-print0"})," or quote variables"]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Subshell Problems"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Pipes create subshells, variables don't persist"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`count=0
echo "file1
file2" | while read file; do
    count=$((count + 1))
done
echo "Count: $count"  # Prints 0`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Use process substitution or avoid pipes in loops"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-sm",children:"find -exec"})," for large file operations"]}),e.jsx("li",{children:"Avoid unnecessary commands inside loops"}),e.jsx("li",{children:"Pre-compute values outside loops when possible"}),e.jsx("li",{children:"Use appropriate loop type for the task"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Readability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use descriptive variable names in loops"}),e.jsx("li",{children:"Add comments explaining complex loop logic"}),e.jsx("li",{children:"Keep loop bodies focused and small"}),e.jsx("li",{children:"Extract complex logic into functions"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Safety"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Always quote variables in loops"}),e.jsxs("li",{children:["Set ",e.jsx("code",{className:"text-sm",children:"set -e"})," for error handling"]}),e.jsx("li",{children:"Add timeout mechanisms for long-running loops"}),e.jsx("li",{children:"Validate data before processing in loops"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Debugging"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{className:"text-sm",children:"set -x"})," to trace loop execution"]}),e.jsx("li",{children:"Add echo statements for debugging"}),e.jsx("li",{children:"Test loops with small datasets first"}),e.jsx("li",{children:"Check edge cases (empty lists, errors)"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," When should you use a for loop vs a while loop for processing files? Consider performance, readability, and error handling."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," The difference in behavior between",e.jsx("code",{className:"text-sm mx-1",children:"while read line"})," and",e.jsx("code",{className:"text-sm mx-1",children:"for line in $(cat file)"}),". Which preserves whitespace?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A for loop that processes ",e.jsx("code",{className:"text-sm",children:"*.txt"})," files to handle filenames with spaces correctly. What modifications are needed?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{className:"text-sm",children:"for"})," when you have a known list of items"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{className:"text-sm",children:"while"})," when condition controls loop execution"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Always quote variables inside loops to handle spaces"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Add safeguards against infinite loops"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Loops are where shell scripting truly shines. In production environments across Barrackpore and Shyamnagar, I've seen well-written loops process millions of files efficiently. Remember: ",e.jsx("strong",{children:"Always test with edge cases"})," - empty directories, files with special characters, and permission errors. A loop that works with normal data might fail catastrophically with edge cases."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["When teaching Tuhina and Abhronila, I emphasize starting with simple loops and gradually adding complexity. First, echo the loop variable. Then add the actual processing. Finally, add error handling. This incremental approach helps debug issues early. Also, practice with ",e.jsx("code",{className:"text-sm",children:"set -x"})," to see exactly what the loop is doing."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance Wisdom"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["For processing thousands of files in Ichapur's log directories, I prefer ",e.jsx("code",{className:"text-sm",children:"find -exec"}),"over shell loops. But for configuration processing or data validation, loops are perfect. Know your tools:",e.jsx("code",{className:"text-sm",children:"for"})," for lists, ",e.jsx("code",{className:"text-sm",children:"while"})," for streams,",e.jsx("code",{className:"text-sm",children:"until"})," for waiting. Each has its sweet spot."]})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),q=`#!/bin/bash
# Simple grade management system for Barrackpore school
echo "=== Barrackpore School Grade Management ==="
echo "1. Add student grade"
echo "2. View class average"
echo "3. Generate report"
echo "4. Exit"
read -p "Enter your choice (1-4): " choice

case "$choice" in
    "1")
        echo "Adding new student grade..."
        read -p "Enter student name: " student
        read -p "Enter grade (0-100): " grade
        echo "$student: $grade" >> grades.txt
        echo "Grade added successfully!"
        ;;
    "2")
        echo "Calculating class average..."
        if [ -f grades.txt ] && [ -s grades.txt ]; then
            total=0
            count=0
            while IFS=: read -r name score; do
                total=$((total + score))
                count=$((count + 1))
            done < grades.txt
            average=$((total / count))
            echo "Class average: $average"
        else
            echo "No grades found. Add grades first."
        fi
        ;;
    "3")
        echo "Generating report..."
        if [ -f grades.txt ]; then
            echo "=== Grade Report ===" > report.txt
            date >> report.txt
            echo "=================" >> report.txt
            cat grades.txt >> report.txt
            echo "Report saved to report.txt"
        else
            echo "No grades available for report."
        fi
        ;;
    "4")
        echo "Exiting grade management system."
        exit 0
        ;;
    *)
        echo "Error: Invalid choice. Please enter 1-4."
        exit 1
        ;;
esac
`,B=`#!/bin/bash
# Complete CLI tool for Ichapur server management
VERSION="1.2.0"
SERVER_CONFIG="/etc/ichapur/servers.conf"

show_help() {
    echo "Ichapur Server Management Tool v$VERSION"
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  start     Start all servers"
    echo "  stop      Stop all servers"
    echo "  restart   Restart all servers"
    echo "  status    Check server status"
    echo "  backup    Create server backup"
    echo "  logs      View server logs"
    echo ""
    echo "Options:"
    echo "  -h, --help     Show this help message"
    echo "  -v, --version  Show version information"
    echo "  -f FILE        Use alternate config file"
}

show_status() {
    echo "=== Server Status ==="
    if [ -f "$SERVER_CONFIG" ]; then
        while IFS= read -r server; do
            [[ -z "$server" || "$server" =~ ^# ]] && continue
            if ping -c 1 -W 2 "$server" > /dev/null 2>&1; then
                echo "✓ $server: ONLINE"
            else
                echo "✗ $server: OFFLINE"
            fi
        done < "$SERVER_CONFIG"
    else
        echo "Config file not found: $SERVER_CONFIG"
    fi
}

# Parse command line arguments
case "$1" in
    start)
        echo "Starting Ichapur servers..."
        # Start server logic here
        ;;
    stop)
        echo "Stopping Ichapur servers..."
        # Stop server logic here
        ;;
    restart)
        echo "Restarting Ichapur servers..."
        # Restart logic here
        ;;
    status)
        show_status
        ;;
    backup)
        echo "Creating server backup..."
        timestamp=$(date +%Y%m%d_%H%M%S)
        backup_dir="/backups/ichapur_$timestamp"
        mkdir -p "$backup_dir"
        # Backup logic here
        echo "Backup created: $backup_dir"
        ;;
    logs)
        echo "Viewing server logs..."
        tail -f /var/log/ichapur/*.log
        ;;
    -h|--help)
        show_help
        ;;
    -v|--version)
        echo "Ichapur Server Management Tool v$VERSION"
        ;;
    *)
        echo "Error: Unknown command '$1'"
        echo "Use '$0 --help' for usage information."
        exit 1
        ;;
esac`,D=`#!/bin/bash
# File type handler for Shyamnagar data center
process_file() {
    local file="$1"
    
    case "$file" in
        *.csv)
            echo "Processing CSV file: $file"
            # Validate CSV format
            if head -1 "$file" | grep -q ","; then
                record_count=$(wc -l < "$file")
                echo "  Records: $((record_count - 1))"  # Subtract header
            else
                echo "  Warning: May not be valid CSV"
            fi
            ;;
        *.json)
            echo "Processing JSON file: $file"
            # Validate JSON
            if python3 -m json.tool "$file" > /dev/null 2>&1; then
                echo "  Valid JSON format"
            else
                echo "  Error: Invalid JSON"
            fi
            ;;
        *.log)
            echo "Processing log file: $file"
            # Count error lines
            error_count=$(grep -c -i "error\\|fail\\|critical" "$file")
            warning_count=$(grep -c -i "warning" "$file")
            echo "  Errors: $error_count, Warnings: $warning_count"
            ;;
        *.sql)
            echo "Processing SQL file: $file"
            # Check for dangerous operations
            if grep -q -i "drop table\\|delete from" "$file"; then
                echo "  WARNING: Contains dangerous operations!"
            fi
            ;;
        *.sh)
            echo "Processing shell script: $file"
            # Check syntax
            if bash -n "$file"; then
                echo "  Syntax: OK"
            else
                echo "  Syntax: ERROR"
            fi
            ;;
        *.gz|*.bz2|*.xz)
            echo "Processing compressed file: $file"
            # Check if we can decompress
            if [[ "$file" == *.gz ]]; then
                if gzip -t "$file"; then
                    echo "  Compression: Valid gzip"
                else
                    echo "  Compression: Corrupted"
                fi
            fi
            ;;
        *)
            echo "Unknown file type: $file"
            echo "  Skipping processing..."
            ;;
    esac
}

# Main execution
for file in "$@"; do
    if [ -f "$file" ]; then
        process_file "$file"
        echo "---"
    else
        echo "File not found: $file"
    fi
done`,G=`#!/bin/bash
# Nested case statements for multi-level menu
main_menu() {
    echo "=== Naihati Database Management ==="
    echo "1. User Management"
    echo "2. Database Operations"
    echo "3. Backup & Recovery"
    echo "4. Exit"
    read -p "Select main category: " main_choice
    
    case "$main_choice" in
        1)
            echo "=== User Management ==="
            echo "1. Add user"
            echo "2. Delete user"
            echo "3. List users"
            echo "4. Back to main"
            read -p "Select option: " user_choice
            
            case "$user_choice" in
                1)
                    read -p "Enter username: " username
                    echo "Adding user: $username"
                    # Add user logic
                    ;;
                2)
                    read -p "Enter username to delete: " username
                    echo "Deleting user: $username"
                    # Delete user logic
                    ;;
                3)
                    echo "Listing all users..."
                    # List users logic
                    ;;
                4)
                    main_menu
                    ;;
                *)
                    echo "Invalid user management option"
                    ;;
            esac
            ;;
        2)
            echo "=== Database Operations ==="
            echo "1. Create database"
            echo "2. Drop database"
            echo "3. List databases"
            read -p "Select option: " db_choice
            
            case "$db_choice" in
                1)
                    read -p "Enter database name: " dbname
                    echo "Creating database: $dbname"
                    ;;
                2)
                    read -p "Enter database name to drop: " dbname
                    echo "Dropping database: $dbname"
                    ;;
                3)
                    echo "Listing databases..."
                    ;;
                *)
                    echo "Invalid database option"
                    ;;
            esac
            ;;
        3)
            echo "=== Backup & Recovery ==="
            echo "1. Create backup"
            echo "2. Restore from backup"
            echo "3. Schedule backup"
            read -p "Select option: " backup_choice
            # Backup case logic would go here
            ;;
        4)
            echo "Exiting..."
            exit 0
            ;;
        *)
            echo "Invalid main menu option"
            main_menu
            ;;
    esac
}

# Start the menu system
main_menu`,H=`#!/bin/bash
# Comprehensive error handling with case statements
handle_error() {
    local error_code="$1"
    local context="$2"
    
    case "$error_code" in
        0)
            echo "Success: $context completed successfully."
            ;;
        1)
            echo "Error: General error in $context."
            ;;
        2)
            echo "Error: Misuse of shell builtins in $context."
            ;;
        126)
            echo "Error: Command invoked cannot execute in $context."
            ;;
        127)
            echo "Error: Command not found in $context."
            ;;
        128)
            echo "Error: Invalid argument to exit in $context."
            ;;
        130)
            echo "Error: Script terminated by Control-C in $context."
            ;;
        255)
            echo "Error: Exit status out of range in $context."
            ;;
        *)
            if (( error_code > 128 && error_code <= 148 )); then
                signal=$((error_code - 128))
                echo "Error: Terminated by signal $signal in $context."
            elif (( error_code > 148 )); then
                echo "Error: Unknown exit status $error_code in $context."
            else
                echo "Error: Exit code $error_code in $context."
            fi
            ;;
    esac
}

# Example usage
check_file() {
    local file="$1"
    
    if [ ! -e "$file" ]; then
        handle_error 1 "File existence check for '$file'"
        return 1
    fi
    
    if [ ! -r "$file" ]; then
        handle_error 126 "File read permission check for '$file'"
        return 126
    fi
    
    echo "File '$file' is accessible."
    return 0
}

# Test the error handling
echo "Testing error handling in Barrackpore system..."

# Test case 1: Non-existent file
check_file "/nonexistent/file.txt"
result=$?
handle_error $result "File check for non-existent file"

echo "---"

# Test case 2: Existing file
check_file "/etc/passwd"
result=$?
handle_error $result "File check for /etc/passwd"

echo "---"

# Test case 3: Command not found
nonexistent_command 2>/dev/null
result=$?
handle_error $result "Running nonexistent command"`,z=()=>{const[a,m]=h.useState("simple"),[t,i]=h.useState(""),[x,c]=h.useState(""),l=[{id:"simple",name:"Simple Case",description:"Basic pattern matching with literals",useCase:"Menu options, status codes, simple matching",color:"from-blue-500 to-cyan-600"},{id:"pattern",name:"Pattern Matching",description:"Wildcards and glob patterns in cases",useCase:"File extensions, partial matches, ranges",color:"from-green-500 to-emerald-600"},{id:"menu",name:"Menu-Driven",description:"Complete interactive menu systems",useCase:"CLI tools, configuration menus, user interfaces",color:"from-purple-500 to-pink-600"},{id:"nested",name:"Nested Cases",description:"Case statements within cases",useCase:"Complex decision trees, multi-level menus",color:"from-orange-500 to-red-600"}],s=[{value:"1",label:"View System Status",description:"Check CPU, memory, and disk usage"},{value:"2",label:"Backup Files",description:"Create backup of important files"},{value:"3",label:"Update System",description:"Check for and install updates"},{value:"4",label:"View Logs",description:"Display system log files"},{value:"q",label:"Quit",description:"Exit the program"}],d=n=>{switch(i(n),n){case"1":c(`✓ System Status:
  CPU: 24%  Memory: 3.2G/16G  Disk: 45%
  All systems normal in Barrackpore server.`);break;case"2":c(`✓ Starting backup...
  Backing up /home/students/projects/
  Backup saved to /backups/2024-01-15/`);break;case"3":c(`✓ Checking for updates...
  5 packages available for update.
  Run 'sudo apt upgrade' to install.`);break;case"4":c(`✓ Recent log entries:
  [INFO] User login: Swadeep
  [INFO] Backup completed
  [WARN] High memory usage at 22:00`);break;case"q":c(`✗ Exiting system management tool.
  Thank you for using the Barrackpore Server Manager.`);break;default:c("✗ Invalid selection. Please choose a valid option.")}};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Case Statement for Menu-Driven Programs"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the powerful `case` statement for creating clean, readable, and maintainable menu-driven interfaces in shell scripts. Learn pattern matching, fall-through logic, and professional menu design patterns."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Case Statement Prototype"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Basic Syntax"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-4 rounded",children:`case "$variable" in
    pattern1)
        # Commands for pattern1
        ;;
    pattern2)
        # Commands for pattern2
        ;;
    pattern3|pattern4)
        # Commands for pattern3 OR pattern4
        ;;
    *)
        # Default case (catch-all)
        ;;
esac`})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Key Characteristics"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"Return Type"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Exit status of last executed command in matched case"})]}),e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"Purpose"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Multi-way branching based on pattern matching"})]}),e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"When to Use"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Menu systems, command dispatch, status code handling"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Interactive Menu Demo"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"System Management Menu"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Select an option to see the case statement in action:"}),e.jsx("div",{className:"space-y-2",children:s.map((n,g)=>e.jsx("button",{onClick:()=>d(n.value),className:o("w-full p-4 rounded-lg transition-all duration-300 text-left transform hover:scale-[1.02]",t===n.value?"bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"),style:{animationDelay:`${g*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:o("w-8 h-8 rounded-full flex items-center justify-center mr-3",t===n.value?"bg-white/30":n.value==="q"?"bg-red-100 dark:bg-red-900/30":"bg-blue-100 dark:bg-blue-900/30"),children:e.jsx("span",{className:o("font-bold",t===n.value?"text-white":n.value==="q"?"text-red-600 dark:text-red-400":"text-blue-600 dark:text-blue-400"),children:n.value})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:n.label}),e.jsx("div",{className:"text-sm opacity-80",children:n.description})]})]})},n.value))})]})}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Case Statement Execution"}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Selected Option:"}),e.jsx("div",{className:"font-mono text-lg font-bold text-blue-600 dark:text-blue-400",children:t?`"${t}"`:"None selected"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Case Statement Output:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap font-mono",children:`case "$selected_option" in
    ${t?`${t})`:"    # Waiting for selection..."}
        ${x||"        # Output will appear here..."}
    ${t?"    ;;":""}
esac`})]}),x&&e.jsxs("div",{className:"mt-4 p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Actual Output:"}),e.jsx("pre",{className:"text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:x})]})]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Pattern Matching Capabilities"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8",children:l.map((n,g)=>e.jsxs("button",{onClick:()=>m(n.id),className:o("p-4 rounded-xl transition-all duration-300 transform hover:scale-105",a===n.id?`bg-gradient-to-r ${n.color} text-white shadow-lg`:"bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${g*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("div",{className:"font-semibold mb-1",children:n.name}),e.jsx("div",{className:"text-sm mb-2",children:n.description}),e.jsx("div",{className:"text-xs opacity-80 bg-black/10 dark:bg-white/10 px-2 py-1 rounded",children:n.useCase})]},n.id))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Common Patterns"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:'"start"|"begin") # Exact match for start OR begin'}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"[Yy]|[Yy][Ee][Ss]) # Case-insensitive yes"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"*.txt) # All .txt files"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"[0-9]) # Single digit 0-9"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"[a-zA-Z]*) # Starts with letter"})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Advanced Patterns"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"???) # Exactly three characters"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"[[:digit:]]) # POSIX character class for digits"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"*[!0-9]*) # Contains non-digit"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"@(opt1|opt2)) # Extended glob: opt1 OR opt2"})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Simple Menu System"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Basic Menu"})]}),e.jsx(r,{fileModule:q,title:"Student grade management system for Barrackpore school",highlightLines:[6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to create a simple menu for managing student grades in the Barrackpore school system. The case statement handles each menu option cleanly."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"File Type Handler"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Pattern Matching"})]}),e.jsx(r,{fileModule:D,title:"Process different file types in Shyamnagar data center",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina is processing various file types in the Shyamnagar data center. The case statement uses pattern matching to handle different file extensions appropriately."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Complete CLI Tool"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium",children:"Production Ready"})]}),e.jsx(r,{fileModule:B,title:"System administration tool for Ichapur servers",highlightLines:[9,10,11,12,13,14,15,16,17,18,19,20,21]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Debangshu manages multiple servers in Ichapur and needs a robust administration tool. This case statement handles commands, subcommands, and help text."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Case Statement Techniques"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Complex Decision Tree"}),e.jsx(r,{fileModule:G,title:"Nested case statements for multi-level menus",highlightLines:[10,11,12,13,14,15,16,17,18,19,20,21,22]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Nested case statements allow for complex menu hierarchies. However, consider extracting deeply nested logic into functions for better readability."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Robust Error Handling"}),e.jsx(r,{fileModule:H,title:"Comprehensive error handling with case statements",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Best Practice:"})," Always include a default case (`*`)`) to handle unexpected inputs gracefully. This prevents scripts from failing silently."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Case vs If-Else: When to Use Which"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Use Case Statement When..."]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Matching against multiple exact strings"}),e.jsx("li",{children:"Working with simple patterns/wildcards"}),e.jsx("li",{children:"Creating menu-driven interfaces"}),e.jsx("li",{children:"Dispatching commands based on input"}),e.jsx("li",{children:"Code needs to be readable and maintainable"}),e.jsx("li",{children:"Pattern matching is required"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Use If-Else When..."]}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Testing complex boolean conditions"}),e.jsx("li",{children:"Comparing numeric values"}),e.jsx("li",{children:"Checking file attributes/permissions"}),e.jsx("li",{children:"Need arithmetic comparisons"}),e.jsx("li",{children:"Testing multiple unrelated conditions"}),e.jsx("li",{children:"Need to execute commands in conditions"})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Rule of Thumb"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"If you have 3 or more `elif` statements checking the same variable against different values, you should probably use a `case` statement instead. Case statements are generally more readable for string/pattern matching scenarios."})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Forgot Double Semicolons"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Missing `;;` causes fall-through to next case"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`case "$choice" in
    "1")
        echo "Option 1"  # Missing ;;
    "2")
        echo "Option 2"
        ;;
esac`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Always terminate each case with `;;` (except the last if using `*`))"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Pattern Order Issues"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," More specific patterns after wildcards never match"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`case "$file" in
    *)           # This matches everything!
        echo "Wildcard"
        ;;
    *.txt)
        echo "Text file"  # Never reached
        ;;
esac`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Place more specific patterns before wildcards"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Unquoted Variables"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Unquoted variables cause word splitting"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`case $input in  # Should be "$input"
    "pattern")
        echo "Matched"
        ;;
esac`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Always quote variables in case statements"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Readability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use consistent indentation (4 spaces per level)"}),e.jsx("li",{children:"Align closing `esac` with opening `case`"}),e.jsx("li",{children:"Comment complex pattern logic"}),e.jsx("li",{children:"Keep case bodies short (extract to functions if long)"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Maintainability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Always include a default case (`*`))"}),e.jsx("li",{children:"Group related patterns together"}),e.jsx("li",{children:"Use variables for repeated patterns"}),e.jsx("li",{children:"Order patterns from specific to general"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Safety"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Always quote the tested variable"}),e.jsx("li",{children:"Validate input before case statement when possible"}),e.jsx("li",{children:"Handle errors within each case"}),e.jsx("li",{children:"Use `exit` codes appropriately in cases"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Case statements are generally faster than long if-elif chains"}),e.jsx("li",{children:"Order frequently matched patterns first"}),e.jsx("li",{children:"Avoid expensive commands in patterns"}),e.jsx("li",{children:"Consider using functions for complex case bodies"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," How would you handle case-insensitive menu options? Consider both the pattern approach and transforming the input before the case statement."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."}),' The difference between `*.txt` and `.*.txt` patterns. Which one matches "report.txt" and which one matches ".hidden.txt"?']})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A case statement that uses `break` in some cases to use `;;` instead. What's the difference in behavior, and when would you use each?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Always quote the variable: ",e.jsx("code",{className:"text-sm",children:'"$choice"'})]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["End each case with ",e.jsx("code",{className:"text-sm",children:";;"})," (except last with `*`))"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use `*`)) as default case to handle unexpected input"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Order patterns from specific to general"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_3.0s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["The case statement is one of the most underutilized features in shell scripting. In production systems across Naihati and Ichapur, I've replaced miles of if-elif chains with clean case statements, reducing bugs by 40%. Remember: ",e.jsx("strong",{children:"case statements are for pattern matching, not complex logic"}),". If you find yourself putting lots of logic in a case body, extract it to a function."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Abhronila and Tuhina, I emphasize starting with simple exact matches before moving to patterns. Create a "pattern playground" script where they can test different patterns against various inputs. This hands-on approach helps internalize how `*`, `?`, and character classes work. Also, practice converting if-elif chains to case statements - it\'s an excellent exercise in code refactoring.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Production Wisdom"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"In the Barrackpore server management system, we use case statements for command dispatch. Each command handler is a separate function, and the case statement just calls the appropriate function. This separation makes the code testable and maintainable. Also, always log which case was matched - it's invaluable for debugging production issues in Shyamnagar."})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `})]})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"}));export{Y as T,K as a,X as b,J as c,Z as d};
