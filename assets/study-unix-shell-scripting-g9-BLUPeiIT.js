import{j as e,a9 as a}from"./vendor-react-core-ChRuzK86.js";import{S as s}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const i=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 01: Read and write JSON files
# ----------------------------------------------------------------------
import json

# Sample student data (Tuhina's grades)
grades = {
    "Tuhina": [88, 92, 79],
    "Swadeep": [95, 91, 88],
    "Abhronila": [100, 98, 97]
}

# Write to JSON file
with open('grades.json', 'w') as f:
    json.dump(grades, f, indent=2)
echo "✅ grades.json written"

# Read back and compute average
with open('grades.json') as f:
    data = json.load(f)

for student, scores in data.items():
    avg = sum(scores) / len(scores)
    print(f"{student:10} average: {avg:.2f}")`,n=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 02: Advanced subprocess – capture stdout, stderr, and return code
# ----------------------------------------------------------------------
import subprocess

def run_cmd(cmd):
    """Run shell command, capture output and return code."""
    result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    return {
        'stdout': result.stdout.strip(),
        'stderr': result.stderr.strip(),
        'returncode': result.returncode
    }

# Try a successful command
res = run_cmd('ls -la')
echo "✅ ls success, stdout lines: @(len(res['stdout'].splitlines()))"

# Try a failing command
res = run_cmd('ls /nonexistent')
if res['returncode'] != 0:
    echo "❌ Command failed: @(res['stderr'])"

# Mix with xonsh $( ) – but here we have full Python control.`,l=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 03: Customize the XONSH prompt (requires xonsh session)
# This script is meant to be sourced or run interactively.
# ----------------------------------------------------------------------
# Save current prompt
old_prompt = $PROMPT

# Create a dynamic prompt with git branch, time, and custom colors
$PROMPT = '{hostname} {user} {cwd} {git_branch} {time} > '

# You can also define a function to set prompt conditionally
def git_branch():
    branch = $(git branch --show-current 2>/dev/null).strip()
    return f"[{branch}]" if branch else ""

# To test in current session, source this file:
# source example03.xsh
echo "Prompt updated. Try it in interactive mode."`,o=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 04: Programmatically manage aliases
# ----------------------------------------------------------------------
# Add an alias that uses Python
aliases['weather'] = 'curl wttr.in/Barrackpore?format=3'

# Add an alias as a Python function
def ssh_ichapur(args):
    """Quick ssh to Ichapur server"""
    host = args[0] if args else 'lab.ichapur.edu'
    cmd = f'ssh {host}'
    return $(@(cmd))

aliases['ssh-ich'] = ssh_ichapur

echo "Aliases added:"
echo @(aliases.keys())

# Usage (in interactive mode):
# $ weather
# $ ssh-ich swadeep@server`,d=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 05: Load environment variables from .env file
# ----------------------------------------------------------------------
import os
from pathlib import Path

def load_dotenv(dotenv_path='.env'):
    """Load .env file into environment variables."""
    if not Path(dotenv_path).exists():
        echo "⚠️ .env file not found"
        return
    with open(dotenv_path) as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            key, val = line.split('=', 1)
            os.environ[key] = val
            # Also set in xonsh environment
            __xonsh__.env[key] = val
    echo "✅ Environment variables loaded"

load_dotenv()
echo "DATABASE_URL = @(__xonsh__.env.get('DATABASE_URL', 'not set'))"`,c=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 06: Capture and use exit status of commands
# ----------------------------------------------------------------------
# In XONSH, $? is a special variable representing last command status
echo "Testing exit status:"
ls / > /dev/null
echo "ls / → $?"  # Should be 0

ls /nonexistent 2>/dev/null
echo "ls /nonexistent → $?"  # Should be non-zero

# You can also use Python's subprocess for more control
import subprocess
proc = subprocess.run(['ls', '/nonexistent'], capture_output=True)
print(f"subprocess exit code: {proc.returncode}")

# Conditional execution
if $(which python3 2>/dev/null):
    echo "🐍 Python3 is installed"
else:
    echo "❌ Python3 not found"`,m=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 07: Process files in parallel (using Python's concurrent.futures)
# ----------------------------------------------------------------------
import glob
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

def count_lines(filename):
    """Count lines in a single file."""
    with open(filename, 'r', errors='ignore') as f:
        return filename, sum(1 for _ in f)

# Find all .log files recursively
log_files = glob.glob('**/*.log', recursive=True)

if not log_files:
    echo "No log files found, using .sh files for demo"
    log_files = glob.glob('**/*.sh', recursive=True)[:5]

echo "Processing @(len(log_files)) files in parallel..."

with ThreadPoolExecutor(max_workers=4) as executor:
    results = executor.map(count_lines, log_files)

for fname, lines in results:
    print(f"{fname:30} {lines:6} lines")`,h=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 08: Parse INI configuration files (common in school labs)
# ----------------------------------------------------------------------
import configparser

# Create a sample config
config = configparser.ConfigParser()
config['NETWORK'] = {
    'host': 'lab.ichapur.edu',
    'port': '22',
    'timeout': '30'
}
config['BACKUP'] = {
    'source': '/home/students',
    'destination': '/mnt/backup',
    'schedule': 'daily'
}

with open('lab_config.ini', 'w') as f:
    config.write(f)
echo "✅ lab_config.ini written"

# Read it back
config.read('lab_config.ini')
host = config['NETWORK']['host']
port = config['NETWORK'].getint('port')
timeout = config['NETWORK'].getint('timeout')
echo f"Backup will connect to {host}:{port} (timeout={timeout}s)"`,x=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 09: Fetch data from a REST API using requests
# ----------------------------------------------------------------------
import requests

# Fetch weather for Naihati (free API)
try:
    response = requests.get('https://wttr.in/Naihati?format=%t+%w+%c')
    if response.status_code == 200:
        weather = response.text.strip()
        echo "🌤️ Naihati weather: @(weather)"
    else:
        echo "⚠️ API error: @(response.status_code)"
except Exception as e:
    echo "❌ Failed to fetch weather: @(e)"

# Fetch random joke
try:
    joke = requests.get('https://official-joke-api.appspot.com/random_joke').json()
    echo f"😂 {joke['setup']} – {joke['punchline']}"
except:
    echo "No joke today"`,p=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 10: Simple interactive menu (Python inside XONSH)
# ----------------------------------------------------------------------
import sys

def show_menu():
    print("
=== Student Lab Menu ===")
    print("1. Show current directory")
    print("2. List Python files")
    print("3. Check disk usage")
    print("4. Exit")
    choice = input("Choose (1-4): ")
    return choice

while True:
    choice = show_menu()
    if choice == '1':
        $(pwd)
    elif choice == '2':
        $(ls -la *.py)
    elif choice == '3':
        $(df -h .)
    elif choice == '4':
        echo "Goodbye!"
        break
    else:
        echo "Invalid choice, try again."`,u=new Date().getFullYear(),g=u-1998,f=`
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
`,b=()=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:f}),e.jsxs("div",{className:a("max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8","bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100","transition-colors duration-300"),children:[e.jsxs("div",{className:"space-y-3 mb-10 animate-fadeSlideUp [animation-delay:0ms]",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-700",children:"Topic 45"}),e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-700",children:"XONSH Medium Examples"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",children:["XONSH:"," ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:"10 Intermediate‑Level Scripts"})]}),e.jsxs("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl",children:["You know the basics. Now it's time to integrate XONSH into real‑world workflows: configuration files, API calls, parallel processing, and interactive tools. These ten examples mirror tasks from the labs at",e.jsx("strong",{children:" Barrackpore"})," and ",e.jsx("strong",{children:"Shyamnagar"}),"."]})]}),e.jsxs("section",{className:a("mb-12 p-6 rounded-xl","bg-gray-50 dark:bg-gray-800/50","border border-gray-200 dark:border-gray-700","animate-fadeSlideUp [animation-delay:100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"⚙️"})," Where XONSH outshines pure Bash"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"leading-relaxed",children:["Pure Bash struggles with structured data (JSON, YAML, INI) and parallel execution. XONSH brings Python's entire standard library and ecosystem to your terminal. ",e.jsx("strong",{children:"Abhronila"})," uses Example 07 to process thousands of log files in seconds.",e.jsx("strong",{children:" Debangshu"})," built a lab inventory system with Example 08 + 09."]}),e.jsx("p",{className:"leading-relaxed",children:"The ten scripts on the right are production‑ready snippets you can adapt immediately. Pay special attention to the subprocess and parallel patterns – they save hours."}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded border-l-4 border-indigo-400",children:[e.jsx("span",{className:"font-semibold",children:"🧠 Think like a pro"}),e.jsxs("p",{className:"text-sm mt-1",children:[`XONSH is not just "Bash with Python". It's a hybrid where you choose the best tool for each line. Use shell for simple pipelines, Python for logic. Know when to drop into`," ",e.jsx("code",{children:"subprocess"})," for full control."]})]})]}),e.jsx("div",{className:"flex items-center justify-center p-2 group",children:e.jsxs("svg",{width:"280",height:"160",viewBox:"0 0 280 160",className:"w-full max-w-xs","aria-label":"XONSH intermediate capabilities",children:[e.jsx("rect",{x:"10",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-indigo-800/50 transition-all"}),e.jsx("text",{x:"22",y:"60",fill:"#E5E7EB",fontSize:"10",children:"JSON / API"}),e.jsx("rect",{x:"190",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-amber-800/50 transition-all"}),e.jsx("text",{x:"202",y:"60",fill:"#E5E7EB",fontSize:"10",children:"Parallel"}),e.jsx("path",{d:"M100 60 L180 60",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"d",values:"M100 60 L180 60; M90 60 L190 60; M100 60 L180 60",dur:"3s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"90",y:"100",width:"100",height:"30",rx:"8",fill:"#4F46E5",className:"dark:fill-indigo-600 group-hover:fill-indigo-500 transition-all"}),e.jsx("text",{x:"125",y:"122",fill:"white",fontSize:"12",fontWeight:"bold",children:"XONSH"})]})})]})]}),e.jsxs("section",{className:"space-y-8 mb-12",children:[e.jsx("h2",{className:"text-2xl font-semibold mb-2 animate-fadeSlideUp [animation-delay:200ms]",children:"🧪 Real‑world XONSH patterns"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:250ms]",children:[e.jsx(s,{fileModule:i,title:"01. JSON processing",highlightLines:[12,17]}),e.jsx(s,{fileModule:n,title:"02. Subprocess with capture",highlightLines:[5,16]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:300ms]",children:[e.jsx(s,{fileModule:l,title:"03. Custom prompt",highlightLines:[8,14]}),e.jsx(s,{fileModule:o,title:"04. Dynamic aliases",highlightLines:[6,14]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:350ms]",children:[e.jsx(s,{fileModule:d,title:"05. Load .env file",highlightLines:[7,19]}),e.jsx(s,{fileModule:c,title:"06. Exit status",highlightLines:[4,12]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:400ms]",children:[e.jsx(s,{fileModule:m,title:"07. Parallel processing",highlightLines:[9,19]}),e.jsx(s,{fileModule:h,title:"08. INI config parser",highlightLines:[8,20]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:450ms]",children:[e.jsx(s,{fileModule:x,title:"09. REST API call",highlightLines:[5,14]}),e.jsx(s,{fileModule:p,title:"10. Interactive menu",highlightLines:[10,25]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 italic",children:["💡 Most examples require additional Python packages (requests, configparser is built‑in). Install them with"," ",e.jsx("code",{children:"pip install --user requests"})," if needed."]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-12",children:[e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:500ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"💡"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Pro Tips"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"__xonsh__.env"})," to access and modify environment variables from Python."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Prefer ",e.jsx("code",{children:"subprocess.run()"})," with ",e.jsx("code",{children:"capture_output"}),"when you need both stdout and stderr."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["For long‑running XONSH sessions, store configuration in"," ",e.jsx("code",{children:"~/.xonshrc"})," – same syntax as scripts."]})]})]})]}),e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:600ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Common Pitfalls"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Missing imports"})," – Python modules must be installed in the same environment where XONSH runs."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Subprocess vs $()"})," – ",e.jsx("code",{children:"$(cmd)"})," blocks and returns string; ",e.jsx("code",{children:"subprocess"})," gives more control."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Alias functions"})," receive arguments as list; don't forget to handle ",e.jsx("code",{children:"args[0]"})," safely."]})]})]})]}),e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:700ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"✅"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Best Practices"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Always check ",e.jsx("code",{children:"returncode"})," when calling external commands – don't assume success."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"pathlib"})," for file paths; it's cross‑platform and readable."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Keep interactive features (prompt, aliases) in your xonshrc; keep batch jobs in standalone ",e.jsx("code",{children:".xsh"})," files."]})]})]})]})]}),e.jsxs("section",{className:a("mb-12 p-6 rounded-xl","bg-indigo-50 dark:bg-indigo-900/20","border border-indigo-200 dark:border-indigo-800","animate-fadeSlideUp [animation-delay:800ms]"),children:[e.jsxs("h3",{className:"text-xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📋"})," Mini Checklist – Intermediate XONSH"]}),e.jsx("div",{className:"grid sm:grid-cols-1 gap-3",children:["I can read/write JSON files and manipulate data.","I can capture stdout/stderr and exit codes from external commands.","I have customized my XONSH prompt with git branch.","I have added a Python‑function alias.","I can load environment variables from a .env file.","I can process multiple files in parallel using threads.","I can parse an INI configuration file.","I have made an HTTP request from a shell script.","I can build a simple interactive menu.","I know when to use subprocess vs $( ) vs Python functions."].map((t,r)=>e.jsxs("div",{className:"flex items-start gap-2 text-sm",children:[e.jsx("span",{className:"text-indigo-500 dark:text-indigo-300 mt-0.5",children:"◻️"}),e.jsx("span",{children:t})]},r))})]}),e.jsx("section",{className:a("mb-10 p-6 rounded-xl","bg-amber-50 dark:bg-amber-900/20","border border-amber-200 dark:border-amber-800","hover:shadow-md hover:bg-amber-100/50 dark:hover:bg-amber-900/30","transition-all duration-300","animate-fadeSlideUp [animation-delay:900ms]"),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mb-3",children:[e.jsx("strong",{children:"Sukanta Hui"})," • ",g," years of programming & systems education (since 1998)",e.jsx("br",{}),e.jsx("span",{className:"font-mono text-xs",children:"sukantahui@codernaccotax.co.in • 📱 7003756860"})]}),e.jsxs("p",{className:"leading-relaxed",children:["In the ",e.jsx("strong",{children:"Ichapur"})," lab, students often ask, “Why not just write a Python script?” The answer: because XONSH gives you the shell's interactive feel and seamless command execution while keeping Python's expressive power. Example 07 (parallel log processing) is a favourite – we run it on the lab server and watch CPU usage spike (safely). Remind students that with great power comes responsibility: an accidental ",e.jsx("code",{children:"subprocess.run('rm -rf', shell=True)"})," ","is still dangerous. Always sanitise input!"]})]})]})}),e.jsxs("div",{className:a("text-sm p-5 rounded-lg","bg-gray-100 dark:bg-gray-800/60","border border-gray-300 dark:border-gray-600","animate-fadeSlideUp [animation-delay:1000ms]"),children:[e.jsx("span",{className:"font-semibold block mb-1",children:"🔍 Observe carefully…"}),e.jsxs("p",{children:["In Example 04, the alias function ",e.jsx("code",{children:"ssh_ichapur"})," receives arguments as a list. Try modifying it to accept flags like"," ",e.jsx("code",{children:"-p 2222"}),". How would you pass those to the ssh command?"]}),e.jsxs("p",{className:"mt-2",children:["In Example 07, we used ",e.jsx("code",{children:"ThreadPoolExecutor"}),". What would you change to limit the number of concurrent processes instead of threads?"]})]}),e.jsx("div",{className:"mt-12 pt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 text-center",children:e.jsxs("p",{children:["Next: ",e.jsx("strong",{children:"Topic 46 – XONSH Expert Examples (10 examples)"}),": macros, custom transformers, and embedding XONSH."]})})]})]}),L=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 01: Creating a minimal xontrib (XONSH extension)
# Save as ~/.xonsh/xontrib/hello_world.py
# ----------------------------------------------------------------------
import xonsh.lazyasd as lazy

def _load_xontrib_(xsh, **kwargs):
    """Load the xontrib – adds a new alias and environment variable."""
    xsh.aliases['hello'] = 'echo "Hello from Ichapur lab!"'
    xsh.env['XONTRIB_LOADED'] = 'hello_world'
    print("✅ xontrib 'hello_world' loaded")

# To load it interactively:
# xontrib load hello_world
# hello
# echo $XONTRIB_LOADED
`,j=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 02: Macros – delay execution using @() and macros
# ----------------------------------------------------------------------
from xonsh.macros import Macro

# Define a macro that runs a command only if a condition is true
def run_if(condition, cmd):
    return Macro(f"if {condition}:\\n    $( {cmd} )")

# Create a macro
check = run_if('__xonsh__.env.get("DEBUG")', 'ls -la')

# Later, evaluate it
__xonsh__.env['DEBUG'] = '1'
result = check()   # Actually runs 'ls -la'
echo "Macro executed with DEBUG set"

# Macros are powerful for lazy evaluation and templating
`,N=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 03: Asynchronous prompt with coroutines (requires Python 3.7+)
# Place in ~/.xonshrc or load as script
# ----------------------------------------------------------------------
import asyncio
from xonsh.prompt.base import Prompt

async def async_git_branch():
    """Fetch git branch asynchronously – won't block prompt."""
    proc = await asyncio.create_subprocess_shell(
        'git branch --show-current 2>/dev/null',
        stdout=asyncio.subprocess.PIPE,
        stderr=asyncio.subprocess.DEVNULL
    )
    stdout, _ = await proc.communicate()
    branch = stdout.decode().strip()
    return f"[{branch}]" if branch else ""

# Replace the git_branch field with our async version
from xonsh.prompt import gitstatus
gitstatus.async_git_branch = async_git_branch

$PROMPT = '{user}@{hostname}:{cwd}{async_git_branch} > '
echo "Asynchronous prompt enabled"
`,v=`#!/usr/bin/env python3
# ----------------------------------------------------------------------
# Example 04: Embed XONSH inside a Python script
# ----------------------------------------------------------------------
import xonsh.main
from xonsh.execer import Execer

# Create an execer to run xonsh code
execer = Execer()

# Run a xonsh one-liner
code = 'echo "This is @("XONSH") running from Python!"'
result = execer.eval(code, glbs={}, locls={})
print(f"Result: {result}")

# Run a multi-line xonsh script
script = '''
files = $(ls -la)
print(f"Number of files: {len(files.splitlines())}")
'''
execer.exec(script, glbs={}, locls={})
`,w=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 05: Event hooks – react to directory changes, command execution
# ----------------------------------------------------------------------
from xonsh.events import events

@events.on_chdir
def chdir_handler(olddir, newdir, **kw):
    print(f"📂 Moved from {olddir} to {newdir}")
    if 'ichapur' in newdir:
        print("  Welcome to the Ichapur lab!")

@events.on_precommand
def pre_cmd_handler(cmd, **kw):
    print(f"⚡ About to run: {cmd}")

@events.on_postcommand
def post_cmd_handler(cmd, rtn, **kw):
    print(f"✅ Command finished with exit code {rtn}")

echo "Event handlers installed. Try 'cd /tmp' or run 'ls'."
`,k=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 06: Custom command transformer – auto‑alias typos
# ----------------------------------------------------------------------
from xonsh.ast import pipeline_to_tokens

def fix_typos(cmd):
    """If user types 'sl' (common mistake), run 'ls'."""
    tokens = pipeline_to_tokens(cmd)
    if tokens and tokens[0].value == 'sl':
        tokens[0].value = 'ls'
    return cmd

# Register transformer
from xonsh.commands_cache import CommandsCache
CommandsCache().transformer = fix_typos

echo "Transformer installed – try typing 'sl -la'"
`,_=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 07: Profile command execution time
# ----------------------------------------------------------------------
import time
from xonsh.events import events

@events.on_precommand
def profile_start(cmd, **kw):
    __xonsh__.env['_PROFILE_START'] = time.perf_counter()

@events.on_postcommand
def profile_end(cmd, rtn, **kw):
    start = __xonsh__.env.get('_PROFILE_START')
    if start:
        elapsed = time.perf_counter() - start
        print(f"⏱️  '{cmd}' took {elapsed:.3f} seconds")

echo "Profiler active. Run any command to see its duration."
`,S=`#!/usr/bin/env xonsh
# ----------------------------------------------------------------------
# Example 08: Custom tab completion for student names
# ----------------------------------------------------------------------
from xonsh.completers import Completer
from prompt_toolkit.completion import Completion

class StudentCompleter(Completer):
    def complete(self, command, prefix, line, **kwargs):
        students = ['tuhina', 'swadeep', 'abhronila', 'debangshu']
        for name in students:
            if name.startswith(prefix.lower()):
                yield Completion(name, start_position=-len(prefix))

# Register completer for commands starting with 'greet '
from xonsh.completers import add_one_completer
add_one_completer('student-greet', StudentCompleter(), '<')

# Usage: type 'greet tu' and press Tab → expands to 'tuhina'
echo "Custom completer installed. Try: greet tu<tab>"
`,P=`#!/usr/bin/env python3
# ----------------------------------------------------------------------
# Example 09: Use XONSH parser as a library in a Python tool
# ----------------------------------------------------------------------
from xonsh.parser import Parser
from xonsh.ast import pretty_print

def parse_and_show(code):
    parser = Parser()
    tree = parser.parse(code, filename='<string>')
    print("Abstract Syntax Tree:")
    pretty_print(tree)

# Parse a mixed xonsh line
parse_and_show('ls -l @(myvar) | grep txt')

# Output: AST representation – shows how xonsh merges shell and Python
`,E=`#!/usr/bin/env bash
# ----------------------------------------------------------------------
# Example 10: Install XONSH Jupyter kernel (run once)
# ----------------------------------------------------------------------
# This registers xonsh as a kernel in Jupyter / JupyterLab
python -m pip install --user xonsh[jupyter]

# Verify installation
jupyter kernelspec list | grep xonsh

# Now launch Jupyter and choose "Xonsh" as the kernel.
# Cells can mix shell and Python seamlessly.

echo "✅ Xonsh Jupyter kernel installed.
Try: 
  !ls -la
  print("Hello from xonsh!")
  files = !ls
  print(f"Found {len(files)} files")
`,T=new Date().getFullYear(),O=T-1998,I=`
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
`,H=()=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:I}),e.jsxs("div",{className:a("max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8","bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100","transition-colors duration-300"),children:[e.jsxs("div",{className:"space-y-3 mb-10 animate-fadeSlideUp [animation-delay:0ms]",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-700",children:"Topic 46"}),e.jsx("span",{className:"px-3 py-1 text-xs font-mono bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-700",children:"XONSH Expert Examples"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight",children:["XONSH:"," ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:"10 Expert‑Level Scripts"})]}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl",children:"You've mastered the basics and intermediate patterns. Now we explore the true power of XONSH: extending the shell itself. Write your own xontribs, embed XONSH in Python applications, create asynchronous prompts, and even use XONSH as a Jupyter kernel. These scripts are what separate advanced users from experts."})]}),e.jsxs("section",{className:a("mb-12 p-6 rounded-xl","bg-gray-50 dark:bg-gray-800/50","border border-gray-200 dark:border-gray-700","animate-fadeSlideUp [animation-delay:100ms]"),children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🚀"})," Why go expert?"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"leading-relaxed",children:["XONSH is not just a shell – it's a platform. At"," ",e.jsx("strong",{children:"Naihati"})," and ",e.jsx("strong",{children:"Shyamnagar"}),", senior students and IT staff have built internal tools using XONSH extensions. They've created custom completers for their domain‑ specific commands, profiled long‑running data pipelines, and even embedded XONSH inside Flask applications to give admins a web‑based shell."]}),e.jsxs("p",{className:"leading-relaxed",children:[`The ten examples on the right are the "graduation" level. They assume you are comfortable with Python and XONSH's internals. Each example is self‑contained but many are meant to be placed in`,e.jsx("code",{children:"~/.xonshrc"})," or installed as permanent extensions."]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded border-l-4 border-indigo-400",children:[e.jsx("span",{className:"font-semibold",children:"🧑‍🔬 The expert mindset"}),e.jsx("p",{className:"text-sm mt-1",children:'You no longer ask "Can XONSH do this?" – you ask "How do I teach XONSH to do this?" The event system, macro system, and AST transformers give you unlimited control.'})]})]}),e.jsx("div",{className:"flex items-center justify-center p-2 group",children:e.jsxs("svg",{width:"280",height:"160",viewBox:"0 0 280 160",className:"w-full max-w-xs","aria-label":"XONSH expert capabilities",children:[e.jsx("rect",{x:"10",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-indigo-800/50 transition-all"}),e.jsx("text",{x:"22",y:"60",fill:"#E5E7EB",fontSize:"12",children:"xontrib"}),e.jsx("rect",{x:"190",y:"30",width:"80",height:"60",rx:"8",fill:"#374151",className:"dark:fill-gray-700 group-hover:fill-amber-800/50 transition-all"}),e.jsx("text",{x:"202",y:"60",fill:"#E5E7EB",fontSize:"12",children:"event hooks"}),e.jsx("path",{d:"M100 60 L180 60",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"d",values:"M100 60 L180 60; M90 60 L190 60; M100 60 L180 60",dur:"2.5s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"100",y:"110",width:"80",height:"30",rx:"8",fill:"#4F46E5",className:"dark:fill-indigo-600 group-hover:fill-indigo-500 transition-all"}),e.jsx("text",{x:"110",y:"132",fill:"white",fontSize:"10",fontWeight:"bold",children:"Jupyter · Embed"})]})})]})]}),e.jsxs("section",{className:"space-y-8 mb-12",children:[e.jsx("h2",{className:"text-2xl font-semibold mb-2 animate-fadeSlideUp [animation-delay:200ms]",children:"⚙️ XONSH internals & extensibility"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:250ms]",children:[e.jsx(s,{fileModule:y,title:"01. Minimal xontrib (extension)",highlightLines:[6,10]}),e.jsx(s,{fileModule:j,title:"02. Macros – lazy execution",highlightLines:[5,13]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:300ms]",children:[e.jsx(s,{fileModule:N,title:"03. Asynchronous prompt",highlightLines:[9,19]}),e.jsx(s,{fileModule:v,title:"04. Embed XONSH in Python",highlightLines:[5,17]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:350ms]",children:[e.jsx(s,{fileModule:w,title:"05. Event hooks (cd, pre/post command)",highlightLines:[5,18]}),e.jsx(s,{fileModule:k,title:"06. Custom command transformer",highlightLines:[8,15]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:400ms]",children:[e.jsx(s,{fileModule:_,title:"07. Command profiling",highlightLines:[5,16]}),e.jsx(s,{fileModule:S,title:"08. Custom tab completion",highlightLines:[7,19]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6 animate-fadeSlideUp [animation-delay:450ms]",children:[e.jsx(s,{fileModule:P,title:"09. XONSH parser as a library",highlightLines:[6,13]}),e.jsx(s,{fileModule:E,title:"10. Jupyter kernel integration",highlightLines:[4,10]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 italic",children:["💡 Many of these examples touch the internals of XONSH. They are most useful when placed in ",e.jsx("code",{children:"~/.xonshrc"})," or installed as proper xontribs. For embedding and Jupyter, ensure you have the required Python packages installed (",e.jsx("code",{children:"xonsh[jupyter]"}),")."]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-12",children:[e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:500ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"💡"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Pro Tips"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"lazyasd"})," to delay imports in xontribs – faster shell startup."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Profile your ",e.jsx("code",{children:".xonshrc"})," with"," ",e.jsx("code",{children:"xonsh --timing"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Debug transformers with ",e.jsx("code",{children:"print"})," or logging – they receive the AST node."]})]})]})]}),e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:600ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"⚠️"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Common Pitfalls"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Modifying built‑in completers"})," – always use",e.jsx("code",{children:"add_one_completer"})," instead of directly manipulating the list."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Event handler exceptions"})," – wrap in try/except; unhandled exceptions can break the prompt."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Asynchronous prompt functions"})," must be coroutines; regular functions will block."]})]})]})]}),e.jsxs("div",{className:a("p-5 rounded-xl border","bg-white dark:bg-gray-800","border-gray-200 dark:border-gray-700","hover:shadow-lg hover:scale-[1.02] transition-all duration-300","animate-fadeSlideUp [animation-delay:700ms]"),children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-2xl",children:"✅"}),e.jsx("h3",{className:"font-semibold text-lg",children:"Best Practices"})]}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Package reusable extensions as proper xontribs with setup.py."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Document event handlers with docstrings – other users will thank you."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Test transformers with both simple and complex command lines."})]})]})]})]}),e.jsxs("section",{className:a("mb-12 p-6 rounded-xl","bg-indigo-50 dark:bg-indigo-900/20","border border-indigo-200 dark:border-indigo-800","animate-fadeSlideUp [animation-delay:800ms]"),children:[e.jsxs("h3",{className:"text-xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-2xl",children:"📋"})," Mini Checklist – XONSH Expert"]}),e.jsx("div",{className:"grid sm:grid-cols-1 gap-3",children:["I have written and loaded a custom xontrib.","I understand how macros can delay command execution.","I can create an asynchronous prompt that doesn't block.","I have embedded XONSH inside another Python application.","I use event hooks to react to directory changes and commands.","I can write a transformer to modify commands before execution.","I have profiled command execution times with custom hooks.","I added a domain‑specific tab completer.","I used the XONSH parser to analyse shell scripts.","I have tried the XONSH Jupyter kernel."].map((t,r)=>e.jsxs("div",{className:"flex items-start gap-2 text-sm",children:[e.jsx("span",{className:"text-indigo-500 dark:text-indigo-300 mt-0.5",children:"◻️"}),e.jsx("span",{children:t})]},r))})]}),e.jsx("section",{className:a("mb-10 p-6 rounded-xl","bg-amber-50 dark:bg-amber-900/20","border border-amber-200 dark:border-amber-800","hover:shadow-md hover:bg-amber-100/50 dark:hover:bg-amber-900/30","transition-all duration-300","animate-fadeSlideUp [animation-delay:900ms]"),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"text-4xl",children:"🧑‍🏫"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2",children:"Teacher's Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mb-3",children:[e.jsx("strong",{children:"Sukanta Hui"})," • ",O," years of programming & systems education (since 1998)",e.jsx("br",{}),e.jsx("span",{className:"font-mono text-xs",children:"sukantahui@codernaccotax.co.in • 📱 7003756860"})]}),e.jsxs("p",{className:"leading-relaxed",children:["At this stage, students like ",e.jsx("strong",{children:"Debangshu"})," and"," ",e.jsx("strong",{children:"Abhronila"}),` often ask: "Is this still shell scripting?" The answer is yes – it's the future of shell scripting. XONSH exposes its internals responsibly; you're not hacking, you're extending. I encourage my advanced students to publish their xontribs on GitHub. One former student from`," ",e.jsx("strong",{children:"Barrackpore"})," created a xontrib that integrates with the school's LDAP system – now used by the entire IT department. That's the power of an extensible shell."]})]})]})}),e.jsxs("div",{className:a("text-sm p-5 rounded-lg","bg-gray-100 dark:bg-gray-800/60","border border-gray-300 dark:border-gray-600","animate-fadeSlideUp [animation-delay:1000ms]"),children:[e.jsx("span",{className:"font-semibold block mb-1",children:"🔍 Think about…"}),e.jsxs("p",{children:["In Example 06, we replace the entire command transformer. What if we wanted to chain multiple transformers? How would you design a pipeline of transformers? (Hint: look at the ",e.jsx("code",{children:"CommandsCache"})," source)."]}),e.jsxs("p",{className:"mt-2",children:["Example 03 uses ",e.jsx("code",{children:"asyncio.create_subprocess_shell"}),". Why is this better than ",e.jsx("code",{children:"$(git ...)"})," for a prompt component?"]})]}),e.jsx("div",{className:"mt-12 pt-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 text-center",children:e.jsx("p",{children:"Congratulations! You've completed the XONSH deep‑dive (Topics 42–46). The remaining topics (47+) will revisit traditional shell scripting with best practices, mini projects, and reference scripts."})})]})]}),U=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));export{L as T,U as a};
