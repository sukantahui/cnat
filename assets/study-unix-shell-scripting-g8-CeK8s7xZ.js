import{j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{S as i}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const l=`#!/bin/bash
# debugging_demo.sh – Demonstrates set -x for tracing execution
# Usage: ./debugging_demo.sh [--debug]

set -euo pipefail
IFS=$'\\n\\t'

# Enable debugging if --debug flag is passed
if [[ "\${1:-}" == "--debug" ]]; then
    echo "🔍 Debug mode ON"
    set -x
fi

# A simple function to demonstrate tracing
greet() {
    local name="$1"
    echo "Hello, $name!"
}

# Loop with arithmetic
sum=0
for i in {1..5}; do
    sum=$((sum + i))
done
echo "Sum 1..5 = $sum"

# Function call
greet "Tuhina"

# Word splitting demonstration (unquoted)
files="file1.txt file2.txt"
for f in $files; do
    echo "Processing: $f"
done

# Disable tracing if it was enabled
if [[ "\${1:-}" == "--debug" ]]; then
    set +x
    echo "🔍 Debug mode OFF"
fi

exit 0`,o=`#!/bin/bash
# debugging_tricks.sh – Advanced debugging techniques
# Usage: ./debugging_tricks.sh [--trace] [--debug-file]

set -euo pipefail
IFS=$'\\n\\t'

# ---------- 1. Custom PS4 with line numbers and source file ----------
export PS4='+ \${BASH_SOURCE}:\${LINENO}: \${FUNCNAME[0]:+\${FUNCNAME[0]}(): }'

# ---------- 2. Conditional tracing via DEBUG flag ----------
DEBUG_MODE=0
TRACE_FILE=""

while [[ $# -gt 0 ]]; do
    case "$1" in
        --trace) DEBUG_MODE=1; shift ;;
        --debug-file) TRACE_FILE="$2"; shift 2 ;;
        *) echo "Unknown option: $1"; exit 1 ;;
    esac
done

# Redirect trace output to a file if requested
if [[ -n "$TRACE_FILE" ]]; then
    exec 5> "$TRACE_FILE"
    BASH_XTRACEFD=5
fi

# Enable tracing conditionally
if [[ $DEBUG_MODE -eq 1 ]]; then
    echo "🔍 Tracing enabled"
    set -x
fi

# ---------- 3. trap DEBUG – run command before every statement ----------
debug_breakpoint() {
    # Only break if a certain condition is met
    if [[ "\${CUSTOM_VAR:-}" == "break" ]]; then
        echo "🛑 Breakpoint hit at line $LINENO"
        read -p "Press Enter to continue... "
    fi
}
trap debug_breakpoint DEBUG

# ---------- Demo code ----------
CUSTOM_VAR="normal"
echo "This is a normal line."

CUSTOM_VAR="break"
echo "This line triggers the breakpoint."

CUSTOM_VAR="normal"
echo "Tracing continues."

# ---------- 4. Selective tracing: only trace a block ----------
slow_function() {
    local count="$1"
    local result=0
    # Only trace inside this function
    set -x
    for ((i=0; i<count; i++)); do
        result=$((result + i * 2))
    done
    set +x
    echo "Result: $result"
}

slow_function 3

# ---------- Cleanup ----------
if [[ $DEBUG_MODE -eq 1 ]]; then
    set +x
fi
if [[ -n "$TRACE_FILE" ]]; then
    exec 5>&-
    echo "Trace written to $TRACE_FILE"
fi

exit 0`,d=()=>{const n=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes magnifyGlow {
          0% { filter: drop-shadow(0 0 2px rgba(96,165,250,0.5)); }
          50% { filter: drop-shadow(0 0 12px rgba(96,165,250,0.8)); }
          100% { filter: drop-shadow(0 0 2px rgba(96,165,250,0.5)); }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["🔍 Example Script: ",e.jsx("span",{className:"text-blue-400",children:"Debugging with set -x"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["When scripts misbehave, you need X‑ray vision.",e.jsx("span",{className:"text-blue-400",children:" Tuhina"})," in ",e.jsx("span",{className:"italic",children:"Ichapur"})," and",e.jsx("span",{className:"text-blue-400",children:" Debangshu"})," in ",e.jsx("span",{className:"italic",children:"Barrackpore"}),"use ",e.jsx("code",{children:"set -x"})," to see exactly what the shell is doing – and fix bugs in minutes."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"340",height:"140",viewBox:"0 0 340 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Magnifying glass over shell code showing traced lines",children:[e.jsxs("g",{transform:"translate(240, 60)",children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"6",rx:"3",fill:"#9ca3af",transform:"rotate(45)"}),e.jsx("circle",{cx:"-8",cy:"22",r:"18",fill:"none",stroke:"#60a5fa",strokeWidth:"2",strokeDasharray:"4 3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;20;0",dur:"3s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"-8",cy:"22",r:"10",fill:"none",stroke:"#3b82f6",strokeWidth:"1.5"})]}),e.jsxs("g",{transform:"translate(40, 30)",children:[e.jsx("rect",{x:"0",y:"0",width:"160",height:"80",rx:"6",fill:"#1e293b",stroke:"#4b5563"}),e.jsx("text",{x:"15",y:"20",fontSize:"12",fill:"#e0e7ff",fontFamily:"monospace",children:"+ [[ -f config.sh ]]"}),e.jsx("text",{x:"15",y:"40",fontSize:"12",fill:"#e0e7ff",fontFamily:"monospace",children:"+ source config.sh"}),e.jsx("text",{x:"15",y:"60",fontSize:"12",fill:"#e0e7ff",fontFamily:"monospace",children:"+ BACKUP_DIR=/backup"})]}),e.jsxs("g",{transform:"translate(120, 110)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"22",rx:"11",fill:"#312e81"}),e.jsx("text",{x:"15",y:"17",fontSize:"12",fill:"#e0e7ff",children:"set -x"})]})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"🧠 Debugging = Understanding What Actually Happens"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"text-amber-400",children:"`set -x`"})," (or ",e.jsx("code",{children:"set -o xtrace"}),") prints each command and its arguments after expansion, prefixed with ",e.jsx("code",{children:"+"}),". It's the single most useful tool for diagnosing shell script problems."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Swadeep"})," once spent hours on a condition that never evaluated true. One line of ",e.jsx("code",{children:"set -x"})," revealed that a variable contained a trailing newline – invisible in normal output, but obvious in trace mode."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-blue-700","hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"🎯"})," Quick Start"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"bash -x script.sh"})," – run with tracing from start"]}),e.jsxs("li",{children:[e.jsx("code",{children:"set -x; ...; set +x"})," – trace only a section"]}),e.jsxs("li",{children:[e.jsx("code",{children:"#!/bin/bash -x"})," – permanent trace (not recommended)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"PS4='+${BASH_SOURCE}:${LINENO}: '"})," – custom trace prefix"]})]})]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"📜 debugging_demo.sh – Tracing Functions and Loops"}),e.jsx(i,{fileModule:l,title:"🐞 debugging_demo.sh – Before and after set -x",highlightLines:[4,15,22]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 No tracing"})," – normal output"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 With set -x"})," – each step printed"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Function calls"})," – see arguments passed"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Variable expansion"})," – see actual values"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Loop iterations"})," – track index"]})]})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-3 inline-block",children:"🎩 debugging_tricks.sh – Custom PS4, trap DEBUG, Selective Tracing"}),e.jsx(i,{fileModule:o,title:"🔧 debugging_tricks.sh – Professional debugging techniques",highlightLines:[5,11,17,22]}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["For complex scripts, basic ",e.jsx("code",{children:"set -x"})," can be too noisy. These techniques let you focus on what matters: line numbers, file names, conditional tracing, and even breaking on specific conditions."]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Debugging Pitfalls – Avoid These"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Leaving `set -x` enabled in production scripts (exposes internal data).","❌ Forgetting that `set -x` outputs to stderr – may fill logs if not redirected.","❌ Assuming `+` is part of the command output, not the trace marker.","❌ Not quoting variables – trace shows the expanded values, but may mislead if word splitting occurs.","❌ Using `set -x` with `set -e` – the trace may exit unexpectedly on error.","❌ Overwhelming output – trace every line instead of focusing on suspicious sections.","❌ Not preserving exit codes when inserting debug code (`|| true` can mask errors)."].map((r,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:r})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Debugging Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Use `bash -x script.sh` for one‑off debugging runs.","🔹 Wrap trace sections with `set -x` / `set +x` – don't trace the whole script.","🔹 Customize `PS4` to include line numbers and function names.","🔹 Redirect trace output to a file: `exec 5> debug.log; BASH_XTRACEFD=5`.","🔹 Use `trap DEBUG` to run a command before every statement (e.g., print variable).","🔹 Keep a clean version of the script without debug code in version control.","🔹 Combine `set -x` with `set -v` to see raw lines before expansion."].map((r,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:r})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips – Advanced Debugging"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `PS4` to show line numbers and function stack."})," Example:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:"export PS4='+${BASH_SOURCE}:${LINENO}: ${FUNCNAME[0]:+${FUNCNAME[0]}(): }'"}),"This pinpoints exactly where each trace line originates."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Conditional debugging with `if` and a variable."})," Define a debug flag:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:'[[ "$DEBUG" == 1 ]] && set -x'}),"Enable only when needed: ",e.jsx("code",{children:"DEBUG=1 ./script.sh"}),"."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `trap DEBUG` to create a breakpoint."}),e.jsx("code",{children:`trap 'echo "Stopped at line $LINENO"; read -p "Continue? "' DEBUG`})," – this pauses before each line."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Log trace to a separate file."})," Preserve your terminal output:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:"exec 5> trace.log; BASH_XTRACEFD=5; set -x"})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"For POSIX sh,"}),' there\'s no `PS4`; use `sh -x script.sh` or manually insert `echo "DEBUG: ..."` statements.']})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"debugging_tricks.sh"}),", we set ",e.jsx("code",{children:"PS4='+ $BASH_SOURCE:$LINENO '"}),". What does ",e.jsx("code",{children:"$BASH_SOURCE"})," contain? How does it differ from ",e.jsx("code",{children:"$0"}),"?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try adding a ",e.jsx("code",{children:"trap DEBUG"})," that prints the value of a variable before each command. Can you make it conditional so it only triggers when the variable is empty?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",n," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“For ",e.jsxs("span",{className:"font-semibold",children:[n," years"]}),", I've watched students stare at broken scripts. The moment they learn ",e.jsx("code",{children:"set -x"}),", their debugging time drops from hours to minutes.",e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"})," now starts every debugging session with ",e.jsx("code",{children:"bash -x"})," – she calls it her ‘superpower’. It really is.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#bash_x"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#xtrace"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#PS4"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Debugging Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-blue-400",children:[e.jsx("li",{children:"Run with `bash -x script.sh` to see full trace."}),e.jsx("li",{children:"Wrap suspicious sections with `set -x` … `set +x`."}),e.jsx("li",{children:"Customize `PS4` to show line numbers and source file."}),e.jsx("li",{children:"Redirect trace output to a file if it's too verbose."}),e.jsx("li",{children:"Never commit `set -x` to production code."}),e.jsx("li",{children:"Combine with `set -v` to see original source lines."}),e.jsx("li",{children:"Use `trap DEBUG` for breakpoint‑like debugging."}),e.jsx("li",{children:"Test one fix at a time; don't change multiple things simultaneously."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Signal handling using trap (Topic41)"})})]})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),c=`#!/bin/bash
# trap_demo.sh – Basic trap for cleanup on exit and interrupt
# Usage: ./trap_demo.sh

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Cleanup function ----------
cleanup() {
    local exit_code=$?
    echo "🧹 Cleaning up temporary files..."
    if [[ -n "\${TEMP_FILE:-}" && -f "$TEMP_FILE" ]]; then
        rm -f "$TEMP_FILE"
        echo "   Removed $TEMP_FILE"
    fi
    echo "Exiting with code: $exit_code"
    exit "$exit_code"
}

# ---------- Set traps ----------
trap cleanup INT TERM EXIT

# ---------- Main script ----------
echo "Creating temporary file..."
TEMP_FILE=$(mktemp) || exit 1
echo "This is important data" > "$TEMP_FILE"
echo "Temporary file created: $TEMP_FILE"

echo "Processing... (press Ctrl+C to interrupt)"
for i in {1..10}; do
    echo "Step $i"
    sleep 1
done

echo "✅ Script completed normally."
exit 0`,h=`#!/bin/bash
# trap_ignore.sh – Temporarily ignore SIGINT during critical section
# Usage: ./trap_ignore.sh

set -euo pipefail
IFS=$'\\n\\t'

# Critical section – cannot be interrupted
critical_work() {
    echo "🔐 Starting critical operation (Ctrl+C disabled)"
    # Ignore SIGINT
    trap '' INT
    
    # Simulate critical work
    sleep 3
    echo "   Critical operation finished"
    
    # Restore default SIGINT behaviour
    trap - INT
    echo "🔓 Ctrl+C re-enabled"
}

# Main
echo "Script started"
critical_work
echo "Continuing with normal work..."

# Loop to show Ctrl+C works again
for i in {1..5}; do
    echo "   ... working $i"
    sleep 1
done

echo "✅ Done"`,x=`#!/bin/bash
# trap_multiple.sh – Multiple signals, multiple handlers, listing traps
# Usage: ./trap_multiple.sh

set -euo pipefail
IFS=$'\\n\\t'

echo "PID: $$"

# ---------- Handlers ----------
cleanup_temp() {
    echo "🧹 Removing temporary files..."
}
log_shutdown() {
    echo "📝 Logging shutdown at $(date)"
}
graceful_exit() {
    echo "👋 Exiting gracefully..."
    exit 0
}

# ---------- Set multiple traps ----------
trap cleanup_temp EXIT
trap log_shutdown INT TERM
trap graceful_exit INT  # Overwrites log_shutdown for INT? No, last one wins.

# Show current traps
echo "Current traps:"
trap -p

# Better: combine multiple actions in one trap
trap 'cleanup_temp; log_shutdown; graceful_exit' INT TERM EXIT

echo -e "\\nUpdated traps (combined):"
trap -p

echo -e "\\nScript running. Try Ctrl+C or 'kill -INT $$' from another terminal."
echo "Press Ctrl+C to trigger combined handler."

# Infinite loop – wait for signal
while true; do
    sleep 5
done`,m=`#!/bin/bash
# trap_cleanup.sh – Structured cleanup with function stack
# Usage: ./trap_cleanup.sh

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Cleanup stack ----------
CLEANUP_STACK=()

push_cleanup() {
    local cmd="$1"
    CLEANUP_STACK+=("$cmd")
}

pop_cleanup() {
    if [[ \${#CLEANUP_STACK[@]} -gt 0 ]]; then
        local cmd="\${CLEANUP_STACK[-1]}"
        unset 'CLEANUP_STACK[\${#CLEANUP_STACK[@]}-1]'
        eval "$cmd"
    fi
}

run_all_cleanup() {
    echo "🧹 Running all cleanup handlers..."
    local cmd
    # Run in reverse order (LIFO)
    for (( idx=\${#CLEANUP_STACK[@]}-1 ; idx>=0 ; idx-- )); do
        eval "\${CLEANUP_STACK[idx]}"
    done
}

trap run_all_cleanup EXIT INT TERM

# ---------- Main script ----------
echo "Creating resources..."

# Create temporary directory
TEMP_DIR=$(mktemp -d)
push_cleanup "rm -rf '$TEMP_DIR'"
echo "   Created $TEMP_DIR"

# Create temporary file
TEMP_FILE=$(mktemp)
push_cleanup "rm -f '$TEMP_FILE'"
echo "   Created $TEMP_FILE"

# Simulate work
echo "Working... (press Ctrl+C to test cleanup)"
sleep 5

# Normally, we would pop cleanups as resources are released
pop_cleanup  # removes TEMP_FILE (but we already have run_all_cleanup on exit)
pop_cleanup  # removes TEMP_DIR

echo "✅ Script completed normally."
exit 0`,p=()=>{const n=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes signalPulse {
          0% { r: 4; opacity: 0.8; }
          50% { r: 8; opacity: 1; }
          100% { r: 4; opacity: 0.8; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["🛑 Example Script: ",e.jsx("span",{className:"text-red-400",children:"Signal Handling with trap"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Interrupts happen. Be ready.",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"})," uses",e.jsx("code",{children:"trap"})," to clean up temporary files; ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," in",e.jsx("span",{className:"italic",children:"Barrackpore"})," ensures his backups aren't left half‑written."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"140",viewBox:"0 0 360 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Signal sent to process, trap catches it and runs cleanup",children:[e.jsx("rect",{x:"30",y:"40",width:"80",height:"60",rx:"8",fill:"#1e293b",stroke:"#6b7280"}),e.jsx("text",{x:"50",y:"77",fontSize:"14",fill:"#d1d5db",children:"script.sh"}),e.jsxs("g",{transform:"translate(130, 30)",children:[e.jsx("path",{d:"M0 0 L15 20 L8 20 L20 40",stroke:"#ef4444",strokeWidth:"2",fill:"none"}),e.jsx("circle",{cx:"20",cy:"40",r:"4",fill:"#ef4444",children:e.jsx("animate",{attributeName:"r",values:"4;8;4",dur:"1s",repeatCount:"indefinite"})})]}),e.jsxs("g",{transform:"translate(160, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"30",rx:"6",fill:"#312e81",stroke:"#a78bfa"}),e.jsx("text",{x:"20",y:"22",fontSize:"14",fill:"#e0e7ff",children:"trap"})]}),e.jsxs("g",{transform:"translate(270, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"30",rx:"4",fill:"#4ade80"}),e.jsx("text",{x:"5",y:"22",fontSize:"12",fill:"#ffffff",children:"🧹"}),e.jsx("text",{x:"40",y:"22",fontSize:"12",fill:"#d1d5db",children:"cleanup"})]}),e.jsx("line",{x1:"135",y1:"50",x2:"160",y2:"55",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("line",{x1:"250",y1:"55",x2:"270",y2:"55",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:`🧠 Signals: The Kernel's Way of Saying "Stop!"`}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"text-amber-400",children:"Signals"})," are asynchronous notifications sent to a process. Common ones: ",e.jsx("code",{children:"SIGINT"})," (Ctrl+C), ",e.jsx("code",{children:"SIGTERM"})," (default ",e.jsx("code",{children:"kill"}),"),",e.jsx("code",{children:"SIGHUP"})," (terminal closed), and ",e.jsx("code",{children:"EXIT"})," (pseudo‑signal for script exit)."]}),e.jsxs("p",{children:[e.jsx("code",{children:"trap"})," lets you intercept signals and execute custom code. Without it, the default action is usually to terminate the process – often leaving behind temporary files, incomplete data, or corrupted state."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," in ",e.jsx("span",{className:"italic",children:"Ichapur"})," once lost a day's work because her script was killed mid‑write. Now every script she writes has a",e.jsx("code",{children:"trap"})," to save partial progress."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-red-700","hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Signal Quick Reference"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"INT"})," – interactive attention (Ctrl+C)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"TERM"})," – termination request"]}),e.jsxs("li",{children:[e.jsx("code",{children:"EXIT"})," – script exits (any reason)"]}),e.jsxs("li",{children:[e.jsx("code",{children:"ERR"})," – any command returns non‑zero (with ",e.jsx("code",{children:"set -e"}),")"]}),e.jsxs("li",{children:[e.jsx("code",{children:"DEBUG"})," – before every command"]}),e.jsxs("li",{children:[e.jsx("code",{children:"RETURN"})," – after function or sourced script"]})]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"📜 Four Essential Trap Patterns"}),e.jsx(i,{fileModule:c,title:"🧹 trap_demo.sh – Basic cleanup on EXIT and INT",highlightLines:[5,7,12]}),e.jsx(i,{fileModule:h,title:"🚫 trap_ignore.sh – Temporarily ignore SIGINT during critical section",highlightLines:[4,10,15]}),e.jsx(i,{fileModule:x,title:"🔄 trap_multiple.sh – Multiple signals, multiple handlers, listing traps",highlightLines:[5,8,18,26]}),e.jsx(i,{fileModule:m,title:"📦 trap_cleanup.sh – Structured cleanup with functions and stack",highlightLines:[6,13,23]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Signal Handling Pitfalls"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Using `trap - signal` without quotes – `trap - INT` resets, `trap - 'INT'` does nothing.","❌ Forgetting that `EXIT` trap runs on any exit (even successful).","❌ Overwriting previous traps instead of chaining.","❌ Trying to trap `KILL` or `STOP` – cannot be caught.","❌ Not resetting traps in subshells – traps are inherited but can be overridden.","❌ Using `exit` inside an `EXIT` trap – creates infinite loop.","❌ Assuming signal numbers are portable – always use signal names.","❌ Not restoring ignored signals – script continues with signal ignored."].map((r,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:"{pitfall}"})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Signal Handling Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Always use signal names, not numbers (INT, TERM, EXIT).","🔹 Keep cleanup functions simple and idempotent.","🔹 Set `trap` early in the script, before creating temporary resources.","🔹 Use `trap -p` to inspect current traps.","🔹 For multiple cleanup actions, maintain a stack or call a master cleanup.","🔹 Reset signals to default when done ignoring (`trap - INT`).","🔹 Test your trap by sending signals manually: `kill -INT $$`.","🔹 In libraries, avoid setting traps that affect the calling script."].map((r,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:r})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips – Advanced trap Usage"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `trap ... EXIT` for guaranteed cleanup."})," Even if the script succeeds, the EXIT trap runs. This is perfect for removing temporary files, releasing locks, etc."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Chain traps by saving and restoring."})," If you need to add a handler without overwriting an existing one, save the old trap and call it from your new one.",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:`old_trap=$(trap -p EXIT); trap 'my_cleanup; eval "$old_trap"' EXIT`})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `trap '...' RETURN` for function cleanup."})," Combined with `local` traps, you can ensure resources allocated in a function are freed when it returns."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Signal masking in subshells."})," Each subshell resets ignored signals to default. To propagate ignored status, you must re‑ignore in the subshell."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Debug with `trap DEBUG`."})," Run a command before every statement – extremely useful for logging or breakpoints (see Topic40)."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"trap_demo.sh"}),", we call ",e.jsx("code",{children:"cleanup"})," from both ",e.jsx("code",{children:"INT"})," and ",e.jsx("code",{children:"EXIT"})," traps. What happens if you press Ctrl+C twice? Why does the script still exit?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying ",e.jsx("code",{children:"trap_ignore.sh"})," to restore the original ",e.jsx("code",{children:"INT"})," behaviour, not just resetting to default. How would you capture the previous trap and reinstall it?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",n," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“I remember teaching ",e.jsx("code",{children:"trap"})," to a batch in ",e.jsx("span",{className:"italic",children:"Naihati"})," back in 2002.",e.jsx("span",{className:"text-blue-400",children:"Swadeep"})," asked, ‘Why bother? Ctrl+C kills it anyway.’ Two weeks later, his database import script was interrupted and left a half‑written table. Now he's the biggest advocate for signal handling. Over ",e.jsxs("span",{className:"font-semibold",children:[n," years"]}),", I've learned: ",e.jsx("span",{className:"text-amber-400",children:"graceful exit is a sign of professionalism"}),".”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#TrapEverything"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#CleanupOnExit"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#NoMoreCorruption"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Signal Handling Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-red-400",children:[e.jsx("li",{children:"Set `trap` before creating temporary resources."}),e.jsx("li",{children:"Use `EXIT` trap for unconditional cleanup."}),e.jsx("li",{children:"Use signal names, not numbers."}),e.jsx("li",{children:"Keep cleanup functions idempotent."}),e.jsx("li",{children:"Test traps by sending signals manually."}),e.jsx("li",{children:"Restore ignored signals after critical section."}),e.jsx("li",{children:"Chain traps if multiple handlers needed."}),e.jsx("li",{children:"Document signal behaviour in script comments."})]})]}),e.jsxs("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:[e.jsx("p",{children:"🎉 Congratulations! You've completed all 42 topics of Shell Scripting."}),e.jsx("p",{className:"mt-2",children:"Now go forth and write robust, professional scripts."})]})]})]})},G=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),g=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Hello from XONSH – mixing Python and shell seamlessly
# ----------------------------------------------------------------------
echo "Welcome to XONSH, the Python-powered shell!"

# Shell command: list files
files = $(ls -la)
print(f"📁 Found {len(files.splitlines())} files in current directory")

# Python expression right in the prompt
answer = 42
print(f"The answer is @(answer)")`,u=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Python list comprehension inside a shell script
# ----------------------------------------------------------------------
# Imagine Swadeep needs to filter even numbers and square them
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
squares = [x**2 for x in numbers if x % 2 == 0]
echo "Even squares: @(squares)"

# Real‑world: count large log files in /var/log
log_files = $(ls /var/log/*.log 2>/dev/null).splitlines()
large_logs = [f for f in log_files if $(du -k @(f) | cut -f1) > 1024]
echo "Logs >1MB: @(len(large_logs))"`,f=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Environment variable handling – like Python dicts
# ----------------------------------------------------------------------
$CITY = "Barrackpore"
echo "We are coding in $CITY"

# Append to PATH (no export needed)
$PATH.append("/home/tuhina/.local/bin")
echo "PATH now contains: $PATH"

# Access Python environment
import os
print(f"Current user: {os.getlogin()}")`,b=new Date().getFullYear(),j=b-1998,y=`
  @keyframes fadeSlideUp {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes gentlePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.75; }
  }
  .animate-fadeSlideUp {
    animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }
  .animate-gentlePulse {
    animation: gentlePulse 3s ease-in-out infinite;
  }
`,N=()=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:y}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8","bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100","transition-colors duration-300"),children:[e.jsxs("div",{className:"space-y-3 mb-10 animate-fadeSlideUp [animation-delay:0ms]",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-700",children:"Topic 42"}),e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-700",children:"XONSH"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",children:["XONSH: Unix Shell with"," ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:"Python Integration"})]}),e.jsxs("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl",children:["A shell that speaks both Bash ",e.jsx("strong",{children:"and"})," Python. No more awk/sed for simple data structures — use lists, dicts, and comprehensions directly in your terminal."]})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-gray-50 dark:bg-gray-800/50","border border-gray-200 dark:border-gray-700","animate-fadeSlideUp [animation-delay:100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🐍"})," What & Why?"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:"XONSH"})," ","is a command‑line shell and scripting language that fuses Unix commands with Python. Every line is parsed both as a shell pipeline ",e.jsx("em",{children:"and"})," as a Python expression – you decide the mode."]}),e.jsxs("p",{className:"leading-relaxed",children:["Imagine ",e.jsx("strong",{children:"Swadeep"})," needs to filter files by extension and then run a Python regex on their content. Instead of wrapping Python in a subshell, he writes:"]}),e.jsx("div",{className:"bg-gray-800/10 dark:bg-gray-900/50 p-3 rounded font-mono text-sm",children:`files = $(ls *.txt)
for f in files:
    if re.search(r'error', $(cat @(f))):
        print(f"⚠️ {f}")`}),e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("strong",{children:"Why industry loves it?"})," Data scientists, DevOps engineers, and sysadmins at"," ",e.jsx("em",{children:"Ichapur, Naihati"})," and beyond use XONSH to prototype pipelines, manage cloud infrastructure, and process logs — without context‑switching."]})]}),e.jsx("div",{className:"flex items-center justify-center p-2 group",children:e.jsxs("svg",{width:"280",height:"160",viewBox:"0 0 280 160",className:"w-full max-w-xs","aria-label":"XONSH integration diagram",children:[e.jsx("rect",{x:"10",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-indigo-800/50 transition-all duration-300"}),e.jsx("text",{x:"22",y:"60",fill:"#E5E7EB",fontSize:"12",children:"ls -l"}),e.jsx("text",{x:"22",y:"80",fill:"#E5E7EB",fontSize:"12",children:"grep error"}),e.jsx("rect",{x:"190",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-amber-800/50 transition-all duration-300"}),e.jsx("text",{x:"202",y:"60",fill:"#E5E7EB",fontSize:"12",children:"[x**2 for x]"}),e.jsx("text",{x:"202",y:"80",fill:"#E5E7EB",fontSize:"12",children:"dict.items()"}),e.jsx("text",{x:"130",y:"60",fontSize:"28",fill:"#818CF8",className:"dark:fill-indigo-400 animate-gentlePulse",children:"+"}),e.jsxs("line",{x1:"110",y1:"120",x2:"170",y2:"120",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"4 4",children:[e.jsx("animate",{attributeName:"x2",from:"120",to:"180",dur:"2s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"x1",from:"100",to:"160",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("rect",{x:"100",y:"100",width:"80",height:"40",rx:"8",fill:"#4F46E5",className:"dark:fill-indigo-600 group-hover:fill-indigo-500 transition-all"}),e.jsx("text",{x:"120",y:"126",fill:"white",fontSize:"14",fontWeight:"bold",children:"XONSH"})]})})]})]}),e.jsxs("section",{className:"space-y-8 mb-12",children:[e.jsx("h2",{className:"text-2xl font-semibold mb-2 animate-fadeSlideUp [animation-delay:200ms]",children:"⚡ XONSH in action"}),e.jsxs("div",{className:s("grid md:grid-cols-2 gap-6","animate-fadeSlideUp [animation-delay:300ms]"),children:[e.jsx(i,{fileModule:g,title:"Hello, XONSH – Python & Shell mix",highlightLines:[6,9]}),e.jsx(i,{fileModule:u,title:"List comprehension inside shell",highlightLines:[5,10]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 lg:grid-cols-2 gap-6","animate-fadeSlideUp [animation-delay:400ms]"),children:[e.jsx(i,{fileModule:f,title:"Environment as Python dict",highlightLines:[3,6]}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/30 rounded-xl border border-gray-200 dark:border-gray-700 p-5 flex items-center justify-center text-gray-500 dark:text-gray-400",children:e.jsx("span",{className:"text-sm",children:"More examples in Topic 44–46"})})]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-12",children:[e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:500ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"💡"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Pro Tips"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{className:"text-xs bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded",children:"@()"})," ","to interpolate Python variables into shell commands."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-xs bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded",children:"$PATH"})," ","is a real Python list – ",e.jsx("code",{children:".append()"}),", ",e.jsx("code",{children:".remove()"})," work."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Keep interactive config in"," ",e.jsx("code",{className:"text-xs bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded",children:"~/.xonshrc"}),"."]})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:600ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Common Pitfalls"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Subshell confusion:"})," ",e.jsx("code",{children:"$(command)"})," in XONSH is Python subprocess, not command substitution. Use ",e.jsx("code",{children:"$()"})," (with space?) – actually just ",e.jsx("code",{children:"$(ls)"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Mixing Python and shell globbing:"})," ",e.jsx("code",{children:"*.txt"})," is shell glob; Python needs ",e.jsx("code",{children:"glob.glob"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Shebang:"})," use ",e.jsx("code",{children:"#!/usr/bin/env xonsh"}),", not ",e.jsx("code",{children:"bash"}),"."]})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:700ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"✅"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Best Practices"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Use Python f‑strings for readability:"," ",e.jsx("code",{children:'f"Found {len(files)} items"'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Keep shell‑heavy parts in separate aliases, Python‑heavy parts in functions."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Test scripts with ",e.jsx("code",{children:"xonsh -c"})," before deployment."]})]})]})]})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-indigo-50 dark:bg-indigo-900/20","border border-indigo-200 dark:border-indigo-800","animate-fadeSlideUp [animation-delay:800ms]"),children:[e.jsxs("h3",{className:"text-xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📋"})," Mini Checklist – XONSH Essentials"]}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-3",children:["I can run both shell commands and Python expressions in the same line.","I know the difference between `$(command)` (subprocess) and `$()` (environment var).","I can manipulate `$PATH` as a Python list.","I can use Python list/dict comprehensions in scripts.","I have a working `~/.xonshrc` with my aliases.","I remember to use `@()` for variable interpolation."].map((a,n)=>e.jsxs("div",{className:"flex items-start gap-2 text-sm",children:[e.jsx("span",{className:"text-indigo-500 dark:text-indigo-300 mt-0.5",children:"◻️"}),e.jsx("span",{children:a})]},n))})]}),e.jsx("section",{className:s("mb-10 p-6 rounded-xl","bg-amber-50 dark:bg-amber-900/20","border border-amber-200 dark:border-amber-800","hover:shadow-md hover:bg-amber-100/50 dark:hover:bg-amber-900/30","transition-all duration-300","animate-fadeSlideUp [animation-delay:900ms]"),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mb-3",children:[e.jsx("strong",{children:"Sukanta Hui"})," • ",j," years of programming & systems education (since 1998)",e.jsx("br",{}),e.jsx("span",{className:"font-mono text-xs",children:"sukantahui@codernaccotax.co.in • 📱 7003756860"})]}),e.jsxs("p",{className:"leading-relaxed",children:["XONSH is a brilliant gateway to show students like"," ",e.jsx("strong",{children:"Debangshu"})," and ",e.jsx("strong",{children:"Abhronila"})," that “shell” is not fixed to Bash – it's an interface. When they realise they can use Python's"," ",e.jsx("code",{children:"re"})," or ",e.jsx("code",{children:"json"}),` modules without a separate script, their automation skills leap forward. I recommend introducing XONSH after they've mastered basic Bash; then contrast the two approaches. The "Python-first" thinking reduces errors in data‑heavy tasks.`]})]})]})}),e.jsxs("div",{className:s("text-sm p-5 rounded-lg","bg-gray-100 dark:bg-gray-800/60","border border-gray-300 dark:border-gray-600","animate-fadeSlideUp [animation-delay:1000ms]"),children:[e.jsx("span",{className:"font-semibold block mb-1",children:"🔍 Think about…"}),e.jsxs("p",{children:["How would you parse a CSV file in a pure Bash script? In XONSH, you can simply import",e.jsx("code",{className:"mx-1 text-xs",children:"csv"})," and use Python's reader. Try rewriting a complex pipeline from Topic 19 (pipes) in XONSH – what becomes simpler?"]})]}),e.jsx("div",{className:"mt-12 pt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 text-center",children:e.jsxs("p",{children:["Next: ",e.jsx("strong",{children:"Topic 43 – XONSH Installation"})," (config, package managers) and hands‑on examples in Topics 44–46."]})})]})]}),K=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),v=`#!/bin/bash
# ----------------------------------------------------------------------
# Install XONSH on Ubuntu / Debian (Swadeep’s laptop)
# ----------------------------------------------------------------------
echo "📦 Installing XONSH via apt (Ubuntu 22.04+)"
sudo apt update
sudo apt install -y xonsh

# Verify installation
xonsh --version

# Launch xonsh as a test
xonsh -c "echo 'Hello from XONSH!'"
`,w=`#!/bin/bash
# ----------------------------------------------------------------------
# Install XONSH via pip (recommended for most users)
# ----------------------------------------------------------------------
# Tuhina prefers the latest version from PyPI
python3 -m pip install --user xonsh

# Add ~/.local/bin to PATH if not already there
export PATH="$HOME/.local/bin:$PATH"

# Check installation
xonsh --version

# Optional: install recommended tools for better experience
pip install --user xonsh[full]
`,k=`#!/bin/bash
# ----------------------------------------------------------------------
# Install XONSH on macOS (Intel/Apple Silicon)
# ----------------------------------------------------------------------
echo "🍏 Installing XONSH via Homebrew (used at Ichapur lab)"
brew update
brew install xonsh

# Or via pip
# python3 -m pip install --user xonsh

xonsh --version
`,S=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Quick verification script – run after installation
# ----------------------------------------------------------------------
import sys

print(f"XONSH version: {__xonsh__.version}")

# Test Python integration
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]
print(f"Python comprehension works: {squares}")

# Test shell command
files = $(ls -la | head -3)
print("Shell command works, first 3 lines:")
print(files)
`,T=new Date().getFullYear(),P=T-1998,E=`
  @keyframes fadeSlideUp {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes gentlePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.75; }
  }
  .animate-fadeSlideUp {
    animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }
  .animate-gentlePulse {
    animation: gentlePulse 3s ease-in-out infinite;
  }
`,_=()=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:E}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8","bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100","transition-colors duration-300"),children:[e.jsxs("div",{className:"space-y-3 mb-10 animate-fadeSlideUp [animation-delay:0ms]",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-700",children:"Topic 43"}),e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-700",children:"XONSH Installation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",children:["Installing XONSH:"," ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:"From Zero to Python‑Powered Shell"})]}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl",children:"Choose your platform – Linux, macOS, Windows (WSL). XONSH is a single Python package. We'll cover the recommended methods and verify your installation with a smoke test."})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-gray-50 dark:bg-gray-800/50","border border-gray-200 dark:border-gray-700","animate-fadeSlideUp [animation-delay:100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📦"})," Installation fundamentals"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"leading-relaxed",children:["XONSH is a Python application, so the most universal method is"," ",e.jsx("code",{className:"text-sm bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded",children:"pip install --user xonsh"}),". This works everywhere Python 3.6+ is installed. For classroom labs (like ",e.jsx("strong",{children:"Shyamnagar"})," and ",e.jsx("strong",{children:"Naihati"}),"), system packages via ",e.jsx("code",{children:"apt"})," or ",e.jsx("code",{children:"brew"})," are easier to manage."]}),e.jsxs("p",{className:"leading-relaxed",children:["After installation, the ",e.jsx("code",{children:"xonsh"})," executable is placed in your user’s binary directory (",e.jsx("code",{children:"~/.local/bin"})," or",e.jsx("code",{children:"~/Library/Python/.../bin"}),"). ",e.jsx("strong",{children:"Debangshu"})," ","often forgets to add it to ",e.jsx("code",{children:"$PATH"})," – we'll show the fix."]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded border-l-4 border-indigo-400",children:[e.jsx("span",{className:"font-semibold",children:"🧪 Verification is key"}),e.jsxs("p",{className:"text-sm mt-1",children:["Always run ",e.jsx("code",{children:"xonsh --version"})," and a small Python command to confirm both shell and Python integration work."]})]})]}),e.jsx("div",{className:"flex items-center justify-center p-2 group",children:e.jsxs("svg",{width:"300",height:"160",viewBox:"0 0 300 160",className:"w-full max-w-xs","aria-label":"XONSH installation steps",children:[e.jsx("rect",{x:"20",y:"20",width:"70",height:"50",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-indigo-800/50 transition-all duration-300"}),e.jsx("text",{x:"30",y:"50",fill:"#E5E7EB",fontSize:"12",children:"pip"}),e.jsx("text",{x:"30",y:"70",fill:"#E5E7EB",fontSize:"12",children:"apt/brew"}),e.jsxs("line",{x1:"100",y1:"45",x2:"140",y2:"45",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"4 4",children:[e.jsx("animate",{attributeName:"x1",from:"90",to:"110",dur:"1.8s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"x2",from:"130",to:"150",dur:"1.8s",repeatCount:"indefinite"})]}),e.jsx("rect",{x:"150",y:"20",width:"70",height:"50",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-amber-800/50 transition-all duration-300"}),e.jsx("text",{x:"160",y:"50",fill:"#E5E7EB",fontSize:"10",children:"PATH"}),e.jsx("text",{x:"160",y:"70",fill:"#E5E7EB",fontSize:"10",children:"~/.local/bin"}),e.jsxs("line",{x1:"230",y1:"45",x2:"270",y2:"45",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"4 4",children:[e.jsx("animate",{attributeName:"x1",from:"220",to:"240",dur:"1.8s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"x2",from:"260",to:"280",dur:"1.8s",repeatCount:"indefinite"})]}),e.jsx("rect",{x:"10",y:"100",width:"280",height:"40",rx:"8",fill:"#4F46E5",className:"dark:fill-indigo-600 group-hover:fill-indigo-500 transition-all"}),e.jsx("text",{x:"80",y:"126",fill:"white",fontSize:"12",fontWeight:"bold",children:'xonsh --version && xonsh -c "2+2"'})]})})]})]}),e.jsxs("section",{className:"space-y-8 mb-12",children:[e.jsx("h2",{className:"text-2xl font-semibold mb-2 animate-fadeSlideUp [animation-delay:200ms]",children:"🛠️ Platform‑specific recipes"}),e.jsxs("div",{className:s("grid md:grid-cols-2 gap-6","animate-fadeSlideUp [animation-delay:300ms]"),children:[e.jsx(i,{fileModule:v,title:"Ubuntu / Debian (apt)",highlightLines:[4,8]}),e.jsx(i,{fileModule:w,title:"Universal (pip, user install)",highlightLines:[4,9]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 lg:grid-cols-2 gap-6","animate-fadeSlideUp [animation-delay:400ms]"),children:[e.jsx(i,{fileModule:k,title:"macOS (Homebrew)",highlightLines:[4,7]}),e.jsx(i,{fileModule:S,title:"Post‑installation verification",highlightLines:[6,10]})]}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400 italic",children:"💡 Windows users: XONSH runs great under WSL2 – use the Ubuntu method inside your WSL distro."})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-12",children:[e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:500ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"💡"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Pro Tips"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"pip install --user xonsh[full]"})," to get additional prompt tools and syntax highlighting."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["After pip install, add"," ",e.jsx("code",{children:'export PATH="$HOME/.local/bin:$PATH"'})," to"," ",e.jsx("code",{children:".bashrc"})," / ",e.jsx("code",{children:".zshrc"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Keep XONSH updated: ",e.jsx("code",{children:"pip install --user --upgrade xonsh"})]})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:600ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Common Pitfalls"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"“Command not found” after pip install"})," – the installation directory is not in ",e.jsx("code",{children:"$PATH"}),". Locate it with ",e.jsx("code",{children:"python3 -m site --user-base"})," and append",e.jsx("code",{children:"/bin"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Using sudo with pip"})," – avoid it; system Python conflicts may arise. Use ",e.jsx("code",{children:"--user"})," or a virtual environment."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Old Python version"})," – XONSH requires Python 3.6+. Check with ",e.jsx("code",{children:"python3 --version"}),"."]})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:700ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"✅"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Best Practices"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Always verify installation with a minimal script (see example)."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["For team environments, provide an installation script (like",e.jsx("code",{children:"install_xonsh.sh"}),") that sets up PATH and config."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Consider using ",e.jsx("code",{children:"pipx"})," to install XONSH in an isolated environment."]})]})]})]})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-indigo-50 dark:bg-indigo-900/20","border border-indigo-200 dark:border-indigo-800","animate-fadeSlideUp [animation-delay:800ms]"),children:[e.jsxs("h3",{className:"text-xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📋"})," Mini Checklist – Installation Readiness"]}),e.jsx("div",{className:"grid sm:grid-cols-2 gap-3",children:["I have Python 3.6+ installed (python3 --version).","I installed XONSH via the recommended method for my OS.","The `xonsh` command is found in my terminal.","`xonsh --version` prints a version number.","I can run a simple Python one‑liner: `xonsh -c 'print(42)'`","I know how to update XONSH when a new version is released."].map((a,n)=>e.jsxs("div",{className:"flex items-start gap-2 text-sm",children:[e.jsx("span",{className:"text-indigo-500 dark:text-indigo-300 mt-0.5",children:"◻️"}),e.jsx("span",{children:a})]},n))})]}),e.jsx("section",{className:s("mb-10 p-6 rounded-xl","bg-amber-50 dark:bg-amber-900/20","border border-amber-200 dark:border-amber-800","hover:shadow-md hover:bg-amber-100/50 dark:hover:bg-amber-900/30","transition-all duration-300","animate-fadeSlideUp [animation-delay:900ms]"),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mb-3",children:[e.jsx("strong",{children:"Sukanta Hui"})," • ",P," years of programming & systems education (since 1998)",e.jsx("br",{}),e.jsx("span",{className:"font-mono text-xs",children:"sukantahui@codernaccotax.co.in • 📱 7003756860"})]}),e.jsxs("p",{className:"leading-relaxed",children:["In our lab at ",e.jsx("strong",{children:"Barrackpore"}),", I've seen students like ",e.jsx("strong",{children:"Tuhina"})," struggle when they install XONSH via",e.jsx("code",{children:"sudo pip"})," and later face conflicts with system Python. Always demonstrate the ",e.jsx("code",{children:"--user"})," flag first. Also, emphasise that ",e.jsx("code",{children:"~/.local/bin"})," is often missing from PATH on fresh Ubuntu installations – it's a perfect chance to teach PATH manipulation (Topic 3). A five‑minute verification script saves hours of debugging later."]})]})]})}),e.jsxs("div",{className:s("text-sm p-5 rounded-lg","bg-gray-100 dark:bg-gray-800/60","border border-gray-300 dark:border-gray-600","animate-fadeSlideUp [animation-delay:1000ms]"),children:[e.jsx("span",{className:"font-semibold block mb-1",children:"🔍 Observe carefully…"}),e.jsxs("p",{children:["When you run ",e.jsx("code",{children:"pip install --user xonsh"}),", pip prints the installation path. Can you spot the line that says"," ",e.jsx("em",{children:"“WARNING: The script xonsh is installed in ... which is not on PATH”"}),"? That's your hint to update ",e.jsx("code",{children:"$PATH"}),"."]})]}),e.jsx("div",{className:"mt-12 pt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 text-center",children:e.jsxs("p",{children:["Next: ",e.jsx("strong",{children:"Topic 44 – XONSH Basic Examples (10 examples)"})," – your first interactive XONSH commands."]})})]})]}),q=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),I=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 01: Hello, XONSH – mixing echo and Python print
# ----------------------------------------------------------------------
echo "Welcome to XONSH, the Python-powered shell!"

# Pure Python
print("This line comes from Python's print()")

# Shell command inside Python string
print(f"Current directory: {$(pwd).strip()}")`,$=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 02: Python arithmetic in the shell
# ----------------------------------------------------------------------
# No need for expr or $(( )), just Python expressions
a = 15
b = 7
result = a * b + 42
echo "Result of 15 * 7 + 42 = @(result)"

# Works with floating point too
pi = 3.14159
radius = 5.3
area = pi * radius ** 2
print(f"Circle area: {area:.2f}")`,U=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 03: Capturing shell command output into Python variables
# ----------------------------------------------------------------------
# $(command) returns the stdout as a string (stripped by default)
files_list = $(ls -la)
print(f"Number of lines in 'ls -la': {len(files_list.splitlines())}")

# Get the first 3 lines
first_three = $(ls -la | head -3)
print("First three lines:")
print(first_three)

# Use the output in a Python loop
for line in files_list.splitlines()[:3]:
    print(f"  {line}")`,C=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 04: $PATH is a Python list – manipulate it easily
# ----------------------------------------------------------------------
echo "Original PATH entries: @(len($PATH))"

# Add a directory (persists only for this session)
$PATH.append('/home/tuhina/my_scripts')
echo "Now PATH has @(len($PATH)) entries"

# Check if a directory is in PATH
if '/usr/local/bin' in $PATH:
    print("✓ /usr/local/bin is in PATH")

# Remove an entry (if you must)
$PATH.remove('/home/tuhina/my_scripts')`,H=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 05: Python list comprehension inside a shell script
# ----------------------------------------------------------------------
# Imagine Swadeep wants to find all .txt files larger than 1KB
from pathlib import Path

txt_files = list(Path('.').glob('*.txt'))
large_files = [f for f in txt_files if f.stat().st_size > 1024]
print(f"Found {len(large_files)} .txt files larger than 1KB")
for f in large_files:
    print(f"  {f.name}")`,O=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 06: Using Python's os module alongside shell commands
# ----------------------------------------------------------------------
import os

# Python way
cwd_py = os.getcwd()
echo "Python says current directory is @(cwd_py)"

# Shell way
cwd_sh = $(pwd).strip()
echo "Shell says current directory is @(cwd_sh)"

# Get username
user = os.environ.get('USER', 'unknown')
print(f"Hello, {user}!")

# List directory contents with both methods
print("Python glob:")
for f in os.listdir('.'):
    print(f"  {f}")

echo "Shell glob:"
ls -la | head -5`,A=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 07: Python if-else (no test, [ ], or [[ ]] needed)
# ----------------------------------------------------------------------
import random

# Abhronila's lottery number
ticket = random.randint(1, 100)
echo "Your ticket number is @(ticket)"

if ticket > 70:
    print("🎉 You win a prize!")
elif ticket > 30:
    print("😐 Better luck next time")
else:
    print("❌ No prize")

# File existence check – pure Python
from pathlib import Path
config = Path('/etc/hosts')
if config.exists():
    print(f"✓ {config} exists")`,M=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 08: For loop over files (Python style)
# ----------------------------------------------------------------------
# Debangshu needs to check permissions of all .sh files
from pathlib import Path

for script in Path('.').glob('*.sh'):
    size = script.stat().st_size
    perm = oct(script.stat().st_mode)[-3:]
    print(f"{script.name:20} {size:8} bytes  perm: {perm}")

# Traditional shell loop is also available
echo "--- shell loop ---"
for f in *.sh:
    ls -l @(f)`,L=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 09: Defining and using functions (Python syntax)
# ----------------------------------------------------------------------
def greet(name, greeting="Hello"):
    """Return a personalized greeting."""
    return f"{greeting}, {name}!"

# Call the function
msg = greet("Tuhina", "Namaste")
echo @(msg)

# Function can also run shell commands
def count_lines(filename):
    result = $(wc -l @(filename))
    return int(result.split()[0])

total = count_lines("/etc/passwd")
print(f"/etc/passwd has {total} lines")`,F=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 10: Using Python regex to extract patterns
# ----------------------------------------------------------------------
import re

# Sample log line (from Naihati server)
log_line = "192.168.1.45 - - [12/Feb/2026:10:15:32] GET /index.html 200 4523"

# Extract IP and HTTP status
ip = re.search(r'^[\\d.]+', log_line).group()
status = re.search(r'\\s(\\d{3})\\s', log_line).group(1)

print(f"IP: {ip}, Status: {status}")

# Process multiple files
import glob
for fname in glob.glob('/var/log/*.log'):
    content = $(cat @(fname))
    errors = re.findall(r'ERROR|Failed', content)
    if errors:
        print(f"{fname}: {len(errors)} errors")`,X=new Date().getFullYear(),B=X-1998,D=`
  @keyframes fadeSlideUp {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes gentlePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.75; }
  }
  .animate-fadeSlideUp {
    animation: fadeSlideUp 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }
  .animate-gentlePulse {
    animation: gentlePulse 3s ease-in-out infinite;
  }
`,R=()=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:D}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8","bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100","transition-colors duration-300"),children:[e.jsxs("div",{className:"space-y-3 mb-10 animate-fadeSlideUp [animation-delay:0ms]",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-700",children:"Topic 44"}),e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-700",children:"XONSH Basic Examples"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",children:["XONSH in Action:"," ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:"10 Fundamental Examples"})]}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl",children:"Now that XONSH is installed, let's write some real scripts. These ten examples cover the most common patterns: mixing Python and shell, list comprehensions, environment tweaks, and more. Each example is self‑contained and ready to run."})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-gray-50 dark:bg-gray-800/50","border border-gray-200 dark:border-gray-700","animate-fadeSlideUp [animation-delay:100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🧩"})," What makes XONSH different?"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"leading-relaxed",children:["Traditional shell scripting forces you to spawn external commands (awk, sed, cut) for text processing. With XONSH, you bring the full power of Python into your command line."," ",e.jsx("strong",{children:"Tuhina"})," can now write loops and conditions using the same language she uses for data analysis."]}),e.jsx("p",{className:"leading-relaxed",children:"The ten examples on the right demonstrate the most frequent operations: arithmetic, environment, file iteration, and regular expressions – all without leaving the shell."}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded border-l-4 border-indigo-400",children:[e.jsx("span",{className:"font-semibold",children:"⚡ Pro insight"}),e.jsxs("p",{className:"text-sm mt-1",children:["XONSH parses each line ",e.jsx("em",{children:"both"})," as shell and Python. If a line is valid Python, it runs as Python; otherwise it's passed to the shell. This hybrid parsing is why you can freely mix",e.jsx("code",{children:"echo"})," and ",e.jsx("code",{children:"print()"}),"."]})]})]}),e.jsx("div",{className:"flex items-center justify-center p-2 group",children:e.jsxs("svg",{width:"280",height:"160",viewBox:"0 0 280 160",className:"w-full max-w-xs","aria-label":"XONSH hybrid parsing",children:[e.jsx("rect",{x:"10",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-indigo-800/50 transition-all duration-300"}),e.jsx("text",{x:"22",y:"60",fill:"#E5E7EB",fontSize:"12",children:'print("Hi")'}),e.jsx("text",{x:"22",y:"80",fill:"#E5E7EB",fontSize:"12",children:"[x**2 for x]"}),e.jsx("rect",{x:"190",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-amber-800/50 transition-all duration-300"}),e.jsx("text",{x:"202",y:"60",fill:"#E5E7EB",fontSize:"12",children:"ls -la"}),e.jsx("text",{x:"202",y:"80",fill:"#E5E7EB",fontSize:"12",children:"echo $PATH"}),e.jsx("text",{x:"130",y:"60",fontSize:"28",fill:"#818CF8",className:"dark:fill-indigo-400 animate-gentlePulse",children:"⇄"}),e.jsx("rect",{x:"90",y:"110",width:"100",height:"30",rx:"8",fill:"#4F46E5",className:"dark:fill-indigo-600 group-hover:fill-indigo-500 transition-all"}),e.jsx("text",{x:"125",y:"132",fill:"white",fontSize:"12",fontWeight:"bold",children:"XONSH"})]})})]})]}),e.jsxs("section",{className:"space-y-8 mb-12",children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-2 animate-fadeSlideUp [animation-delay:200ms]",children:["📘 Example scripts – run each with ",e.jsx("code",{children:"xonsh example.xsh"})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 gap-6","animate-fadeSlideUp [animation-delay:300ms]"),children:[e.jsx(i,{fileModule:I,title:"01. Hello XONSH",highlightLines:[6,9]}),e.jsx(i,{fileModule:$,title:"02. Python arithmetic",highlightLines:[5,11]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 gap-6","animate-fadeSlideUp [animation-delay:350ms]"),children:[e.jsx(i,{fileModule:U,title:"03. Command substitution $()",highlightLines:[4,12]}),e.jsx(i,{fileModule:C,title:"04. $PATH as Python list",highlightLines:[4,8]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 gap-6","animate-fadeSlideUp [animation-delay:400ms]"),children:[e.jsx(i,{fileModule:H,title:"05. List comprehension",highlightLines:[6,9]}),e.jsx(i,{fileModule:O,title:"06. Python os + shell",highlightLines:[6,15]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 gap-6","animate-fadeSlideUp [animation-delay:450ms]"),children:[e.jsx(i,{fileModule:A,title:"07. Python if‑else",highlightLines:[7,12]}),e.jsx(i,{fileModule:M,title:"08. For loop over files",highlightLines:[5,12]})]}),e.jsxs("div",{className:s("grid md:grid-cols-1 gap-6","animate-fadeSlideUp [animation-delay:500ms]"),children:[e.jsx(i,{fileModule:L,title:"09. Functions",highlightLines:[4,14]}),e.jsx(i,{fileModule:F,title:"10. Regex pattern matching",highlightLines:[7,14]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 italic",children:["💡 All examples assume XONSH is installed (Topic 43) and available in",e.jsx("code",{className:"mx-1",children:"$PATH"}),". Save each as ",e.jsx("code",{children:".xsh"})," and run with ",e.jsx("code",{children:"xonsh filename.xsh"}),"."]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-12",children:[e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:600ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"💡"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Pro Tips"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"@(expr)"})," to interpolate Python expressions inside shell commands: ",e.jsx("code",{children:"ls -l @(myfile)"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"$(cmd)"})," returns stdout as a string – strip newlines with ",e.jsx("code",{children:".strip()"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsx("span",{children:"For performance, prefer Python loops over shell loops when processing many files."})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:700ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Common Pitfalls"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Forgetting @() in shell commands"})," – if you write",e.jsx("code",{children:"ls $myvar"}),", XONSH tries to expand ",e.jsx("code",{children:"$myvar"}),"as an environment variable. Use ",e.jsx("code",{children:"@(myvar)"})," for Python variables."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Subshell confusion"})," – ",e.jsx("code",{children:"$(cmd)"})," is not the same as ",e.jsx("code",{children:"$var"}),". The former captures output, the latter reads an environment variable."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Indentation errors"})," – XONSH uses Python's indentation rules. Mixing tabs and spaces will break your script."]})]})]})]}),e.jsxs("div",{className:s("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:800ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"✅"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Best Practices"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Start every script with ",e.jsx("code",{children:"#!/usr/bin/env xonsh"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Keep Python code and shell commands visually separated with comments."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"from pathlib import Path"})," for file operations – it's more readable than ",e.jsx("code",{children:"os.path"}),"."]})]})]})]})]}),e.jsxs("section",{className:s("mb-12 p-6 rounded-xl","bg-indigo-50 dark:bg-indigo-900/20","border border-indigo-200 dark:border-indigo-800","animate-fadeSlideUp [animation-delay:900ms]"),children:[e.jsxs("h3",{className:"text-xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📋"})," Mini Checklist – Basic XONSH Proficiency"]}),e.jsx("div",{className:"grid sm:grid-cols-1 gap-3",children:["I can run Python expressions directly in the terminal.","I know the difference between $(cmd) and @(var).","I can add and remove directories from $PATH as a Python list.","I can use a list comprehension to filter files.","I have defined and called a Python function inside a .xsh script.","I have used a regular expression to parse a log line."].map((a,n)=>e.jsxs("div",{className:"flex items-start gap-2 text-sm",children:[e.jsx("span",{className:"text-indigo-500 dark:text-indigo-300 mt-0.5",children:"◻️"}),e.jsx("span",{children:a})]},n))})]}),e.jsx("section",{className:s("mb-10 p-6 rounded-xl","bg-amber-50 dark:bg-amber-900/20","border border-amber-200 dark:border-amber-800","hover:shadow-md hover:bg-amber-100/50 dark:hover:bg-amber-900/30","transition-all duration-300","animate-fadeSlideUp [animation-delay:1000ms]"),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mb-3",children:[e.jsx("strong",{children:"Sukanta Hui"})," • ",B," years of programming & systems education (since 1998)",e.jsx("br",{}),e.jsx("span",{className:"font-mono text-xs",children:"sukantahui@codernaccotax.co.in • 📱 7003756860"})]}),e.jsxs("p",{className:"leading-relaxed",children:["I often let students like ",e.jsx("strong",{children:"Swadeep"})," and"," ",e.jsx("strong",{children:"Debangshu"}),` spend 20 minutes with these ten examples. The "aha!" moment usually comes with Example 05 – list comprehension on files. They realise they don't need to remember`,e.jsx("code",{children:"find"})," or ",e.jsx("code",{children:"wc"})," flags; they can just write Python. From there, they start migrating their old Bash loops to XONSH. A gentle reminder: XONSH is not always faster than pure Bash for tiny commands, but for any data processing, it's a game‑changer."]})]})]})}),e.jsxs("div",{className:s("text-sm p-5 rounded-lg","bg-gray-100 dark:bg-gray-800/60","border border-gray-300 dark:border-gray-600","animate-fadeSlideUp [animation-delay:1100ms]"),children:[e.jsx("span",{className:"font-semibold block mb-1",children:"🔍 Try changing this…"}),e.jsxs("p",{children:["In Example 05, modify the glob pattern to ",e.jsx("code",{children:"'**/*.py'"})," and add a condition to count lines of code. See how Python's",e.jsx("code",{children:"Path.rglob()"})," works. What happens if you remove the",e.jsx("code",{children:".strip()"})," in Example 03?"]})]}),e.jsx("div",{className:"mt-12 pt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 text-center",children:e.jsxs("p",{children:["Next: ",e.jsx("strong",{children:"Topic 45 – XONSH Medium Examples (10 examples)"}),": working with JSON, subprocesses, and custom prompts."]})})]})]}),V=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{Y as T,G as a,K as b,q as c,V as d};
