import{j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{S as n}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const l=`#!/bin/bash
# git_status_prompt.sh – Display Git branch in the shell prompt
# Source this file from .bashrc to enable.

git_branch() {
    # Quietly get the current Git branch name
    git symbolic-ref --short HEAD 2>/dev/null || return 1
}

# Customise PS1 – works in bash; for POSIX sh, use PS1 directly
if [ -n "$BASH" ]; then
    PS1='\\u@\\h:\\w $(git_branch && echo " (")$(git_branch)\\[\\033[00m\\]) \\$ '
fi`,o=`#!/bin/sh
# auto_backup_to_git.sh – Automated daily commit and push
# Intended to be run via cron.

REPO_DIR="$HOME/scripts"
cd "$REPO_DIR" || exit 1

# Stage all changes (new, modified, deleted)
git add --all

# If there's nothing to commit, exit gracefully
if git diff --cached --quiet; then
    echo "No changes to commit."
    exit 0
fi

# Commit with timestamp
git commit -m "Automated backup: $(date '+%Y-%m-%d %H:%M:%S')"

# Push to remote (if configured)
git push origin main 2>/dev/null || echo "Push failed – check remote."`,c=`#!/bin/sh
# pre_commit_hook.sh – Git pre-commit hook to validate shell scripts
# Place in .git/hooks/pre-commit and make executable.

echo "🔍 Running pre-commit shell script validation..."

# Check each staged .sh file for syntax errors
for file in $(git diff --cached --name-only --diff-filter=ACM | grep '\\.sh$'); do
    if [ -f "$file" ]; then
        bash -n "$file"
        if [ $? -ne 0 ]; then
            echo "❌ Syntax error in $file. Commit aborted."
            exit 1
        fi
    fi
done

echo "✅ All shell scripts look good."
exit 0`,d=`#!/bin/sh
# clone_and_setup.sh – One‑command environment setup
# Usage: ./clone_and_setup.sh <git-repo-url>

if [ $# -ne 1 ]; then
    echo "Usage: $0 <git-repo-url>"
    exit 1
fi

REPO_URL="$1"
PROJECT_DIR="$(basename "$REPO_URL" .git)"

echo "📦 Cloning $REPO_URL ..."
git clone "$REPO_URL" || exit 1

cd "$PROJECT_DIR" || exit 1

# Make all utility scripts executable
chmod +x *.sh 2>/dev/null

# Symlink into ~/.local/bin for easy access
mkdir -p "$HOME/.local/bin"
for script in *.sh; do
    name="\${script%.sh}"
    ln -sf "$(pwd)/$script" "$HOME/.local/bin/$name"
done

echo "✅ Setup complete. Scripts are in ~/.local/bin"`,h=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes branchFlow {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes nodePulse {
          0% { r: 3; opacity: 0.8; }
          50% { r: 5; opacity: 1; }
          100% { r: 3; opacity: 0.8; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:"📦 Version Controlling Shell Scripts with Git"}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Stop naming scripts"," ",e.jsx("span",{className:"line-through text-red-400",children:"backup_final_v2.sh"}),". Use Git – the same tool that powers the code in"," ",e.jsx("span",{className:"text-green-400 light:text-green-600",children:"Coder & AccoTax"})," ","and every open‑source project."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"140",viewBox:"0 0 360 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Git commit history with shell script automation",children:[e.jsxs("g",{id:"commits",children:[e.jsx("circle",{cx:"40",cy:"70",r:"4",fill:"#34d399",children:e.jsx("animate",{attributeName:"r",values:"4;6;4",dur:"2s",repeatCount:"indefinite",begin:"mouseover"})}),e.jsx("circle",{cx:"100",cy:"70",r:"4",fill:"#34d399"}),e.jsx("circle",{cx:"160",cy:"70",r:"4",fill:"#34d399"}),e.jsx("circle",{cx:"220",cy:"70",r:"4",fill:"#34d399"}),e.jsx("circle",{cx:"280",cy:"70",r:"4",fill:"#fbbf24"})," "]}),e.jsx("line",{x1:"40",y1:"70",x2:"280",y2:"70",stroke:"#6b7280",strokeWidth:"2",strokeDasharray:"6 4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;30;0",dur:"4s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M160 70 Q180 40 200 40",stroke:"#f59e0b",strokeWidth:"2",fill:"none",strokeDasharray:"6 3"}),e.jsx("circle",{cx:"200",cy:"40",r:"4",fill:"#f59e0b"}),e.jsx("text",{x:"210",y:"35",fontSize:"10",fill:"#f59e0b",children:"feature"}),e.jsxs("g",{transform:"translate(300, 90)",children:[e.jsx("rect",{x:"0",y:"0",width:"40",height:"40",rx:"6",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"2"}),e.jsx("text",{x:"8",y:"26",fontSize:"18",fill:"#3b82f6",children:"$"}),e.jsx("text",{x:"22",y:"28",fontSize:"18",fill:"#e2e8f0",children:".sh"}),e.jsx("animateTransform",{attributeName:"transform",type:"translate",values:"0 0; -2 -2; 0 0",dur:"2s",repeatCount:"indefinite",begin:"mouseover"})]}),e.jsx("text",{x:"20",y:"30",fontSize:"14",fill:"#d1d5db",children:"git log"})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"🧭 Why Git for Shell Scripts?"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-green-400",children:"Track every change"})," – see who changed what, when, and why. No more"," ",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:"backup_2025-01-01.sh"})," ","and"," ",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:"backup_new_fixed.sh"}),"."]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-green-400",children:"Collaborate safely"})," –"," ",e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," and"," ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," can work on the same script without overwriting each other's work. Git merges intelligently."]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-green-400",children:"Experiment freely"})," – create branches, try risky changes, and discard them if they fail. Your main script stays pristine."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-green-700","hover:shadow-[0_0_20px_-5px_rgba(52,211,153,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Real‑world Scenario"]}),e.jsxs("p",{className:"text-lg",children:["The school admin system in ",e.jsx("span",{className:"italic",children:"Naihati"})," has 15+ cron scripts. Before Git, a mistaken change took down the attendance report. Now, every script is versioned, and rollback takes 10 seconds."]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"🧪 Git + Shell Scripts in Action"}),e.jsx(n,{fileModule:l,title:"📊 git_status_prompt.sh – Show Git branch in your shell prompt",highlightLines:[6,11]}),e.jsx(n,{fileModule:o,title:"⏱️ auto_backup_to_git.sh – Automated daily commit & push",highlightLines:[12,18,25]}),e.jsx(n,{fileModule:c,title:"🔍 pre_commit_hook.sh – Git hook that validates shell scripts",highlightLines:[7,15]}),e.jsx(n,{fileModule:d,title:"⚙️ clone_and_setup.sh – One‑command environment setup",highlightLines:[8,14,20]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Git Pitfalls for Scripters"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Committing secrets (passwords, API keys) – they live in history forever.","❌ Committing large binary files – bloats the repo; use Git LFS or ignore.","❌ Not using `.gitignore` – editor swap files, compiled scripts, logs.","❌ Huge, unstructured commits – `git add . && git commit -m 'updates'`","❌ Pushing directly to `main` without testing in a branch.","❌ Forgetting to make hooks executable (`chmod +x .git/hooks/pre-commit`)."].map((t,i)=>e.jsx("div",{className:s("p-5 rounded-lg border border-red-800 light:border-red-300","bg-red-900/20 light:bg-red-50","hover:bg-red-900/30 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-lg",children:t})},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["📝 Write meaningful commit messages: `fix: handle empty filename` not `fix bug`.","🔐 Never store credentials – use environment variables or secret managers.","📄 Always include a `.gitignore` (example: *.log, *.tmp, .env, .DS_Store).","🧪 Test hooks locally before pushing – a broken hook blocks everyone.","🌿 Use feature branches: `git checkout -b add-validate-function`.","📦 Tag releases: `git tag v1.0.0` – easy rollback.","🔁 Commit often, push daily (or after logical chunks).","👀 Review your own diff before committing: `git diff --cached`."].map((t,i)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:t})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `git bisect`"})," – when a script suddenly breaks, bisect pinpoints the exact commit that introduced the bug. Automate it with a test script."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Git hooks in the repository"})," – store hooks in ",e.jsx("code",{children:".githooks/"})," and run"," ",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:"git config core.hooksPath .githooks"}),". Now hooks are versioned."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Alias common Git commands"})," in your shell rc file:"," ",e.jsx("code",{children:"alias gs='git status'"}),", ",e.jsx("code",{children:"alias gc='git commit'"}),"."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `git grep`"})," to search across versions:"," ",e.jsx("code",{children:"git grep 'rm -rf' v1.0.0"})," – find dangerous commands."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Commit often, but squash before merging"})," – keep history clean with"," ",e.jsx("code",{children:"git rebase -i"}),"."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"pre_commit_hook.sh"}),", why do we check ",e.jsx("code",{children:"$? -ne 0"})," after"," ",e.jsx("code",{children:'bash -n "$file"'}),"? What happens if we omit the ",e.jsx("code",{children:"chmod +x"})," on the hook itself?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try changing the hook to always exit with 1. What effect does that have on ",e.jsx("code",{children:"git commit"}),"?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“In 1998, I taught version control with RCS – we locked files. Today, Git empowers every student in ",e.jsx("span",{className:"italic",children:"Shyamnagar"})," to contribute fearlessly. I insist: commit early, commit often, and always write a message you'll understand six months later.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#CommitOften"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#MeaningfulMessages"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#HooksSaveTime"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Git for Shell Scripts – Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-green-400",children:[e.jsxs("li",{children:[e.jsx("code",{children:"git init"})," in your script project."]}),e.jsxs("li",{children:["Create a ",e.jsx("code",{children:".gitignore"})," (logs, temp files, secrets)."]}),e.jsx("li",{children:"Commit with descriptive messages."}),e.jsx("li",{children:"Use branches for experiments."}),e.jsx("li",{children:"Add a pre-commit hook to check syntax."}),e.jsxs("li",{children:["Tag releases (",e.jsx("code",{children:"v1.0"}),", ",e.jsx("code",{children:"v2.0"}),")."]}),e.jsx("li",{children:"Push to a remote (GitHub, GitLab) for backup."}),e.jsx("li",{children:"Never commit credentials."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Writing reusable utility scripts – Topic31"})})]})]})},F=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`#!/bin/sh
# logging_lib.sh – Reusable logging functions
# Source this file from other scripts: . /path/to/logging_lib.sh

# Guard against multiple sourcing
[ -n "$_LOGGING_LIB" ] && return
_LOGGING_LIB=1

# Log an informational message (to stdout)
log_info() {
    echo "[INFO] $(date '+%Y-%m-%d %H:%M:%S') - $*"
}

# Log an error message (to stderr)
log_error() {
    echo "[ERROR] $(date '+%Y-%m-%d %H:%M:%S') - $*" >&2
}

# Print a fatal error and exit the script
die() {
    log_error "$*"
    exit 1
}

# Set verbose mode (if -v is passed)
debug() {
    [ "$VERBOSE" = "1" ] && echo "[DEBUG] $*" >&2
}`,p=`#!/bin/sh
# backup_using_lib.sh – Demonstrates sourcing the logging library
# Usage: ./backup_using_lib.sh <source_dir> <dest_dir>

# Locate library relative to script
SCRIPT_DIR="$(dirname "$0")"
. "$SCRIPT_DIR/logging_lib.sh"

if [ $# -ne 2 ]; then
    echo "Usage: $0 <source_dir> <dest_dir>" >&2
    exit 1
fi

SRC="$1"
DST="$2"

log_info "Starting backup from $SRC to $DST"
[ ! -d "$SRC" ] && die "Source directory $SRC does not exist."

mkdir -p "$DST" || die "Cannot create destination directory."

cp -r "$SRC"/* "$DST" 2>/dev/null
if [ $? -eq 0 ]; then
    log_info "Backup completed successfully."
else
    log_error "Backup finished with warnings (some files may not have copied)."
fi`,g=`#!/bin/sh
# load_config.sh – Load configuration from a file and validate
# Usage: ./load_config.sh [config-file]

CONFIG_FILE="\${1:-./config_example.conf}"

if [ ! -f "$CONFIG_FILE" ]; then
    echo "Config file not found: $CONFIG_FILE" >&2
    exit 1
fi

# Source the config file
. "$CONFIG_FILE"

# Validate required variables
[ -z "$BACKUP_DIR" ] && { echo "BACKUP_DIR not set"; exit 1; }
[ -z "$RETENTION_DAYS" ] && { echo "RETENTION_DAYS not set"; exit 1; }

# Use defaults if not set
LOG_LEVEL="\${LOG_LEVEL:-info}"
VERBOSE="\${VERBOSE:-0}"

echo "Configuration loaded successfully:"
echo "  BACKUP_DIR = $BACKUP_DIR"
echo "  LOG_LEVEL  = $LOG_LEVEL"
echo "  RETENTION_DAYS = $RETENTION_DAYS"
echo "  VERBOSE    = $VERBOSE"`,m=`#!/bin/sh
# pipe_filter_example.sh – A filter: reads lines, prepends timestamp, writes to stdout
# Example: ./pipe_filter_example.sh < access.log > annotated.log

while IFS= read -r line; do
    printf "%s | %s\\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$line"
done

# Exit status: success if all reads succeeded
exit 0`,u=`# config_example.conf – Sample configuration file\r
# Format: KEY="value" (bash/sh compatible)\r
\r
BACKUP_DIR="/var/backups"\r
LOG_LEVEL="info"\r
RETENTION_DAYS=7\r
VERBOSE=0`,f=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gearRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes moduleConnect {
          0% { stroke-dashoffset: 80; }
          100% { stroke-dashoffset: 0; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:"🔧 Writing Reusable Utility Scripts"}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["Don't copy‑paste – ",e.jsx("span",{className:"text-amber-400 light:text-amber-600",children:"DRY"})," (Don't Repeat Yourself). Build a toolbox of shell functions that"," ",e.jsx("span",{className:"text-blue-400",children:"Swadeep"}),","," ",e.jsx("span",{className:"text-blue-400",children:"Tuhina"}),", and your entire team can share."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"360",height:"160",viewBox:"0 0 360 160",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Modular script components connected",children:[e.jsxs("g",{transform:"translate(30, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"50",rx:"8",fill:"#312e81",stroke:"#a78bfa",strokeWidth:"2",className:"light:fill-indigo-100 light:stroke-indigo-600"}),e.jsx("text",{x:"12",y:"30",fontSize:"14",fill:"#e0e7ff",children:"lib.sh"}),e.jsx("circle",{cx:"55",cy:"15",r:"6",fill:"#c084fc"}),e.jsx("path",{d:"M55 9 L55 21 M49 12 L61 18 M49 18 L61 12",stroke:"white",strokeWidth:"1"}),e.jsx("animateTransform",{attributeName:"transform",type:"rotate",values:"0 55 15; 360 55 15",dur:"8s",repeatCount:"indefinite",begin:"mouseover"})]}),e.jsx("line",{x1:"100",y1:"65",x2:"130",y2:"65",stroke:"#6b7280",strokeWidth:"2",strokeDasharray:"6 4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;30;0",dur:"2s",repeatCount:"indefinite"})}),e.jsxs("g",{transform:"translate(140, 20)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"40",rx:"6",fill:"#1e293b",stroke:"#60a5fa"}),e.jsx("text",{x:"8",y:"25",fontSize:"12",fill:"#bfdbfe",children:"backup.sh"})]}),e.jsxs("g",{transform:"translate(140, 80)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"40",rx:"6",fill:"#1e293b",stroke:"#60a5fa"}),e.jsx("text",{x:"8",y:"25",fontSize:"12",fill:"#bfdbfe",children:"cleanup.sh"})]}),e.jsxs("g",{transform:"translate(240, 100)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"50",rx:"8",fill:"#374151",stroke:"#9ca3af"}),e.jsx("text",{x:"12",y:"30",fontSize:"14",fill:"#d1d5db",children:"config.sh"})]}),e.jsx("line",{x1:"240",y1:"125",x2:"180",y2:"100",stroke:"#9ca3af",strokeWidth:"1.5",strokeDasharray:"4 3"})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-amber-800 light:border-amber-300 pb-3 inline-block",children:"🧱 What Makes a Script “Reusable”?"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-amber-400",children:"Modularity"})," – break code into functions, each doing one thing well. Group related functions into ",e.jsx("strong",{children:"libraries"}),"."]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-amber-400",children:"Sourcing"})," – use ",e.jsx("code",{children:"."})," or ",e.jsx("code",{children:"source"})," ","to import functions. Never copy‑paste the same validation logic into ten scripts."]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-amber-400",children:"Configuration separation"})," – keep settings (file paths, thresholds) outside the code, in config files or environment variables."]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-amber-400",children:"Chainability"})," – scripts that read from stdin and write to stdout can be combined with pipes, just like traditional Unix tools."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📌"})," Real‑world Scenario"]}),e.jsxs("p",{className:"text-lg",children:["The school's IT club in ",e.jsx("span",{className:"italic",children:"Ichapur"})," maintains 20+ scripts.",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," created a logging library; now every script logs consistently. When they added timestamps, all scripts improved instantly."]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-amber-800 light:border-amber-300 pb-3 inline-block",children:"🧪 Reusable Components in Action"}),e.jsx(n,{fileModule:x,title:"📚 logging_lib.sh – A reusable logging library",highlightLines:[3,7,15]}),e.jsx(n,{fileModule:p,title:"💾 backup_using_lib.sh – Script that sources the library",highlightLines:[2,9,16]}),e.jsx(n,{fileModule:u,title:"⚙️ config_example.conf – Sample configuration file (key=value)",highlightLines:[]}),e.jsx(n,{fileModule:g,title:"🔧 load_config.sh – Load and validate configuration",highlightLines:[6,12,18]}),e.jsx(n,{fileModule:m,title:"🔀 pipe_filter_example.sh – Filter pattern (stdin → stdout)",highlightLines:[4,10]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Pitfalls in Reusable Scripts"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Not using `local` in functions – variables leak and cause side effects.","❌ Sourcing without checking if already sourced (no guard).","❌ Hard‑coding paths inside libraries (use config or env vars).","❌ Functions that both print and return – mixed output vs status.","❌ Assuming library is in $PATH – source with relative/absolute path.","❌ No help/usage message – others can't figure out how to use it.","❌ Not returning meaningful exit codes – 0 for success, 1‑127 for errors.","❌ Polluting the environment with unnecessary variables."].map((t,i)=>e.jsx("div",{className:s("p-5 rounded-lg border border-red-800 light:border-red-300","bg-red-900/20 light:bg-red-50","hover:bg-red-900/30 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-lg",children:t})},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["📦 Group related functions in one file – e.g., logging.sh, validation.sh.","🔒 Always declare function-scoped variables with `local`.","📖 Provide usage/help function: `show_help() { ... }`.","📂 Source libraries using `dirname $0` to locate relative paths.","⚙️ Separate configuration from code – source a .conf file or read with `grep`.","🔄 Return numeric exit codes; use `return` in functions, `exit` in scripts.","🧪 Test libraries independently – write small test scripts.","📚 Use `set -euo pipefail` inside scripts, but be careful in libraries (avoid unexpected exits).","🗂️ Install libraries to standard locations (e.g., /usr/local/lib) and add to $PATH."].map((t,i)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:t})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Guard against multiple sourcing"})," – at the top of your library:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:'[ -n "$_LOGGING_LIB" ] && return; _LOGGING_LIB=1'})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Make scripts idempotent"})," – running them twice should not break things. Use `mkdir -p`, `rsync --ignore-existing`, etc."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Provide a `--version` flag"})," – embed a version string in your library. Update it with each change."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `declare -g` in bash"})," to intentionally set global variables from functions. But prefer local + return values."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Write a man page or README"})," – even a simple text file. Your future self will thank you."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Think about…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"logging_lib.sh"}),", why do we use ",e.jsx("code",{children:"echo ... >&2"})," for errors? What happens if a function prints something instead of using return values?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying ",e.jsx("code",{children:"backup_using_lib.sh"})," to source the library using a relative path, then move the script to another directory. Does it still work? How can you fix it?"]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“When ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," first refactored his backup script to use our logging library, he accidentally left debug echoes. We caught it in code review. That's the power of reuse: one fix benefits everyone. Teach your students in"," ",e.jsx("span",{className:"italic",children:"Naihati"})," to think in libraries, not just scripts.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#DRY"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#ModularShell"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#LocalVariables"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Reusable Script Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-amber-400",children:[e.jsx("li",{children:"Functions use `local` variables."}),e.jsx("li",{children:"Libraries have a guard against multiple sourcing."}),e.jsx("li",{children:"Configuration is separated (no hard‑coded paths)."}),e.jsx("li",{children:"Scripts return meaningful exit codes."}),e.jsx("li",{children:"Error messages go to stderr."}),e.jsx("li",{children:"Help/usage message is provided."}),e.jsx("li",{children:"Library can be sourced from anywhere (relative path resolved)."}),e.jsx("li",{children:"No unintended side effects (global namespace pollution)."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Mini Project – Automated backup script (Topic32)"})})]})]})},D=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`#!/bin/bash
# backup_project.sh – Automated, configurable backup with rotation
# Usage: ./backup_project.sh [-c config] [-v] [-d] [--help]

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Defaults ----------
CONFIG_FILE="./backup_config.conf"
VERBOSE=0
DRY_RUN=0
LOG_FILE="/var/log/backup_project.log"  # fallback; config may override

# ---------- Functions ----------
log_info() {
    echo "[INFO] $(date '+%Y-%m-%d %H:%M:%S') - $*" | tee -a "$LOG_FILE"
}
log_error() {
    echo "[ERROR] $(date '+%Y-%m-%d %H:%M:%S') - $*" >&2 | tee -a "$LOG_FILE" >&2
}
die() {
    log_error "$*"
    exit 1
}
usage() {
    cat <<EOF
Usage: $0 [OPTIONS]

Options:
  -c FILE    Configuration file (default: $CONFIG_FILE)
  -v         Verbose output
  -d         Dry run – show what would be done, no actual changes
  --help     Show this help
EOF
    exit 0
}

# ---------- Parse Options ----------
while getopts "c:vd-:" opt; do
    case "$opt" in
        c) CONFIG_FILE="$OPTARG" ;;
        v) VERBOSE=1 ;;
        d) DRY_RUN=1 ;;
        -) case "$OPTARG" in
               help) usage ;;
               *) die "Unknown option --$OPTARG" ;;
           esac ;;
        *) die "Invalid option. Use --help for usage." ;;
    esac
done

# ---------- Load Configuration ----------
if [ ! -f "$CONFIG_FILE" ]; then
    die "Configuration file not found: $CONFIG_FILE"
fi
# shellcheck source=/dev/null
. "$CONFIG_FILE"

# Validate required config variables
: "\${SOURCE_DIRS:?Must be set in config}"
: "\${BACKUP_DEST:?Must be set in config}"
: "\${RETENTION_DAYS:?Must be set in config}"
LOG_FILE="\${LOG_FILE:-/var/log/backup_project.log}"

# ---------- Setup Logging ----------
touch "$LOG_FILE" 2>/dev/null || die "Cannot write to log file $LOG_FILE"

# ---------- Trap for Cleanup ----------
cleanup() {
    log_error "Backup interrupted – cleaning up partial backup."
    [ -n "$TEMP_BACKUP" ] && [ -d "$TEMP_BACKUP" ] && rm -rf "$TEMP_BACKUP"
    exit 1
}
trap cleanup INT TERM

# ---------- Verbose Mode ----------
[ "$VERBOSE" -eq 1 ] && set -x

# ---------- Backup Function ----------
perform_backup() {
    local src="$1"
    local dest_base="$2"
    local timestamp
    timestamp=$(date '+%Y-%m-%d_%H%M%S')
    local backup_dir="\${dest_base}/\${timestamp}"
    local latest_link="\${dest_base}/latest"

    if [ "$DRY_RUN" -eq 1 ]; then
        log_info "[DRY RUN] Would create backup of $src at $backup_dir"
        return 0
    fi

    mkdir -p "$backup_dir" || die "Cannot create backup directory $backup_dir"

    # Use rsync with --link-dest if available, otherwise fallback to cp -al
    if command -v rsync >/dev/null 2>&1; then
        log_info "Using rsync for $src"
        rsync -aAX --delete --link-dest="$latest_link" "$src/" "$backup_dir/" || die "rsync failed"
    else
        log_info "rsync not found, using cp -al (hardlink copy)"
        if [ -d "$latest_link" ]; then
            cp -al "$latest_link/." "$backup_dir/" || die "cp -al failed"
        else
            cp -a "$src/" "$backup_dir/" || die "cp -a failed"
        fi
    fi

    # Update 'latest' symlink
    rm -f "$latest_link"
    ln -s "$backup_dir" "$latest_link"

    log_info "Backup completed: $backup_dir"
}

# ---------- Rotation Function ----------
rotate_backups() {
    local dest="$1"
    local days="$2"

    log_info "Rotating backups older than $days days in $dest"

    if [ "$DRY_RUN" -eq 1 ]; then
        find "$dest" -maxdepth 1 -type d -name "????-??-??_*" -mtime "+$days" -print \\
            | while read -r d; do
                log_info "[DRY RUN] Would delete: $d"
            done
        return 0
    fi

    find "$dest" -maxdepth 1 -type d -name "????-??-??_*" -mtime "+$days" \\
        -exec rm -rf {} \\; \\
        -exec log_info "Deleted old backup: {}" \\;
}

# ---------- Main ----------
log_info "========== Backup started =========="

# Ensure backup destination exists
mkdir -p "$BACKUP_DEST" || die "Cannot create backup destination $BACKUP_DEST"

# Convert SOURCE_DIRS (space-separated list in config) into array
IFS=' ' read -r -a src_dirs <<< "$SOURCE_DIRS"

for src in "\${src_dirs[@]}"; do
    if [ ! -d "$src" ]; then
        log_error "Source directory $src does not exist – skipping"
        continue
    fi
    perform_backup "$src" "$BACKUP_DEST"
done

rotate_backups "$BACKUP_DEST" "$RETENTION_DAYS"

log_info "========== Backup finished =========="
exit 0`,j=`# backup_config.conf – Configuration for backup_project.sh\r
# This file is sourced directly – must be valid shell syntax.\r
\r
# Space-separated list of directories to back up\r
SOURCE_DIRS="/home /etc /var/www"\r
\r
# Destination directory for backups\r
BACKUP_DEST="/backup/server"\r
\r
# How many days to keep backups (older are deleted)\r
RETENTION_DAYS=30\r
\r
# Optional: log file location (default: /var/log/backup_project.log)\r
LOG_FILE="/var/log/backup_project.log"`,y=`#!/bin/sh
# install_backup.sh – Deploy backup_project.sh, config, and set up cron

set -e

BACKUP_SCRIPT="backup_project.sh"
CONFIG_FILE="backup_config.conf"
INSTALL_DIR="/usr/local/bin"
CONFIG_DIR="/etc"
CRON_SCHEDULE="30 2 * * *"   # 2:30 AM daily

# Ensure we are root (or use sudo)
if [ "$(id -u)" -ne 0 ]; then
    echo "Please run as root (use sudo)." >&2
    exit 1
fi

# 1. Copy script
echo "📄 Installing $BACKUP_SCRIPT to $INSTALL_DIR"
cp "$BACKUP_SCRIPT" "$INSTALL_DIR/"
chmod 755 "$INSTALL_DIR/$BACKUP_SCRIPT"

# 2. Copy config
echo "⚙️ Installing $CONFIG_FILE to $CONFIG_DIR"
cp "$CONFIG_FILE" "$CONFIG_DIR/"
chmod 644 "$CONFIG_DIR/$CONFIG_FILE"
# Secure config – readable only by root (optional)
chmod 600 "$CONFIG_DIR/$CONFIG_FILE"

# 3. Create backup destination
BACKUP_DEST=$(grep ^BACKUP_DEST "$CONFIG_DIR/$CONFIG_FILE" | cut -d= -f2 | tr -d '"' | tr -d ' ')
mkdir -p "$BACKUP_DEST"
chmod 755 "$BACKUP_DEST"

# 4. Set up cron job
TEMP_CRON=$(mktemp)
crontab -l > "$TEMP_CRON" 2>/dev/null || true

if grep -q "$BACKUP_SCRIPT" "$TEMP_CRON"; then
    echo "⚠️ Cron job already exists. Skipping."
else
    echo "$CRON_SCHEDULE $INSTALL_DIR/$BACKUP_SCRIPT -c $CONFIG_DIR/$CONFIG_FILE -v >> /var/log/backup_cron.log 2>&1" >> "$TEMP_CRON"
    crontab "$TEMP_CRON"
    echo "✅ Cron job added."
fi
rm "$TEMP_CRON"

echo "🎉 Backup system installed. Test with: $INSTALL_DIR/$BACKUP_SCRIPT -c $CONFIG_DIR/$CONFIG_FILE -d"`,N=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulseGlow {
          0% { filter: drop-shadow(0 0 2px rgba(59,130,246,0.5)); }
          50% { filter: drop-shadow(0 0 12px rgba(59,130,246,0.8)); }
          100% { filter: drop-shadow(0 0 2px rgba(59,130,246,0.5)); }
        }
        @keyframes progressFill {
          0% { width: 0%; opacity: 0.5; }
          100% { width: 100%; opacity: 1; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["🗄️ Mini Project: ",e.jsx("span",{className:"text-blue-400",children:"Automated Backup Script"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["From classroom exercises to production: a complete, robust backup utility that protects student projects in ",e.jsx("span",{className:"text-blue-400",children:"Barrackpore"})," and teacher records in ",e.jsx("span",{className:"text-blue-400",children:"Naihati"}),"."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"400",height:"160",viewBox:"0 0 400 160",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Backup automation: sources → backup script → archive + log",children:[e.jsxs("g",{transform:"translate(20, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"50",height:"40",rx:"6",fill:"#1e293b",stroke:"#60a5fa",strokeWidth:"2"}),e.jsx("text",{x:"10",y:"26",fontSize:"12",fill:"#bfdbfe",children:"/home"}),e.jsx("animateTransform",{attributeName:"transform",type:"translate",values:"0 0; -2 -2; 0 0",dur:"3s",repeatCount:"indefinite",begin:"mouseover"})]}),e.jsxs("g",{transform:"translate(75, 70)",children:[e.jsx("line",{x1:"0",y1:"0",x2:"40",y2:"0",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})]}),e.jsxs("g",{transform:"translate(120, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"60",rx:"8",fill:"#312e81",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("text",{x:"12",y:"25",fontSize:"14",fill:"#e0e7ff",children:"backup.sh"}),e.jsx("text",{x:"12",y:"45",fontSize:"10",fill:"#c4b5fd",children:"config + rotation"})]}),e.jsx("line",{x1:"210",y1:"70",x2:"260",y2:"70",stroke:"#f59e0b",strokeWidth:"2"}),e.jsxs("g",{transform:"translate(270, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"50",height:"40",rx:"6",fill:"#1e293b",stroke:"#34d399",strokeWidth:"2"}),e.jsx("text",{x:"10",y:"26",fontSize:"12",fill:"#a7f3d0",children:"/backup"}),e.jsx("circle",{cx:"25",cy:"20",r:"12",fill:"none",stroke:"#34d399",strokeWidth:"1.5",strokeDasharray:"4 3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;20;0",dur:"3s",repeatCount:"indefinite"})})]}),e.jsxs("g",{transform:"translate(270, 110)",children:[e.jsx("rect",{x:"0",y:"0",width:"40",height:"30",rx:"4",fill:"#374151",stroke:"#9ca3af"}),e.jsx("text",{x:"8",y:"20",fontSize:"10",fill:"#d1d5db",children:"backup.log"})]}),e.jsx("line",{x1:"210",y1:"90",x2:"270",y2:"120",stroke:"#9ca3af",strokeDasharray:"4 3"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"🎯 Project Goals"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:[e.jsx("span",{className:"font-bold text-blue-400",children:"What it does:"})," A scheduled script that copies important directories to a backup location, maintains versioned snapshots, and automatically deletes backups older than a configured retention period."]}),e.jsx("p",{children:e.jsx("span",{className:"font-bold text-blue-400",children:"Features:"})}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 marker:text-blue-400",children:[e.jsx("li",{children:"Configuration file (sources, destination, retention days)"}),e.jsxs("li",{children:["Command‑line options: ",e.jsx("code",{children:"-c config"}),", ",e.jsx("code",{children:"-v"}),", ",e.jsx("code",{children:"-d"})," (dry‑run)"]}),e.jsx("li",{children:"Logging with timestamps (console + log file)"}),e.jsxs("li",{children:["Uses ",e.jsx("code",{children:"rsync"})," (or fallback to ",e.jsx("code",{children:"cp -al"}),") for efficient incremental backups"]}),e.jsx("li",{children:"Automatic rotation – deletes backups older than $RETENTION_DAYS"}),e.jsxs("li",{children:["Error handling with ",e.jsx("code",{children:"set -euo pipefail"})," and ",e.jsx("code",{children:"trap"})]}),e.jsx("li",{children:"Idempotent – safe to run multiple times"})]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-blue-700","hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"🎓"})," Student Success"]}),e.jsxs("p",{className:"text-lg",children:[e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," accidentally deleted her thesis work. Because ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," had set up this backup script on the department server in ",e.jsx("span",{className:"italic",children:"Ichapur"}),", she restored her files instantly. The retention policy saved daily snapshots for two weeks."]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"📜 1. Main Backup Script – backup_project.sh"}),e.jsx(n,{fileModule:b,title:"🚀 backup_project.sh – Full implementation",highlightLines:[1,9,18,27,45,62,80]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6 text-sm mt-4",children:[e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"1️⃣ Shebang & Strict Mode"}),e.jsx("p",{className:"mt-2",children:"#!/bin/bash, set -euo pipefail – fail fast, safe."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"2️⃣ Configuration Loader"}),e.jsx("p",{className:"mt-2",children:"Sources .conf file, validates required variables."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"3️⃣ Logging Functions"}),e.jsx("p",{className:"mt-2",children:"log_info, log_error, die – consistent output."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"4️⃣ Argument Parsing"}),e.jsx("p",{className:"mt-2",children:"getopts for -c, -v, -d, --help."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"5️⃣ Backup Engine"}),e.jsx("p",{className:"mt-2",children:"rsync --link-dest for hardlink snapshots; fallback to cp -al."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"6️⃣ Rotation"}),e.jsx("p",{className:"mt-2",children:"find + mtime + rm, protected by dry‑run."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"7️⃣ Trap Cleanup"}),e.jsx("p",{className:"mt-2",children:"Removes partial backup on interrupt."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsx("span",{className:"font-bold text-blue-400",children:"8️⃣ Idempotent Design"}),e.jsx("p",{className:"mt-2",children:"mkdir -p, rsync --ignore-existing."})]})]})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"⚙️ 2. Configuration – backup_config.conf"}),e.jsx(n,{fileModule:j,title:"📁 backup_config.conf – Example settings",highlightLines:[3,4,6]}),e.jsx("p",{className:"text-lg leading-relaxed",children:"Configuration is plain shell syntax, sourced directly. This keeps secrets and site‑specific settings out of the main script – a key maintainability practice."})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"📦 3. Installation & Cron Automation"}),e.jsx(n,{fileModule:y,title:"🛠️ install_backup.sh – One‑command setup",highlightLines:[10,18,25]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-6 rounded-xl mt-4",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3",children:"🕒 Cron Entry Example"}),e.jsx("pre",{className:"bg-gray-900 light:bg-gray-200 p-4 rounded text-sm overflow-x-auto",children:`# Run backup every day at 2:30 AM
30 2 * * * /usr/local/bin/backup_project.sh -c /etc/backup_config.conf -v >> /var/log/backup_cron.log 2>&1`}),e.jsxs("p",{className:"mt-4 text-gray-300 light:text-gray-700",children:["The installer script adds this line automatically using ",e.jsx("code",{children:"crontab"})," commands."]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Pitfalls Specific to Backup Scripts"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Never tested restore – a backup is only as good as its last recovery.","❌ Hard‑coded paths – script breaks when moved to another machine.","❌ No logging – you don't know if it ran or failed.","❌ Ignoring `rsync` exit codes – partial transfers can look successful.","❌ Retention without sanity check – accidentally deleting whole backup tree.","❌ Running as root unnecessarily – use least privilege.","❌ No locking – concurrent runs corrupt backups.","❌ Backing up open files inconsistently – consider filesystem snapshots or notify applications."].map((t,i)=>e.jsx("div",{className:s("p-5 rounded-lg border border-red-800 light:border-red-300","bg-red-900/20 light:bg-red-50","hover:bg-red-900/30 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-lg",children:t})},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Backup Script Best Practices"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["📦 Use timestamped backup folders (YYYY-MM-DD_HHMMSS).","🔗 Use `rsync --link-dest` for space‑efficient snapshots.","📜 Log everything: start, end, bytes transferred, errors.","🧪 Provide a `--dry-run` option to preview changes.","🔐 Secure the config file – readable only by the backup user.","🔄 Test rotation with `--dry-run` before enabling.","📉 Monitor backup age – alert if last backup > 48h old.","💾 Store backups on a separate device or network location.","📋 Document restore procedure – step by step."].map((t,i)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:t})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips from the Field"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"3‑2‑1 Rule:"})," At least ",e.jsx("strong",{children:"3"})," copies, on ",e.jsx("strong",{children:"2"})," different media, with ",e.jsx("strong",{children:"1"})," off‑site. Your script is one piece; ensure off‑site replication (e.g., rsync to a remote server)."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Backup metadata:"})," Save permissions, ownership, extended attributes.",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:"rsync -aAX"})," does this."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Verify backups automatically:"})," After backup, run a quick check – e.g., count files, or restore a small test file and compare checksum."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Monitor with Nagios/Icinga:"})," Expose backup age via a text file or script exit code."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Atomic rotation:"})," Use `mv` to replace the “latest” symlink after successful backup, then delete old snapshots. Prevents window where no backup exists."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💭"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"backup_project.sh"}),", the ",e.jsx("code",{children:"rotate_backups"})," function uses",e.jsx("code",{children:'find "$BACKUP_DEST" -maxdepth 1 -type d -name "????-??-??_*"'}),". Why is this pattern safer than ",e.jsx("code",{children:'-name "*"'}),"? What happens if someone manually creates a folder that doesn't match the timestamp pattern?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try changing the retention policy from 7 days to 0 and run with ",e.jsx("code",{children:"--dry-run"}),". Would you be comfortable enabling it? This is why we always test rotation first."]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“I still remember 1998 – we backed up floppy disks manually. Now ",e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," in",e.jsx("span",{className:"italic",children:" Shyamnagar"})," writes a script that protects terabytes of research data. This project isn't about backup; it's about engineering discipline. Test every failure mode. Simulate disk full. Simulate interrupted network. Then you’ll sleep peacefully.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#3-2-1"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#TestRestore"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#Idempotent"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Project Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-blue-400",children:[e.jsx("li",{children:"Configurable source directories and destination."}),e.jsx("li",{children:"Retention policy with safe deletion logic."}),e.jsx("li",{children:"Verbose/logging options."}),e.jsx("li",{children:"Dry‑run mode to preview changes."}),e.jsx("li",{children:"Error handling and trap for cleanup."}),e.jsx("li",{children:"Idempotent – safe to run multiple times."}),e.jsx("li",{children:"Installation script that sets up directories and cron."}),e.jsx("li",{children:"Documentation (in‑code comments and usage)."}),e.jsx("li",{children:"Tested restore procedure exists."})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Common shell scripting mistakes and best practices – Topic33"})})]})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),k=`#!/bin/bash
# mistakes_demo.sh – A script full of classic beginner errors
# DO NOT USE THIS AS A TEMPLATE!

# 1. Unquoted variable
dir=/tmp/my folder
mkdir $dir          # Breaks – tries to create /tmp/my and folder

# 2. Using [ ] with > inside
count=5
if [ $count > 3 ]; then   # > is output redirection, creates file named "3"
    echo "count > 3"
fi

# 3. Parsing ls
for file in $(ls *.txt); do
    echo "Processing $file"   # Fails if filenames contain spaces
done

# 4. Backticks and missing error handling
output=\`grep root /etc/passwd\`
echo "Found: $output"        # No check if grep succeeded

# 5. Forgetting to exit on error
cd /nonexistent
rm -rf *                    # If cd fails, this runs in current directory!

echo "Done"`,v=`#!/bin/bash
# corrected_demo.sh – Professional rewrite of mistakes_demo.sh
set -euo pipefail
IFS=$'\\n\\t'

# 1. Quoted variable – space handled correctly
dir="/tmp/my folder"
mkdir -p "$dir" || { echo "Failed to create $dir" >&2; exit 1; }

# 2. Correct numeric comparison
count=5
if [[ $count -gt 3 ]]; then
    echo "count > 3"
fi

# 3. Use glob directly – no parsing ls
for file in *.txt; do
    # Check if file exists (when no match, glob returns literal '*.txt')
    [[ -f "$file" ]] || continue
    echo "Processing $file"
done

# 4. Command substitution with $() and error check
if output=$(grep root /etc/passwd); then
    echo "Found: $output"
else
    echo "root not found" >&2
fi

# 5. Ensure directory exists before operating
cd /nonexistent 2>/dev/null || { echo "Directory missing" >&2; exit 1; }
rm -rf *

echo "Done"`,_=`#!/bin/bash
# pitfall_array.sh – Demonstrates word splitting and globbing

# Create some test files
touch "a b.txt" "*.txt" "c.txt"

echo "--- WRONG: Unquoted expansion of glob ---"
# WRONG: Unquoted expansion – * is expanded by the shell
files=(*.txt)
for f in \${files[@]}; do   # <-- missing quotes!
    echo "File: $f"
done

echo -e "\\n--- RIGHT: Quoted array expansion ---"
# RIGHT: Quotes preserve each element
for f in "\${files[@]}"; do
    echo "File: $f"
done

# Clean up
rm -f "a b.txt" "*.txt" "c.txt"`,w=`#!/bin/bash
# defensive_template.sh – A robust starting point for any new script
# Usage: ./defensive_template.sh [options]

set -euo pipefail
IFS=$'\\n\\t'

# ---------- Global settings ----------
VERSION="1.0.0"
VERBOSE=0

# ---------- Functions ----------
usage() {
    cat <<EOF
Usage: $0 [OPTIONS]

Options:
  -v         Verbose output
  --version  Show version
  -h, --help Show this help
EOF
    exit 0
}

log_info() {
    echo "[INFO] $*"
}

log_error() {
    echo "[ERROR] $*" >&2
}

die() {
    log_error "$*"
    exit 1
}

cleanup() {
    # Remove temporary files, etc.
    if [[ -n "\${TMPFILE:-}" && -f "$TMPFILE" ]]; then
        rm -f "$TMPFILE"
        log_info "Cleaned up temporary file"
    fi
}

# ---------- Parse arguments ----------
while [[ $# -gt 0 ]]; do
    case "$1" in
        -v) VERBOSE=1 ;;
        --version) echo "Version: $VERSION"; exit 0 ;;
        -h|--help) usage ;;
        --) shift; break ;;
        -*)
            die "Unknown option: $1"
            ;;
        *) break ;;
    esac
    shift
done

# ---------- Set trap ----------
trap cleanup EXIT INT TERM

# ---------- Main ----------
log_info "Starting script..."

# Example: safe temporary file
TMPFILE=$(mktemp)
echo "Temporary data" > "$TMPFILE"

# Your script logic here
log_info "Done."
exit 0`,S=`#!/bin/bash
# shellcheck_example.sh – This script triggers common ShellCheck warnings

# SC2086: unquoted variable
name="Alice"
echo Hello $name

# SC2002: useless cat
cat file.txt | grep "error"

# SC2162: read without -r
echo "Enter path:" 
read path

# SC2046: unquoted $(...)
rm -f $(find /tmp -name "*.tmp")

# SC2068: missing quotes in array expansion
arr=("one" "two three")
for i in \${arr[@]}; do
    echo $i
done

# SC2155: export + assignment in same line
export MESSAGE=$(date)

# To see warnings: shellcheck shellcheck_example.sh`,$=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        @keyframes checkmark {
          0% { stroke-dashoffset: 20; }
          100% { stroke-dashoffset: 0; }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:["⚠️ Common Shell Scripting Mistakes",e.jsx("br",{}),"& ",e.jsx("span",{className:"text-green-400",children:"Best Practices"})]}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["What every student in ",e.jsx("span",{className:"text-blue-400",children:"Barrackpore"}),","," ",e.jsx("span",{className:"text-blue-400",children:"Shyamnagar"}),", and every production server wishes they knew from day one."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"380",height:"140",viewBox:"0 0 380 140",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"From broken script (red cross) to robust script (green check)",children:[e.jsxs("g",{transform:"translate(20, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"50",rx:"8",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"2"}),e.jsx("text",{x:"18",y:"32",fontSize:"14",fill:"#fee2e2",children:"script.sh"}),e.jsx("line",{x1:"10",y1:"10",x2:"30",y2:"30",stroke:"#ef4444",strokeWidth:"3"}),e.jsx("line",{x1:"30",y1:"10",x2:"10",y2:"30",stroke:"#ef4444",strokeWidth:"3"}),e.jsx("animate",{attributeName:"opacity",values:"1;0.7;1",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("line",{x1:"100",y1:"65",x2:"140",y2:"65",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrow)"}),e.jsxs("g",{transform:"translate(160, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"70",height:"50",rx:"8",fill:"#14532d",stroke:"#4ade80",strokeWidth:"2"}),e.jsx("text",{x:"18",y:"32",fontSize:"14",fill:"#dcfce7",children:"script.sh"}),e.jsx("polyline",{points:"10,25 20,35 35,15",stroke:"#4ade80",strokeWidth:"3",fill:"none",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"20;0",dur:"0.5s",fill:"freeze",begin:"mouseover"})})]}),e.jsx("path",{d:"M195 25 L210 18 L225 25 L225 50 Q210 70 195 50 Z",fill:"none",stroke:"#4ade80",strokeWidth:"1.5",strokeDasharray:"5 3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;20;0",dur:"3s",repeatCount:"indefinite"})}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"10",refX:"9",refY:"5",orient:"auto",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 Z",fill:"#f59e0b"})})}),e.jsxs("g",{transform:"translate(280, 70)",children:[e.jsx("text",{x:"0",y:"0",fontSize:"20",fill:"#d1d5db",children:"🔍"}),e.jsx("text",{x:"30",y:"6",fontSize:"12",fill:"#9ca3af",children:"ShellCheck"})]})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-gray-600 pb-3 inline-block",children:"🧠 Why Even Good Programmers Write Buggy Shell Scripts"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["Shell is ",e.jsx("span",{className:"text-amber-400",children:"glue code"})," – it often grows organically. Unlike compiled languages, there is no compiler to catch type errors or unset variables."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," once spent two hours debugging a backup script that failed silently – a single unquoted ",e.jsx("code",{children:"$BACKUP_DIR"})," with a space in the path caused ",e.jsx("code",{children:"rm -rf"})," to delete the wrong folder."]}),e.jsx("p",{children:"Most mistakes fall into a few well‑understood categories. Recognise them, and you’ll write scripts that survive in production."})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-gray-700","hover:shadow-[0_0_15px_rgba(156,163,175,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📊"})," Top 5 Mistake Categories"]}),e.jsxs("ol",{className:"list-decimal list-inside space-y-2",children:[e.jsx("li",{children:"Quoting / word splitting / globbing"}),e.jsx("li",{children:"Ignoring exit codes"}),e.jsx("li",{children:"Assuming input is safe (no validation)"}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"[ ]"})," vs ",e.jsx("code",{children:"[[ ]]"})," incorrectly"]}),e.jsxs("li",{children:["Parsing ",e.jsx("code",{children:"ls"})," / using ",e.jsx("code",{children:"for i in $(...)"})]})]})]})]})]}),e.jsxs("section",{className:"space-y-12",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"🔁 Before & After: A Real‑World Example"}),e.jsx(n,{fileModule:k,title:"💥 mistakes_demo.sh – What NOT to do",highlightLines:[3,6,9,12,15]}),e.jsx(n,{fileModule:v,title:"✅ corrected_demo.sh – Professional rewrite",highlightLines:[2,8,12,18,24]}),e.jsx("div",{className:"bg-blue-900/20 light:bg-blue-50 p-6 rounded-xl border border-blue-700 mt-4",children:e.jsxs("p",{className:"text-lg flex gap-3",children:[e.jsx("span",{className:"text-2xl",children:"🔍"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Observe carefully:"})," In the fixed version, every variable expansion is quoted,",e.jsx("code",{children:"[[ ... ]]"})," replaces ",e.jsx("code",{children:"[ ... ]"}),", and ",e.jsx("code",{children:"find"})," replaces the",e.jsx("code",{children:"ls"})," parsing nightmare."]})]})})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧨 The Silent Killer: Word Splitting & Pathname Expansion"}),e.jsx(n,{fileModule:_,title:"📁 pitfall_array.sh – When unquoted variables explode",highlightLines:[5,9,13]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mt-4",children:[e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-5 rounded-lg",children:[e.jsx("span",{className:"font-bold text-red-400",children:"❌ Unquoted"}),e.jsx("pre",{className:"mt-2 text-sm bg-gray-900 light:bg-gray-200 p-2 rounded",children:"files=$(ls); for f in $files; do ..."}),e.jsx("p",{className:"mt-2",children:"Breaks on spaces, newlines, glob characters (*)."})]}),e.jsxs("div",{className:"bg-gray-800 light:bg-gray-100 p-5 rounded-lg",children:[e.jsx("span",{className:"font-bold text-green-400",children:"✅ Quoted + array"}),e.jsx("pre",{className:"mt-2 text-sm bg-gray-900 light:bg-gray-200 p-2 rounded",children:'files=(*); for f in "${{files[@]}}"; do ...'}),e.jsx("p",{className:"mt-2",children:"Handles any filename correctly (bash). For POSIX: use `while IFS= read -r`."})]})]})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"🛡️ A Bulletproof Script Template"}),e.jsx(n,{fileModule:w,title:"📄 defensive_template.sh – Start every new script with this",highlightLines:[2,5,8,18,28]}),e.jsx("p",{className:"text-lg leading-relaxed",children:"This template incorporates everything we've learned: strict mode, help function, argument parsing, logging, temporary files, and signal cleanup. Copy it, rename it, and you'll never forget the basics again."})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-3 inline-block",children:"🔬 ShellCheck: Your Tireless Code Reviewer"}),e.jsx(n,{fileModule:S,title:"🧪 shellcheck_example.sh – Script that triggers ShellCheck warnings",highlightLines:[3,5,7]}),e.jsx("div",{className:"bg-purple-900/20 light:bg-purple-50 p-6 rounded-xl border border-purple-700",children:e.jsxs("p",{className:"text-lg",children:[e.jsx("span",{className:"font-bold text-purple-400",children:"Install ShellCheck"})," –",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-3 py-1 mx-2 rounded",children:"sudo apt install shellcheck"})," or",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-3 py-1 rounded",children:"brew install shellcheck"}),". Then run ",e.jsx("code",{children:"shellcheck your_script.sh"}),". It catches 80% of the mistakes we just discussed."]})})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"📋 The Master List of Shell Scripting Mistakes"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-base",children:[{mistake:"Unquoted variable expansion",consequence:"Word splitting, globbing, silent errors"},{mistake:"Using `[ ]` instead of `[[ ]]` (in bash)",consequence:"Broken comparisons, need for escaping"},{mistake:"Parsing `ls`",consequence:"Fails on special characters; use globs or `find`"},{mistake:"Not checking exit codes",consequence:"Script continues after failure, corrupts state"},{mistake:"Missing `set -e` / `set -u`",consequence:"Continues on error, uses unset variables"},{mistake:"Forgetting `local` in functions",consequence:"Variables leak, cause side effects"},{mistake:"Using backticks instead of `$()`",consequence:"Nesting issues, readability"},{mistake:"`cat file | grep` (useless use of cat)",consequence:"Unnecessary process; use `< file grep`"},{mistake:"Not quoting `$@` / `$*`",consequence:"Arguments with spaces break"},{mistake:"Hard‑coding paths",consequence:"Script not portable; use config or relative"},{mistake:"No input validation",consequence:"Security risks, unexpected behavior"},{mistake:"Using `echo` with arbitrary data",consequence:"Options like `-n` may be interpreted; use `printf`"},{mistake:"Not using `--` to separate options from arguments",consequence:"Filenames starting with `-` cause trouble"},{mistake:"Assuming `IFS` is default",consequence:"Modified IFS can break loops and expansions"},{mistake:"No `trap` for temporary files",consequence:"Leftover files on interruption"}].map((t,i)=>e.jsxs("div",{className:s("p-4 rounded-lg border border-red-800 light:border-red-300","bg-red-900/10 light:bg-red-50","hover:bg-red-900/20 light:hover:bg-red-100 transition-colors"),children:[e.jsxs("div",{className:"font-bold text-red-400 light:text-red-700",children:["⚠️ ",t.mistake]}),e.jsx("div",{className:"text-sm text-gray-300 light:text-gray-700 mt-1",children:t.consequence})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ Best Practices – The Short Version"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:["Always use `#!/bin/bash` (or `#!/bin/sh` with caution)","Start with `set -euo pipefail` and `IFS=$'\\n\\t'`",'Quote every variable expansion: `"$var"`, `"$(cmd)"`',"Use `[[ ]]` for tests in bash (fewer surprises)","Prefer `$()` over backticks","Use `for file in *.txt; do` – never parse `ls`","Always check exit status of critical commands","Make functions self‑contained with `local`","Validate all external input","Provide `--help` and usage message","Use `trap` to clean up temporary resources","Run `shellcheck` – treat warnings as errors","Version control your scripts (Git!)"].map((t,i)=>e.jsxs("div",{className:"flex items-start gap-3 p-2 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:t})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Advanced Wisdom"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Fail early, fail loudly."})," A silent error is worse than a crash. Use ",e.jsx("code",{children:"set -e"})," and check return codes explicitly when you expect failure."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Never trust filenames."})," They can contain spaces, newlines, control characters, and leading dashes. Always quote, and use ",e.jsx("code",{children:"--"})," to separate options from arguments:",e.jsx("code",{className:"block mt-2 bg-gray-800 light:bg-gray-200 p-2 rounded",children:'rm -- "$filename"'})]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `read -r`"})," unless you explicitly want backslash interpretation. Almost always you don't."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Prefer `printf` over `echo`"})," – its behavior is consistent across shells."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Know when to stop shell scripting."})," If your script grows beyond 500 lines, has complex data structures, or requires performance, consider Python or Go."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Try changing this…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"pitfall_array.sh"}),", remove the quotes around ",e.jsx("code",{children:'"${files[@]}"'}),". Create a file named ",e.jsx("code",{children:"*"})," (asterisk) in the directory and run the script again. What happens? This is why quoting is non‑negotiable."]}),e.jsx("p",{className:"text-md text-gray-300 light:text-gray-700",children:"Think about: what other filenames could break an unquoted loop?"})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“Over ",e.jsxs("span",{className:"font-semibold",children:[r," years"]}),", I’ve reviewed thousands of student scripts. ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"})," once lost a term project because he forgot to quote ",e.jsx("code",{children:"$FILE"})," – it contained a backspace character.",e.jsx("span",{className:"text-blue-400",children:"Abhronila"})," now keeps a printed checklist of these mistakes next to her monitor in ",e.jsx("span",{className:"italic",children:"Shyamnagar"}),". Print this page. Memorise it. Your future self will thank you.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#QuoteAllTheThings"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#ShellCheck"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#FailEarly"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Pre‑commit Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-green-400",children:[e.jsx("li",{children:"Shebang correct?"}),e.jsxs("li",{children:[e.jsx("code",{children:"set -euo pipefail"})," (or POSIX equivalent) present?"]}),e.jsx("li",{children:"All variable expansions quoted?"}),e.jsxs("li",{children:[e.jsx("code",{children:"[[ ]]"})," used instead of ",e.jsx("code",{children:"[ ]"})," (bash scripts)?"]}),e.jsxs("li",{children:["No parsing of ",e.jsx("code",{children:"ls"})," – using globs or ",e.jsx("code",{children:"find"}),"?"]}),e.jsx("li",{children:"Exit codes checked after important commands?"}),e.jsx("li",{children:"Input validated?"}),e.jsxs("li",{children:["Temporary files use ",e.jsx("code",{children:"mktemp"})," + ",e.jsx("code",{children:"trap"}),"?"]}),e.jsxs("li",{children:[e.jsx("code",{children:"shellcheck"})," reports 0 warnings?"]}),e.jsx("li",{children:"Tested with filenames containing spaces and glob characters?"})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Practical Examples and Reference Scripts – Topic34"})})]})]})},A=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),E=`#!/bin/bash
# find_duplicates.sh – Recursively find duplicate files by MD5 checksum
# Usage: ./find_duplicates.sh [directory]
# Example: ./find_duplicates.sh ~/Photos

set -euo pipefail
IFS=$'\\n\\t'

SEARCH_DIR="\${1:-.}"

if [[ ! -d "$SEARCH_DIR" ]]; then
    echo "Error: '$SEARCH_DIR' is not a directory." >&2
    exit 1
fi

declare -A hash_map

find "$SEARCH_DIR" -type f -print0 | while IFS= read -r -d '' file; do
    # Compute MD5 hash
    hash=$(md5sum "$file" | awk '{print $1}')
    
    if [[ -n "\${hash_map[$hash]:-}" ]]; then
        echo "Duplicate:"
        echo "  \${hash_map[$hash]}"
        echo "  $file"
        echo "---"
    else
        hash_map["$hash"]="$file"
    fi
done

exit 0`,I=`#!/bin/bash
# disk_usage_alert.sh – Check disk usage and send alert if above threshold
# Usage: ./disk_usage_alert.sh [threshold%] [email]
# Example (cron): 0 8 * * * /usr/local/bin/disk_usage_alert.sh 80 admin@example.com

set -euo pipefail
IFS=$'\\n\\t'

THRESHOLD="\${1:-80}"
EMAIL="\${2:-root}"

# Temporary file for message
TMPFILE=$(mktemp)
trap 'rm -f "$TMPFILE"' EXIT

# Check each mounted filesystem (skip pseudo, tmpfs)
df -P | awk 'NR>1 && $1 !~ /^(tmpfs|devtmpfs|none)/ {print $5 " " $6}' | while read -r line; do
    usage=$(echo "$line" | awk '{print $1}' | sed 's/%//')
    mount=$(echo "$line" | awk '{print $2}')
    
    if [[ $usage -gt $THRESHOLD ]]; then
        echo "⚠️  ALERT: $mount is \${usage}% full (threshold: \${THRESHOLD}%)" >> "$TMPFILE"
    fi
done

# Send email if any alerts
if [[ -s "$TMPFILE" ]]; then
    {
        echo "Disk Usage Alert on $(hostname) at $(date)"
        echo ""
        cat "$TMPFILE"
    } | mail -s "Disk Space Alert" "$EMAIL"
fi

exit 0`,R=`#!/bin/sh
# csv_parser.sh – Simple CSV reader (POSIX sh)
# Usage: ./csv_parser.sh file.csv
# Reads CSV and prints each field in brackets

if [ $# -ne 1 ]; then
    echo "Usage: $0 file.csv" >&2
    exit 1
fi

FILE="$1"
[ -f "$FILE" ] || { echo "File not found: $FILE" >&2; exit 1; }

while IFS= read -r line; do
    # Skip empty lines
    [ -z "$line" ] && continue
    
    # Set IFS to comma temporarily
    OLDIFS="$IFS"
    IFS=','
    # Read fields into positional parameters
    set -- $line
    IFS="$OLDIFS"
    
    echo "--- Line ---"
    i=1
    for field; do
        echo "Field $i: [$field]"
        i=$((i + 1))
    done
done < "$FILE"

exit 0`,T=`#!/bin/bash
# batch_rename.sh – Rename files using sed pattern
# Usage: ./batch_rename.sh 's/old/new/' [--dry-run]
# Example: ./batch_rename.sh 's/ /_/g'   # replace spaces with underscores

set -euo pipefail

PATTERN="\${1:-}"
DRY_RUN=0

if [[ -z "$PATTERN" ]]; then
    echo "Usage: $0 's/old/new/' [--dry-run]" >&2
    exit 1
fi

shift
[[ "\${1:-}" == "--dry-run" ]] && DRY_RUN=1

for file in *; do
    # Skip if not a regular file (or you can remove this check)
    [[ -f "$file" ]] || continue
    
    newname=$(echo "$file" | sed "$PATTERN")
    
    if [[ "$file" != "$newname" ]]; then
        if [[ -e "$newname" ]]; then
            echo "⚠️  Skipping: $newname already exists" >&2
            continue
        fi
        
        if [[ $DRY_RUN -eq 1 ]]; then
            echo "[DRY RUN] mv '$file' '$newname'"
        else
            mv "$file" "$newname"
            echo "Renamed: '$file' -> '$newname'"
        fi
    fi
done

exit 0`,C=`#!/bin/bash
# website_checker.sh – Check HTTP status of a URL
# Usage: ./website_checker.sh <URL> [expected_status]
# Example: ./website_checker.sh https://example.com 200

set -euo pipefail

URL="\${1:-}"
EXPECTED="\${2:-200}"

if [[ -z "$URL" ]]; then
    echo "Usage: $0 <URL> [expected_status]" >&2
    exit 1
fi

# Check if curl is available
if ! command -v curl >/dev/null 2>&1; then
    echo "Error: curl is not installed." >&2
    exit 1
fi

# Get HTTP status code (follow redirects)
status=$(curl -L -s -o /dev/null -w "%{http_code}" "$URL")

if [[ "$status" == "$EXPECTED" ]]; then
    echo "✅ $URL is OK (status $status)"
    exit 0
else
    echo "❌ $URL returned $status (expected $EXPECTED)" >&2
    exit 1
fi`,P=()=>{const r=new Date().getFullYear()-1998;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes cardGlow {
          0% { box-shadow: 0 0 0px rgba(59,130,246,0.3); }
          50% { box-shadow: 0 0 15px rgba(59,130,246,0.6); }
          100% { box-shadow: 0 0 0px rgba(59,130,246,0.3); }
        }
      `}),e.jsxs("div",{className:s("max-w-7xl mx-auto px-4 py-12 space-y-16","bg-gray-900 text-gray-100","light:bg-white light:text-gray-900"),children:[e.jsxs("header",{className:s("text-center space-y-4","motion-safe:animate-[fadeSlideUp_0.6s_ease-out]"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold leading-tight",children:"📚 Practical Examples & Reference Scripts"}),e.jsxs("p",{className:"text-xl md:text-2xl text-gray-300 light:text-gray-700 max-w-3xl mx-auto leading-relaxed",children:["A living toolbox – patterns that solve real problems, from",e.jsx("span",{className:"text-blue-400",children:" Barrackpore"})," classrooms to",e.jsx("span",{className:"text-blue-400",children:" Naihati"})," server rooms. Adapt, reuse, and master."]}),e.jsx("div",{className:"flex justify-center pt-6",children:e.jsxs("svg",{width:"240",height:"120",viewBox:"0 0 240 120",className:"drop-shadow-xl hover:scale-[1.02] transition-transform duration-300","aria-label":"Toolbox with script icons",children:[e.jsx("rect",{x:"40",y:"40",width:"160",height:"60",rx:"10",fill:"#312e81",stroke:"#a78bfa",strokeWidth:"2"}),e.jsx("rect",{x:"70",y:"20",width:"100",height:"25",rx:"8",fill:"#1e293b",stroke:"#a78bfa",strokeWidth:"1.5"}),e.jsx("text",{x:"98",y:"42",fontSize:"14",fill:"#e0e7ff",children:"scripts"}),e.jsxs("g",{transform:"translate(60, 70)",children:[e.jsx("rect",{x:"0",y:"0",width:"25",height:"8",rx:"2",fill:"#60a5fa"}),e.jsx("rect",{x:"8",y:"-12",width:"10",height:"12",rx:"2",fill:"#60a5fa"}),e.jsx("animateTransform",{attributeName:"transform",type:"rotate",values:"0 12 0; 10 12 0; 0 12 0",dur:"2s",repeatCount:"indefinite",begin:"mouseover"})]}),e.jsxs("g",{transform:"translate(120, 70)",children:[e.jsx("circle",{cx:"12",cy:"12",r:"8",fill:"none",stroke:"#34d399",strokeWidth:"2"}),e.jsx("path",{d:"M12 6 L12 12 L16 16",stroke:"#34d399",strokeWidth:"2",fill:"none"})]}),e.jsxs("g",{transform:"translate(170, 70)",children:[e.jsx("rect",{x:"0",y:"4",width:"20",height:"4",rx:"2",fill:"#f59e0b"}),e.jsx("rect",{x:"6",y:"0",width:"8",height:"8",rx:"1",fill:"#f59e0b"})]})]})})]}),e.jsxs("section",{className:"space-y-6 motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-blue-800 light:border-blue-300 pb-3 inline-block",children:"🧩 Patterns, Not Copy‑Paste"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-10",children:[e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["These scripts are ",e.jsx("span",{className:"text-amber-400",children:"teaching tools"}),", not final products. Each demonstrates a common task and embodies the defensive, portable practices we’ve covered."]}),e.jsxs("p",{children:[e.jsx("span",{className:"text-blue-400",children:"Swadeep"})," used the CSV parser to analyse exam scores.",e.jsx("span",{className:"text-blue-400",children:" Abhronila"})," adapted the disk monitor for her Raspberry Pi in ",e.jsx("span",{className:"italic",children:"Ichapur"}),". The patterns are yours to modify."]})]}),e.jsxs("div",{className:s("p-6 rounded-xl bg-gray-800 light:bg-gray-100 border border-blue-700","hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] transition-shadow"),children:[e.jsxs("h3",{className:"text-xl font-bold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"🔑"})," What Makes a Good Reference Script?"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsx("li",{children:"Clear, single responsibility"}),e.jsx("li",{children:"Self‑documenting code"}),e.jsx("li",{children:"Error handling & usage message"}),e.jsx("li",{children:"Works on both Bash and POSIX sh (where possible)"}),e.jsx("li",{children:"Easy to adapt"})]})]})]})]}),e.jsxs("section",{className:"space-y-16",children:[e.jsxs("article",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-purple-800 light:border-purple-300 pb-2 inline-block",children:"🗂️ 1. Find Duplicate Files (by checksum)"}),e.jsx(n,{fileModule:E,title:"find_duplicates.sh – Recursively find duplicate files using MD5",highlightLines:[6,15,22]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Use case:"})," Clean up duplicate photos, documents"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Key technique:"})," `md5sum`, associative array (bash)"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Pitfall:"})," Large files – checksum takes time. Add progress."]})]})]}),e.jsxs("article",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-2 inline-block",children:"💾 2. Disk Usage Alert (threshold + email)"}),e.jsx(n,{fileModule:I,title:"disk_usage_alert.sh – Check mount points and send alert if usage > THRESHOLD",highlightLines:[8,15,24]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Use case:"})," Cron job to monitor server disk space"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Key technique:"})," `df -P`, `awk`, `mail`"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Pitfall:"})," `df` output format varies; `-P` helps."]})]})]}),e.jsxs("article",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-2 inline-block",children:"📊 3. CSV Parser (Simple, POSIX‑friendly)"}),e.jsx(n,{fileModule:R,title:"csv_parser.sh – Read CSV line by line, extract fields",highlightLines:[5,12,18]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Use case:"})," Process exported spreadsheets, logs"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Key technique:"})," `IFS=,`, `read -r`, quotes handling (basic)"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Pitfall:"})," Doesn’t handle quoted commas; for robust CSV use a real parser."]})]})]}),e.jsxs("article",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-2 inline-block",children:"✏️ 4. Batch Rename (pattern substitution)"}),e.jsx(n,{fileModule:T,title:"batch_rename.sh – Rename files using sed pattern",highlightLines:[6,10,15]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Use case:"})," Convert spaces to underscores, change extensions"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Key technique:"})," Parameter expansion, `sed`, dry‑run option"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Pitfall:"})," Overwriting existing files – use `-n` (no clobber)."]})]})]}),e.jsxs("article",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-indigo-800 light:border-indigo-300 pb-2 inline-block",children:"🌐 5. Website Availability Checker"}),e.jsx(n,{fileModule:C,title:"website_checker.sh – Check HTTP status with curl",highlightLines:[7,14,20]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-gray-800 light:bg-gray-100 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Use case:"})," Monitor uptime, notify on failure"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Key technique:"})," `curl -I`, `grep -q`, `mail`"]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-bold",children:"🔹 Pitfall:"})," Redirects – follow with `-L`."]})]})]})]}),e.jsxs("section",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-red-800 light:border-red-300 pb-3 inline-block",children:"⚠️ Pitfalls When Reusing Examples"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["❌ Using the script verbatim without understanding the environment.","❌ Forgetting to make scripts executable (`chmod +x`).","❌ Hard‑coded paths that don't exist on your system.","❌ Missing dependencies (md5sum, curl, mail).","❌ Running untested scripts with `sudo` – always dry‑run first.","❌ Not adjusting thresholds (disk usage, timeouts) to your needs."].map((t,i)=>e.jsx("div",{className:s("p-5 rounded-lg border border-red-800 light:border-red-300","bg-red-900/20 light:bg-red-50","hover:bg-red-900/30 light:hover:bg-red-100 transition-colors"),children:e.jsx("span",{className:"text-lg",children:t})},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-green-800 light:border-green-300 pb-3 inline-block",children:"✅ How to Maintain Your Own Script Library"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:["📚 Organise by category: system, network, file, etc.","📝 Include a header comment describing purpose, usage, dependencies.","🔖 Version control your collection (Git).","🧪 Write a small test harness for each script.","🔗 Symlink scripts into ~/.local/bin for easy access.","📦 Use configuration files, not hard‑coded values.","🔄 Refactor common functions into a shared library.","📆 Review and update scripts periodically."].map((t,i)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 rounded hover:bg-gray-800 light:hover:bg-gray-100",children:[e.jsx("span",{className:"text-green-400 light:text-green-600 text-xl",children:"✓"}),e.jsx("span",{children:t})]},i))})]}),e.jsxs("section",{className:"space-y-6",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b border-yellow-800 light:border-yellow-300 pb-3 inline-block",children:"🧠 Pro Tips – From Reference to Production"}),e.jsxs("div",{className:"space-y-4 text-lg leading-relaxed",children:[e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Add a `--dry-run` flag to every destructive script."})," It prevents disasters and builds trust. All renaming/deleting scripts here include one."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Use `mktemp` for temporary files."})," Even in small scripts, it’s a good habit. See the disk usage script for an example."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Make scripts idempotent."})," Running them twice should be safe. The duplicate finder is read‑only; the batch renamer refuses to overwrite."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Document exit codes."})," Users rely on them. A comment like",e.jsx("code",{className:"bg-gray-800 light:bg-gray-200 px-2 py-1 rounded",children:"# Exit: 0 if OK, 1 if no files, 2 on error"})," helps."]}),e.jsxs("p",{children:["🔹 ",e.jsx("strong",{children:"Provide a `--version` flag."})," When you improve a script, bump the version. Your colleagues will know they have the latest."]})]})]}),e.jsxs("section",{className:s("p-8 rounded-2xl bg-indigo-900/20 light:bg-indigo-50 border border-indigo-700","flex flex-col md:flex-row gap-6 items-start"),children:[e.jsx("span",{className:"text-5xl",children:"💡"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Observe carefully…"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In ",e.jsx("code",{children:"find_duplicates.sh"}),", we use ",e.jsx("code",{children:"md5sum"})," and store the hash as the key. What happens if two different files have the same hash (collision)? For critical data, would you add a second hash (SHA256) as a safeguard?"]}),e.jsxs("p",{className:"text-md text-gray-300 light:text-gray-700",children:["Try modifying ",e.jsx("code",{children:"batch_rename.sh"})," to replace spaces with underscores. Add a `-r` flag to make it recursive."]})]})]}),e.jsx("section",{className:s("p-8 rounded-2xl bg-amber-900/20 light:bg-amber-50 border border-amber-700","hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-shadow"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-6",children:[e.jsx("span",{className:"text-6xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-2xl font-bold",children:"Teacher's Note"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-lg",children:[e.jsx("p",{children:e.jsx("span",{className:"font-semibold",children:"Sukanta Hui"})}),e.jsx("p",{children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsx("p",{children:"🧰 Programming, RDBMS, OS, Web"}),e.jsxs("p",{children:["⏳ ",r," years (since 1998)"]})]}),e.jsxs("p",{className:"text-lg leading-relaxed mt-4",children:["“I started collecting shell scripts on floppy disks in 1998. Today, ",e.jsx("span",{className:"text-blue-400",children:"Debangshu"}),"has a Git repository with over 100 utilities he and ",e.jsx("span",{className:"text-blue-400",children:"Tuhina"})," share. That collection began with patterns like these. Don’t just copy them – understand why they work, break them, fix them, and make them your own. That’s how mastery begins.”"]}),e.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#BuildYourToolbox"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#PatternsNotCopyPaste"}),e.jsx("span",{className:"bg-amber-800 light:bg-amber-200 px-4 py-2 rounded-full text-sm font-mono",children:"#ScriptRepository"})]})]})]})}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"text-2xl font-bold flex items-center gap-3",children:"✅ Reference Script Checklist"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-3 list-disc list-inside marker:text-blue-400",children:[e.jsx("li",{children:"Header comment with purpose, usage, dependencies"}),e.jsx("li",{children:"Set `-euo pipefail` (bash) or equivalent defensive mode"}),e.jsx("li",{children:"Quote all variable expansions"}),e.jsx("li",{children:"Check command existence (e.g., `command -v curl`)"}),e.jsx("li",{children:"Provide `--help` and usage message"}),e.jsx("li",{children:"Destructive operations have `--dry-run`"}),e.jsx("li",{children:"Error messages go to stderr"}),e.jsx("li",{children:"Exit with non‑zero on failure"}),e.jsx("li",{children:"Tested with edge cases (empty input, spaces, globs)"})]})]}),e.jsx("footer",{className:"text-center pt-12 text-gray-400 light:text-gray-600 text-sm",children:e.jsx("p",{children:"Next: Example Script – User input validation (Topic35)"})})]})]})},M=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"}));export{F as T,D as a,U as b,A as c,M as d};
