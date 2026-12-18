import{j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{S as i}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const l=`#!/bin/bash
# validate_input_demo.sh – Reusable input validation library
# Source this file from other scripts: . /path/to/validate_input_demo.sh

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Validation Functions ----------
# All functions return 0 (true) if valid, 1 (false) if invalid.
# Error messages are printed to stderr.

# Validate username: 3-16 characters, alphanumeric + underscore
validate_username() {
    local username="$1"
    if [[ -z "$username" ]]; then
        echo "Error: Username cannot be empty." >&2
        return 1
    fi
    if [[ ! "$username" =~ ^[a-zA-Z0-9_]{3,16}$ ]]; then
        echo "Error: Username must be 3-16 alphanumeric characters or underscore." >&2
        return 1
    fi
    return 0
}

# Validate email (simple pattern: local@domain)
validate_email() {
    local email="$1"
    local pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
    if [[ -z "$email" ]]; then
        echo "Error: Email cannot be empty." >&2
        return 1
    fi
    if [[ ! "$email" =~ $pattern ]]; then
        echo "Error: Invalid email format." >&2
        return 1
    fi
    return 0
}

# Validate integer (optional sign, digits)
validate_integer() {
    local int="$1"
    local min="\${2:-}"
    local max="\${3:-}"
    
    if [[ -z "$int" ]]; then
        echo "Error: Integer cannot be empty." >&2
        return 1
    fi
    if [[ ! "$int" =~ ^-?[0-9]+$ ]]; then
        echo "Error: Not a valid integer." >&2
        return 1
    fi
    
    if [[ -n "$min" && "$int" -lt "$min" ]]; then
        echo "Error: Value must be >= $min." >&2
        return 1
    fi
    if [[ -n "$max" && "$int" -gt "$max" ]]; then
        echo "Error: Value must be <= $max." >&2
        return 1
    fi
    return 0
}

# Validate file exists and is a regular file
validate_file() {
    local file="$1"
    if [[ ! -e "$file" ]]; then
        echo "Error: File '$file' does not exist." >&2
        return 1
    fi
    if [[ ! -f "$file" ]]; then
        echo "Error: '$file' is not a regular file." >&2
        return 1
    fi
    return 0
}

# Validate date (YYYY-MM-DD) and that it's a real calendar date
validate_date() {
    local date="$1"
    if [[ ! "$date" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
        echo "Error: Date must be in YYYY-MM-DD format." >&2
        return 1
    fi
    
    # Extract components
    local year="\${date:0:4}"
    local month="\${date:5:2}"
    local day="\${date:8:2}"
    
    # Basic range checks
    if [[ "$month" -lt 1 || "$month" -gt 12 ]]; then
        echo "Error: Month must be 01-12." >&2
        return 1
    fi
    if [[ "$day" -lt 1 || "$day" -gt 31 ]]; then
        echo "Error: Day must be 01-31." >&2
        return 1
    fi
    
    # More accurate validation could use \`date -d\`, but this is platform‑dependent.
    # For portability, we stop here. In practice, use \`date\` for validation.
    return 0
}`,o=`#!/bin/bash
# user_registration.sh – Interactive registration using validation library
# Usage: ./user_registration.sh

set -euo pipefail
IFS=$'\\n\\t'

# Source the validation library (assumes same directory)
SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"
. "$SCRIPT_DIR/validate_input_demo.sh"

echo "=== User Registration ==="
echo ""

# ----- Username -----
while true; do
    read -r -p "Enter username: " username
    if validate_username "$username"; then
        break
    fi
done

# ----- Email -----
while true; do
    read -r -p "Enter email: " email
    if validate_email "$email"; then
        break
    fi
done

# ----- Age -----
while true; do
    read -r -p "Enter age (13-120): " age
    if validate_integer "$age" 13 120; then
        break
    fi
done

# ----- Confirmation -----
echo ""
echo "Registration summary:"
echo "  Username: $username"
echo "  Email:    $email"
echo "  Age:      $age"
echo ""
read -r -p "Is this correct? (y/n): " confirm
if [[ "$confirm" =~ ^[Yy]$ ]]; then
    # In a real script, we would write to a database or file.
    echo "✅ User '$username' registered successfully."
else
    echo "❌ Registration cancelled."
    exit 1
fi

exit 0`,c=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes checkmark {
          0% { stroke-dashoffset: 30; }
          100% { stroke-dashoffset: 0; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["✅ Example Script: ",e.jsx("span",{className:"text-green-400",children:"User Input Validation"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Never trust user input. Learn how ",e.jsx("span",{className:"text-blue-400",children:"Swadeep"})," and",e.jsx("span",{className:"text-blue-400",children:" Tuhina"})," validate everything – from usernames in",e.jsx("span",{className:"italic",children:" Barrackpore"})," to email addresses in"," ",e.jsx("span",{className:"italic",children:"Naihati"}),"."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"140",viewBox:"0 0 360 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Input validation pipeline",children:[e.jsx("rect",{x:"20",y:"50",width:"70",height:"40",rx:"8",fill:"#1e293b",stroke:"#6b7280"}),e.jsx("text",{x:"35",y:"77",fontSize:"12",fill:"#d1d5db",children:"user input"}),e.jsx("line",{x1:"95",y1:"70",x2:"130",y2:"70",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"140",y:"40",width:"100",height:"60",rx:"10",fill:"#312e81",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"165",y:"75",fontSize:"14",fill:"#e0e7ff",children:"validate"}),e.jsxs("g",{transform:"translate(260, 60)",children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",fill:"none",stroke:"#4ade80",strokeWidth:"2"}),e.jsx("polyline",{points:"10,15 15,20 25,8",stroke:"#4ade80",strokeWidth:"2",fill:"none",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"30;0",dur:"0.8s",fill:"freeze",begin:"mouseover"})})]}),e.jsxs("g",{transform:"translate(260, 95)",children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",fill:"none",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("line",{x1:"10",y1:"10",x2:"20",y2:"20",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("line",{x1:"20",y1:"10",x2:"10",y2:"20",stroke:"#ef4444",strokeWidth:"2"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"🛡️ Why Validate? Defence in Depth"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"text-amber-400",children:"“Everything is a string”"})," – and every string can be malicious, malformed, or simply unexpected. Validation is your first line of defence."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," once forgot to validate a filename; a user input ",e.jsx("code",{children:"../../etc/passwd"})," wiped a critical config. After that, he never skipped validation again."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-green-700","hover:shadow-[0_0_20px_-5px_rgba(74,222,128,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"🎯"})," What to Validate"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsx("li",{children:"Presence – not empty"}),e.jsx("li",{children:"Type – integer, string, file"}),e.jsx("li",{children:"Format – email, date, username"}),e.jsx("li",{children:"Range – within allowed bounds"}),e.jsx("li",{children:"Safety – no path traversal, no special chars"})]})]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"📜 validate_input_demo.sh – A Reusable Validation Library"}),e.jsx(i,{fileModule:l,title:"✅ validate_input_demo.sh",highlightLines:[5,12,20,28,37,48]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Username:"})," 3‑16 alnum + underscore"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Email:"})," simple pattern (local@domain)"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Integer:"})," optional sign, digits"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 File:"})," exists, regular file"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Date:"})," YYYY-MM-DD, valid calendar"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Return codes:"})," 0 = valid, 1 = invalid"]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"📋 user_registration.sh – Putting It All Together"}),e.jsx(i,{fileModule:o,title:"📝 user_registration.sh",highlightLines:[9,16,23]}),e.jsx("p",{className:"text-lg leading-relaxed",children:"This interactive script prompts for a username, email, and age, validating each input using the library above. It demonstrates how to combine validation functions into a real‑world workflow."})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Pitfalls in Input Validation"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Using `[ ]` with regex – `=~` works only in `[[ ]]` (bash).","❌ Forgetting to trim whitespace – leading/trailing spaces cause false negatives.",'❌ Not quoting the regex variable – `[[ $str =~ $pattern ]]` vs `[[ $str =~ "$pattern" ]]`.',"❌ Overly restrictive validation – rejecting valid inputs (e.g., plus in email).","❌ Client‑side validation only – always validate on the server/script side.","❌ Ignoring locale – `[0-9]` vs `[[:digit:]]` in some contexts.","❌ Not providing clear error messages – user doesn't know how to fix.","❌ Validating but not sanitising – path traversal still possible."].map((n,t)=>e.jsx("div",{className:s("p-5 rounded-lg border border-red-800 light:border-red-300","bg-red-900/20 light:bg-red-50","hover:bg-red-900/30 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-lg",children:n})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices for Input Validation"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Validate early, reject fast.","🔹 Use whitelists (allow known good) instead of blacklists (block known bad).","🔹 Return meaningful exit codes and error messages.","🔹 Test edge cases: empty string, spaces, special characters, Unicode.","🔹 In bash, prefer `[[ ... =~ ... ]]` for regex.","🔹 For POSIX sh, use `case` statement for pattern matching.","🔹 Always quote the string being validated.","🔹 Separate validation logic from business logic."].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Reuse validation libraries."})," Keep your validation functions in a separate file and source it. All your scripts will benefit from consistent rules."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Add a `--strict` mode."})," For high‑security environments, enable additional checks (e.g., no Unicode, no control characters)."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Log validation failures."})," They can indicate probing or attacks.",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:'logger -p auth.warn "Invalid username attempt: $input"'})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `read -r`"})," – always. Prevents backslash interpretation."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Consider using `associative arrays` for validation messages."}),"Makes error reporting cleaner."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"validate_username"}),", we use regex ",e.jsx("code",{children:"^[a-zA-Z0-9_]{3,16}$"}),". Why do we need double braces ",e.jsx("code",{children:"{ }"})," in the shell script? What would happen if we wrote ",e.jsx("code",{children:"{3,16}"})," without escaping?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try changing the email pattern to accept ",e.jsx("code",{children:"user+tag@example.com"}),". What modification is needed?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“In my ",e.jsxs("span",{className:"font-semibold",children:[r," years"]})," of teaching,",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," from ",e.jsx("span",{className:"italic",children:"Shyamnagar"}),"gave me the best analogy: ‘Validation is like checking your train ticket before boarding – it saves you from being thrown out later.’ Teach students to validate not just for security, but for clarity. A helpful error message is a sign of a mature programmer.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#WhitelistNotBlacklist"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#ValidateEarly"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#HelpfulErrors"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Input Validation Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-green-400",children:[e.jsx("li",{children:"Check for empty input."}),e.jsx("li",{children:"Validate format with regex (bash) or `case` (POSIX)."}),e.jsx("li",{children:"Check ranges (numeric, string length)."}),e.jsx("li",{children:"Sanitise dangerous characters (e.g., `../`, `;`)."}),e.jsx("li",{children:"Provide specific error messages."}),e.jsx("li",{children:"Return meaningful exit codes."}),e.jsx("li",{children:"Test with both valid and invalid inputs."}),e.jsx("li",{children:"Consider internationalisation (Unicode)."}),e.jsx("li",{children:"Log suspicious attempts."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Looping through files (Topic36)"})})]})]})},R=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),d=`#!/bin/bash
# loop_glob.sh – Safe glob loop for non‑recursive file processing
# Usage: ./loop_glob.sh

set -euo pipefail
IFS=$'\\n\\t'

# Process all .txt files in current directory
for file in *.txt; do
    # Guard: if no .txt files, glob returns literal '*.txt'
    [[ -f "$file" ]] || continue
    
    echo "Processing: $file"
    # Your command here – always quote!
    wc -l "$file"
done`,h=`#!/bin/bash
# loop_find.sh – Recursive file processing using find + while read
# Usage: ./loop_find.sh [directory]

set -euo pipefail
IFS=$'\\n\\t'

SEARCH_DIR="\${1:-.}"

# Use -print to output one filename per line
# IFS= and -r prevent word splitting and backslash interpretation
find "$SEARCH_DIR" -type f -name "*.log" -print | while IFS= read -r file; do
    echo "Processing: $file"
    # Your command here
    tail -n 5 "$file"
done`,x=`#!/bin/bash
# loop_robust.sh – Handle ANY filename (including newlines) with null delimiter
# Usage: ./loop_robust.sh [directory]

set -euo pipefail
IFS=$'\\n\\t'

SEARCH_DIR="\${1:-.}"

# -print0 uses null character as separator
# read -d '' reads until null
find "$SEARCH_DIR" -type f -name "*.conf" -print0 | while IFS= read -r -d '' file; do
    echo "Processing: $file"
    # Your command here – still quote!
    head -1 "$file"
done`,m=`#!/bin/bash
# loop_rename.sh – Batch rename files using sed pattern (with dry‑run)
# Usage: ./loop_rename.sh 's/old/new/' [--dry-run]

set -euo pipefail
IFS=$'\\n\\t'

PATTERN="\${1:-}"
DRY_RUN=0

if [[ -z "$PATTERN" ]]; then
    echo "Usage: $0 's/old/new/' [--dry-run]" >&2
    exit 1
fi

[[ "\${2:-}" == "--dry-run" ]] && DRY_RUN=1

for file in *; do
    [[ -f "$file" ]] || continue
    
    newname=$(echo "$file" | sed "$PATTERN")
    
    # Skip if name unchanged
    [[ "$file" == "$newname" ]] && continue
    
    # Avoid overwriting existing files
    if [[ -e "$newname" ]]; then
        echo "⚠️  Skipping: $newname already exists" >&2
        continue
    fi
    
    if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY RUN] mv '$file' -> '$newname'"
    else
        mv "$file" "$newname"
        echo "Renamed: '$file' -> '$newname'"
    fi
done`,p=`#!/bin/bash
# loop_mistakes.sh – Classic errors – DO NOT USE
# This script demonstrates what NOT to do

# 1. Parsing ls – breaks on spaces, newlines, special chars
for file in $(ls *.txt); do
    echo "Processing: $file"  # Spaces split into separate files!
done

# 2. Unquoted variable – word splitting and glob expansion
for file in *.txt; do
    wc -l $file   # Fails if filename contains spaces or * 
done

# 3. Using find output directly in for loop
for file in $(find . -name "*.sh"); do
    chmod +x $file   # Filenames with spaces cause errors
done

# 4. No guard for empty glob – when no .pdf files exist
for pdf in *.pdf; do
    rm "$pdf"   # Deletes file literally named '*.pdf' if no match!
done

# 5. Filename starts with dash – interpreted as option
for file in *; do
    rm $file   # If file is "-rf", this becomes \`rm -rf\`
done`,g=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes fileFlow {
          0% { transform: translateX(0); opacity: 0.6; }
          50% { transform: translateX(10px); opacity: 1; }
          100% { transform: translateX(0); opacity: 0.6; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["🔁 Example Script: ",e.jsx("span",{className:"text-blue-400",children:"Looping Through Files"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Don't fear filenames with spaces, newlines, or asterisks.",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"})," and",e.jsx("span",{className:"text-blue-400",children:" Debangshu"})," in ",e.jsx("span",{className:"italic",children:"Barrackpore"}),"now process thousands of files safely – and you will too."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"140",viewBox:"0 0 360 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Files flowing through a loop",children:[e.jsxs("g",{transform:"translate(20, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"35",rx:"4",fill:"#60a5fa"}),e.jsx("rect",{x:"5",y:"-3",width:"30",height:"35",rx:"4",fill:"#3b82f6"}),e.jsx("rect",{x:"10",y:"-6",width:"30",height:"35",rx:"4",fill:"#2563eb"}),e.jsx("text",{x:"15",y:"22",fontSize:"12",fill:"#ffffff",children:"*.txt"})]}),e.jsx("line",{x1:"60",y1:"60",x2:"100",y2:"60",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(120, 30)",children:[e.jsx("circle",{cx:"40",cy:"40",r:"30",fill:"none",stroke:"#a78bfa",strokeWidth:"2",strokeDasharray:"6 4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;20;0",dur:"3s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M40 25 L40 40 L52 48",stroke:"#a78bfa",strokeWidth:"2",fill:"none"})]}),e.jsxs("g",{transform:"translate(230, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"35",rx:"4",fill:"#4ade80"}),e.jsx("rect",{x:"35",y:"5",width:"30",height:"35",rx:"4",fill:"#34d399"}),e.jsx("rect",{x:"70",y:"-2",width:"30",height:"35",rx:"4",fill:"#10b981"}),e.jsx("animateTransform",{attributeName:"transform",type:"translate",values:"0 0; -2 2; 0 0",dur:"2s",repeatCount:"indefinite",additive:"sum"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"🧠 The Challenge: Filenames Are Just Bytes"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Unix filenames can contain ",e.jsx("span",{className:"text-amber-400",children:"any character except `/` and null"}),". That includes spaces, newlines, tabs, asterisks, and even control characters."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," once lost hours because a file named",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-0.5 rounded",children:"-rf *.txt"})," (yes, starting with a dash) caused ",e.jsx("code",{children:"rm $file"})," to interpret it as an option. Quoting and ",e.jsx("code",{children:"--"})," saved the day."]}),e.jsx("p",{children:"The three robust patterns are:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Glob loop"})," – simple, non‑recursive, works when filenames don't start with dash."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Find + -exec"})," – recursive, safe with `-exec` and `+`."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Find + while read"})," – most flexible, but requires `-print0` and `read -d ''`."]})]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-blue-700","hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," The Golden Rule"]}),e.jsx("p",{className:"text-lg italic",children:"“Quote everything, and use null delimiters when possible.”"})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"📜 Safe File Looping – Four Essential Patterns"}),e.jsx(i,{fileModule:d,title:"🌀 loop_glob.sh – Simple non‑recursive glob loop",highlightLines:[6,9]}),e.jsx(i,{fileModule:h,title:"🔍 loop_find.sh – Recursive processing with find + read",highlightLines:[7,9]}),e.jsx(i,{fileModule:x,title:"🛡️ loop_robust.sh – Handle ANY filename (null delimiter)",highlightLines:[6,9]}),e.jsx(i,{fileModule:m,title:"✏️ loop_rename.sh – Batch rename with pattern (dry‑run support)",highlightLines:[9,15,20]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ loop_mistakes.sh – What NOT to do"}),e.jsx(i,{fileModule:p,title:"💥 loop_mistakes.sh – Classic errors",highlightLines:[3,6,9]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mt-4",children:["❌ Parsing `ls` – `for i in $(ls *.txt)`","❌ Unquoted variable – `for i in *.txt; do process $i; done`","❌ Using `for i in $(find . -name '*.txt')`","❌ Not checking if glob matches anything (literal '*' when no files)","❌ Forgetting `--` before filenames starting with dash","❌ Modifying `IFS` without saving/restoring"].map((n,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:n})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices for File Loops"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Use `for file in *.txt` – not `ls`.",'🔹 Always quote: `"$file"`.','🔹 Check if glob expands to non‑null: `for f in *.txt; do [ -f "$f" ] || continue; done`.',"🔹 For recursive: `find ... -print0 | while IFS= read -r -d '' file; do`.",'🔹 Use `--` to separate options from arguments: `rm -- "$file"`.',"🔹 Prefer `-exec cmd {} +` over `-exec cmd {} \\;` for efficiency.","🔹 Avoid `cat file | while read` – use redirection.","🔹 Test with `--dry-run` before destructive operations."].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Glob expansion is safe, but hidden."})," If a directory has no `.txt` files, the loop still runs once with `file='*.txt'`. Always guard with `[ -f \"$file\" ]` or use `shopt -s nullglob` (bash) to make unmatched globs disappear."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `find -execdir`"})," instead of `-exec` when possible – it runs the command inside the file's directory, avoiding path confusion."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"For parallel processing,"})," combine `find` with `xargs -0` or GNU Parallel:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:"find . -name '*.log' -print0 | xargs -0 -P 4 -n 1 gzip"})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Set `IFS=$'\\n'` carefully"})," – it still breaks on filenames with newlines. Prefer null‑delimiter approaches."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"In bash, use `globstar` (`**`)"})," for recursive globbing, but be mindful of large directories. Enable with `shopt -s globstar`."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"loop_robust.sh"}),", we use ",e.jsx("code",{children:"while IFS= read -r -d '' file"}),". Why must we set ",e.jsx("code",{children:"IFS="}),"? What happens if we omit it?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try creating a file with a trailing newline in its name – impossible, but you can create one with ",e.jsx("code",{children:"touch $'file\\nwith\\nnewlines'"}),". Run the robust loop and the find+read loop. Which one preserves the full filename?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“I remember a student in ",e.jsx("span",{className:"italic",children:"Naihati"})," who named his project file",e.jsx("code",{children:"final project (2024).txt"}),". The space broke his backup script. He learned to quote. Then he named a file ",e.jsx("code",{children:"*"})," as a joke, and his glob loop deleted everything. Now he teaches null‑delimiters to freshmen. This is the rite of passage for every shell scripter.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#QuoteYourVars"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#NullDelimiter"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#FindNotLs"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ File Looping Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-blue-400",children:[e.jsx("li",{children:"Never parse `ls`."}),e.jsx("li",{children:'Always quote `"$file"`.'}),e.jsx("li",{children:'Check for empty glob: `[ -f "$f" ] || continue`.'}),e.jsx("li",{children:"For recursive, use `find -print0` + `while read -d ''`."}),e.jsx("li",{children:"Use `--` before filenames that might start with dash."}),e.jsx("li",{children:"Avoid modifying `IFS` globally."}),e.jsx("li",{children:"Test with `--dry-run` for destructive loops."}),e.jsx("li",{children:"Know when to use `-exec` vs `while read`."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Checking exit status (Topic37)"})})]})]})},C=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),u=`#!/bin/bash
# exit_status_demo.sh – Demonstrates basic exit status checks
# Usage: ./exit_status_demo.sh

set -euo pipefail
IFS=$'\\n\\t'

echo "=== Example 1: if command; then ==="
if grep -q root /etc/passwd; then
    echo "✓ root user found"
else
    echo "✗ root user not found (strange!)"
fi

echo -e "\\n=== Example 2: Explicit $? check ==="
mkdir /tmp/testdir 2>/dev/null
status=$?
if [ "$status" -eq 0 ]; then
    echo "✓ Directory created successfully"
else
    echo "✗ Failed to create directory (exit code: $status)"
fi
rmdir /tmp/testdir 2>/dev/null || true

echo -e "\\n=== Example 3: && and || chaining ===""
ping -c 1 google.com >/dev/null 2>&1 \\
    && echo "✓ Internet reachable" \\
    || echo "✗ No internet connection"

echo -e "\\n=== Example 4: Using exit status in function ===""
check_file() {
    if [ -f "$1" ]; then
        echo "✓ File $1 exists"
        return 0
    else
        echo "✗ File $1 not found" >&2
        return 1
    fi
}
check_file "/etc/passwd"
check_file "/nonexistent"`,f=`#!/bin/bash
# error_handling.sh – Professional error handling with die() and trap
# Usage: ./error_handling.sh

set -euo pipefail
IFS=$'\\n\\t'

# die() – print error message and exit with custom code
die() {
    local msg="$1"
    local code="\${2:-1}"
    echo "ERROR: $msg" >&2
    exit "$code"
}

# Cleanup function (called on exit)
cleanup() {
    local exit_code=$?
    if [ -d "\${TEMP_DIR:-}" ]; then
        rm -rf "$TEMP_DIR"
        echo "Cleaned up temporary directory"
    fi
    exit "$exit_code"
}
trap cleanup EXIT

# Main script
echo "Creating temporary directory..."
TEMP_DIR=$(mktemp -d) || die "Failed to create temp dir"

echo "Writing data..."
echo "test data" > "$TEMP_DIR/sample.txt" || die "Failed to write file"

echo "Processing..."
grep "test" "$TEMP_DIR/sample.txt" >/dev/null || die "Pattern not found"

echo "✅ All operations succeeded"
exit 0`,b=`#!/bin/bash
# custom_exit_codes.sh – Define and use meaningful custom exit codes
# Usage: ./custom_exit_codes.sh <username>

# Exit code conventions:
#   0 – success
#   1 – general error (e.g., missing argument)
#   2 – user not found
#   3 – user already exists

set -euo pipefail
IFS=$'\\n\\t'

die() {
    echo "ERROR: $1" >&2
    exit "\${2:-1}"
}

# Check argument
if [ $# -ne 1 ]; then
    echo "Usage: $0 <username>" >&2
    exit 1
fi

username="$1"

# Check if user exists
if id "$username" &>/dev/null; then
    die "User $username already exists" 3
fi

# Simulate user creation (would require root)
echo "✅ User $username would be created (simulated)"
exit 0`,j=`#!/bin/bash
# command_chaining.sh – Conditional execution with && and ||
# Usage: ./command_chaining.sh

set -euo pipefail
IFS=$'\\n\\t'

# Chain 1: Create directory and then a file inside it
mkdir -p /tmp/chaining-demo && \\
    echo "Hello from chain" > /tmp/chaining-demo/hello.txt && \\
    echo "✓ Chain 1 succeeded"

# Chain 2: Try to remove a non-existent file (fails) and then fallback
rm /tmp/nonexistent 2>/dev/null || echo "⚠️  File not found, continuing..."

# Chain 3: One-liner condition
[ -f /etc/passwd ] && echo "✓ /etc/passwd exists" || echo "✗ /etc/passwd missing"

# Clean up
rm -rf /tmp/chaining-demo 2>/dev/null || true`,y=`#!/bin/bash
# check_multiple_commands.sh – Handling exit status in pipelines and multiple commands
# Usage: ./check_multiple_commands.sh

set -euo pipefail
IFS=$'\\n\\t'

echo "=== Without pipefail ==="
# This pipeline will "succeed" because the last command (wc -l) always returns 0
false | wc -l
echo "Pipeline exit status: $?"   # Prints 0!

echo -e "\\n=== With pipefail ==="
set -o pipefail
false | wc -l
echo "Pipeline exit status with pipefail: $?"  # Prints 1
set +o pipefail  # restore

echo -e "\\n=== Using PIPESTATUS (bash only) ==="
true | false | true
echo "PIPESTATUS array: \${PIPESTATUS[@]}"  # 0 1 0

echo -e "\\n=== Checking multiple commands explicitly ==="
ret=0
grep root /etc/passwd >/dev/null || ret=$?
grep nobody /etc/passwd >/dev/null || ret=$?
grep daemon /etc/passwd >/dev/null || ret=$?
if [ "$ret" -eq 0 ]; then
    echo "✓ All three users found"
else
    echo "✗ At least one user missing"
fi`,N=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes statusPulse {
          0% { fill: #ef4444; }
          50% { fill: #4ade80; }
          100% { fill: #ef4444; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["📟 Example Script: ",e.jsx("span",{className:"text-green-400",children:"Checking Exit Status"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Every command tells you if it succeeded or failed.",e.jsx("span",{className:"text-blue-400",children:" Swadeep"})," in ",e.jsx("span",{className:"italic",children:"Barrackpore"})," and",e.jsx("span",{className:"text-blue-400",children:" Tuhina"})," in ",e.jsx("span",{className:"italic",children:"Ichapur"}),"learned to listen – now their scripts never ignore failure."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"140",viewBox:"0 0 360 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Command → exit code → 0 success / non-zero failure",children:[e.jsx("rect",{x:"30",y:"50",width:"100",height:"40",rx:"8",fill:"#1e293b",stroke:"#6b7280"}),e.jsx("text",{x:"55",y:"77",fontSize:"14",fill:"#d1d5db",children:"grep pattern"}),e.jsx("line",{x1:"135",y1:"70",x2:"180",y2:"70",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("rect",{x:"190",y:"45",width:"50",height:"30",rx:"6",fill:"#312e81",stroke:"#a78bfa"}),e.jsx("text",{x:"205",y:"67",fontSize:"16",fill:"#e0e7ff",children:"$?"}),e.jsx("line",{x1:"215",y1:"60",x2:"240",y2:"40",stroke:"#4ade80",strokeWidth:"2"}),e.jsx("line",{x1:"215",y1:"60",x2:"240",y2:"80",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("circle",{cx:"260",cy:"40",r:"8",fill:"#4ade80",children:e.jsx("animate",{attributeName:"r",values:"6;10;6",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"260",cy:"80",r:"8",fill:"#ef4444",children:e.jsx("animate",{attributeName:"r",values:"6;10;6",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"🧠 Every Command Returns a Status"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"text-amber-400",children:"0 = success, anything else = failure."}),"This simple rule is the foundation of robust shell scripting."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," once wrote a deployment script that didn't check if ",e.jsx("code",{children:"npm install"})," succeeded. It failed silently, and the old version remained deployed. Users saw a broken site for hours."]}),e.jsx("p",{children:"Checking exit status is not optional – it's the difference between a professional tool and a fragile script."})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-green-700","hover:shadow-[0_0_20px_-5px_rgba(74,222,128,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Three Ways to Check"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{children:"if command; then ..."})," – implicit check"]}),e.jsxs("li",{children:[e.jsx("code",{children:"command; if [ $? -eq 0 ]; then ..."})," – explicit $?"]}),e.jsxs("li",{children:[e.jsx("code",{children:"command && success || failure"})," – chaining"]})]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"📜 Exit Status in Practice – Five Essential Patterns"}),e.jsx(i,{fileModule:u,title:"🎯 exit_status_demo.sh – $?, if, &&, ||",highlightLines:[6,9,13,18]}),e.jsx(i,{fileModule:f,title:"🛡️ error_handling.sh – Functions, die(), cleanup on error",highlightLines:[6,10,16,22]}),e.jsx(i,{fileModule:b,title:"🔢 custom_exit_codes.sh – Define and document custom codes",highlightLines:[2,9,14,18]}),e.jsx(i,{fileModule:j,title:"⛓️ command_chaining.sh – Conditional execution with && and ||",highlightLines:[4,8,12]}),e.jsx(i,{fileModule:y,title:"🔬 check_multiple_commands.sh – Pipelining and set -e",highlightLines:[4,10,16]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Pitfalls When Checking Exit Status"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Checking `$?` immediately after another command (overwritten).","❌ Using `[ $? -eq 0 ]` but forgetting to quote `$?`.","❌ Assuming `set -e` is enough – it's not a silver bullet.","❌ Not preserving exit status in functions (use `return`, not `exit`).","❌ Masking exit status in a pipeline (use `PIPESTATUS` in bash).","❌ Using `command || true` when you actually need to know if it failed.","❌ Not documenting custom exit codes – user doesn't know why it failed.","❌ Testing `$?` with `-ne 0` but not handling specific codes."].map((n,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:n})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices for Exit Status"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Use `if command; then` instead of checking `$?` explicitly.","🔹 In functions, use `return` with appropriate code; never `exit` unless you mean to terminate the whole script.","🔹 Document exit codes in comments or a usage section.","🔹 For pipelines, check `${PIPESTATUS[0]}` or `set -o pipefail` (bash).","🔹 Use `die()` function to print error and exit with consistent code.","🔹 Preserve exit status of a command before doing other work: `ret=$?; ...; return $ret`.","🔹 Use `set -e` with caution – it's not a replacement for explicit checks.","🔹 In POSIX sh, use `if cmd; then ... else ... fi`."].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Reserve exit code 1 for general errors, 2 for misuse (wrong arguments), 3+ for specific conditions."})," This follows BSD conventions and makes debugging easier."]}),e.jsxs("p",{children:["🔹 ",e.jsxs("strong",{children:['Use `trap \'echo "Error on line $LINENO" ',">","&2' ERR`"]})," to catch unexpected errors when `set -e` is enabled. It prints the line number where the script failed."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Never use `exit 0` in a function."})," It terminates the entire script, not just the function. Use `return 0`."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Check exit status of `cd`."}),' A failed `cd` can lead to `rm -rf *` running in the wrong directory. Always `cd somewhere || die "cannot cd"`.']}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"In pipelines, `set -o pipefail` makes the pipeline return the exit code of the rightmost failing command."})," This is often what you want."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"exit_status_demo.sh"}),", we use ",e.jsx("code",{children:"if grep -q root /etc/passwd; then"}),". Why don't we need to write ",e.jsx("code",{children:"grep ... ; if [ $? -eq 0 ]; then"}),"? What's the difference?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying ",e.jsx("code",{children:"error_handling.sh"})," to remove the ",e.jsx("code",{children:"set -e"}),". What happens when ",e.jsx("code",{children:"mkdir"})," fails? Why is ",e.jsx("code",{children:"die"})," still effective?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“For ",e.jsxs("span",{className:"font-semibold",children:[r," years"]}),", I've told students:",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"}),"once spent a whole afternoon debugging a script that 'sometimes' failed. The culprit? She checked ",e.jsx("code",{children:"$?"})," but another command ran in between. Now she captures the exit status immediately. This one habit separates novices from professionals.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#CheckYourStatus"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#0IsSuccess"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#DieGracefully"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Exit Status Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-green-400",children:[e.jsx("li",{children:"Do you check if critical commands succeed?"}),e.jsx("li",{children:"Do you capture `$?` immediately if needed later?"}),e.jsx("li",{children:"Do your functions `return` meaningful codes, not `exit`?"}),e.jsx("li",{children:"Are custom exit codes documented?"}),e.jsxs("li",{children:["Do you handle pipeline failures (`pipefail` or ","${PIPESTATUS[@]}",")?"]}),e.jsx("li",{children:"Do you have a `die()` function for consistent error reporting?"}),e.jsx("li",{children:"Have you tested your script's behaviour when commands fail?"}),e.jsx("li",{children:"Do you avoid `command || true` unless you intentionally ignore failure?"})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Automated backup utility (Topic38)"})})]})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),v=`#!/bin/bash
# backup_utility.sh – Automated backup using tar archives
# Usage: ./backup_utility.sh [-c config] [-d] [-v] [-h]

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Defaults ----------
CONFIG_FILE="./backup_utility.conf"
DRY_RUN=0
VERBOSE=0
LOG_FILE="/var/log/backup_utility.log"

# ---------- Functions ----------
die() {
    echo "ERROR: $*" >&2
    exit 1
}

usage() {
    cat <<EOF
Usage: $0 [OPTIONS]

Options:
  -c FILE   Configuration file (default: $CONFIG_FILE)
  -d        Dry run – show what would be done, no changes
  -v        Verbose output
  -h        Show this help
EOF
    exit 0
}

log_info() {
    echo "[INFO] $(date '+%Y-%m-%d %H:%M:%S') - $*" | tee -a "$LOG_FILE"
}

log_error() {
    echo "[ERROR] $(date '+%Y-%m-%d %H:%M:%S') - $*" >&2 | tee -a "$LOG_FILE" >&2
}

# ---------- Parse Options ----------
while getopts "c:dvh" opt; do
    case "$opt" in
        c) CONFIG_FILE="$OPTARG" ;;
        d) DRY_RUN=1 ;;
        v) VERBOSE=1 ;;
        h) usage ;;
        *) die "Invalid option. Use -h for help." ;;
    esac
done

# ---------- Load Configuration ----------
if [[ ! -f "$CONFIG_FILE" ]]; then
    die "Configuration file not found: $CONFIG_FILE"
fi
# shellcheck source=/dev/null
. "$CONFIG_FILE"

# Set defaults if not defined in config
BACKUP_SOURCES="\${BACKUP_SOURCES:-/home}"
BACKUP_DEST="\${BACKUP_DEST:-/backup}"
BACKUP_COMPRESS="\${BACKUP_COMPRESS:-gz}"
RETENTION_COUNT="\${RETENTION_COUNT:-7}"
LOG_FILE="\${LOG_FILE:-/var/log/backup_utility.log}"

# Validate required settings
[[ -z "$BACKUP_SOURCES" ]] && die "BACKUP_SOURCES not set"
[[ -z "$BACKUP_DEST" ]] && die "BACKUP_DEST not set"
[[ "$BACKUP_COMPRESS" =~ ^(gz|bz2|xz)$ ]] || die "BACKUP_COMPRESS must be gz, bz2, or xz"
[[ "$RETENTION_COUNT" -gt 0 ]] || die "RETENTION_COUNT must be positive"

# Create destination directory if missing
if [[ $DRY_RUN -eq 0 ]]; then
    mkdir -p "$BACKUP_DEST" || die "Cannot create $BACKUP_DEST"
fi

# ---------- Timestamp ----------
TIMESTAMP=$(date '+%Y-%m-%d_%H%M%S')
ARCHIVE_NAME="backup-\${TIMESTAMP}.tar.\${BACKUP_COMPRESS}"
ARCHIVE_PATH="\${BACKUP_DEST}/\${ARCHIVE_NAME}"

# ---------- Dry Run / Verbose ----------
[[ $VERBOSE -eq 1 ]] && set -x
[[ $DRY_RUN -eq 1 ]] && log_info "DRY RUN – no files will be changed"

# ---------- Perform Backup ----------
log_info "Starting backup of: $BACKUP_SOURCES"
log_info "Archive: $ARCHIVE_PATH"

# Construct tar options
tar_opt="c"
case "$BACKUP_COMPRESS" in
    gz)  tar_opt="czf" ;;
    bz2) tar_opt="cjf" ;;
    xz)  tar_opt="cJf" ;;
esac

if [[ $DRY_RUN -eq 1 ]]; then
    log_info "[DRY RUN] tar -$tar_opt '$ARCHIVE_PATH' $BACKUP_SOURCES"
else
    # Use -C / to make paths relative (strip leading slash)
    # shellcheck disable=SC2086
    tar -$tar_opt "$ARCHIVE_PATH" $BACKUP_SOURCES || die "tar failed"
    log_info "Backup completed. Size: $(du -h "$ARCHIVE_PATH" | cut -f1)"
fi

# ---------- Rotation – keep only last N backups ----------
if [[ $DRY_RUN -eq 0 ]]; then
    log_info "Rotating backups in $BACKUP_DEST (keeping last $RETENTION_COUNT)"
    
    # List backup files sorted by time (oldest first), exclude current one
    mapfile -t old_backups < <(
        find "$BACKUP_DEST" -maxdepth 1 -type f -name "backup-*.tar.*" \\
            ! -name "$ARCHIVE_NAME" -printf '%T@ %p\\n' | sort -n | cut -d' ' -f2-
    )
    
    # How many to delete
    count=\${#old_backups[@]}
    delete_count=$((count - RETENTION_COUNT))
    
    if [[ $delete_count -gt 0 ]]; then
        for ((i=0; i<delete_count; i++)); do
            rm -f "\${old_backups[$i]}" && log_info "Deleted old backup: \${old_backups[$i]}"
        done
    else
        log_info "No backups to delete"
    fi
else
    log_info "[DRY RUN] Would rotate backups (keep $RETENTION_COUNT)"
fi

log_info "Backup finished successfully"
exit 0`,w=`# backup_utility.conf – Configuration for backup_utility.sh\r
# This file is sourced directly; must be valid bash syntax.\r
\r
# Space-separated list of directories to back up\r
BACKUP_SOURCES="/home /etc /var/www"\r
\r
# Destination directory for archives\r
BACKUP_DEST="/backup"\r
\r
# Compression type: gz, bz2, or xz\r
BACKUP_COMPRESS="gz"\r
\r
# Number of most recent backups to keep (older ones are deleted)\r
RETENTION_COUNT=7\r
\r
# Log file location (default: /var/log/backup_utility.log)\r
LOG_FILE="/var/log/backup_utility.log"`,k=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes archiveGlow {
          0% { filter: drop-shadow(0 0 2px rgba(52,211,153,0.4)); }
          50% { filter: drop-shadow(0 0 12px rgba(52,211,153,0.8)); }
          100% { filter: drop-shadow(0 0 2px rgba(52,211,153,0.4)); }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["💾 Example Script: ",e.jsx("span",{className:"text-emerald-400",children:"Automated Backup Utility"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["A battle‑tested backup script that ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," uses for the school servers in ",e.jsx("span",{className:"italic",children:"Barrackpore"})," and ",e.jsx("span",{className:"text-blue-400",children:"Tuhina"}),"adapted for her Raspberry Pi in ",e.jsx("span",{className:"italic",children:"Ichapur"}),"."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"400",height:"140",viewBox:"0 0 400 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Backup pipeline: source folders, tar compression, archive files, trash can for old backups",children:[e.jsxs("g",{transform:"translate(20, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"30",height:"30",rx:"4",fill:"#60a5fa"}),e.jsx("rect",{x:"5",y:"5",width:"30",height:"30",rx:"4",fill:"#3b82f6"}),e.jsx("rect",{x:"10",y:"10",width:"30",height:"30",rx:"4",fill:"#2563eb"}),e.jsx("text",{x:"45",y:"30",fontSize:"12",fill:"#d1d5db",children:"/home"})]}),e.jsx("line",{x1:"80",y1:"55",x2:"120",y2:"55",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(130, 30)",children:[e.jsx("rect",{x:"0",y:"0",width:"60",height:"50",rx:"8",fill:"#312e81",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"15",y:"32",fontSize:"14",fill:"#e0e7ff",children:"tar"}),e.jsx("circle",{cx:"45",cy:"15",r:"8",fill:"none",stroke:"#a78bfa",strokeWidth:"1.5",strokeDasharray:"4 3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;20;0",dur:"3s",repeatCount:"indefinite"})})]}),e.jsx("line",{x1:"200",y1:"55",x2:"240",y2:"55",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(250, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"25",height:"30",rx:"4",fill:"#4ade80"}),e.jsx("rect",{x:"30",y:"5",width:"25",height:"30",rx:"4",fill:"#34d399"}),e.jsx("rect",{x:"60",y:"-2",width:"25",height:"30",rx:"4",fill:"#10b981"}),e.jsx("text",{x:"90",y:"20",fontSize:"12",fill:"#d1d5db",children:".tar.gz"})]}),e.jsx("line",{x1:"320",y1:"55",x2:"350",y2:"55",stroke:"#ef4444",strokeWidth:"2",markerEnd:"url(#arrow_red)"}),e.jsxs("g",{transform:"translate(360, 40)",children:[e.jsx("rect",{x:"0",y:"10",width:"20",height:"20",rx:"2",fill:"#6b7280"}),e.jsx("rect",{x:"4",y:"0",width:"12",height:"12",rx:"1",fill:"#9ca3af"})]}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})}),e.jsx("marker",{id:"arrow_red",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#ef4444"})})]})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-emerald-800 light:border-emerald-300 pb-3 inline-block",children:"🎯 Tar‑Based Backup: Simple, Universal, Reliable"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["While ",e.jsx("code",{children:"rsync"})," is great for mirroring, ",e.jsx("span",{className:"text-amber-400",children:"tar"})," archives are the classic backup format – self‑contained, compressible, and readable everywhere."]}),e.jsxs("p",{children:["This script demonstrates a ",e.jsx("strong",{children:"complete backup solution"})," in under 100 lines:"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsx("li",{children:"Configurable sources, destination, compression"}),e.jsx("li",{children:"Timestamped archive names"}),e.jsx("li",{children:"Dry‑run mode – preview without writing"}),e.jsx("li",{children:"Automatic rotation (keep last N backups)"}),e.jsx("li",{children:"Logging to file + console"}),e.jsxs("li",{children:["Error handling with ",e.jsx("code",{children:"die()"})]})]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-emerald-700","hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Real‑world Scenario"]}),e.jsxs("p",{className:"text-lg",children:[e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"}),"uses this script to back up her thesis work every hour. The rotation keeps the last 24 archives – she can go back to any version from the past day without filling her disk."]})]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-emerald-800 light:border-emerald-300 pb-3 inline-block",children:"📜 backup_utility.sh – Full Script"}),e.jsx(i,{fileModule:v,title:"🗜️ backup_utility.sh – Tar‑based backup with rotation",highlightLines:[2,9,18,27,41,59,72]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Strict mode"})," – `set -euo pipefail`"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Config"})," – sourced, with defaults"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Compression"})," – gz, bz2, xz"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Dry‑run"})," – `-d` preview"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Rotation"})," – keep last N backups"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Logging"})," – tee to file"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Timestamp"})," – YYYY-MM-DD_HHMMSS"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Error"})," – `die()` + trap"]})]})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-emerald-800 light:border-emerald-300 pb-3 inline-block",children:"⚙️ backup_utility.conf – Example Configuration"}),e.jsx(i,{fileModule:w,title:"📁 backup_utility.conf",highlightLines:[2,3,4,5]}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["Configuration is just shell syntax – easy to read and write. Place it in ",e.jsx("code",{children:"/etc/backup_utility.conf"}),"or alongside the script. All variables are validated before use."]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Backup Pitfalls – Avoid These"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Storing backups on the same disk – a disk failure kills both data and backup.","❌ No retention policy – disk fills up and backups stop.","❌ Never testing restore – a backup is worthless if you can't restore it.","❌ Hard‑coding passwords in the script (use environment variables or config files with restricted permissions).","❌ Ignoring exit codes – a failed `tar` may produce an incomplete archive.","❌ Not locking – two simultaneous runs can corrupt archives.","❌ Using absolute paths inside the archive – restoring to a different location becomes messy.","❌ Forgetting `--dry-run` for destructive rotation."].map((n,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:n})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Backup Script Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Store configuration separately from code.","🔹 Use timestamped filenames – never overwrite.","🔹 Implement rotation – keep N latest, delete oldest.","🔹 Log every run (start, end, size, errors).","🔹 Provide a dry‑run mode for testing.","🔹 Test the restore procedure regularly (automate it!).","🔹 Set restrictive permissions on config files that contain secrets.","🔹 Use `tar` with `-C` to make archives relocatable."].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips – Beyond the Basics"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Add a checksum file."})," After creating the archive, generate a ",e.jsx("code",{children:".sha256"})," file. This lets you verify integrity later: ",e.jsx("code",{children:"sha256sum -c backup-2025-03-15_143022.tar.gz.sha256"}),"."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `nice` and `ionice`."})," Backups can consume I/O. Prefix the tar command with",e.jsx("code",{children:"nice -n 19 ionice -c 3"})," to minimise impact on other processes."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Encrypt sensitive backups."})," Pipe tar to ",e.jsx("code",{children:"gpg --symmetric"})," and store the key separately. Example: ",e.jsx("code",{children:"tar cz folder | gpg --symmetric --output backup.tar.gz.gpg"}),"."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Monitor backup freshness."})," A cron job can alert if the latest backup is older than, say, 48 hours."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Parallel backups."})," If you have multiple independent datasets, run them concurrently with ",e.jsx("code",{children:"&"})," and ",e.jsx("code",{children:"wait"})," to reduce total time."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In the rotation function, we use ",e.jsx("code",{children:"ls -1tr | head -n -$RETENTION_COUNT"}),". Why is this potentially unsafe? What filenames could break this approach?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying the script to use ",e.jsx("code",{children:"find ... -printf"})," or an array for safer deletion. How would you handle filenames with newlines?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“In ",e.jsxs("span",{className:"font-semibold",children:[r," years"]}),", I've seen more data lost to",e.jsx("span",{className:"text-red-400",children:"failed backups"})," than to disk crashes.",e.jsx("span",{className:"text-blue-400",children:"Swadeep"})," once had a perfect backup script – except he never tested the restore. When his laptop died, he discovered the archives were corrupted.",e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," now schedules a weekly restore test to a temporary directory. That’s the mark of a professional.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#TestRestores"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#3-2-1Rule"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#DryRunIsFree"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Backup Script Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-emerald-400",children:[e.jsx("li",{children:"Configurable sources and destination"}),e.jsx("li",{children:"Timestamped, unique archive names"}),e.jsx("li",{children:"Compression (user‑choosable)"}),e.jsx("li",{children:"Rotation with retention count"}),e.jsx("li",{children:"Dry‑run mode for safety"}),e.jsx("li",{children:"Logging with timestamps"}),e.jsx("li",{children:"Error handling (`set -e`, `die()`, trap)"}),e.jsx("li",{children:"Idempotent – safe to run repeatedly"}),e.jsx("li",{children:"Documented restore procedure"})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Cron scheduling (Topic39)"})})]})]})},I=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),_=`#!/bin/bash
# cron_manager.sh – Add, list, and remove cron jobs programmatically
# Usage: ./cron_manager.sh [list|add|remove] [cron_spec] [command]

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Functions ----------
die() {
    echo "ERROR: $*" >&2
    exit 1
}

usage() {
    cat <<EOF
Usage: $0 COMMAND [OPTIONS]

Commands:
  list                     Show current crontab entries
  add "cron_spec command"  Add a new cron job (if not already present)
  remove "pattern"         Remove all jobs matching the given pattern (grep)

Options:
  -d, --dry-run           Show what would be done, but don't modify crontab
  -h, --help              Show this help

Examples:
  $0 list
  $0 add "30 2 * * * /usr/local/bin/backup.sh"
  $0 remove "backup.sh"
EOF
    exit 0
}

# Get current crontab; if none, use empty file
get_crontab() {
    crontab -l 2>/dev/null || true
}

# Show crontab
cmd_list() {
    if [[ -n "$(get_crontab)" ]]; then
        get_crontab
    else
        echo "No crontab for user $(whoami)"
    fi
}

# Add a job if not already present
cmd_add() {
    local entry="$1"
    local crontab_current
    crontab_current=$(get_crontab)
    
    if echo "$crontab_current" | grep -Fq -- "$entry"; then
        echo "Job already exists in crontab. Skipping." >&2
        return 0
    fi
    
    if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY RUN] Would add: $entry"
    else
        # Backup current crontab
        backup_file="/tmp/crontab.backup.$(date '+%Y%m%d_%H%M%S')"
        echo "$crontab_current" > "$backup_file"
        echo "Backup saved to $backup_file"
        
        # Add new entry
        (echo "$crontab_current"; echo "$entry") | crontab -
        echo "Cron job added: $entry"
    fi
}

# Remove all jobs containing given pattern
cmd_remove() {
    local pattern="$1"
    local crontab_current
    crontab_current=$(get_crontab)
    
    if [[ -z "$crontab_current" ]]; then
        echo "No crontab to modify." >&2
        return 0
    fi
    
    # Filter out lines matching pattern
    local new_crontab
    new_crontab=$(echo "$crontab_current" | grep -Ev -- "$pattern" || true)
    
    if [[ "$crontab_current" == "$new_crontab" ]]; then
        echo "No jobs matching pattern '$pattern' found." >&2
        return 0
    fi
    
    if [[ $DRY_RUN -eq 1 ]]; then
        echo "[DRY RUN] Would remove lines containing: $pattern"
        echo "Removed:"
        diff --unchanged-line-format='' --old-line-format='%L' \\
            <(echo "$crontab_current") <(echo "$new_crontab") || true
    else
        backup_file="/tmp/crontab.backup.$(date '+%Y%m%d_%H%M%S')"
        echo "$crontab_current" > "$backup_file"
        echo "Backup saved to $backup_file"
        
        echo "$new_crontab" | crontab -
        echo "Removed jobs matching pattern: $pattern"
    fi
}

# ---------- Main ----------
DRY_RUN=0

# Parse options
ARGS=()
while [[ $# -gt 0 ]]; do
    case "$1" in
        -d|--dry-run) DRY_RUN=1; shift ;;
        -h|--help) usage ;;
        --) shift; break ;;
        -*) die "Unknown option: $1" ;;
        *) ARGS+=("$1"); shift ;;
    esac
done

set -- "\${ARGS[@]}"

if [[ $# -eq 0 ]]; then
    die "Missing command. Use -h for help."
fi

COMMAND="$1"
shift

case "$COMMAND" in
    list)
        cmd_list
        ;;
    add)
        [[ $# -ge 1 ]] || die "add requires a cron entry string."
        cmd_add "$*"
        ;;
    remove)
        [[ $# -ge 1 ]] || die "remove requires a pattern."
        cmd_remove "$1"
        ;;
    *)
        die "Unknown command: $COMMAND"
        ;;
esac

exit 0`,$=`#!/bin/bash
# example_cron_job.sh – A well‑behaved script for cron scheduling
# This script logs the current timestamp and disk usage to a file.
# Intended to be scheduled via cron.

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Configuration ----------
LOG_DIR="\${HOME}/cron_logs"
LOG_FILE="\${LOG_DIR}/cron_job.log"

# Ensure log directory exists
mkdir -p "$LOG_DIR"

# ---------- Logging function ----------
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" >> "$LOG_FILE"
}

# ---------- Main ----------
log "=== Cron job started ==="

# Example task: log current disk usage of home directory
du -sh "$HOME" >> "$LOG_FILE" 2>&1

# Example task: count processes
echo "Process count: $(ps -e --no-headers | wc -l)" >> "$LOG_FILE"

log "=== Cron job completed ==="
exit 0`,S=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes clockTick {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulseDot {
          0% { r: 3; opacity: 0.8; }
          50% { r: 6; opacity: 1; }
          100% { r: 3; opacity: 0.8; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["⏰ Example Script: ",e.jsx("span",{className:"text-purple-400",children:"Cron Scheduling"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Automate your backups, reports, and reminders.",e.jsx("span",{className:"text-blue-400",children:" Swadeep"})," in ",e.jsx("span",{className:"italic",children:"Barrackpore"})," schedules his daily system health checks; ",e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," in ",e.jsx("span",{className:"italic",children:"Shyamnagar"}),"never misses a deadline thanks to cron."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"340",height:"140",viewBox:"0 0 340 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Clock with cron schedule syntax",children:[e.jsxs("g",{transform:"translate(30, 40)",children:[e.jsx("circle",{cx:"30",cy:"30",r:"24",fill:"none",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("line",{x1:"30",y1:"10",x2:"30",y2:"14",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("line",{x1:"30",y1:"50",x2:"30",y2:"46",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("line",{x1:"10",y1:"30",x2:"14",y2:"30",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("line",{x1:"50",y1:"30",x2:"46",y2:"30",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("line",{x1:"30",y1:"30",x2:"30",y2:"18",stroke:"#e0e7ff",strokeWidth:"2",children:e.jsx("animateTransform",{attributeName:"transform",type:"rotate",from:"0 30 30",to:"360 30 30",dur:"60s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"30",y1:"30",x2:"30",y2:"12",stroke:"#c4b5fd",strokeWidth:"1.5",children:e.jsx("animateTransform",{attributeName:"transform",type:"rotate",from:"0 30 30",to:"360 30 30",dur:"360s",repeatCount:"indefinite"})})]}),e.jsx("line",{x1:"70",y1:"60",x2:"110",y2:"60",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(120, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"50",rx:"6",fill:"#312e81",stroke:"#a78bfa"}),e.jsx("text",{x:"10",y:"20",fontSize:"12",fill:"#e0e7ff",children:"30 2 * * *"}),e.jsx("text",{x:"10",y:"38",fontSize:"12",fill:"#e0e7ff",children:"/backup.sh"})]}),e.jsx("circle",{cx:"260",cy:"65",r:"3",fill:"#4ade80",children:e.jsx("animate",{attributeName:"r",values:"3;6;3",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"280",y:"70",fontSize:"12",fill:"#d1d5db",children:"runs daily"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-3 inline-block",children:"🕰️ Cron: The Unix Scheduler"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"text-amber-400",children:"Cron"})," is the time‑based job scheduler in Unix‑like systems. Users maintain their own crontab files – lists of commands and when to run them."]}),e.jsxs("p",{children:["Format: ",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-0.5 rounded",children:"minute hour day month day_of_week command"}),"."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," uses ",e.jsx("code",{children:"crontab -e"})," to edit, but for automation, we need to manipulate crontabs from scripts. That's where ",e.jsx("code",{children:"cron_manager.sh"})," comes in."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-purple-700","hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Common Fields"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"0 2 * * *"})," – daily 2am"]}),e.jsxs("li",{children:[e.jsx("code",{children:"*/15 * * * *"})," – every 15 minutes"]}),e.jsxs("li",{children:[e.jsx("code",{children:"0 9 * * 1-5"})," – weekdays 9am"]}),e.jsxs("li",{children:[e.jsx("code",{children:"@daily"})," – shorthand (also @hourly, @reboot)"]})]})]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-3 inline-block",children:"📜 cron_manager.sh – Programmatic Crontab Control"}),e.jsx(i,{fileModule:_,title:"🛠️ cron_manager.sh – Add, list, remove cron jobs",highlightLines:[7,15,23,31,40]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 List"})," – display current user's crontab"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Add"})," – append a new job if not already present"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Remove"})," – delete all jobs matching a pattern"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Safety"})," – backup old crontab before modification"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Dry‑run"})," – preview changes"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Logging"})," – records all changes"]})]})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-3 inline-block",children:"📝 example_cron_job.sh – A Task to Schedule"}),e.jsx(i,{fileModule:$,title:"🔔 example_cron_job.sh – Logs timestamp and system info",highlightLines:[4,8]}),e.jsx("p",{className:"text-lg leading-relaxed",children:"A minimal, well‑behaved cron job: logs its output, uses absolute paths, and exits cleanly. Always redirect output in cron entries; otherwise, cron emails the output."})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Cron Pitfalls – Avoid These"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Assuming cron runs with your full shell environment (no .bashrc!).","❌ Not using absolute paths for commands and files.","❌ Forgetting to redirect output – cron emails you every time.","❌ Overwriting crontab instead of editing (`crontab newfile` erases old jobs).","❌ No logging – you don't know if the job ran or failed.","❌ Using `%` in crontab without escaping (percent signs are newlines in cron).","❌ Scheduling too frequently (e.g., * * * * * for heavy tasks).","❌ Not testing the command manually before putting it in cron."].map((n,t)=>e.jsx("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-red-400 light:text-red-700",children:n})},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Cron Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["🔹 Always use full paths: /usr/bin/command, not just 'command'.","🔹 Redirect stdout and stderr to a log file: >> /var/log/myjob.log 2>&1","🔹 Use absolute paths for all file references.","🔹 Set a proper `SHELL` and `PATH` at the top of your crontab.","🔹 Test your script manually with the same environment: env -i bash -c '...'","🔹 Keep cron jobs short and focused; chain tasks with scripts.","🔹 Lock critical jobs to prevent overlapping runs (flock).","🔹 Monitor cron logs (/var/log/syslog) for failures."].map((n,t)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:n})]},t))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips – Beyond the Basics"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `@reboot` sparingly."})," It runs at system startup, but not after a restart of cron. For services, use systemd timers instead."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Randomise job start times."})," If many machines run the same cron job at midnight, your servers get thundering herds. Use ",e.jsx("code",{children:"sleep $((RANDOM % 3600))"})," at the beginning."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Keep a backup of your crontab."})," The script does this automatically, but you can also version control your cron jobs: ",e.jsx("code",{children:"crontab -l > my_crontab.bak"}),"."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `flock` to prevent overlapping."})," Example:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:"*/5 * * * * /usr/bin/flock -n /tmp/myjob.lock /path/to/script.sh"})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Consider systemd timers."})," Modern alternative to cron with better logging, dependency management, and integration. But cron is still everywhere."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"cron_manager.sh"}),", we use ",e.jsx("code",{children:"crontab -l 2>/dev/null || true"}),". Why is the ",e.jsx("code",{children:"|| true"})," necessary? What happens if the user has no crontab?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying the script to accept a ",e.jsx("code",{children:"--user"})," flag to edit another user's crontab (as root). What security implications does this have?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“In ",e.jsxs("span",{className:"font-semibold",children:[r," years"]}),", I've seen cron jobs that ran for years without anyone noticing they were broken – because output was mailed to an unread address.",e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," in ",e.jsx("span",{className:"italic",children:"Ichapur"})," learned this the hard way. Now she always adds logging and a monitoring check. The best cron job is one that tells you when it fails.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#LogYourCron"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#AbsolutePaths"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#TestFirst"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Cron Scripting Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-purple-400",children:[e.jsx("li",{children:"Use absolute paths for commands and files."}),e.jsx("li",{children:"Redirect output to a log file (or to syslog)."}),e.jsx("li",{children:"Test the command manually in a clean environment."}),e.jsx("li",{children:"Set PATH and SHELL in crontab if needed."}),e.jsx("li",{children:"Avoid assumptions about environment variables."}),e.jsx("li",{children:"Make scripts idempotent – safe to run multiple times."}),e.jsx("li",{children:"Include error handling and logging inside the script."}),e.jsx("li",{children:"Monitor that cron is actually running."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – Debugging with set -x (Topic40)"})})]})]})},P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{R as T,C as a,U as b,I as c,P as d};
