import{b as i,j as e,a9 as b}from"./vendor-react-core-ChRuzK86.js";import{S as r}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";import{F as y}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const N=[{question:"What does the `echo` command do?",shortAnswer:"Displays a line of text (or variable values) to the standard output.",explanation:"`echo` is used in shell scripts and command line to print messages, variable values, or generate output.",hint:"It's the shell equivalent of `print` in Python or `Console.WriteLine` in C#.",level:"basic",codeExample:"echo 'Hello, World!'"},{question:"What is the difference between single and double quotes with `echo`?",shortAnswer:"Single quotes preserve literal text; double quotes expand variables and command substitutions.",explanation:"Inside double quotes, `$var` is expanded; inside single quotes, it's literal `$var`.",hint:"Use double quotes when you want variable values; single quotes for fixed strings.",level:"intermediate",codeExample:`name=Debangshu
echo 'Hello $name' # Hello $name
echo "Hello $name" # Hello Debangshu`},{question:"How do you print text without a trailing newline using `echo`?",shortAnswer:"Use the `-n` option: `echo -n 'Text'`",explanation:"Normally echo adds a newline; `-n` suppresses it, useful for prompts.",hint:"Alternatively, use `printf` for complete control.",level:"basic",codeExample:"echo -n 'Enter your name: '; read name"},{question:"What does `echo -e` do?",shortAnswer:"Enables interpretation of backslash escape sequences (e.g., `\\n`, `\\t`).",explanation:"With `-e`, special characters like newline, tab, and backspace become functional.",hint:"`echo -e 'Line1\\nLine2'` prints two lines.",level:"intermediate",codeExample:"echo -e 'Name\\tAge\\nAlice\\t30\\nBob\\t25'"},{question:"How can you print a literal backslash using `echo`?",shortAnswer:"Use `echo -E '\\\\'` or `echo '\\\\'` (with single quotes).",explanation:"Without `-e`, backslash is literal; with `-e`, you need to double it: `\\\\` prints one backslash.",hint:"To be portable, use `printf '\\\\n'`",level:"advanced",codeExample:"echo 'C:\\\\Users\\\\Sukanta'"},{question:"Why does `echo $var` collapse multiple spaces?",shortAnswer:"Because the shell performs word splitting on the unquoted variable, reducing multiple spaces to a single separator.",explanation:'Always double-quote variables: `echo "$var"` preserves spacing.',hint:"Quote to keep formatting.",level:"intermediate",codeExample:`var='   spaced   '
echo $var   # spaced (single spaces)
echo "$var" #   spaced   `},{question:"How can you print a variable that contains special characters without expansion?",shortAnswer:"Use single quotes: `echo '$var'` or escape each special character.",explanation:"Single quotes prevent all expansions. For partial, use double quotes and backslashes.",hint:'`echo "The cost is \\$10"` prints $10.',level:"intermediate",codeExample:"echo 'There is no $variable here'"},{question:"Is `echo` portable across different Unix-like systems?",shortAnswer:"Not completely; options like `-n` and `-e` are implemented inconsistently, especially between Bash and POSIX sh.",explanation:"For maximum portability, use `printf` instead of `echo` for complex formatting.",hint:"`printf` is the recommended alternative.",level:"expert",codeExample:`printf '%s
' 'Hello'   # portable newline`},{question:"How do you redirect `echo` output to a file?",shortAnswer:"Use `>` to overwrite or `>>` to append: `echo 'Hello' > file.txt`",explanation:"The redirection sends stdout to a file instead of the terminal.",hint:"Use `>>` to add to end of file.",level:"basic",codeExample:`echo 'First line' > output.txt
echo 'Second line' >> output.txt`},{question:"How can you display an error message to stderr with `echo`?",shortAnswer:"Redirect stderr: `echo 'Error message' >&2`",explanation:"`>&2` redirects stdout (file descriptor 1) to stderr (file descriptor 2).",hint:"Useful in scripts to separate normal output from errors.",level:"intermediate",codeExample:"echo 'Something went wrong' >&2"},{question:"What is the difference between `echo` and `printf`?",shortAnswer:"`echo` is simpler but less portable; `printf` offers formatted output and is more reliable across systems.",explanation:"`printf` requires a format string and does not automatically add newline.",hint:"Use `printf` when you need precise control or cross-platform compatibility.",level:"advanced",codeExample:`printf 'Name: %s
Age: %d
' 'Tuhina' 22`},{question:"How can you print a colored message using `echo`?",shortAnswer:"Use ANSI escape codes with `echo -e`: `echo -e '\\033[31mRed\\033[0m'`",explanation:"ANSI sequences change text color, background, and style; reset with `\\033[0m`.",hint:"Define variables for colors to reuse.",level:"expert",codeExample:"RED='\\033[0;31m'; NC='\\033[0m'; echo -e \"${RED}Error${NC}\""},{question:"Why does `echo -n` sometimes not work in some shells?",shortAnswer:"The `-n` option is not POSIX; some older shells (like original Bourne shell) do not support it.",explanation:"POSIX `echo` does not define any options; `-n` is a common extension but not guaranteed.",hint:"Use `printf '%s' 'text'` for portability.",level:"expert",codeExample:"printf 'No newline here'"},{question:"How do you print a backspace character with `echo`?",shortAnswer:"`echo -e 'abc\\b\\b'` prints 'a' (deletes 'b' and 'c').",explanation:"`\\b` sends backspace; the effect depends on terminal.",hint:"Carriage return `\\r` is more useful for overwriting lines.",level:"advanced",codeExample:"echo -e '12345\\b\\b\\bAB'  # prints 12AB5"},{question:"How can you print multiple lines using a single `echo`?",shortAnswer:"Use `echo -e 'Line1\\nLine2\\nLine3'` or use a heredoc.",explanation:"With `-e`, `\\n` creates newlines. Or embed actual newlines inside quotes.",hint:"Triple quotes are not available; just press Enter inside quotes.",level:"basic",codeExample:`echo -e 'First
Second
Third'`},{question:"What happens if you `echo` a variable that contains command substitution?",shortAnswer:"If double-quoted, the command runs and its output is echoed; if single-quoted, it's literal.",explanation:"Command substitution `$(cmd)` executes `cmd` and replaces with its output.",hint:'`echo "Today is $(date)"` prints date.',level:"intermediate",codeExample:'echo "The current directory is $(pwd)"'},{question:"How do you prevent `echo` from interpreting options?",shortAnswer:'Use `echo -- "-n"` (if supported) or use `printf \'%s\\n\' "-n"`.',explanation:"Some echoes treat `-n` as an option; `--` marks end of options.",hint:"Portable: `printf '%s\\n' '-n'`.",level:"expert",codeExample:"echo -- '-n message'"},{question:"Can `echo` produce binary output?",shortAnswer:"Not directly; `echo` outputs text. For binary, use `printf` or `xxd`.",explanation:"You can output escape sequences like `\\x41` with `echo -e`, but better to use `printf`.",hint:"`printf '\\x41\\x42\\x43'` outputs 'ABC'.",level:"expert",codeExample:"printf '\\x48\\x65\\x6c\\x6c\\x6f'"},{question:"Why does `echo` sometimes add extra spaces between arguments?",shortAnswer:"Because `echo` separates its arguments with a single space by default.",explanation:"If you pass multiple arguments, `echo` joins them with a space. Use one quoted string to avoid.",hint:'`echo "Hello   World"` preserves multiple spaces.',level:"basic",codeExample:`echo Hello   World   # Hello World (single space)
echo "Hello   World"   # Hello   World`},{question:"How can you use `echo` to create a multi-line variable?",shortAnswer:"Use `echo -e` with `\\n` and assign: `multiline=$(echo -e 'Line1\\nLine2')`",explanation:`Or use a heredoc: \`multiline=$(cat <<EOF
Line1
Line2
EOF)\``,hint:"Variables can contain newlines if quoted correctly.",level:"advanced",codeExample:`msg=$(echo -e 'First line\\nSecond line'); echo "$msg"`},{question:"What is the difference between `echo` in bash and sh?",shortAnswer:"Bash's `echo` supports `-e`, `-n`, `-E`; POSIX `sh` may not support any options.",explanation:"In `/bin/sh` (often dash), `echo` does not interpret escapes; you must use `printf`.",hint:"Write portable scripts using `printf`.",level:"expert",codeExample:`#!/bin/sh
printf 'Hello\\n'`},{question:"How can you print environment variables using `echo`?",shortAnswer:"`echo $HOME`, `echo $PATH`, or `env | grep`.",explanation:"All environment variables are available as shell variables.",hint:'`echo "User: $USER, Home: $HOME"`.',level:"basic",codeExample:'echo "My shell is $SHELL"'},{question:"How do you suppress the trailing newline in a way that works on all systems?",shortAnswer:"Use `printf '%s' 'text'` instead of `echo -n`.",explanation:"`printf` is POSIX and does not add newline unless you specify `\\n`.",hint:"`printf` is the portable solution.",level:"advanced",codeExample:"printf 'Prompt: '; read answer"},{question:"Can `echo` be used to display the exit status of the last command?",shortAnswer:"Yes, `echo $?` prints the exit status of the previous command.",explanation:"`$?` holds the exit code; `echo` prints it.",hint:'Useful for debugging scripts: `command; echo "Exit code: $?"`',level:"intermediate",codeExample:"ls /nonexistent; echo $?"},{question:"How do you print a large block of text without escaping every line?",shortAnswer:"Use a heredoc: `cat << EOF ... EOF` or `echo` with multiline string.",explanation:"Heredoc allows natural multiline input.",hint:"`cat << 'EOF' ... EOF` preserves formatting.",level:"intermediate",codeExample:`cat << 'EOF'
This is line 1
This is line 2
EOF`},{question:"What does `echo {1..5}` do?",shortAnswer:"Brace expansion: prints `1 2 3 4 5`.",explanation:"The shell expands the braces before `echo` sees them.",hint:"`echo {a..z}` prints alphabet.",level:"basic",codeExample:"echo {1..10}"},{question:"How can you clear the terminal using `echo`?",shortAnswer:"`echo -e '\\033[2J\\033[H'` sends ANSI clear screen and home cursor.",explanation:"Not as portable as `clear` command but works on many terminals.",hint:"Just use `clear` command.",level:"advanced",codeExample:"echo -e '\\033[2J\\033[H'"},{question:"Why does `echo` in a script sometimes output 'missing argument'?",shortAnswer:"Because the variable is empty, and `echo` with no arguments prints a blank line (not an error).",explanation:"If you intend to print nothing, it's fine. To detect empty, check before echoing.",hint:'`echo "${var:-default}"` provides a default.',level:"intermediate",codeExample:'unset var; echo "$var"   # prints blank line'},{question:"How can you echo a literal dollar sign?",shortAnswer:"Use single quotes: `echo '$100'` or escape: `echo \"\\$100\"`.",explanation:"Double quotes require escaping `$` to prevent variable expansion.",hint:"`echo 'Price: $10'`",level:"basic",codeExample:'echo "The cost is \\$5.00"'},{question:"What is the difference between `echo` and `cat` when displaying a file?",shortAnswer:"`echo` prints its arguments; `cat` prints file contents. `echo $(<file)` can print a file but poorly.",explanation:"Use `cat` for files; `echo` for strings.",hint:'`cat file.txt` is proper; `echo "$(<file.txt)"` is messy.',level:"basic",codeExample:"echo 'Hello' > test; cat test"}],E=`#!/bin/bash
# echo_basic.sh - Basic usage of echo

echo "=== Basic Echo Examples ==="

echo "1. Simple greeting:"
echo "Hello, Swadeep!"

echo -e "\\n2. Multiple arguments:"
echo "Welcome to" "Barrackpore" "!"

echo -e "\\n3. With variables:"
name="Tuhina"
echo "Hello, $name"

echo -e "\\n4. Command substitution:"
echo "Today is $(date +%A), $(date +%B) $(date +%d)"

echo -e "\\n5. Without newline (-n):"
echo -n "Loading "
sleep 1
echo -n "."
sleep 1
echo " Done"`,A=`#!/bin/bash
# echo_options.sh - Exploring -n, -e, -E options

echo "=== Echo Options Demo ==="

echo "1. Default (adds newline):"
echo "Line 1"; echo "Line 2"

echo -e "\\n2. Suppress newline with -n:"
echo -n "This line" && echo " continues"

echo -e "\\n3. Enable escapes with -e:"
echo -e "First line\\nSecond line\\nThird line"

echo -e "\\n4. Tab stops:"
echo -e "Column1\\tColumn2\\tColumn3"

echo -e "\\n5. Backspace and carriage return:"
echo -e "12345\\b\\b\\bABC"   # deletes 3 chars
echo -e "Loading...\\rDone   "

echo -e "\\n6. Disable escapes with -E (default):"
echo -E "This is a literal \\\\n backslash-n"

# Note: on some systems, /bin/sh may not support -e
echo "Note: Options may vary; use 'man echo'."`,C=`#!/bin/bash
# echo_variables.sh - Displaying variables with echo

echo "=== Variables and Quoting ==="

student="Abhronila"
marks=88
subject="Science"

echo "1. Double quotes (expand variables):"
echo "Student $student scored $marks in $subject"

echo -e "\\n2. Single quotes (literal):"
echo 'Student $student scored $marks in $subject'

echo -e "\\n3. Preserving spaces with quotes:"
message="   Keep these spaces   "
echo "Without quotes: $message"
echo "With quotes:   \\"$message\\""

echo -e "\\n4. Combining variables and text:"
echo "\${student}'s result: \${marks}%"

echo -e "\\n5. Using echo with array:"
fruits=("Apple" "Banana" "Cherry")
echo "First fruit: \${fruits[0]}"
echo "All fruits: \${fruits[@]}"`,S=`#!/bin/bash
# echo_formatting.sh - Advanced formatting with colors and escapes

echo "=== Formatting Output ==="

# Color definitions
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[0;33m'
BLUE='\\033[0;34m'
PURPLE='\\033[0;35m'
CYAN='\\033[0;36m'
WHITE='\\033[0;37m'
NC='\\033[0m' # No Color

echo -e "\${RED}1. Red text\${NC}"
echo -e "\${GREEN}2. Green text\${NC}"
echo -e "\${YELLOW}3. Yellow text\${NC}"
echo -e "\${BLUE}4. Blue text\${NC}"
echo -e "\${PURPLE}5. Purple text\${NC}"
echo -e "\${CYAN}6. Cyan text\${NC}"
echo -e "\${WHITE}7. White text\${NC}"

echo -e "\\n8. Bold text:"
echo -e "\\033[1mBold text\\033[0m"

echo -e "\\n9. Underlined:"
echo -e "\\033[4mUnderlined text\\033[0m"

echo -e "\\n10. Blinking (not all terminals):"
echo -e "\\033[5mBlinking text\\033[0m"

echo -e "\\n11. Background colors:"
echo -e "\\033[41mRed background\\033[0m"
echo -e "\\033[42mGreen background\\033[0m"
echo -e "\\033[44mBlue background\\033[0m"

echo -e "\\n12. Combining styles:"
echo -e "\\033[1;31;44mBold Red on Blue\\033[0m"

echo -e "\\n13. Progress bar simulation:"
for i in {1..20}; do
    echo -ne "\\r["
    for ((j=1; j<=i; j++)); do echo -ne "#"; done
    for ((j=i; j<20; j++)); do echo -ne " "; done
    echo -ne "] $((i*5))%"
    sleep 0.1
done
echo -e "\\nFinished!"`,q=()=>{const x=new Date().getFullYear()-1998,[t,m]=i.useState("Hello, Barrackpore!"),[s,u]=i.useState(""),[o,h]=i.useState(""),[n,p]=i.useState(!1);return i.useEffect(()=>{p(!0),setTimeout(()=>p(!1),300);let c=t;s==="-n"?c=t+" (no newline)":s==="-e"?c=t.replace(/\\n/g,`
`).replace(/\\t/g,"    "):s==="-E"&&(c=t),h(c)},[t,s]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-red-500 bg-clip-text text-transparent mb-4",children:"📢 The `echo` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Display text, variables, and formatted messages — the most fundamental output command in Unix/Linux."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Try echo live"]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Text to echo:"}),e.jsx("input",{type:"text",value:t,onChange:c=>m(c.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono",placeholder:"Enter text..."})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Options:"}),e.jsxs("select",{value:s,onChange:c=>u(c.target.value),className:"px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700",children:[e.jsx("option",{value:"",children:"None (default with newline)"}),e.jsx("option",{value:"-n",children:"-n (no newline)"}),e.jsx("option",{value:"-e",children:"-e (enable escapes: \\n, \\t)"}),e.jsx("option",{value:"-E",children:"-E (disable escapes, default)"})]})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:["echo ",s,' "',t,'"']})]}),e.jsx("pre",{className:b("whitespace-pre-wrap transition-opacity duration-300",n?"opacity-70":"opacity-100"),children:o})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 `echo` is used in almost every shell script to provide feedback to the user."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `echo`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"echo"})," command is one of the simplest and most frequently used utilities. It outputs its arguments to standard output (usually the terminal), separated by spaces and followed by a newline."]}),e.jsx("p",{children:'From printing "Hello World" to displaying variable values, `echo` is the foundation of user interaction in shell scripts.'})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"echo [OPTIONS] [STRING...]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Display a line of text."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Writes output to stdout (exit 0 unless write error)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," In every script that needs to give feedback, show variable values, or format output."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"User prompts:"})," ",e.jsx("code",{className:"text-sm",children:'echo -n "Enter your name: "; read name'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Debugging scripts:"})," ",e.jsx("code",{className:"text-sm",children:'echo "Variable value is: $var"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Generating file content:"})," ",e.jsx("code",{className:"text-sm",children:'echo "Hello" > file.txt'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Shell prompt customization:"})," Displaying system info in PS1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Progress indicators:"})," ",e.jsx("code",{className:"text-sm",children:'echo -n "."; sleep 1; echo " Done"'})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Print without newline:"})," ",e.jsx("code",{className:"text-sm",children:'echo -n "Message"'})," (or ",e.jsx("code",{children:"printf"})," for portability)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Enable escape sequences:"})," ",e.jsx("code",{className:"text-sm",children:'echo -e "Line1\\nLine2"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Print literal backslashes:"})," ",e.jsx("code",{className:"text-sm",children:'echo -E "C:\\\\Users"'})," or use single quotes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use variable expansion:"})," ",e.jsx("code",{className:"text-sm",children:'echo "Today is $(date)"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Colorize output with ANSI codes:"})," ",e.jsx("code",{className:"text-sm",children:'echo -e "\\e[31mRed text\\e[0m"'})]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"📢 How `echo` Works"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"180",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"110",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. User types"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:'echo "Hello World"'}),e.jsx("line",{x1:"200",y1:"70",x2:"250",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow5)"}),e.jsx("rect",{x:"260",y:"30",width:"180",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"350",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"2. Parse arguments"}),e.jsx("text",{x:"350",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"options, whitespace handling"}),e.jsx("line",{x1:"440",y1:"70",x2:"490",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow5)"}),e.jsx("rect",{x:"500",y:"30",width:"180",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"590",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Process escapes"}),e.jsx("text",{x:"590",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"if -e, convert \\n, \\t etc."}),e.jsx("line",{x1:"680",y1:"70",x2:"730",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow5)"}),e.jsx("rect",{x:"740",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"810",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Output"}),e.jsx("text",{x:"810",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"Hello World + newline"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow5",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Arguments → parsing → escaping → stdout"}),e.jsx("circle",{cx:"810",cy:"180",r:"15",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"810",y:"184",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"You see"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(r,{fileModule:E,title:"Basic Echo Usage",highlightLines:[4,8,12]}),e.jsx(r,{fileModule:A,title:"Options: -n, -e, -E",highlightLines:[5,10,15]}),e.jsx(r,{fileModule:C,title:"Displaying Variables",highlightLines:[6,12,18]}),e.jsx(r,{fileModule:S,title:"Formatting with Colors & Escapes",highlightLines:[8,16,24]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Portability issues:"})," Options like `-e`, `-n` vary between shells (bash, dash, zsh). Use `printf` for consistent behavior."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Variables not expanded inside single quotes:"})," ",e.jsx("code",{className:"text-sm",children:"echo '$HOME'"})," prints $HOME, not the path."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Double quoting to preserve spaces:"})," ",e.jsx("code",{className:"text-sm",children:"echo $var"}),' collapses spaces; use `echo "$var"`.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Escape sequences need `-e`:"})," Without `-e`, `\\n` prints literally."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Leading dashes misinterpreted as options:"}),' Use `echo -- "-n"` or `printf`.']})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always quote variables:"}),' `echo "$variable"` to prevent word splitting.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use `printf` for complex formatting:"})," It's more predictable across platforms."]}),e.jsx("li",{children:e.jsx("strong",{children:"For user prompts, use `echo -n` or `printf` to keep input on same line."})}),e.jsx("li",{children:e.jsx("strong",{children:'Use `echo` to debug: insert `echo "DEBUG: var=$var"` during development.'})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Redirect error messages to stderr:"})," ",e.jsx("code",{className:"text-sm",children:'echo "Error" >&2'})]})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:'What happens if you type `echo "Hello   World"`? How many spaces appear?'}),e.jsx("li",{children:"Why would you use `echo -n` in a script?"}),e.jsx("li",{children:"How can you print a newline without `-e`? (Hint: use `echo $'\\n'` in bash)"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can print text with `echo`."}),e.jsx("li",{children:"✅ Can print variables using double quotes."}),e.jsx("li",{children:"✅ Knows the difference between single and double quotes."}),e.jsx("li",{children:"✅ Can suppress newline with `-n`."}),e.jsx("li",{children:"✅ Can enable escape sequences with `-e`."}),e.jsx("li",{children:"✅ Understands that `echo` is not always portable and may fallback to `printf`."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(y,{title:"Frequently Asked Questions about echo Command",questions:N})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",x," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"}),' Start with `echo "Hello, World!"` to get students comfortable. Then show `echo $HOME`, `echo "Today is $(date)"`, and finally colored output. Emphasize that `echo` is their primary debugging tool.']}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," Many students get confused between `echo` and `printf`. Explain that `echo` is simpler but `printf` is more reliable for complex formatting. Show both and let them choose."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that asks for a user's name, then prints a personalized greeting with ASCII art using `echo -e`. This combines variables, escapes, and creativity."]})]})]})})]})},re=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),$=[{question:"What does `gzip` stand for and what does it do?",shortAnswer:"GNU zip – a file compression utility that reduces file size using DEFLATE algorithm.",explanation:"`gzip` compresses single files, replacing the original with a `.gz` extension by default.",hint:"It's similar to WinZip but command-line and standard on Unix.",level:"basic",codeExample:"gzip myfile.txt   # creates myfile.txt.gz"},{question:"How can you compress a file while keeping the original?",shortAnswer:"Use `gzip -k file` or `gzip -c file > file.gz`.",explanation:"`-k` (keep) is GNU extension; `-c` writes to stdout and you redirect to a new file.",hint:"`-k` is simpler; `-c` is portable.",level:"intermediate",codeExample:"gzip -k data.txt   # keeps data.txt and creates data.txt.gz"},{question:"What is the default compression level of `gzip`?",shortAnswer:"6 (range 1-9, where 1 is fastest, 9 is best compression).",explanation:"Level 6 balances speed and compression ratio. Higher levels use more CPU but produce smaller files.",hint:"`gzip -1` for quick compression, `-9` for archives.",level:"basic",codeExample:"gzip -9 largefile.txt   # best compression"},{question:"How do you decompress a `.gz` file?",shortAnswer:"Use `gunzip file.gz` or `gzip -d file.gz`.",explanation:"Both restore the original file and remove the `.gz` extension.",hint:"`gunzip` is equivalent to `gzip -d`.",level:"basic",codeExample:"gunzip archive.gz   # restores archive"},{question:"Why does `gzip` not compress directories?",shortAnswer:"`gzip` only compresses individual files; directories need to be archived first using `tar`.",explanation:"Combine `tar` and `gzip` to create `.tar.gz` archives.",hint:"Use `tar -czf archive.tar.gz directory/`.",level:"intermediate",codeExample:"tar -czf backup.tar.gz /home/user/data/"},{question:"How can you see the contents of a `.gz` file without decompressing?",shortAnswer:"Use `zcat file.gz` or `gzip -dc file.gz`.",explanation:"`zcat` outputs the decompressed data to stdout; `gzcat` on some systems.",hint:"Pipe to `less` for viewing: `zcat file.gz | less`.",level:"intermediate",codeExample:"zcat logfile.gz | grep 'error'"},{question:"What does `gzip -t` do?",shortAnswer:"Tests the integrity of a compressed file without decompressing it.",explanation:"Returns exit code 0 if the file is valid, non-zero if corrupt.",hint:"Use before deleting originals to ensure backup is valid.",level:"advanced",codeExample:"gzip -t important.gz && echo 'OK'"},{question:"How can you compress multiple files into a single `.gz`?",shortAnswer:"You cannot directly; you must first archive them with `tar`, then compress the tar.",explanation:"`tar` combines files into one stream; `gzip` compresses that stream.",hint:"`tar -czf archive.tar.gz file1 file2 file3`",level:"advanced",codeExample:"tar -czf allfiles.tar.gz *.txt"},{question:"What is the difference between `gzip` and `zip`?",shortAnswer:"`gzip` compresses single files; `zip` compresses multiple files into a single archive (with directory structure).",explanation:"`gzip` uses DEFLATE; `zip` also uses DEFLATE but includes file metadata and can store multiple entries.",hint:"`gzip` is common on Unix; `zip` is more cross-platform.",level:"intermediate",codeExample:"zip archive.zip file1 file2   # vs gzip file1; gzip file2"},{question:"How can you see the compression ratio achieved by `gzip`?",shortAnswer:"Use `gzip -l file.gz` or `gzip -v` during compression.",explanation:"`-l` lists compressed size, uncompressed size, ratio, and filename.",hint:"`gzip -l` works on `.gz` files only.",level:"intermediate",codeExample:"gzip -l data.gz"},{question:"Why does `gzip` sometimes produce a file larger than the original?",shortAnswer:"For very small files or already compressed data, the overhead of the gzip header and Huffman tables can outweigh savings.",explanation:"Compression works best on repetitive data; random or pre-compressed data may expand slightly.",hint:"Use `gzip` only on text, logs, or uncompressed formats.",level:"advanced",codeExample:"echo 'abc' | gzip > small.gz; ls -l small.gz   # may be larger"},{question:"How can you compress a file to a specific naming suffix?",shortAnswer:"Use `-S .suffix` or redirect output: `gzip -c file > file.custom`.",explanation:"The default suffix is `.gz`; you can change it but standard tools expect `.gz`.",hint:"Not recommended unless you have a specific need.",level:"expert",codeExample:"gzip -S .z file.txt   # creates file.txt.z"},{question:"What is `pigz` and how is it different from `gzip`?",shortAnswer:"`pigz` (parallel gzip) compresses using multiple threads for speed on multi-core systems.",explanation:"`pigz` produces the same format as `gzip` and is a drop-in replacement for faster compression.",hint:"Install `pigz` for large files on servers with many cores.",level:"expert",codeExample:"pigz -9 largefile.txt"},{question:"Can `gzip` compress from stdin and output to stdout?",shortAnswer:"Yes, `gzip -c` reads stdin and writes to stdout; often used in pipelines.",explanation:"Example: `tar cf - dir | gzip -c > dir.tar.gz`",hint:"This is how `tar -z` works internally.",level:"advanced",codeExample:"cat largefile.txt | gzip -c > file.gz"},{question:"How do you force `gzip` to overwrite existing output files?",shortAnswer:"Use `-f` (force) option.",explanation:"Without `-f`, `gzip` will refuse to overwrite an existing compressed file.",hint:"`gzip -f file.txt` overwrites file.txt.gz.",level:"intermediate",codeExample:"gzip -f already_compressed.txt"},{question:"What does the `-n` option do in `gzip`?",shortAnswer:"Prevents storing the original filename and timestamp in the compressed file.",explanation:"Useful for anonymizing or when the original name is irrelevant; results in slightly smaller output.",hint:"`-N` (opposite) stores the name (default).",level:"expert",codeExample:"gzip -n secret.log   # no original name stored"},{question:"Why does `gzip` remove the original file by default?",shortAnswer:"Historical design to save disk space; it's assumed you don't need the uncompressed version after compression.",explanation:"Use `-k` (keep) if you want to retain the original.",hint:"Back up important files before compression.",level:"basic",codeExample:"gzip -k mydata.csv   # keeps mydata.csv"},{question:"How can you recursively compress all files in a directory tree?",shortAnswer:"Use `find` in combination with `gzip` or `tar -czf`.",explanation:"`find . -type f -exec gzip {} \\;` compresses each file individually.",hint:"To create a single archive, use `tar -czf archive.tar.gz dir/`.",level:"advanced",codeExample:"find logs/ -name '*.log' -exec gzip {} \\;"},{question:"What is the difference between `gzip -d` and `gunzip`?",shortAnswer:"No difference; `gunzip` is often a symlink to `gzip -d`.",explanation:"Both decompress `.gz` files.",hint:"Use whichever is more memorable.",level:"basic",codeExample:"gzip -d file.gz   # same as gunzip file.gz"},{question:"How can you view the last few lines of a compressed log file?",shortAnswer:"`zcat file.gz | tail` or `gzip -dc file.gz | tail`.",explanation:"`zcat` is a shortcut for `gzip -dc`.",hint:"`zless` and `zmore` also work for paging.",level:"intermediate",codeExample:"zcat syslog.gz | tail -20"},{question:"What does the `--rsyncable` option do (GNU gzip)?",shortAnswer:"Makes the compressed output more friendly to `rsync` by reducing changes between similar compressed versions.",explanation:"Useful for backups where you ry sync incremental changes.",hint:"Adds a small overhead but improves rsync efficiency.",level:"expert",codeExample:"gzip --rsyncable data.log"},{question:"How can you apply `gzip` to a device file (e.g., `/dev/sda`)?",shortAnswer:"You can but it's rarely useful; use `dd if=/dev/sda | gzip > sda.gz`.",explanation:"Compresses the entire raw device; can restore with `gunzip -c sda.gz | dd of=/dev/sda`.",hint:"Extremely dangerous if misused.",level:"expert",codeExample:"dd if=/dev/zero bs=1M count=10 | gzip > zeros.gz"},{question:"Why does `gzip` on a JPEG or MP4 file not reduce size much?",shortAnswer:"Because those formats are already compressed using specialized algorithms (lossy).",explanation:"`gzip` expects redundancy; modern media formats have very little redundancy.",hint:"Only compress uncompressed data (text, logs, raw audio) for significant gains.",level:"intermediate",codeExample:"gzip photo.jpg   # negligible reduction"},{question:"How can you change the suffix created by `gzip`?",shortAnswer:"Use `-S .suffix`. Example: `gzip -S .z file.txt` produces `file.txt.z`.",explanation:"Standard tools expect `.gz`, so only use if you have custom needs.",hint:"Most decompression tools still work if you rename to `.gz`.",level:"expert",codeExample:"gzip -S .compressed data.bin"},{question:"What is the maximum compression level in `gzip` and is higher always better?",shortAnswer:"Level 9 is maximum; higher gives smaller files but much slower compression.",explanation:"For very large files, level 9 may be worth it; for small files, default 6 is fine.",hint:"Time your compression to see if level 9 is worth the wait.",level:"intermediate",codeExample:"time gzip -9 bigfile.txt"},{question:"How do you compress a file but keep both the original and the compressed version in a script?",shortAnswer:"Use `gzip -k` or `gzip -c` with redirection.",explanation:"`-k` is simplest; `-c` is more portable.",hint:"Check if `-k` is supported (GNU gzip does, BSD may not).",level:"intermediate",codeExample:"gzip -k data.txt || gzip -c data.txt > data.txt.gz"},{question:"What is the difference between `gzip` and `bzip2`?",shortAnswer:"`bzip2` compresses more effectively (smaller output) but is slower than `gzip`.",explanation:"`bzip2` uses Burrows-Wheeler transform; `gzip` uses LZ77. For archival, `xz` is even better.",hint:"Use `bzip2` for maximum compression where speed isn't critical.",level:"advanced",codeExample:"bzip2 -k file.txt   # creates file.txt.bz2"},{question:"How can you compress a file and see the progress?",shortAnswer:"Use `pv` (pipe viewer) with `gzip`: `pv file | gzip > file.gz`.",explanation:"`pv` shows progress, ETA, and throughput.",hint:"Install `pv` if not present; great for large files.",level:"expert",codeExample:"pv bigfile.log | gzip > bigfile.log.gz"},{question:"What happens if you `gzip` a symbolic link?",shortAnswer:"By default, `gzip` follows the link and compresses the target file, replacing the symlink with a compressed file.",explanation:"Use `-f` cautiously; to compress the link itself, you would need to archive first.",hint:"Backup symlinks with `tar` instead.",level:"advanced",codeExample:"ln -s realfile.txt link.txt; gzip link.txt   # compresses realfile.txt"},{question:"How can you preserve timestamps when compressing?",shortAnswer:"`gzip` by default preserves the original file's timestamp in the gzip header; use `-n` to disable.",explanation:"Decompression with `gunzip` restores the timestamp unless `-n` was used.",hint:"Test with `stat` before and after.",level:"intermediate",codeExample:"gzip file.txt; gunzip file.txt.gz; stat file.txt   # same timestamp"}],W=`#!/bin/bash
# gzip_basic.sh - Basic compression examples

echo "=== Basic gzip Usage ==="

# Create a test file
echo "Creating test file with repetitive text..."
for i in {1..100}; do echo "This is line $i of repetitive text for compression testing."; done > test.txt
ls -lh test.txt

echo -e "\\n1. Compress test.txt (default level 6):"
gzip test.txt
ls -lh test.txt.gz

echo -e "\\n2. Decompress back to original:"
gunzip test.txt.gz
ls -lh test.txt

echo -e "\\n3. Compress while keeping original (-k):"
gzip -k test.txt
ls -lh test.txt test.txt.gz

echo -e "\\n4. Compress to custom output name using -c:"
gzip -c test.txt > custom.gz
ls -lh custom.gz

echo -e "\\n5. Display compression stats with -v:"
gzip -v -c test.txt > /dev/null

# Cleanup
rm -f test.txt test.txt.gz custom.gz`,P=`#!/bin/bash
# gzip_options.sh - Exploring compression levels and options

echo "=== Gzip Options Demo ==="

# Create a test file
dd if=/dev/urandom of=random.bin bs=1M count=5 2>/dev/null
echo "Created random.bin (5MB) - hard to compress"

echo -e "\\nCreating highly compressible text file..."
for i in {1..1000}; do echo "abcdefghijklmnopqrstuvwxyz$i"; done > text.txt
ls -lh text.txt

echo -e "\\n1. Fastest compression (level 1):"
time gzip -1 -c text.txt > text_level1.gz
ls -lh text_level1.gz

echo -e "\\n2. Default compression (level 6):"
time gzip -6 -c text.txt > text_level6.gz
ls -lh text_level6.gz

echo -e "\\n3. Best compression (level 9):"
time gzip -9 -c text.txt > text_level9.gz
ls -lh text_level9.gz

echo -e "\\n4. Test integrity (-t):"
gzip -t text_level9.gz && echo "File is valid"

echo -e "\\n5. List compressed file info with -l:"
gzip -l text_level9.gz

# Cleanup
rm -f random.bin text.txt text_level*.gz`,U=`#!/bin/bash
# gzip_multiple.sh - Compressing multiple files

echo "=== Multiple File Compression ==="

# Create multiple files
for f in file1.log file2.log file3.log; do
    echo "Log entry for $(date)" > $f
    for i in {1..100}; do echo "Data line $i" >> $f; done
done
echo "Created file1.log, file2.log, file3.log"

echo -e "\\n1. Compressing multiple files one by one:"
gzip -v file1.log file2.log file3.log
ls -lh *.gz

echo -e "\\n2. Decompress all .gz files:"
gunzip -v *.gz
ls -lh *.log

echo -e "\\n3. Using wildcards: compress all .log files"
gzip *.log
ls -lh *.gz

echo -e "\\n4. Recursive compression with find:"
mkdir -p testdir/subdir
echo "Content" > testdir/fileA.txt
echo "Content" > testdir/subdir/fileB.txt
find testdir -name "*.txt" -exec gzip {} \\;
find testdir -name "*.gz" -ls

# Cleanup
rm -rf testdir file*.log *.gz`,_=`#!/bin/bash
# gzip_scripting.sh - Using gzip in scripts

echo "=== Scripting with gzip ==="

# Function to compress a file with timestamp
compress_with_timestamp() {
    local file=$1
    if [ -f "$file" ] && [ ! -f "$file.gz" ]; then
        gzip -k "$file"
        echo "$(date): Compressed $file" >> compress.log
        echo "Compressed: $file"
    else
        echo "Skipping $file (already compressed or missing)"
    fi
}

# Create sample files
echo "Creating sample files..."
for i in {1..5}; do
    echo "Data for file $i" > "data_$i.txt"
done

echo -e "\\n1. Conditional compression:"
for f in data_*.txt; do
    compress_with_timestamp "$f"
done

echo -e "\\n2. Compress only if size > 1KB (simulate):"
for f in data_*.txt.gz; do
    size=$(stat -c%s "$f")
    if [ $size -gt 1024 ]; then
        echo "$f is already >1KB (not compressing further)"
    else
        echo "$f is small"
    fi
done

echo -e "\\n3. Backup old logs (older than 7 days):"
# Simulate old files
touch -t 202503010000 old_log.log
touch new_log.log
find . -name "*.log" -type f -mtime +7 -exec gzip {} \\; 2>/dev/null
echo "Compressed old logs:"
ls -l *.gz 2>/dev/null

echo -e "\\n4. Cleanup compressed files older than 30 days:"
# find . -name "*.gz" -type f -mtime +30 -delete
echo "(Simulated: would delete old gz files)"

echo -e "\\nLog entries:"
cat compress.log

# Cleanup
rm -f data_*.txt data_*.gz old_log.log new_log.log compress.log`,T=()=>{const x=new Date().getFullYear()-1998,[t,m]=i.useState(6),[s,u]=i.useState("1048576"),[o,h]=i.useState(""),[n,p]=i.useState(!1),[l,c]=i.useState(!1),[a,g]=i.useState(!1);return i.useEffect(()=>{p(!0),setTimeout(()=>p(!1),300);const d=1-t/20,w=Math.floor(parseInt(s)*Math.max(.1,d));h(w.toLocaleString())},[t,s]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent mb-4",children:"🗜️ The `gzip` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Compress files to save disk space and bandwidth — using the Lempel-Ziv (LZ77) compression algorithm."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Simulate gzip compression"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Original file size (bytes):"}),e.jsx("input",{type:"number",value:s,onChange:d=>u(d.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 font-mono"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Compression level (1-9):"}),e.jsx("input",{type:"range",min:"1",max:"9",value:t,onChange:d=>m(parseInt(d.target.value)),className:"w-full"}),e.jsxs("div",{className:"text-center text-sm",children:[t," (1=fast, 9=best)"]})]})]}),e.jsxs("div",{className:"flex gap-4 mb-4",children:[e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:()=>c(!l)}),e.jsx("span",{children:"Keep original file (-k)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:a,onChange:()=>g(!a)}),e.jsx("span",{children:"Verbose output (-v)"})]})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:["gzip ",l?"-k ":"",a?"-v ":"","-",t," data.bin"]})]}),e.jsxs("pre",{className:b("transition-opacity duration-300",n?"opacity-70":"opacity-100"),children:[a?`data.bin:      ${parseInt(s).toLocaleString()} bytes → ${o} bytes, ${Math.round((1-parseInt(o.replace(/,/g,""))/parseInt(s))*100)}% reduction
`:"",l?`Original file kept: data.bin
`:"Original file removed: data.bin → data.bin.gz","Compressed file: data.bin.gz"]})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 `gzip` compresses a single file; use `tar` for directories."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `gzip`?"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"gzip"})," (GNU zip) is a file compression utility that uses the DEFLATE algorithm (LZ77 + Huffman coding). It reduces file sizes, typically by 60-80% for text files."]}),e.jsx("p",{children:"By default, `gzip` replaces the original file with a compressed version (appending `.gz`), preserving timestamps and permissions. It's widely used for log rotation, software distribution, and backups."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"gzip [ -acdfhklLnNrtvV19 ] [ -S suffix ] [ name ... ]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Compress files using DEFLATE algorithm."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Exit 0 on success, non-zero on error."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," To save disk space, reduce network transfer size, or prepare files for archiving."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Log compression:"})," Rotate and compress old logs: ",e.jsx("code",{className:"text-sm",children:"gzip /var/log/syslog.1"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Web servers:"})," Serve pre-compressed static files (`.gz` versions) to save bandwidth."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Backup scripts:"})," Compress database dumps before transferring to remote storage."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Package distribution:"})," Source code tarballs are often `.tar.gz` (compressed with gzip)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Email attachments:"})," Reduce size before sending."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Best compression level:"})," `-9` gives smallest size (slower); `-1` is fastest; level `6` is default."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Keep original file:"})," `gzip -k file.txt` (GNU gzip) or `gzip -c file.txt > file.txt.gz`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test integrity:"})," `gzip -t file.gz` checks if the archive is valid."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"View compressed content:"})," `zcat file.gz | less` or `gzip -dc file.gz`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Compress only if new:"})," Use with `-n` to avoid storing original filename timestamp."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `gzip` Compresses a File"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"160",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. Original file"}),e.jsx("text",{x:"100",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"data.txt (1 MB)"}),e.jsx("line",{x1:"180",y1:"70",x2:"230",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow6)"}),e.jsx("rect",{x:"240",y:"30",width:"160",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"320",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"2. LZ77 + Huffman"}),e.jsx("text",{x:"320",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Find repeating patterns"}),e.jsx("text",{x:"320",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Build Huffman tree"}),e.jsx("line",{x1:"400",y1:"70",x2:"450",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow6)"}),e.jsx("rect",{x:"460",y:"30",width:"160",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"540",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. DEFLATE"}),e.jsx("text",{x:"540",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"encode + write .gz"}),e.jsx("line",{x1:"620",y1:"70",x2:"670",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow6)"}),e.jsx("rect",{x:"680",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"750",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Compressed"}),e.jsx("text",{x:"750",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"data.txt.gz (300 KB)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow6",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Original → pattern detection → encoding → compressed output"}),e.jsx("rect",{x:"680",y:"180",width:"80",height:"30",rx:"4",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;0.6;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"720",y:"200",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Smaller"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(r,{fileModule:W,title:"Basic Compression",highlightLines:[4,9]}),e.jsx(r,{fileModule:P,title:"Compression Levels & Options",highlightLines:[6,12,18]}),e.jsx(r,{fileModule:U,title:"Compressing Multiple Files",highlightLines:[5,10,15]}),e.jsx(r,{fileModule:_,title:"Scripting with gzip",highlightLines:[8,16,22]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Losing original files:"})," By default, `gzip` removes the original. Use `-k` or redirect output."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Compressing already compressed files:"})," `gzip` on a `.jpg` or `.mp4` yields little to no gain."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using `-c` when scripting:"})," Without `-c`, you lose the original. Use `gzip -c file ",">"," file.gz`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that `gzip` only works on single files:"})," Directories require `tar` first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `.gz` is always smaller:"})," Very small files or already compressed data may increase in size due to overhead."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Keep original when uncertain:"})," Use `gzip -k important.txt`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test compressed file integrity:"})," `gzip -t archive.gz` before deleting originals."]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `gzip -9` for archival (best ratio) and `-1` for temporary files."})}),e.jsxs("li",{children:[e.jsx("strong",{children:"Combine with `find` for batch compression:"}),' `find . -name "*.log" -exec gzip '," \\;`"]}),e.jsx("li",{children:e.jsx("strong",{children:"For logs, use `logrotate` which handles compression natively."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Why does compressing a `.jpg` image not reduce its size significantly?"}),e.jsx("li",{children:"What happens if you run `gzip` on a file and then `gzip` on the resulting `.gz`?"}),e.jsx("li",{children:"How would you compress all `.txt` files in a directory while keeping originals?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can compress a file with `gzip filename`."}),e.jsx("li",{children:"✅ Knows that original file is replaced by default."}),e.jsx("li",{children:"✅ Can keep original using `-k` or `-c`."}),e.jsx("li",{children:"✅ Can adjust compression level (`-1` to `-9`)."}),e.jsx("li",{children:"✅ Can test integrity with `-t`."}),e.jsx("li",{children:"✅ Understands that gzip is for single files; use tar for directories."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(y,{title:"Frequently Asked Questions about gzip Command",questions:$})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",x," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," Demonstrate compression by creating a large text file (e.g., `dd if=/dev/zero of=big.txt bs=1M count=10`), then compressing it with `gzip`. Show the size difference and explain that text has high redundancy. Also show a JPEG to illustrate incompressibility."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," Students often panic when their original file disappears after `gzip`. Emphasize the `-k` option and that `gunzip` restores it. Also mention that `gzip` is single-threaded; for multi-core compression, use `pigz`."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"}),' Write a script that compresses all files older than 7 days in `/var/log`, but only if they are not already compressed. Use `find`, `gzip`, and test with `-name "*.gz"` exclusion.']})]})]})})]})},ae=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),D=[{question:"What does `gunzip` do?",shortAnswer:"Decompresses files compressed with `gzip`, restoring the original file.",explanation:"`gunzip` is equivalent to `gzip -d`. It removes the `.gz` extension and restores the original content.",hint:"Think of it as the opposite of `gzip`.",level:"basic",codeExample:"gunzip archive.gz   # restores archive"},{question:"How is `gunzip` different from `gzip -d`?",shortAnswer:"There is no difference; `gunzip` is often a symbolic link to `gzip -d`.",explanation:"Both commands perform identical decompression. `gunzip` exists for convenience and historical reasons.",hint:"Use whichever you prefer.",level:"basic",codeExample:"gzip -d file.gz   # same as gunzip file.gz"},{question:"How can you decompress a `.gz` file while keeping the compressed version?",shortAnswer:"Use `gunzip -k file.gz` (GNU) or `gunzip -c file.gz > output`.",explanation:"`-k` keeps the original `.gz`; `-c` writes to stdout which you can redirect to a new name.",hint:"`-k` is simplest if available.",level:"intermediate",codeExample:"gunzip -k data.gz   # keeps data.gz and creates data"},{question:"What does `gunzip -t` do?",shortAnswer:"Tests the integrity of a compressed file without extracting it.",explanation:"Returns exit code 0 if the file is valid and not corrupt.",hint:"Use before wasting time decompressing a large corrupted file.",level:"advanced",codeExample:"gunzip -t backup.gz && echo 'OK'"},{question:"Can `gunzip` decompress files that are not named with `.gz`?",shortAnswer:"Yes, but you may need to specify the suffix with `-S` or rename the file.",explanation:"By default, `gunzip` expects `.gz`; use `-S .custom` or rename to `.gz`.",hint:"Not common; standard practice is using `.gz` extensions.",level:"expert",codeExample:"gunzip -S .z compressed.z"},{question:"Why does `gunzip` complain about a file not being in gzip format?",shortAnswer:"The file is either not compressed with gzip, or it's corrupted.",explanation:"`gunzip` checks the magic bytes (0x1F 0x8B) at the start; if missing, it refuses.",hint:"Use `file` command to identify file type.",level:"intermediate",codeExample:"file unknown.bin"},{question:"How do you decompress a file to a different name or location?",shortAnswer:"Use `gunzip -c file.gz > /path/newfilename`.",explanation:"`-c` writes to stdout; you can redirect to any path or name.",hint:"The original `.gz` remains untouched.",level:"intermediate",codeExample:"gunzip -c archive.gz > /tmp/restored.txt"},{question:"What is the difference between `gunzip` and `unzip`?",shortAnswer:"`gunzip` works on `.gz` (single file); `unzip` works on `.zip` archives (multiple files).",explanation:"They are different formats created by different tools (gzip vs PKZIP).",hint:"`unzip` is for `.zip` files, common on Windows.",level:"basic",codeExample:"unzip archive.zip   # vs gunzip archive.gz"},{question:"How can you decompress multiple `.gz` files with a single command?",shortAnswer:"`gunzip *.gz` or `gunzip file1.gz file2.gz`.",explanation:"`gunzip` accepts multiple arguments and decompresses each.",hint:"Be careful: all original `.gz` files will be removed unless you use `-k`.",level:"intermediate",codeExample:"gunzip -k *.gz   # keep all compressed"},{question:"What does the `-f` option do in `gunzip`?",shortAnswer:"Force decompression even if output file already exists.",explanation:"Without `-f`, `gunzip` refuses to overwrite an existing file.",hint:"Use only when you are sure about overwriting.",level:"advanced",codeExample:"gunzip -f data.gz   # overwrites existing data"},{question:"How can you view the contents of a `.gz` file without decompressing to disk?",shortAnswer:"Use `zcat file.gz` or `gunzip -c file.gz` piped to `less`.",explanation:"`zcat` is a common alias for `gunzip -c`.",hint:"`zless` and `zmore` also work.",level:"intermediate",codeExample:"zcat log.gz | grep error"},{question:"What happens when you run `gunzip` on a `.tar.gz` file?",shortAnswer:"It decompresses to a `.tar` file (not a directory).",explanation:"`gunzip` only decompresses; you still need `tar xf` to extract the archive contents.",hint:"Use `tar -xzf file.tar.gz` to do both steps.",level:"intermediate",codeExample:`gunzip archive.tar.gz   # creates archive.tar
tar xf archive.tar`},{question:"Why does `gunzip` sometimes fail with 'unexpected end of file'?",shortAnswer:"The compressed file is truncated or incomplete.",explanation:"This means the archive is missing data; likely incomplete download or partial backup.",hint:"Try re-downloading or restoring from backup.",level:"advanced",codeExample:"gunzip -t partial.gz   # returns error"},{question:"How can you decompress a file and preserve the original timestamp?",shortAnswer:"`gunzip` does this by default (using the timestamp stored in the gzip header).",explanation:"When decompressing, the original modification time is restored unless you use `-n`.",hint:"`ls -l` before and after shows same timestamp.",level:"basic",codeExample:"gunzip oldfile.gz; ls -l oldfile   # timestamp matches original"},{question:"Can `gunzip` handle multiple concatenated gzip files?",shortAnswer:"Yes; if a file contains concatenated gzip streams, `gunzip` decompresses all of them.",explanation:"Example: `cat a.gz b.gz > combined.gz`; `gunzip combined.gz` produces combined file with both decompressed streams concatenated.",hint:"Rare but useful for log rotation.",level:"expert",codeExample:"cat part1.gz part2.gz > full.gz; gunzip full.gz"},{question:"What is the difference between `gunzip` and `gzip -d` when used with `-c`?",shortAnswer:"No difference; both output to stdout.",explanation:"`gunzip -c` and `gzip -dc` are identical.",hint:"Choose based on readability.",level:"basic",codeExample:"gzip -dc file.gz | wc -l   # same as gunzip -c file.gz | wc -l"},{question:"How can you recursively decompress all `.gz` files in a directory tree?",shortAnswer:"Use `find . -name '*.gz' -exec gunzip {} \\;`",explanation:"`find` traverses directories and runs `gunzip` on each matching file.",hint:"Add `-k` to keep compressed files.",level:"advanced",codeExample:"find logs/ -type f -name '*.gz' -exec gunzip -k {} \\;"},{question:"What does the `-l` option do in `gunzip`?",shortAnswer:"Lists information about compressed files (size, ratio, name).",explanation:"`gzip -l` works on `.gz` files to show compressed/uncompressed sizes and compression ratio.",hint:"Useful before decompressing to see expected size.",level:"intermediate",codeExample:"gzip -l archive.gz"},{question:"Can `gunzip` decompress files from stdin?",shortAnswer:"Yes, if you use `-c` and provide no filename, it reads from stdin.",explanation:"Example: `cat file.gz | gunzip -c > output`",hint:"This is used in pipelines.",level:"advanced",codeExample:"cat backup.gz | gunzip -c | tar xf -"},{question:"Why is `gunzip` sometimes slower than `gzip`?",shortAnswer:"Decompression is generally faster than compression, but for very large files, disk I/O matters.",explanation:"Usually `gunzip` is faster because decompression is less CPU-intensive than compression.",hint:"Test with `time gunzip large.gz`.",level:"intermediate",codeExample:"time gunzip hugefile.gz"},{question:"How can you decompress a file but change its extension?",shortAnswer:"Use `gunzip -c file.gz > file.new`",explanation:"`-c` lets you redirect to any filename; the original `.gz` remains.",hint:"Remember that the new file name may not reflect the original content type.",level:"advanced",codeExample:"gunzip -c data.gz > data_uncompressed.txt"},{question:"What is `pigz -d`?",shortAnswer:"Parallel version of `gunzip` using multiple cores for faster decompression.",explanation:"`pigz -d` decompresses a `.gz` file in parallel, much faster on multi-core systems.",hint:"Install `pigz` for large files.",level:"expert",codeExample:"pigz -d largefile.gz"},{question:"What happens if you try to `gunzip` a file that is not a gzip archive?",shortAnswer:"`gunzip` prints an error and leaves the file unchanged.",explanation:"It checks the magic number; fails with 'not in gzip format'.",hint:"Use `file` to identify unknown files.",level:"basic",codeExample:"echo 'hello' > test; gunzip test   # error"},{question:"How can you decompress multiple files while preserving timestamps?",shortAnswer:"`gunzip` already preserves timestamps by default. Use `-N` to restore original name as well.",explanation:"`-N` stores original name; `-n` disables.",hint:"Default is to restore name and timestamp.",level:"advanced",codeExample:"gunzip -N archive.gz"},{question:"What is the purpose of `gunzip -q`?",shortAnswer:"Quiet mode: suppresses warnings and error messages.",explanation:"Useful in scripts where you don't want stderr clutter.",hint:"Combine with `-f` for silent force.",level:"advanced",codeExample:"gunzip -q corrupt.gz 2>/dev/null"},{question:"Can `gunzip` handle files larger than 4GB?",shortAnswer:"Yes, if the system supports large files (modern Linux does).",explanation:"The gzip format allows large files; `gunzip` on 64-bit systems handles TB sizes.",hint:"Test with `dd if=/dev/zero bs=1M count=5000 | gzip > big.gz`",level:"expert",codeExample:"gunzip huge.gz   # works if file system permits"},{question:"How do you decompress a file encrypted with gzip?",shortAnswer:"gzip does not support encryption. Use `gpg` or `openssl` for encrypted compression.",explanation:"If the file is password-protected, it wasn't done by standard gzip.",hint:"Use `gpg -d file.gz.gpg` if encrypted with GPG.",level:"expert",codeExample:"gpg -d encrypted.gz.gpg | gunzip"},{question:"What is the difference between `gunzip` and `gzip -d` regarding exit codes?",shortAnswer:"None; both return 0 on success, non-zero on failure.",explanation:"Exit codes: 1 for general error, 2 for corrupt file, etc.",hint:"Check with `echo $?` after command.",level:"intermediate",codeExample:"gunzip bad.gz; echo $?   # non-zero"},{question:"How can you create a script that automatically decompresses `.gz` files in a watched folder?",shortAnswer:"Use `inotifywait` (Linux) or `fswatch` (macOS) to trigger `gunzip` on new files.",explanation:"Monitor directory and run `gunzip` when a `.gz` file appears.",hint:"Also check `systemd.path` units for production.",level:"expert",codeExample:`inotifywait -m incoming/ -e create --format '%f' | while read f; do gunzip "incoming/$f"; done`},{question:"Why does `gunzip` sometimes produce a file with a different size than expected?",shortAnswer:"The original file size is stored in the gzip footer; `gunzip` restores exactly that size.",explanation:"If you suspect mismatch, the corruption may have altered the footer.",hint:"Use `gzip -l` to compare stored vs actual.",level:"advanced",codeExample:"gzip -l suspect.gz   # compare uncompressed size"}],I=`#!/bin/bash
# gunzip_basic.sh - Basic decompression examples

echo "=== Basic gunzip Usage ==="

# Create a sample file and compress it
echo "Creating test file..."
echo "This is a test file for decompression practice." > sample.txt
for i in {1..100}; do echo "Line $i of repetitive text." >> sample.txt; done
gzip sample.txt
ls -lh sample.txt.gz

echo -e "\\n1. Decompress with gunzip:"
gunzip sample.txt.gz
ls -lh sample.txt

echo -e "\\n2. Recompress and use gzip -d (same as gunzip):"
gzip sample.txt
gzip -d sample.txt.gz
ls -lh sample.txt

echo -e "\\n3. Decompress while keeping .gz (-k):"
gzip sample.txt
gunzip -k sample.txt.gz
ls -lh sample.txt sample.txt.gz

echo -e "\\n4. Decompress to stdout (-c) and redirect:"
gzip -c sample.txt > copy.gz
gunzip -c copy.gz > restored.txt
ls -lh copy.gz restored.txt

# Cleanup
rm -f sample.txt sample.txt.gz copy.gz restored.txt`,H=`#!/bin/bash
# gunzip_options.sh - Exploring decompression options

echo "=== Gunzip Options Demo ==="

# Setup: create compressed files
echo "Creating compressible data..."
for i in {1..200}; do echo "abcdefghijklmnopqrstuvwxyz$i" >> data.txt; done
gzip -k data.txt
echo "Created data.txt and data.txt.gz"

echo -e "\\n1. Test integrity (-t) - checks if file is valid:"
gunzip -t data.txt.gz && echo "✓ File is valid" || echo "✗ File corrupt"

echo -e "\\n2. Force decompression (-f) when output exists:"
cp data.txt.gz data_force.gz
gunzip data_force.gz          # this works (output doesn't exist yet)
echo "First decompression done."
# Now try to decompress again - should fail without -f
cp data.txt.gz data_force.gz
gunzip data_force.gz 2>/dev/null && echo "Unexpected success" || echo "Expected: refuses to overwrite"
echo "With -f:"
gunzip -f data_force.gz && echo "Overwrote existing"

echo -e "\\n3. Verbose output (-v):"
gunzip -v data.txt.gz

echo -e "\\n4. List contents (-l) - shows compressed/uncompressed sizes:"
gzip -l data.txt.gz

echo -e "\\n5. Keep original with -k (already demonstrated):"
gzip -k data.txt
gunzip -k data.txt.gz
echo "Both data.txt and data.txt.gz exist:"
ls -l data.txt*

# Cleanup
rm -f data.txt data.txt.gz data_force.gz`,O=`#!/bin/bash
# gunzip_multiple.sh - Decompressing multiple files

echo "=== Batch Decompression ==="

# Create multiple compressed files
echo "Creating compressed log files..."
for i in {1..5}; do
    echo "Log entry for day $i" > log$i.txt
    for j in {1..50}; do echo "Data line $j" >> log$i.txt; done
    gzip log$i.txt
done
ls -lh *.gz

echo -e "\\n1. Decompress all .gz files at once:"
gunzip *.gz
ls -lh *.txt

echo -e "\\n2. Recompress and decompress with wildcards:"
gzip *.txt
gunzip -v *.gz
echo "Done."

echo -e "\\n3. Using find to decompress recursively:"
mkdir -p deep/folder
echo "Nested file" > deep/test.txt
gzip deep/test.txt
echo "Another" > deep/folder/data.txt
gzip deep/folder/data.txt
find deep -name "*.gz" -exec gunzip {} \\;
find deep -type f -name "*.txt" -ls

echo -e "\\n4. Decompress but skip if output exists (using shell loop):"
gzip -k data.txt 2>/dev/null || echo "Creating data.txt.gz"
for f in *.gz; do
    if [ -f "\${f%.gz}" ]; then
        echo "Skipping $f: output exists"
    else
        gunzip "$f"
    fi
done

# Cleanup
rm -rf log*.txt data.txt data.txt.gz deep/`,L=`#!/bin/bash
# gunzip_scripting.sh - Using gunzip in scripts

echo "=== Scripting with gunzip ==="

# Function to safely decompress with verification
safe_decompress() {
    local archive=$1
    if [ ! -f "$archive" ]; then
        echo "Error: $archive not found"
        return 1
    fi
    
    # Test integrity first
    if gunzip -t "$archive" 2>/dev/null; then
        echo "Integrity check passed for $archive"
        gunzip "$archive"
        echo "Decompressed: \${archive%.gz}"
    else
        echo "ERROR: $archive is corrupt"
        return 1
    fi
}

# Create test archives
echo "Creating test archives..."
echo "Good data" > good.txt
gzip good.txt
echo "Bad data" > bad.txt
gzip bad.txt
# Corrupt one by appending garbage
echo "corrupt" >> bad.txt.gz

echo -e "\\n1. Safe decompression function:"
safe_decompress good.txt.gz
safe_decompress bad.txt.gz

echo -e "\\n2. Extract specific file from a directory of .gz:"
mkdir -p archive_dir
for i in {1..3}; do
    echo "Content $i" > archive_dir/file$i.txt
    gzip archive_dir/file$i.txt
done
# Decompress only file2.gz
gunzip archive_dir/file2.txt.gz
ls -l archive_dir/

echo -e "\\n3. Decompress and send to different directory:"
mkdir output_dir
gunzip -c archive_dir/file1.txt.gz > output_dir/restored.txt
cat output_dir/restored.txt

echo -e "\\n4. Monitor decompression progress for large files (simulate):"
# Using pv if installed
if command -v pv &>/dev/null; then
    dd if=/dev/zero bs=1M count=10 2>/dev/null | gzip > large.gz
    pv large.gz | gunzip > /dev/null
    rm large.gz
else
    echo "Install 'pv' for progress monitoring"
fi

# Cleanup
rm -rf good.txt bad.txt good.txt.gz bad.txt.gz archive_dir output_dir`,B=()=>{const x=new Date().getFullYear()-1998,[t,m]=i.useState("307200"),[s,u]=i.useState(""),[o,h]=i.useState(!1),[n,p]=i.useState(!1),[l,c]=i.useState(!1),[a,g]=i.useState(!1);return i.useEffect(()=>{h(!0),setTimeout(()=>h(!1),300);const d=Math.floor(parseInt(t)*3.5);u(d.toLocaleString())},[t]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent mb-4",children:"📦 The `gunzip` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Decompress files compressed with `gzip` — restore original files from `.gz` archives."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Simulate gunzip decompression"]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Compressed file size (bytes):"}),e.jsx("input",{type:"number",value:t,onChange:d=>m(d.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 font-mono"})]}),e.jsxs("div",{className:"flex flex-wrap gap-4 mb-4",children:[e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:()=>p(!n)}),e.jsx("span",{children:"Keep compressed file (-k)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:()=>c(!l)}),e.jsx("span",{children:"Verbose output (-v)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:a,onChange:()=>g(!a)}),e.jsx("span",{children:"Test mode (-t, no output)"})]})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:["gunzip ",n?"-k ":"",l?"-v ":"",a?"-t ":"","archive.gz"]})]}),a?e.jsx("pre",{className:"transition-opacity duration-300",children:"✅ Integrity check passed: archive.gz is valid."}):e.jsxs("pre",{className:b("transition-opacity duration-300",o?"opacity-70":"opacity-100"),children:[l?`archive.gz:     ${parseInt(t).toLocaleString()} bytes → ${s} bytes, ${Math.round(parseInt(s.replace(/,/g,""))/parseInt(t)*100)}% expansion
`:"",n?`Compressed file kept: archive.gz
`:"Compressed file removed: archive.gz → archive","Decompressed file: archive"]})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 `gunzip` is identical to `gzip -d` — it restores the original file from its `.gz` version."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `gunzip`?"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"gunzip"})," (GNU unzip) is the decompression counterpart of `gzip`. It restores files compressed with `gzip`, `.gz`, `.z`, `.tgz`, or `.taz` formats."]}),e.jsx("p",{children:"By default, `gunzip` replaces the compressed file with the original decompressed version, preserving timestamps and permissions. It's essential for restoring logs, backups, and software packages."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"gunzip [ -acfhlLnNrtvV ] [ -S suffix ] [ name ... ]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Decompress files created by `gzip`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Exit 0 on success, non-zero on error (corrupt file, wrong format)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," Whenever you receive or need to restore a `.gz` compressed file."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Restoring rotated logs:"})," ",e.jsx("code",{className:"text-sm",children:"gunzip /var/log/syslog.1.gz"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extracting software source:"})," ",e.jsx("code",{className:"text-sm",children:"gunzip -c source.tar.gz | tar xf -"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Recovering backed up data:"})," Decompress database dumps before import."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Viewing compressed files without extracting:"})," `zcat` internally uses `gunzip -c`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Checking integrity of downloaded archives:"})," `gunzip -t file.gz`."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Keep compressed file after decompression:"})," `gunzip -k file.gz` (GNU)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test before decompressing:"})," `gunzip -t file.gz` ensures the archive isn't corrupt."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Decompress to stdout:"})," `gunzip -c file.gz ",">"," output` preserves original archive."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Decompress multiple files:"})," `gunzip *.gz` decompresses all at once."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Force overwrite:"})," `gunzip -f file.gz` if output file already exists."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `gunzip` Restores a File"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"160",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. Compressed file"}),e.jsx("text",{x:"100",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"archive.gz (300 KB)"}),e.jsx("line",{x1:"180",y1:"70",x2:"230",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow7)"}),e.jsx("rect",{x:"240",y:"30",width:"160",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"320",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"2. Read .gz header"}),e.jsx("text",{x:"320",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Extract metadata"}),e.jsx("text",{x:"320",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"(original name, timestamp)"}),e.jsx("line",{x1:"400",y1:"70",x2:"450",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow7)"}),e.jsx("rect",{x:"460",y:"30",width:"160",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"540",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"3. Inflate DEFLATE"}),e.jsx("text",{x:"540",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"LZ77 decompression"}),e.jsx("text",{x:"540",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Huffman decoding"}),e.jsx("line",{x1:"620",y1:"70",x2:"670",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow7)"}),e.jsx("rect",{x:"680",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"750",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Original file"}),e.jsx("text",{x:"750",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"archive (1 MB)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow7",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:".gz → header → inflate → original file"}),e.jsx("rect",{x:"680",y:"180",width:"80",height:"30",rx:"4",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;0.6;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"720",y:"200",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Restored"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(r,{fileModule:I,title:"Basic Decompression",highlightLines:[4,9]}),e.jsx(r,{fileModule:H,title:"Decompression Options (-c, -k, -t, -f)",highlightLines:[6,12,18]}),e.jsx(r,{fileModule:O,title:"Batch Decompression",highlightLines:[5,12]}),e.jsx(r,{fileModule:L,title:"Scripting with gunzip",highlightLines:[10,18,26]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that `gunzip` removes the `.gz` file by default:"})," Use `-k` to keep it."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Attempting to decompress non-gzip files:"})," `gunzip` will fail and leave the file unchanged."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overwriting existing files without warning:"})," Use `-f` to force, but be careful."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using `gunzip` on `.tar.gz` expecting a directory:"})," It decompresses to a `.tar` file; then use `tar xf`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not testing integrity before decompressing large files:"})," Always `gunzip -t` first."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always test compressed files before decompressing:"})," `gunzip -t archive.gz`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use `-c` to keep the original when you need to inspect content:"})," `gunzip -c archive.gz | less`."]}),e.jsx("li",{children:e.jsx("strong",{children:"When decompressing multiple files, use `*.gz` after verifying."})}),e.jsx("li",{children:e.jsx("strong",{children:"Preserve original by using `-k` if you need both versions."})}),e.jsx("li",{children:e.jsx("strong",{children:"Combine with `tar` to directly extract: `tar -xzf archive.tar.gz` (automatically gunzips)."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"What happens if you run `gunzip` twice on the same `.gz` file?"}),e.jsx("li",{children:"How would you decompress a file to a different name than the original?"}),e.jsx("li",{children:"Why might you want to keep the compressed file after decompressing?"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can decompress a `.gz` file with `gunzip`."}),e.jsx("li",{children:"✅ Knows that original `.gz` is removed by default."}),e.jsx("li",{children:"✅ Can keep compressed file using `-k`."}),e.jsx("li",{children:"✅ Can test integrity with `-t`."}),e.jsx("li",{children:"✅ Can decompress to stdout with `-c`."}),e.jsx("li",{children:"✅ Understands difference between `gunzip` and `tar -xzf`."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(y,{title:"Frequently Asked Questions about gunzip Command",questions:D})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",x," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," Have students download a `.tar.gz` file from the internet, then decompress it step by step: first `gunzip`, then `tar xf`. Then show the combined `tar -xzf` shortcut. This demystifies the two-step process."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"})," Emphasize that `gunzip` is exactly `gzip -d`. Many students confuse it with `unzip` (for `.zip` files). Show examples of each and note the different creators (gzip vs PKZIP)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that finds all `.gz` files in a directory, tests them with `gunzip -t`, and moves corrupt ones to a `corrupt/` folder. This simulates an integrity checker for backups."]})]})]})})]})},oe=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),Z=[{question:"What does the `zip` command do?",shortAnswer:"Creates compressed ZIP archives containing one or more files or directories.",explanation:"`zip` packages files using DEFLATE compression (like gzip) but also stores directory structure and metadata.",hint:"Think of it as a cross-platform alternative to `tar` + `gzip`.",level:"basic",codeExample:"zip archive.zip file1.txt file2.txt"},{question:"How do you recursively zip a directory with its contents?",shortAnswer:"Use the `-r` option: `zip -r archive.zip directory/`",explanation:"Without `-r`, zip only stores the directory name itself, not the files inside.",hint:"Always include `-r` when archiving folders.",level:"basic",codeExample:"zip -r myfolder.zip myfolder/"},{question:"What is the difference between `zip` and `gzip`?",shortAnswer:"`zip` creates archives of multiple files/directories; `gzip` compresses single files only.",explanation:"`zip` includes a directory index; `gzip` is often used with `tar` for similar functionality.",hint:"`zip` is self-contained; `gzip` needs `tar` to archive directories.",level:"intermediate",codeExample:"zip -r archive.zip folder/   vs   tar -czf archive.tar.gz folder/"},{question:"How do you set the compression level in `zip`?",shortAnswer:"Use `-1` (fastest) to `-9` (best compression). Default is `-6`.",explanation:"Higher levels use more CPU but produce smaller archives.",hint:"`zip -9 archive.zip largefile` for maximum compression.",level:"basic",codeExample:"zip -1 fast.zip *.txt   # speed over size"},{question:"How can you add files to an existing ZIP archive?",shortAnswer:"Simply run `zip archive.zip newfile.txt`; it adds or replaces files.",explanation:"If the archive exists, `zip` updates it by default. Use `-u` to add only newer files.",hint:"`zip -u` updates only changed files.",level:"intermediate",codeExample:"zip archive.zip file.txt   # adds file.txt"},{question:"How do you exclude certain files from being zipped?",shortAnswer:'Use the `-x` option with a pattern: `zip -r archive.zip . -x "*.log"`',explanation:"Patterns are shell-style wildcards; use multiple `-x` patterns to exclude multiple types.",hint:"Quote patterns to prevent shell expansion.",level:"advanced",codeExample:'zip -r backup.zip mydir -x "*.tmp" "*secret*"'},{question:"How can you create a password-protected ZIP archive?",shortAnswer:"Use the `-e` option: `zip -e secure.zip file.txt` (prompts for password).",explanation:"Encryption uses PKZIP weak crypto; for strong encryption, consider `7z` or `gpg`.",hint:"`-P password` provides password inline (insecure in scripts).",level:"intermediate",codeExample:"zip -e secret.zip data.csv   # prompts for password"},{question:"What does `unzip -l` do?",shortAnswer:"Lists contents of a ZIP archive without extracting.",explanation:"Useful to preview what's inside before decompressing.",hint:"`unzip -l archive.zip | less` for large archives.",level:"basic",codeExample:"unzip -l archive.zip"},{question:"How do you zip files and strip directory paths?",shortAnswer:"Use the `-j` (junk paths) option: `zip -j flat.zip folder/*.txt`",explanation:"All files are placed directly in the root of the archive, ignoring folder structure.",hint:"Be careful of filename collisions.",level:"intermediate",codeExample:"zip -j images.zip photos/*.jpg"},{question:"What is the difference between `zip -u` and `zip -f`?",shortAnswer:"`-u` updates only files that are newer; `-f` freshens (updates if file exists, does not add new files).",explanation:"`-f` is less common; `-u` is more useful for incremental backups.",hint:"`zip -u` adds new files; `-f` only updates existing.",level:"expert",codeExample:"zip -u backup.zip *.txt   # add any new or changed .txt"},{question:"How can you delete a file from a ZIP archive?",shortAnswer:"Use `zip -d archive.zip file_to_delete`",explanation:"The `-d` option removes specified files from the archive.",hint:"You can use wildcards: `zip -d archive.zip *.log`",level:"advanced",codeExample:"zip -d backup.zip outdated.txt"},{question:"Can `zip` compress files from stdin?",shortAnswer:"Yes, use `-@` to read list of files from stdin: `find . -name '*.txt' | zip archive.zip -@`",explanation:"This is useful when file list is generated by another command.",hint:"Especially useful with `find` to archive selected files.",level:"expert",codeExample:"find logs -name '*.log' -mtime +30 | zip old_logs.zip -@"},{question:"What is the maximum file size for a ZIP archive?",shortAnswer:"Traditional ZIP format has 4GB limit, but ZIP64 (used by modern zip) supports exabytes.",explanation:"Most current `zip` implementations auto-detect and use ZIP64 for large files.",hint:"Use `-fz` to force ZIP64 if needed.",level:"expert",codeExample:"zip large.zip hugefile.dat   # auto ZIP64 if >4GB"},{question:"How do you test the integrity of a ZIP archive?",shortAnswer:"Use `unzip -t archive.zip`",explanation:"Tests CRC checksums of all files without extracting.",hint:"Do this after transfers to ensure archive is not corrupted.",level:"intermediate",codeExample:"unzip -t backup.zip && echo 'OK'"},{question:"What is the difference between `zip` and `7z`?",shortAnswer:"`7z` (7-Zip) offers better compression (LZMA) and stronger encryption but is not as universally available.",explanation:"ZIP is more compatible; 7z is more efficient for archives.",hint:"Use `7z` for personal backups; use `zip` for sharing with others.",level:"advanced",codeExample:"7z a archive.7z folder/   # much smaller but needs 7z installed"},{question:"How can you zip a directory excluding a subdirectory?",shortAnswer:"`zip -r archive.zip . -x 'subdir/*'` from within the parent directory.",explanation:"The `-x` pattern excludes everything under subdir.",hint:"Use `-x` multiple times for multiple exclusions.",level:"advanced",codeExample:"zip -r project.zip project/ -x 'project/temp/*' 'project/*.log'"},{question:"Does `zip` preserve permissions and ownership?",shortAnswer:"Preserves Unix permissions (read/write/execute) but not ownership (UID/GID) or ACLs.",explanation:"When unzipped on Unix, files get the default umask of the user.",hint:"For full preservation, use `tar` or `pax`.",level:"advanced",codeExample:"ls -l extracted_file   # permissions from archive, owner is current user"},{question:"How do you create a split (multi-part) ZIP archive?",shortAnswer:"Use `-s` size: `zip -s 1m -r split.zip large_folder/`",explanation:"Creates `.z01`, `.z02`, ... files suitable for 1.44MB floppy or email limits.",hint:"To extract, concatenate or use `zip -F` fix.",level:"expert",codeExample:"zip -s 50m -r bigsplit.zip data/"},{question:"How can you see the compression ratio of files in a ZIP?",shortAnswer:"Use `unzip -l` or `zipinfo` to see packed and uncompressed sizes.",explanation:"`unzip -l` shows ratio; `zipinfo -v` gives detailed per-file info.",hint:"`zipinfo archive.zip | grep -E '^-'` shows column headers.",level:"intermediate",codeExample:"unzip -l archive.zip | tail -1   # shows total ratio"},{question:"What is the purpose of the `-y` option in `zip`?",shortAnswer:"Stores symbolic links as links rather than following them.",explanation:"Without `-y`, zip follows symlinks and includes the target file (potentially duplicate).",hint:"Use `-y` to preserve symlinks for extraction on Unix.",level:"expert",codeExample:"zip -r -y link_archive.zip .   # stores symlinks as symlinks"},{question:"How do you zip only files that have changed since a certain date?",shortAnswer:"Use `find -newer` to generate list, then `zip -@`: `find . -newer reference -type f | zip update.zip -@`",explanation:"This creates an incremental backup of files newer than a timestamp file.",hint:"`touch reference` at last backup time.",level:"expert",codeExample:"find . -type f -newer last_backup.txt | zip incremental.zip -@"},{question:"What is the difference between `zip` and `jar`?",shortAnswer:"`jar` (Java Archive) is essentially a ZIP file with a `META-INF/MANIFEST.MF` entry.",explanation:"`jar` uses the same compression but adds metadata for Java classpath.",hint:"You can rename a `.jar` to `.zip` and view its contents.",level:"intermediate",codeExample:"jar cf my.jar *.class   # similar to zip"},{question:"How can you fix a corrupted ZIP archive?",shortAnswer:"Use `zip -F` or `zip -FF` to attempt recovery.",explanation:"`-F` tries to fix; `-FF` more aggressive (scan for local headers).",hint:"Often succeeds if only central directory is damaged.",level:"expert",codeExample:"zip -F corrupt.zip --out fixed.zip"},{question:"Why does `zip` create an archive with absolute paths?",shortAnswer:"If you specify absolute filenames, `zip` stores them as absolute (starts with '/').",explanation:"To avoid this, either `cd` to the directory first or use relative paths.",hint:"Use `-j` to junk paths or `cd` before zipping.",level:"intermediate",codeExample:"cd /home/user && zip -r backup.zip data/   # relative paths"},{question:"How do you create a ZIP archive that includes hidden files (dotfiles)?",shortAnswer:"Use shell glob that includes `.*`: `zip -r dot.zip .[^.]* *`",explanation:"Alternatively, `shopt -s dotglob` then `zip -r dot.zip *` in bash.",hint:"`zip` does not include dotfiles by default unless you specify them.",level:"advanced",codeExample:"zip -r hidden.zip .[^.]* *   # includes .config, .bashrc, etc."},{question:"What does the `-T` option do in `zip`?",shortAnswer:"Tests the integrity of the newly created archive before exiting.",explanation:"Equivalent to running `unzip -t` automatically.",hint:"Use to ensure archive was created correctly.",level:"advanced",codeExample:"zip -r -T backup.zip data/"},{question:"Can `zip` compress to other formats like .7z?",shortAnswer:"No, `zip` only produces `.zip` archives. For .7z, use `7z` command.",explanation:"`zip` is specific to PKZIP format.",hint:"Use `7z a archive.7z files` for other formats.",level:"basic",codeExample:"7z a archive.7z folder/   # not zip"},{question:"How do you zip a large number of files without hitting 'Argument list too long'?",shortAnswer:"Use `find` with `-print0` and `xargs -0` or `zip -@`.",explanation:"Example: `find . -name '*.log' -print0 | xargs -0 zip logs.zip`",hint:"`zip -@` is simplest: `find ... -print | zip archive.zip -@`.",level:"expert",codeExample:"find . -type f | zip archive.zip -@"},{question:"What is the difference between `zip -r` and `zip -r -D`?",shortAnswer:"`-D` excludes directories from the archive (only stores files).",explanation:"Empty directories are not stored. Useful for source tarballs.",hint:"Often combined with `-r` to still recurse into but not store empty dirs.",level:"advanced",codeExample:"zip -r -D project.zip src/"},{question:"How can you view the compression method used for files in a ZIP?",shortAnswer:"Use `zipinfo -v archive.zip` or `unzip -Z archive.zip`.",explanation:"It will show 'deflated' (compressed) or 'stored' (no compression).",hint:"`unzip -Z archive.zip | grep method`",level:"expert",codeExample:"unzip -Z archive.zip"},{question:"Why does `zip` sometimes store files with 0% compression?",shortAnswer:"If the file is already compressed (JPEG, PNG, ZIP) or very small, `zip` stores without compression.",explanation:"Compression would increase size due to overhead; `zip` intelligent enough to store.",hint:"Use `-0` to force store (no compression) for already compressed files.",level:"advanced",codeExample:"zip -0 photo.zip *.jpg   # just store, no compression"}],F=`#!/bin/bash
# zip_basic.sh - Basic zip archive creation

echo "=== Basic zip Usage ==="

# Create sample files
echo "Creating sample files..."
echo "Content of file1" > file1.txt
echo "Content of file2" > file2.txt
echo "Content of file3" > file3.txt
mkdir -p sampledir
echo "Inside directory" > sampledir/data.txt

echo -e "\\n1. Create ZIP archive of multiple files:"
zip archive.zip file1.txt file2.txt file3.txt
ls -lh archive.zip

echo -e "\\n2. Add more files to existing archive:"
echo "New file" > file4.txt
zip archive.zip file4.txt
unzip -l archive.zip

echo -e "\\n3. Create archive with a directory (without -r, only directory name stored):"
zip dir_only.zip sampledir
unzip -l dir_only.zip

echo -e "\\n4. Create archive with directory recursively:"
zip -r full_dir.zip sampledir
unzip -l full_dir.zip

echo -e "\\n5. Create archive with custom compression level (-1 fastest):"
zip -1 -r fast.zip sampledir file*.txt
unzip -l fast.zip

echo -e "\\n6. Quiet mode (-q) for scripts:"
zip -q -r quiet.zip sampledir
echo "Quiet archive created"

# Cleanup
rm -f file*.txt sampledir/data.txt file4.txt archive.zip dir_only.zip full_dir.zip fast.zip quiet.zip
rmdir sampledir`,M=`#!/bin/bash
# zip_options.sh - Exploring zip options

echo "=== Zip Options Demo ==="

# Create test data
echo "Creating test files..."
for i in {1..100}; do echo "Line $i of repetitive text for compression testing." >> compressible.txt; done
dd if=/dev/urandom of=random.bin bs=1K count=50 2>/dev/null
mkdir -p logs
echo "Log entry" > logs/app.log
echo "Another log" > logs/error.log

echo -e "\\n1. Compression level comparison (-1 vs -9):"
zip -1 -r level1.zip compressible.txt logs
zip -9 -r level9.zip compressible.txt logs
ls -lh level*.zip

echo -e "\\n2. Encryption (-e) - password protected:"
echo "password" | zip -e -P secret pass_protected.zip compressible.txt
unzip -l pass_protected.zip

echo -e "\\n3. Excluding files (-x):"
zip -r backup.zip compressible.txt logs -x "*.bin" "logs/error.log"
unzip -l backup.zip

echo -e "\\n4. Move files into archive (-m) - deletes originals after adding:"
cp compressible.txt to_move.txt
zip -m moved.zip to_move.txt
if [ ! -f to_move.txt ]; then echo "Original to_move.txt removed"; else echo "Original still exists"; fi

echo -e "\\n5. Symlink handling (-y):"
ln -s compressible.txt link.txt
zip -y symlink.zip link.txt
unzip -l symlink.zip

echo -e "\\n6. Update only new files (-u):"
echo "Updated" >> compressible.txt
zip -u backup.zip compressible.txt
echo "Update completed"

# Cleanup
rm -f compressible.txt random.bin level*.zip pass_protected.zip backup.zip moved.zip symlink.zip link.txt
rm -rf logs`,R=`#!/bin/bash
# zip_recursive.sh - Recursive directory archiving

echo "=== Recursive Zip Examples ==="

# Create a nested directory structure
echo "Creating nested directory tree..."
mkdir -p project/{src,docs,tests}
echo "print('Hello')" > project/src/main.py
echo "README" > project/README.md
echo "test1" > project/tests/test_a.py
echo "test2" > project/tests/test_b.py
mkdir -p project/docs/images
echo "logo" > project/docs/images/logo.png

echo -e "\\n1. Recursively zip entire project:"
zip -r project.zip project
unzip -l project.zip | head -15

echo -e "\\n2. Zip only certain file types recursively:"
zip -r source.zip project --include "*.py" "*.md"
unzip -l source.zip

echo -e "\\n3. Zip without storing directory paths (-j junk paths):"
zip -j flat.zip project/src/main.py project/README.md
unzip -l flat.zip

echo -e "\\n4. Recursive with exclude pattern:"
zip -r filtered.zip project -x "*.png" "docs/*"
unzip -l filtered.zip

echo -e "\\n5. Zip while following symlinks (dangerous for loops):"
ln -s project/project project/self_link
zip -r --symlinks with_links.zip project
unzip -l with_links.zip | grep link

echo -e "\\n6. Verbose recursive archive:"
zip -r -v verbose.zip project 2>&1 | head -10

# Cleanup
rm -rf project project.zip source.zip flat.zip filtered.zip with_links.zip verbose.zip
`,Y=`#!/bin/bash
# zip_scripting.sh - Using zip in automation scripts

echo "=== Scripting with zip ==="

# Function: create timestamped backup
backup_with_date() {
    local dir=$1
    local backup_name="backup_$(date +%Y%m%d_%H%M%S).zip"
    if [ -d "$dir" ]; then
        zip -r "$backup_name" "$dir" -x "*.tmp" "*.log"
        echo "Created backup: $backup_name"
    else
        echo "Error: $dir not found"
    fi
}

# Function: zip files older than N days
archive_old_files() {
    local days=$1
    local archive="old_files_\${days}days.zip"
    find . -type f -mtime +$days -print | zip -@ "$archive"
    echo "Archived files older than $days days into $archive"
}

# Create test environment
echo "Setting up test environment..."
mkdir -p webapp/{css,js,images}
echo "body { margin: 0; }" > webapp/css/style.css
echo "alert('Hello');" > webapp/js/app.js
echo "dummy image data" > webapp/images/logo.png
echo "temporary" > webapp/temp.log
touch -t 202503010000 webapp/oldfile.txt  # simulate old file

echo -e "\\n1. Timestamped backup of webapp:"
backup_with_date webapp

echo -e "\\n2. Archive files older than 1 day (simulated):"
archive_old_files 1

echo -e "\\n3. Create archive of all images in directory:"
find webapp -name "*.png" | zip images.zip -@
unzip -l images.zip

echo -e "\\n4. Zip with exclusion of certain patterns:"
zip -r webapp_clean.zip webapp -x "*.log" "*temp*"
unzip -l webapp_clean.zip

echo -e "\\n5. Split zip archive into parts (for email limits):"
dd if=/dev/zero of=large.dat bs=1M count=5 2>/dev/null
zip -s 1m split_archive.zip large.dat
ls -lh split_archive.z*

echo -e "\\n6. Encrypt backup for sensitive data:"
echo "secret" > webapp/password.txt
zip -e -P "secure123" secure_backup.zip webapp/password.txt
unzip -t secure_backup.zip

# Cleanup
rm -rf webapp backup_*.zip old_files_*.zip images.zip webapp_clean.zip split_archive.* secure_backup.zip large.dat`,G=()=>{const x=new Date().getFullYear()-1998,[t,m]=i.useState("backup"),[s,u]=i.useState(6),[o,h]=i.useState(!1),[n,p]=i.useState(!0),[l,c]=i.useState(!1),[a,g]=i.useState(5242880),[z,d]=i.useState(""),[w,j]=i.useState(!1);return i.useEffect(()=>{j(!0),setTimeout(()=>j(!1),300);const f=1-s/25,k=Math.floor(a*Math.max(.2,f));d(k.toLocaleString())},[s,a]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent mb-4",children:"🗃️ The `zip` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Create compressed ZIP archives — the universal format for file packaging across all operating systems."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Simulate zip compression"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Archive name (without .zip):"}),e.jsx("input",{type:"text",value:t,onChange:f=>m(f.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 font-mono"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Compression level (1-9):"}),e.jsx("input",{type:"range",min:"1",max:"9",value:s,onChange:f=>u(parseInt(f.target.value)),className:"w-full"}),e.jsxs("div",{className:"text-center text-sm",children:[s," (1=fast, 9=best)"]})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-4 mb-4",children:[e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:()=>p(!n)}),e.jsx("span",{children:"Recurse into directories (-r)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:o,onChange:()=>h(!o)}),e.jsx("span",{children:"Include hidden files (.*)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:()=>c(!l)}),e.jsx("span",{children:"Verbose output (-v)"})]})]}),e.jsxs("div",{className:"mb-4",children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Simulated total file size (bytes):"}),e.jsx("input",{type:"number",value:a,onChange:f=>g(parseInt(f.target.value)||0),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 font-mono"})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:["zip ",l?"-v ":"",n?"-r ":"",o?"--include-hidden ":"","-",s," ",t,".zip files/"]})]}),e.jsxs("pre",{className:b("transition-opacity duration-300",w?"opacity-70":"opacity-100"),children:[l?`  adding: files/ (stored 0%)
  adding: files/data.txt (deflated ${Math.round((1-z/a)*100)}%)
`:"",`Archive: ${t}.zip
  Total files: 12
  Original size: ${a.toLocaleString()} bytes
  Compressed size: ${z} bytes
  Compression ratio: ${Math.round((1-z/a)*100)}%`]})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 ZIP files store directory structure and can be opened on Windows, macOS, and Linux."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `zip`?"}),e.jsxs("p",{className:"mb-3",children:["The ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"zip"})," command creates compressed archives in the ZIP format, a widely supported standard for file packaging and compression (PKZIP compatible)."]}),e.jsx("p",{children:"Unlike `gzip` (which compresses single files), `zip` can package entire directories, preserve permissions and metadata, and store multiple files in one archive. It is the default compression tool on Windows and macOS."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"zip [options] archive.zip [files...]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Package and compress files/directories into a ZIP archive."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Exit 0 on success, non-zero on error."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," Sharing files across platforms, creating backups, distributing software, or email attachments."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Email attachments:"})," Zip multiple files into one before sending."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Website backup:"})," ",e.jsx("code",{className:"text-sm",children:"zip -r website_backup.zip /var/www/html"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Project distribution:"})," Share source code with directory structure intact."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Encrypted archives:"})," Use `-e` to password-protect sensitive data."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Selective inclusion:"})," ",e.jsx("code",{className:"text-sm",children:"zip archive.zip *.txt -x secrets.txt"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Recursive directory:"})," ",e.jsx("code",{className:"text-sm",children:"zip -r archive.zip folder/"})," (essential)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Compression level:"})," ",e.jsx("code",{className:"text-sm",children:"-1"})," fastest, ",e.jsx("code",{children:"-9"})," smallest, default is ",e.jsx("code",{children:"-6"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Encrypt archive:"})," ",e.jsx("code",{className:"text-sm",children:"zip -e secret.zip file.txt"})," (prompts for password)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Include hidden files:"})," ",e.jsx("code",{className:"text-sm",children:"zip -r archive.zip .* *"})," (bash glob)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Exclude files:"})," ",e.jsx("code",{className:"text-sm",children:'zip -r backup.zip . -x "*.log" "*.tmp"'})]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `zip` Creates an Archive"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"160",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. Files + dirs"}),e.jsx("text",{x:"100",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"file1.txt, dir/, etc."}),e.jsx("line",{x1:"180",y1:"70",x2:"230",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow8)"}),e.jsx("rect",{x:"240",y:"30",width:"160",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"320",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"2. Collect & compress"}),e.jsx("text",{x:"320",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"DEFLATE each file"}),e.jsx("text",{x:"320",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"store metadata"}),e.jsx("line",{x1:"400",y1:"70",x2:"450",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow8)"}),e.jsx("rect",{x:"460",y:"30",width:"160",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"540",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"3. Central directory"}),e.jsx("text",{x:"540",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"index of entries"}),e.jsx("line",{x1:"620",y1:"70",x2:"670",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow8)"}),e.jsx("rect",{x:"680",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"750",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. ZIP archive"}),e.jsx("text",{x:"750",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"archive.zip"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow8",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:"Files → compression → directory index → single .zip file"}),e.jsx("rect",{x:"680",y:"180",width:"80",height:"30",rx:"4",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;0.6;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"720",y:"200",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Portable"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(r,{fileModule:F,title:"Basic ZIP Creation",highlightLines:[5,10]}),e.jsx(r,{fileModule:M,title:"Compression Levels & Encryption",highlightLines:[7,14,21]}),e.jsx(r,{fileModule:R,title:"Recursive Directory Archiving",highlightLines:[6,12]}),e.jsx(r,{fileModule:Y,title:"Scripting with zip",highlightLines:[8,16,24]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting `-r` for directories:"})," Without `-r`, zip only includes empty directory names, not contents."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overwriting previous archive:"})," By default `zip` adds/replaces files; use `-FS` for sync or remove old archive."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not quoting wildcards:"})," ",e.jsx("code",{className:"text-sm",children:"zip archive *.txt"}),' lets shell expand; use quotes: `zip archive "*.txt"` to include recursively?']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using absolute paths:"})," `zip /tmp/backup.zip /home/user/data` includes full path; use `-j` for junk paths or cd first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Encryption weakness:"})," Zip encryption (PKZIP 2.0) is weak; use `-e` for basic protection, but consider `7z` or `gpg` for secrets."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsx("li",{children:e.jsx("strong",{children:"Always use `-r` when archiving directories."})}),e.jsx("li",{children:e.jsx("strong",{children:"Use `-q` (quiet) in scripts to suppress output."})}),e.jsx("li",{children:e.jsx("strong",{children:"Exclude temporary or large files with `-x`."})}),e.jsx("li",{children:e.jsx("strong",{children:"Test archives with `unzip -t` after creation."})}),e.jsx("li",{children:e.jsx("strong",{children:"For cross-platform compatibility, avoid zip's advanced features (like Unicode names may break)."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"How would you create a ZIP of all `.jpg` files in a folder but exclude thumbnails?"}),e.jsx("li",{children:"Why might you want to use `-9` compression on a backup but `-1` on a daily log archive?"}),e.jsx("li",{children:"What happens if you run `zip` on a symlink? (It stores the link path, not the target.)"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can create a ZIP archive of single files: `zip archive.zip file.txt`."}),e.jsx("li",{children:"✅ Can create a recursive ZIP of directories: `zip -r archive.zip folder/`."}),e.jsx("li",{children:"✅ Can adjust compression level (`-1` to `-9`)."}),e.jsx("li",{children:"✅ Can add files to an existing archive."}),e.jsx("li",{children:"✅ Can exclude files using `-x` pattern."}),e.jsx("li",{children:"✅ Understands that ZIP preserves directory structure."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(y,{title:"Frequently Asked Questions about zip Command",questions:Z})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",x," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," Have students compare `zip` and `gzip` by creating a large text file, compressing it with both, and examining sizes. Then show how `zip` can pack multiple files while `gzip` requires `tar`. Emphasize that ZIP files are universally readable (even on Windows), making them ideal for sharing."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"}),' Students often forget `-r`; create a mental model: "zip by itself is for files, zip -r is for directories". Also point out that `zip` by default adds to an existing archive – which can be surprising.']}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that finds all `.log` files older than 30 days in `/var/log`, compresses each into a dated ZIP file, then moves the original logs to a backup directory. This teaches automation of log rotation with zip."]})]})]})})]})},le=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),K=[{question:"What does the `unzip` command do?",shortAnswer:"Extracts files from ZIP archives created by `zip` or other programs.",explanation:"`unzip` restores files, directories, and timestamps, and can also list or test archives.",hint:"Use `unzip -l` to see contents without extracting.",level:"basic",codeExample:"unzip archive.zip"},{question:"How do you extract a ZIP file to a specific directory?",shortAnswer:"Use the `-d` option: `unzip archive.zip -d /target/dir`",explanation:"The target directory is created if it doesn't exist.",hint:"Always extract to a subdirectory to avoid clutter.",level:"basic",codeExample:"unzip backup.zip -d restore_folder/"},{question:"How can you see what's inside a ZIP file without extracting?",shortAnswer:"`unzip -l archive.zip` or `unzip -v` for verbose details.",explanation:"Lists filenames, sizes, timestamps, and compression ratios.",hint:"Always preview before extracting.",level:"basic",codeExample:"unzip -l archive.zip | less"},{question:"How do you test if a ZIP file is corrupted?",shortAnswer:"`unzip -t archive.zip`",explanation:"Tests CRC checksums of all files; returns exit code 0 if valid.",hint:"Do this before extracting important data.",level:"intermediate",codeExample:"unzip -t archive.zip && echo 'OK'"},{question:"How do you extract only specific files from a ZIP?",shortAnswer:"Provide filenames after the archive: `unzip archive.zip file1.txt file2.txt`",explanation:'You can use wildcards but must quote them: `unzip archive.zip "*.txt"`.',hint:"Quote wildcards to prevent shell expansion.",level:"intermediate",codeExample:'unzip documents.zip "*.pdf"'},{question:"How do you exclude certain files from extraction?",shortAnswer:'Use `-x` followed by patterns: `unzip archive.zip -x "*.log"`',explanation:"Patterns are shell-style wildcards; multiple patterns allowed.",hint:"Combine with inclusion for fine control.",level:"advanced",codeExample:'unzip archive.zip -x "*secret*" "*.tmp"'},{question:"How do you prevent `unzip` from overwriting existing files?",shortAnswer:"Use `-n` (never overwrite) or `-o` (force overwrite).",explanation:"Default behavior is to prompt if the file exists; `-n` skips, `-o` overwrites without prompt.",hint:"Use `-n` in scripts to avoid interactive prompts.",level:"intermediate",codeExample:"unzip -n archive.zip   # skip existing files"},{question:"Can `unzip` extract password-protected ZIP files?",shortAnswer:"Yes, with `-P password` (insecure) or it prompts interactively.",explanation:"The encryption is weak; consider `7z` for stronger crypto.",hint:"`-P` is not recommended because password appears in process list.",level:"intermediate",codeExample:"unzip -P mypassword secret.zip"},{question:"What is the purpose of `-j` in `unzip`?",shortAnswer:"Junk paths: extracts files without directory structure.",explanation:"All files are placed directly in the extraction directory, ignoring subfolders.",hint:"Be careful of filename collisions.",level:"advanced",codeExample:"unzip -j archive.zip -d flat/"},{question:"How do you extract only newer files from a ZIP (update)?",shortAnswer:"Use `-u` (update): `unzip -u archive.zip`",explanation:"Extracts only files that are newer than existing copies or do not exist.",hint:"Useful for incremental updates.",level:"advanced",codeExample:"unzip -u patch.zip -d /application/"},{question:"Why does `unzip` sometimes ask for overwrite confirmation?",shortAnswer:"Because extracted files already exist; `unzip` defaults to interactive mode.",explanation:"Use `-n` (never) or `-o` (overwrite) to bypass.",hint:"In scripts, always specify one of these options.",level:"basic",codeExample:"unzip -o archive.zip   # overwrite all"},{question:"How can you extract a ZIP to stdout without writing files?",shortAnswer:"Use `unzip -p archive.zip filename` (prints file content).",explanation:"Useful for piping a single file to another command.",hint:"`unzip -p archive.zip README.md | less`",level:"advanced",codeExample:"unzip -p docs.zip chapter1.txt | wc -l"},{question:"What does the `-q` option do?",shortAnswer:"Quiet mode: suppresses normal output messages.",explanation:"Only errors are displayed. Useful in scripts.",hint:"Combine with `-o` for silent overwrite.",level:"intermediate",codeExample:"unzip -q archive.zip -d output/"},{question:"Can `unzip` handle ZIP files larger than 4GB?",shortAnswer:"Yes, if compiled with large file support (ZIP64).",explanation:"Most modern versions support ZIP64; older ones may fail.",hint:"Test with `unzip -t large.zip` first.",level:"expert",codeExample:"unzip hugefile.zip   # may need up-to-date unzip"},{question:"How do you extract a ZIP using `unzip` without changing timestamps?",shortAnswer:"Use `-DD` (no time restoration) or `--d`? Actually `unzip` by default restores timestamps. To disable: `unzip -DD archive.zip`.",explanation:"`-DD` forces current timestamp on extracted files.",hint:"Also used to avoid metadata corruption in some workflows.",level:"expert",codeExample:"unzip -DD archive.zip -d current_time/"},{question:"Why does `unzip` sometimes produce 'unsupported compression method 98'?",shortAnswer:"The archive uses newer compression (e.g., LZMA) not supported by classic unzip.",explanation:"Use `7z` or `p7zip` instead for such archives.",hint:"`7z x archive.zip` will handle modern methods.",level:"expert",codeExample:"7z x archive.zip   # better compatibility"},{question:"How do you extract a ZIP file with international (UTF-8) filenames?",shortAnswer:"Use `-O` charset option: `unzip -O cp850 archive.zip` on Windows; Linux often auto-detects.",explanation:"Older ZIPs may use non-UTF-8 encoding; specify correct charset.",hint:"`-O utf-8` usually correct for modern files.",level:"expert",codeExample:"unzip -O windows-1252 old_archive.zip"},{question:"What is the difference between `unzip` and `gunzip`?",shortAnswer:"`unzip` extracts .zip archives (multiple files); `gunzip` decompresses .gz (single file).",explanation:"They are for different compression formats (PKZIP vs gzip).",hint:"Use `unzip` for `.zip`, `gunzip` for `.gz`.",level:"basic",codeExample:"unzip archive.zip vs gunzip file.gz"},{question:"How can you batch extract multiple ZIP files?",shortAnswer:'Loop over them: `for f in *.zip; do unzip "$f" -d "${f%.zip}"; done`',explanation:"Extracts each ZIP into a folder named after the archive (without .zip).",hint:"Add `-q` for quiet bulk extraction.",level:"intermediate",codeExample:'for zip in *.zip; do unzip -q "$zip" -d "${zip%.zip}"; done'},{question:"Can `unzip` extract from stdin?",shortAnswer:"Yes: `cat archive.zip | unzip` or `unzip -`",explanation:"Useful when zip file is generated by another command.",hint:"Example: `curl -s http://example.com/file.zip | unzip -d /tmp -`",level:"expert",codeExample:"unzip -p - archive.zip   # needs filename; better: cat archive.zip | unzip -"},{question:"How do you extract only the newest file from a ZIP?",shortAnswer:"Pipe `unzip -l` to sort and tail, then extract that single file.",explanation:"`unzip -l` shows timestamps; `tail -1` gets last (usually newest).",hint:"`unzip -l archive.zip | tail -1 | awk '{print $4}' | xargs unzip archive.zip`",level:"expert",codeExample:`latest=$(unzip -l archive.zip | grep -v '/$' | tail -1 | awk '{print $4}'); unzip archive.zip "$latest"`},{question:"What does `unzip -Z` do?",shortAnswer:"Displays ZIP archive info similar to `zipinfo`, e.g., `unzip -Z1` lists filenames only.",explanation:"`-Z` accepts suboptions (1,2, etc.) for different output formats.",hint:"`unzip -Z1 archive.zip` gives one file per line.",level:"expert",codeExample:"unzip -Z1 archive.zip | xargs -I{} file {}"},{question:"Why does `unzip` on Linux preserve execute permissions?",shortAnswer:"Because ZIP format stores Unix file permissions (if created on Unix with `zip -r`).",explanation:"Windows ZIP tools may not store execute bits; result may have default permissions.",hint:"Use `unzip -X` to restore original permissions if stored.",level:"advanced",codeExample:"unzip -X archive.zip   # restore extra fields"},{question:"How can you fix a truncated ZIP file?",shortAnswer:"Use `zip -F` or `zip -FF` to attempt repair, or use `unzip -t output` to see what's recoverable.",explanation:"If only central directory is missing, `unzip` may still extract using local headers.",hint:"`zip -FF corrupt.zip --out repaired.zip`",level:"expert",codeExample:"unzip -t partial.zip   # lists files that can be extracted"},{question:"What is the purpose of the `-a` option in `unzip`?",shortAnswer:"Converts DOS/Windows text files to Unix text format (CR+LF to LF).",explanation:"Useful when extracting archives created on Windows to avoid ^M characters.",hint:"`unzip -a archive.zip` also works the other way with `-aa`.",level:"advanced",codeExample:"unzip -a win_archive.zip   # fixes line endings"},{question:"Can `unzip` list files without decompressing them?",shortAnswer:"Yes, `-l` and `-v` list without extraction.",explanation:"These read the central directory quickly.",hint:"`unzip -l` shows compressed sizes, CRC.",level:"basic",codeExample:"unzip -l archive.zip"},{question:"How do you extract files with spaces in names using `unzip`?",shortAnswer:'Quote the filename: `unzip archive.zip "my file.txt"`',explanation:"Shell treats spaces as argument separators; quotes keep them together.",hint:"Use tab completion or escape spaces with backslash.",level:"intermediate",codeExample:"unzip archive.zip 'My Document.pdf'"},{question:"What is the difference between `unzip` and `jar xf`?",shortAnswer:"`jar xf` extracts JAR files (which are ZIPs with metadata). `unzip` also works on JARs but may ignore manifest.",explanation:"Both can extract; `jar` preserves Java-specific attributes.",hint:"Use `jar xf` for Java classpath extraction.",level:"expert",codeExample:"jar xf my.jar   # extracts META-INF as well"},{question:"Why does `unzip` give 'caution: filename not matched' error?",shortAnswer:"The pattern or filename specified does not exist in the archive.",explanation:"Check spelling or use `unzip -l` to verify exact names.",hint:"Wildcards must be quoted.",level:"intermediate",codeExample:"unzip archive.zip 'readme.txt'   # ensure file exists"},{question:"How do you create a shell script to unzip and move contents up one level?",shortAnswer:"Extract then move: `unzip archive.zip -d temp/ && mv temp/* . && rmdir temp`",explanation:"This flattens a ZIP that has a single root directory.",hint:"Be cautious of dotfiles and conflicts.",level:"advanced",codeExample:"unzip -q archive.zip -d extracted && mv extracted/* . && rm -rf extracted"},{question:"What does `unzip -v` output besides file list?",shortAnswer:"Verbose headers including compression method, file attributes, and total compression ratio.",explanation:"Useful for detailed archive inspection.",hint:"`unzip -v archive.zip | less`",level:"advanced",codeExample:"unzip -v archive.zip | head -30"}],V=`#!/bin/bash
# unzip_basic.sh - Basic extraction with unzip

echo "=== Basic unzip Usage ==="

# Create a sample ZIP file
echo "Creating sample archive..."
mkdir -p testdata
echo "File one content" > testdata/file1.txt
echo "File two content" > testdata/file2.txt
mkdir -p testdata/subdir
echo "Nested content" > testdata/subdir/secret.txt
zip -r sample.zip testdata

echo -e "\\n1. Extract entire archive:"
unzip sample.zip
ls -l testdata/

echo -e "\\n2. Extract to a different directory (-d):"
mkdir extracted
unzip sample.zip -d extracted
ls -l extracted/

echo -e "\\n3. List contents without extracting (-l):"
unzip -l sample.zip

echo -e "\\n4. Quiet extraction (-q) - suppress messages:"
mkdir quiet_extract
unzip -q sample.zip -d quiet_extract
echo "Extraction completed silently"

echo -e "\\n5. Overwrite prevention (-n):"
# Simulate existing file
touch testdata/file1.txt
echo "Trying to extract without overwriting:"
unzip -n sample.zip -d testdata

# Cleanup
rm -rf testdata extracted quiet_extract sample.zip`,Q=`#!/bin/bash
# unzip_options.sh - Exploring advanced options

echo "=== Unzip Options Demo ==="

# Create test ZIP with various files
echo "Creating test archive..."
mkdir -p testfiles
echo "Document 1" > testfiles/doc1.txt
echo "Document 2" > testfiles/doc2.txt
echo "Picture 1" > testfiles/image1.png
echo "Picture 2" > testfiles/image2.png
mkdir -p testfiles/backup
echo "Important" > testfiles/backup/data.txt
zip -r test.zip testfiles

echo -e "\\n1. Test archive integrity (-t):"
unzip -t test.zip

echo -e "\\n2. Extract with verbose output (-v):"
mkdir verbose_out
unzip -v test.zip -d verbose_out | head -20

echo -e "\\n3. Extract without directory structure (-j):"
mkdir junked
unzip -j test.zip "*.txt" -d junked
ls -l junked/

echo -e "\\n4. Extract only newer files (-u):"
touch testfiles/newer.txt
zip test.zip testfiles/newer.txt
mkdir update_test
cp testfiles/doc1.txt update_test/  # old version
unzip -u test.zip -d update_test
ls -l update_test/

echo -e "\\n5. Password extraction (if encrypted):"
zip -e -P secret encrypted.zip testfiles/doc1.txt
unzip -P secret encrypted.zip -d encrypt_out
ls encrypt_out/

echo -e "\\n6. Extract files matching a pattern:"
mkdir pattern_out
unzip test.zip "*.png" -d pattern_out
ls pattern_out/

# Cleanup
rm -rf testfiles test.zip verbose_out junked update_test encrypted.zip encrypt_out pattern_out`,J=`#!/bin/bash
# unzip_selective.sh - Extracting specific files

echo "=== Selective Extraction ==="

# Create a structured ZIP
mkdir -p project/{src,doc,backup}
echo "main() { }" > project/src/main.c
echo "README" > project/README.md
echo "config" > project/settings.ini
echo "old data" > project/backup/old_backup.txt
zip -r project.zip project

echo -e "\\n1. Extract only specific file types:"
mkdir only_c
unzip project.zip "*.c" -d only_c
find only_c -type f

echo -e "\\n2. Extract excluding certain files (-x):"
mkdir exclude_backup
unzip project.zip -x "*/backup/*" -d exclude_backup
find exclude_backup -type f

echo -e "\\n3. Extract files matching multiple patterns:"
mkdir multi_pattern
unzip project.zip "*.md" "*.ini" -d multi_pattern
ls multi_pattern/project/

echo -e "\\n4. Extract files by name (literal):"
mkdir specific
unzip project.zip project/README.md project/settings.ini -d specific
ls specific/project/

echo -e "\\n5. Extract from stdin using -p (pipe):"
unzip -p project.zip project/README.md
echo "Content piped to stdout above"

echo -e "\\n6. Extract newest file only (using -l and tail):"
latest=$(unzip -l project.zip | grep -v '/' | tail -1 | awk '{print $4}')
echo "Latest file: $latest"
unzip project.zip "$latest" -d latest_only

# Cleanup
rm -rf project project.zip only_c exclude_backup multi_pattern specific latest_only`,X=`#!/bin/bash
# unzip_scripting.sh - Using unzip in automation

echo "=== Scripting with unzip ==="

# Function: extract all ZIPs in a directory
extract_all_zips() {
    local dir=$1
    for zipfile in "$dir"/*.zip; do
        if [ -f "$zipfile" ]; then
            local base=$(basename "$zipfile" .zip)
            mkdir -p "$dir/extracted_$base"
            unzip -q "$zipfile" -d "$dir/extracted_$base"
            echo "Extracted: $zipfile -> extracted_$base/"
        fi
    done
}

# Function: extract only config files from a backup
extract_configs() {
    local archive=$1
    local outdir=$2
    if [ -f "$archive" ]; then
        unzip -j "$archive" "*.conf" "*.cfg" "*.ini" -d "$outdir" 2>/dev/null
        echo "Config files extracted to $outdir"
    else
        echo "Archive not found"
    fi
}

# Create sample ZIPs
echo "Creating test environment..."
mkdir -p zips
for i in 1 2 3; do
    mkdir -p "data$i"
    echo "content $i" > "data$i/file$i.txt"
    echo "config $i" > "data$i/app$i.conf"
    zip -q -r "zips/backup$i.zip" "data$i"
done

echo -e "\\n1. Batch extract all ZIPs:"
extract_all_zips zips
ls -l zips/

echo -e "\\n2. Extract only config files from backup:"
zip -r all.zip data1 data2
mkdir config_out
extract_configs all.zip config_out
ls -l config_out/

echo -e "\\n3. Unzip with progress using pv (if installed):"
if command -v pv &>/dev/null; then
    pv all.zip | unzip -q -d pv_out
    echo "Extracted with progress"
else
    unzip -q all.zip -d pv_out
    echo "pv not installed, regular unzip used"
fi

echo -e "\\n4. Validate all ZIPs in a directory:"
for zipf in zips/*.zip; do
    if unzip -t "$zipf" &>/dev/null; then
        echo "✓ $zipf is valid"
    else
        echo "✗ $zipf is corrupt"
    fi
done

echo -e "\\n5. Extract respecting timestamps (default behavior):"
mkdir timestamps
unzip -q all.zip -d timestamps
ls -l timestamps/data1/

# Cleanup
rm -rf data1 data2 data3 zips all.zip config_out pv_out timestamps`,ee=()=>{const x=new Date().getFullYear()-1998,[t,m]=i.useState("default"),[s,u]=i.useState("extracted_files"),[o,h]=i.useState(!1),[n,p]=i.useState("default"),[l,c]=i.useState(5242880),[a,g]=i.useState(!1);return i.useEffect(()=>{g(!0),setTimeout(()=>g(!1),300)},[t,s,o,n]),e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes subtlePulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3); }
      70% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-slide-up, [class*="animate-"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
    .animate-fade-slide-up {
      animation: fadeSlideUp 0.5s ease-out forwards;
    }
    .animate-pulse-subtle {
      animation: subtlePulse 1.5s infinite;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    }
    .svg-step-hover {
      transition: filter 0.2s ease, transform 0.2s ease;
    }
    .svg-step-hover:hover {
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
      transform: scale(1.02);
    }
    .teacher-note-hover {
      transition: background-color 0.2s ease, border-left-width 0.2s ease;
    }
    .teacher-note-hover:hover {
      background-color: rgba(59, 130, 246, 0.05);
      border-left-width: 6px;
    }
  `}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-12 md:py-16 animate-fade-slide-up",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent mb-4",children:"📂 The `unzip` Command"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",children:"Extract files from ZIP archives — restore compressed packages, software, and backups."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12 transition-all duration-300 hover:shadow-xl card-hover",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"$"})," Simulate unzip extraction"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mb-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Extraction mode:"}),e.jsxs("select",{value:t,onChange:d=>m(d.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700",children:[e.jsx("option",{value:"default",children:"Default (extract all)"}),e.jsx("option",{value:"subdir",children:"Extract to subdirectory"}),e.jsx("option",{value:"list",children:"List contents (-l)"}),e.jsx("option",{value:"test",children:"Test integrity (-t)"}),e.jsx("option",{value:"quiet",children:"Quiet extraction (-q)"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2",children:"Target directory:"}),e.jsx("input",{type:"text",value:s,onChange:d=>u(d.target.value),className:"w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 font-mono",disabled:t!=="subdir"})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-4 mb-4",children:[e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:o,onChange:()=>h(!o)}),e.jsx("span",{children:"Verbose output (-v)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:n==="never",onChange:()=>p(n==="never"?"default":"never")}),e.jsx("span",{children:"Never overwrite (-n)"})]}),e.jsxs("label",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"checkbox",checked:n==="always",onChange:()=>p(n==="always"?"default":"always")}),e.jsx("span",{children:"Force overwrite (-o)"})]})]}),e.jsxs("div",{className:"bg-gray-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-green-400",children:[e.jsxs("div",{className:"flex items-center gap-2 text-gray-400 mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"}),e.jsxs("span",{children:["unzip ",t==="list"?"-l ":"",t==="test"?"-t ":"",t==="quiet"?"-q ":"",o?"-v ":"",n==="never"?"-n ":"",n==="always"?"-o ":"",t==="subdir"?`-d ${s} `:"","archive.zip"]})]}),e.jsxs("pre",{className:b("transition-opacity duration-300 whitespace-pre-wrap",a?"opacity-70":"opacity-100"),children:[t==="list"&&`Archive:  archive.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
     1234  2025-03-18 10:00   file1.txt
     5678  2025-03-18 10:01   file2.txt
---------                     -------
     6912                     2 files`,t==="test"&&`Archive:  archive.zip
    testing: file1.txt                 OK
    testing: file2.txt                 OK
No errors detected in compressed data.`,t!=="list"&&t!=="test"&&`Archive:  archive.zip
  inflating: ${t==="subdir"?s+"/":""}file1.txt  
  inflating: ${t==="subdir"?s+"/":""}file2.txt  
${o?`   creating: extracted_files/subdir/
  inflating: extracted_files/subdir/data.txt
`:""}Extraction complete.`]})]}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-3 italic",children:"💡 `unzip` is available on Linux, macOS, and Windows (via tools like Cygwin or Git Bash)."})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.1s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-blue-500 pl-3 mb-4",children:"📖 What is `unzip`?"}),e.jsxs("p",{className:"mb-3",children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 rounded",children:"unzip"})," extracts files from ZIP archives created by `zip` or other archivers. It restores the original directory structure, permissions, and timestamps."]}),e.jsx("p",{children:"As the counterpart to `zip`, `unzip` is essential for handling software packages, email attachments, backup restoration, and any ZIP file you encounter in cross-platform environments."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-green-500 pl-3 mb-4",children:"🎯 Prototype & Signature"}),e.jsx("div",{className:"font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded",children:e.jsx("code",{children:"unzip [options] archive.zip [-d directory] [file(s)] [-x pattern]"})}),e.jsxs("ul",{className:"mt-4 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Purpose:"})," Extract files from ZIP archives."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Return:"})," Exit 0 on success, non-zero on error (bad archive, missing files)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"When used:"})," Whenever you need to open or restore a ZIP file."]})]})]})]}),e.jsxs("div",{className:"space-y-6 animate-fade-slide-up",style:{animationDelay:"0.2s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-purple-500 pl-3 mb-4",children:"🌍 Real-World Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Software installation:"})," Many downloadable packages come as `.zip` files."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Email attachments:"})," Extract documents sent as ZIP archives."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Backup recovery:"})," ",e.jsx("code",{className:"text-sm",children:"unzip backup.zip -d /restore/path"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Selective extraction:"})," ",e.jsx("code",{className:"text-sm",children:'unzip archive.zip "*.txt" -x "*.log"'})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Batch processing:"})," Loop over multiple ZIP files and extract them."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-2xl font-bold border-l-4 border-amber-500 pl-3 mb-4",children:"💡 Professional Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"List contents:"})," ",e.jsx("code",{className:"text-sm",children:"unzip -l archive.zip"})," (no extraction)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test archive integrity:"})," ",e.jsx("code",{className:"text-sm",children:"unzip -t archive.zip"})," before extraction."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extract to different directory:"})," ",e.jsx("code",{className:"text-sm",children:"unzip archive.zip -d /target/dir"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extract specific files:"})," ",e.jsx("code",{className:"text-sm",children:"unzip archive.zip document.pdf image.jpg"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Quiet extraction:"})," ",e.jsx("code",{className:"text-sm",children:"unzip -q archive.zip"})," for scripts."]})]})]})]})]})}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-center",children:"🔄 How `unzip` Extracts an Archive"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:e.jsxs("svg",{viewBox:"0 0 900 300",xmlns:"http://www.w3.org/2000/svg",className:"w-full h-auto",children:[e.jsx("rect",{x:"20",y:"30",width:"160",height:"80",rx:"8",fill:"#3b82f6",fillOpacity:"0.1",stroke:"#3b82f6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"1. ZIP archive"}),e.jsx("text",{x:"100",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"archive.zip"}),e.jsx("line",{x1:"180",y1:"70",x2:"230",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow9)"}),e.jsx("rect",{x:"240",y:"30",width:"160",height:"80",rx:"8",fill:"#10b981",fillOpacity:"0.1",stroke:"#10b981",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"320",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"2. Read central dir"}),e.jsx("text",{x:"320",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Index of files"}),e.jsx("text",{x:"320",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"timestamps, sizes"}),e.jsx("line",{x1:"400",y1:"70",x2:"450",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow9)"}),e.jsx("rect",{x:"460",y:"30",width:"160",height:"80",rx:"8",fill:"#f59e0b",fillOpacity:"0.1",stroke:"#f59e0b",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"540",y:"50",textAnchor:"middle",fill:"currentColor",fontSize:"13",fontWeight:"bold",children:"3. DEFLATE inflate"}),e.jsx("text",{x:"540",y:"70",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"Decompress each"}),e.jsx("text",{x:"540",y:"85",textAnchor:"middle",fill:"currentColor",fontSize:"11",children:"file stream"}),e.jsx("line",{x1:"620",y1:"70",x2:"670",y2:"70",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrow9)"}),e.jsx("rect",{x:"680",y:"30",width:"140",height:"80",rx:"8",fill:"#8b5cf6",fillOpacity:"0.1",stroke:"#8b5cf6",strokeWidth:"2",className:"svg-step-hover"}),e.jsx("text",{x:"750",y:"55",textAnchor:"middle",fill:"currentColor",fontSize:"14",fontWeight:"bold",children:"4. Restored files"}),e.jsx("text",{x:"750",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"original names & paths"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow9",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#9ca3af"})})}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#6b7280",fontSize:"12",fontStyle:"italic",children:".zip → index → inflate → original files"}),e.jsx("rect",{x:"680",y:"180",width:"80",height:"30",rx:"4",fill:"#ef4444",fillOpacity:"0.3",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;0.6;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"720",y:"200",textAnchor:"middle",fill:"currentColor",fontSize:"10",children:"Restored"})]})})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-slide-up",style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-bold",children:"📁 Practical Shell Scripts"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(r,{fileModule:V,title:"Basic Extraction",highlightLines:[4,9]}),e.jsx(r,{fileModule:Q,title:"Extraction Options (-d, -l, -t, -q)",highlightLines:[6,12,18]}),e.jsx(r,{fileModule:J,title:"Selective File Extraction",highlightLines:[5,10,15]}),e.jsx(r,{fileModule:X,title:"Scripting with unzip",highlightLines:[8,16,24]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-red-500 dark:text-red-400 mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Extracting into current directory without checking contents:"})," ZIP may overwrite existing files; use `-n` or extract to subdir."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting `-d` target directory:"})," Archive contents spam the current folder."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not quoting wildcards:"}),' `unzip archive.zip *.txt` - shell expands `*.txt` before unzip sees it; use quotes: `"*.txt"`.']}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming `unzip` is installed on minimal systems:"})," Some Linux servers don't have it by default; install `unzip` package."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extracting from UTF-8 filenames incorrectly:"})," Older `unzip` versions may mangle Unicode. Use `-O` option to specify charset."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md card-hover",children:[e.jsx("h2",{className:"text-xl font-bold text-green-500 dark:text-green-400 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Always list contents first:"})," `unzip -l archive.zip` before full extraction."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Test archive integrity before extracting important data:"})," `unzip -t archive.zip`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extract to a temporary directory to avoid clutter:"})," ",e.jsx("code",{className:"text-sm",children:"unzip archive.zip -d temp/"}),"."]}),e.jsx("li",{children:e.jsx("strong",{children:"Use `-q` in scripts to suppress verbose output."})}),e.jsx("li",{children:e.jsx("strong",{children:"Set file permissions using `umask` before extraction if needed."})})]})]})]}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8 animate-fade-slide-up",style:{animationDelay:"0.6s"},children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border-l-8 border-blue-400",children:[e.jsx("h2",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"💭 Think About..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"What could happen if you extract a ZIP that contains absolute paths (e.g., `/etc/passwd`)?"}),e.jsx("li",{children:"How would you extract only files modified after a certain date from a ZIP?"}),e.jsx("li",{children:'Why might `unzip` fail with "End-of-central-directory signature not found"?'})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border-l-8 border-green-400",children:[e.jsx("h2",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"📋 Student Mini Checklist"}),e.jsxs("ul",{className:"list-check space-y-2",children:[e.jsx("li",{children:"✅ Can extract a ZIP archive with `unzip archive.zip`."}),e.jsx("li",{children:"✅ Can list contents using `-l`."}),e.jsx("li",{children:"✅ Can test integrity with `-t`."}),e.jsx("li",{children:"✅ Can extract to a specific directory with `-d`."}),e.jsx("li",{children:'✅ Can extract specific files (e.g., `"*.txt"`).'}),e.jsx("li",{children:"✅ Can suppress output with `-q`."})]})]})]}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(y,{title:"Frequently Asked Questions about unzip Command",questions:K})}),e.jsx("section",{className:"max-w-6xl mx-auto px-4 py-8 animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 border-l-8 border-indigo-500 teacher-note-hover transition-all",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center text-xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-800 dark:text-indigo-300",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Sukanta Hui • ",x," years experience (since 1998)"]})]})]}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"✉️ Email:"})," sukantahui@codernaccotax.co.in | ",e.jsx("strong",{children:"📞 Mobile:"})," 7003756860"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"💻 Expertise:"})," Programming Language, RDBMs, Operating System, Web Development"]}),e.jsx("hr",{className:"my-3 border-gray-300 dark:border-gray-700"}),e.jsxs("p",{children:[e.jsx("strong",{children:"🎓 Classroom Tip:"})," Bring a real-world scenario: Download a ZIP from the internet (e.g., a book from Project Gutenberg), then demonstrate `unzip -l`, `unzip -t`, and finally `unzip -d book/`. Show how to extract only the text files using wildcards. This bridges theory and practice."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"⚠️ Remember:"}),' Warn students about "zip bombs" – a malicious zip that expands to huge size. Always test with `unzip -l` and `unzip -t` before full extraction, especially for untrusted sources.']}),e.jsxs("p",{children:[e.jsx("strong",{children:"🚀 Pro Challenge:"})," Write a script that finds all `.zip` files in a directory, tests each, and if valid, extracts them into subdirectories named after the zip file (without extension). This simulates a bulk extraction utility."]})]})]})})]})},ce=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));export{re as T,ae as a,oe as b,le as c,ce as d};
