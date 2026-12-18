import{b as o,j as e,a9 as l}from"./vendor-react-core-ChRuzK86.js";import{S as r}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const d=`#!/bin/bash
# Basic script example - Hello World
# Author: Student from Barrackpore

echo "Hello from Shell Scripting!"
echo "Current date: $(date)"
echo "Working directory: $(pwd)"`,c=`#!/usr/bin/env bash
# Complete script lifecycle example
# Purpose: Demonstrate script structure

# Function definition
greet_user() {
    local username="$1"
    echo "Welcome, \${username}!"
}

# Main script logic
main() {
    echo "Script started at: $(date)"
    echo "Script name: $0"
    echo "Process ID: $$"
    
    # Call function
    greet_user "Swadeep"
    
    # Perform operation
    echo "Creating backup directory..."
    mkdir -p /tmp/backup
    echo "Directory created successfully"
    
    echo "Script completed at: $(date)"
    exit 0
}

# Call main function
main "$@"`,h=`#!/bin/bash
# Permission demonstration script

echo "Checking current permissions..."
ls -l "$0"

echo -e "\\nAdding execute permission..."
chmod +x "$0"

echo -e "\\nPermissions after change:"
ls -l "$0"

echo -e "\\nNumeric permission examples:"
echo "chmod 755 - Owner: rwx, Group: r-x, Others: r-x"
echo "chmod 700 - Owner: rwx, Group: ---, Others: ---"
echo "chmod 644 - Owner: rw-, Group: r--, Others: r--"`,x=`#!/usr/bin/env bash
# Script: backup_files.sh
# Purpose: Backup important files
# Author: Your Name
# Date: $(date +%Y-%m-%d)

set -euo pipefail  # Strict mode

# Configuration
BACKUP_DIR="/backup"
SOURCE_DIR="/data"

# Functions
usage() {
    echo "Usage: $0 [options]"
    echo "Options:"
    echo "  -h, --help    Show this help"
    echo "  -v, --verbose Verbose output"
}

# Main execution
main() {
    # Your logic here
    echo "Starting backup..."
}

# Execute main if script is called directly
if [[ "\${BASH_SOURCE[0]}" == "\${0}" ]]; then
    main "$@"
fi`;function m(){const[s,a]=o.useState(null);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes subtlePulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.8;
            }
          }
          
          @keyframes highlightGlow {
            0%, 100% {
              box-shadow: 0 0 5px rgba(59, 130, 246, 0);
            }
            50% {
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
            }
          }
          
          .motion-safe\\:fade-slide-up {
            animation: fadeSlideUp 0.6s ease-out forwards;
          }
          
          .motion-safe\\:subtle-pulse {
            animation: subtlePulse 2s ease-in-out infinite;
          }
          
          .motion-reduced\\:animate-none {
            animation: none;
          }
        `}),e.jsx("header",{className:"max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"motion-safe:fade-slide-up opacity-0",children:[e.jsx("div",{className:"inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 font-medium",children:"Topic 0: Shell Scripting Foundation"})}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight",children:"Shell Script Anatomy: Shebang, Execution & Lifecycle"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl",children:"Learn how shell scripts come to life—from the magic first line to execution flow. Essential knowledge for every Linux/Unix developer starting their scripting journey."})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.1s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",s===1&&"ring-2 ring-blue-500 dark:ring-blue-400"),onMouseEnter:()=>a(1),onMouseLeave:()=>a(null),children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-blue-100 dark:bg-blue-900 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-gray-100",children:"What is a Shell Script?"})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("p",{className:"text-lg leading-relaxed text-gray-700 dark:text-gray-300",children:"A shell script is a text file containing a sequence of commands for a Unix/Linux shell to execute. Think of it as a recipe card that Swadeep can follow in his Barrackpore kitchen—each line tells the system exactly what to do, in order."}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Shell as Interpreter"]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Just like Tuhina needs someone to read her recipe, the shell reads and interprets your script line by line."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-blue-500 rounded-full"}),"Automation Tool"]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Automates repetitive tasks that Debangshu would otherwise type manually in the terminal."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",s===2&&"ring-2 ring-green-500 dark:ring-green-400"),onMouseEnter:()=>a(2),onMouseLeave:()=>a(null),children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"The Shebang Line (#!)"}),e.jsxs("div",{className:"flex flex-col lg:flex-row gap-8",children:[e.jsxs("div",{className:"lg:w-2/3 space-y-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Purpose & Signature"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["The shebang (","#","!",") must be the ",e.jsx("strong",{children:"first line"})," of an executable script. It tells the system which interpreter to use. When Abhronila writes her first script, this line determines whether bash, sh, python, or another interpreter reads her commands."]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-4 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"#!/bin/bash"}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:[e.jsx("strong",{children:"Prototype:"})," ","#","!","path/to/interpreter"," [optional-arg]"]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-100",children:"Common Shebang Variations"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-blue-600 dark:text-blue-300",children:"#!/bin/bash"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Standard bash interpreter"})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-green-600 dark:text-green-300",children:"#!/usr/bin/env bash"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Uses env to find bash (more portable)"})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-purple-600 dark:text-purple-300",children:"#!/bin/sh"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"System shell (POSIX compliant)"})]}),e.jsxs("div",{className:"p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg",children:[e.jsx("code",{className:"text-sm text-yellow-600 dark:text-yellow-300",children:"#!/usr/bin/python3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Python script interpreter"})]})]})]})]}),e.jsx("div",{className:"lg:w-1/3",children:e.jsxs("div",{className:"sticky top-6 bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("h4",{className:"font-bold text-lg mb-4 text-gray-800 dark:text-gray-100",children:"How System Reads Shebang"}),e.jsxs("svg",{className:"w-full h-48",viewBox:"0 0 300 200",children:[e.jsx("rect",{x:"10",y:"10",width:"280",height:"180",rx:"10",fill:"none",stroke:"#4B5563",strokeWidth:"2"}),e.jsx("text",{x:"20",y:"40",className:"text-xs font-mono",fill:"#60A5FA",children:"#!/bin/bash"}),e.jsx("text",{x:"20",y:"60",className:"text-xs font-mono",fill:"#9CA3AF",children:'echo "Hello from Naihati!"'}),e.jsx("path",{d:"M150,90 L150,120",stroke:"#60A5FA",strokeWidth:"2",markerEnd:"url(#arrowhead)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"100",y:"120",width:"100",height:"40",rx:"5",fill:"#1E40AF",fillOpacity:"0.2",stroke:"#60A5FA",strokeWidth:"2"}),e.jsx("text",{x:"150",y:"145",textAnchor:"middle",className:"text-xs font-bold",fill:"#60A5FA",children:"Bash"}),e.jsx("text",{x:"150",y:"160",textAnchor:"middle",className:"text-xs",fill:"#9CA3AF",children:"Interpreter"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"0",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#60A5FA"})})})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-4",children:"When executed, the kernel reads the first line, finds the interpreter, and passes the script to it."})]})})]})]})}),e.jsxs("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.3s"},children:[e.jsx(r,{fileModule:d,title:"Basic Script with Shebang",highlightLines:[1]}),e.jsx("div",{className:"mt-6 p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg text-yellow-800 dark:text-yellow-300 mb-2",children:"Hint Section"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-400",children:[e.jsx("strong",{children:"Think about:"})," What happens if you place the shebang line on the second line instead of first?",e.jsx("br",{}),e.jsx("strong",{children:"Observe carefully:"})," The space between ","#","!"," and /bin/bash is optional but conventional."]})]})]})})]}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",s===3&&"ring-2 ring-purple-500 dark:ring-purple-400"),onMouseEnter:()=>a(3),onMouseLeave:()=>a(null),children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"Execution Permission System"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl transition-transform duration-300 hover:scale-105",children:[e.jsx("div",{className:"text-3xl font-bold text-blue-600 dark:text-blue-400 mb-3",children:"r"}),e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-2",children:"Read (4)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Permission to view file contents. Like Debangshu reading notes in Shyamnagar library."})]}),e.jsxs("div",{className:"p-6 bg-green-50 dark:bg-green-900/20 rounded-xl transition-transform duration-300 hover:scale-105",children:[e.jsx("div",{className:"text-3xl font-bold text-green-600 dark:text-green-400 mb-3",children:"w"}),e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-2",children:"Write (2)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Permission to modify file. Like Tuhina editing her recipe in Barrackpore."})]}),e.jsxs("div",{className:"p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl transition-transform duration-300 hover:scale-105",children:[e.jsx("div",{className:"text-3xl font-bold text-purple-600 dark:text-purple-400 mb-3",children:"x"}),e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-2",children:"Execute (1)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Permission to run as program. Essential for scripts!"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-gray-100",children:"Setting Execution Permission"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Before a script can run, it must have execute permission. This is like getting permission from the principal at Ichapur school to conduct an event."}),e.jsx(r,{fileModule:h,title:"Permission Commands",highlightLines:[1,2,5]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-900 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"chmod +x script.sh"}),e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:"Add execute permission for all users"})]}),e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-900 rounded-lg",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"chmod 755 script.sh"}),e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-1",children:"Owner: rwx (7), Group: r-x (5), Others: r-x (5)"})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",s===4&&"ring-2 ring-red-500 dark:ring-red-400"),onMouseEnter:()=>a(4),onMouseLeave:()=>a(null),children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"Script Lifecycle: Birth to Termination"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500"}),[{step:1,title:"Invocation",desc:"User or system calls the script",color:"blue",example:"./backup.sh or bash script.sh"},{step:2,title:"Shebang Processing",desc:"Kernel reads first line, loads interpreter",color:"green",example:"Interpreter found at /bin/bash"},{step:3,title:"Interpretation",desc:"Shell reads and executes commands sequentially",color:"purple",example:"Line 1, Line 2, Line 3..."},{step:4,title:"Environment Setup",desc:"Inherits parent environment, sets up variables",color:"yellow",example:"PATH, USER, HOME variables"},{step:5,title:"Execution",desc:"Commands run, produce output/effects",color:"red",example:"Files created, processes started"},{step:6,title:"Termination",desc:"Script ends, exit status returned",color:"gray",example:"Exit 0 (success) or 1 (error)"}].map((t,n)=>e.jsxs("div",{className:"flex flex-col md:flex-row items-center mb-8 group cursor-pointer",children:[e.jsx("div",{className:`w-12 h-12 rounded-full bg-${t.color}-500 text-white flex items-center justify-center font-bold text-lg z-10 mb-4 md:mb-0 transition-transform duration-300 group-hover:scale-110`,children:t.step}),e.jsxs("div",{className:"md:ml-8 md:w-5/6 bg-gray-50 dark:bg-gray-900 p-6 rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:border group-hover:border-gray-300 dark:group-hover:border-gray-600",children:[e.jsxs("div",{className:"flex justify-between items-start",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-gray-100 mb-2",children:t.title}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-3",children:t.desc})]}),e.jsxs("span",{className:"px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm font-medium",children:["Step ",t.step]})]}),e.jsx("div",{className:"mt-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700",children:e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.example})})]})]},t.step))]}),e.jsx(r,{fileModule:c,title:"Complete Script Example",highlightLines:[1,2,3,4,5]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-2xl p-8 border border-red-200 dark:border-red-800",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-red-100 dark:bg-red-900 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-gray-100",children:"Common Pitfalls & Mistakes"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-red-700 dark:text-red-300",children:"Beginner Mistakes"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Missing shebang:"})," Script runs with wrong interpreter"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Wrong permissions:"})," ","Permission denied"," error"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Windows line endings:"})," ","^M"," errors on Linux"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Relative paths:"})," Script breaks when called from different directory"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-red-700 dark:text-red-300",children:"Conceptual Misunderstandings"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Script vs Command:"})," Scripts need interpreter, commands are binary"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Permission inheritance:"})," Parent shell permissions don","'","t automatically apply"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Exit status:"})," Every script returns exit code (0=success)"]})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-white dark:bg-gray-800 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-4",children:"Debugging Command Examples"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:"file script.sh      # Check file type and line endings"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:"ls -l script.sh    # View permissions"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:"bash -x script.sh  # Debug mode (shows each command)"})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-green-100 dark:bg-green-900 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-gray-100",children:"Tips & Tricks (Professional Level)"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-semibold text-green-700 dark:text-green-300 mb-4",children:"Industry Habits"}),e.jsxs("ul",{className:"space-y-4",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Always use shebang"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:"Even if you always call with bash explicitly"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Set execute bit in CI/CD"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:"Automate permission setting in deployment"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Use env for portability"}),e.jsx("code",{className:"block text-sm text-green-600 dark:text-green-300 mt-1",children:"#!/usr/bin/env bash"})]})]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-semibold text-green-700 dark:text-green-300 mb-4",children:"Classroom-Tested Shortcuts"}),e.jsxs("ul",{className:"space-y-4",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Create template"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:"Save a script template with shebang and basic structure"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Alias for common patterns"}),e.jsx("code",{className:"block text-sm text-green-600 dark:text-green-300 mt-1",children:"alias mkexec='touch $1 && chmod +x $1 && vi $1'"})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-green-500 font-bold mt-1",children:"→"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Test in container first"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:"Use Docker to test portability across environments"})]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"Best Practices Checklist"}),e.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:[{title:"Shebang Always First",check:"✓",desc:"First line, no exceptions"},{title:"Set Execute Permission",check:"✓",desc:"chmod +x before running"},{title:"Use Portable Shebang",check:"✓",desc:"Prefer /usr/bin/env bash"},{title:"Check Line Endings",check:"✓",desc:"Use LF, not CRLF"},{title:"Test Exit Codes",check:"✓",desc:"Always check $?"},{title:"Add Help/Usage",check:"✓",desc:"Include --help option"}].map((t,n)=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("div",{className:"w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold",children:t.check})}),e.jsxs("span",{className:"text-xs font-medium px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full",children:["Practice ",n+1]})]}),e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-2",children:t.title}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:t.desc})]},n))}),e.jsxs("div",{className:"mt-8 p-6 bg-white dark:bg-gray-800 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-4",children:"Professional Script Template"}),e.jsx(r,{fileModule:x,title:"Script Template",highlightLines:[]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.9s"},children:e.jsx("div",{className:l("bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8","shadow-xl border-2 border-indigo-200 dark:border-indigo-800 transition-all duration-500","hover:shadow-2xl hover:border-indigo-300 dark:hover:border-indigo-600","group cursor-pointer"),children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-8 items-start",children:[e.jsx("div",{className:"md:w-1/4",children:e.jsx("div",{className:"bg-gradient-to-br from-indigo-500 to-purple-600 p-1 rounded-xl inline-block group-hover:animate-[highlightGlow_2s_ease-in-out_infinite]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-lg",children:[e.jsx("div",{className:"w-24 h-24 mx-auto bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-3xl font-bold text-indigo-600 dark:text-indigo-300",children:"SH"})}),e.jsx("h4",{className:"text-center font-bold text-lg mt-4 text-gray-800 dark:text-gray-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"27 Years Experience"})]})})}),e.jsxs("div",{className:"md:w-3/4",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("svg",{className:"w-8 h-8 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-6 bg-white dark:bg-gray-800 rounded-xl border border-indigo-100 dark:border-indigo-900",children:[e.jsx("h4",{className:"font-bold text-lg text-indigo-700 dark:text-indigo-300 mb-4",children:"Critical Insights from Industry"}),e.jsxs("ul",{className:"space-y-4",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-indigo-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Shebang is non-negotiable:"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"In my 27 years of teaching at Barrackpore and Naihati institutes, I've seen more scripts fail from missing shebang than any other reason. It's the script's identity card."})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-indigo-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Permissions are security:"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"When Swadeep sets 777 permissions for convenience, he's opening doors to security risks. Use 755 for scripts, 644 for data files."})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-indigo-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Lifecycle understanding:"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"Debugging becomes easy when you visualize the script lifecycle. Imagine Tuhina tracing each step in her Shyamnagar lab - that's how professionals debug."})]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"text-center p-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-indigo-600 dark:text-indigo-400",children:"700+"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Students Taught"})]}),e.jsxs("div",{className:"text-center p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-600 dark:text-purple-400",children:"27"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Years Experience"})]}),e.jsxs("div",{className:"text-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400",children:"4"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Core Skills"})]})]}),e.jsxs("div",{className:"pt-6 border-t border-indigo-200 dark:border-indigo-800",children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400 italic",children:`"Remember: A script without shebang is like a letter without address. It might contain great content, but it won't reach the right interpreter. Master these fundamentals, and you'll build scripts that work anywhere - from Ichapur college labs to enterprise servers."`}),e.jsxs("div",{className:"mt-4 flex flex-wrap gap-4 text-sm",children:[e.jsx("span",{className:"px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full",children:"Email: sukantahui@codernaccotax.co.in"}),e.jsx("span",{className:"px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full",children:"Mobile: 7003756860"}),e.jsx("span",{className:"px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full",children:"Skills: Programming, RDBMS, OS, Web Dev"})]})]})]})]})]})})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"1s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Mini Checklist: What to Remember"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"Before Writing Script"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 font-bold",children:"1"})}),e.jsx("span",{children:"Choose interpreter (bash/sh/python)"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 font-bold",children:"2"})}),e.jsx("span",{children:"Plan script lifecycle steps"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 font-bold",children:"3"})}),e.jsx("span",{children:"Determine required permissions"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"After Writing Script"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-purple-600 font-bold",children:"4"})}),e.jsx("span",{children:"Add shebang as first line"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-purple-600 font-bold",children:"5"})}),e.jsx("span",{children:"Set execute permission (chmod +x)"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-purple-600 font-bold",children:"6"})}),e.jsx("span",{children:"Test with ./script.sh"})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-white/20 rounded-xl backdrop-blur-sm",children:[e.jsx("h4",{className:"text-xl font-bold mb-4",children:"Next Topic Preview"}),e.jsxs("p",{className:"opacity-90",children:[e.jsx("strong",{children:"Topic 1:"})," Interactive vs non-interactive shells. Learn how your shell behaves differently when you're typing commands versus when scripts run automatically."]})]})]})})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{children:"© Shell Scripting Mastery • Topic 0: Script Anatomy • Barrackpore Learning Series"}),e.jsx("p",{className:"text-sm mt-2",children:"Examples based on real scenarios from Shyamnagar, Ichapur, and Naihati institutes"})]})})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),g=`#!/bin/bash
# Interactive shell features demonstration
# Run this in an interactive terminal session

echo "=== Interactive Shell Features ==="
echo ""

# 1. Job Control Example
echo "1. Starting a background job:"
sleep 5 &
echo "  Job started in background (PID: $!)"
echo ""

# 2. History Expansion
echo "2. History feature available"
echo "  Try: !! (repeats last command)"
echo "  Try: !vim (runs last vim command)"
echo ""

# 3. Command Line Editing
echo "3. Line editing features:"
echo "  Ctrl+A: Move to beginning of line"
echo "  Ctrl+E: Move to end of line"
echo "  Ctrl+U: Clear line"
echo ""

# 4. Prompt Customization
echo "4. Prompt variable PS1 is set:"
echo "  PS1='$PS1'"
echo ""

# 5. Readline capabilities
echo "5. Tab completion works"
echo "  Type 'ls /usr/b' then press Tab"
echo ""

jobs
echo ""
echo "Note: These features only work in interactive shells!"`,p=`#!/bin/bash
# Non-interactive script example
# This would be run by cron or from another script

LOG_FILE="/tmp/backup_$(date +%Y%m%d).log"

echo "=== Non-Interactive Backup Script ===" > "$LOG_FILE"
echo "Start time: $(date)" >> "$LOG_FILE"

# No prompt, no user interaction
BACKUP_DIR="/backup/$(date +%Y%m%d)"
mkdir -p "$BACKUP_DIR" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "Backup directory created: $BACKUP_DIR" >> "$LOG_FILE"
    
    # Copy important files
    cp -r /etc/nginx/nginx.conf "$BACKUP_DIR/" 2>/dev/null
    cp -r /var/www/html/index.html "$BACKUP_DIR/" 2>/dev/null
    
    echo "Backup completed at: $(date)" >> "$LOG_FILE"
    echo "Files backed up:" >> "$LOG_FILE"
    find "$BACKUP_DIR" -type f >> "$LOG_FILE" 2>/dev/null
else
    echo "ERROR: Could not create backup directory" >> "$LOG_FILE"
    exit 1
fi

# Note: No interactive features available
# - No job control (Ctrl+Z won't work)
# - No command history
# - No line editing
# - PS1 is empty

echo "=== Script completed ===" >> "$LOG_FILE"`,b=`#!/bin/bash
# Test script to demonstrate login shell behavior

echo "=== Shell Environment Analysis ==="
echo ""

# Check if this is a login shell
if shopt -q login_shell; then
    echo "✓ This is a LOGIN shell"
    echo "  Shell name: $0"
else
    echo "✗ This is a NON-LOGIN shell"
    echo "  Shell name: $0"
fi

echo ""

# Check if interactive
if [[ $- == *i* ]]; then
    echo "✓ This is an INTERACTIVE shell"
    echo "  Prompt (PS1): '$PS1'"
else
    echo "✗ This is a NON-INTERACTIVE shell"
    echo "  Prompt (PS1): '$PS1'"
fi

echo ""

# Show which startup files would be read
echo "=== Startup Files Analysis ==="
echo "Based on shell type, these files would be read:"
echo ""

if shopt -q login_shell; then
    echo "Login shells read (in order):"
    echo "  1. /etc/profile"
    echo "  2. ~/.bash_profile"
    echo "  3. ~/.bash_login (if .bash_profile doesn't exist)"
    echo "  4. ~/.profile (if neither of above exist)"
    echo ""
    echo "They do NOT read:"
    echo "  • ~/.bashrc (unless explicitly sourced)"
else
    echo "Non-login shells read:"
    echo "  1. ~/.bashrc"
    echo "  2. /etc/bash.bashrc (on some systems)"
    echo ""
    echo "They do NOT read:"
    echo "  • ~/.bash_profile"
    echo "  • ~/.profile"
fi

echo ""
echo "=== Environment Variables ==="
echo "PATH: $PATH"
echo "HOME: $HOME"
echo "USER: $USER"
echo "SHELL: $SHELL"`,u=`#!/bin/bash
# Script to detect and test shell type
# Can be run in different modes to see behavior

echo "=== Shell Type Detection Script ==="
echo ""

# Method 1: Check PS1 (simplest)
echo "1. Checking PS1 variable:"
if [ -n "$PS1" ]; then
    echo "   PS1 is set: INTERACTIVE shell"
else
    echo "   PS1 is empty: NON-INTERACTIVE shell"
fi

echo ""

# Method 2: Check shell options
echo "2. Using shopt command:"
if shopt -q login_shell; then
    echo "   login_shell option is set: LOGIN shell"
else
    echo "   login_shell option is not set: NON-LOGIN shell"
fi

echo ""

# Method 3: Check $- special parameter
echo "3. Checking \\$- special parameter:"
echo "   Current flags: $-"
if [[ $- == *i* ]]; then
    echo "   Contains 'i': INTERACTIVE"
else
    echo "   Does not contain 'i': NON-INTERACTIVE"
fi

echo ""

# Method 4: Check shell name
echo "4. Checking shell name (\\$0):"
echo "   Shell name: $0"
if [[ $0 == -* ]]; then
    echo "   Starts with '-': LOGIN shell"
else
    echo "   Does not start with '-': NON-LOGIN shell"
fi

echo ""

# Method 5: Test if connected to terminal
echo "5. Testing terminal connection:"
if [ -t 0 ]; then
    echo "   stdin is connected to terminal"
else
    echo "   stdin is NOT connected to terminal"
fi

echo ""
echo "=== Summary ==="
if [[ $- == *i* ]] && shopt -q login_shell; then
    echo "Type: Interactive Login Shell"
    echo "Example: SSH login, console login"
elif [[ $- == *i* ]] && ! shopt -q login_shell; then
    echo "Type: Interactive Non-Login Shell"
    echo "Example: New terminal tab, GUI terminal"
elif ! [[ $- == *i* ]] && shopt -q login_shell; then
    echo "Type: Non-Interactive Login Shell"
    echo "Example: ssh host 'command'"
else
    echo "Type: Non-Interactive Non-Login Shell"
    echo "Example: Cron job, script execution"
fi

echo ""
echo "Tip: Run this script in different ways to see different results:"
echo "  bash topic1_files/startup_test.sh          # Non-interactive non-login"
echo "  bash -i topic1_files/startup_test.sh       # Interactive non-login"
echo "  bash --login -c 'bash topic1_files/startup_test.sh'  # Non-interactive login"
echo "  bash --login -i -c 'bash topic1_files/startup_test.sh' # Interactive login"`;function f(){const[s,a]=o.useState("interactive"),[t,n]=o.useState(null);return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes pulseGlow {
            0%, 100% {
              box-shadow: 0 0 5px rgba(34, 197, 94, 0);
            }
            50% {
              box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
            }
          }
          
          @keyframes flowArrow {
            0% {
              stroke-dashoffset: 100;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
          
          .motion-safe\\:fade-slide-up {
            animation: fadeSlideUp 0.6s ease-out forwards;
          }
          
          .motion-reduced\\:animate-none {
            animation: none;
          }
          
          .tab-active-indicator {
            transform-origin: left;
            transition: transform 0.3s ease;
          }
        `}),e.jsx("header",{className:"max-w-6xl mx-auto mb-12",children:e.jsxs("div",{className:"motion-safe:fade-slide-up opacity-0",children:[e.jsx("div",{className:"inline-block px-4 py-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg mb-4",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-300 font-medium",children:"Topic 1: Shell Modes & Sessions"})}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent leading-tight",children:"Interactive vs Non-Interactive & Login Shells"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl",children:"Discover how your shell behaves differently in various modes—understanding this is crucial for configuring your environment and debugging script issues."})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto space-y-12",children:[e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.1s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",t===1&&"ring-2 ring-emerald-500 dark:ring-emerald-400"),onMouseEnter:()=>n(1),onMouseLeave:()=>n(null),children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-emerald-100 dark:bg-emerald-900 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"})})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-gray-100",children:"The Two Faces of Shell"})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Interactive Shell"}),e.jsx("p",{className:"text-lg leading-relaxed text-gray-700 dark:text-gray-300",children:"A shell that reads commands from a terminal or terminal emulator. When Swadeep types commands in his Barrackpore lab terminal and sees immediate responses—that's interactive mode."}),e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg border-l-4 border-emerald-500",children:[e.jsx("h4",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"Characteristics:"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"Reads from TTY (teletypewriter)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"Shows prompt ($ or #)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"Supports job control (Ctrl+Z, fg, bg)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"Has input/output redirection"})]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Non-Interactive Shell"}),e.jsx("p",{className:"text-lg leading-relaxed text-gray-700 dark:text-gray-300",children:"A shell that reads commands from a file or string. When Tuhina's backup script runs automatically at midnight—that's non-interactive mode."}),e.jsxs("div",{className:"bg-teal-50 dark:bg-teal-900/20 p-4 rounded-lg border-l-4 border-teal-500",children:[e.jsx("h4",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"Characteristics:"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-teal-500 rounded-full"}),e.jsx("span",{children:"Reads from script/pipe/heredoc"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-teal-500 rounded-full"}),e.jsx("span",{children:"No prompt displayed"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-teal-500 rounded-full"}),e.jsx("span",{children:"Limited job control"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-teal-500 rounded-full"}),e.jsx("span",{children:"Often runs in restricted environment"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center",children:"How Commands Flow in Different Modes"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:e.jsx("div",{className:"text-5xl text-emerald-200 dark:text-emerald-800 opacity-50",children:"→"})}),e.jsxs("svg",{className:"w-full h-48",viewBox:"0 0 400 200",children:[e.jsx("rect",{x:"20",y:"20",width:"100",height:"40",rx:"5",fill:"#A7F3D0",fillOpacity:"0.3",stroke:"#10B981",strokeWidth:"2"}),e.jsx("text",{x:"70",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#065F46",children:"Swadeep"}),e.jsx("text",{x:"70",y:"60",textAnchor:"middle",className:"text-xs",fill:"#047857",children:"User Input"}),e.jsx("rect",{x:"150",y:"20",width:"80",height:"40",rx:"5",fill:"#10B981",fillOpacity:"0.2",stroke:"#10B981",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#10B981",children:"Terminal"}),e.jsx("rect",{x:"250",y:"20",width:"100",height:"40",rx:"5",fill:"#059669",fillOpacity:"0.2",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"300",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#059669",children:"Shell"}),e.jsx("rect",{x:"20",y:"80",width:"330",height:"40",rx:"5",fill:"#D1FAE5",fillOpacity:"0.3",stroke:"#34D399",strokeWidth:"2"}),e.jsx("text",{x:"185",y:"105",textAnchor:"middle",className:"text-sm",fill:"#065F46",children:"Immediate Response"}),e.jsx("path",{d:"M120,40 L150,40",stroke:"#10B981",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M230,40 L250,40",stroke:"#10B981",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("path",{d:"M350,40 L350,100 L20,100",stroke:"#34D399",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsx("text",{x:"200",y:"160",textAnchor:"middle",className:"text-xs font-bold",fill:"#059669",children:"Interactive: Human ↔ Terminal ↔ Shell"})]})]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:e.jsx("div",{className:"text-5xl text-teal-200 dark:text-teal-800 opacity-50",children:"→"})}),e.jsxs("svg",{className:"w-full h-48",viewBox:"0 0 400 200",children:[e.jsx("rect",{x:"20",y:"20",width:"100",height:"40",rx:"5",fill:"#99F6E4",fillOpacity:"0.3",stroke:"#0D9488",strokeWidth:"2"}),e.jsx("text",{x:"70",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#0F766E",children:"Script.sh"}),e.jsx("rect",{x:"150",y:"20",width:"80",height:"40",rx:"5",fill:"#0D9488",fillOpacity:"0.2",stroke:"#0D9488",strokeWidth:"2"}),e.jsx("text",{x:"190",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#0D9488",children:"Shell"}),e.jsx("rect",{x:"250",y:"20",width:"100",height:"40",rx:"5",fill:"#14B8A6",fillOpacity:"0.2",stroke:"#14B8A6",strokeWidth:"2"}),e.jsx("text",{x:"300",y:"45",textAnchor:"middle",className:"text-sm font-bold",fill:"#0F766E",children:"Result"}),e.jsx("rect",{x:"20",y:"80",width:"330",height:"40",rx:"5",fill:"#CCFBF1",fillOpacity:"0.3",stroke:"#2DD4BF",strokeWidth:"2"}),e.jsx("text",{x:"185",y:"105",textAnchor:"middle",className:"text-sm",fill:"#134E4A",children:"Log File / No Output"}),e.jsx("path",{d:"M120,40 L150,40",stroke:"#0D9488",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite",begin:"0.2s"})}),e.jsx("path",{d:"M230,40 L250,40",stroke:"#0D9488",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite",begin:"0.7s"})}),e.jsx("path",{d:"M350,40 L350,100 L20,100",stroke:"#2DD4BF",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;100,100",dur:"2s",repeatCount:"indefinite",begin:"1.2s"})}),e.jsx("text",{x:"200",y:"160",textAnchor:"middle",className:"text-xs font-bold",fill:"#0F766E",children:"Non-Interactive: Script → Shell → Result"})]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden",children:[e.jsx("div",{className:"border-b border-gray-200 dark:border-gray-700",children:e.jsx("div",{className:"flex",children:["interactive","nonInteractive","detection"].map(i=>e.jsxs("button",{onClick:()=>a(i),className:l("flex-1 py-4 text-lg font-medium transition-all duration-300 relative",s===i?"text-emerald-600 dark:text-emerald-400":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"),children:[i==="interactive"&&"Interactive Examples",i==="nonInteractive"&&"Non-Interactive Examples",i==="detection"&&"How to Detect",s===i&&e.jsx("div",{className:"absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 tab-active-indicator"})]},i))})}),e.jsxs("div",{className:"p-8",children:[s==="interactive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Interactive Shell Commands"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"When Debangshu works in his Naihati college terminal, he uses interactive shell features:"}),e.jsx(r,{fileModule:g,title:"Interactive Features Demonstration",highlightLines:[1,2,5,8,11]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg",children:[e.jsx("div",{className:"text-sm font-bold text-emerald-700 dark:text-emerald-300",children:"Job Control"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block mt-2",children:"Ctrl+Z  # Suspend"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block",children:"fg     # Resume"})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("div",{className:"text-sm font-bold text-blue-700 dark:text-blue-300",children:"History"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block mt-2",children:"history   # View"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block",children:"!vim     # Rerun"})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:[e.jsx("div",{className:"text-sm font-bold text-purple-700 dark:text-purple-300",children:"Tab Completion"}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block mt-2",children:"cd /et<Tab>"}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 mt-1",children:"Expands to /etc/"})]})]})]}),s==="nonInteractive"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Non-Interactive Shell Usage"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"When Abhronila's cron job runs her backup script at 2 AM, it uses non-interactive mode:"}),e.jsx(r,{fileModule:p,title:"Non-Interactive Script Example",highlightLines:[1,3,6,9]}),e.jsxs("div",{className:"mt-6 p-6 bg-teal-50 dark:bg-teal-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg text-teal-800 dark:text-teal-300 mb-3",children:"Common Non-Interactive Use Cases"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Cron jobs:"})," Scheduled tasks running without user intervention"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"CI/CD pipelines:"})," Automated testing and deployment scripts"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"SSH command execution:"}),e.jsx("code",{className:"text-xs ml-2 text-gray-600 dark:text-gray-400",children:'ssh user@host "command"'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-teal-500 mt-1",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Shell within scripts:"}),e.jsx("code",{className:"text-xs ml-2 text-gray-600 dark:text-gray-400",children:"$(command)"})," or",e.jsx("code",{className:"text-xs ml-2 text-gray-600 dark:text-gray-400",children:""})]})]})]})]})]}),s==="detection"&&e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Detecting Shell Mode Programmatically"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sometimes scripts need to know which mode they're running in, especially when Swadeep at Barrackpore college writes scripts that behave differently in each mode."}),e.jsx(r,{fileModule:u,title:"Detecting Interactive vs Non-Interactive",highlightLines:[3,6,9,12,15]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mt-6",children:[e.jsxs("div",{className:"p-6 bg-gray-50 dark:bg-gray-900 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg text-gray-800 dark:text-gray-100 mb-3",children:"Environment Variables for Detection"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("code",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"$PS1"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Set in interactive shells (primary prompt)"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"$-"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Contains 'i' if shell is interactive"})]}),e.jsxs("div",{children:[e.jsx("code",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"tty -s"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Exit code indicates if connected to terminal"})]})]})]}),e.jsxs("div",{className:"p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg text-blue-800 dark:text-blue-300 mb-3",children:"Practical Detection Code"}),e.jsx("pre",{className:"text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 p-4 rounded-lg",children:`# Check if interactive
if [[ $- == *i* ]]; then
    echo "Interactive shell"
else
    echo "Non-interactive shell"
fi

# Alternative method
if [ -t 0 ]; then
    echo "Connected to terminal"
fi

# Check for PS1 (most reliable)
if [ -z "$PS1" ]; then
    # Non-interactive
    : # Do non-interactive things
else
    # Interactive
    : # Do interactive things
fi`})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:l("bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition-all duration-500","hover:shadow-2xl hover:scale-[1.002] border border-gray-200 dark:border-gray-700",t===2&&"ring-2 ring-amber-500 dark:ring-amber-400"),onMouseEnter:()=>n(2),onMouseLeave:()=>n(null),children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"Login Shells vs Non-Login Shells"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-400 font-bold text-xl",children:"L"})}),e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Login Shell"})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["A shell started when you ",e.jsx("strong",{children:"authenticate"})," to the system. When Tuhina logs into her Shyamnagar college workstation via SSH or console—that's a login shell."]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-700 dark:text-amber-300 mb-2",children:"How to Identify:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"bash --login"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"su - username"}),e.jsx("span",{className:"text-xs text-gray-500",children:"(with hyphen)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-amber-500 rounded-full"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"SSH session start"})]})]})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Reads these startup files:"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm",children:"/etc/profile"}),e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm",children:"~/.bash_profile"}),e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm",children:"~/.bash_login"}),e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-full text-sm",children:"~/.profile"})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center",children:e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-bold text-xl",children:"N"})}),e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Non-Login Shell"})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["A shell started ",e.jsx("strong",{children:"without authentication"}),". When Debangshu opens a new terminal tab in his Naihati lab or runs a script—that's a non-login shell."]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"How to Identify:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"bash"}),e.jsx("span",{className:"text-xs text-gray-500",children:"(without --login)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300",children:"su username"}),e.jsx("span",{className:"text-xs text-gray-500",children:"(without hyphen)"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2 h-2 bg-indigo-500 rounded-full"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"New terminal window/tab"})]})]})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Reads these startup files:"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm",children:"~/.bashrc"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm",children:"/etc/bash.bashrc"})]})]})]})]}),e.jsx(r,{fileModule:b,title:"Login Shell Environment Test",highlightLines:[1,3,6,9,12]}),e.jsxs("div",{className:"p-6 bg-gradient-to-r from-amber-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100 mb-4",children:"Real-World Scenario at Barrackpore College"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Swadeep"})," logs into the college server via SSH (login shell). His",e.jsx("code",{className:"mx-1 text-sm text-amber-600 dark:text-amber-400",children:"~/.bash_profile"}),"sets up his Java and Python paths."]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["He then opens a new terminal tab (non-login shell) where",e.jsx("code",{className:"mx-1 text-sm text-indigo-600 dark:text-indigo-400",children:"~/.bashrc"}),"sets his aliases and prompt. His aliases work but PATH changes from .bash_profile don't apply unless .bashrc sources .bash_profile."]}),e.jsxs("div",{className:"mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Pro Tip: The Universal .bashrc Pattern"}),e.jsx("pre",{className:"text-sm text-gray-700 dark:text-gray-300",children:`# In ~/.bashrc
if [ -f ~/.bash_profile ]; then
    . ~/.bash_profile  # Source login config
fi

# Your non-login shell customizations
alias ll='ls -la'
export PS1='\\u@\\h:\\w\\$ '`})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"The Complete Matrix: 4 Shell Types"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b-2 border-gray-300 dark:border-gray-700",children:[e.jsx("th",{className:"pb-4 pr-8 text-lg font-bold text-gray-800 dark:text-gray-100",children:"Type"}),e.jsx("th",{className:"pb-4 pr-8 text-lg font-bold text-gray-800 dark:text-gray-100",children:"Interactive Login"}),e.jsx("th",{className:"pb-4 pr-8 text-lg font-bold text-gray-800 dark:text-gray-100",children:"Interactive Non-Login"}),e.jsx("th",{className:"pb-4 pr-8 text-lg font-bold text-gray-800 dark:text-gray-100",children:"Non-Interactive Login"}),e.jsx("th",{className:"pb-4 text-lg font-bold text-gray-800 dark:text-gray-100",children:"Non-Interactive Non-Login"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-4 pr-8 font-bold text-emerald-600 dark:text-emerald-400",children:"Example"}),e.jsx("td",{className:"py-4 pr-8",children:e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"SSH login"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-emerald-500 rounded-full"}),e.jsx("span",{children:"Console login"})]})]})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-blue-500 rounded-full"}),e.jsx("span",{children:"New terminal tab"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-blue-500 rounded-full"}),e.jsx("span",{children:"GUI terminal"})]})]})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"space-y-2",children:e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-amber-500 rounded-full"}),e.jsx("span",{children:e.jsx("code",{className:"text-xs",children:'ssh host "script.sh"'})})]})})}),e.jsx("td",{className:"py-4",children:e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-indigo-500 rounded-full"}),e.jsx("span",{children:"Cron job"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 bg-indigo-500 rounded-full"}),e.jsx("span",{children:"Script execution"})]})]})})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-4 pr-8 font-bold text-emerald-600 dark:text-emerald-400",children:"Prompt"}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("code",{className:"px-2 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded text-sm",children:"Yes"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("code",{className:"px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-sm",children:"Yes"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("code",{className:"px-2 py-1 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded text-sm",children:"No"})}),e.jsx("td",{className:"py-4",children:e.jsx("code",{className:"px-2 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded text-sm",children:"No"})})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-4 pr-8 font-bold text-emerald-600 dark:text-emerald-400",children:"Reads .bash_profile"}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-green-500 font-bold",children:"✓"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-gray-400",children:"✗"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-green-500 font-bold",children:"✓"})}),e.jsx("td",{className:"py-4",children:e.jsx("div",{className:"text-gray-400",children:"✗"})})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-4 pr-8 font-bold text-emerald-600 dark:text-emerald-400",children:"Reads .bashrc"}),e.jsxs("td",{className:"py-4 pr-8",children:[e.jsx("div",{className:"text-gray-400",children:"✗"}),e.jsx("span",{className:"text-xs text-gray-500",children:"(unless sourced)"})]}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-green-500 font-bold",children:"✓"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-gray-400",children:"✗"})}),e.jsx("td",{className:"py-4",children:e.jsx("div",{className:"text-gray-400",children:"✗"})})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-4 pr-8 font-bold text-emerald-600 dark:text-emerald-400",children:"Job Control"}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-green-500 font-bold",children:"✓"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-green-500 font-bold",children:"✓"})}),e.jsx("td",{className:"py-4 pr-8",children:e.jsx("div",{className:"text-gray-400",children:"✗"})}),e.jsx("td",{className:"py-4",children:e.jsx("div",{className:"text-gray-400",children:"✗"})})]})]})]})}),e.jsxs("div",{className:"mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100 mb-4",children:"Memory Aid: Tuhina's College Routine"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-emerald-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Morning SSH login"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:["Tuhina logs into college server = ",e.jsx("strong",{children:"Interactive Login"})," (reads .bash_profile)"]})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-blue-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Opens new terminal tab"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:["To run Python script = ",e.jsx("strong",{children:"Interactive Non-Login"})," (reads .bashrc)"]})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-indigo-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Nightly backup runs"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:["Cron executes script = ",e.jsx("strong",{children:"Non-Interactive Non-Login"})," (reads neither)"]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-2xl p-8 border border-red-200 dark:border-red-800",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:"p-3 bg-red-100 dark:bg-red-900 rounded-xl",children:e.jsx("svg",{className:"w-8 h-8 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.342 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-gray-100",children:"Common Pitfalls & Debugging"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-red-700 dark:text-red-300",children:"Beginner Mistakes"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:`"My aliases don't work in SSH!"`}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:[e.jsx("strong",{children:"Problem:"})," Aliases in .bashrc but SSH starts login shell (reads .bash_profile)"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm mt-2",children:[e.jsx("strong",{children:"Solution:"})," Source .bashrc from .bash_profile or use .bash_profile for aliases"]})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:'"Script works manually but fails in cron!"'}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:[e.jsx("strong",{children:"Problem:"})," Cron runs non-interactive non-login shell (no .bashrc/.bash_profile)"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm mt-2",children:[e.jsx("strong",{children:"Solution:"})," Set full PATH and environment in script or use wrapper script"]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-red-700 dark:text-red-300",children:"Debugging Commands"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:"echo $0          # Prints shell name with leading dash for login"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:'shopt -q login_shell && echo "Login" || echo "Non-login"'}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:'[[ $- == *i* ]] && echo "Interactive" || echo "Non-interactive"'}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block p-3 bg-gray-50 dark:bg-gray-900 rounded",children:'echo "PS1: $PS1"  # Empty in non-interactive'})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Hint Section"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Think about:"})," Why does",e.jsx("code",{className:"mx-1 text-sm text-gray-700 dark:text-gray-300",children:"su - username"}),"behave differently from",e.jsx("code",{className:"mx-1 text-sm text-gray-700 dark:text-gray-300",children:"su username"}),"?"]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:[e.jsx("strong",{children:"Observe carefully:"})," Check your environment variables in different shell types. Notice which ones are missing in non-interactive mode."]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-8 border border-emerald-200 dark:border-emerald-800",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100",children:"Best Practices & Professional Habits"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-700 dark:text-emerald-300",children:"Configuration Strategy"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"The Unified Approach"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Keep environment variables in .bash_profile, aliases in .bashrc, and source .bash_profile from .bashrc"}),e.jsx("pre",{className:"text-xs text-gray-700 dark:text-gray-300 mt-3 bg-gray-50 dark:bg-gray-900 p-3 rounded",children:`# ~/.bash_profile
export JAVA_HOME=/usr/lib/jvm/java-11
export PATH="$JAVA_HOME/bin:$PATH"

# ~/.bashrc
if [ -f ~/.bash_profile ]; then
    . ~/.bash_profile
fi
alias ll='ls -la'
alias gs='git status'`})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Script Portability"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Always set PATH and environment in scripts that might run non-interactively"}),e.jsx("pre",{className:"text-xs text-gray-700 dark:text-gray-300 mt-3 bg-gray-50 dark:bg-gray-900 p-3 rounded",children:`#!/bin/bash
# Set environment explicitly
export PATH="/usr/local/bin:/usr/bin:/bin"
export LANG="en_US.UTF-8"
# Rest of script...`})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-700 dark:text-emerald-300",children:"Testing & Verification"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Test in All Modes"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-600 dark:text-gray-400",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"→"}),e.jsxs("span",{children:["Test scripts with",e.jsx("code",{className:"mx-1 text-xs",children:'bash -c "your_script"'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"→"}),e.jsxs("span",{children:["Test login shell behavior with",e.jsx("code",{className:"mx-1 text-xs",children:'bash --login -c "echo test"'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"→"}),e.jsxs("span",{children:["Simulate cron with",e.jsx("code",{className:"mx-1 text-xs",children:"env -i /bin/bash your_script.sh"})]})]})]})]}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-800 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-100 mb-2",children:"Debug Wrapper Script"}),e.jsx("pre",{className:"text-xs text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 p-3 rounded",children:`#!/bin/bash
# debug_wrapper.sh - Test script in different modes
echo "=== Testing in different modes ==="
echo "1. Interactive Login:"
bash --login -i <<'EOF'
    echo "  PS1: $PS1"
    echo "  Shell type: $0"
EOF

echo -e "
2. Non-Interactive Non-Login:"
bash -c "echo '  PS1: $PS1'; echo '  Shell type: $0'"`})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.7s"},children:e.jsx("div",{className:"bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-xl border-2 border-emerald-200 dark:border-emerald-800 transition-all duration-500 hover:shadow-2xl hover:border-emerald-300 dark:hover:border-emerald-600",children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-8 items-start",children:[e.jsx("div",{className:"md:w-1/4",children:e.jsx("div",{className:"bg-gradient-to-br from-emerald-500 to-teal-600 p-1 rounded-xl inline-block",children:e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-lg",children:[e.jsx("div",{className:"w-24 h-24 mx-auto bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900 dark:to-teal-900 rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-3xl font-bold text-emerald-600 dark:text-emerald-300",children:"SH"})}),e.jsx("h4",{className:"text-center font-bold text-lg mt-4 text-gray-800 dark:text-gray-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"27 Years Experience"})]})})}),e.jsxs("div",{className:"md:w-3/4",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("svg",{className:"w-8 h-8 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-6 bg-white dark:bg-gray-800 rounded-xl border border-emerald-100 dark:border-emerald-900",children:[e.jsx("h4",{className:"font-bold text-lg text-emerald-700 dark:text-emerald-300 mb-4",children:"The #1 Debugging Skill in Shell Scripting"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["In my 27 years teaching at Ichapur and Barrackpore institutes, I've seen this pattern countless times: ",e.jsx("strong",{children:"A script works perfectly when run manually but fails in cron."})]}),e.jsx("div",{className:"mb-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border-l-4 border-amber-500",children:e.jsxs("p",{className:"text-amber-800 dark:text-amber-300",children:[e.jsx("strong",{children:"Reason:"})," Interactive shells inherit your environment—PATH, variables, current directory. Non-interactive shells start with a clean environment."]})}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-emerald-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"Always test in clean environment:"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:["Use ",e.jsx("code",{className:"text-xs",children:"env -i bash script.sh"})," to simulate cron environment"]})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-emerald-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"The hyphen matters:"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:["When Swadeep uses ",e.jsx("code",{className:"text-xs",children:"su - user"})," (with hyphen), he gets a login shell with that user's environment. Without hyphen, he keeps his own environment."]})]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"text-emerald-500 font-bold mt-1",children:"•"}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-gray-800 dark:text-gray-100",children:"SSH command execution is tricky:"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 text-sm mt-1",children:[e.jsx("code",{className:"text-xs",children:'ssh host "command"'})," runs a non-interactive login shell. Tuhina at Shyamnagar needs to know it reads .bash_profile but not .bashrc."]})]})]})]})]}),e.jsxs("div",{className:"pt-6 border-t border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400 italic",children:`"Remember: Shell type determines environment inheritance. Interactive shells know about you, non-interactive shells don't. Login shells authenticate, non-login shells inherit. Master these distinctions, and you'll debug 80% of shell environment issues."`}),e.jsxs("div",{className:"mt-4 flex flex-wrap gap-2",children:[e.jsx("span",{className:"text-sm px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full",children:"Email: sukantahui@codernaccotax.co.in"}),e.jsx("span",{className:"text-sm px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full",children:"Mobile: 7003756860"})]})]})]})]})]})})}),e.jsx("section",{className:"motion-safe:fade-slide-up opacity-0",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white",children:[e.jsx("h2",{className:"text-3xl font-bold mb-8",children:"Mini Checklist: Shell Mode Mastery"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"Interactive Shell"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-emerald-600 font-bold",children:"✓"})}),e.jsx("span",{children:"Has PS1 variable set"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-emerald-600 font-bold",children:"✓"})}),e.jsx("span",{children:"Supports job control"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-emerald-600 font-bold",children:"✓"})}),e.jsx("span",{children:"Reads from terminal"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"Login Shell"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-teal-600 font-bold",children:"✓"})}),e.jsx("span",{children:"Reads .bash_profile"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-teal-600 font-bold",children:"✓"})}),e.jsx("span",{children:'Shell name starts with "-"'})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-teal-600 font-bold",children:"✓"})}),e.jsx("span",{children:"Authenticates user"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold",children:"Debugging Steps"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-white bg-blue-600 rounded-full font-bold p-1",children:"1"})}),e.jsx("span",{children:"Check $- for 'i'"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-white bg-blue-600 rounded-full font-bold p-1",children:"2"})}),e.jsx("span",{children:"Test with env -i"})]}),e.jsxs("li",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-white rounded-full flex items-center justify-center",children:e.jsx("span",{className:"text-white bg-blue-600 rounded-full font-bold p-1",children:"3"})}),e.jsx("span",{children:"Check shell name ($0)"})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-white/20 rounded-xl backdrop-blur-sm",children:[e.jsx("h4",{className:"text-xl font-bold mb-4",children:"Next Topic Preview"}),e.jsxs("p",{className:"opacity-90",children:[e.jsx("strong",{children:"Topic 2:"})," Bash startup files (.bashrc, .bash_profile, .profile). Learn exactly when each file loads and how to organize your shell configuration properly."]})]})]})})]}),e.jsx("footer",{className:"max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{children:"© Shell Scripting Mastery • Topic 1: Shell Modes • Barrackpore Learning Series"}),e.jsx("p",{className:"text-sm mt-2",children:"Real examples from Shyamnagar, Ichapur, and Naihati college environments"})]})})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),y=`#!/bin/bash
# ~/.bashrc - Bash configuration for interactive non-login shells
# Runs for every new terminal window (non-login)

# If not running interactively, don't do anything
case $- in
    *i*) ;;
      *) return;;
esac

# Source global definitions
if [ -f /etc/bashrc ]; then
    . /etc/bashrc
fi

# ========== ALIASES ==========
alias ll='ls -la'
alias la='ls -A'
alias l='ls -CF'
alias grep='grep --color=auto'
alias fgrep='fgrep --color=auto'
alias egrep='egrep --color=auto'

# Git aliases
alias gs='git status'
alias ga='git add'
alias gc='git commit'
alias gd='git diff'

# Navigation aliases
alias ..='cd ..'
alias ...='cd ../..'
alias ....='cd ../../..'

# Safety aliases
alias rm='rm -i'
alias cp='cp -i'
alias mv='mv -i'

# ========== FUNCTIONS ==========
# Quick directory listing with tree (if available)
if command -v tree &> /dev/null; then
    function tre() {
        tree -aC -I '.git|node_modules|__pycache__' --dirsfirst "$@" | less -FRNX
    }
fi

# Extract function for different archive types
extract() {
    if [ -f "$1" ]; then
        case "$1" in
            *.tar.bz2)   tar xjf "$1"     ;;
            *.tar.gz)    tar xzf "$1"     ;;
            *.bz2)       bunzip2 "$1"     ;;
            *.rar)       unrar x "$1"     ;;
            *.gz)        gunzip "$1"      ;;
            *.tar)       tar xf "$1"      ;;
            *.tbz2)      tar xjf "$1"     ;;
            *.tgz)       tar xzf "$1"     ;;
            *.zip)       unzip "$1"       ;;
            *.Z)         uncompress "$1"  ;;
            *.7z)        7z x "$1"        ;;
            *)           echo "'$1' cannot be extracted via extract()" ;;
        esac
    else
        echo "'$1' is not a valid file"
    fi
}

# ========== SHELL OPTIONS ==========
# Append to history file instead of overwriting
shopt -s histappend
# Save multi-line commands as one line
shopt -s cmdhist
# Check window size and update LINES/COLUMNS
shopt -s checkwinsize

# ========== HISTORY SETTINGS ==========
# Don't put duplicate lines or lines starting with space in history
HISTCONTROL=ignoreboth
# History length
HISTSIZE=1000
HISTFILESIZE=2000

# ========== PROMPT CUSTOMIZATION ==========
# Set variable identifying the chroot you work in (used in prompt below)
if [ -z "\${debian_chroot:-}" ] && [ -r /etc/debian_chroot ]; then
    debian_chroot=$(cat /etc/debian_chroot)
fi

# Set a fancy prompt (non-color, unless we know we want color)
case "$TERM" in
    xterm-color|*-256color) color_prompt=yes;;
esac

if [ -n "$force_color_prompt" ]; then
    if [ -x /usr/bin/tput ] && tput setaf 1 >&/dev/null; then
        color_prompt=yes
    else
        color_prompt=
    fi
fi

if [ "$color_prompt" = yes ]; then
    PS1='\${debian_chroot:+($debian_chroot)}\\[\\033[01;32m\\]\\u@\\h\\[\\033[00m\\]:\\[\\033[01;34m\\]\\w\\[\\033[00m\\]\\$ '
else
    PS1='\${debian_chroot:+($debian_chroot)}\\u@\\h:\\w\\$ '
fi
unset color_prompt force_color_prompt

# If this is an xterm set title to user@host:dir
case "$TERM" in
xterm*|rxvt*)
    PS1="\\[\\e]0;\${debian_chroot:+($debian_chroot)}\\u@\\h: \\w\\a\\]$PS1"
    ;;
*)
    ;;
esac

# ========== COMPLETION ==========
# Enable programmable completion features
if ! shopt -oq posix; then
  if [ -f /usr/share/bash-completion/bash_completion ]; then
    . /usr/share/bash-completion/bash_completion
  elif [ -f /etc/bash_completion ]; then
    . /etc/bash_completion
  fi
fi

# ========== LOCAL SETTINGS ==========
# Source local bashrc if exists
if [ -f ~/.bashrc_local ]; then
    . ~/.bashrc_local
fi`,j=`#!/bin/bash
# ~/.bash_profile - Bash configuration for login shells
# Executed only for login shells (SSH, console login, bash --login)

# ========== ENVIRONMENT VARIABLES ==========
# These should be set in login shells so they're available everywhere

# Editor preference
export EDITOR='vim'
export VISUAL='vim'

# Add user local bin to PATH if it exists
if [ -d "$HOME/.local/bin" ]; then
    export PATH="$HOME/.local/bin:$PATH"
fi

# Add custom scripts directory to PATH
if [ -d "$HOME/bin" ]; then
    export PATH="$HOME/bin:$PATH"
fi

# Python virtualenvwrapper
export WORKON_HOME="$HOME/.virtualenvs"
export VIRTUALENVWRAPPER_PYTHON=/usr/bin/python3
if [ -f /usr/local/bin/virtualenvwrapper.sh ]; then
    source /usr/local/bin/virtualenvwrapper.sh
fi

# Go language
export GOPATH="$HOME/go"
export PATH="$PATH:$GOPATH/bin"

# Node Version Manager (nvm)
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \\. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \\. "$NVM_DIR/bash_completion"

# Java
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64

# ========== SECURITY SETTINGS ==========
# Set secure umask (read/write for user, read for group/others)
umask 022

# ========== LOCALE SETTINGS ==========
export LANG='en_US.UTF-8'
export LC_ALL='en_US.UTF-8'

# ========== APPLICATION-SPECIFIC ==========
# Docker
export DOCKER_BUILDKIT=1

# PostgreSQL
export PGDATA="$HOME/postgres_data"

# ========== SOURCE .bashrc ==========
# Always source .bashrc for consistent shell experience
if [ -f ~/.bashrc ]; then
    . ~/.bashrc
fi

# ========== LOGIN-SPECIFIC ACTIONS ==========
# Display system information on login
if [ -t 0 ]; then
    echo "Welcome back, $(whoami)!"
    echo "System: $(uname -srm)"
    echo "Uptime: $(uptime -p)"
    echo ""
fi

# ========== LOCAL LOGIN SETTINGS ==========
# Source local bash_profile if exists
if [ -f ~/.bash_profile_local ]; then
    . ~/.bash_profile_local
fi`,k=`#!/bin/sh
# ~/.profile - Bourne shell compatible profile
# Executed by login shells when .bash_profile doesn't exist
# Good for cross-shell compatibility

# ========== CROSS-SHELL ENVIRONMENT ==========
# These settings work in bash, sh, dash, ksh, etc.

# Set PATH so it includes user's private bin if it exists
if [ -d "$HOME/bin" ]; then
    PATH="$HOME/bin:$PATH"
fi

if [ -d "$HOME/.local/bin" ]; then
    PATH="$HOME/.local/bin:$PATH"
fi

# Set default editor (works across shells)
if [ -n "$(command -v vim)" ]; then
    EDITOR=vim
elif [ -n "$(command -v vi)" ]; then
    EDITOR=vi
elif [ -n "$(command -v nano)" ]; then
    EDITOR=nano
fi
export EDITOR

# Locale settings
export LANG=en_US.UTF-8
export LC_ALL=en_US.UTF-8

# History settings for shells that support it
if [ -n "$BASH_VERSION" ]; then
    HISTSIZE=1000
    HISTFILESIZE=2000
    HISTCONTROL=ignoreboth
    export HISTSIZE HISTFILESIZE HISTCONTROL
fi

# ========== APPLICATION PATHS ==========
# Java
if [ -d "/usr/lib/jvm/java-11-openjdk-amd64" ]; then
    JAVA_HOME="/usr/lib/jvm/java-11-openjdk-amd64"
    PATH="$JAVA_HOME/bin:$PATH"
    export JAVA_HOME
fi

# Go
if [ -d "$HOME/go" ]; then
    GOPATH="$HOME/go"
    PATH="$PATH:$GOPATH/bin"
    export GOPATH
fi

# ========== SHELL-SPECIFIC SOURCING ==========
# Source bashrc if we're in bash
if [ -n "$BASH_VERSION" ]; then
    if [ -f "$HOME/.bashrc" ]; then
        . "$HOME/.bashrc"
    fi
fi

# Source zshrc if we're in zsh
if [ -n "$ZSH_VERSION" ]; then
    if [ -f "$HOME/.zshrc" ]; then
        . "$HOME/.zshrc"
    fi
fi

# ========== WELCOME MESSAGE ==========
# Only show in interactive shells
case "$-" in
    *i*)
        echo "Welcome to $(hostname) - $(date)"
        echo "Shell: $SHELL"
        ;;
esac

# ========== EXPORT PATH LAST ==========
export PATH

# ========== LOCAL PROFILE ==========
# Source local profile if exists
if [ -f "$HOME/.profile_local" ]; then
    . "$HOME/.profile_local"
fi`,v=`#!/bin/bash
# login_flow.sh - Test script to understand bash startup file execution
# Run this script to see which startup files get loaded in different scenarios

echo "=== Testing Bash Startup File Execution ==="
echo ""

# Create test startup files
create_test_files() {
    echo "Creating test startup files..."
    
    # Create .bashrc test
    cat > /tmp/test_bashrc << 'EOF'
echo "[.bashrc] Loaded at $(date)"
export TEST_BASHRC="loaded"
EOF
    
    # Create .bash_profile test
    cat > /tmp/test_bash_profile << 'EOF'
echo "[.bash_profile] Loaded at $(date)"
export TEST_BASH_PROFILE="loaded"
if [ -f /tmp/test_bashrc ]; then
    source /tmp/test_bashrc
fi
EOF
    
    # Create .profile test
    cat > /tmp/test_profile << 'EOF'
echo "[.profile] Loaded at $(date)"
export TEST_PROFILE="loaded"
EOF
}

cleanup_test_files() {
    echo "Cleaning up test files..."
    rm -f /tmp/test_bashrc /tmp/test_bash_profile /tmp/test_profile
}

run_test() {
    local description="$1"
    local command="$2"
    
    echo ""
    echo "--- $description ---"
    echo "Command: $command"
    echo "Output:"
    
    # Set test files as our startup files
    export BASHRC_TEST=/tmp/test_bashrc
    export BASH_PROFILE_TEST=/tmp/test_bash_profile
    export PROFILE_TEST=/tmp/test_profile
    
    eval "$command"
    
    echo "Environment variables set:"
    env | grep TEST_ | sort || echo "No TEST_ variables found"
}

# Main execution
create_test_files

echo ""
echo "1. Login Shell Test (simulates SSH login)"
run_test "Login Shell" "bash --login -c 'echo \\"Shell type: login\\" && env | grep -E \\"(TEST_|BASH)\\"'"

echo ""
echo "2. Non-Login Interactive Shell Test (simulates new terminal)"
run_test "Non-Login Shell" "bash -i -c 'echo \\"Shell type: non-login interactive\\" && env | grep -E \\"(TEST_|BASH)\\"' <<< 'exit'"

echo ""
echo "3. Non-Interactive Shell Test (simulates script execution)"
run_test "Non-Interactive Shell" "bash -c 'echo \\"Shell type: non-interactive\\" && env | grep -E \\"(TEST_|BASH)\\"'"

echo ""
echo "4. With BASH_ENV set"
export BASH_ENV=/tmp/test_bashrc
run_test "With BASH_ENV" "bash -c 'echo \\"BASH_ENV test\\" && echo \\"TEST_BASHRC=\\$TEST_BASHRC\\"'"
unset BASH_ENV

echo ""
echo "5. Direct sourcing test"
echo "Sourcing .bash_profile directly:"
source /tmp/test_bash_profile
echo "TEST_BASH_PROFILE=$TEST_BASH_PROFILE"
echo "TEST_BASHRC=$TEST_BASHRC"

cleanup_test_files

echo ""
echo "=== Summary ==="
echo "• Login shells: Read /etc/profile, then ~/.bash_profile or ~/.profile"
echo "• Non-login interactive shells: Read ~/.bashrc only"
echo "• Non-interactive shells: Read BASH_ENV if set, otherwise nothing"
echo ""
echo "Best Practice: Put environment variables in .bash_profile/.profile"
echo "               Put aliases and functions in .bashrc"
echo "               Source .bashrc from .bash_profile"`,N=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto animate-[fadeInUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"mb-10 animate-[fadeInUp_0.8s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent",children:"Topic 2: Bash Startup Files"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"Mastering .bashrc, .bash_profile, and .profile for shell customization"})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-5 rounded-xl border border-blue-200 dark:border-blue-800/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsx("div",{children:e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Bash startup files are configuration files that run automatically when you start a shell session. They allow you to customize your environment, set aliases, define functions, and configure your shell's behavior. Understanding when each file loads is crucial for effective shell customization."})})]})})]}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Bash Startup File Flow"]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"mb-8",children:e.jsxs("svg",{className:"w-full h-auto",viewBox:"0 0 800 400",xmlns:"http://www.w3.org/2000/svg",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#3b82f6"})}),e.jsxs("linearGradient",{id:"terminalGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#1e40af"}),e.jsx("stop",{offset:"100%",stopColor:"#3b82f6"})]})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",onMouseEnter:s=>s.currentTarget.style.opacity="1",onMouseLeave:s=>s.currentTarget.style.opacity="0.9",children:[e.jsx("rect",{x:"50",y:"50",width:"150",height:"60",rx:"8",fill:"url(#terminalGradient)",className:"transition-all duration-300 hover:stroke-blue-400 hover:stroke-2"}),e.jsx("text",{x:"125",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"Login Shell"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M200 80 L300 80",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"250",y:"70",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"First"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"300",y:"50",width:"200",height:"60",rx:"8",fill:"#f59e0b",className:"transition-all duration-300 hover:fill-amber-500"}),e.jsx("text",{x:"400",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"/etc/profile"}),e.jsx("animate",{attributeName:"fill",values:"#f59e0b;#fbbf24;#f59e0b",dur:"3s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M500 80 L600 80",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"550",y:"70",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Then"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"600",y:"30",width:"150",height:"40",rx:"6",fill:"#10b981",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"675",y:"55",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"~/.bash_profile"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"600",y:"80",width:"150",height:"40",rx:"6",fill:"#10b981",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"675",y:"105",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"~/.profile"})]}),e.jsx("text",{x:"600",y:"130",textAnchor:"start",fill:"#9ca3af",className:"font-sans text-xs",children:"(whichever exists)"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"200",width:"150",height:"60",rx:"8",fill:"#8b5cf6",className:"transition-all duration-300 hover:stroke-purple-400 hover:stroke-2"}),e.jsx("text",{x:"125",y:"235",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"Non-Login Shell"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("path",{d:"M200 230 L350 230",stroke:"#8b5cf6",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"275",y:"220",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Only"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"200",width:"150",height:"60",rx:"8",fill:"#ef4444",className:"transition-all duration-300 hover:fill-red-500"}),e.jsx("text",{x:"425",y:"235",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"~/.bashrc"}),e.jsx("animate",{attributeName:"fill",values:"#ef4444;#f87171;#ef4444",dur:"3s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"300",width:"150",height:"60",rx:"8",fill:"#6b7280",className:"transition-all duration-300 hover:stroke-gray-400 hover:stroke-2"}),e.jsx("text",{x:"125",y:"335",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"Script/Non-Interactive"})]}),e.jsx("path",{d:"M200 330 L350 330",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("text",{x:"275",y:"320",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Only"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"300",width:"200",height:"60",rx:"8",fill:"#9ca3af",className:"transition-all duration-300 hover:fill-gray-400"}),e.jsx("text",{x:"450",y:"335",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"BASH_ENV or env"})]}),e.jsx("rect",{x:"500",y:"350",width:"250",height:"40",rx:"6",fill:"#1f2937",fillOpacity:"0.8"}),e.jsx("text",{x:"510",y:"370",fill:"#60a5fa",className:"font-sans text-xs",children:"Login Shell: Reads .bash_profile/.profile"}),e.jsx("text",{x:"510",y:"385",fill:"#a78bfa",className:"font-sans text-xs",children:"Non-Login: Reads .bashrc only"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsxs("h3",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),".bashrc"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Runs for ",e.jsx("strong",{children:"non-login interactive shells"}),". Contains aliases, functions, and shell options."]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-800 transition-all duration-300 hover:shadow-lg hover:border-green-300 dark:hover:border-green-700",children:[e.jsxs("h3",{className:"font-bold text-green-700 dark:text-green-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),".bash_profile"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Runs for ",e.jsx("strong",{children:"login shells"}),". Should source .bashrc and set environment variables."]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 transition-all duration-300 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsxs("h3",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),".profile"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Bourne shell compatible. Used when .bash_profile doesn't exist. Good for cross-shell compatibility."})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.3s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"File Purposes & Differences"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsx("h3",{className:"font-bold text-xl text-blue-600 dark:text-blue-400 mb-3",children:"~/.bashrc (Bash Run Commands)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["This file is executed for ",e.jsx("strong",{children:"every non-login interactive shell"}),". When you open a new terminal window (that's not a login shell) or start a new interactive bash session, this file runs."]}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.282 16.5c-.77.833.192 2.5 1.732 2.5z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-yellow-800 dark:text-yellow-300 font-semibold",children:"When is .bashrc executed?"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-400 text-sm mt-1",children:["• Opening a new terminal tab/window (non-login)",e.jsx("br",{}),"• Running ",e.jsx("code",{className:"text-xs bg-yellow-100 dark:bg-yellow-900 px-1 rounded",children:"bash"})," from within bash",e.jsx("br",{}),"• ",e.jsx("strong",{children:"NOT"})," when logging in via SSH or console"]})]})]})}),e.jsx(r,{fileModule:y,title:"Typical .bashrc Contents",highlightLines:[1,3,5,7,9,11]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-green-300 dark:hover:border-green-700",children:[e.jsx("h3",{className:"font-bold text-xl text-green-600 dark:text-green-400 mb-3",children:"~/.bash_profile (Bash Login Profile)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["This file is executed only for ",e.jsx("strong",{children:"login shells"}),". When you log in to the system via SSH, console, or start a login shell with ",e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"bash --login"}),", this file runs."]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-blue-800 dark:text-blue-300 font-semibold",children:"Best Practice Pattern"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400 text-sm mt-1",children:["A good .bash_profile should:",e.jsx("br",{}),"1. Source .bashrc for consistency",e.jsx("br",{}),"2. Set environment variables (PATH, EDITOR, etc.)",e.jsx("br",{}),"3. Run login-specific commands"]})]})]})}),e.jsx(r,{fileModule:j,title:"Recommended .bash_profile Structure",highlightLines:[1,3,5,7,9,11]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsx("h3",{className:"font-bold text-xl text-purple-600 dark:text-purple-400 mb-3",children:"~/.profile (Universal Profile)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["This is the Bourne shell (sh) compatible profile file. Bash will read this if ",e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"~/.bash_profile"})," doesn't exist. It's useful for cross-shell compatibility when you might use other shells like dash, ksh, or zsh."]}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-600 p-4",children:e.jsxs("div",{className:"flex",children:[e.jsx("svg",{className:"w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-purple-800 dark:text-purple-300 font-semibold",children:"When to use .profile?"}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400 text-sm mt-1",children:["• When you use multiple shells (bash, sh, dash)",e.jsx("br",{}),"• For system-wide environment variables",e.jsx("br",{}),"• When creating portable shell configurations"]})]})]})}),e.jsx(r,{fileModule:k,title:"Example .profile File",highlightLines:[1,3,5,7,9]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Real-World Examples & Common Configurations"]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-5 rounded-xl border border-orange-200 dark:border-orange-800 transition-all duration-300 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"})}),"Student Scenario: Swadeep's Development Setup"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Swadeep, a student from Barrackpore, needs to set up his Python development environment. He wants different configurations for his college projects vs personal projects."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"1"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In ",e.jsx("strong",{children:".bashrc"}),": Aliases for quick navigation to project folders"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"2"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In ",e.jsx("strong",{children:".bash_profile"}),": Set Python virtualenv wrapper and PATH"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Creates a function in .bashrc to switch between college and personal projects"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 transition-all duration-300 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),"System Admin: Tuhina's Server Configuration"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Tuhina, a system administrator from Shyamnagar, manages multiple servers. She needs consistent environment across all servers."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"1"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Uses ",e.jsx("strong",{children:".profile"})," for cross-shell compatibility (some servers use dash)"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"2"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In ",e.jsx("strong",{children:".bashrc"}),": SSH aliases, monitoring shortcuts, safety aliases"]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Sets umask and history settings in .bash_profile for security"})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(r,{fileModule:v,title:"Login Flow Testing Script",highlightLines:[1,3,5,7,9,11,13,15]})})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Common Pitfalls & Beginner Mistakes"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Mistake 1: Putting everything in .bashrc"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Beginners often put all configurations in .bashrc, forgetting that environment variables set here won't persist in child processes."}),e.jsx("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:e.jsxs("p",{className:"text-red-800 dark:text-red-300 font-mono text-sm",children:["# Wrong - PATH won't be available in scripts",e.jsx("br",{}),'export PATH="$PATH:/new/path"  # In .bashrc']})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Mistake 2: Not sourcing .bashrc from .bash_profile"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"When .bash_profile exists, .bashrc won't run for login shells unless explicitly sourced. This leads to inconsistent environments."}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:e.jsxs("p",{className:"text-green-800 dark:text-green-300 font-mono text-sm",children:["# Correct approach in .bash_profile",e.jsx("br",{}),"if [ -f ~/.bashrc ]; then",e.jsx("br",{}),"  . ~/.bashrc",e.jsx("br",{}),"fi"]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Mistake 3: Infinite recursion in sourcing"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Accidentally creating circular sourcing (e.g., .bashrc sources .bash_profile which sources .bashrc...)."}),e.jsx("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:e.jsxs("p",{className:"text-red-800 dark:text-red-300 font-mono text-sm",children:["# DANGER - Infinite loop!",e.jsx("br",{}),"# In .bashrc:",e.jsx("br",{}),"source ~/.bash_profile  # Bad!",e.jsx("br",{}),e.jsx("br",{}),"# In .bash_profile:",e.jsx("br",{}),"source ~/.bashrc  # Also bad!"]})})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-6 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Best Practices & Professional Tips"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Organization Strategy"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Separate aliases, functions, and environment variables into different files"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use conditional checks for interactive shells"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Keep .bash_profile minimal - source everything else"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Portability Tips"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use .profile for system-wide environment variables"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Test configurations in different shell types"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Version control your dotfiles with Git"})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10 rounded-2xl shadow-lg p-6 border border-violet-200 dark:border-violet-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-violet-600 dark:text-violet-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Mini Checklist: What to Remember"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"1"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Login Shells"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Read .bash_profile or .profile"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"2"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Non-Login Shells"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Read .bashrc only"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"3"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Source Order"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Always source .bashrc from .bash_profile"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"4"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Environment Vars"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Set in login shell files"})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 rounded-2xl shadow-lg p-6 border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600 dark:text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Corner: Questions to Ponder"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Think about..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Why would Abhronila, setting up a server in Ichapur, care about the difference between .bash_profile and .bashrc?"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Observe carefully..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"What happens when Debangshu creates a script that runs from cron? Which startup files get read?"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Try changing this..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Move an alias from .bashrc to .bash_profile. How does it affect your SSH sessions vs local terminal?"})]})]})]})}),e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s]",children:e.jsx("div",{className:"bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-slate-300 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:border-blue-400 dark:hover:border-blue-600",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})})}),e.jsxs("div",{className:"flex-grow",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Sukanta Hui • 27 years experience"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full",children:"sukantahui@codernaccotax.co.in"})]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600 p-4 rounded-r-lg mb-4",children:e.jsxs("p",{className:"text-blue-800 dark:text-blue-300",children:[e.jsx("strong",{children:"Remember:"}),' The golden rule for Bash startup files is "Environment variables in login shells, everything else in .bashrc." Think of .bash_profile as your login suit and .bashrc as your daily casual wear. Your login suit sets up your formal environment, while casual wear has your handy tools and shortcuts.']})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Classroom Tip"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Have students create a simple test in each file to see when they load:",e.jsx("code",{className:"block text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded mt-2",children:'echo "Loading .bashrc"'})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Insight"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"In production, use .profile for system-wide env vars and keep user-specific aliases in .bashrc. This ensures consistency across different shell types and user sessions."})]})]})]})]})})})]}),e.jsx("style",{jsx:!0,children:`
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
                
                @media (prefers-reduced-motion: reduce) {
                    .animate-\\[fadeInUp_0\\.8s_ease-out\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.1s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.2s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.3s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.4s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.5s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.6s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.7s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.8s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.9s\\] {
                        animation: none;
                        opacity: 1;
                        transform: none;
                    }
                }
            `})]}),R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),w=`#!/bin/bash
# PATH Examples - Viewing and Modifying PATH

echo "=== Understanding PATH Variable ==="
echo ""

# 1. View current PATH
echo "1. Current PATH variable:"
echo "$PATH"
echo ""

# 2. Show PATH in readable format
echo "2. PATH directories (one per line):"
echo "$PATH" | tr ':' '\\n' | nl
echo ""

# 3. Check if a directory is in PATH
check_in_path() {
    local dir_to_check="$1"
    if echo "$PATH" | tr ':' '\\n' | grep -q "^$dir_to_check$"; then
        echo "✓ $dir_to_check is in PATH"
    else
        echo "✗ $dir_to_check is NOT in PATH"
    fi
}

echo "3. Checking common directories:"
check_in_path "/usr/local/bin"
check_in_path "/usr/bin"
check_in_path "/bin"
check_in_path "$HOME/bin"
echo ""

# 4. Add directory to PATH temporarily
echo "4. Adding ~/scripts to PATH (temporary):"
export PATH="$PATH:$HOME/scripts"
echo "New PATH: $PATH"
echo ""

# 5. Add directory to PATH (prepend - higher priority)
echo "5. Adding /opt/myapp/bin to beginning of PATH:"
export PATH="/opt/myapp/bin:$PATH"
echo "New PATH: $PATH"
echo ""

# 6. Remove duplicate entries from PATH
echo "6. Cleaning duplicate PATH entries:"
clean_path=$(echo "$PATH" | awk -v RS=: '!a[$0]++' | paste -sd:)
export PATH="$clean_path"
echo "Cleaned PATH: $PATH"
echo ""

# 7. Check which executable will be run
echo "7. Checking command locations:"
commands_to_check=("ls" "python3" "bash" "git" "docker")
for cmd in "\${commands_to_check[@]}"; do
    location=$(which "$cmd" 2>/dev/null || echo "Not found")
    echo "  $cmd -> $location"
done
echo ""

# 8. Create user bin directory if it doesn't exist
echo "8. Setting up personal bin directory:"
if [ ! -d "$HOME/bin" ]; then
    echo "Creating $HOME/bin directory..."
    mkdir -p "$HOME/bin"
    echo "Add to .bashrc: export PATH=\\"\\$PATH:\\$HOME/bin\\""
else
    echo "$HOME/bin already exists"
fi
echo ""

echo "=== PATH Management Tips ==="
echo "• Use 'export PATH=\\$PATH:/new/path' to append"
echo "• Use 'export PATH=/new/path:\\$PATH' to prepend"
echo "• Never include '.' in PATH for security"
echo "• Check with 'which command' before troubleshooting"`,_=`#!/bin/bash
# Command Location Examples

echo "=== How Shell Locates Commands ==="
echo ""

# Create test directories and executables
setup_test() {
    echo "Setting up test environment..."
    mkdir -p /tmp/test_bin1 /tmp/test_bin2 /tmp/test_bin3
    
    # Create different versions of 'myapp'
    echo '#!/bin/bash
echo "Running myapp from /tmp/test_bin1 - Version 1.0"' > /tmp/test_bin1/myapp
    chmod +x /tmp/test_bin1/myapp
    
    echo '#!/bin/bash
echo "Running myapp from /tmp/test_bin2 - Version 2.0"' > /tmp/test_bin2/myapp
    chmod +x /tmp/test_bin2/myapp
    
    echo '#!/bin/bash
echo "Running myapp from /tmp/test_bin3 - Version 3.0"' > /tmp/test_bin3/myapp
    chmod +x /tmp/test_bin3/myapp
    
    # Create an alias
    echo '#!/bin/bash
echo "This is an actual script, not an alias"' > /tmp/test_bin1/myalias
    chmod +x /tmp/test_bin1/myalias
}

cleanup_test() {
    echo "Cleaning up test environment..."
    rm -rf /tmp/test_bin1 /tmp/test_bin2 /tmp/test_bin3
}

setup_test

echo ""
echo "1. Understanding 'which' command:"
echo "   which ls: $(which ls)"
echo "   which bash: $(which bash)"
echo "   which myapp: $(which myapp 2>/dev/null || echo 'Not found')"
echo ""

echo "2. Understanding 'type' command:"
echo "   type ls:"
type ls
echo ""
echo "   type cd:"
type cd
echo ""
echo "   type ll:"
type ll 2>/dev/null || echo "ll: not found"
echo ""

echo "3. PATH search order demonstration:"
echo "   Setting PATH with multiple myapp versions..."
OLD_PATH="$PATH"
export PATH="/tmp/test_bin1:/tmp/test_bin2:/tmp/test_bin3:$PATH"

echo "   PATH order:"
echo "$PATH" | tr ':' '\\n' | grep test_bin | nl
echo ""

echo "   Running 'myapp':"
myapp
echo ""

echo "4. Changing PATH order changes which version runs:"
export PATH="/tmp/test_bin3:/tmp/test_bin2:/tmp/test_bin1:$PATH"
echo "   New PATH order (reversed):"
echo "$PATH" | tr ':' '\\n' | grep test_bin | nl
echo ""

echo "   Running 'myapp' now:"
myapp
echo ""

echo "5. Command not found scenarios:"
echo "   Trying non-existent command:"
nonexistent_command 2>&1 | head -1
echo ""

echo "6. Shell builtins vs external commands:"
echo "   'cd' is a shell builtin:"
type cd
echo "   Location (should be empty for builtins): $(which cd 2>/dev/null || echo 'builtin')"
echo ""

echo "   'ls' is an external command:"
type ls
echo "   Location: $(which ls)"
echo ""

echo "7. Aliases vs commands:"
# Create an alias
alias myalias="echo 'This is an alias, not a script'"
echo "   Created alias: myalias"
echo "   type myalias:"
type myalias
echo "   which myalias: $(which myalias 2>/dev/null || echo 'alias')"
echo "   Running myalias:"
myalias
echo ""

echo "8. Function vs command:"
# Create a function
myfunction() {
    echo "This is a shell function"
}
echo "   Created function: myfunction"
echo "   type myfunction:"
type myfunction
echo ""

# Restore PATH
export PATH="$OLD_PATH"

cleanup_test

echo "=== Key Takeaways ==="
echo "• 'which' shows path to executable"
echo "• 'type' shows if command is builtin, alias, function, or external"
echo "• PATH order determines which version runs"
echo "• Builtins (cd, echo) don't use PATH"
echo "• Aliases and functions override external commands"`,S=`#!/bin/bash
# Script Execution Methods

echo "=== Different Ways to Execute Shell Scripts ==="
echo ""

# Create test scripts
create_test_scripts() {
    echo "Creating test scripts..."
    
    # Script 1: Simple hello world
    cat > /tmp/hello.sh << 'EOF'
#!/bin/bash
# hello.sh - Simple test script
echo "Hello from $(hostname) at $(date)"
echo "Script name: $0"
echo "Running from directory: $(pwd)"
echo "User: $(whoami)"
EOF
    chmod +x /tmp/hello.sh
    
    # Script 2: With parameters
    cat > /tmp/greet.sh << 'EOF'
#!/bin/bash
# greet.sh - Script with parameters
if [ $# -eq 0 ]; then
    echo "Hello anonymous!"
else
    echo "Hello $1!"
fi
echo "Number of arguments: $#"
echo "All arguments: $@"
EOF
    chmod +x /tmp/greet.sh
    
    # Script 3: That modifies environment
    cat > /tmp/setenv.sh << 'EOF'
#!/bin/bash
# setenv.sh - Script that modifies environment
export MY_VAR="Script set this variable"
echo "MY_VAR set to: $MY_VAR"
change_dir() {
    cd /tmp
    echo "Changed to: $(pwd)"
}
change_dir
EOF
    chmod +x /tmp/setenv.sh
}

cleanup_scripts() {
    rm -f /tmp/hello.sh /tmp/greet.sh /tmp/setenv.sh
}

create_test_scripts

echo "1. Method 1: Direct execution (requires executable bit)"
echo "   Command: ./hello.sh"
echo "   Result:"
/tmp/hello.sh
echo ""

echo "2. Method 2: Using bash interpreter"
echo "   Command: bash /tmp/hello.sh"
echo "   Result:"
bash /tmp/hello.sh
echo ""

echo "3. Method 3: Using sh interpreter"
echo "   Command: sh /tmp/hello.sh"
echo "   Result:"
sh /tmp/hello.sh
echo ""

echo "4. Method 4: Sourcing the script (runs in current shell)"
echo "   Command: source /tmp/setenv.sh"
echo "   Before sourcing: MY_VAR=\${MY_VAR:-not set}"
source /tmp/setenv.sh
echo "   After sourcing: MY_VAR=$MY_VAR"
echo "   Current directory: $(pwd)"
echo ""

# Reset directory
cd ~

echo "5. Method 5: Dot command (same as source)"
echo "   Command: . /tmp/setenv.sh"
echo "   Before: MY_VAR=\${MY_VAR:-not set}"
. /tmp/setenv.sh
echo "   After: MY_VAR=$MY_VAR"
echo ""

# Reset variable
unset MY_VAR

echo "6. Method 6: Execution without ./ (requires PATH)"
echo "   Without PATH: hello.sh"
hello.sh 2>&1 | head -1
echo ""
echo "   Adding to PATH temporarily:"
OLD_PATH="$PATH"
export PATH="/tmp:$PATH"
echo "   hello.sh (now works):"
hello.sh
export PATH="$OLD_PATH"
echo ""

echo "7. Method 7: Absolute path"
echo "   Command: /tmp/hello.sh"
echo "   Result:"
/tmp/hello.sh
echo ""

echo "8. Method 8: With command substitution"
echo "   Command: result=\\$(/tmp/greet.sh Swadeep)"
result=$(/tmp/greet.sh Swadeep)
echo "   Result captured in variable:"
echo "$result"
echo ""

echo "9. Method 9: With parameters"
echo "   Command: /tmp/greet.sh Tuhina Abhronila Debangshu"
/tmp/greet.sh Tuhina Abhronila Debangshu
echo ""

echo "10. Method 10: Piping input to script"
echo "    Creating script that reads stdin..."
cat > /tmp/read_input.sh << 'EOF'
#!/bin/bash
# read_input.sh - Reads from stdin
echo "Script received input:"
while IFS= read -r line; do
    echo "  Line: $line"
done
EOF
chmod +x /tmp/read_input.sh

echo "    Command: echo -e 'Line 1\\nLine 2' | /tmp/read_input.sh"
echo -e "Line 1\\nLine 2" | /tmp/read_input.sh
echo ""

echo "=== Comparison Table ==="
echo "+-------------------+---------------------+---------------------------+"
echo "| Method            | Runs in             | Environment Changes       |"
echo "+-------------------+---------------------+---------------------------+"
echo "| ./script.sh       | New shell           | Lost after script ends    |"
echo "| bash script.sh    | New shell           | Lost after script ends    |"
echo "| source script.sh  | Current shell       | Persists                  |"
echo "| . script.sh       | Current shell       | Persists                  |"
echo "| script.sh (PATH)  | New shell           | Lost after script ends    |"
echo "+-------------------+---------------------+---------------------------+"

cleanup_scripts

echo ""
echo "=== Key Differences ==="
echo "• ./script.sh: Requires executable permission, runs in subshell"
echo "• source script.sh: No permission needed, runs in current shell"
echo "• script.sh: Requires directory in PATH, runs in subshell"
echo "• bash script.sh: Explicit interpreter, runs in subshell"
echo ""
echo "Use 'source' when you want to:"
echo "  - Modify current shell environment"
echo "  - Define functions/aliases for current session"
echo "  - Run configuration scripts"
echo ""
echo "Use './' or bash when you want to:"
echo "  - Run independent scripts"
echo "  - Avoid modifying current environment"
echo "  - Run scripts with different interpreters"`,A=`#!/bin/bash
# Creating and Installing Scripts

echo "=== Professional Script Installation Guide ==="
echo ""

# Create a sample useful script
create_sample_script() {
    local script_name="$1"
    
    cat > "$script_name" << 'EOF'
#!/bin/bash
# backup_files.sh - Professional backup script
# Usage: backup_files [source_dir] [backup_name]

set -e  # Exit on error

# Colors for output
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
NC='\\033[0m' # No Color

# Default values
SOURCE_DIR="\${1:-.}"
BACKUP_NAME="\${2:-backup_$(date +%Y%m%d_%H%M%S)}"
BACKUP_DIR="$HOME/backups"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Validate source directory
if [ ! -d "$SOURCE_DIR" ]; then
    echo -e "\${RED}Error: Source directory '$SOURCE_DIR' not found\${NC}" >&2
    exit 1
fi

echo -e "\${YELLOW}Starting backup...\${NC}"
echo "Source: $SOURCE_DIR"
echo "Backup: $BACKUP_DIR/$BACKUP_NAME.tar.gz"

# Create backup
tar czf "$BACKUP_DIR/$BACKUP_NAME.tar.gz" -C "$(dirname "$SOURCE_DIR")" "$(basename "$SOURCE_DIR")"

# Check if backup was successful
if [ $? -eq 0 ]; then
    BACKUP_SIZE=$(du -h "$BACKUP_DIR/$BACKUP_NAME.tar.gz" | cut -f1)
    echo -e "\${GREEN}✓ Backup created successfully\${NC}"
    echo "Location: $BACKUP_DIR/$BACKUP_NAME.tar.gz"
    echo "Size: $BACKUP_SIZE"
    echo "Timestamp: $(date)"
else
    echo -e "\${RED}✗ Backup failed\${NC}" >&2
    exit 1
fi

# Show recent backups
echo ""
echo -e "\${YELLOW}Recent backups:\${NC}"
ls -lh "$BACKUP_DIR"/*.tar.gz 2>/dev/null | tail -5 || echo "No backups found"
EOF
}

echo "1. Creating a professional backup script..."
create_sample_script "/tmp/backup_files.sh"
chmod +x /tmp/backup_files.sh

echo "   Script created at /tmp/backup_files.sh"
echo "   Testing the script:"
echo "   -------------------"
/tmp/backup_files.sh /tmp "test_backup"
echo ""

echo "2. Making scripts globally available"
echo ""
echo "   Option A: Install to /usr/local/bin (requires sudo)"
echo "   sudo cp /tmp/backup_files.sh /usr/local/bin/backup_files"
echo "   Then run: backup_files"
echo ""
echo "   Option B: Install to ~/bin (user directory)"
echo "   mkdir -p ~/bin"
echo "   cp /tmp/backup_files.sh ~/bin/backup_files"
echo "   Add to ~/.bashrc: export PATH=\\"\\$PATH:\\$HOME/bin\\""
echo ""

echo "3. Creating a proper installation script"
cat > /tmp/install_backup.sh << 'EOF'
#!/bin/bash
# install_backup.sh - Installation script

SCRIPT_NAME="backup_files"
INSTALL_DIR="$HOME/bin"
SCRIPT_SRC="/tmp/backup_files.sh"

# Check if source script exists
if [ ! -f "$SCRIPT_SRC" ]; then
    echo "Error: Source script $SCRIPT_SRC not found"
    exit 1
fi

# Create installation directory if it doesn't exist
mkdir -p "$INSTALL_DIR"

# Copy script
cp "$SCRIPT_SRC" "$INSTALL_DIR/$SCRIPT_NAME"
chmod +x "$INSTALL_DIR/$SCRIPT_NAME"

# Check if ~/bin is in PATH
if echo "$PATH" | tr ':' '\\n' | grep -q "^$INSTALL_DIR$"; then
    echo "✓ $INSTALL_DIR is already in PATH"
else
    echo "⚠ $INSTALL_DIR is not in PATH"
    echo ""
    echo "Add this line to your ~/.bashrc or ~/.bash_profile:"
    echo "  export PATH=\\"\\$PATH:$INSTALL_DIR\\""
    echo ""
    echo "Then run: source ~/.bashrc"
fi

echo ""
echo "✓ Installation complete!"
echo "You can now run: $SCRIPT_NAME"
EOF

chmod +x /tmp/install_backup.sh

echo "   Installation script created: /tmp/install_backup.sh"
echo "   Run it with: ./install_backup.sh"
echo ""

echo "4. Creating a man page for the script"
mkdir -p /tmp/man/man1
cat > /tmp/man/man1/backup_files.1 << 'EOF'
.TH BACKUP_FILES 1 "2024" "1.0" "Backup Utility"
.SH NAME
backup_files \\- create compressed backups of directories
.SH SYNOPSIS
.B backup_files
[\\fISOURCE_DIR\\fP] [\\fIBACKUP_NAME\\fP]
.SH DESCRIPTION
.B backup_files
creates a compressed tar archive of the specified directory.
If no arguments are provided, it backs up the current directory.
.SH OPTIONS
.TP
.B SOURCE_DIR
Directory to backup (default: current directory)
.TP
.B BACKUP_NAME
Name for the backup file (default: backup_YYYYMMDD_HHMMSS)
.SH EXAMPLES
.TP
Backup current directory:
backup_files
.TP
Backup specific directory:
backup_files /path/to/directory
.TP
Backup with custom name:
backup_files /path/to/directory my_backup
.SH FILES
.TP
.I ~/backups/
Default backup location
.SH AUTHOR
Written by Shell Scripting Student
EOF

echo "   Man page created at /tmp/man/man1/backup_files.1"
echo "   View with: man -M /tmp/man backup_files"
echo ""

echo "5. Creating desktop integration (optional)"
cat > /tmp/backup_files.desktop << 'EOF'
[Desktop Entry]
Name=Backup Files
Comment=Create compressed backups
Exec=backup_files %F
Icon=document-save
Terminal=true
Type=Application
Categories=Utility;FileTools;
MimeType=inode/directory;
EOF

echo "   Desktop entry created for GUI integration"
echo ""

echo "6. Testing the installed script"
echo "   ----------------------------"
echo "   Creating test directory..."
mkdir -p /tmp/test_data
echo "File 1" > /tmp/test_data/file1.txt
echo "File 2" > /tmp/test_data/file2.txt

echo "   Running backup..."
/tmp/backup_files.sh /tmp/test_data "classroom_test"
echo ""

echo "=== Professional Installation Checklist ==="
echo "✓ Script has proper shebang (#!/bin/bash)"
echo "✓ Script is executable (chmod +x)"
echo "✓ Script has error handling (set -e)"
echo "✓ Script has usage instructions"
echo "✓ Script installed to appropriate directory"
echo "✓ Directory added to PATH"
echo "✓ Optional: Man page created"
echo "✓ Optional: Desktop integration"
echo ""
echo "=== Best Practices ==="
echo "• Use ~/bin for personal scripts"
echo "• Use /usr/local/bin for system-wide scripts"
echo "• Always include help/usage information"
echo "• Test scripts before installing"
echo "• Version control your scripts"
echo "• Document with comments and man pages"

# Cleanup
rm -rf /tmp/test_data
rm -f /tmp/backup_files.sh /tmp/install_backup.sh
rm -rf /tmp/man
rm -f /tmp/backup_files.desktop`,T=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto animate-[fadeInUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"mb-10 animate-[fadeInUp_0.8s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent",children:"Topic 3: Understanding PATH"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"How shell locates and executes commands, scripts, and programs"})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-5 rounded-xl border border-green-200 dark:border-green-800/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-green-300 dark:hover:border-green-700",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsx("div",{children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900 px-1 rounded",children:"PATH"})," environment variable is the shell's directory search path. When you type a command, the shell searches through these directories in order to find and execute it. Understanding PATH is crucial for script execution, program installation, and system administration."]})})]})})]}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-green-300 dark:hover:border-green-700",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"PATH Search Process Visualization"]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"mb-8",children:e.jsxs("svg",{className:"w-full h-auto",viewBox:"0 0 800 500",xmlns:"http://www.w3.org/2000/svg",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead-green",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10b981"})}),e.jsx("marker",{id:"arrowhead-red",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#ef4444"})}),e.jsxs("linearGradient",{id:"terminalGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#10b981"})]}),e.jsxs("linearGradient",{id:"foundGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#10b981"}),e.jsx("stop",{offset:"100%",stopColor:"#34d399"})]})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"50",width:"180",height:"60",rx:"8",fill:"url(#terminalGradient)",className:"transition-all duration-300 hover:stroke-green-400 hover:stroke-2"}),e.jsx("text",{x:"140",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"User types: ls"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M230 80 L280 80",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowhead-green)"}),e.jsx("text",{x:"255",y:"70",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Shell receives"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"50",width:"200",height:"60",rx:"8",fill:"#f59e0b",className:"transition-all duration-300 hover:fill-amber-500"}),e.jsx("text",{x:"380",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"Shell checks: Builtin or PATH?"}),e.jsx("animate",{attributeName:"fill",values:"#f59e0b;#fbbf24;#f59e0b",dur:"3s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M480 80 L530 80",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowhead-green)"}),e.jsx("text",{x:"505",y:"70",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Not builtin"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"530",y:"30",width:"220",height:"80",rx:"8",fill:"#3b82f6",className:"transition-all duration-300 hover:fill-blue-500"}),e.jsx("text",{x:"640",y:"45",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"PATH Variable"}),e.jsx("text",{x:"640",y:"65",textAnchor:"middle",fill:"#dbeafe",className:"font-sans text-xs",children:"/usr/local/bin:/usr/bin:/bin"}),e.jsx("text",{x:"640",y:"85",textAnchor:"middle",fill:"#dbeafe",className:"font-sans text-xs",children:":/usr/local/sbin:/usr/sbin:/sbin"}),e.jsx("animate",{attributeName:"fill",values:"#3b82f6;#60a5fa;#3b82f6",dur:"3s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"100",y:"150",width:"160",height:"40",rx:"6",fill:"#6b7280",className:"transition-all duration-300 hover:fill-gray-500"}),e.jsx("text",{x:"180",y:"175",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Check /usr/local/bin"}),e.jsx("animate",{attributeName:"fill",values:"#6b7280;#9ca3af;#6b7280",dur:"2s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("path",{d:"M180 190 L180 220",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrowhead-red)"}),e.jsx("text",{x:"180",y:"210",textAnchor:"middle",fill:"#ef4444",className:"font-sans text-xs",children:"Not found"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"100",y:"240",width:"160",height:"40",rx:"6",fill:"#6b7280",className:"transition-all duration-300 hover:fill-gray-500"}),e.jsx("text",{x:"180",y:"265",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Check /usr/bin"}),e.jsx("animate",{attributeName:"fill",values:"#6b7280;#9ca3af;#6b7280",dur:"2s",repeatCount:"indefinite",begin:"2s"})]}),e.jsx("path",{d:"M180 280 L180 310",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrowhead-red)"}),e.jsx("text",{x:"180",y:"300",textAnchor:"middle",fill:"#ef4444",className:"font-sans text-xs",children:"Not found"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"500",y:"150",width:"160",height:"40",rx:"6",fill:"#6b7280",className:"transition-all duration-300 hover:fill-gray-500"}),e.jsx("text",{x:"580",y:"175",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Check /bin"}),e.jsx("animate",{attributeName:"fill",values:"#6b7280;#9ca3af;#6b7280",dur:"2s",repeatCount:"indefinite",begin:"3s"})]}),e.jsx("path",{d:"M580 190 L580 220",stroke:"#9ca3af",strokeWidth:"2",markerEnd:"url(#arrowhead-green)"}),e.jsx("text",{x:"580",y:"210",textAnchor:"middle",fill:"#10b981",className:"font-sans text-xs",children:"Found!"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"500",y:"240",width:"160",height:"40",rx:"6",fill:"url(#foundGradient)",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"580",y:"265",textAnchor:"middle",fill:"white",className:"font-sans text-xs font-bold",children:"/bin/ls"}),e.jsx("animate",{attributeName:"opacity",values:"0.7;1;0.7",dur:"1.5s",repeatCount:"indefinite",begin:"4s"})]}),e.jsx("path",{d:"M580 280 L580 340",stroke:"#10b981",strokeWidth:"3",markerEnd:"url(#arrowhead-green)"}),e.jsx("text",{x:"580",y:"320",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Execute"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"480",y:"360",width:"200",height:"60",rx:"8",fill:"#059669",className:"transition-all duration-300 hover:fill-emerald-600"}),e.jsx("text",{x:"580",y:"395",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Command executed!"})]}),e.jsx("rect",{x:"50",y:"400",width:"300",height:"40",rx:"6",fill:"#1f2937",fillOpacity:"0.8"}),e.jsx("text",{x:"60",y:"420",fill:"#60a5fa",className:"font-sans text-xs",children:"PATH Order: Leftmost directories checked first"}),e.jsx("text",{x:"60",y:"435",fill:"#10b981",className:"font-sans text-xs",children:"Search stops at first match"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsxs("h3",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"PATH Basics"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"A colon-separated list of directories. Shell searches these in order when you type a command."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-800 transition-all duration-300 hover:shadow-lg hover:border-green-300 dark:hover:border-green-700",children:[e.jsxs("h3",{className:"font-bold text-green-700 dark:text-green-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})}),"Search Order"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Leftmost directory first, rightmost last. First match wins - stops searching."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 transition-all duration-300 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsxs("h3",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Built-in Commands"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Shell builtins (cd, echo) don't use PATH. External commands (ls, grep) do."})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.3s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"PATH Components & Mechanics"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsx("h3",{className:"font-bold text-xl text-blue-600 dark:text-blue-400 mb-3",children:"What is PATH Exactly?"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"PATH"})," is an environment variable containing a list of directory paths separated by colons (:). When you execute a command without specifying its full path, the shell searches these directories in order until it finds an executable file with that name."]}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-green-800 dark:text-green-300 font-semibold",children:"Typical PATH Structure"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm mt-1 block",children:"/usr/local/bin:/usr/bin:/bin:/usr/local/sbin:/usr/sbin:/sbin:/home/user/bin"}),e.jsxs("p",{className:"text-green-700 dark:text-green-400 text-sm mt-2",children:["• ",e.jsx("strong",{children:"/usr/local/bin"}),": Locally installed software",e.jsx("br",{}),"• ",e.jsx("strong",{children:"/usr/bin"}),": System-wide user commands",e.jsx("br",{}),"• ",e.jsx("strong",{children:"/bin"}),": Essential system binaries",e.jsx("br",{}),"• ",e.jsx("strong",{children:"/home/user/bin"}),": User's personal scripts"]})]})]})}),e.jsx(r,{fileModule:w,title:"Viewing and Modifying PATH",highlightLines:[1,3,5,7,9,11,13,15]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-green-300 dark:hover:border-green-700",children:[e.jsx("h3",{className:"font-bold text-xl text-green-600 dark:text-green-400 mb-3",children:"How Shell Locates Commands"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["When you type ",e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded",children:"ls"}),', the shell follows a specific lookup order. Understanding this flow helps debug "command not found" errors.']}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-blue-800 dark:text-blue-300 font-semibold",children:"Command Lookup Order"}),e.jsxs("div",{className:"text-blue-700 dark:text-blue-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-xs",children:"1"}),e.jsx("span",{children:"Check shell builtins (cd, echo, type)"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-xs",children:"2"}),e.jsx("span",{children:"Check shell functions"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-xs",children:"3"}),e.jsx("span",{children:"Search directories in PATH (left to right)"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-xs",children:"4"}),e.jsx("span",{children:'If not found: "command not found" error'})]})]})]})]})}),e.jsx(r,{fileModule:_,title:"Command Location Examples",highlightLines:[1,3,5,7,9,11,13,15]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsx("h3",{className:"font-bold text-xl text-purple-600 dark:text-purple-400 mb-3",children:"Script Execution Methods"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Different ways to execute shell scripts, each with different PATH considerations and execution contexts."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:"Methods with PATH"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"▶"}),e.jsxs("span",{children:[e.jsx("code",{children:"script.sh"})," - Searches PATH"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"▶"}),e.jsxs("span",{children:[e.jsx("code",{children:"./script.sh"})," - Current directory"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"▶"}),e.jsxs("span",{children:[e.jsx("code",{children:"bash script.sh"})," - Explicit interpreter"]})]})]})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-700 dark:text-amber-300 mb-2",children:"Methods without PATH"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsxs("span",{children:[e.jsx("code",{children:"source script.sh"})," - Runs in current shell"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsxs("span",{children:[e.jsx("code",{children:". script.sh"})," - Same as source"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsx("span",{children:"Absolute path always works"})]})]})]})]}),e.jsx(r,{fileModule:S,title:"Different Execution Methods",highlightLines:[1,3,5,7,9,11,13]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"})}),"Real-World Scenarios & Student Examples"]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-5 rounded-xl border border-orange-200 dark:border-orange-800 transition-all duration-300 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"})}),"Swadeep's Python Development Issue"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["Swadeep from Barrackpore installed Python but can't run ",e.jsx("code",{children:"python3"}),' in his terminal. His script shows "command not found".']}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"1"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Problem:"})," Python installed to ",e.jsx("code",{children:"/usr/local/python3.9/bin"})]}),e.jsx("code",{className:"text-xs bg-orange-100 dark:bg-orange-900 p-1 rounded block mt-1",children:"which python3  # Returns nothing"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"2"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Diagnosis:"})," Check PATH doesn't include Python directory"]}),e.jsx("code",{className:"text-xs bg-orange-100 dark:bg-orange-900 p-1 rounded block mt-1",children:"echo $PATH | grep python  # No output"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"3"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Solution:"})," Add to PATH in ~/.bashrc"]}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 p-1 rounded block mt-1",children:'export PATH="/usr/local/python3.9/bin:$PATH"'})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 transition-all duration-300 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),"Tuhina's Security Audit"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:'Tuhina from Shyamnagar needs to audit system security. She finds a user added "." (current directory) to PATH.'}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"!"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Security Risk:"})," ",e.jsx("code",{children:"PATH=.:$PATH"})]}),e.jsx("p",{className:"text-xs text-red-600 dark:text-red-400 mt-1",children:"Malicious scripts in any directory could be executed accidentally"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"2"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Attack Scenario:"}),' User downloads a file called "ls"']}),e.jsx("code",{className:"text-xs bg-yellow-100 dark:bg-yellow-900 p-1 rounded block mt-1",children:"# In download directory: ./ls (malicious) runs instead of /bin/ls"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"✓"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Best Practice:"}),' Never include "." in PATH']}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 p-1 rounded block mt-1",children:"# Use ./script.sh or full paths instead"})]})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(r,{fileModule:A,title:"Creating and Installing Scripts",highlightLines:[1,3,5,7,9,11,13,15,17]})})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Common PATH Problems & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Problem 1: Command Not Found"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"The most common PATH issue - the shell can't find your command or script."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Symptoms"}),e.jsxs("ul",{className:"text-sm text-red-600 dark:text-red-400 space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("code",{children:"bash: myapp: command not found"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{children:"bash: ./script.sh: No such file or directory"})]}),e.jsx("li",{children:"• Command works with full path but not by name"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Solutions"}),e.jsxs("ul",{className:"text-sm text-green-600 dark:text-green-400 space-y-1",children:[e.jsxs("li",{children:["• Check PATH: ",e.jsx("code",{children:"echo $PATH"})]}),e.jsxs("li",{children:["• Check file exists: ",e.jsx("code",{children:"ls -la /path/to/command"})]}),e.jsxs("li",{children:["• Check executable bit: ",e.jsx("code",{children:"chmod +x script.sh"})]})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Problem 2: Wrong Version Executed"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"PATH order causes an unexpected version of a command to run."}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-yellow-800 dark:text-yellow-300 font-semibold",children:"Example: Python version conflict"}),e.jsx("code",{className:"text-yellow-700 dark:text-yellow-400 text-sm mt-1 block",children:`$ which python3
/usr/local/bin/python3  # Python 3.9

$ python3 --version
Python 3.6.9  # But running gives old version!

# Why? PATH has /usr/bin before /usr/local/bin`})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Problem 3: PATH Overwritten"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Scripts or profiles overwrite PATH instead of appending to it."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Wrong"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`# In .bashrc - DESTROYS existing PATH!
export PATH="/my/new/path"

# Results: ls, cp, mv all stop working!`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Correct"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`# Append to PATH
export PATH="$PATH:/my/new/path"

# Prepend to PATH (higher priority)
export PATH="/my/new/path:$PATH"`})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-6 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Best Practices & Professional Workflow"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"PATH Management Strategy"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"$HOME/bin"})," for personal scripts"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:'Never include "." (current directory) in PATH'})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"System paths (/bin, /usr/bin) should come before custom paths"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Debugging Commands"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"which command"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Shows which executable will run"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"type command"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Shows if builtin, alias, or external"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"command -v command"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Portable version of which"})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10 rounded-2xl shadow-lg p-6 border border-violet-200 dark:border-violet-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-violet-600 dark:text-violet-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"PATH Essentials Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"1"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Check PATH"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Always use ",e.jsx("code",{children:"echo $PATH"})," first"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"2"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Append, Don't Replace"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:[e.jsx("code",{children:'PATH="$PATH:/new"'})," not ",e.jsx("code",{children:'PATH="/new"'})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"3"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"No Dot in PATH"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:'Never include "." for security'})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"4"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Use which/type"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Debug with ",e.jsx("code",{children:"which command"})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 rounded-2xl shadow-lg p-6 border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600 dark:text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Exercises"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Think about..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Why would Abhronila, working on a project in Ichapur, need to understand PATH when collaborating with Debangshu in Naihati?"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Observe carefully..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["What happens when you have two different versions of Python in ",e.jsx("code",{children:"/usr/local/bin"})," and ",e.jsx("code",{children:"/usr/bin"}),"? Which one runs when you type ",e.jsx("code",{children:"python3"}),"?"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Try changing this..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Create a simple script called ",e.jsx("code",{children:"hello"})," in your home directory. Try to run it from different locations. What do you need to do to run it from anywhere?"]})]})]})]})}),e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s]",children:e.jsx("div",{className:"bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-slate-300 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:border-green-400 dark:hover:border-green-600",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})})}),e.jsxs("div",{className:"flex-grow",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Sukanta Hui • 27 years experience"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full",children:"sukantahui@codernaccotax.co.in"})]}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-600 p-4 rounded-r-lg mb-4",children:e.jsxs("p",{className:"text-green-800 dark:text-green-300",children:[e.jsx("strong",{children:"Critical Insight:"}),` Think of PATH as your shell's "phone directory." When you call a friend (command), the shell looks through this directory in order. If your friend is listed in multiple places, the first listing wins. This is why understanding PATH order is crucial for managing software versions and avoiding conflicts.`]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Classroom Exercise"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Have students create a script, make it executable, and try different execution methods. Then have them add their script directory to PATH and observe the difference."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Tip"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In production environments, always use absolute paths in scripts and cron jobs. Never rely on PATH being set correctly. Use ",e.jsx("code",{children:"/usr/bin/python3"})," not just ",e.jsx("code",{children:"python3"}),"."]})]})]})]})]})})})]}),e.jsx("style",{jsx:!0,children:`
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
                
                @media (prefers-reduced-motion: reduce) {
                    .animate-\\[fadeInUp_0\\.8s_ease-out\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.1s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.2s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.3s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.4s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.5s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.6s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.7s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.8s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.9s\\] {
                        animation: none;
                        opacity: 1;
                        transform: none;
                    }
                }
            `})]}),B=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),$=`#!/bin/bash
# Global Variable Examples

echo "=== Global Variables (Shell Variables) ==="
echo ""

# 1. Creating global variables
echo "1. Creating global variables:"
name="Swadeep"
age=22
project_dir="/home/swadeep/projects"
echo "  name='$name'"
echo "  age=$age"
echo "  project_dir='$project_dir'"
echo ""

# 2. Accessing global variables
echo "2. Accessing variables:"
echo "  Hello $name, you are $age years old."
echo "  Project directory: $project_dir"
echo ""

# 3. Modifying global variables
echo "3. Modifying variables:"
age=23
name="Swadeep Das"
echo "  Updated: $name is now $age years old."
echo ""

# 4. Using variables in commands
echo "4. Using variables in commands:"
file_count=$(ls -1 "$project_dir" 2>/dev/null | wc -l)
echo "  Files in $project_dir: $file_count"
echo ""

# 5. Variable expansion
echo "5. Variable expansion techniques:"
base_name="document"
extension="txt"
filename="\${base_name}_report.\${extension}"
echo "  Filename: $filename"
echo ""

# 6. Default values
echo "6. Using default values:"
unset maybe_set
echo "  Value: \${maybe_set:-default_value}"
echo "  Variable is still: \${maybe_set:-unset}"
echo ""
maybe_set="actual_value"
echo "  When set: \${maybe_set:-default_value}"
echo ""

# 7. Arrays as global variables
echo "7. Global array variables:"
students=("Tuhina" "Abhronila" "Debangshu" "Swadeep")
echo "  Students: \${students[@]}"
echo "  First student: \${students[0]}"
echo "  Total students: \${#students[@]}"
echo ""

# 8. Special global variables
echo "8. Special global variables:"
echo "  Script name: $0"
echo "  Number of arguments: $#"
echo "  All arguments: $@"
echo "  Process ID: $$"
echo "  Exit status of last command: $?"
echo ""

# 9. Showing all global variables
echo "9. Showing all shell variables (partial list):"
echo "  Running: set | head -20"
set | head -20
echo ""

echo "=== Key Points About Global Variables ==="
echo "• Created with: VAR=value"
echo "• Accessible throughout current shell"
echo "• Not inherited by child processes"
echo "• View with 'set' command"
echo "• Use curly braces for clarity: \\\${VAR}"`,L=`#!/bin/bash
# Environment Variable Examples

echo "=== Environment Variables (Exported Variables) ==="
echo ""

# 1. Creating and exporting environment variables
echo "1. Creating environment variables:"
export DATABASE_URL="postgresql://localhost:5432/mydb"
export APP_ENV="production"
export MAX_CONNECTIONS=100
echo "  DATABASE_URL='$DATABASE_URL'"
echo "  APP_ENV='$APP_ENV'"
echo "  MAX_CONNECTIONS=$MAX_CONNECTIONS"
echo ""

# 2. Showing all environment variables
echo "2. Current environment variables (partial list):"
echo "  Running: printenv | head -15"
printenv | head -15
echo ""

# 3. Exporting existing variables
echo "3. Exporting existing variables:"
TEMP_DIR="/tmp/myapp"
export TEMP_DIR
echo "  TEMP_DIR exported: $TEMP_DIR"
echo ""

# 4. One-line export and assignment
echo "4. Export and assign in one line:"
export API_KEY="secret-key-12345"
echo "  API_KEY exported: \${API_KEY:0:10}..."
echo ""

# 5. Testing inheritance in subshell
echo "5. Testing variable inheritance:"
export INHERITED_VAR="I am inherited"
NORMAL_VAR="I am NOT inherited"

echo "  In parent shell:"
echo "    INHERITED_VAR: $INHERITED_VAR"
echo "    NORMAL_VAR: $NORMAL_VAR"
echo ""

echo "  In subshell:"
(
    echo "    INHERITED_VAR: \${INHERITED_VAR:-Not found}"
    echo "    NORMAL_VAR: \${NORMAL_VAR:-Not found}"
)
echo ""

# 6. Using environment variables in child processes
echo "6. Passing to child processes:"
export CONFIG_PATH="/etc/myapp/config.yaml"

# Create a test Python script
cat > /tmp/test_env.py << 'EOF'
import os
print("Python sees CONFIG_PATH:", os.environ.get('CONFIG_PATH', 'Not found'))
print("Python sees NORMAL_VAR:", os.environ.get('NORMAL_VAR', 'Not found'))
EOF

echo "  Running Python script:"
python3 /tmp/test_env.py
echo ""

# 7. Common important environment variables
echo "7. Important system environment variables:"
echo "  USER: $USER"
echo "  HOME: $HOME"
echo "  SHELL: $SHELL"
echo "  PATH: $PATH"
echo "  PWD: $PWD"
echo "  LANG: $LANG"
echo ""

# 8. Removing environment variables
echo "8. Removing environment variables:"
export TO_BE_REMOVED="remove me"
echo "  Before: TO_BE_REMOVED='$TO_BE_REMOVED'"
unset TO_BE_REMOVED
echo "  After unset: TO_BE_REMOVED='\${TO_BE_REMOVED:-unset}'"
echo ""

# 9. Making variables read-only
echo "9. Read-only environment variables:"
export READONLY_VAR="cannot change"
readonly READONLY_VAR
echo "  READONLY_VAR: $READONLY_VAR"
echo "  Trying to change (will error):"
READONLY_VAR="new value" 2>/dev/null || echo "  ✓ Failed as expected"
echo ""

# 10. Exporting functions
echo "10. Exporting shell functions:"
my_function() {
    echo "Hello from exported function"
}
export -f my_function

echo "  Testing in subshell:"
bash -c 'my_function' 2>/dev/null && echo "  ✓ Function executed in subshell"
echo ""

echo "=== When to Use Environment Variables ==="
echo "• Configuration for child processes"
echo "• Database connections, API keys"
echo "• Environment-specific settings (dev/staging/prod)"
echo "• Paths needed by external tools"
echo "• Shared configuration between scripts"`,E=`#!/bin/bash
# Local Variable Examples

echo "=== Local Variables (Function Scope) ==="
echo ""

# 1. Basic local variable in function
echo "1. Local variables in functions:"
function counter_example {
    local count=0
    count=$((count + 1))
    echo "  Inside function: count=$count"
}

counter_example
echo "  Outside function: count=\${count:-undefined}"
echo ""

# 2. Without local keyword (BAD PRACTICE)
echo "2. Without 'local' keyword (shows the problem):"
function bad_counter {
    # Missing 'local' - modifies global variable!
    count=0
    count=$((count + 5))
    echo "  Inside bad function: count=$count"
}

global_count=10
echo "  Before function: global_count=$global_count"
bad_counter
echo "  After function: global_count=$global_count"
echo "  Oops! Global variable was modified!"
echo ""

# 3. Multiple local variables
echo "3. Multiple local variables:"
function calculate_stats {
    local files=(*.txt)
    local total_files=\${#files[@]}
    local total_size=0
    
    for file in "\${files[@]}"; do
        if [ -f "$file" ]; then
            local size=$(wc -c < "$file" 2>/dev/null || echo 0)
            total_size=$((total_size + size))
        fi
    done
    
    echo "  Files: $total_files, Total size: $total_size bytes"
}

# Create some test files
echo "test1" > /tmp/file1.txt
echo "test2" > /tmp/file2.txt
cd /tmp && calculate_stats
cd - > /dev/null
echo ""

# 4. Local variables with parameters
echo "4. Local variables with function parameters:"
function create_user {
    local username="$1"
    local email="$2"
    local role="\${3:-user}"  # Default value
    
    echo "  Creating user:"
    echo "    Username: $username"
    echo "    Email: $email"
    echo "    Role: $role"
    
    # Local variable for timestamp
    local created_at=$(date +"%Y-%m-%d %H:%M:%S")
    echo "    Created: $created_at"
}

create_user "swadeep" "swadeep@example.com"
create_user "tuhina" "tuhina@example.com" "admin"
echo ""

# 5. Nested functions with local variables
echo "5. Nested functions:"
function outer_function {
    local outer_var="I'm in outer function"
    
    function inner_function {
        local inner_var="I'm in inner function"
        echo "  Inner sees: $inner_var"
        echo "  Inner also sees outer: $outer_var"
    }
    
    echo "  Outer sees: $outer_var"
    # echo "  Outer cannot see inner: \${inner_var:-not visible}"
    inner_function
}

outer_function
echo ""

# 6. Local variables in loops within functions
echo "6. Local variables in loops:"
function process_items {
    local items=("$@")
    local processed=0
    local skipped=0
    
    for item in "\${items[@]}"; do
        if [[ "$item" == skip_* ]]; then
            skipped=$((skipped + 1))
            continue
        fi
        echo "  Processing: $item"
        processed=$((processed + 1))
    done
    
    echo "  Summary: Processed $processed, Skipped $skipped"
}

process_items "item1" "skip_this" "item2" "skip_that" "item3"
echo ""

# 7. Local variables prevent naming conflicts
echo "7. Preventing naming conflicts:"
config_file="/etc/global.conf"

function read_config {
    local config_file="/tmp/local.conf"  # Different file!
    
    echo "  Inside function:"
    echo "    config_file='$config_file'"
    echo "    Creating local config..."
    echo "local_setting=value" > "$config_file"
}

echo "  Global config_file: $config_file"
read_config
echo "  Global config_file unchanged: $config_file"
echo ""

# 8. Returning values from functions using local variables
echo "8. Returning values:"
function calculate_average {
    local numbers=("$@")
    local sum=0
    local count=\${#numbers[@]}
    
    for num in "\${numbers[@]}"; do
        sum=$((sum + num))
    done
    
    local average=$((sum / count))
    echo "$average"  # Output to stdout
}

result=$(calculate_average 10 20 30 40)
echo "  Average: $result"
echo ""

# 9. Local variables with arithmetic
echo "9. Local variables with arithmetic:"
function math_operations {
    local a=$1
    local b=$2
    local sum=$((a + b))
    local diff=$((a - b))
    local product=$((a * b))
    
    echo "  $a + $b = $sum"
    echo "  $a - $b = $diff"
    echo "  $a * $b = $product"
    
    # Local variable only used in calculation
    local temp=$((a * a + b * b))
    echo "  $a² + $b² = $temp"
}

math_operations 15 7
echo ""

echo "=== Best Practices for Local Variables ==="
echo "• Always use 'local' keyword in functions"
echo "• Use descriptive names"
echo "• Initialize with default values when appropriate"
echo "• Use local variables for temporary calculations"
echo "• Prevents side effects and naming conflicts"`,C=`#!/bin/bash
# Complete Variable Management Script

echo "=== Professional Variable Management System ==="
echo ""

# Configuration section - Environment variables for script-wide use
export SCRIPT_VERSION="1.0.0"
export LOG_LEVEL="\${LOG_LEVEL:-INFO}"  # Default value
export TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# Global variables for script state
config_loaded=false
error_count=0
processed_files=0

# Function to load configuration with local variables
load_configuration() {
    local config_file="\${1:-config.conf}"
    local line_count=0
    
    echo "[INFO] Loading configuration from: $config_file"
    
    if [ ! -f "$config_file" ]; then
        echo "[ERROR] Config file not found: $config_file" >&2
        return 1
    fi
    
    # Use local variables to parse config
    while IFS='=' read -r key value || [ -n "$key" ]; do
        # Skip comments and empty lines
        [[ $key =~ ^# ]] || [[ -z $key ]] && continue
        
        line_count=$((line_count + 1))
        
        # Trim whitespace
        key=$(echo "$key" | xargs)
        value=$(echo "$value" | xargs)
        
        # Export as environment variable
        export "CONFIG_\${key^^}"="$value"
        echo "  Loaded: $key=$value"
    done < "$config_file"
    
    config_loaded=true
    echo "[INFO] Loaded $line_count configuration items"
    return 0
}

# Function to process files with local variables
process_files() {
    local input_dir="$1"
    local output_dir="$2"
    local file_pattern="\${3:-*.txt}"
    local files_processed=0
    local errors=0
    
    echo "[INFO] Processing files from: $input_dir"
    echo "[INFO] Pattern: $file_pattern"
    
    # Check if input directory exists
    if [ ! -d "$input_dir" ]; then
        echo "[ERROR] Input directory not found: $input_dir" >&2
        return 1
    fi
    
    # Create output directory if it doesn't exist
    mkdir -p "$output_dir"
    
    # Process each file
    for file in "$input_dir"/$file_pattern; do
        # Skip if no files match pattern
        [ ! -f "$file" ] && continue
        
        local filename=$(basename "$file")
        local file_size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file" 2>/dev/null)
        local temp_output="$output_dir/temp_$filename"
        
        echo "  Processing: $filename (\${file_size} bytes)"
        
        # Simulate processing with a local function
        process_single_file() {
            local input_file="$1"
            local output_file="$2"
            local attempts=0
            local max_attempts=3
            
            while [ $attempts -lt $max_attempts ]; do
                attempts=$((attempts + 1))
                
                # Simulate file processing (in real script, would do actual work)
                if cp "$input_file" "$output_file" 2>/dev/null; then
                    echo "    ✓ Processed successfully (attempt $attempts)"
                    return 0
                else
                    echo "    ✗ Attempt $attempts failed"
                    sleep 1
                fi
            done
            
            echo "    ✗ All $max_attempts attempts failed"
            return 1
        }
        
        # Process the file
        if process_single_file "$file" "$temp_output"; then
            # Rename temp file to final name
            local final_output="$output_dir/$filename"
            mv "$temp_output" "$final_output" 2>/dev/null
            
            files_processed=$((files_processed + 1))
            echo "    → Saved to: $final_output"
        else
            errors=$((errors + 1))
            echo "    → Failed to process: $filename"
        fi
    done
    
    # Update global counters
    processed_files=$((processed_files + files_processed))
    error_count=$((error_count + errors))
    
    # Return local counts
    echo "$files_processed $errors"
}

# Function to generate report with local calculations
generate_report() {
    local start_time="$1"
    local end_time="$2"
    local report_file="\${3:-report_$TIMESTAMP.txt}"
    
    echo "[INFO] Generating report: $report_file"
    
    # Calculate duration
    local duration=$((end_time - start_time))
    local hours=$((duration / 3600))
    local minutes=$(( (duration % 3600) / 60 ))
    local seconds=$((duration % 60))
    
    # Create report with local variable for content
    local report_content="=== PROCESSING REPORT ===
    
Generated: $(date)
Script Version: $SCRIPT_VERSION
Log Level: $LOG_LEVEL

PROCESSING SUMMARY:
------------------
Files Processed: $processed_files
Errors Encountered: $error_count
Success Rate: $(( (processed_files * 100) / (processed_files + error_count) ))% (approx)

TIMING:
-------
Start Time: $(date -r "$start_time" +"%H:%M:%S")
End Time: $(date -r "$end_time" +"%H:%M:%S")
Duration: \${hours}h \${minutes}m \${seconds}s

CONFIGURATION:
-------------
Config Loaded: $config_loaded
Environment: $CONFIG_ENVIRONMENT
Max Files: \${CONFIG_MAX_FILES:-not set}

SYSTEM INFO:
-----------
User: $USER
Hostname: $(hostname)
Working Directory: $PWD
"
    
    # Write report
    echo "$report_content" > "$report_file"
    
    # Verify report was created
    local report_size=$(wc -c < "$report_file")
    echo "[INFO] Report generated: $report_file (\${report_size} bytes)"
    
    # Return report filename
    echo "$report_file"
}

# Main execution
main() {
    local script_start=$(date +%s)
    
    echo "Starting script execution..."
    echo "Script Version: $SCRIPT_VERSION"
    echo "Log Level: $LOG_LEVEL"
    echo ""
    
    # Load configuration
    if ! load_configuration "script_config.conf"; then
        echo "[WARNING] Using default configuration"
        export CONFIG_ENVIRONMENT="development"
        export CONFIG_MAX_FILES=100
    fi
    
    # Process files based on configuration
    local input_dir="\${CONFIG_INPUT_DIR:-/tmp/input}"
    local output_dir="\${CONFIG_OUTPUT_DIR:-/tmp/output}"
    local max_files="\${CONFIG_MAX_FILES:-10}"
    
    echo ""
    echo "PROCESSING PARAMETERS:"
    echo "  Input Directory: $input_dir"
    echo "  Output Directory: $output_dir"
    echo "  Max Files: $max_files"
    echo ""
    
    # Create test files if input directory is empty
    if [ ! -d "$input_dir" ] || [ -z "$(ls -A "$input_dir" 2>/dev/null)" ]; then
        echo "[INFO] Creating test files..."
        mkdir -p "$input_dir"
        for i in $(seq 1 5); do
            echo "Test content for file $i" > "$input_dir/file$i.txt"
        done
    fi
    
    # Process files
    local process_result
    process_result=$(process_files "$input_dir" "$output_dir")
    
    # Parse result (local variables from function)
    local files_processed=$(echo "$process_result" | awk '{print $1}')
    local errors=$(echo "$process_result" | awk '{print $2}')
    
    echo ""
    echo "PROCESSING COMPLETE:"
    echo "  Files processed in batch: $files_processed"
    echo "  Errors in batch: $errors"
    echo ""
    
    # Generate report
    local script_end=$(date +%s)
    local report_file
    report_file=$(generate_report "$script_start" "$script_end")
    
    echo ""
    echo "=== SCRIPT COMPLETED ==="
    echo "Total files processed: $processed_files"
    echo "Total errors: $error_count"
    echo "Report saved to: $report_file"
    echo ""
    
    # Show environment variables set
    echo "ENVIRONMENT VARIABLES SET:"
    printenv | grep -E "^(CONFIG_|SCRIPT_|LOG_)" | sort
    
    # Cleanup local test files
    rm -rf "$input_dir"/*.txt 2>/dev/null
    rm -rf "$output_dir"/*.txt 2>/dev/null
}

# Run main function
main

echo ""
echo "=== VARIABLE SCOPE DEMONSTRATION ==="
echo ""
echo "After script execution:"
echo "  Global variable 'processed_files': $processed_files"
echo "  Global variable 'error_count': $error_count"
echo "  Environment variable 'SCRIPT_VERSION': $SCRIPT_VERSION"
echo ""
echo "Note:"
echo "  • 'processed_files' and 'error_count' are global to script"
echo "  • 'SCRIPT_VERSION' is exported and available to child processes"
echo "  • Local variables from functions are no longer accessible"`,P=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto animate-[fadeInUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"mb-10 animate-[fadeInUp_0.8s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 6h16M4 10h16M4 14h16M4 18h16"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent",children:"Topic 4: Shell Variables"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"Local, Global, and Environment Variables - Understanding variable scope in shell scripting"})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-5 rounded-xl border border-purple-200 dark:border-purple-800/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-purple-300 dark:hover:border-purple-700",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsx("div",{children:e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Variables in shell scripting store data that can be used and manipulated throughout your scripts. Understanding the difference between local, global, and environment variables is crucial for writing robust, maintainable scripts. Variable scope determines where a variable can be accessed and modified."})})]})})]}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-purple-600 dark:text-purple-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Variable Scope Visualization"]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"mb-8",children:e.jsxs("svg",{className:"w-full h-auto",viewBox:"0 0 800 500",xmlns:"http://www.w3.org/2000/svg",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead-purple",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#8b5cf6"})}),e.jsxs("linearGradient",{id:"globalGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#7c3aed"}),e.jsx("stop",{offset:"100%",stopColor:"#8b5cf6"})]}),e.jsxs("linearGradient",{id:"envGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#10b981"})]}),e.jsxs("linearGradient",{id:"localGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#3b82f6"}),e.jsx("stop",{offset:"100%",stopColor:"#60a5fa"})]})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"50",width:"200",height:"80",rx:"10",fill:"url(#globalGradient)",className:"transition-all duration-300 hover:stroke-purple-400 hover:stroke-2"}),e.jsx("text",{x:"150",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Parent Shell Process"}),e.jsx("text",{x:"150",y:"105",textAnchor:"middle",fill:"#e9d5ff",className:"font-sans text-xs",children:"Global Variables Accessible"}),e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"30",width:"150",height:"40",rx:"6",fill:"#8b5cf6",className:"transition-all duration-300 hover:fill-purple-500"}),e.jsx("text",{x:"355",y:"55",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'GLOBAL_VAR="parent"'})]}),e.jsx("path",{d:"M250 90 L280 70",stroke:"#8b5cf6",strokeWidth:"2",markerEnd:"url(#arrowhead-purple)"}),e.jsx("text",{x:"265",y:"80",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Can access"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"80",width:"150",height:"40",rx:"6",fill:"url(#envGradient)",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"355",y:"105",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'export ENV_VAR="exported"'}),e.jsx("animate",{attributeName:"fill",values:"#10b981;#34d399;#10b981",dur:"3s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("path",{d:"M250 90 L280 100",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowhead-purple)"}),e.jsx("text",{x:"265",y:"95",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Can access"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"180",width:"200",height:"80",rx:"10",fill:"#3b82f6",className:"transition-all duration-300 hover:stroke-blue-400 hover:stroke-2"}),e.jsx("text",{x:"150",y:"215",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Subshell Process"}),e.jsx("text",{x:"150",y:"235",textAnchor:"middle",fill:"#dbeafe",className:"font-sans text-xs",children:"( ) or bash -c"}),e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsx("path",{d:"M150 130 L150 180",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrowhead-purple)"}),e.jsx("text",{x:"140",y:"155",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Forked"}),e.jsx("path",{d:"M250 230 L280 70",stroke:"#8b5cf6",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("text",{x:"280",y:"140",textAnchor:"start",fill:"#8b5cf6",className:"font-sans text-xs",children:"✗ Global Vars"}),e.jsx("path",{d:"M250 230 L280 100",stroke:"#10b981",strokeWidth:"2"}),e.jsx("text",{x:"280",y:"160",textAnchor:"start",fill:"#10b981",className:"font-sans text-xs",children:"✓ Env Vars"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"200",width:"150",height:"40",rx:"6",fill:"url(#localGradient)",className:"transition-all duration-300 hover:fill-blue-500"}),e.jsx("text",{x:"355",y:"225",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'LOCAL_VAR="subshell"'})]}),e.jsx("path",{d:"M250 230 L280 220",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowhead-purple)"}),e.jsx("text",{x:"265",y:"225",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Can access"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"300",width:"200",height:"80",rx:"10",fill:"#f59e0b",className:"transition-all duration-300 hover:stroke-amber-400 hover:stroke-2"}),e.jsx("text",{x:"150",y:"335",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Function Call"}),e.jsx("text",{x:"150",y:"355",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:"my_function()"}),e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite",begin:"1s"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"320",width:"150",height:"40",rx:"6",fill:"#f59e0b",className:"transition-all duration-300 hover:fill-amber-500"}),e.jsx("text",{x:"355",y:"345",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'local FUNC_VAR="inside"'}),e.jsx("animate",{attributeName:"fill",values:"#f59e0b;#fbbf24;#f59e0b",dur:"3s",repeatCount:"indefinite",begin:"2s"})]}),e.jsx("path",{d:"M250 340 L280 340",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-purple)"}),e.jsx("text",{x:"265",y:"335",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Can access"}),e.jsx("rect",{x:"450",y:"50",width:"300",height:"120",rx:"8",fill:"#1f2937",fillOpacity:"0.8"}),e.jsx("text",{x:"460",y:"70",fill:"#10b981",className:"font-sans text-sm font-bold",children:"✓ Environment Variables"}),e.jsx("text",{x:"460",y:"90",fill:"#9ca3af",className:"font-sans text-xs",children:"Inherited by all child processes"}),e.jsx("text",{x:"460",y:"110",fill:"#8b5cf6",className:"font-sans text-sm font-bold",children:"✗ Global Variables"}),e.jsx("text",{x:"460",y:"130",fill:"#9ca3af",className:"font-sans text-xs",children:"Not inherited by subshells"}),e.jsx("text",{x:"460",y:"150",fill:"#f59e0b",className:"font-sans text-sm font-bold",children:"• Local Variables"}),e.jsx("text",{x:"460",y:"170",fill:"#9ca3af",className:"font-sans text-xs",children:"Only accessible in defining scope"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 transition-all duration-300 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsxs("h3",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Global Variables"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Accessible throughout the current shell session. Not inherited by child processes."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-800 transition-all duration-300 hover:shadow-lg hover:border-green-300 dark:hover:border-green-700",children:[e.jsxs("h3",{className:"font-bold text-green-700 dark:text-green-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"Environment Variables"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Exported variables inherited by all child processes. Use ",e.jsx("code",{children:"export"})," command."]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsxs("h3",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"})}),"Local Variables"]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Confined to functions or subshells. Use ",e.jsx("code",{children:"local"})," keyword in functions."]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.3s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Variable Types & Scope Rules"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsx("h3",{className:"font-bold text-xl text-purple-600 dark:text-purple-400 mb-3",children:"Global Variables (Shell Variables)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Global variables are available throughout the current shell session. They are created by simple assignment but are ",e.jsx("strong",{children:"not automatically passed to child processes"}),"."]}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-purple-800 dark:text-purple-300 font-semibold",children:"Key Characteristics"}),e.jsxs("div",{className:"text-purple-700 dark:text-purple-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:["Created with: ",e.jsx("code",{children:'VAR="value"'})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsx("span",{children:"Accessible everywhere in current shell"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Not"})," available to subshells or child processes"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:["View with: ",e.jsx("code",{children:"set"})," command (shows all variables)"]})]})]})]})]})}),e.jsx(r,{fileModule:$,title:"Global Variable Examples",highlightLines:[1,3,5,7,9,11,13,15]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-green-300 dark:hover:border-green-700",children:[e.jsx("h3",{className:"font-bold text-xl text-green-600 dark:text-green-400 mb-3",children:"Environment Variables (Exported Variables)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Environment variables are ",e.jsx("strong",{children:"inherited by child processes"}),". They're created using the ",e.jsx("code",{children:"export"})," command and are essential for configuring the execution environment."]}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-green-800 dark:text-green-300 font-semibold",children:"Important Environment Variables"}),e.jsxs("div",{className:"text-green-700 dark:text-green-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"PATH"})," - Command search path"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"HOME"})," - User's home directory"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"USER"})," / ",e.jsx("code",{children:"LOGNAME"})," - Current user"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"SHELL"})," - Current shell"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"PWD"})," - Present working directory"]})]})]})]})]})}),e.jsx(r,{fileModule:L,title:"Environment Variable Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsx("h3",{className:"font-bold text-xl text-blue-600 dark:text-blue-400 mb-3",children:"Local Variables (Function Scope)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Local variables are confined to functions or subshells. They prevent variable naming conflicts and are essential for writing modular, reusable functions."}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-blue-800 dark:text-blue-300 font-semibold",children:"When to Use Local Variables"}),e.jsxs("div",{className:"text-blue-700 dark:text-blue-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-blue-500",children:"•"}),e.jsx("span",{children:"Inside functions to avoid side effects"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-blue-500",children:"•"}),e.jsx("span",{children:"Temporary calculations"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-blue-500",children:"•"}),e.jsx("span",{children:"Loop counters in functions"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-blue-500",children:"•"}),e.jsx("span",{children:"Function parameters"})]})]})]})]})}),e.jsx(r,{fileModule:E,title:"Local Variable Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"})}),"Real-World Scenarios & Student Projects"]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-5 rounded-xl border border-orange-200 dark:border-orange-800 transition-all duration-300 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Swadeep's Configuration Script"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Swadeep from Barrackpore is writing a script to set up his development environment. He needs different variables for different projects."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"E"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Environment Variables:"})," ",e.jsx("code",{children:"JAVA_HOME"}),", ",e.jsx("code",{children:"PYTHONPATH"})," - needed by child processes"]}),e.jsx("code",{className:"text-xs bg-orange-100 dark:bg-orange-900 p-1 rounded block mt-1",children:'export JAVA_HOME="/usr/lib/jvm/java-11"'})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"G"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Global Variables:"})," Project paths - only needed in current script"]}),e.jsx("code",{className:"text-xs bg-purple-100 dark:bg-purple-900 p-1 rounded block mt-1",children:'PROJECT_DIR="/home/swadeep/projects"'})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"L"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Local Variables:"})," Temporary calculations in functions"]}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900 p-1 rounded block mt-1",children:"local file_count=$(ls | wc -l)"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 transition-all duration-300 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),"Tuhina's Production Script"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Tuhina from Shyamnagar is writing a deployment script for production servers. She needs to manage different environments safely."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"!"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Problem:"})," Global variable conflict in nested functions"]}),e.jsx("code",{className:"text-xs bg-red-100 dark:bg-red-900 p-1 rounded block mt-1",children:`# Both functions modify same global variable
process_files() {
    COUNT=0
    # ... modifies COUNT
}

validate_files() {
    COUNT=0  # Oops! Resets parent's COUNT
}`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"✓"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Solution:"})," Use local variables in functions"]}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 p-1 rounded block mt-1",children:`process_files() {
    local count=0
    # ... safe modifications
}`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"⚠"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Important:"})," Environment variables for configuration"]}),e.jsx("code",{className:"text-xs bg-yellow-100 dark:bg-yellow-900 p-1 rounded block mt-1",children:`# Set in calling script
export DEPLOY_ENV="production"
export DB_HOST="db.prod.example.com"`})]})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(r,{fileModule:C,title:"Complete Variable Management Script",highlightLines:[1,3,5,7,9,11,13,15,17,19,21]})})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Common Variable Pitfalls & Debugging"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 1: Variable Not Available in Subshell"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"The most common mistake - expecting global variables to be available in child processes."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Wrong Approach"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`#!/bin/bash
CONFIG_FILE="/path/to/config"

# This won't work - subshell doesn't see CONFIG_FILE
( echo "Config: $CONFIG_FILE" )  # Empty!`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Correct Solution"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`#!/bin/bash
export CONFIG_FILE="/path/to/config"

# Now it works - exported to environment
( echo "Config: $CONFIG_FILE" )  # Shows value`})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 2: Unintended Global Variable Modification"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Functions modifying global variables unintentionally, causing hard-to-find bugs."}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-yellow-800 dark:text-yellow-300 font-semibold",children:"Example: Counter variable conflict"}),e.jsx("code",{className:"text-yellow-700 dark:text-yellow-400 text-sm mt-1 block",children:`count=0

process_items() {
    for item in "$@"; do
        count=$((count + 1))  # Modifies global count!
    done
}

# Later in script...
count=10  # Reset for different purpose
process_items a b c  # Oops! Changes count to 13`})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 3: Forgetting to Export for Child Processes"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Scripts calling external commands that need configuration variables."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Broken Script"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`#!/bin/bash
DB_HOST="localhost"
DB_PORT="5432"

# Python script can't see these variables!
python3 database_script.py  # Error!`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Working Script"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`#!/bin/bash
export DB_HOST="localhost"
export DB_PORT="5432"

# Now Python can access them as os.environ
python3 database_script.py  # Success!`})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-6 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Best Practices & Professional Guidelines"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Variable Naming & Scope Rules"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"UPPER_CASE"})," for environment variables"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"lower_case"})," for local/global variables"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Always use ",e.jsx("code",{children:"local"})," in functions unless you need side effects"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Debugging & Inspection Commands"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"printenv"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Show all environment variables"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"set"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Show all shell variables (including local)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:"unset VAR"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"- Remove a variable"})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10 rounded-2xl shadow-lg p-6 border border-violet-200 dark:border-violet-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-violet-600 dark:text-violet-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Variable Scope Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"1"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Need child access?"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Use ",e.jsx("code",{children:"export"})," for environment vars"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"2"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Function variables"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Always use ",e.jsx("code",{children:"local"})," keyword"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"3"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Debug first"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:["Check with ",e.jsx("code",{children:"printenv"})," and ",e.jsx("code",{children:"set"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"4"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Naming convention"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"UPPER_CASE for env, lower_case for others"})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 rounded-2xl shadow-lg p-6 border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600 dark:text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Exercises"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Think about..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Why would Abhronila, working on a collaborative project in Ichapur, need to understand the difference between global and environment variables when sharing scripts with Debangshu in Naihati?"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Observe carefully..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["What happens when you create a variable in a function without the ",e.jsx("code",{children:"local"})," keyword? Try creating two functions that both modify a variable called ",e.jsx("code",{children:"counter"}),"."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Try changing this..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Write a script that calls another script. Pass configuration using environment variables. Then try without ",e.jsx("code",{children:"export"}),". What's the difference?"]})]})]})]})}),e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s]",children:e.jsx("div",{className:"bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-slate-300 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:border-purple-400 dark:hover:border-purple-600",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})})}),e.jsxs("div",{className:"flex-grow",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Sukanta Hui • 27 years experience"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full",children:"sukantahui@codernaccotax.co.in"})]}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-600 p-4 rounded-r-lg mb-4",children:e.jsxs("p",{className:"text-purple-800 dark:text-purple-300",children:[e.jsx("strong",{children:"Memory Aid:"})," Think of variables like conversations in rooms.",e.jsx("strong",{children:"Local variables"})," are whispers in a private room - only heard inside.",e.jsx("strong",{children:"Global variables"})," are conversations in your living room - everyone in your house (shell) can hear.",e.jsx("strong",{children:"Environment variables"})," are phone calls - they travel to other houses (processes). Remember: ",e.jsx("code",{children:"export"})," makes the call, ",e.jsx("code",{children:"local"})," closes the door."]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Classroom Exercise"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Have students create a script with a function that uses a global variable, then modify it to use local. Show how the global version causes side effects when the function is called multiple times."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In production scripts, always declare configuration as environment variables at the script start. Use ",e.jsx("code",{children:"set -u"}),' to catch undefined variables. This prevents "silent failures" when variables are missing.']})]})]})]})]})})})]}),e.jsx("style",{jsx:!0,children:`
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
                
                @media (prefers-reduced-motion: reduce) {
                    .animate-\\[fadeInUp_0\\.8s_ease-out\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.1s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.2s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.3s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.4s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.5s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.6s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.7s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.8s\\],
                    .animate-\\[fadeInUp_0\\.8s_ease-out_0\\.9s\\] {
                        animation: none;
                        opacity: 1;
                        transform: none;
                    }
                }
            `})]}),U=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"}));export{H as T,O as a,R as b,B as c,U as d};
