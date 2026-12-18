import{b as c,j as e,a9 as l}from"./vendor-react-core-ChRuzK86.js";import{S as i}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const u=`#!/bin/bash
# Logging utility for Barrackpore server monitoring

# Function definition
log_message() {
    local timestamp=$(date "+%Y-%m-%d %H:%M:%S")
    local level="$1"
    local message="$2"
    
    echo "[$timestamp] [$level] $message" >> /var/log/barrackpore_monitor.log
    
    # Also print to console if in debug mode
    if [[ "\${DEBUG:-false}" == "true" ]]; then
        echo "[$timestamp] [$level] $message"
    fi
}

# Function usage examples
echo "Starting Barrackpore server monitoring..."

# Call the function multiple times
log_message "INFO" "Monitoring script started"
log_message "WARNING" "CPU usage above 80%"
log_message "ERROR" "Disk /var is 95% full"
log_message "INFO" "Backup completed successfully"

echo "Check /var/log/barrackpore_monitor.log for details"`,f=`#!/bin/bash
# Student grade processing functions for Shyamnagar school

# Function returns average via echo
calculate_average() {
    local total=0
    local count=0
    
    # Read grades from arguments
    for grade in "$@"; do
        if [[ "$grade" =~ ^[0-9]+$ ]] && (( grade >= 0 && grade <= 100 )); then
            total=$((total + grade))
            count=$((count + 1))
        else
            echo "Invalid grade: $grade" >&2
            return 1
        fi
    done
    
    if (( count > 0 )); then
        local average=$((total / count))
        echo "$average"  # Return value via stdout
        return 0
    else
        return 1  # Error exit status
    fi
}

# Function returns letter grade
get_letter_grade() {
    local numeric_grade="$1"
    
    case $((numeric_grade / 10)) in
        10|9) echo "A" ;;
        8) echo "B" ;;
        7) echo "C" ;;
        6) echo "D" ;;
        *) echo "F" ;;
    esac
}

# Main script
echo "Processing student grades for Shyamnagar school..."

# Call function and capture output
student_grades=(85 92 78 88 95)
average=$(calculate_average "\${student_grades[@]}")

if [[ $? -eq 0 ]]; then
    echo "Average grade: $average"
    
    # Call another function
    letter_grade=$(get_letter_grade "$average")
    echo "Letter grade: $letter_grade"
else
    echo "Error calculating average"
fi`,b=`#!/bin/bash
# File processing with parameter validation for Ichapur data center

# Process file with various options
process_file() {
    local input_file="$1"
    local output_file="$2"
    local options="\${3:-default}"
    
    # Parameter validation
    if [[ -z "$input_file" ]]; then
        echo "Error: Input file required" >&2
        return 1
    fi
    
    if [[ ! -f "$input_file" ]]; then
        echo "Error: Input file not found: $input_file" >&2
        return 1
    fi
    
    if [[ -z "$output_file" ]]; then
        output_file="\${input_file}.processed"
    fi
    
    echo "Processing file: $input_file"
    echo "Output file: $output_file"
    echo "Options: $options"
    
    # Actual processing logic would go here
    case "$options" in
        "compress")
            echo "Compressing file..."
            gzip -c "$input_file" > "$output_file.gz"
            ;;
        "encrypt")
            echo "Encrypting file..."
            openssl enc -aes-256-cbc -in "$input_file" -out "$output_file.enc"
            ;;
        "default")
            echo "Default processing..."
            cp "$input_file" "$output_file"
            ;;
        *)
            echo "Unknown option: $options"
            return 1
            ;;
    esac
    
    local exit_status=$?
    if [[ $exit_status -eq 0 ]]; then
        echo "Processing completed successfully"
        return 0
    else
        echo "Processing failed" >&2
        return $exit_status
    fi
}

# Usage examples
echo "Ichapur Data Center File Processing"

# Process with default options
process_file "/data/reports/daily.csv" "/data/processed/daily_processed.csv"

# Process with compression
process_file "/data/logs/server.log" "/data/archived/server.log.gz" "compress"

# Process with missing parameters (error)
process_file ""`,y=`#!/bin/bash
# Function library for Naihati project utilities
# Save as: /usr/local/lib/naihati_utils.sh

# Color codes for output
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
NC='\\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "\${GREEN}[INFO]\${NC} $*"
}

log_warning() {
    echo -e "\${YELLOW}[WARNING]\${NC} $*" >&2
}

log_error() {
    echo -e "\${RED}[ERROR]\${NC} $*" >&2
}

# File system utilities
ensure_directory() {
    local dir="$1"
    
    if [[ ! -d "$dir" ]]; then
        log_info "Creating directory: $dir"
        mkdir -p "$dir"
        
        if [[ $? -ne 0 ]]; then
            log_error "Failed to create directory: $dir"
            return 1
        fi
    fi
}

safe_copy() {
    local src="$1"
    local dst="$2"
    
    if [[ ! -f "$src" ]]; then
        log_error "Source file not found: $src"
        return 1
    fi
    
    # Create destination directory if needed
    local dst_dir=$(dirname "$dst")
    ensure_directory "$dst_dir" || return 1
    
    cp "$src" "$dst"
    
    if [[ $? -eq 0 ]]; then
        log_info "Copied: $src → $dst"
        return 0
    else
        log_error "Failed to copy: $src → $dst"
        return 1
    fi
}

# System monitoring
check_disk_usage() {
    local threshold="\${1:-80}"  # Default 80%
    local partitions=("/" "/var" "/home")
    
    for partition in "\${partitions[@]}"; do
        local usage=$(df "$partition" | awk 'NR==2 {print $5}' | sed 's/%//')
        
        if [[ "$usage" -ge "$threshold" ]]; then
            log_warning "High disk usage on $partition: \${usage}%"
            return 1
        else
            log_info "Disk usage on $partition: \${usage}% (OK)"
        fi
    done
    
    return 0
}`,k=`#!/bin/bash
# Recursive directory traversal for file processing

# Recursive function to find and process files
find_and_process() {
    local dir="$1"
    local pattern="\${2:-*}"  # Default pattern: all files
    
    # Safety check: prevent infinite recursion
    local depth=\${3:-0}
    if (( depth > 20 )); then
        echo "Error: Maximum recursion depth reached" >&2
        return 1
    fi
    
    # Process current directory
    echo "Scanning directory: $dir (depth: $depth)"
    
    # Process files matching pattern
    for file in "$dir"/$pattern; do
        if [[ -f "$file" ]]; then
            process_file "$file"
        fi
    done
    
    # Recursively process subdirectories
    for subdir in "$dir"/*/; do
        if [[ -d "$subdir" ]]; then
            find_and_process "$subdir" "$pattern" $((depth + 1))
        fi
    done
}

# Function to process individual files
process_file() {
    local file="$1"
    local size=$(stat -c%s "$file" 2>/dev/null)
    
    if [[ -n "$size" ]]; then
        echo "  Processing: $(basename "$file") (\${size} bytes)"
        # Actual file processing would go here
    fi
}

# Main execution
echo "Recursive file processing for project directory..."

# Start recursion from current directory
find_and_process "/home/projects/naihati" "*.txt"

echo "Processing complete!"`,j=()=>{const[m,p]=c.useState("basic"),[o,h]=c.useState(""),[r,g]=c.useState(0),x=[{id:"basic",name:"Basic Function",description:"Simple function definition and calling",syntax:"function_name() { commands; }",color:"from-blue-500 to-cyan-600"},{id:"parameters",name:"With Parameters",description:"Functions that accept arguments",syntax:'func() { echo "$1 $2"; }',color:"from-green-500 to-emerald-600"},{id:"return",name:"Return Values",description:"Functions that return data",syntax:"func() { return 42; }",color:"from-purple-500 to-pink-600"},{id:"library",name:"Function Library",description:"Reusable function collections",syntax:"source functions.sh",color:"from-orange-500 to-red-600"}],n=[{step:1,description:"Function Definition",code:'greet() { echo "Hello!"; }'},{step:2,description:"Function Call",code:"greet"},{step:3,description:"Argument Passing",code:'greet "Swadeep"'},{step:4,description:"Return Capture",code:"result=$(get_data)"},{step:5,description:"Exit Status Check",code:'if process_file; then echo "Success"; fi'}],a=()=>{if(r<n.length){const t=n[r];h(t.code),g(r+1)}else g(0),h("")};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Functions: Defining, Calling, and Returning Values"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the art of creating reusable, modular code in shell scripts using functions. Learn to define functions, pass parameters, return values, and build function libraries for professional script development."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Function Fundamentals"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Function Prototypes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:`# Traditional syntax
function_name() {
    # Function body
    commands
}`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:`# With function keyword (Bash-specific)
function function_name {
    # Function body
    commands
}`}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-700 p-3 rounded",children:`# One-line function
greet() { echo "Hello, $1"; }`})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Key Characteristics"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"Return Type"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Exit status (0-255) via `return`, or output via stdout"})]}),e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"Purpose"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Code reuse, modularity, abstraction, organization"})]}),e.jsxs("div",{className:"p-3 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white mb-1",children:"When to Use"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-300",children:"Repeated code blocks, complex operations, reusable utilities"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Function Execution Flow"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Function Lifecycle"}),e.jsx("div",{className:"space-y-2 mb-4",children:n.map((t,s)=>e.jsx("div",{className:l("p-3 rounded-lg transition-all duration-300 transform",r>s?"bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105":"bg-gray-100 dark:bg-gray-700"),children:e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:l("w-8 h-8 rounded-full flex items-center justify-center mr-3",r>s?"bg-white/30":"bg-gray-200 dark:bg-gray-600"),children:e.jsx("span",{className:l("font-bold",r>s?"text-white":"text-gray-600 dark:text-gray-400"),children:t.step})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:t.description}),e.jsx("div",{className:"text-sm opacity-80",children:t.code})]})]})},t.step))}),e.jsxs("button",{onClick:a,className:"w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center",children:[e.jsxs("svg",{className:"w-5 h-5 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})]}),r===0?"Start Execution":r===n.length?"Reset Simulation":"Next Step"]})]})}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Function Execution"}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Current Step:"}),e.jsx("div",{className:"font-mono text-lg font-bold text-blue-600 dark:text-blue-400",children:r>0?n[r-1]?.description:"Ready to start"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Code Being Executed:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap font-mono",children:o||`# Click "Start Execution" to begin
# the function lifecycle simulation`})]}),r>0&&e.jsxs("div",{className:"mt-4 p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"What's Happening:"}),e.jsxs("ul",{className:"text-gray-700 dark:text-gray-300 space-y-1",children:[r>=1&&e.jsx("li",{children:"✓ Function is defined in memory"}),r>=2&&e.jsx("li",{children:"✓ Function is invoked (called)"}),r>=3&&e.jsx("li",{children:"✓ Arguments are passed to function parameters"}),r>=4&&e.jsx("li",{children:"✓ Return value is captured"}),r>=5&&e.jsx("li",{children:"✓ Exit status is checked"})]})]})]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Function Types & Patterns"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8",children:x.map((t,s)=>e.jsxs("button",{onClick:()=>p(t.id),className:l("p-4 rounded-xl transition-all duration-300 transform hover:scale-105",m===t.id?`bg-gradient-to-r ${t.color} text-white shadow-lg`:"bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${s*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("div",{className:"font-semibold mb-1",children:t.name}),e.jsx("div",{className:"text-sm mb-2",children:t.description}),e.jsx("code",{className:"text-xs opacity-80 bg-black/10 dark:bg-white/10 px-2 py-1 rounded block truncate",children:t.syntax})]},t.id))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Parameter Access"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"$1, $2, $3... # Positional parameters"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"$@ # All parameters as separate words"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"$* # All parameters as single string"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"$# # Number of parameters"})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Return Methods"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"return 0 # Success exit status"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:'echo "data" # Output to stdout'}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:'global_var="value" # Set global variable'}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:'printf "%s" "$result" # Controlled output'})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Basic Function Definition"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Simple Reuse"})]}),e.jsx(i,{fileModule:u,title:"Logging utility for Barrackpore server monitoring",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs consistent logging across multiple scripts in the Barrackpore server environment. This function provides a reusable logging utility."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Function Return Values"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium",children:"Data Return"})]}),e.jsx(i,{fileModule:f,title:"Data processing functions with return values",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina is processing student grades in Shyamnagar school. Functions return calculated values that can be used in further computations."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Parameter Handling"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Flexible Input"})]}),e.jsx(i,{fileModule:b,title:"File processing with parameter validation",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila needs to process files with various options in the Ichapur data center. Parameters allow flexible function behavior."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Function Techniques"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Function Libraries"}),e.jsx(i,{fileModule:y,title:"Reusable function library for Naihati projects",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Create function libraries to share common utilities across multiple scripts. Use `source` or `.` to include them in your scripts."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Recursive Functions"}),e.jsx(i,{fileModule:k,title:"Recursive directory traversal for file processing",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Note:"})," Shell functions can call themselves (recursion), but be cautious of infinite recursion and stack limitations."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Scope & Variable Visibility"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Local Variables"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`func() {
    local var="value"  # Local to function
    echo "$var"
}
func
echo "$var"  # Empty - not accessible`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Use `local` keyword to create function-scoped variables that don't affect global scope."})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Global Variables"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`global_var="outside"

func() {
    global_var="modified"  # Modifies global
    local local_var="temp"
}
func
echo "$global_var"  # "modified"
echo "$local_var"   # Empty`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Variables without `local` keyword are global and can be modified from within functions."})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Best Practice: Avoid Global Side Effects"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Always use `local` for variables inside functions unless you intentionally need to modify global state. This prevents unexpected side effects and makes functions more predictable and reusable."})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Missing Local Variables"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Functions modifying global variables unintentionally"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`count=0

increment() {
    count=$((count + 1))  # Modifies global count!
}

increment
echo "$count"  # 1 - but maybe unexpected`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Use `local count` inside the function"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Return Value Misunderstanding"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Confusing `return` with function output"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`get_data() {
    echo "result"
    return 0
}

# WRONG: This captures exit status, not output
data=$(get_data)
echo "$data"  # Empty`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Use `echo` for data, `return` for success/failure"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Function Definition Order"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Calling functions before they're defined"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`main() {
    helper  # Error: helper not defined yet
}

helper() {
    echo "Helping..."
}

main  # Will fail`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Define all functions before calling them, or use function libraries"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Function Design"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"One function = one responsibility"}),e.jsx("li",{children:"Keep functions small (under 50 lines)"}),e.jsx("li",{children:"Use descriptive function names"}),e.jsx("li",{children:"Document function purpose, parameters, returns"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Parameter Handling"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Validate parameters at function start"}),e.jsx("li",{children:"Use default values for optional parameters"}),e.jsx("li",{children:"Shift to handle multiple arguments"}),e.jsx("li",{children:"Return error codes for invalid input"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Error Handling"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use `set -e` in functions for strict error checking"}),e.jsx("li",{children:"Return meaningful exit codes"}),e.jsx("li",{children:"Use `trap` for cleanup in long-running functions"}),e.jsx("li",{children:"Log errors before returning"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Avoid subshells in performance-critical functions"}),e.jsx("li",{children:"Use function libraries to avoid redefining functions"}),e.jsx("li",{children:"Consider command grouping for related operations"}),e.jsx("li",{children:"Profile functions with `time` command"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," When should you use `return` vs `echo` in a function? Consider the difference between exit status and output data."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," How variable scope changes when you use `local` keyword vs when you don't. What happens to variables with the same name in nested functions?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A function that uses global variables to use only local variables and parameters. How does this affect reusability and testing?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Always use `local` for function variables"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use `echo` for data, `return` for success/failure"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Validate parameters at function start"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Create function libraries for reusable code"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_3.0s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Functions transform shell scripts from simple command sequences into professional software. In Barrackpore's production systems, we maintain libraries of functions that are reused across hundreds of scripts. Remember: ",e.jsx("strong",{children:"A good function should be testable in isolation"}),". If you can't test it separately, it's probably doing too much. Also, always include a usage comment at the top of each function - future maintainers (including yourself) will thank you."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Debangshu and Abhronila, I emphasize the "extract function" refactoring pattern. When you see the same code three times, extract it to a function. Start with simple extraction, then add parameters for flexibility, then handle edge cases. This incremental approach builds confidence. Also, practice creating "mock" functions for testing - functions that simulate external dependencies like database calls or file operations.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Production Wisdom"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"In the Shyamnagar deployment pipeline, we use function libraries extensively. Each library has a specific purpose: logging, configuration parsing, error handling, etc. We source these libraries at the beginning of scripts. This approach has reduced code duplication by 70% and made maintenance much easier. Pro tip: Create a `common.sh` library with functions you use across multiple projects in Naihati. It's a game-changer for productivity."})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),v=`#!/bin/bash
# Subshell for temporary directory changes in Barrackpore project

echo "=== Barrackpore Project File Processing ==="
echo "Current directory: $(pwd)"
echo "Original directory contents:"
ls -la | head -5

# Use subshell to temporarily change directory
(
    echo "Entering subshell..."
    cd /tmp
    echo "Subshell directory: $(pwd)"
    echo "Creating test file..."
    echo "Test content" > test_file.txt
    echo "Subshell directory contents:"
    ls -la test_file.txt
)

# Back in original shell
echo -e "\\nBack in original shell..."
echo "Current directory: $(pwd)"
echo "Can we see test_file.txt?"
if [ -f test_file.txt ]; then
    echo "Yes, test_file.txt exists here"
else
    echo "No, test_file.txt only existed in the subshell"
fi

# Check if we can access /tmp/test_file.txt
if [ -f /tmp/test_file.txt ]; then
    echo "The file exists in /tmp (created by subshell)"
    # Clean up
    rm /tmp/test_file.txt
fi`,N=`#!/bin/bash
# Subshell for isolated student data processing in Shyamnagar

echo "=== Shyamnagar Student Data Processing ==="

# Original sensitive data
original_data="Name,Grade,Score
Swadeep,12th,95
Tuhina,11th,88
Abhronila,12th,92"

# Process data in subshell without modifying original
processed_data=$(
    echo "$original_data" | 
    awk -F, 'NR>1 {
        name=$1
        grade=$2
        score=$3
        
        # Anonymize and process
        if(score >= 90) grade="A"
        else if(score >= 80) grade="B"
        else grade="C"
        
        printf "Student_%d,%s\\n", NR-1, grade
    }'
)

echo "Original data (unchanged):"
echo "$original_data"
echo -e "\\nProcessed data (from subshell):"
echo "$processed_data"

# Demonstrate variable isolation
counter=0
(
    echo -e "\\nInside subshell:"
    counter=100
    echo "Counter in subshell: $counter"
)

echo -e "\\nOutside subshell:"
echo "Counter in main shell: $counter (unchanged!)"`,w=`#!/bin/bash
# Command grouping for I/O redirection in Ichapur logs

echo "=== Ichapur Server Monitoring ==="
LOG_FILE="/tmp/ichapur_monitor_$(date +%Y%m%d).log"

# Group commands to redirect all output to log file
{
    echo "Starting monitoring at $(date)"
    echo "=== System Information ==="
    uname -a
    echo -e "\\n=== Disk Usage ==="
    df -h
    echo -e "\\n=== Memory Usage ==="
    free -h
    echo -e "\\n=== Top Processes ==="
    ps aux --sort=-%cpu | head -10
    echo "Monitoring completed at $(date)"
} > "$LOG_FILE"

echo "All monitoring output saved to: $LOG_FILE"
echo "Log file size: $(wc -l < "$LOG_FILE") lines"

# Another example: Group with error redirection
echo -e "\\n=== Testing Command Grouping ==="
{
    echo "Starting test commands..."
    ls /tmp
    ls /nonexistent  # This will fail
    echo "More commands..."
} 2>&1 | tee /tmp/test_output.log

echo -e "\\nCheck /tmp/test_output.log for combined stdout/stderr"`,$=`#!/bin/bash
# Command grouping for variable persistence in Naihati

echo "=== Naihati Configuration Management ==="

# Initialize variables
config_loaded=false
config_version=""
services_running=0

# Group commands that update multiple variables together
{
    echo "Loading configuration..."
    
    # Simulate config loading
    config_loaded=true
    config_version="2.1.4"
    
    echo "Checking services..."
    
    # Count running services
    services_running=$(ps aux | grep -c "[s]ervice_")
    
    echo "Configuration loaded successfully"
}

# All variable changes persist
echo -e "\\nConfiguration Status:"
echo "Config loaded: $config_loaded"
echo "Config version: $config_version"
echo "Services running: $services_running"

# Example of grouping with conditional execution
echo -e "\\n=== Conditional Command Group ==="

if { 
    echo "Checking prerequisites..."
    [ -f "/etc/config.txt" ] && 
    [ -x "/usr/bin/processor" ] && 
    [ "$(id -u)" -eq 0 ]
}; then
    echo "All prerequisites met!"
else
    echo "Missing prerequisites!" >&2
    exit 1
fi`,_=`#!/bin/bash
# Side-by-side comparison of subshell vs grouping

echo "=== File Processing Comparison: Subshell vs Grouping ==="

# Method 1: Using subshell (variables isolated)
echo -e "\\n1. Using Subshell ( ):"
file_count=0
total_size=0

(
    echo "  Inside subshell..."
    for file in /etc/*.conf; do
        if [ -f "$file" ]; then
            file_count=$((file_count + 1))
            size=$(stat -c%s "$file" 2>/dev/null || echo "0")
            total_size=$((total_size + size))
        fi
    done
    echo "  Subshell counted: $file_count files"
    echo "  Subshell total size: $total_size bytes"
)

echo "  Outside subshell:"
echo "  Main shell file_count: $file_count"
echo "  Main shell total_size: $total_size"

# Method 2: Using grouping (variables shared)
echo -e "\\n2. Using Grouping { }:"
file_count=0
total_size=0

{
    echo "  Inside command group..."
    for file in /etc/*.conf; do
        if [ -f "$file" ]; then
            file_count=$((file_count + 1))
            size=$(stat -c%s "$file" 2>/dev/null || echo "0")
            total_size=$((total_size + size))
        fi
    done
    echo "  Group counted: $file_count files"
    echo "  Group total size: $total_size bytes"
}

echo "  Outside group:"
echo "  Main shell file_count: $file_count"
echo "  Main shell total_size: $total_size"

# Summary
echo -e "\\n=== Summary ==="
echo "Subshell: Variables isolated - main shell values unchanged"
echo "Grouping: Variables shared - main shell values updated"
echo -e "\\nUse subshell when you want isolation"
echo "Use grouping when you want persistence"`,S=`#!/bin/bash
# Pipeline subshell behavior demonstration

echo "=== Pipeline Subshell Behavior ==="

echo -e "\\n1. Pipeline Creates Subshells:"
counter=0

# This pipeline creates subshells
seq 1 5 | while read num; do
    counter=$((counter + num))
    echo "  Inside pipeline: counter=$counter"
done

echo "  After pipeline: counter=$counter (UNCHANGED!)"

echo -e "\\n2. Avoiding Pipeline Subshells:"
counter=0

# Method 1: Process substitution
while read num; do
    counter=$((counter + num))
    echo "  Inside process substitution: counter=$counter"
done < <(seq 1 5)

echo "  After process substitution: counter=$counter (CHANGED!)"

echo -e "\\n3. Another Example with Command Substitution:"
counter=0

# Command substitution also creates subshell
result=$(
    counter=100
    echo "Inside command substitution: counter=$counter"
    echo "This is the result"
)

echo "Command substitution result: $result"
echo "After command substitution: counter=$counter (unchanged)"

echo -e "\\n4. Grouping Alternative:"
counter=0

# Using grouping to avoid subshell
{
    while read num; do
        counter=$((counter + num))
    done
} <<EOF
1
2
3
4
5
EOF

echo "After grouping with here-doc: counter=$counter (CHANGED!)"

echo -e "\\n=== Key Insight ==="
echo "Each pipe '|' creates a new subshell"
echo "Command substitution '$()' creates a subshell"
echo "Process substitution '<()' creates a subshell"
echo "Use grouping or here-docs to avoid unwanted subshells"`,P=()=>{const[m,p]=c.useState("subshell"),[o,h]=c.useState({subshell:{pid:"?",variables:"isolated",output:"Waiting..."},grouping:{pid:"?",variables:"shared",output:"Waiting..."}}),r=[{id:"subshell",name:"Subshell",description:"Commands executed in child process",syntax:"(command1; command2)",color:"from-blue-500 to-cyan-600",icon:"↻"},{id:"grouping",name:"Command Grouping",description:"Commands executed in current shell",syntax:"{ command1; command2; }",color:"from-green-500 to-emerald-600",icon:"{}"}],g=[{aspect:"Process ID",subshell:"Different PID (child process)",grouping:"Same PID (current shell)",explanation:"Subshells create new processes, grouping doesn't"},{aspect:"Variable Scope",subshell:"Variables isolated, changes lost",grouping:"Variables shared, changes persist",explanation:"Subshell cannot modify parent's variables"},{aspect:"Exit Status",subshell:"Last command's exit status",grouping:"Last command's exit status",explanation:"Both return exit status of last command"},{aspect:"Performance",subshell:"Slower (process creation)",grouping:"Faster (no process creation)",explanation:"Subshells have overhead of new process"},{aspect:"Use Cases",subshell:"Isolated environments, parallel execution",grouping:"Command grouping, I/O redirection",explanation:"Choose based on variable sharing needs"}],x=n=>{h(n==="subshell"?{...o,subshell:{pid:"$(sh -c 'echo $PPID')",variables:"count remains 1",output:"Variable changes isolated to subshell"}}:{...o,grouping:{pid:"$$",variables:"count becomes 2",output:"Variable changes persist in current shell"}})};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Subshells vs Command Grouping Using "}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Understand the crucial difference between executing commands in subshells (parentheses) and command grouping (braces). Master when to use each for variable scope control, performance optimization, and proper command execution."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Core Concepts"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 mb-8",children:r.map((n,a)=>e.jsxs("button",{onClick:()=>p(n.id),className:l("p-6 rounded-xl transition-all duration-300 transform hover:scale-105 text-left",m===n.id?`bg-gradient-to-r ${n.color} text-white shadow-lg`:"bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${a*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:l("w-12 h-12 rounded-lg flex items-center justify-center mr-4 text-2xl font-bold",m===n.id?"bg-white/30":"bg-gray-100 dark:bg-gray-600"),children:n.icon}),e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-xl",children:n.name}),e.jsx("div",{className:"text-sm opacity-90",children:n.description})]})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("div",{className:"text-sm font-medium mb-2",children:"Syntax:"}),e.jsx("code",{className:"block bg-black/20 dark:bg-white/20 p-3 rounded text-sm font-mono",children:n.syntax})]})]},n.id))}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Subshell Demo"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-900 text-gray-100 p-3 rounded",children:`count=1
( count=2; echo "Subshell PID: $$" )
echo "Count: $count"`}),e.jsx("button",{onClick:()=>x("subshell"),className:"w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-300",children:"Run Subshell Example"}),e.jsx("div",{className:"p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-300",children:[e.jsxs("div",{children:[e.jsx("strong",{children:"PID:"})," ",o.subshell.pid]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Variables:"})," ",o.subshell.variables]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Output:"})," ",o.subshell.output]})]})})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Grouping Demo"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-900 text-gray-100 p-3 rounded",children:`count=1
{ count=2; echo "Group PID: $$"; }
echo "Count: $count"`}),e.jsx("button",{onClick:()=>x("grouping"),className:"w-full px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:opacity-90 transition-all duration-300",children:"Run Grouping Example"}),e.jsx("div",{className:"p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-300",children:[e.jsxs("div",{children:[e.jsx("strong",{children:"PID:"})," ",o.grouping.pid]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Variables:"})," ",o.grouping.variables]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Output:"})," ",o.grouping.output]})]})})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Key Differences"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider",children:"Aspect"}),e.jsx("th",{className:"px-4 py-3 bg-blue-50 dark:bg-blue-900/20 text-left text-xs font-medium text-blue-600 dark:text-blue-300 uppercase tracking-wider",children:"Subshell ( )"}),e.jsx("th",{className:"px-4 py-3 bg-green-50 dark:bg-green-900/20 text-left text-xs font-medium text-green-600 dark:text-green-300 uppercase tracking-wider",children:"Grouping "}),e.jsx("th",{className:"px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider",children:"Explanation"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:g.map((n,a)=>e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200",style:{animationDelay:`${a*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("td",{className:"px-4 py-3 text-sm font-medium text-gray-800 dark:text-gray-300",children:n.aspect}),e.jsx("td",{className:"px-4 py-3 text-sm text-gray-700 dark:text-gray-300",children:n.subshell}),e.jsx("td",{className:"px-4 py-3 text-sm text-gray-700 dark:text-gray-300",children:n.grouping}),e.jsx("td",{className:"px-4 py-3 text-sm text-gray-600 dark:text-gray-400",children:n.explanation})]},a))})]})}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Memory Aid"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Parentheses ( ) create a Parent Process"})," - New shell, isolated environment",e.jsx("br",{}),e.jsxs("strong",{children:["Braces "," Bind commands Together"]})," - Same shell, shared environment"]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Execution Flow Comparison"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-center mb-4",children:e.jsx("div",{className:"px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-full font-semibold",children:"Subshell Execution"})}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 dark:bg-blue-700"}),[{step:1,text:"Parent Shell PID: 1234",color:"blue"},{step:2,text:"Fork → Child Shell PID: 1235",color:"cyan"},{step:3,text:"Execute commands in child",color:"cyan"},{step:4,text:"Child terminates",color:"cyan"},{step:5,text:"Parent continues (vars unchanged)",color:"blue"}].map((n,a)=>e.jsxs("div",{className:"relative flex items-center mb-6",children:[e.jsx("div",{className:`z-10 w-8 h-8 rounded-full bg-gradient-to-r from-${n.color}-500 to-${n.color}-600 flex items-center justify-center text-white font-bold`,children:n.step}),e.jsx("div",{className:"ml-4 p-3 bg-white dark:bg-gray-700 rounded-lg shadow flex-1",children:e.jsx("div",{className:"text-gray-800 dark:text-gray-300",children:n.text})})]},a))]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex items-center justify-center mb-4",children:e.jsx("div",{className:"px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold",children:"Grouping Execution"})}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-200 dark:bg-green-700"}),[{step:1,text:"Current Shell PID: 1234",color:"green"},{step:2,text:"Execute command group",color:"green"},{step:3,text:"Variables modified directly",color:"green"},{step:4,text:"Continue execution",color:"green"},{step:5,text:"All changes persist",color:"green"}].map((n,a)=>e.jsxs("div",{className:"relative flex items-center mb-6",children:[e.jsx("div",{className:`z-10 w-8 h-8 rounded-full bg-gradient-to-r from-${n.color}-500 to-${n.color}-600 flex items-center justify-center text-white font-bold`,children:n.step}),e.jsx("div",{className:"ml-4 p-3 bg-white dark:bg-gray-700 rounded-lg shadow flex-1",children:e.jsx("div",{className:"text-gray-800 dark:text-gray-300",children:n.text})})]},a))]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Subshell: Isolated Environment"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Environment Isolation"})]}),e.jsx(i,{fileModule:v,title:"Temporary directory changes in Barrackpore project",highlightLines:[5,6,7,8,9]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to run commands in a different directory without affecting the current shell's working directory. Subshell isolates the `cd` command."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Subshell: Variable Scope"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Scope Control"})]}),e.jsx(i,{fileModule:N,title:"Processing student data without side effects",highlightLines:[5,6,7,8,9,10,11,12]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina needs to process sensitive student data in Shyamnagar without accidentally modifying variables in the main script. Subshell provides isolation."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Grouping: I/O Redirection"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"I/O Management"})]}),e.jsx(i,{fileModule:w,title:"Redirecting multiple commands in Ichapur logs",highlightLines:[5,6,7,8,9]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila needs to redirect output from multiple commands to the same log file in Ichapur's monitoring system. Grouping ensures all output goes to the same destination."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Grouping: Variable Persistence"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"State Management"})]}),e.jsx(i,{fileModule:$,title:"Maintaining state across commands in Naihati",highlightLines:[5,6,7,8,9,10,11]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Debangshu needs to update multiple variables together in Naihati's configuration system. Grouping ensures all variable changes happen atomically in the same shell context."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Side-by-Side Comparison"}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Same Task, Different Approaches"}),e.jsx(i,{fileModule:_,title:"Processing files with and without variable persistence",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Insight:"})," This comparison shows when to use each approach. Use subshells when you need isolation, grouping when you need to maintain state. The choice affects whether variable changes persist."]})})]})})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Pipelines & Subshells"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Pipeline Subshells"}),e.jsx(i,{fileModule:S,title:"Variable scope in pipeline commands",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Important:"})," Each command in a pipeline runs in its own subshell. This means variable assignments in pipelines don't persist. Use command grouping or alternative approaches when you need to preserve variable changes."]})})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Pipeline Problem"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`count=0
cat file.txt | while read line; do
    count=$((count + 1))
done
echo "Count: $count"  # Prints 0!`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"The `while` loop runs in a subshell, so `count` changes don't persist."})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Pipeline Solution"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`count=0
while read line; do
    count=$((count + 1))
done < file.txt
echo "Count: $count"  # Correct!`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Avoid pipeline to keep loop in current shell, or use process substitution."})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Unexpected Variable Loss"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Variable changes in subshells don't persist"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`config="default"
(
    config="modified"
    echo "Inside: $config"  # Prints "modified"
)
echo "Outside: $config"  # Prints "default" - SURPRISE!`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Use command grouping or return values from subshells"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Missing Space in Grouping"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Missing spaces around braces cause syntax errors"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`{echo "test";}  # ERROR: Missing space
{ echo "test"; } # CORRECT`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Braces must be surrounded by spaces and end with semicolon or newline"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Pipeline Variable Scope"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Variables in pipeline commands don't affect parent"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`count=0
seq 10 | while read num; do
    count=$((count + num))
done
echo "Total: $count"  # Prints 0!`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Use process substitution or avoid pipelines for variable accumulation"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Use Subshells When..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"You need isolated environment for commands"}),e.jsx("li",{children:"Changing directory temporarily"}),e.jsx("li",{children:"Setting environment variables temporarily"}),e.jsx("li",{children:"Running commands in background"}),e.jsx("li",{children:"Parallel execution is needed"}),e.jsx("li",{children:"You want to capture command output without side effects"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance Considerations"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Subshells have process creation overhead"}),e.jsx("li",{children:"Avoid subshells in tight loops"}),e.jsx("li",{children:"Use grouping for performance-critical sections"}),e.jsx("li",{children:"Consider command substitution overhead"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Use Grouping When..."}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"You need to redirect I/O for multiple commands"}),e.jsx("li",{children:"Variable changes must persist"}),e.jsx("li",{children:"Commands must run in current shell context"}),e.jsx("li",{children:"Performance is critical"}),e.jsx("li",{children:"You need to apply redirection to command list"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Syntax Guidelines"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Subshells: `(commands)`"}),e.jsxs("li",{children:["Grouping: ","{ commands; }"," (note spaces and semicolon)"]}),e.jsx("li",{children:"Always test variable persistence assumptions"}),e.jsx("li",{children:"Use `set -x` to debug execution flow"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," When would you intentionally use a subshell to prevent variable pollution in your main script? Consider cleanup operations or temporary settings."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," The performance difference when using subshells in loops processing thousands of items vs using grouping. How would you measure this?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A script that uses pipelines to avoid subshell variable isolation. What alternative approaches could maintain variable state?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Subshells isolate, grouping shares variables"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Pipelines create implicit subshells"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Subshells have performance overhead"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Grouping needs spaces: `","`"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_3.0s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Understanding subshells vs grouping is critical for professional shell scripting. In Barrackpore's production systems, I've debugged countless issues where variables mysteriously didn't update - almost always a subshell issue. Remember:",e.jsx("strong",{children:"Pipelines create implicit subshells"}),". This catches even experienced developers off guard. When in doubt, test variable persistence with a simple echo before and after."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Abhronila and Tuhina, I use the "sandbox vs workshop" analogy. Subshells are like a sandbox - you can play and make changes, but when you leave, everything resets. Grouping is like a workshop - changes you make stay until you clean up. Create simple test scripts that demonstrate variable persistence and have students predict the output before running. This builds intuitive understanding.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance Wisdom"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["In the Shyamnagar high-frequency monitoring system, we avoid subshells in performance-critical loops. Creating thousands of processes adds noticeable overhead. Instead, we use grouping and process substitution. However, for safety - like processing untrusted data in Naihati - we use subshells for isolation. The rule: ",e.jsx("strong",{children:"Grouping for performance, subshells for safety"}),". Profile your scripts with `time` to make informed decisions."]})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),C=`#!/bin/bash
# File backup with exit status checking in Barrackpore

echo "=== Barrackpore Server Backup ==="
BACKUP_DIR="/backups/barrackpore_$(date +%Y%m%d)"

# Create backup directory
mkdir -p "$BACKUP_DIR"
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to create backup directory $BACKUP_DIR"
    exit 1
fi
echo "✓ Backup directory created: $BACKUP_DIR"

# Backup important files
echo "Backing up configuration files..."
cp -r /etc/nginx "$BACKUP_DIR/"
NGINX_EXIT=$?

cp -r /etc/mysql "$BACKUP_DIR/"
MYSQL_EXIT=$?

# Check each copy operation
if [ $NGINX_EXIT -ne 0 ]; then
    echo "WARNING: Failed to backup nginx configuration"
fi

if [ $MYSQL_EXIT -ne 0 ]; then
    echo "WARNING: Failed to backup mysql configuration"
fi

# Create archive
echo "Creating backup archive..."
tar -czf "$BACKUP_DIR.tar.gz" "$BACKUP_DIR"
TAR_EXIT=$?

if [ $TAR_EXIT -eq 0 ]; then
    echo "✓ Backup archive created: $BACKUP_DIR.tar.gz"
    
    # Clean up temporary directory
    rm -rf "$BACKUP_DIR"
    echo "✓ Cleaned up temporary files"
    
    # Verify archive
    if tar -tzf "$BACKUP_DIR.tar.gz" > /dev/null 2>&1; then
        echo "✓ Backup verified successfully"
        exit 0
    else
        echo "ERROR: Backup verification failed"
        exit 3
    fi
else
    echo "ERROR: Failed to create backup archive"
    exit 2
fi`,L=`#!/bin/bash
# Service monitoring with detailed error reporting in Shyamnagar

echo "=== Shyamnagar Service Monitoring ==="
LOG_FILE="/var/log/service_monitor.log"
SERVICES=("nginx" "mysql" "redis" "postgresql")

# Function to check service status
check_service() {
    local service="$1"
    
    systemctl is-active --quiet "$service"
    local status=$?
    
    case $status in
        0)
            echo "[$(date)] ✓ $service: ACTIVE" >> "$LOG_FILE"
            echo "  ✓ $service: Running"
            return 0
            ;;
        3)
            echo "[$(date)] ✗ $service: INACTIVE" >> "$LOG_FILE"
            echo "  ✗ $service: Not running"
            return 1
            ;;
        4)
            echo "[$(date)] ? $service: UNKNOWN" >> "$LOG_FILE"
            echo "  ? $service: Service not found"
            return 2
            ;;
        *)
            echo "[$(date)] ! $service: ERROR (code: $status)" >> "$LOG_FILE"
            echo "  ! $service: Error checking status"
            return 3
            ;;
    esac
}

# Main monitoring loop
overall_status=0
failed_services=()

echo "Checking services..."
for service in "\${SERVICES[@]}"; do
    check_service "$service"
    service_exit=$?
    
    if [ $service_exit -ne 0 ]; then
        overall_status=1
        failed_services+=("$service:$service_exit")
    fi
done

# Report results
echo -e "\\n=== Monitoring Summary ==="
if [ $overall_status -eq 0 ]; then
    echo "✓ All services are running normally"
    exit 0
else
    echo "✗ Some services have issues:"
    for failed in "\${failed_services[@]}"; do
        IFS=':' read -r service code <<< "$failed"
        echo "  - $service (exit code: $code)"
    done
    
    # Send alert (simulated)
    echo "Sending alert to Shyamnagar operations team..."
    
    # Return custom exit code based on severity
    if [ \${#failed_services[@]} -eq 1 ]; then
        exit 10  # Minor issue
    elif [ \${#failed_services[@]} -le 3 ]; then
        exit 20  # Moderate issue
    else
        exit 30  # Critical issue
    fi
fi`,E=`#!/bin/bash
# Processing pipeline with exit status tracking in Ichapur

echo "=== Ichapur Data Processing Pipeline ==="
DATA_FILE="/data/ichapur/sales.csv"
OUTPUT_FILE="/data/ichapur/processed/summary.txt"

# Enable pipefail to detect pipeline errors
set -o pipefail

echo "Processing data file: $DATA_FILE"

# Complex pipeline with multiple stages
cat "$DATA_FILE" \\
    | grep -v "^#" \\
    | awk -F, '{
        if(NF == 3) {
            product=$1
            quantity=$2
            price=$3
            total=quantity*price
            printf "%s,%.2f\\n", product, total
        }
    }' \\
    | sort -t, -k2 -nr \\
    | head -10 > "$OUTPUT_FILE"

# Capture the pipeline exit status
pipeline_exit=$?

# Check individual pipe status if needed
if [ \${#PIPESTATUS[@]} -gt 0 ]; then
    echo -e "\\nPipeline command statuses:"
    for i in "\${!PIPESTATUS[@]}"; do
        echo "  Stage $((i+1)): \${PIPESTATUS[$i]}"
    done
fi

if [ $pipeline_exit -eq 0 ]; then
    echo "✓ Data processing completed successfully"
    echo "Top 10 products by revenue:"
    cat "$OUTPUT_FILE"
    exit 0
else
    echo "✗ Data processing failed with exit code: $pipeline_exit"
    
    # Try to identify which stage failed
    for i in "\${!PIPESTATUS[@]}"; do
        if [ \${PIPESTATUS[$i]} -ne 0 ]; then
            case $i in
                0) echo "  Failed at: Reading input file" ;;
                1) echo "  Failed at: Filtering comments" ;;
                2) echo "  Failed at: Processing data (awk)" ;;
                3) echo "  Failed at: Sorting results" ;;
                4) echo "  Failed at: Limiting output" ;;
                *) echo "  Failed at: Unknown stage $i" ;;
            esac
        fi
    done
    
    exit $pipeline_exit
fi`,I=`#!/bin/bash
# Function-based error handling in Naihati projects

echo "=== Naihati Project Validation ==="

# Function with custom exit codes
validate_file() {
    local file="$1"
    
    if [ -z "$file" ]; then
        echo "ERROR: No file specified"
        return 1  # Missing parameter
    fi
    
    if [ ! -e "$file" ]; then
        echo "ERROR: File does not exist: $file"
        return 2  # File not found
    fi
    
    if [ ! -f "$file" ]; then
        echo "ERROR: Not a regular file: $file"
        return 3  # Not a file
    fi
    
    if [ ! -r "$file" ]; then
        echo "ERROR: File not readable: $file"
        return 4  # Permission denied
    fi
    
    if [ ! -s "$file" ]; then
        echo "ERROR: File is empty: $file"
        return 5  # Empty file
    fi
    
    echo "✓ File validation passed: $file"
    return 0  # Success
}

# Function to process validated file
process_file() {
    local file="$1"
    
    echo "Processing $file..."
    
    # Count lines
    local line_count=$(wc -l < "$file")
    echo "  Line count: $line_count"
    
    # Check for errors in content
    if grep -q "ERROR" "$file"; then
        echo "  WARNING: File contains ERROR markers"
        return 10  # Content warning
    fi
    
    # Process based on file type
    case "$file" in
        *.csv)
            echo "  Processing as CSV"
            # CSV processing logic
            return 0
            ;;
        *.json)
            echo "  Processing as JSON"
            # JSON processing logic
            return 0
            ;;
        *.txt)
            echo "  Processing as text"
            # Text processing logic
            return 0
            ;;
        *)
            echo "  WARNING: Unknown file type"
            return 20  # Unknown type
            ;;
    esac
}

# Main script
main() {
    local input_file="\${1:-/etc/hosts}"
    
    echo "Validating file: $input_file"
    validate_file "$input_file"
    local validate_exit=$?
    
    if [ $validate_exit -ne 0 ]; then
        echo "File validation failed with code: $validate_exit"
        return $validate_exit
    fi
    
    echo "File validation successful, proceeding to processing..."
    process_file "$input_file"
    local process_exit=$?
    
    if [ $process_exit -eq 0 ]; then
        echo "✓ File processing completed successfully"
        return 0
    elif [ $process_exit -eq 10 ]; then
        echo "⚠ File processed with warnings"
        return 0  # Treat warnings as success for now
    else
        echo "✗ File processing failed with code: $process_exit"
        return $process_exit
    fi
}

# Execute main function and capture exit status
main "$1"
final_exit=$?

echo -e "\\n=== Script Exit ==="
echo "Exit code: $final_exit"
exit $final_exit`,R=`#!/bin/bash
# Complex error handling patterns for production systems

echo "=== Advanced Exit Status Patterns ==="

# Pattern 1: Exit on error with cleanup
set -eE  # Exit on error, enable ERR trap

cleanup() {
    local exit_code=$?
    echo "Cleanup triggered with exit code: $exit_code"
    
    # Perform cleanup operations
    if [ -f "/tmp/tempfile.txt" ]; then
        echo "Removing temporary files..."
        rm -f "/tmp/tempfile.txt"
    fi
    
    # Log the error
    if [ $exit_code -ne 0 ]; then
        echo "[ERROR] Script failed at line: \${BASH_LINENO[0]}"
    fi
}

# Set up trap
trap cleanup EXIT

# Pattern 2: Retry logic with exponential backoff
retry_command() {
    local cmd="$1"
    local max_retries="\${2:-3}"
    local retry_delay="\${3:-1}"
    
    local attempt=1
    while [ $attempt -le $max_retries ]; do
        echo "Attempt $attempt/$max_retries: $cmd"
        
        if eval "$cmd"; then
            echo "✓ Command succeeded on attempt $attempt"
            return 0
        else
            local exit_code=$?
            echo "✗ Command failed with exit code: $exit_code"
            
            if [ $attempt -eq $max_retries ]; then
                echo "Maximum retries reached"
                return $exit_code
            fi
            
            echo "Waiting \${retry_delay}s before retry..."
            sleep $retry_delay
            
            # Exponential backoff
            retry_delay=$((retry_delay * 2))
            attempt=$((attempt + 1))
        fi
    done
}

# Pattern 3: Command grouping with exit status
echo -e "\\nTesting command grouping..."
{
    echo "Starting grouped commands..."
    date
    false  # This will fail
    echo "This won't execute"
} && {
    echo "Success block executed"
} || {
    local group_exit=$?
    echo "Failure block executed with exit: $group_exit"
}

# Pattern 4: Subshell exit status
echo -e "\\nTesting subshell exit status..."
(
    echo "Inside subshell..."
    exit 42
)
subshell_exit=$?
echo "Subshell exited with: $subshell_exit"

# Pattern 5: Multiple condition checks
echo -e "\\nTesting multiple conditions..."
check_all() {
    local all_ok=true
    
    # Check 1: Disk space
    df -h / | tail -1 | awk '{print $5}' | sed 's/%//' | {
        read usage
        if [ "$usage" -gt 90 ]; then
            echo "✗ Disk usage too high: \${usage}%"
            all_ok=false
        else
            echo "✓ Disk usage OK: \${usage}%"
        fi
    }
    
    # Check 2: Memory
    free -m | awk 'NR==2 {print $3/$2 * 100.0}' | {
        read usage
        if (( $(echo "$usage > 90" | bc -l) )); then
            echo "✗ Memory usage too high: \${usage}%"
            all_ok=false
        else
            echo "✓ Memory usage OK: \${usage}%"
        fi
    }
    
    # Check 3: Load average
    load=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | tr -d ',')
    if (( $(echo "$load > 5" | bc -l) )); then
        echo "✗ Load average too high: $load"
        all_ok=false
    else
        echo "✓ Load average OK: $load"
    fi
    
    if $all_ok; then
        return 0
    else
        return 1
    fi
}

check_all
system_status=$?

echo -e "\\n=== Final Status ==="
echo "System check exit code: $system_status"
exit $system_status`,T=`#!/bin/bash
# Debugging exit status issues in production scripts

echo "=== Debugging Exit Status Issues ==="

# Enable tracing
set -x

# Function that might fail
process_data() {
    local input="$1"
    
    echo "Processing: $input"
    
    # Simulate processing
    if [[ "$input" == "error" ]]; then
        echo "Simulating error..."
        return 1
    elif [[ "$input" == "fail" ]]; then
        echo "Simulating failure..."
        return 2
    fi
    
    echo "Processing successful"
    return 0
}

# Test case 1: Direct call
echo -e "\\n=== Test 1: Direct function call ==="
process_data "test"
echo "Exit status: $?"

# Test case 2: Error case
echo -e "\\n=== Test 2: Error case ==="
process_data "error"
error_status=$?
echo "Exit status: $error_status"

# Test case 3: In pipeline
echo -e "\\n=== Test 3: In pipeline ==="
process_data "test" | grep -q "success"
pipeline_status=$?
echo "Pipeline exit status: $pipeline_status"
echo "PIPESTATUS: \${PIPESTATUS[@]}"

# Test case 4: Command substitution
echo -e "\\n=== Test 4: Command substitution ==="
result=$(process_data "fail")
substitution_status=$?
echo "Command substitution exit: $substitution_status"
echo "Result: $result"

# Test case 5: Conditional execution
echo -e "\\n=== Test 5: Conditional execution ==="
process_data "test" && echo "Success branch" || echo "Failure branch"
process_data "error" && echo "Success branch" || echo "Failure branch"

# Test case 6: set -e behavior
echo -e "\\n=== Test 6: Testing set -e ==="
set -e
process_data "test"
echo "This executes (success)"
process_data "error"  # This should exit
echo "This should not execute"

# Disable tracing
set +x

echo -e "\\n=== Debugging Tips ==="
echo "1. Use 'set -x' to trace execution"
echo "2. Check \\$? immediately after command"
echo "3. Use 'set -o pipefail' for pipelines"
echo "4. Check PIPESTATUS array for pipeline components"
echo "5. Save exit status to variable if needed later"`,A=()=>{const[m,p]=c.useState("success"),[o,h]=c.useState(""),[r,g]=c.useState(0),x=[{code:0,name:"Success",description:"Command completed successfully",color:"from-green-500 to-emerald-600",icon:"✓"},{code:1,name:"General Error",description:"Catchall for general errors",color:"from-yellow-500 to-amber-600",icon:"⚠"},{code:2,name:"Misuse",description:"Misuse of shell builtins",color:"from-orange-500 to-red-600",icon:"✗"},{code:126,name:"Cannot Execute",description:"Command invoked cannot execute",color:"from-red-500 to-pink-600",icon:"🚫"},{code:127,name:"Not Found",description:"Command not found",color:"from-purple-500 to-indigo-600",icon:"🔍"},{code:130,name:"Terminated",description:"Script terminated by Control-C",color:"from-blue-500 to-cyan-600",icon:"⏹"}],n=[{range:"0",meaning:"Success",example:"ls /tmp"},{range:"1-2",meaning:"General error / Shell builtin misuse",example:"false"},{range:"126",meaning:"Command invoked cannot execute",example:"/dev/null"},{range:"127",meaning:"Command not found",example:"nonexistent_command"},{range:"128",meaning:"Invalid exit argument",example:"exit -1"},{range:"128+N",meaning:"Fatal error signal N",example:"kill -9 $$"},{range:"130",meaning:"Script terminated by Control-C",example:"Press Ctrl+C"},{range:"255",meaning:"Exit status out of range",example:"exit 256"}],a=t=>{let s="",d=0;switch(t){case"success":s=`Command executed successfully
File listed successfully`,d=0;break;case"notfound":s="bash: nonexistent_command: command not found",d=127;break;case"permission":s="bash: /root/file.txt: Permission denied",d=126;break;case"syntax":s="bash: syntax error near unexpected token '}'",d=2;break;default:s="Ready to test commands...",d=0}h(s),g(d),p(t)};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Exit Status and Error Codes ($?)"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the art of error handling in shell scripting. Understand how commands communicate success or failure, learn to interpret exit codes, and build robust scripts that properly handle errors using the special `$?` variable."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Exit Status Fundamentals"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"What is $?"}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"font-mono text-blue-600 dark:text-blue-400",children:"$?"})," is a special shell variable that contains the ",e.jsx("strong",{children:"exit status"})," of the last executed command."]})}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Range: 0 to 255 (8-bit integer)"}),e.jsx("li",{children:"0 always means success"}),e.jsx("li",{children:"Non-zero means failure (usually)"}),e.jsx("li",{children:"Updated after every command execution"}),e.jsx("li",{children:"Accessible but read-only"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Interactive Demo"}),e.jsxs("div",{className:"p-4 bg-gray-900 text-gray-100 rounded-lg font-mono",children:[e.jsxs("div",{className:"mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"})," ls /tmp"]}),e.jsx("div",{className:"mb-2 text-gray-300",children:"file1.txt  file2.log  directory"}),e.jsxs("div",{className:"mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"})," echo $?"]}),e.jsx("div",{className:"text-blue-400",children:"0"})]}),e.jsxs("div",{className:"p-4 bg-gray-900 text-gray-100 rounded-lg font-mono",children:[e.jsxs("div",{className:"mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"})," ls /nonexistent"]}),e.jsx("div",{className:"mb-2 text-red-400",children:"ls: cannot access '/nonexistent': No such file or directory"}),e.jsxs("div",{className:"mb-2",children:[e.jsx("span",{className:"text-green-400",children:"$"})," echo $?"]}),e.jsx("div",{className:"text-red-400",children:"2"})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Exit Code Categories"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8",children:x.map((t,s)=>e.jsxs("button",{onClick:()=>a(t.name.toLowerCase()),className:l("p-4 rounded-xl transition-all duration-300 transform hover:scale-105",m===t.name.toLowerCase()?`bg-gradient-to-r ${t.color} text-white shadow-lg`:"bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${s*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-center mb-2",children:[e.jsx("div",{className:l("w-10 h-10 rounded-full flex items-center justify-center mr-3 text-xl",m===t.name.toLowerCase()?"bg-white/30":"bg-white dark:bg-gray-600"),children:t.icon}),e.jsxs("div",{children:[e.jsxs("div",{className:"font-bold text-lg",children:["Exit ",t.code]}),e.jsx("div",{className:"text-sm",children:t.name})]})]}),e.jsx("div",{className:"text-sm opacity-90",children:t.description})]},t.code))}),e.jsxs("div",{className:"p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-4",children:"Command Exit Status Tester"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex space-x-2",children:[e.jsx("button",{onClick:()=>a("success"),className:"flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all duration-300",children:"Test Success"}),e.jsx("button",{onClick:()=>a("notfound"),className:"flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-300",children:"Test Not Found"})]}),e.jsxs("div",{className:"flex space-x-2",children:[e.jsx("button",{onClick:()=>a("permission"),className:"flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all duration-300",children:"Test Permission"}),e.jsx("button",{onClick:()=>a("syntax"),className:"flex-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-300",children:"Test Syntax Error"})]})]}),e.jsxs("div",{className:"p-4 bg-gray-900 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-400 mb-2",children:"Command Output:"}),e.jsx("pre",{className:"text-gray-100 whitespace-pre-wrap font-mono text-sm",children:o}),e.jsx("div",{className:"mt-4 pt-4 border-t border-gray-700",children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{className:"text-gray-400",children:"Exit Status:"}),e.jsxs("span",{className:l("font-bold text-xl",r===0?"text-green-400":"text-red-400"),children:["$? = ",r]})]})})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Common Exit Codes Reference"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider",children:"Exit Code"}),e.jsx("th",{className:"px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider",children:"Meaning"}),e.jsx("th",{className:"px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider",children:"Example"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:n.map((t,s)=>e.jsxs("tr",{className:"hover:bg-white/50 dark:hover:bg-gray-700/50 transition-colors duration-200",style:{animationDelay:`${s*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("td",{className:"px-4 py-3",children:e.jsx("code",{className:"px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm font-mono",children:t.range})}),e.jsx("td",{className:"px-4 py-3 text-sm text-gray-700 dark:text-gray-300",children:t.meaning}),e.jsx("td",{className:"px-4 py-3",children:e.jsx("code",{className:"text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded",children:t.example})})]},s))})]})}),e.jsxs("div",{className:"mt-6 p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Signal Exit Codes (128+N)"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[1,2,3,9,15].map(t=>e.jsxs("div",{className:"p-3 bg-gray-100 dark:bg-gray-800 rounded",children:[e.jsxs("div",{className:"font-mono text-sm",children:["Exit ",128+t]}),e.jsxs("div",{className:"text-xs text-gray-600 dark:text-gray-400",children:["Signal ",t," (",t===9?"KILL":t===15?"TERM":`SIG${t}`,")"]})]},t))})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Basic Exit Status Checking"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Foundation"})]}),e.jsx(i,{fileModule:C,title:"File backup with exit status checking in Barrackpore",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to create a backup script that checks if each command succeeds before proceeding. Proper exit status handling prevents partial backups."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Comprehensive Error Handling"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Production Ready"})]}),e.jsx(i,{fileModule:L,title:"Service monitoring with detailed error reporting in Shyamnagar",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina monitors services in Shyamnagar data center. Different exit codes provide specific information about what went wrong."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Pipeline Exit Status"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium",children:"Advanced"})]}),e.jsx(i,{fileModule:E,title:"Processing pipeline with exit status tracking in Ichapur",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila processes data through pipelines in Ichapur. Understanding which command in a pipeline failed is crucial for debugging."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Techniques"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Function Exit Status"}),e.jsx(i,{fileModule:I,title:"Function-based error handling in Naihati projects",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Functions can return exit statuses using the `return` command. This allows for modular error handling and reusable validation logic."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Advanced Exit Status Patterns"}),e.jsx(i,{fileModule:R,title:"Complex error handling patterns for production systems",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Note:"})," Advanced patterns like `PIPESTATUS` and conditional execution provide fine-grained control over error handling in complex scripts."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Exit Status in Conditional Execution"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),"AND List (&&)"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`command1 && command2
# Run command2 only if command1 succeeds (exit 0)`}),e.jsxs("div",{className:"p-3 bg-green-50 dark:bg-green-900/20 rounded",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Example:"})," Create directory and enter it"]}),e.jsx("code",{className:"text-xs text-gray-600 dark:text-gray-400 block mt-1",children:"mkdir /tmp/test && cd /tmp/test"})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),"OR List (||)"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`command1 || command2
# Run command2 only if command1 fails (non-zero exit)`}),e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/20 rounded",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Example:"})," Try apt, fall back to yum"]}),e.jsx("code",{className:"text-xs text-gray-600 dark:text-gray-400 block mt-1",children:"apt update || yum update"})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Combined Conditional Execution"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`# Complex logic with exit status
make && echo "Build successful" || {
    echo "Build failed"
    exit 1
}`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"This pattern executes the success message only if `make` succeeds, otherwise executes the error block and exits."})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Forgetting to Check $? Immediately"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," $? is overwritten by the next command"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`command_that_might_fail
echo "Doing other things..."
if [ $? -eq 0 ]; then  # Checks echo's exit status!
    echo "Success"
fi`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Save $? immediately or use conditional execution"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`command_that_might_fail
exit_status=$?
echo "Doing other things..."
if [ $exit_status -eq 0 ]; then
    echo "Success"
fi`})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Misunderstanding Pipeline Exit Status"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," $? only captures last command in pipeline"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`grep "error" file.txt | wc -l
if [ $? -eq 0 ]; then
    echo "Found errors"  # Actually checks wc's exit status!
fi`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Use `set -o pipefail` or check `PIPESTATUS`"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`set -o pipefail
grep "error" file.txt | wc -l
if [ $? -eq 0 ]; then
    echo "Pipeline successful"
fi`})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Ignoring Non-Zero Success Codes"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"}),' Some commands use non-zero for "success with conditions"']}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`grep "pattern" file.txt
if [ $? -ne 0 ]; then
    echo "Pattern not found"  # grep returns 1 for "not found", not error
fi`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Understand each command's exit code semantics"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`grep "pattern" file.txt
case $? in
    0) echo "Pattern found" ;;
    1) echo "Pattern not found" ;;
    *) echo "Error occurred" ;;
esac`})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Error Handling"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use `set -e` to exit on error (with caution)"}),e.jsx("li",{children:"Use `set -o pipefail` for pipeline error detection"}),e.jsx("li",{children:"Always check $? after critical commands"}),e.jsx("li",{children:"Provide meaningful error messages"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Script Design"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Define clear exit code conventions for your script"}),e.jsx("li",{children:"Document expected exit codes in comments"}),e.jsx("li",{children:"Use functions to encapsulate error-prone operations"}),e.jsx("li",{children:"Test with both success and failure scenarios"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Debugging"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use `set -x` to trace execution"}),e.jsx("li",{children:"Log exit statuses for debugging"}),e.jsx("li",{children:"Test edge cases and error conditions"}),e.jsx("li",{children:"Check `PIPESTATUS` for pipeline debugging"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Production Ready"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Always handle errors gracefully"}),e.jsx("li",{children:"Clean up resources on exit (use traps)"}),e.jsx("li",{children:"Return appropriate exit codes to calling processes"}),e.jsx("li",{children:"Consider using `trap` for exit cleanup"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Debugging Exit Status Issues"}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Debugging Script with set -x"}),e.jsx(i,{fileModule:T,title:"Debugging exit status issues in production scripts",highlightLines:[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Use `set -x` to trace command execution and see exit statuses in real-time. This is invaluable for debugging complex error handling logic."]})})]})})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," When should you use `set -e` in a script versus manually checking each command's exit status? Consider maintenance vs. safety trade-offs."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."}),' The difference between `command && echo "Success"` and `if command; then echo "Success"; fi`. Which is more readable? Which handles errors better?']})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A script that uses many `if [ $? -eq 0 ]` checks to use conditional execution operators (`&&` and `||`). How does this affect readability and maintainability?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"0 = success, non-zero = failure (usually)"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"$? is overwritten after each command"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use `set -o pipefail` for pipeline error detection"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Save $? immediately if you need it later"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_3.0s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Exit status handling is what separates amateur scripts from production-ready systems. In Barrackpore's mission-critical systems, we log every non-zero exit with context. Remember: ",e.jsx("strong",{children:"Every command tells a story through its exit code"}),". Learn to listen. Also, `set -e` is powerful but dangerous - it can mask errors if not used with `set -o errtrace` and proper trap handlers. In Shyamnagar, we use a combination of `set -euo pipefail` and explicit error checking for maximum robustness."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Debangshu and Abhronila, I emphasize the "check early, check often" principle. Create scripts that deliberately fail at different points and observe the exit codes. Practice debugging with `set -x` to see the flow. Also, teach them to write functions that return meaningful exit codes - this builds good habits for larger projects. A useful exercise: rewrite a script that ignores errors to one that handles them gracefully.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Production Wisdom"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"In the Naihati deployment system, we have a standard: scripts must document their exit codes in the header comment. We also use a wrapper script that interprets exit codes and sends appropriate alerts. For pipelines, we always use `set -o pipefail` and check `PIPESTATUS`. Pro tip: Create a function `log_and_exit()` that logs the error context and exits with a meaningful code. This pattern has saved us countless debugging hours across Ichapur projects."})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),O=`#!/bin/bash
# Log file management in Barrackpore server

echo "=== Barrackpore Server Log Management ==="
LOG_DIR="/var/log/barrackpore"
TIMESTAMP=$(date "+%Y%m%d_%H%M%S")

# Create log directory if it doesn't exist
mkdir -p "$LOG_DIR"

# 1. Overwrite (>) - Create new log file
echo "Creating new log file with > operator..."
echo "=== Server Startup ===" > "$LOG_DIR/server_$TIMESTAMP.log"
echo "Startup time: $(date)" >> "$LOG_DIR/server_$TIMESTAMP.log"
echo "Hostname: $(hostname)" >> "$LOG_DIR/server_$TIMESTAMP.log"

# 2. Input redirection (<) - Process configuration
echo -e "\\nProcessing configuration with < operator..."
if [ -f /etc/barrackpore/config.txt ]; then
    echo "Config contents:"
    # Using < to feed file to cat (equivalent to cat file)
    cat < /etc/barrackpore/config.txt
    
    # Count lines in config
    line_count=$(wc -l < /etc/barrackpore/config.txt)
    echo "Config has $line_count lines"
else
    echo "No config file found, creating default..."
    echo "port=8080" > /etc/barrackpore/config.txt
    echo "timeout=30" >> /etc/barrackpore/config.txt
fi

# 3. Multiple redirections
echo -e "\\nTesting multiple redirections..."
{
    echo "=== System Info ==="
    uname -a
    echo -e "\\n=== Disk Usage ==="
    df -h /
} > "$LOG_DIR/system_info_$TIMESTAMP.log"

echo "System info saved to: $LOG_DIR/system_info_$TIMESTAMP.log"

# 4. Show log contents
echo -e "\\nCurrent log file contents:"
cat "$LOG_DIR/server_$TIMESTAMP.log"`,F=`#!/bin/bash
# Application logging in Shyamnagar monitoring

echo "=== Shyamnagar Application Logging ==="
APP_LOG="/var/log/shyamnagar/app.log"
AUDIT_LOG="/var/log/shyamnagar/audit.log"

# Ensure log directory exists
mkdir -p "/var/log/shyamnagar"

# Function to log messages
log_message() {
    local level="$1"
    local message="$2"
    local timestamp=$(date "+%Y-%m-%d %H:%M:%S")
    
    # Append to main log
    echo "[$timestamp] [$level] $message" >> "$APP_LOG"
    
    # Also log to audit if level is ERROR or CRITICAL
    if [[ "$level" =~ ^(ERROR|CRITICAL)$ ]]; then
        echo "[$timestamp] [AUDIT] $level: $message" >> "$AUDIT_LOG"
    fi
}

# Simulate application events
echo "Starting application logging simulation..."

# Initial log entry (would overwrite if using >)
log_message "INFO" "Application started in Shyamnagar"
log_message "INFO" "Loading configuration from /etc/shyamnagar"
log_message "WARN" "Configuration file missing defaults, using fallback"
log_message "INFO" "Database connection established"
log_message "ERROR" "Failed to connect to backup server"
log_message "INFO" "Starting scheduled tasks"
log_message "CRITICAL" "Disk usage above 90% on /var"

# Show log contents
echo -e "\\nApplication log contents (last 5 entries):"
tail -5 "$APP_LOG"

echo -e "\\nAudit log contents:"
cat "$AUDIT_LOG"

# Demonstrate append vs overwrite
echo -e "\\n=== Append Demonstration ==="
echo "Using >> (append):"
echo "Entry 1" > test.log
echo "Entry 2" >> test.log
echo "Entry 3" >> test.log
echo "test.log contains:"
cat test.log

echo -e "\\nUsing > (overwrite):"
echo "New Entry" > test.log
echo "test.log now contains:"
cat test.log

# Cleanup
rm -f test.log`,U=`#!/bin/bash
# Error logging for Ichapur backup system

echo "=== Ichapur Backup System ==="
BACKUP_DIR="/backups/ichapur"
LOG_FILE="/var/log/ichapur_backup.log"
ERROR_LOG="/var/log/ichapur_errors.log"

# Create directories
mkdir -p "$BACKUP_DIR"
mkdir -p "/var/log"

# Clear previous logs
> "$LOG_FILE"
> "$ERROR_LOG"

echo "Starting backup process..."
echo "Backup started at $(date)" >> "$LOG_FILE"

# 1. Redirect stderr to error log, stdout to main log
echo "Backing up configuration files..." >> "$LOG_FILE"
cp -r /etc/nginx "$BACKUP_DIR/" 2>> "$ERROR_LOG"
cp -r /etc/mysql "$BACKUP_DIR/" 2>> "$ERROR_LOG"

# 2. Redirect both stdout and stderr
echo "Creating archive..." >> "$LOG_FILE"
tar -czf "$BACKUP_DIR/backup_$(date +%Y%m%d).tar.gz" "$BACKUP_DIR" &>> "$LOG_FILE"

# 3. Discard stderr completely
echo "Cleaning old backups..." >> "$LOG_FILE"
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +30 -delete 2>/dev/null

# 4. Separate stdout and stderr to different files
echo "Verifying backup..." >> "$LOG_FILE"
{
    echo "=== Backup Verification ==="
    tar -tzf "$BACKUP_DIR/backup_$(date +%Y%m%d).tar.gz" | head -10
    echo "Verification completed"
} >> "$LOG_FILE" 2>> "$ERROR_LOG"

# 5. Show logs
echo -e "\\n=== Main Log (last 10 lines) ==="
tail -10 "$LOG_FILE"

echo -e "\\n=== Error Log ==="
if [ -s "$ERROR_LOG" ]; then
    echo "Errors found:"
    cat "$ERROR_LOG"
else
    echo "No errors encountered"
fi

# 6. Demonstrate stderr redirection
echo -e "\\n=== stderr Redirection Demo ==="
echo "Testing error output:"
ls /nonexistent_directory 2>/dev/null || echo "Error redirected to /dev/null"
ls /nonexistent_directory 2>> test_errors.log && echo "This won't execute"
echo "Error log contents:"
cat test_errors.log 2>/dev/null || echo "No error log created"

# Cleanup
rm -f test_errors.log`,D=`#!/bin/bash
# Complete output capture for Naihati deployment

echo "=== Naihati Deployment System ==="
DEPLOY_LOG="/var/log/naihati_deploy_$(date +%Y%m%d_%H%M%S).log"

# Method 1: Using &> (Bash specific)
echo "Method 1: Using &> to capture all output"
{
    echo "Starting deployment..."
    echo "Current directory: $(pwd)"
    
    # Simulate deployment steps
    echo "Step 1: Checking prerequisites"
    which docker && echo "Docker found" || echo "Docker not found"
    
    echo "Step 2: Building image"
    echo "docker build -t naihati-app ."
    
    echo "Step 3: Deploying containers"
    echo "docker-compose up -d"
    
    # This error will be captured too
    ls /nonexistent 2>/dev/null || echo "Error handled gracefully"
    
    echo "Deployment completed at $(date)"
} &> "$DEPLOY_LOG"

echo "Deployment log saved to: $DEPLOY_LOG"
echo -e "\\nLog contents:"
cat "$DEPLOY_LOG"

# Method 2: Using > file 2>&1 (POSIX compatible)
echo -e "\\n\\nMethod 2: Using > file 2>&1 (POSIX)"
POSIX_LOG="/tmp/posix_deploy.log"

echo "Starting POSIX-compatible deployment" > "$POSIX_LOG"
echo "Running checks..." >> "$POSIX_LOG"
uname -a >> "$POSIX_LOG" 2>&1
ls /nonexistent >> "$POSIX_LOG" 2>&1
echo "Checks completed" >> "$POSIX_LOG" 2>&1

echo -e "\\nPOSIX log contents:"
cat "$POSIX_LOG"

# Method 3: Using tee to see and save output
echo -e "\\n\\nMethod 3: Using tee to see and save"
echo "Deploying with tee (see output and save to log)..."

{
    echo "=== Tee Deployment ==="
    echo "Step 1: Update packages"
    echo "apt-get update"
    
    echo "Step 2: Install dependencies"
    echo "apt-get install -y python3 nodejs"
    
    echo "Step 3: Start services"
    echo "systemctl start nginx"
    
    echo "Deployment with tee completed"
} 2>&1 | tee "/tmp/tee_deploy.log"

echo -e "\\nTee log also saved to /tmp/tee_deploy.log"

# Cleanup
rm -f "$POSIX_LOG" "/tmp/tee_deploy.log"`,M=`#!/bin/bash
# Inline input for configuration generation

echo "=== Configuration Generation ==="

# 1. Basic here-document
echo "Creating config file with here-document..."

cat > /tmp/app_config.conf << EOF
# Application Configuration
# Generated on $(date)

server {
    listen 8080;
    server_name localhost;
    
    location / {
        root /var/www/html;
        index index.html;
    }
    
    # Logging
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;
}

# Database settings
database {
    host = localhost
    port = 3306
    name = app_db
    user = app_user
}
EOF

echo "Config file created at /tmp/app_config.conf"
echo -e "\\nConfig contents:"
cat /tmp/app_config.conf

# 2. Here-document with variable expansion
echo -e "\\n\\nCreating deployment script with variables..."
ENVIRONMENT="production"
DATABASE_HOST="db.production.naihati.internal"

cat > /tmp/deploy.sh << EOF
#!/bin/bash
# Deployment script for $ENVIRONMENT
# Database: $DATABASE_HOST

echo "Deploying to $ENVIRONMENT environment"
echo "Connecting to database at $DATABASE_HOST"

# Deployment steps
cd /opt/app
git pull origin main
npm install
npm run build:$ENVIRONMENT

echo "Deployment completed at \\$(date)"
EOF

chmod +x /tmp/deploy.sh
echo "Deployment script created: /tmp/deploy.sh"
echo -e "\\nScript contents:"
cat /tmp/deploy.sh

# 3. Here-document without variable expansion
echo -e "\\n\\nCreating template without variable expansion..."
cat > /tmp/template.txt << 'EOF'
# Template File
# Variables will not be expanded

Environment: \${ENVIRONMENT}
Database: \${DB_HOST}
Port: \${APP_PORT}

# These remain as literals
EOF

echo "Template created at /tmp/template.txt"
echo -e "\\nTemplate contents (note variables not expanded):"
cat /tmp/template.txt

# 4. Here-string (<<<) for single line input
echo -e "\\n\\nUsing here-string for single line input..."
echo "Converting text to uppercase with here-string:"
tr 'a-z' 'A-Z' <<< "hello from naihati deployment system"

echo -e "\\nCounting words:"
wc -w <<< "This is a test sentence for the deployment system"

# 5. Feeding here-document to command
echo -e "\\n\\nFeeding here-document directly to sort command:"
sort << END
banana
apple
cherry
date
elderberry
END

# Cleanup
rm -f /tmp/app_config.conf /tmp/deploy.sh /tmp/template.txt`,B=`#!/bin/bash
# Sophisticated I/O redirection for production systems

echo "=== Advanced Redirection Techniques ==="

# 1. File descriptor manipulation
echo "1. File Descriptor Duplication"
# Save original stdout to fd 3
exec 3>&1

# Redirect stdout to file, but stderr still goes to terminal
echo "This goes to file" > /tmp/output.txt
echo "This goes to terminal (stderr)" >&2

# Restore stdout
echo "This goes to terminal (stdout restored)" >&3

# 2. Multiple redirections
echo -e "\\n2. Multiple Redirections"
# stdout to file1, stderr to file2
{
    echo "Normal message"
    echo "Error message" >&2
} > /tmp/file1.txt 2> /tmp/file2.txt

echo "file1.txt:"
cat /tmp/file1.txt
echo -e "\\nfile2.txt:"
cat /tmp/file2.txt

# 3. Process substitution
echo -e "\\n3. Process Substitution"
echo "Comparing directory listings:"
diff <(ls /tmp) <(ls /var/tmp) | head -5

echo -e "\\nProcessing command output as file:"
grep -c "file" <(find /tmp -type f -name "*.txt" 2>/dev/null)

# 4. tee for splitting streams
echo -e "\\n4. Using tee to Split Output"
echo "Deployment output being sent to multiple locations..."
{
    echo "=== Deployment Started ==="
    date
    echo "Current user: $(whoami)"
    echo "Disk space:"
    df -h /
    echo "=== Deployment Ended ==="
} 2>&1 | tee /tmp/deploy.log | tee >(grep -i "error" > /tmp/errors.txt) > >(grep -i "disk" > /tmp/disk_info.txt)

echo -e "\\nDeploy log:"
cat /tmp/deploy.log
echo -e "\\nErrors captured:"
cat /tmp/errors.txt
echo -e "\\nDisk info captured:"
cat /tmp/disk_info.txt

# 5. Redirecting to/from multiple files
echo -e "\\n5. Redirecting to Multiple Files"
# Use tee to write to multiple files
echo "Important log entry" | tee /tmp/log1.txt /tmp/log2.txt /tmp/log3.txt >/dev/null

echo "Written to 3 files:"
echo "log1.txt:" && cat /tmp/log1.txt
echo "log2.txt:" && cat /tmp/log2.txt
echo "log3.txt:" && cat /tmp/log3.txt

# 6. Custom file descriptors
echo -e "\\n6. Custom File Descriptors"
# Open fd 4 for reading, fd 5 for writing
exec 4</etc/passwd
exec 5>/tmp/custom_output.txt

# Read from fd 4, write to fd 5
head -3 <&4 >&5

# Close file descriptors
exec 4<&-
exec 5>&-

echo "Custom output written to /tmp/custom_output.txt:"
cat /tmp/custom_output.txt

# 7. Redirection with exec
echo -e "\\n7. Permanent Redirection with exec"
# Redirect all subsequent output to log file
exec > /tmp/exec_demo.log 2>&1

echo "This goes to log file"
echo "So does this"
ls /nonexistent  # Error also goes to log

# Restore original stdout/stderr
exec >&3 2>&1

echo -e "\\nCheck /tmp/exec_demo.log for captured output"

# Cleanup
rm -f /tmp/output.txt /tmp/file1.txt /tmp/file2.txt /tmp/deploy.log \\
      /tmp/errors.txt /tmp/disk_info.txt /tmp/log1.txt /tmp/log2.txt \\
      /tmp/log3.txt /tmp/custom_output.txt /tmp/exec_demo.log`,W=()=>{const[m,p]=c.useState("stdout"),[o,h]=c.useState(""),r=[{id:"stdout",name:"Standard Output",symbol:">",description:"Redirect stdout to file (overwrite)",syntax:"command > file",color:"from-blue-500 to-cyan-600"},{id:"append",name:"Append Output",symbol:">>",description:"Append stdout to file",syntax:"command >> file",color:"from-green-500 to-emerald-600"},{id:"stdin",name:"Standard Input",symbol:"<",description:"Redirect file to stdin",syntax:"command < file",color:"from-purple-500 to-pink-600"},{id:"stderr",name:"Standard Error",symbol:"2>",description:"Redirect stderr to file",syntax:"command 2> error.log",color:"from-red-500 to-orange-600"},{id:"combined",name:"Combined Output",symbol:"&>",description:"Redirect stdout and stderr",syntax:"command &> output.log",color:"from-yellow-500 to-amber-600"},{id:"heredoc",name:"Here Document",symbol:"<<",description:"Inline input redirection",syntax:`command << EOF
input
EOF`,color:"from-indigo-500 to-purple-600"}],g=[{fd:0,name:"stdin",description:"Standard Input",default:"Keyboard",color:"bg-purple-100 dark:bg-purple-900/30"},{fd:1,name:"stdout",description:"Standard Output",default:"Terminal",color:"bg-blue-100 dark:bg-blue-900/30"},{fd:2,name:"stderr",description:"Standard Error",default:"Terminal",color:"bg-red-100 dark:bg-red-900/30"}],x=[{command:"ls /tmp > files.txt",description:"Save directory listing to file"},{command:'echo "New log entry" >> app.log',description:"Append to log file"},{command:"sort < unsorted.txt",description:"Sort contents of file"},{command:'find / -name "*.conf" 2> errors.log',description:"Save errors to separate file"},{command:"script.sh &> all_output.log",description:"Capture all output"},{command:`cat << EOF
Line 1
Line 2
EOF`,description:"Use here-document for input"}],n=a=>{let t="";switch(a){case"stdout":t=`Command: echo 'Hello from Barrackpore' > greeting.txt

`,t+=`Result: greeting.txt created with content:
`,t+="Hello from Barrackpore";break;case"append":t=`Command: echo 'Line 1' > log.txt
`,t+=`        echo 'Line 2' >> log.txt

`,t+=`Result: log.txt contains:
`,t+=`Line 1
Line 2`;break;case"stdin":t=`File input.txt contains:
`,t+=`apple
banana
cherry

`,t+=`Command: sort < input.txt

`,t+=`Result:
apple
banana
cherry`;break;case"stderr":t=`Command: ls /nonexistent 2> error.log

`,t+=`Terminal shows nothing (errors redirected)
`,t+=`error.log contains:
`,t+="ls: cannot access '/nonexistent': No such file or directory";break;case"combined":t=`Command: ./script.sh &> output.log

`,t+=`Both stdout and stderr go to output.log
`,t+="Nothing appears in terminal";break;default:t="Select a redirection type to see simulation"}h(t),p(a)};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:["Redirection: ",">, >>, <, 2>, &>"]}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the art of controlling input and output streams in shell scripting. Learn how to redirect standard streams, combine outputs, and create powerful data processing pipelines using redirection operators."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Standard Streams (File Descriptors)"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mb-6",children:g.map((a,t)=>e.jsxs("div",{className:l("p-4 rounded-xl transition-all duration-300 transform hover:scale-105",a.color),style:{animationDelay:`${t*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center mr-3 font-bold text-gray-800 dark:text-gray-300",children:a.fd}),e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-lg text-gray-800 dark:text-white",children:a.name}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:a.description})]})]}),e.jsxs("div",{className:"text-sm text-gray-700 dark:text-gray-300",children:["Default: ",e.jsx("code",{className:"bg-black/10 dark:bg-white/10 px-2 py-1 rounded",children:a.default})]})]},a.fd))}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Stream Flow Visualization"}),e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0",children:[e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"stdin (0)"}),e.jsx("div",{className:"text-sm",children:"Input → Process"})]})}),e.jsx("svg",{className:"w-8 h-8 text-gray-400 dark:text-gray-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7l5 5m0 0l-5 5m5-5H6"})}),e.jsxs("div",{className:"p-4 bg-gray-800 text-white rounded-lg",children:[e.jsx("div",{className:"font-mono",children:"Command"}),e.jsx("div",{className:"text-xs opacity-80",children:"Process"})]}),e.jsx("svg",{className:"w-8 h-8 text-gray-400 dark:text-gray-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 7l5 5m0 0l-5 5m5-5H6"})}),e.jsxs("div",{className:"flex space-x-4",children:[e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"stdout (1)"}),e.jsx("div",{className:"text-sm",children:"Process → Output"})]})}),e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-red-100 dark:bg-red-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"stderr (2)"}),e.jsx("div",{className:"text-sm",children:"Process → Errors"})]})})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Redirection Operators"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8",children:r.map((a,t)=>e.jsxs("button",{onClick:()=>n(a.id),className:l("p-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-left",m===a.id?`bg-gradient-to-r ${a.color} text-white shadow-lg`:"bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${t*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:l("w-12 h-12 rounded-lg flex items-center justify-center mr-3 text-2xl font-bold",m===a.id?"bg-white/30":"bg-white dark:bg-gray-600"),children:a.symbol}),e.jsxs("div",{children:[e.jsx("div",{className:"font-bold",children:a.name}),e.jsx("div",{className:"text-sm opacity-90",children:a.description})]})]}),e.jsx("code",{className:"block text-sm bg-black/10 dark:bg-white/10 p-2 rounded mt-2",children:a.syntax})]},a.id))}),e.jsxs("div",{className:"p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-4",children:"Redirection Simulation"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-400 mb-2",children:"Command Execution:"}),e.jsx("pre",{className:"text-gray-100 whitespace-pre-wrap font-mono text-sm",children:o||"Select a redirection type to see simulation"})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Quick Examples"}),e.jsx("div",{className:"space-y-2",children:x.map((a,t)=>e.jsxs("div",{className:"p-2 bg-gray-100 dark:bg-gray-800 rounded",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:a.command}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400 mt-1",children:a.description})]},t))})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"File Descriptor Redirection"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command > file"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Short for 1> file"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command 2>&1"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Redirect stderr to stdout"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command > file 2>&1"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Both to file (old style)"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command &> file"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Both to file (Bash)"})]})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Special Files"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command > /dev/null"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Discard output"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command 2> /dev/null"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Discard errors"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:"command < /dev/null"}),e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"No input"})]})]})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Basic File Operations"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Foundation"})]}),e.jsx(i,{fileModule:O,title:"Log file management in Barrackpore server",highlightLines:[5,6,7,8,9,10,11,12,13,14]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to manage log files in the Barrackpore server. Redirection operators help create, overwrite, and append to log files efficiently."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Appending Logs"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Log Management"})]}),e.jsx(i,{fileModule:F,title:"Application logging in Shyamnagar monitoring",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina manages application logs in Shyamnagar. Using `>>` ensures log entries are preserved instead of overwritten."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Error Redirection"}),e.jsx("span",{className:"px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full text-sm font-medium",children:"Error Handling"})]}),e.jsx(i,{fileModule:U,title:"Error logging for Ichapur backup system",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila handles backup errors in Ichapur. Separating stdout and stderr allows clean output while capturing errors for debugging."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Redirection Techniques"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Combined Output Redirection"}),e.jsx(i,{fileModule:D,title:"Complete output capture for Naihati deployment",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Use `&>` when you need to capture both stdout and stderr to the same file. This is cleaner than `command > file 2>&1`."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Here Documents & Here Strings"}),e.jsx(i,{fileModule:M,title:"Inline input for configuration generation",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Note:"})," ","Here documents (",e.jsx("code",{children:"<<"}),") are useful for multi-line input, while here strings (",e.jsx("code",{children:"<<<"}),") work for single-line input."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Redirection Patterns"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Complex Redirection Patterns"}),e.jsx(i,{fileModule:B,title:"Sophisticated I/O redirection for production systems",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Duplicate File Descriptors"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`# Save stdout to fd 3, redirect stdout to file
exec 3>&1
echo "This goes to file" > output.log
# Restore stdout
echo "This goes to terminal" >&3`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Save and restore file descriptors for complex redirection scenarios."})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Process Substitution"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`# Compare outputs of two commands
diff <(ls /dir1) <(ls /dir2)

# Feed command output as file
grep "pattern" <(find . -name "*.txt")`}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Use process substitution to treat command output as files."})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Order Matters in Redirection"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Redirections are processed left to right"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`# WRONG: stderr redirected to current stdout (terminal), then stdout to file
command 2>&1 > output.log

# CORRECT: stdout to file, then stderr to same file
command > output.log 2>&1`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Think about the order: redirect stdout first, then stderr to stdout"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Noclobber Protection"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," `>` overwrites files without warning"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`# Enable noclobber to prevent overwrites
set -o noclobber
echo "test" > existing_file.txt  # Error: cannot overwrite
echo "test" >| existing_file.txt  # Force overwrite with >|`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Use `set -o noclobber` or `>|` to force overwrite"]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Empty File Creation"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," `>` creates empty file even if command fails"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`# Creates empty file even if ls fails
ls /nonexistent > output.txt
# File exists but empty`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Check command success before using output, or use append"]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Logging Strategy"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use `>>` for log files to preserve history"}),e.jsx("li",{children:"Separate stdout and stderr for debugging"}),e.jsx("li",{children:"Use timestamps in log entries"}),e.jsx("li",{children:"Consider log rotation for large files"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Error Handling"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Always redirect stderr for production scripts"}),e.jsx("li",{children:"Use `/dev/null` to discard unimportant output"}),e.jsx("li",{children:"Check exit status after redirections"}),e.jsx("li",{children:"Log errors with context information"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Minimize disk I/O in performance-critical code"}),e.jsx("li",{children:"Use pipes instead of temporary files when possible"}),e.jsx("li",{children:"Consider buffering for high-volume output"}),e.jsx("li",{children:"Use `tee` to split output streams"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Readability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{children:"&>"})," instead of ",e.jsx("code",{children:"> file 2>&1"})," for clarity"]}),e.jsx("li",{children:"Comment complex redirection setups"}),e.jsx("li",{children:"Use here-documents for multi-line input"}),e.jsx("li",{children:"Break complex pipelines into steps"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," ","When would you use"," ",e.jsx("code",{children:"2>&1 | tee file.log"})," ","versus"," ",e.jsx("code",{children:"&> file.log"}),"?"," ","Consider the difference between seeing output and capturing it."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," ","The behavior difference between"," ",e.jsx("code",{children:"command < input.txt"})," ","and"," ",e.jsx("code",{children:"cat input.txt | command"}),". Which preserves command's stdin? Which is more efficient?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A script that uses temporary files for intermediate results to use pipes instead. How does this affect performance and cleanup?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{children:">"})," overwrites, ",e.jsx("code",{children:">>"})," appends"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{children:"2>"})," redirects stderr, ",e.jsx("code",{children:"&>"})," redirects both"]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Order matters: ",e.jsx("code",{children:"command > file 2>&1"})]})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use here-documents for multi-line input"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Redirection is the Swiss Army knife of shell scripting. In Barrackpore's production systems, we use redirection for everything from log rotation to data transformation pipelines. Remember: ",e.jsx("strong",{children:"Always separate stdout and stderr in production scripts"}),". This simple practice has saved us countless debugging hours. Also, `tee` is your friend - it lets you see what's happening while capturing output to files. For complex redirections, use file descriptor duplication (",e.jsx("code",{children:"exec 3>&1"}),") to save and restore streams."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:'When teaching Abhronila and Tuhina, I emphasize hands-on practice with each operator. Create a "redirection playground" script that demonstrates each type. Have students predict what files will contain before running commands. A great exercise: convert a script that uses temporary files to one that uses pipes and process substitution. Also, teach them about `set -o noclobber` early - it prevents accidental file overwrites, a common beginner mistake in Shyamnagar projects.'})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Production Wisdom"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["In the Ichapur logging infrastructure, we use a combination of `tee` and process substitution for sophisticated log handling. For example: ","command 2>&1 | tee >(grep ERROR > error.log) | tee >(grep WARN > warn.log) > output.log",". This splits the stream multiple ways. Also, remember that ","&>"," in Bash is not POSIX - for portable scripts in Naihati, use ","> file 2>&1",". Always test redirection edge cases: what happens when the output file can't be created? What if disk is full? Handle these gracefully."]})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]})},te=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})),G=`#!/bin/bash
# System monitoring pipeline in Barrackpore

echo "=== Barrackpore System Monitoring ==="

# 1. Basic pipe: Count processes
echo "1. Counting running processes:"
ps aux | wc -l
echo "Total processes running"

# 2. Pipe with filter: Find specific processes
echo -e "\\n2. Finding Java processes:"
ps aux | grep java | grep -v grep
echo "Java processes above"

# 3. Pipe with formatting: Disk usage
echo -e "\\n3. Disk usage (sorted by usage %):"
df -h | sort -k5 -hr | head -5
echo "Top 5 disks by usage"

# 4. Pipe with multiple commands
echo -e "\\n4. Memory usage summary:"
free -m | awk 'NR==2{printf "Used: %sMB (%.1f%%)\\n", $3, $3/$2*100}'
echo "Memory utilization"

# 5. Real-time monitoring with pipe
echo -e "\\n5. Top 5 CPU consuming processes:"
ps aux --sort=-%cpu | head -6 | tail -5 | awk '{printf "%-10s %-6s %s\\n", $11, $3, $1}'
echo "Format: Command %CPU User"

# 6. Network connections count by state
echo -e "\\n6. Network connections by state:"
netstat -an | grep tcp | awk '{print $6}' | sort | uniq -c | sort -rn
echo "TCP connection states"

# 7. User login monitoring
echo -e "\\n7. Current logged in users:"
who | awk '{print $1}' | sort | uniq -c | sort -rn
echo "Users with login count"

# 8. System load average
echo -e "\\n8. System load average:"
uptime | awk -F'load average:' '{print $2}' | awk '{printf "1m: %s, 5m: %s, 15m: %s\\n", $1, $2, $3}'
echo "Load averages"`,z=`#!/bin/bash
# Log analysis pipeline for Shyamnagar servers

echo "=== Shyamnagar Server Log Analysis ==="
LOG_FILE="/var/log/shyamnagar/server.log"

# Create sample log data if file doesn't exist
if [ ! -f "$LOG_FILE" ]; then
    echo "Creating sample log data..."
    cat > "$LOG_FILE" << 'EOF'
2024-01-15 08:30:45 INFO Application started successfully
2024-01-15 08:31:10 WARN High memory usage detected: 85%
2024-01-15 08:32:05 ERROR Database connection failed
2024-01-15 08:33:22 INFO User login: swadeep
2024-01-15 08:34:18 ERROR File not found: /data/config.json
2024-01-15 08:35:42 INFO Backup completed
2024-01-15 08:36:15 WARN Slow query detected: 4.2s
2024-01-15 08:37:30 ERROR Permission denied: /var/log/app.log
2024-01-15 08:38:55 INFO Cache cleared
2024-01-15 08:39:10 WARN Disk space low: 15% free
EOF
fi

echo "Analyzing log file: $LOG_FILE"
echo "================================="

# 1. Count log entries by level
echo -e "\\n1. Log level distribution:"
grep -E "(INFO|WARN|ERROR)" "$LOG_FILE" | \\
    awk '{print $3}' | \\
    sort | \\
    uniq -c | \\
    sort -rn | \\
    awk '{printf "%-6s: %3d entries\\n", $2, $1}'

# 2. Extract error messages only
echo -e "\\n2. Error messages:"
grep "ERROR" "$LOG_FILE" | \\
    sed 's/.*ERROR //' | \\
    sort

# 3. Extract timestamps of warnings
echo -e "\\n3. Warning timestamps:"
grep "WARN" "$LOG_FILE" | \\
    awk '{print $1, $2}' | \\
    while read timestamp; do
        echo "Warning at: $timestamp"
    done

# 4. Count events per minute
echo -e "\\n4. Events per minute:"
awk '{print $1, $2}' "$LOG_FILE" | \\
    awk -F: '{print $1":"$2}' | \\
    sort | \\
    uniq -c | \\
    sort -n | \\
    awk '{printf "%s:00 - %d events\\n", $2, $1}'

# 5. Extract usernames from log entries
echo -e "\\n5. User activities detected:"
grep -o "login: [a-zA-Z]*" "$LOG_FILE" | \\
    awk '{print $2}' | \\
    sort | \\
    uniq -c | \\
    while read count user; do
        echo "User $user: $count login(s)"
    done

# 6. Find resource-related warnings
echo -e "\\n6. Resource warnings:"
grep -i "memory\\|disk\\|cpu" "$LOG_FILE" | \\
    sed 's/.*WARN //' | \\
    sort

# 7. Calculate error rate
echo -e "\\n7. Error statistics:"
total_lines=$(wc -l < "$LOG_FILE")
error_lines=$(grep -c "ERROR" "$LOG_FILE")
if [ $total_lines -gt 0 ]; then
    error_rate=$((error_lines * 100 / total_lines))
    echo "Total entries: $total_lines"
    echo "Errors: $error_lines"
    echo "Error rate: \${error_rate}%"
else
    echo "No log entries found"
fi

# 8. Create summary report
echo -e "\\n8. Summary report:"
{
    echo "=== Shyamnagar Log Analysis Report ==="
    echo "Generated: $(date)"
    echo "Log file: $LOG_FILE"
    echo "Analysis period: $(head -1 "$LOG_FILE" | awk '{print $1}')"
    echo "----------------------------------------"
    grep -c "INFO" "$LOG_FILE" | awk '{print "INFO events: "$1}'
    grep -c "WARN" "$LOG_FILE" | awk '{print "WARN events: "$1}'
    grep -c "ERROR" "$LOG_FILE" | awk '{print "ERROR events: "$1}'
    echo "----------------------------------------"
    echo "Most recent error:"
    grep "ERROR" "$LOG_FILE" | tail -1 | sed 's/.*ERROR //'
} | tee /tmp/log_analysis_report.txt

echo -e "\\nReport saved to: /tmp/log_analysis_report.txt"`,q=`#!/bin/bash
# Data processing pipeline for Ichapur analytics

echo "=== Ichapur Data Processing Pipeline ==="

# Create sample data file
DATA_FILE="/tmp/ichapur_sales.csv"
cat > "$DATA_FILE" << 'EOF'
date,product,region,quantity,price
2024-01-15,Widget A,North,150,25.50
2024-01-15,Widget B,South,200,18.75
2024-01-15,Widget A,East,180,25.50
2024-01-15,Widget C,West,90,32.00
2024-01-16,Widget B,North,220,18.75
2024-01-16,Widget A,South,170,25.50
2024-01-16,Widget C,East,110,32.00
2024-01-16,Widget B,West,190,18.75
2024-01-17,Widget A,North,160,25.50
2024-01-17,Widget C,South,85,32.00
EOF

echo "Processing sales data from: $DATA_FILE"
echo "=========================================="

# Multi-stage pipeline 1: Daily sales summary
echo -e "\\n1. Daily Sales Summary:"
cat "$DATA_FILE" | \\
    tail -n +2 | \\                # Skip header
    awk -F, '{print $1, $4 * $5}' | \\    # Calculate revenue
    awk '{
        date=$1
        revenue=$2
        total[date] += revenue
        count[date]++
    }
    END {
        for (date in total) {
            printf "%s: $%.2f (avg: $%.2f)\\n", 
                   date, total[date], total[date]/count[date]
        }
    }' | \\
    sort

# Multi-stage pipeline 2: Product performance
echo -e "\\n2. Product Performance Ranking:"
cat "$DATA_FILE" | \\
    tail -n +2 | \\
    awk -F, '{
        product=$2
        quantity=$4
        price=$5
        revenue[product] += quantity * price
        units[product] += quantity
    }
    END {
        for (product in revenue) {
            avg_price = revenue[product] / units[product]
            printf "%s,%.0f,%.2f,%.2f\\n", 
                   product, units[product], revenue[product], avg_price
        }
    }' | \\
    sort -t, -k3 -nr | \\          # Sort by revenue
    awk -F, 'BEGIN {
        print "Product,Units,Revenue,Avg Price"
        print "--------------------------------"
    }
    {
        printf "%-10s %6d $%9.2f $%8.2f\\n", $1, $2, $3, $4
    }'

# Multi-stage pipeline 3: Regional analysis
echo -e "\\n3. Regional Analysis:"
cat "$DATA_FILE" | \\
    tail -n +2 | \\
    awk -F, '{
        region=$3
        product=$2
        quantity=$4
        region_quantity[region] += quantity
        product_quantity[region,product] += quantity
    }
    END {
        # First pass: total by region
        for (region in region_quantity) {
            printf "Region: %s\\n", region
            printf "  Total units: %d\\n", region_quantity[region]
            printf "  Product breakdown:\\n"
            
            # Second pass: products in this region
            for (key in product_quantity) {
                split(key, parts, SUBSEP)
                if (parts[1] == region) {
                    printf "    - %s: %d units\\n", parts[2], product_quantity[key]
                }
            }
            print ""
        }
    }'

# Multi-stage pipeline 4: Complex transformation
echo -e "\\n4. Data Quality Check:"
cat "$DATA_FILE" | \\
    tail -n +2 | \\
    awk -F, '{
        # Flag suspicious entries
        if ($4 <= 0) {
            printf "ERROR: Invalid quantity on %s: %s\\n", $1, $0
        } else if ($5 <= 0) {
            printf "ERROR: Invalid price on %s: %s\\n", $1, $0
        } else if ($4 > 1000) {
            printf "WARN: Large order on %s: %d units\\n", $1, $4
        } else {
            print "OK: " $0
        }
    }' | \\
    grep -E "(ERROR|WARN)" | \\
    sort

# Multi-stage pipeline 5: Create summary report
echo -e "\\n5. Generating Summary Report..."
cat "$DATA_FILE" | \\
    tail -n +2 | \\
    awk -F, 'BEGIN {
        total_revenue = 0
        total_units = 0
        products_count = 0
        split("", products_seen)
    }
    {
        revenue = $4 * $5
        total_revenue += revenue
        total_units += $4
        
        if (!($2 in products_seen)) {
            products_seen[$2] = 1
            products_count++
        }
    }
    END {
        print "=== Ichapur Sales Summary ==="
        print "Period: 2024-01-15 to 2024-01-17"
        print "Total Revenue: $" total_revenue
        print "Total Units Sold: " total_units
        print "Average Price: $" total_revenue/total_units
        print "Unique Products: " products_count
        print "Average Daily Revenue: $" total_revenue/3
    }'

# Cleanup
rm -f "$DATA_FILE"`,H=`#!/bin/bash
# Error handling in Naihati deployment pipelines

echo "=== Naihati Deployment Pipeline with Error Handling ==="

# Enable pipefail for better error detection
set -o pipefail

# Function to simulate deployment steps
simulate_deploy() {
    local step="$1"
    local should_fail="\${2:-false}"
    
    echo "Executing: $step"
    
    if [ "$should_fail" = "true" ]; then
        echo "Simulating failure in: $step" >&2
        return 1
    else
        echo "Success: $step"
        return 0
    fi
}

echo "1. Basic pipeline with error handling:"
echo "---------------------------------------"

# Pipeline with error checking
if simulate_deploy "Step 1: Check dependencies" | \\
   simulate_deploy "Step 2: Build application" | \\
   simulate_deploy "Step 3: Run tests"; then
    echo "✓ Pipeline completed successfully"
else
    echo "✗ Pipeline failed with exit code: $?"
    echo "PIPESTATUS: \${PIPESTATUS[@]}"
fi

echo -e "\\n2. Pipeline with simulated failure:"
echo "----------------------------------------"

# Reset pipe status
PIPESTATUS=()

if simulate_deploy "Step 1: Check dependencies" | \\
   simulate_deploy "Step 2: Build application" true | \\
   simulate_deploy "Step 3: Run tests"; then
    echo "✓ Pipeline completed successfully"
else
    echo "✗ Pipeline failed"
    echo "Individual exit codes: \${PIPESTATUS[@]}"
    
    # Check which step failed
    for i in "\${!PIPESTATUS[@]}"; do
        if [ "\${PIPESTATUS[$i]}" -ne 0 ]; then
            echo "  Step $((i+1)) failed with code: \${PIPESTATUS[$i]}"
        fi
    done
fi

echo -e "\\n3. Using tee to capture output while checking errors:"
echo "---------------------------------------------------------"

{
    echo "=== Deployment Log ==="
    echo "Start time: $(date)"
    
    # Simulate deployment steps with tee
    simulate_deploy "Step 1: Backup current version"
    simulate_deploy "Step 2: Deploy new binaries" true
    simulate_deploy "Step 3: Update configuration"
    
    echo "End time: $(date)"
} 2>&1 | tee /tmp/deployment.log | \\
    while read line; do
        # Process each line while also checking for errors
        if echo "$line" | grep -q "Simulating failure"; then
            echo "ERROR DETECTED: $line" >&2
        fi
    done

deploy_exit=\${PIPESTATUS[0]}
echo "Deployment exit code: $deploy_exit"

echo -e "\\n4. Complex error handling with multiple conditions:"
echo "--------------------------------------------------------"

# Create a more complex pipeline
deploy_pipeline() {
    local log_file="$1"
    
    # Track individual command status
    local status1 status2 status3
    
    # Step 1: Pre-deployment checks
    simulate_deploy "Pre-check: Disk space" > >(tee -a "$log_file") 2>&1
    status1=$?
    
    # Step 2: Build (might fail)
    simulate_deploy "Build: Compile sources" true > >(tee -a "$log_file") 2>&1
    status2=$?
    
    # Step 3: Deploy (only if build succeeded)
    if [ $status2 -eq 0 ]; then
        simulate_deploy "Deploy: Copy files" > >(tee -a "$log_file") 2>&1
        status3=$?
    else
        echo "Skipping deployment due to build failure" | tee -a "$log_file"
        status3=0  # Not an error, just skipped
    fi
    
    # Return overall status
    if [ $status1 -eq 0 ] && [ $status2 -eq 0 ] && [ $status3 -eq 0 ]; then
        return 0
    else
        return 1
    fi
}

echo "Running complex deployment pipeline..."
deploy_pipeline "/tmp/naihati_deploy.log"
pipeline_status=$?

echo "Pipeline status: $pipeline_status"
echo -e "\\nLog file contents:"
cat "/tmp/naihati_deploy.log"

echo -e "\\n5. Best practices summary:"
echo "------------------------------"
cat << 'EOF'
Best practices for pipe error handling:
1. Always use 'set -o pipefail' in production scripts
2. Check PIPESTATUS array for individual command status
3. Use 'tee' to capture output while preserving error detection
4. Consider using process substitution for complex error handling
5. Log errors with context for debugging
6. Implement retry logic for transient failures
EOF

# Cleanup
rm -f "/tmp/deployment.log" "/tmp/naihati_deploy.log"`,V=`#!/bin/bash
# Optimizing pipeline performance for large datasets

echo "=== Pipeline Performance Optimization ==="

# Generate a large dataset
echo "Generating test data (100000 lines)..."
seq 1 100000 > /tmp/large_data.txt
echo "Additional data..." >> /tmp/large_data.txt
echo "More lines..." >> /tmp/large_data.txt
echo "Done. File size: $(wc -l < /tmp/large_data.txt) lines"

echo -e "\\n1. Testing different pipeline patterns:"
echo "------------------------------------------"

# Pattern 1: Simple but inefficient
echo -e "\\na) Inefficient pattern (multiple greps):"
time {
    grep "1" /tmp/large_data.txt | \\
    grep "2" | \\
    grep "3" | \\
    grep "4" | \\
    grep "5" > /tmp/result1.txt
}
echo "Results: $(wc -l < /tmp/result1.txt) lines"

# Pattern 2: Single grep with regex
echo -e "\\nb) Efficient pattern (single grep with regex):"
time {
    grep "1.*2.*3.*4.*5" /tmp/large_data.txt > /tmp/result2.txt
}
echo "Results: $(wc -l < /tmp/result2.txt) lines"

# Pattern 3: Using awk instead of multiple pipes
echo -e "\\nc) Using awk (single process):"
time {
    awk '/1/ && /2/ && /3/ && /4/ && /5/' /tmp/large_data.txt > /tmp/result3.txt
}
echo "Results: $(wc -l < /tmp/result3.txt) lines"

echo -e "\\n2. Stream processing vs buffering:"
echo "--------------------------------------"

# Create a data generator function
generate_data() {
    for i in {1..50000}; do
        echo "Line $i: $(date +%s%N) $(shuf -i 100-999 -n 1)"
        # Small delay to simulate streaming
        sleep 0.0001
    done
}

echo -e "\\na) Stream processing (process as data arrives):"
time {
    generate_data | \\
    awk '{print $1, $2, $3}' | \\
    grep "Line 1" | \\
    head -100 > /tmp/stream_results.txt
}

echo -e "\\nb) Buffered processing (collect all then process):"
time {
    generate_data > /tmp/buffer.txt
    cat /tmp/buffer.txt | \\
    awk '{print $1, $2, $3}' | \\
    grep "Line 1" | \\
    head -100 > /tmp/buffer_results.txt
}

echo -e "\\n3. Parallel processing with xargs:"
echo "--------------------------------------"

# Create files for processing
mkdir -p /tmp/parallel_test
for i in {1..100}; do
    seq 1 1000 > "/tmp/parallel_test/file_$i.txt"
done

echo -e "\\na) Sequential processing:"
time {
    find /tmp/parallel_test -name "*.txt" -exec wc -l {} \\; | \\
    awk '{sum += $1} END {print "Total lines:", sum}'
}

echo -e "\\nb) Parallel processing (4 jobs):"
time {
    find /tmp/parallel_test -name "*.txt" -print0 | \\
    xargs -0 -P4 -n1 wc -l | \\
    awk '{sum += $1} END {print "Total lines:", sum}'
}

echo -e "\\n4. Memory usage considerations:"
echo "-----------------------------------"

# Large sort example
echo "Creating large unsorted file..."
seq 1000000 | shuf > /tmp/large_unsorted.txt

echo -e "\\na) Sorting with pipe (may use temp files):"
time {
    sort /tmp/large_unsorted.txt > /tmp/sorted1.txt
}

echo -e "\\nb) Using sort with memory limit:"
time {
    sort -S 100M /tmp/large_unsorted.txt > /tmp/sorted2.txt
}

echo -e "\\n5. Pipeline optimization tips:"
echo "----------------------------------"
cat << 'EOF'
Performance optimization strategies:
1. Filter early: Remove unwanted data as soon as possible
2. Use fewer processes: Combine operations in awk/sed
3. Avoid unnecessary sorts: sort breaks streaming
4. Use appropriate buffer sizes
5. Consider parallel processing for independent tasks
6. Profile with 'time' command to identify bottlenecks
7. Use efficient regex patterns
8. Consider temporary files for very large datasets
EOF

# Cleanup
rm -rf /tmp/large_data.txt /tmp/result*.txt /tmp/stream_results.txt \\
       /tmp/buffer.txt /tmp/buffer_results.txt /tmp/parallel_test \\
       /tmp/large_unsorted.txt /tmp/sorted*.txt`,K=`#!/bin/bash
# Advanced pipeline patterns for production analytics

echo "=== Advanced Pipeline Patterns ==="

echo "1. Process Substitution for Multiple Inputs:"
echo "--------------------------------------------"

# Compare two directories
echo "Comparing /tmp and /var/tmp:"
diff <(ls -la /tmp | head -10) <(ls -la /var/tmp | head -10) || true

# Combine outputs from multiple commands
echo -e "\\nCombined system info:"
paste <(uptime) <(date) <(whoami)

echo -e "\\n2. Named Pipes (FIFO) for Complex Workflows:"
echo "------------------------------------------------"

# Create named pipe
PIPE_PATH="/tmp/my_pipe"
rm -f "$PIPE_PATH"
mkfifo "$PIPE_PATH"

# Producer: Generate data
(
    echo "Starting data generation..."
    for i in {1..5}; do
        echo "Data packet $i: $(date +%s%N)"
        sleep 0.5
    done
    echo "END"
) > "$PIPE_PATH" &

# Consumer: Process data
(
    echo "Starting data processing..."
    while read line; do
        if [ "$line" = "END" ]; then
            break
        fi
        echo "Processed: $line" | sed 's/Data/Processed data/'
    done
) < "$PIPE_PATH"

wait
rm -f "$PIPE_PATH"

echo -e "\\n3. Tee for Multi-directional Pipelines:"
echo "-------------------------------------------"

# Pipeline that splits, processes, and recombines
echo "Processing with tee splitting:"
{
    echo "=== Multi-path Processing ==="
    seq 1 10
} | tee \\
    >(awk '{sum += $1} END {print "Sum:", sum}' > /tmp/sum.txt) \\
    >(awk '{prod = !prod ? $1 : prod * $1} END {print "Product:", prod}' > /tmp/prod.txt) \\
    >(awk '{print "Square:", $1 * $1}' > /tmp/squares.txt) \\
    > /tmp/original.txt

echo "Results:"
echo "Original: $(cat /tmp/original.txt | head -5)..."
echo "Sum: $(cat /tmp/sum.txt)"
echo "Product: $(cat /tmp/prod.txt)"
echo "Squares: $(cat /tmp/squares.txt | head -3)..."

echo -e "\\n4. Co-processes for Bidirectional Communication:"
echo "-----------------------------------------------------"

# Using coproc for interactive communication
coproc CALC {
    bc -l
}

# Send calculations
echo "5 + 3" >&"\${CALC[1]}"
read -u "\${CALC[0]}" result
echo "5 + 3 = $result"

echo "2 * 3.14" >&"\${CALC[1]}"
read -u "\${CALC[0]}" result
echo "2 * 3.14 = $result"

# Close coproc
exec {CALC[1]}>&-

echo -e "\\n5. Pipeline with Error Recovery:"
echo "------------------------------------"

# Function with retry logic
retry_pipeline() {
    local max_retries=3
    local retry_count=0
    
    while [ $retry_count -lt $max_retries ]; do
        if [ $retry_count -gt 0 ]; then
            echo "Retry attempt $retry_count/$max_retries"
        fi
        
        # Pipeline that might fail
        set +e
        (
            set -e
            echo "Step 1: Fetching data"
            echo "data line 1"
            echo "data line 2"
            if [ $retry_count -eq 1 ]; then
                echo "Simulating transient failure" >&2
                exit 1
            fi
            echo "Step 2: Processing data"
            echo "processed: data line 1"
            echo "processed: data line 2"
            echo "Step 3: Finalizing"
        ) 2>&1 | tee /tmp/pipeline.log
            
        pipeline_exit=\${PIPESTATUS[0]}
        set -e
        
        if [ $pipeline_exit -eq 0 ]; then
            echo "Pipeline succeeded!"
            break
        else
            echo "Pipeline failed with exit code: $pipeline_exit"
            retry_count=$((retry_count + 1))
            sleep 1
        fi
    done
    
    if [ $retry_count -eq $max_retries ]; then
        echo "Pipeline failed after $max_retries attempts"
        return 1
    fi
    return 0
}

retry_pipeline

echo -e "\\n6. Dynamic Pipeline Construction:"
echo "-------------------------------------"

# Build pipeline based on conditions
build_pipeline() {
    local filters=()
    
    # Add filters based on arguments
    for arg in "$@"; do
        case $arg in
            numeric)
                filters+=("grep '[0-9]'")
                ;;
            uppercase)
                filters+=("tr 'a-z' 'A-Z'")
                ;;
            reverse)
                filters+=("tac")
                ;;
            unique)
                filters+=("sort -u")
                ;;
        esac
    done
    
    # Execute the constructed pipeline
    echo "Input data:
apple
Banana
123
cherry
456" | eval "$(IFS='|'; echo "\${filters[*]}")"
}

echo "Testing dynamic pipeline with: numeric + uppercase"
build_pipeline numeric uppercase

echo -e "\\n7. Pipeline Performance Monitoring:"
echo "--------------------------------------"

# Monitor pipeline performance
monitor_pipeline() {
    local pipeline="$1"
    
    echo "Monitoring pipeline: $pipeline"
    
    # Time the pipeline
    time eval "$pipeline" > /dev/null
    
    # Monitor memory
    /usr/bin/time -v bash -c "$pipeline" 2>&1 | grep -E "Maximum resident|Elapsed"
}

monitor_pipeline 'seq 1 1000000 | grep "1" | wc -l'

echo -e "\\n8. Pipeline Design Patterns Summary:"
echo "----------------------------------------"
cat << 'EOF'
Advanced Pipeline Patterns:
1. Process Substitution: <(cmd) for multiple inputs
2. Named Pipes: mkfifo for complex workflows
3. Tee Splitting: Multiple processing paths
4. Co-processes: Bidirectional communication
5. Error Recovery: Retry logic in pipelines
6. Dynamic Pipelines: Build based on conditions
7. Performance Monitoring: Track resource usage
8. Parallel Processing: xargs -P or GNU parallel

Choose pattern based on:
- Data volume and velocity
- Error handling requirements
- Processing complexity
- Resource constraints
EOF

# Cleanup
rm -f /tmp/sum.txt /tmp/prod.txt /tmp/squares.txt /tmp/original.txt /tmp/pipeline.log`,Y=()=>{const[m,p]=c.useState("basic"),[o,h]=c.useState(""),[r,g]=c.useState(0),x=[{id:"basic",name:"Basic Pipe",description:"Simple command chaining",syntax:"command1 | command2",color:"from-blue-500 to-cyan-600",example:"ls | grep .txt"},{id:"text",name:"Text Processing",description:"Filtering and transforming text",syntax:"cat file | grep pattern | sort",color:"from-green-500 to-emerald-600",example:"cat logs.txt | grep ERROR | sort"},{id:"multi",name:"Multi-stage",description:"Complex multi-command pipelines",syntax:"cmd1 | cmd2 | cmd3 | cmd4",color:"from-purple-500 to-pink-600",example:"ps aux | grep java | awk '{print $2}' | xargs kill"},{id:"tee",name:"Tee Pipe",description:"Split pipeline output",syntax:"command | tee file | command",color:"from-orange-500 to-red-600",example:"make | tee build.log | grep -i error"},{id:"named",name:"Named Pipe",description:"FIFO for process communication",syntax:"mkfifo pipe; cmd1 > pipe & cmd2 < pipe",color:"from-yellow-500 to-amber-600",example:"mkfifo mypipe; producer > mypipe & consumer < mypipe"},{id:"process",name:"Process Substitution",description:"Treat command output as file",syntax:"diff <(cmd1) <(cmd2)",color:"from-indigo-500 to-purple-600",example:"diff <(sort file1) <(sort file2)"}],n=[{stage:1,command:"Generate Data",example:"seq 1 100",output:`1
2
3
...
100`},{stage:2,command:"Filter Data",example:"grep '^[0-9]*[02468]$'",output:`2
4
6
...
100`},{stage:3,command:"Transform Data",example:"sed 's/$/ bottles/'",output:`2 bottles
4 bottles
...
100 bottles`},{stage:4,command:"Sort Data",example:"sort -n",output:`2 bottles
4 bottles
...
100 bottles`},{stage:5,command:"Limit Output",example:"head -5",output:`2 bottles
4 bottles
6 bottles
8 bottles
10 bottles`}],a=()=>{if(r<n.length){const s=n[r];h(`Stage ${s.stage}: ${s.command}
Command: ${s.example}

Output:
${s.output}`),g(r+1)}else g(0),h("")},t=[{command:"grep",purpose:"Filter lines matching pattern",example:"cat file | grep 'error'"},{command:"sort",purpose:"Sort lines",example:"cat file | sort -n"},{command:"uniq",purpose:"Remove duplicate lines",example:"cat file | sort | uniq"},{command:"wc",purpose:"Count words/lines/characters",example:"cat file | wc -l"},{command:"awk",purpose:"Pattern scanning and processing",example:"cat file | awk '{print $1}'"},{command:"sed",purpose:"Stream editor for filtering/transforming",example:"cat file | sed 's/old/new/g'"},{command:"tee",purpose:"Split output to file and stdout",example:"command | tee log.txt"},{command:"xargs",purpose:"Build and execute command lines",example:"find . -name *.txt | xargs rm"}];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",style:{animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4",children:"Pipes: Chaining Commands with |"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 leading-relaxed",children:"Master the art of command chaining using pipes - the Unix philosophy of connecting small, specialized programs together to perform complex tasks. Learn to build efficient data processing pipelines that transform, filter, and analyze data streamingly."})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.0s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"})}),"Pipe Fundamentals"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"What is a Pipe?"}),e.jsx("div",{className:"p-4 bg-white dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["The pipe operator (",e.jsx("code",{className:"font-mono text-blue-600 dark:text-blue-400",children:"|"}),") connects the",e.jsx("strong",{children:" stdout"})," of one command to the ",e.jsx("strong",{children:"stdin"})," of another command, allowing data to flow between commands without temporary files."]})}),e.jsxs("div",{className:"p-4 bg-white dark:bg-gray-700 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Data flows left to right through the pipeline"}),e.jsx("li",{children:"Each command runs in its own subshell"}),e.jsx("li",{children:"Pipes enable stream processing (no intermediate files)"}),e.jsx("li",{children:"Exit status is of the last command in pipe (by default)"}),e.jsx("li",{children:"Pipes can be combined with redirection"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-semibold text-gray-800 dark:text-white",children:"Pipe Visualization"}),e.jsxs("div",{className:"p-4 bg-gray-900 text-gray-100 rounded-lg",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-blue-600 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"Command 1"}),e.jsx("div",{className:"text-sm",children:"stdout →"})]})}),e.jsx("svg",{className:"w-8 h-8 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"})}),e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-green-600 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"Pipe"}),e.jsx("div",{className:"text-sm",children:"Data Flow"})]})}),e.jsx("svg",{className:"w-8 h-8 text-gray-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"})}),e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"p-3 bg-purple-600 rounded-lg",children:[e.jsx("div",{className:"font-bold",children:"Command 2"}),e.jsx("div",{className:"text-sm",children:"← stdin"})]})})]}),e.jsxs("div",{className:"text-center mt-4",children:[e.jsx("code",{className:"block bg-gray-800 p-3 rounded font-mono",children:"command1 | command2"}),e.jsx("div",{className:"text-sm text-gray-400 mt-2",children:"Output of command1 becomes input of command2"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.2s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Pipe Types & Patterns"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8",children:x.map((s,d)=>e.jsxs("button",{onClick:()=>p(s.id),className:l("p-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-left",m===s.id?`bg-gradient-to-r ${s.color} text-white shadow-lg`:"bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-300"),style:{animationDelay:`${d*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.6s_ease-out]"},children:[e.jsx("div",{className:"font-bold mb-1",children:s.name}),e.jsx("div",{className:"text-sm mb-2",children:s.description}),e.jsx("code",{className:"text-xs opacity-80 bg-black/10 dark:bg-white/10 px-2 py-1 rounded block truncate mb-1",children:s.syntax}),e.jsx("div",{className:"text-xs opacity-70",children:s.example})]},s.id))}),e.jsxs("div",{className:"p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-4",children:"Pipeline Stage Simulation"}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Multi-stage Pipeline"}),e.jsx("div",{className:"space-y-2 mb-4",children:n.map((s,d)=>e.jsx("div",{className:l("p-3 rounded-lg transition-all duration-300 transform",r>d?"bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg scale-105":"bg-gray-100 dark:bg-gray-700"),children:e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:l("w-8 h-8 rounded-full flex items-center justify-center mr-3",r>d?"bg-white/30":"bg-gray-200 dark:bg-gray-600"),children:e.jsx("span",{className:l("font-bold",r>d?"text-white":"text-gray-600 dark:text-gray-400"),children:s.stage})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:s.command}),e.jsx("div",{className:"text-sm opacity-80 font-mono",children:s.example})]})]})},s.stage))}),e.jsxs("button",{onClick:a,className:"w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center",children:[e.jsxs("svg",{className:"w-5 h-5 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})]}),r===0?"Start Pipeline":r===n.length?"Reset Simulation":"Next Stage"]})]})}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"Pipeline Execution"}),e.jsxs("div",{className:"mb-4",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Current Stage:"}),e.jsx("div",{className:"font-mono text-lg font-bold text-blue-600 dark:text-blue-400",children:r>0?n[r-1]?.command:"Ready to start"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Pipeline Output:"}),e.jsx("pre",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg text-sm whitespace-pre-wrap font-mono min-h-[200px]",children:o||`# Click "Start Pipeline" to begin
# the multi-stage pipeline simulation`})]}),r>0&&e.jsxs("div",{className:"mt-4 p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("div",{className:"text-sm text-gray-500 dark:text-gray-400 mb-1",children:"Data Flow:"}),e.jsxs("ul",{className:"text-gray-700 dark:text-gray-300 space-y-1",children:[r>=1&&e.jsx("li",{children:"✓ Generated 1-100 with seq"}),r>=2&&e.jsx("li",{children:"✓ Filtered even numbers with grep"}),r>=3&&e.jsx("li",{children:"✓ Transformed numbers to text with sed"}),r>=4&&e.jsx("li",{children:"✓ Sorted numerically with sort"}),r>=5&&e.jsx("li",{children:"✓ Limited to top 5 with head"})]})]})]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Common Pipe Commands"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:t.map((s,d)=>e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1",style:{animationDelay:`${d*100}ms`,animation:"motion-safe:animate-[fadeInUp_0.8s_ease-out]"},children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3",children:e.jsx("span",{className:"font-bold text-blue-600 dark:text-blue-400",children:s.command})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-gray-800 dark:text-white",children:s.command}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:s.purpose})]})]}),e.jsx("code",{className:"text-xs text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-2 rounded",children:s.example})]},s.command))})]}),e.jsxs("div",{className:"mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Real-World Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Basic Pipe Operations"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium",children:"Foundation"})]}),e.jsx(i,{fileModule:G,title:"System monitoring pipeline in Barrackpore",highlightLines:[5,6,7,8,9,10,11,12,13]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Swadeep needs to monitor system resources in Barrackpore. Pipes allow chaining multiple commands to extract and format relevant information."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Text Processing Pipeline"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium",children:"Data Analysis"})]}),e.jsx(i,{fileModule:z,title:"Log analysis pipeline for Shyamnagar servers",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina analyzes server logs in Shyamnagar. Pipes transform raw log data into meaningful statistics and reports."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Multi-stage Processing"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium",children:"Complex Processing"})]}),e.jsx(i,{fileModule:q,title:"Data processing pipeline for Ichapur analytics",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsx("div",{className:"p-4 bg-gray-100 dark:bg-gray-700 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Scenario:"})," Abhronila processes analytics data in Ichapur. Multi-stage pipes clean, transform, and analyze data in a single command."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_1.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Pipe Techniques"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Pipe Error Handling"}),e.jsx(i,{fileModule:H,title:"Error handling in Naihati deployment pipelines",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Use `set -o pipefail` to detect errors in any stage of a pipeline, not just the last command."]})})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Performance Considerations"}),e.jsx(i,{fileModule:V,title:"Optimizing pipeline performance for large datasets",highlightLines:[5,6,7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Note:"})," Pipes process data streamingly, but some commands (like `sort`) need all data before producing output."]})})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.0s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Pipes vs Temporary Files"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),"Using Pipes"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`# Process data without intermediate files
cat large_file.txt |     grep "pattern" |     sort |     uniq -c |     sort -nr |     head -10`}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"No disk I/O for intermediate results"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Stream processing (memory efficient)"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-green-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Cleaner, more readable code"})]})]})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsxs("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3 flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),"Using Temporary Files"]}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block bg-gray-100 dark:bg-gray-800 p-3 rounded mb-3",children:`# Process data with intermediate files
cat large_file.txt > tmp1
grep "pattern" tmp1 > tmp2
sort tmp2 > tmp3
uniq -c tmp3 > tmp4
sort -nr tmp4 > tmp5
head -10 tmp5
# Cleanup
rm tmp1 tmp2 tmp3 tmp4 tmp5`}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-red-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Disk I/O overhead"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-red-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Need cleanup to avoid disk filling"})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("svg",{className:"w-5 h-5 text-red-500 mr-2",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"More verbose code"})]})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-white/70 dark:bg-gray-700/70 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-3",children:"When to Use Each"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium text-gray-800 dark:text-white mb-2",children:"Use Pipes When:"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Processing data sequentially"}),e.jsx("li",{children:"Working with streamable data"}),e.jsx("li",{children:"Performance is important"}),e.jsx("li",{children:"Want cleaner code"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium text-gray-800 dark:text-white mb-2",children:"Use Files When:"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Need to reuse intermediate results"}),e.jsx("li",{children:"Commands need random access to data"}),e.jsx("li",{children:"Debugging intermediate steps"}),e.jsx("li",{children:"Piping is not possible"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.2s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z"})}),"Common Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-red-800 dark:text-red-300 mb-2",children:"Variable Scope in Pipelines"}),e.jsxs("p",{className:"text-red-700 dark:text-red-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," Each command in a pipeline runs in a subshell"]}),e.jsx("code",{className:"text-sm text-red-800 dark:text-red-300 block bg-red-100 dark:bg-red-900/30 p-3 rounded mb-2",children:`count=0
seq 10 | while read num; do
    count=$((count + num))
done
echo "Total: $count"  # Prints 0!`}),e.jsxs("p",{className:"text-red-700 dark:text-red-300",children:[e.jsx("strong",{children:"Solution:"})," Avoid pipelines for variable accumulation, or use process substitution"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`count=0
while read num; do
    count=$((count + num))
done < <(seq 10)
echo "Total: $count"  # Correct: 55`})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-yellow-800 dark:text-yellow-300 mb-2",children:"Pipe Error Detection"}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," By default, only last command's exit status matters"]}),e.jsx("code",{className:"text-sm text-yellow-800 dark:text-yellow-300 block bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded mb-2",children:`# If grep fails but wc succeeds, pipeline returns 0
grep "pattern" file.txt | wc -l
echo $?  # 0 even if pattern not found`}),e.jsxs("p",{className:"text-yellow-700 dark:text-yellow-300",children:[e.jsx("strong",{children:"Solution:"})," Use `set -o pipefail` or check `PIPESTATUS` array"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`set -o pipefail
grep "pattern" file.txt | wc -l
echo $?  # Non-zero if any command fails
# Or check individual commands
grep "pattern" file.txt | wc -l
echo "\${PIPESTATUS[@]}"  # Shows [grep_exit, wc_exit]`})]}),e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-700/70 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Performance with sort"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Problem:"})," `sort` needs all input before producing output"]}),e.jsx("code",{className:"text-sm text-blue-800 dark:text-blue-300 block bg-blue-100 dark:bg-blue-900/30 p-3 rounded mb-2",children:`# sort buffers all data, loses streaming benefits
generate_large_data | sort | process_stream`}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-300",children:[e.jsx("strong",{children:"Solution:"})," Consider alternatives or use sort early in small datasets"]}),e.jsx("code",{className:"text-sm text-green-800 dark:text-green-300 block bg-green-100 dark:bg-green-900/30 p-3 rounded",children:`# Filter first, then sort smaller dataset
generate_large_data | grep "interesting" | sort | process_stream
# Or use temporary file for huge datasets
generate_large_data > tmpfile
sort tmpfile | process_stream
rm tmpfile`})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.4s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Pipeline Design"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Filter early to reduce data volume"}),e.jsx("li",{children:"Put memory-intensive commands (sort) after filtering"}),e.jsx("li",{children:"Use `tee` for debugging intermediate results"}),e.jsx("li",{children:"Break long pipelines for readability"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Error Handling"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use `set -o pipefail` in production scripts"}),e.jsx("li",{children:"Check `PIPESTATUS` array for debugging"}),e.jsx("li",{children:"Handle pipe failures gracefully"}),e.jsx("li",{children:"Log errors from each pipeline stage"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Avoid unnecessary commands in pipelines"}),e.jsx("li",{children:"Use streaming commands when possible"}),e.jsx("li",{children:"Consider parallel processing for CPU-bound tasks"}),e.jsx("li",{children:"Profile pipelines with `time` command"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Readability"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Use line continuation for long pipelines"}),e.jsx("li",{children:"Comment complex pipeline logic"}),e.jsx("li",{children:"Use meaningful command options"}),e.jsx("li",{children:"Test pipelines with sample data"})]})]})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"Advanced Pipeline Examples"}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("h3",{className:"text-xl font-medium text-gray-800 dark:text-white",children:"Complex Data Processing"}),e.jsx(i,{fileModule:K,title:"Advanced pipeline patterns for production analytics",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17]}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Professional Tip:"})," Combine pipes with process substitution, command grouping, and parallel processing for complex data workflows."]})})]})})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.6s_ease-out]"},children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center",children:[e.jsx("svg",{className:"w-6 h-6 mr-2 text-cyan-600 dark:text-cyan-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Points"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Think about..."})," When should you break a long pipeline into multiple steps with intermediate files? Consider trade-offs between performance, debuggability, and maintainability."]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Observe carefully..."})," The difference between ",e.jsx("code",{children:"command | tee file"})," and",e.jsx("code",{children:"command > file"}),". When would you use each, and how do they affect pipeline flow?"]})}),e.jsx("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 italic",children:[e.jsx("strong",{children:"Try changing..."})," A pipeline that uses `xargs` to one that uses `while read` loops. What are the performance implications and error handling differences?"]})})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300",style:{animation:"motion-safe:animate-[fadeInUp_2.8s_ease-out]"},children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white mb-6",children:"What to Remember"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Pipes connect stdout to stdin"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Each pipe command runs in a subshell"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use `set -o pipefail` for error detection"})]}),e.jsxs("div",{className:"flex items-start space-x-3 p-3 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("svg",{className:"w-6 h-6 text-green-600 dark:text-green-400 mt-1",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Filter early in pipelines for performance"})]})]})]}),e.jsxs("div",{className:"mb-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]",style:{animation:"motion-safe:animate-[fadeInUp_3.0s_ease-out]"},children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-full mr-4",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l9-5-9-5-9 5 9 5z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"})]})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Sukanta Hui • 27 years experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Pipes embody the Unix philosophy: small tools that do one thing well, connected together. In Barrackpore's data processing systems, we build pipelines that handle terabytes of data daily. Remember: ",e.jsx("strong",{children:"The most efficient pipeline is one that processes the least data"}),". Always filter as early as possible. Also, `tee` is invaluable for debugging - it lets you see what's flowing through the pipe without breaking it. For complex pipelines in Shyamnagar, we use named pipes (`mkfifo`) when we need bidirectional communication between processes."]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Classroom Tip"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"When teaching Debangshu and Abhronila, I start with simple two-command pipes and gradually add complexity. Have students predict what each stage will produce before running the pipeline. A great exercise: take a problem that would normally require a Python script and solve it with shell pipes. This teaches the power of composition. Also, emphasize `set -o pipefail` early - it prevents silent failures that are common in pipeline debugging in Naihati projects."})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-gray-800 dark:text-white mb-2",children:"Performance Wisdom"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["In the Ichapur analytics pipeline, we process millions of records per hour. The key insight:",e.jsx("strong",{children:"buffer size matters"}),". By default, pipes have 64KB buffers. For high-volume data, we increase this with `ulimit -p`. Also, avoid `sort` in the middle of pipelines when possible - it breaks streaming. Instead, filter first, then sort the reduced dataset. For parallel processing, we use `xargs -P` or GNU parallel with pipes. This can dramatically improve throughput for CPU-bound tasks."]})]})]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860",e.jsx("br",{}),e.jsx("strong",{children:"Expertise:"})," Programming Languages, RDBMS, Operating Systems, Web Development"]})})]})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]})},ne=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));export{Q as T,Z as a,ee as b,te as c,ne as d};
