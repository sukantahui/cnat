import{j as e,b as d,a9 as m}from"./vendor-react-core-ChRuzK86.js";import{S as o}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const p=`#!/bin/bash
# (( )) Arithmetic Examples

echo "=== (( )) Arithmetic Evaluation ==="
echo ""

# 1. Basic arithmetic
echo "1. Basic operations:"
a=10
b=3

(( sum = a + b ))
(( diff = a - b ))
(( product = a * b ))
(( quotient = a / b ))
(( remainder = a % b ))

echo "  $a + $b = $sum"
echo "  $a - $b = $diff"
echo "  $a * $b = $product"
echo "  $a / $b = $quotient  (integer division)"
echo "  $a % $b = $remainder"
echo ""

# 2. No $ needed for variables
echo "2. Automatic variable dereferencing:"
x=5
y=2
(( result = x * y + 10 ))
echo "  x * y + 10 = $result"
echo "  Note: No \\$ needed inside (( ))"
echo ""

# 3. C-style operators
echo "3. C-style compound assignment:"
counter=0
echo "  Initial: counter = $counter"

(( counter++ ))
echo "  After counter++: $counter"

(( counter += 5 ))
echo "  After counter += 5: $counter"

(( counter *= 2 ))
echo "  After counter *= 2: $counter"

(( counter-- ))
echo "  After counter--: $counter"
echo ""

# 4. Return status (true/false)
echo "4. Using as condition (exit status):"
num=10

if (( num > 5 )); then
    echo "  $num > 5 is true"
fi

if (( num % 2 == 0 )); then
    echo "  $num is even"
else
    echo "  $num is odd"
fi

# Check the actual exit status
(( num == 10 ))
echo "  Exit status of (( num == 10 )): $? (0=true)"
(( num == 5 ))
echo "  Exit status of (( num == 5 )): $? (1=false)"
echo ""

# 5. Multiple operations
echo "5. Multiple operations in one (( )):"
x=5
y=3
z=2

(( x += y, y *= z, z = x + y ))
echo "  After (( x += y, y *= z, z = x + y )):"
echo "  x = $x, y = $y, z = $z"
echo ""

# 6. Different bases
echo "6. Working with different bases:"
hex_num=0xFF
oct_num=077
bin_num=2#1010

(( dec_from_hex = hex_num ))
(( dec_from_oct = oct_num ))
(( dec_from_bin = bin_num ))

echo "  Hex 0xFF = $dec_from_hex decimal"
echo "  Oct 077 = $dec_from_oct decimal"
echo "  Binary 1010 = $dec_from_bin decimal"
echo ""

# 7. Complex expressions
echo "7. Complex expressions with parentheses:"
a=10
b=3
c=2

(( result = (a + b) * c - b / 2 ))
echo "  (a + b) * c - b / 2 = $result"
echo "  Calculation: (10 + 3) * 2 - 3 / 2 = 13 * 2 - 1 = 25"
echo ""

# 8. Comparison operators
echo "8. Comparison operators:"
x=10
y=20

echo "  Comparisons with (( )):"
echo "  $x == $y : $(( x == y ))"  # 0=false, 1=true
echo "  $x != $y : $(( x != y ))"
echo "  $x < $y  : $(( x < y ))"
echo "  $x > $y  : $(( x > y ))"
echo "  $x <= $y : $(( x <= y ))"
echo "  $x >= $y : $(( x >= y ))"
echo ""

# 9. Bitwise operations
echo "9. Bitwise operations:"
a=5    # 0101
b=3    # 0011

echo "  Bitwise operations on a=5 (0101), b=3 (0011):"
echo "  a & b (AND): $(( a & b ))  # 0101 & 0011 = 0001 (1)"
echo "  a | b (OR):  $(( a | b ))  # 0101 | 0011 = 0111 (7)"
echo "  a ^ b (XOR): $(( a ^ b ))  # 0101 ^ 0011 = 0110 (6)"
echo "  ~a (NOT):    $(( ~a ))     # ~0101 = ...11111010 (-6 in two's complement)"
echo "  a << 1:      $(( a << 1 )) # 0101 << 1 = 1010 (10)"
echo "  a >> 1:      $(( a >> 1 )) # 0101 >> 1 = 0010 (2)"
echo ""

# 10. Using with arrays
echo "10. Arithmetic with array indices:"
numbers=(10 20 30 40 50)

(( sum = numbers[0] + numbers[1] + numbers[2] ))
echo "  Sum of first three elements: $sum"

for (( i = 0; i < \${#numbers[@]}; i++ )); do
    (( numbers[i] *= 2 ))
done
echo "  After doubling all elements: \${numbers[@]}"
echo ""

echo "=== Key Points About (( )) ==="
echo "• No \\$ needed for variables"
echo "• Supports C-style operators (++, +=, etc.)"
echo "• Returns exit status (0 for true/non-zero, 1 for false/zero)"
echo "• Can be used directly in if statements"
echo "• Fastest arithmetic method in bash"
echo "• Bash-specific (not POSIX)"`,u=`#!/bin/bash
# let Command Examples

echo "=== let Command for Arithmetic ==="
echo ""

# 1. Basic let usage
echo "1. Basic let commands:"
a=10
b=3

let "sum = a + b"
echo "  let \\"sum = a + b\\": sum = $sum"

let "diff = a - b"
echo "  let \\"diff = a - b\\": diff = $diff"

let "product = a * b"
echo "  let \\"product = a * b\\": product = $product"

let "quotient = a / b"
echo "  let \\"quotient = a / b\\": quotient = $quotient"

let "remainder = a % b"
echo "  let \\"remainder = a % b\\": remainder = $remainder"
echo ""

# 2. Without quotes (spaces matter!)
echo "2. Without quotes (note spacing):"
x=5
y=2

let z=x+y      # No spaces around =
let "w = x + y"  # Spaces okay with quotes

echo "  let z=x+y: z = $z"
echo "  let \\"w = x + y\\": w = $w"
echo "  Note: Without quotes, no spaces allowed!"
echo ""

# 3. Multiple assignments
echo "3. Multiple assignments in one let:"
x=5
y=10
z=15

let "x += 5" "y *= 2" "z = x + y"
echo "  After let \\"x += 5\\" \\"y *= 2\\" \\"z = x + y\\":"
echo "  x = $x, y = $y, z = $z"
echo ""

# 4. Increment/decrement
echo "4. Increment and decrement:"
counter=0
echo "  Initial: counter = $counter"

let "counter++"
echo "  After let \\"counter++\\": $counter"

let "counter += 5"
echo "  After let \\"counter += 5\\": $counter"

let "counter *= 2"
echo "  After let \\"counter *= 2\\": $counter"

let "counter--"
echo "  After let \\"counter--\\": $counter"
echo ""

# 5. Return value and error handling
echo "5. Return values and errors:"
num=10

# let returns 0 for success, 1 for failure (division by zero)
let "result = num / 2"
echo "  let \\"result = num / 2\\": result = $result, exit status: $?"

let "result = num / 0" 2>/dev/null
echo "  let \\"result = num / 0\\": exit status: $? (division by zero)"
echo ""

# 6. Different number bases
echo "6. Different number bases:"
let "dec = 42"
let "hex = 0x2A"
let "oct = 052"
let "bin = 2#101010"

echo "  Different representations of 42:"
echo "  Decimal: let \\"dec = 42\\": $dec"
echo "  Hex: let \\"hex = 0x2A\\": $hex"
echo "  Octal: let \\"oct = 052\\": $oct"
echo "  Binary: let \\"bin = 2#101010\\": $bin"
echo ""

# 7. Complex expressions
echo "7. Complex expressions:"
a=10
b=3
c=2

let "result = (a + b) * c - b / 2"
echo "  let \\"result = (a + b) * c - b / 2\\": $result"
echo "  Calculation: (10 + 3) * 2 - 3 / 2 = 13 * 2 - 1 = 25"
echo ""

# 8. Bitwise operations
echo "8. Bitwise operations:"
a=5    # 0101
b=3    # 0011

let "and = a & b"
let "or = a | b"
let "xor = a ^ b"
let "leftshift = a << 1"
let "rightshift = a >> 1"

echo "  Bitwise operations on a=5 (0101), b=3 (0011):"
echo "  a & b: $and"
echo "  a | b: $or"
echo "  a ^ b: $xor"
echo "  a << 1: $leftshift"
echo "  a >> 1: $rightshift"
echo ""

# 9. Comparison expressions
echo "9. Comparison expressions:"
x=10
y=20

let "is_equal = x == y"
let "not_equal = x != y"
let "less_than = x < y"
let "greater_than = x > y"

echo "  Comparisons (1=true, 0=false):"
echo "  $x == $y: $is_equal"
echo "  $x != $y: $not_equal"
echo "  $x < $y: $less_than"
echo "  $x > $y: $greater_than"
echo ""

# 10. Using let in conditionals
echo "10. Using let in conditionals:"
num=7

if let "num % 2 == 0"; then
    echo "  $num is even"
else
    echo "  $num is odd"
fi

if let "num > 5 && num < 10"; then
    echo "  $num is between 5 and 10"
fi
echo ""

# 11. Performance comparison
echo "11. Performance note:"
echo "  Creating test..."
time for (( i=0; i<10000; i++ )); do
    let "result = i * 2"
done > /dev/null

echo "  let is slightly slower than (( )) but more readable for assignments"
echo ""

# 12. Common errors
echo "12. Common errors with let:"
echo "  Error 1: Spaces without quotes"
echo "    let x = 5 + 3  # Error: 'let: =: syntax error: operand expected'"
echo ""
echo "  Error 2: Using \\$ unnecessarily"
echo "    let \\"result = \\$a + \\$b\\"  # Works but \\$ not needed"
echo "    let \\"result = a + b\\"      # Better"
echo ""
echo "  Error 3: Division by zero"
echo "    let \\"x = 5 / 0\\"  # Error: division by 0"
echo ""

echo "=== When to Use let ==="
echo "• When you want explicit assignment"
echo "• For complex expressions with quotes"
echo "• When you need multiple assignments in one statement"
echo "• When portability is important (works in older bash)"
echo "• For base conversion: let \\"hex = 0xFF\\""`,g=`#!/bin/bash
# expr Command Examples

echo "=== expr Command for Arithmetic ==="
echo ""
echo "IMPORTANT: expr requires spaces around operators!"
echo ""

# 1. Basic arithmetic (MUST have spaces!)
echo "1. Basic arithmetic operations:"
a=10
b=3

echo "  Addition:"
result=$(expr $a + $b)
echo "    expr $a + $b = $result"

echo ""
echo "  Subtraction:"
result=$(expr $a - $b)
echo "    expr $a - $b = $result"

echo ""
echo "  Multiplication (must escape *):"
result=$(expr $a \\* $b)
echo "    expr $a \\\\* $b = $result"

echo ""
echo "  Division:"
result=$(expr $a / $b)
echo "    expr $a / $b = $result (integer division)"

echo ""
echo "  Modulus:"
result=$(expr $a % $b)
echo "    expr $a % $b = $result"
echo ""

# 2. Common errors
echo "2. Common expr errors:"
echo "  No spaces (ERROR):"
echo "    expr 10+20  # Error: 'expr: syntax error'"
echo ""
echo "  Unescaped * (ERROR):"
echo "    expr 10 * 20  # Error: * expands to files"
echo ""
echo "  Correct way:"
echo "    expr 10 \\\\* 20  # Works: 200"
echo ""

# 3. Using parentheses
echo "3. Using parentheses (must escape them):"
a=10
b=3
c=2

result=$(expr \\( $a + $b \\) \\* $c)
echo "  expr \\\\( $a + $b \\\\) \\\\* $c = $result"
echo "  Calculation: (10 + 3) * 2 = 26"
echo ""

# 4. Comparison operations
echo "4. Comparison operations (return 1 for true, 0 for false):"
x=10
y=20

echo "  Comparisons:"
echo "    expr $x = $y : $(expr $x = $y)  # Equality"
echo "    expr $x != $y : $(expr $x != $y)  # Inequality"
echo "    expr $x \\\\> $y : $(expr $a \\> $b)  # Greater than"
echo "    expr $x \\\\< $y : $(expr $a \\< $b)  # Less than"
echo ""
echo "  Note: > and < must be escaped to avoid redirection!"
echo ""

# 5. String operations
echo "5. String operations with expr:"
str1="hello"
str2="world"
str3="hello"

echo "  String length:"
length=$(expr length "$str1")
echo "    expr length \\"$str1\\" = $length"
echo ""
echo "  Substring:"
substr=$(expr substr "$str1" 2 3)
echo "    expr substr \\"$str1\\" 2 3 = \\"$substr\\""
echo ""
echo "  String match (returns matched length or 0):"
match=$(expr "$str1" : "$str3")
echo "    expr \\"$str1\\" : \\"$str3\\" = $match"
echo ""
echo "  Index of character:"
index=$(expr index "$str1" "l")
echo "    expr index \\"$str1\\" \\"l\\" = $index (first 'l' at position $index)"
echo ""

# 6. Logical operations
echo "6. Logical operations:"
echo "  OR (|): Returns first non-zero, or 0 if both zero"
echo "    expr 0 \\\\| 5 = $(expr 0 \\| 5)"
echo "    expr 3 \\\\| 5 = $(expr 3 \\| 5)"
echo "    expr 0 \\\\| 0 = $(expr 0 \\| 0)"
echo ""
echo "  AND (&): Returns first if both non-zero, or 0"
echo "    expr 3 \\\\& 5 = $(expr 3 \\& 5)"
echo "    expr 0 \\\\& 5 = $(expr 0 \\& 5)"
echo ""

# 7. Working with command substitution
echo "7. Using expr with command substitution:"
file_count=$(ls -1 /tmp 2>/dev/null | wc -l)
max_files=50

echo "  Files in /tmp: $file_count"
echo "  Max allowed: $max_files"

if [ $(expr $file_count \\> $max_files) -eq 1 ]; then
    echo "  WARNING: Too many files!"
else
    echo "  OK: File count within limits"
fi
echo ""

# 8. Performance test
echo "8. Performance comparison (expr vs (( ))):"
echo "  Testing expr:"
time for i in $(seq 1 1000); do
    expr $i + 1 > /dev/null
done

echo ""
echo "  Note: expr spawns a new process for each calculation"
echo "        This makes it MUCH slower than (( )) or let"
echo ""

# 9. Portability example
echo "9. Portable script example:"
cat << 'EOF'
#!/bin/sh
# POSIX-compliant script using expr

calculate() {
    a=$1
    b=$2
    # Use expr for maximum portability
    sum=$(expr $a + $b)
    diff=$(expr $a - $b)
    product=$(expr $a \\* $b)
    
    echo "Sum: $sum"
    echo "Difference: $diff"
    echo "Product: $product"
}

calculate 10 3
EOF
echo ""

# 10. Error handling
echo "10. Error handling with expr:"
echo "  Division by zero:"
expr 10 / 0 2>/dev/null || echo "  Error caught: division by zero"
echo ""
echo "  Non-numeric argument:"
expr 10 + "abc" 2>/dev/null || echo "  Error caught: non-numeric argument"
echo ""

# 11. Real-world example: Calculating percentages
echo "11. Real-world example: Disk usage percentage"
total_space=1000
used_space=750

percentage=$(expr $used_space \\* 100 / $total_space)
echo "  Disk usage: $used_space / $total_space = $percentage%"
echo ""
echo "  Note: Integer division - multiply before dividing!"
echo ""

# 12. Tips and tricks
echo "12. expr tips and tricks:"
echo "  • Always use spaces around operators"
echo "  • Escape *, (, ), <, >, &, | with backslash"
echo "  • Use command substitution: \\$(expr ...)"
echo "  • Check exit status for errors"
echo "  • For complex math, consider bc or awk instead"
echo "  • Use for maximum portability across different shells"
echo ""

echo "=== When to Use expr ==="
echo "• Writing POSIX-compliant scripts (#!/bin/sh)"
echo "• Working on systems without bash"
echo "• When you need string operations along with arithmetic"
echo "• For maximum portability across Unix systems"
echo "• When performance is not critical"`,b=`#!/bin/bash
# Complete Calculator Script

echo "=== Professional Arithmetic Calculator ==="
echo ""

# Function to show usage
show_usage() {
    cat << EOF
Usage: $0 [OPTIONS] [VALUES]

A professional arithmetic calculator supporting multiple methods.

Options:
  -m METHOD    Arithmetic method: paren, let, expr, dollar (default: paren)
  -o OPERATION Operation: add, sub, mul, div, mod, pow, avg, perc
  -p PRECISION Decimal precision for floating point (default: 2)
  -v           Verbose output
  -h           Show this help

Examples:
  $0 -m paren -o add 10 20 30
  $0 -o mul 5 6
  $0 -o perc 25 80

Supported methods:
  paren    : (( )) - Fastest, bash only
  let      : let command - Good for assignments
  expr     : expr command - POSIX portable
  dollar   : \\$(( )) - Expression substitution
EOF
}

# Function for floating point calculations
float_calc() {
    local expression="$1"
    local scale="\${2:-2}"
    
    # Use bc for floating point
    result=$(echo "scale=$scale; $expression" | bc 2>/dev/null)
    
    if [ $? -ne 0 ]; then
        echo "Error in calculation" >&2
        return 1
    fi
    
    echo "$result"
}

# Function using (( ))
calculate_paren() {
    local operation="$1"
    shift
    local numbers=("$@")
    
    case $operation in
        add)
            local sum=0
            for num in "\${numbers[@]}"; do
                (( sum += num ))
            done
            echo "$sum"
            ;;
        sub)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                (( result -= numbers[i] ))
            done
            echo "$result"
            ;;
        mul)
            local product=1
            for num in "\${numbers[@]}"; do
                (( product *= num ))
            done
            echo "$product"
            ;;
        div)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: Division requires exactly 2 numbers" >&2
                return 1
            fi
            if [ \${numbers[1]} -eq 0 ]; then
                echo "Error: Division by zero" >&2
                return 1
            fi
            (( result = numbers[0] / numbers[1] ))
            echo "$result"
            ;;
        mod)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: Modulus requires exactly 2 numbers" >&2
                return 1
            fi
            (( result = numbers[0] % numbers[1] ))
            echo "$result"
            ;;
        pow)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: Power requires exactly 2 numbers" >&2
                return 1
            fi
            (( result = numbers[0] ** numbers[1] ))
            echo "$result"
            ;;
        *)
            echo "Unknown operation: $operation" >&2
            return 1
            ;;
    esac
}

# Function using let
calculate_let() {
    local operation="$1"
    shift
    local numbers=("$@")
    
    case $operation in
        add)
            local sum=0
            for num in "\${numbers[@]}"; do
                let "sum += num"
            done
            echo "$sum"
            ;;
        sub)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                let "result -= numbers[i]"
            done
            echo "$result"
            ;;
        mul)
            local product=1
            for num in "\${numbers[@]}"; do
                let "product *= num"
            done
            echo "$product"
            ;;
        div|mod|pow)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: $operation requires exactly 2 numbers" >&2
                return 1
            fi
            
            if [ "$operation" = "div" ] && [ \${numbers[1]} -eq 0 ]; then
                echo "Error: Division by zero" >&2
                return 1
            fi
            
            local op_symbol
            case $operation in
                div) op_symbol="/" ;;
                mod) op_symbol="%" ;;
                pow) op_symbol="**" ;;
            esac
            
            let "result = numbers[0] $op_symbol numbers[1]"
            echo "$result"
            ;;
        *)
            echo "Unknown operation: $operation" >&2
            return 1
            ;;
    esac
}

# Function using expr
calculate_expr() {
    local operation="$1"
    shift
    local numbers=("$@")
    
    case $operation in
        add)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                result=$(expr $result + \${numbers[i]})
            done
            echo "$result"
            ;;
        sub)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                result=$(expr $result - \${numbers[i]})
            done
            echo "$result"
            ;;
        mul)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                result=$(expr $result \\* \${numbers[i]})
            done
            echo "$result"
            ;;
        div|mod)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: $operation requires exactly 2 numbers" >&2
                return 1
            fi
            
            if [ "$operation" = "div" ] && [ \${numbers[1]} -eq 0 ]; then
                echo "Error: Division by zero" >&2
                return 1
            fi
            
            local op_symbol
            case $operation in
                div) op_symbol="/" ;;
                mod) op_symbol="%" ;;
            esac
            
            result=$(expr \${numbers[0]} $op_symbol \${numbers[1]})
            echo "$result"
            ;;
        *)
            echo "expr doesn't support $operation" >&2
            return 1
            ;;
    esac
}

# Function using $(( ))
calculate_dollar() {
    local operation="$1"
    shift
    local numbers=("$@")
    
    case $operation in
        add)
            local sum=0
            for num in "\${numbers[@]}"; do
                sum=$((sum + num))
            done
            echo "$sum"
            ;;
        sub)
            local result=\${numbers[0]}
            for (( i=1; i<\${#numbers[@]}; i++ )); do
                result=$((result - numbers[i]))
            done
            echo "$result"
            ;;
        mul)
            local product=1
            for num in "\${numbers[@]}"; do
                product=$((product * num))
            done
            echo "$product"
            ;;
        div|mod|pow)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: $operation requires exactly 2 numbers" >&2
                return 1
            fi
            
            if [ "$operation" = "div" ] && [ \${numbers[1]} -eq 0 ]; then
                echo "Error: Division by zero" >&2
                return 1
            fi
            
            local expression
            case $operation in
                div) expression="\${numbers[0]} / \${numbers[1]}" ;;
                mod) expression="\${numbers[0]} % \${numbers[1]}" ;;
                pow) expression="\${numbers[0]} ** \${numbers[1]}" ;;
            esac
            
            result=$((expression))
            echo "$result"
            ;;
        *)
            echo "Unknown operation: $operation" >&2
            return 1
            ;;
    esac
}

# Function for special operations
calculate_special() {
    local operation="$1"
    local method="$2"
    shift 2
    local numbers=("$@")
    
    case $operation in
        avg)
            # Calculate sum first
            local sum
            case $method in
                paren) sum=$(calculate_paren add "\${numbers[@]}") ;;
                let) sum=$(calculate_let add "\${numbers[@]}") ;;
                expr) sum=$(calculate_expr add "\${numbers[@]}") ;;
                dollar) sum=$(calculate_dollar add "\${numbers[@]}") ;;
            esac
            
            # Then divide by count
            local count=\${#numbers[@]}
            case $method in
                paren|let|dollar)
                    local avg=$((sum / count))
                    echo "$avg"
                    ;;
                expr)
                    local avg=$(expr $sum / $count)
                    echo "$avg"
                    ;;
            esac
            ;;
            
        perc)
            if [ \${#numbers[@]} -ne 2 ]; then
                echo "Error: Percentage requires exactly 2 numbers" >&2
                return 1
            fi
            
            # percentage = (value * 100) / total
            local value=\${numbers[0]}
            local total=\${numbers[1]}
            
            if [ $total -eq 0 ]; then
                echo "Error: Total cannot be zero" >&2
                return 1
            fi
            
            # Use floating point for percentage
            local percentage=$(float_calc "($value * 100) / $total" "$precision")
            echo "\${percentage}%"
            ;;
            
        *)
            echo "Unknown special operation: $operation" >&2
            return 1
            ;;
    esac
}

# Main execution
main() {
    # Default values
    local method="paren"
    local operation="add"
    local precision=2
    local verbose=false
    
    # Parse options
    while getopts "m:o:p:vh" opt; do
        case $opt in
            m) method="$OPTARG" ;;
            o) operation="$OPTARG" ;;
            p) precision="$OPTARG" ;;
            v) verbose=true ;;
            h) show_usage; return 0 ;;
            *) show_usage; return 1 ;;
        esac
    done
    
    shift $((OPTIND - 1))
    
    # Check if we have numbers
    if [ $# -eq 0 ]; then
        echo "Error: No numbers provided" >&2
        show_usage
        return 1
    fi
    
    local numbers=("$@")
    
    # Validate method
    case $method in
        paren|let|expr|dollar) ;;
        *)
            echo "Error: Unknown method '$method'" >&2
            show_usage
            return 1
            ;;
    esac
    
    # Show verbose info
    if $verbose; then
        echo "Method: $method"
        echo "Operation: $operation"
        echo "Numbers: \${numbers[@]}"
        echo "Count: \${#numbers[@]}"
        echo ""
    fi
    
    # Perform calculation
    local result
    local start_time end_time duration
    
    # Special operations
    if [[ "$operation" == "avg" || "$operation" == "perc" ]]; then
        start_time=$(date +%s%N)
        result=$(calculate_special "$operation" "$method" "\${numbers[@]}")
        end_time=$(date +%s%N)
    else
        # Regular operations
        start_time=$(date +%s%N)
        case $method in
            paren) result=$(calculate_paren "$operation" "\${numbers[@]}") ;;
            let) result=$(calculate_let "$operation" "\${numbers[@]}") ;;
            expr) result=$(calculate_expr "$operation" "\${numbers[@]}") ;;
            dollar) result=$(calculate_dollar "$operation" "\${numbers[@]}") ;;
        esac
        end_time=$(date +%s%N)
    fi
    
    duration=$(( (end_time - start_time) / 1000 ))  # microseconds
    
    # Check if calculation was successful
    if [ $? -ne 0 ]; then
        return 1
    fi
    
    # Display result
    echo ""
    echo "=== CALCULATION RESULT ==="
    echo "Method: $method"
    echo "Operation: $operation"
    echo "Input: \${numbers[@]}"
    echo "Result: $result"
    echo "Time: \${duration} microseconds"
    echo ""
    
    # Show equivalent in other methods
    if $verbose; then
        echo "=== EQUIVALENT IN OTHER METHODS ==="
        
        for alt_method in paren let expr dollar; do
            if [ "$alt_method" != "$method" ]; then
                case $alt_method in
                    paren)
                        if [[ "$operation" == "avg" || "$operation" == "perc" ]]; then
                            alt_result=$(calculate_special "$operation" "$alt_method" "\${numbers[@]}" 2>/dev/null)
                        else
                            alt_result=$(calculate_paren "$operation" "\${numbers[@]}" 2>/dev/null)
                        fi
                        ;;
                    let)
                        if [[ "$operation" == "avg" || "$operation" == "perc" ]]; then
                            alt_result=$(calculate_special "$operation" "$alt_method" "\${numbers[@]}" 2>/dev/null)
                        else
                            alt_result=$(calculate_let "$operation" "\${numbers[@]}" 2>/dev/null)
                        fi
                        ;;
                    expr)
                        if [[ "$operation" == "avg" || "$operation" == "perc" ]]; then
                            alt_result=$(calculate_special "$operation" "$alt_method" "\${numbers[@]}" 2>/dev/null)
                        else
                            alt_result=$(calculate_expr "$operation" "\${numbers[@]}" 2>/dev/null)
                        fi
                        ;;
                    dollar)
                        if [[ "$operation" == "avg" || "$operation" == "perc" ]]; then
                            alt_result=$(calculate_special "$operation" "$alt_method" "\${numbers[@]}" 2>/dev/null)
                        else
                            alt_result=$(calculate_dollar "$operation" "\${numbers[@]}" 2>/dev/null)
                        fi
                        ;;
                esac
                
                if [ $? -eq 0 ]; then
                    echo "  $alt_method: $alt_result"
                else
                    echo "  $alt_method: Not supported"
                fi
            fi
        done
    fi
    
    echo ""
    echo "=== TIPS ==="
    case $method in
        paren) echo "• (( )) is fastest but bash-specific" ;;
        let) echo "• let is good for complex assignments" ;;
        expr) echo "• expr is portable but slower" ;;
        dollar) echo "• \\$(( )) is good for inline calculations" ;;
    esac
}

# Run main function
main "$@"`,f=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto animate-[fadeInUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"mb-10 animate-[fadeInUp_0.8s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 dark:from-yellow-400 dark:to-orange-400 bg-clip-text text-transparent",children:"Topic 5: Arithmetic Operations"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"Mastering (( )), let, expr, and $(( )) for shell math calculations"})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-5 rounded-xl border border-yellow-200 dark:border-yellow-800/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-yellow-300 dark:hover:border-yellow-700",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsx("div",{children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Shell scripting provides multiple ways to perform arithmetic operations. Understanding the differences between ",e.jsx("code",{className:"text-sm bg-yellow-100 dark:bg-yellow-900 px-1 rounded",children:"(( ))"}),", ",e.jsx("code",{className:"text-sm bg-yellow-100 dark:bg-yellow-900 px-1 rounded",children:"let"}),", and ",e.jsx("code",{className:"text-sm bg-yellow-100 dark:bg-yellow-900 px-1 rounded",children:"expr"})," is crucial for writing efficient and portable scripts. Each method has its own use cases and limitations."]})})]})})]}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-yellow-300 dark:hover:border-yellow-700",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-yellow-600 dark:text-yellow-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Arithmetic Methods Comparison"]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"mb-8",children:e.jsxs("svg",{className:"w-full h-auto",viewBox:"0 0 800 500",xmlns:"http://www.w3.org/2000/svg",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead-yellow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#f59e0b"})}),e.jsxs("linearGradient",{id:"doubleParenGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#d97706"}),e.jsx("stop",{offset:"100%",stopColor:"#f59e0b"})]}),e.jsxs("linearGradient",{id:"letGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#10b981"})]}),e.jsxs("linearGradient",{id:"exprGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#7c3aed"}),e.jsx("stop",{offset:"100%",stopColor:"#8b5cf6"})]}),e.jsxs("linearGradient",{id:"dollarParenGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#3b82f6"}),e.jsx("stop",{offset:"100%",stopColor:"#60a5fa"})]})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"50",width:"250",height:"60",rx:"10",fill:"#4b5563",className:"transition-all duration-300 hover:stroke-gray-400 hover:stroke-2"}),e.jsx("text",{x:"175",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Arithmetic Expression"}),e.jsx("text",{x:"175",y:"105",textAnchor:"middle",fill:"#d1d5db",className:"font-sans text-xs",children:"a + b * c"}),e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M300 80 L350 80",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsx("text",{x:"325",y:"70",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Choose method"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"30",width:"180",height:"100",rx:"10",fill:"url(#doubleParenGradient)",className:"transition-all duration-300 hover:fill-amber-500"}),e.jsx("text",{x:"440",y:"55",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"(( ))"}),e.jsx("text",{x:"440",y:"75",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:"Arithmetic Evaluation"}),e.jsx("text",{x:"440",y:"95",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:"Bash Built-in"}),e.jsx("text",{x:"440",y:"115",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:"No $ needed"}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"150",width:"180",height:"100",rx:"10",fill:"url(#letGradient)",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"440",y:"175",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"let"}),e.jsx("text",{x:"440",y:"195",textAnchor:"middle",fill:"#d1fae5",className:"font-sans text-xs",children:"Variable Assignment"}),e.jsx("text",{x:"440",y:"215",textAnchor:"middle",fill:"#d1fae5",className:"font-sans text-xs",children:"Bash Built-in"}),e.jsx("text",{x:"440",y:"235",textAnchor:"middle",fill:"#d1fae5",className:"font-sans text-xs",children:"Space-separated"}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"270",width:"180",height:"100",rx:"10",fill:"url(#exprGradient)",className:"transition-all duration-300 hover:fill-purple-500"}),e.jsx("text",{x:"440",y:"295",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"expr"}),e.jsx("text",{x:"440",y:"315",textAnchor:"middle",fill:"#ede9fe",className:"font-sans text-xs",children:"External Command"}),e.jsx("text",{x:"440",y:"335",textAnchor:"middle",fill:"#ede9fe",className:"font-sans text-xs",children:"POSIX Compliant"}),e.jsx("text",{x:"440",y:"355",textAnchor:"middle",fill:"#ede9fe",className:"font-sans text-xs",children:"Spaces required"}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"1s"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"350",y:"390",width:"180",height:"80",rx:"10",fill:"url(#dollarParenGradient)",className:"transition-all duration-300 hover:fill-blue-500"}),e.jsx("text",{x:"440",y:"415",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"$(( ))"}),e.jsx("text",{x:"440",y:"435",textAnchor:"middle",fill:"#dbeafe",className:"font-sans text-xs",children:"Expression Substitution"}),e.jsx("text",{x:"440",y:"455",textAnchor:"middle",fill:"#dbeafe",className:"font-sans text-xs",children:"Returns value"}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"1.5s"})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"550",y:"60",width:"220",height:"40",rx:"6",fill:"#f59e0b",className:"transition-all duration-300 hover:fill-amber-500"}),e.jsx("text",{x:"660",y:"85",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"(( result = a + b * c ))"})]}),e.jsx("path",{d:"M530 80 L550 80",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"550",y:"180",width:"220",height:"40",rx:"6",fill:"#10b981",className:"transition-all duration-300 hover:fill-emerald-500"}),e.jsx("text",{x:"660",y:"205",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'let "result = a + b * c"'})]}),e.jsx("path",{d:"M530 200 L550 200",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"550",y:"300",width:"220",height:"40",rx:"6",fill:"#8b5cf6",className:"transition-all duration-300 hover:fill-purple-500"}),e.jsx("text",{x:"660",y:"325",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"result=$(expr $a + $b \\* $c)"})]}),e.jsx("path",{d:"M530 320 L550 320",stroke:"#8b5cf6",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"550",y:"410",width:"220",height:"40",rx:"6",fill:"#3b82f6",className:"transition-all duration-300 hover:fill-blue-500"}),e.jsx("text",{x:"660",y:"435",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"result=$((a + b * c))"})]}),e.jsx("path",{d:"M530 430 L550 430",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"790",y:"220",width:"120",height:"60",rx:"10",fill:"#059669",className:"transition-all duration-300 hover:fill-emerald-600"}),e.jsx("text",{x:"850",y:"255",textAnchor:"middle",fill:"white",className:"font-sans text-sm font-bold",children:"Result"}),e.jsx("text",{x:"850",y:"275",textAnchor:"middle",fill:"#a7f3d0",className:"font-sans text-xs",children:"42"})]}),e.jsx("path",{d:"M770 80 L790 250",stroke:"#059669",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsx("path",{d:"M770 200 L790 250",stroke:"#059669",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsx("path",{d:"M770 320 L790 250",stroke:"#059669",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsx("path",{d:"M770 430 L790 250",stroke:"#059669",strokeWidth:"2",markerEnd:"url(#arrowhead-yellow)"}),e.jsx("rect",{x:"50",y:"420",width:"250",height:"70",rx:"8",fill:"#1f2937",fillOpacity:"0.8"}),e.jsx("text",{x:"60",y:"440",fill:"#f59e0b",className:"font-sans text-xs font-bold",children:"(( ))"}),e.jsx("text",{x:"60",y:"455",fill:"#9ca3af",className:"font-sans text-xs",children:"Fastest, Bash only"}),e.jsx("text",{x:"60",y:"470",fill:"#10b981",className:"font-sans text-xs font-bold",children:"let"}),e.jsx("text",{x:"60",y:"485",fill:"#9ca3af",className:"font-sans text-xs",children:"Assignment focused"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700",children:[e.jsxs("h3",{className:"font-bold text-amber-700 dark:text-amber-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})}),"(( )) Compound Command"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Bash built-in for arithmetic evaluation. Fastest method, supports C-style operations."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-700",children:[e.jsxs("h3",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"let Command"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Bash built-in for variable assignment with arithmetic. Good for complex expressions."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800 transition-all duration-300 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsxs("h3",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"})}),"expr Command"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"External POSIX command. Portable but slower. Requires spaces around operators."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700",children:[e.jsxs("h3",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"})}),"$(( )) Expansion"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Arithmetic expansion. Returns value, can be used in command substitution."})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.3s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Arithmetic Methods Deep Dive"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-amber-300 dark:hover:border-amber-700",children:[e.jsx("h3",{className:"font-bold text-xl text-amber-600 dark:text-amber-400 mb-3",children:"(( )) - Arithmetic Evaluation"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-sm bg-amber-100 dark:bg-amber-900 px-1 rounded",children:"(( ))"})," construct is a ",e.jsx("strong",{children:"bash built-in compound command"})," that evaluates arithmetic expressions. It's the fastest method and supports C-style syntax with automatic variable dereferencing (no $ needed)."]}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 dark:border-amber-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-amber-800 dark:text-amber-300 font-semibold",children:"Key Features"}),e.jsxs("div",{className:"text-amber-700 dark:text-amber-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"•"}),e.jsxs("span",{children:["No ",e.jsx("code",{children:"$"})," needed for variables: ",e.jsx("code",{children:"((a = b + c))"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"•"}),e.jsxs("span",{children:["Supports C-style operators: ",e.jsx("code",{children:"++"}),", ",e.jsx("code",{children:"+="}),", ",e.jsx("code",{children:"%="})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"•"}),e.jsx("span",{children:"Returns exit code: 0 for true (non-zero), 1 for false (zero)"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"•"}),e.jsxs("span",{children:["Can be used in conditionals: ",e.jsx("code",{children:"if (( a > b ))"})]})]})]})]})]})}),e.jsx(o,{fileModule:p,title:"(( )) Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-emerald-300 dark:hover:border-emerald-700",children:[e.jsx("h3",{className:"font-bold text-xl text-emerald-600 dark:text-emerald-400 mb-3",children:"let - Variable Assignment"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["The ",e.jsx("code",{className:"text-sm bg-emerald-100 dark:bg-emerald-900 px-1 rounded",children:"let"})," command is a ",e.jsx("strong",{children:"bash built-in"})," specifically designed for arithmetic variable assignment. It evaluates expressions and assigns results to variables."]}),e.jsx("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 dark:border-emerald-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-emerald-800 dark:text-emerald-300 font-semibold",children:"When to Use let"}),e.jsxs("div",{className:"text-emerald-700 dark:text-emerald-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Multiple assignments in one statement"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Complex expressions with quotes"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"When you need explicit assignment"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsxs("span",{children:["Base conversion: ",e.jsx("code",{children:'let "hex = 0xFF"'})]})]})]})]})]})}),e.jsx(o,{fileModule:u,title:"let Command Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-700",children:[e.jsx("h3",{className:"font-bold text-xl text-purple-600 dark:text-purple-400 mb-3",children:"expr - Portable Arithmetic"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("code",{className:"text-sm bg-purple-100 dark:bg-purple-900 px-1 rounded",children:"expr"})," is an ",e.jsx("strong",{children:"external command"})," available on all POSIX systems. It's slower (spawns new process) but portable. Requires proper spacing and escaping of operators."]}),e.jsx("div",{className:"bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-purple-800 dark:text-purple-300 font-semibold",children:"Important Rules for expr"}),e.jsxs("div",{className:"text-purple-700 dark:text-purple-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Spaces are required"})," around operators"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:["Special characters must be escaped: ",e.jsx("code",{children:"\\*"}),", ",e.jsx("code",{children:"\\("}),", ",e.jsx("code",{children:"\\)"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsx("span",{children:"Only integer arithmetic"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-purple-500",children:"•"}),e.jsxs("span",{children:["Use command substitution: ",e.jsx("code",{children:"$(expr 1 + 2)"})]})]})]})]})]})}),e.jsx(o,{fileModule:g,title:"expr Command Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"})}),"Real-World Scenarios & Student Projects"]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-5 rounded-xl border border-orange-200 dark:border-orange-800 transition-all duration-300 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Swadeep's Grade Calculator"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Swadeep from Barrackpore is creating a script to calculate student grades with different weights and rounding."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"("}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Using (( )):"})," For fast calculations and conditions"]}),e.jsx("code",{className:"text-xs bg-amber-100 dark:bg-amber-900 p-1 rounded block mt-1",children:"(( final_grade = (exam * 0.6) + (assignment * 0.4) ))"})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"l"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Using let:"})," For multiple calculations in one line"]}),e.jsx("code",{className:"text-xs bg-emerald-100 dark:bg-emerald-900 p-1 rounded block mt-1",children:'let "total = math + science + english"'})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"$"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Using $(( )):"})," For inline calculations"]}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900 p-1 rounded block mt-1",children:"average=$(( (score1 + score2 + score3) / 3 ))"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 transition-all duration-300 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),"Tuhina's System Monitoring Script"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Tuhina from Shyamnagar is writing a system monitoring script that calculates percentages, rates, and thresholds."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"!"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Problem:"})," Integer division gives wrong percentage"]}),e.jsx("code",{className:"text-xs bg-red-100 dark:bg-red-900 p-1 rounded block mt-1",children:`# Wrong: 3/5 = 0
percentage=$(( (3 / 5) * 100 ))  # Result: 0`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"✓"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Solution:"})," Multiply before dividing"]}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 p-1 rounded block mt-1",children:`# Correct: 3*100/5 = 60
percentage=$(( (3 * 100) / 5 ))  # Result: 60`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"e"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Using expr:"})," For portability in older systems"]}),e.jsx("code",{className:"text-xs bg-purple-100 dark:bg-purple-900 p-1 rounded block mt-1",children:"memory_used=$(expr $used * 100 / $total)"})]})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:b,title:"Complete Calculator Script",highlightLines:[1,3,5,7,9,11,13,15,17,19,21]})})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Common Arithmetic Pitfalls"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 1: Integer Division"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Shell arithmetic only works with integers. Division truncates toward zero."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Wrong"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`# Expecting 66.67%
used=2
total=3
percent=$(( (used / total) * 100 ))  # Result: 0`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Correct"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`# Multiply before dividing
percent=$(( (used * 100) / total ))  # Result: 66

# Or use bc for floating point
percent=$(echo "scale=2; $used * 100 / $total" | bc)`})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 2: Missing Spaces in expr"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"expr requires spaces around operators. Missing spaces cause syntax errors."}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-yellow-800 dark:text-yellow-300 font-semibold",children:"Common expr Mistakes"}),e.jsx("code",{className:"text-yellow-700 dark:text-yellow-400 text-sm mt-1 block",children:`# WRONG: No spaces
expr 1+2      # Error: "1+2" not a valid expression
expr 2 * 3    # Error: * expands to files in directory

# CORRECT: Spaces and escaping
expr 1 + 2    # 3
expr 2 * 3   # 6 (escape *)
expr ( 2 + 3 ) * 4  # 20`})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 3: Uninitialized Variables"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Using uninitialized variables in arithmetic causes errors or unexpected results."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Risky Code"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`#!/bin/bash
# Uninitialized variable
count=$((count + 1))  # Error if set -u is used
echo "Count: $count"  # Might be empty`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Safe Code"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`#!/bin/bash
set -u  # Fail on uninitialized variables

# Initialize first
count=0
count=$((count + 1))  # Safe: count is initialized
echo "Count: $count"  # Output: 1`})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-6 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Best Practices & Performance Tips"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Method Selection Guide"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"(( ))"})," for performance (bash scripts)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"expr"})," for POSIX portability"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"$(( ))"})," for inline value substitution"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Performance Comparison"}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"(( ))"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-500 h-2 rounded-full w-32"})}),e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400",children:"Fastest"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"$(( ))"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-400 h-2 rounded-full w-28"})}),e.jsx("span",{className:"text-emerald-500 dark:text-emerald-300",children:"Fast"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"let"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-300 h-2 rounded-full w-24"})}),e.jsx("span",{className:"text-emerald-400 dark:text-emerald-200",children:"Medium"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"expr"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-200 h-2 rounded-full w-16"})}),e.jsx("span",{className:"text-emerald-300 dark:text-emerald-100",children:"Slowest"})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10 rounded-2xl shadow-lg p-6 border border-violet-200 dark:border-violet-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-violet-600 dark:text-violet-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Arithmetic Operations Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"1"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Choose Method"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:[e.jsx("code",{children:"(( ))"})," for bash, ",e.jsx("code",{children:"expr"})," for POSIX"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"2"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Integer Division"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Multiply before dividing"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"3"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Initialize Variables"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Set before arithmetic operations"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"4"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"expr Spacing"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Spaces around operators, escape *"})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 rounded-2xl shadow-lg p-6 border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600 dark:text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Exercises"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Think about..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Why would Abhronila, working on a script that needs to run on both modern and old servers in Ichapur, choose between ",e.jsx("code",{children:"(( ))"})," and ",e.jsx("code",{children:"expr"}),"?"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Observe carefully..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["What happens when you use ",e.jsx("code",{children:'let "x = 5 / 2"'})," vs ",e.jsx("code",{children:"(( x = 5 / 2 ))"})," vs ",e.jsx("code",{children:"expr 5 / 2"}),"? Why are the results different?"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Try changing this..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Write a script that calculates the percentage increase between two numbers. Try it with integer division first, then fix it to show decimal places."})]})]})]})}),e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s]",children:e.jsx("div",{className:"bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-slate-300 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:border-yellow-400 dark:hover:border-yellow-600",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})})}),e.jsxs("div",{className:"flex-grow",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Sukanta Hui • 27 years experience"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full",children:"sukantahui@codernaccotax.co.in"})]}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4 rounded-r-lg mb-4",children:e.jsxs("p",{className:"text-yellow-800 dark:text-yellow-300",children:[e.jsx("strong",{children:"Memory Aid:"})," Think of arithmetic methods like different types of calculators.",e.jsx("code",{children:"(( ))"})," is your modern scientific calculator - fast and feature-rich.",e.jsx("code",{children:"let"})," is your pocket calculator - simple and straightforward.",e.jsx("code",{children:"expr"})," is an abacus - ancient but works everywhere.",e.jsx("code",{children:"$(( ))"})," is the calculator's display - shows you the result. Remember: Choose your tool based on where your script needs to run."]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Classroom Exercise"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Have students write the same calculation using all four methods. Time each method with a loop of 10,000 iterations to show performance differences."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["In production scripts, use ",e.jsx("code",{children:"(( ))"})," for performance in bash-only environments. For floating-point calculations, pipe to ",e.jsx("code",{children:"bc"})," or use ",e.jsx("code",{children:"awk"}),". Always validate numeric input before arithmetic to prevent errors."]})]})]})]})]})})})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]}),G=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),y=`#!/bin/bash
# Indexed Array Examples

echo "=== Indexed Arrays (Numbered Indices) ==="
echo ""

# 1. Creating indexed arrays
echo "1. Different ways to create indexed arrays:"

# Method 1: Direct assignment
fruits=("Apple" "Banana" "Cherry" "Date")
echo "  Method 1: fruits=(\\"Apple\\" \\"Banana\\" \\"Cherry\\" \\"Date\\")"
echo "  Result: \${fruits[@]}"
echo ""

# Method 2: Piecemeal assignment
colors[0]="Red"
colors[1]="Green"
colors[2]="Blue"
echo "  Method 2: colors[0]=\\"Red\\"; colors[1]=\\"Green\\"; colors[2]=\\"Blue\\""
echo "  Result: \${colors[@]}"
echo ""

# Method 3: Using declare (explicit but optional for indexed)
declare -a numbers=(10 20 30 40 50)
echo "  Method 3: declare -a numbers=(10 20 30 40 50)"
echo "  Result: \${numbers[@]}"
echo ""

# 2. Accessing array elements
echo "2. Accessing array elements:"
echo "  fruits array: \${fruits[@]}"
echo "  First element (index 0): \${fruits[0]}"
echo "  Second element (index 1): \${fruits[1]}"
echo "  Last element: \${fruits[-1]}"
echo "  Second to last: \${fruits[-2]}"
echo ""

# 3. Array length and indices
echo "3. Array length and indices:"
echo "  Number of elements in fruits: \${#fruits[@]}"
echo "  Indices in fruits: \${!fruits[@]}"
echo "  Length of first element: \${#fruits[0]} (Apple has \${#fruits[0]} characters)"
echo ""

# 4. Slicing arrays
echo "4. Array slicing (bash 4.0+):"
echo "  Elements 1-2: \${fruits[@]:1:2}"
echo "  All elements from index 2: \${fruits[@]:2}"
echo "  Last 2 elements: \${fruits[@]: -2}"
echo ""

# 5. Modifying arrays
echo "5. Modifying arrays:"

# Append elements
fruits+=("Elderberry" "Fig")
echo "  After append: \${fruits[@]}"

# Insert at specific index (bash 4.3+)
fruits=("\${fruits[@]:0:2}" "Apricot" "\${fruits[@]:2}")
echo "  After inserting at index 2: \${fruits[@]}"

# Remove element (unset)
unset 'fruits[1]'
echo "  After removing index 1: \${fruits[@]}"
echo "  Note: Index 1 is now empty, indices: \${!fruits[@]}"
echo ""

# 6. Looping through arrays
echo "6. Different ways to loop through arrays:"

echo "  Method 1: Standard for loop"
for fruit in "\${fruits[@]}"; do
    echo "    - $fruit"
done
echo ""

echo "  Method 2: C-style for loop with indices"
for ((i=0; i<\${#fruits[@]}; i++)); do
    echo "    Index $i: \${fruits[i]}"
done
echo ""

echo "  Method 3: Loop with indices only"
for index in "\${!fruits[@]}"; do
    echo "    Index $index: \${fruits[index]}"
done
echo ""

# 7. Reading command output into array
echo "7. Reading command output into array:"
files=(*.sh)
echo "  Shell files in current directory: \${#files[@]} files"
echo "  First 3 files: \${files[@]:0:3}"
echo ""

# 8. Multi-dimensional arrays (simulated)
echo "8. Simulating multi-dimensional arrays:"
matrix[0]="1 2 3"
matrix[1]="4 5 6"
matrix[2]="7 8 9"

echo "  Matrix representation:"
for row in "\${matrix[@]}"; do
    echo "    $row"
done
echo "  Element at [1,2] (row 1, col 2):"
row=(\${matrix[1]})
echo "    \${row[1]}"
echo ""

# 9. Copying and comparing arrays
echo "9. Copying arrays:"
fruits_copy=("\${fruits[@]}")
echo "  Original: \${fruits[@]}"
echo "  Copy: \${fruits_copy[@]}"
echo "  Are they the same? $( [[ "\${fruits[*]}" == "\${fruits_copy[*]}" ]] && echo "Yes" || echo "No" )"
echo ""

# 10. Sorting arrays
echo "10. Sorting arrays:"
sorted_fruits=($(printf "%s\\n" "\${fruits[@]}" | sort))
echo "  Original: \${fruits[@]}"
echo "  Sorted: \${sorted_fruits[@]}"
echo ""

# 11. Searching in arrays
echo "11. Searching in arrays:"
search_for="Fig"
if [[ " \${fruits[@]} " =~ " \${search_for} " ]]; then
    echo "  '$search_for' found in fruits array"
else
    echo "  '$search_for' not found"
fi
echo ""

# 12. Common pitfalls
echo "12. Common pitfalls with indexed arrays:"
echo "  Pitfall 1: Forgetting arrays start at 0"
echo "    fruits[1] is the SECOND element, not first"
echo ""
echo "  Pitfall 2: Sparse arrays after unset"
sparse=("a" "b" "c" "d")
unset 'sparse[1]'
echo "    After unset sparse[1]: \${sparse[@]}"
echo "    Indices: \${!sparse[@]} (note the gap)"
echo ""
echo "  Pitfall 3: Word splitting without quotes"
echo "    Always use: \\"\\\${array[@]}\\" not \\\${array[@]}"
echo ""

echo "=== When to Use Indexed Arrays ==="
echo "• When order matters (processing files in order)"
echo "• When you need to preserve sequence"
echo "• For lists where position has meaning"
echo "• When reading line-by-line from files/commands"`,j=`#!/bin/bash
# Associative Array Examples

echo "=== Associative Arrays (Key-Value Pairs) ==="
echo ""
echo "IMPORTANT: Associative arrays require Bash 4.0+"
echo "           and must be declared with 'declare -A'"
echo ""

# Check Bash version
bash_version=\${BASH_VERSION%%[^0-9.]*}
echo "Bash version: $bash_version"
if [[ $(echo "$bash_version < 4.0" | bc) -eq 1 ]]; then
    echo "WARNING: Associative arrays require Bash 4.0 or higher"
    echo "Some examples may not work on this system"
fi
echo ""

# 1. Declaring associative arrays
echo "1. Declaring associative arrays:"

# Method 1: Declare then assign
declare -A student
student["name"]="Swadeep"
student["age"]=22
student["city"]="Barrackpore"
student["course"]="Computer Science"
echo "  Method 1: declare -A then assign"
echo "  Student: \${student[@]}"
echo ""

# Method 2: Declare and initialize
declare -A teacher=(
    ["name"]="Sukanta Hui"
    ["experience"]=27
    ["email"]="sukantahui@codernaccotax.co.in"
    ["skills"]="Programming, RDBMS, OS"
)
echo "  Method 2: declare -A with initialization"
echo "  Teacher: \${teacher[@]}"
echo ""

# 2. Accessing elements
echo "2. Accessing elements:"
echo "  Student name: \${student["name"]}"
echo "  Student age: \${student["age"]}"
echo "  Student city: \${student["city"]}"
echo ""

# 3. Getting keys and values
echo "3. Getting keys and values separately:"
echo "  All keys: \${!student[@]}"
echo "  All values: \${student[@]}"
echo "  Number of elements: \${#student[@]}"
echo ""

# 4. Iterating through associative arrays
echo "4. Iterating through associative arrays:"

echo "  Method 1: Loop through keys"
for key in "\${!student[@]}"; do
    echo "    $key: \${student[$key]}"
done
echo ""

echo "  Method 2: Loop through values only"
for value in "\${student[@]}"; do
    echo "    Value: $value"
done
echo ""

# 5. Modifying associative arrays
echo "5. Modifying associative arrays:"

# Add new key-value pair
student["grade"]="A"
echo "  After adding grade:"
for key in "\${!student[@]}"; do
    echo "    $key: \${student[$key]}"
done
echo ""

# Update existing value
student["age"]=23
echo "  After updating age to 23: \${student["age"]}"
echo ""

# Remove a key-value pair
unset student["course"]
echo "  After removing course key:"
echo "  Keys: \${!student[@]}"
echo ""

# 6. Checking if key exists
echo "6. Checking if key exists:"
check_key="email"
if [[ -v student["$check_key"] ]]; then
    echo "  Key '$check_key' exists with value: \${student[$check_key]}"
else
    echo "  Key '$check_key' does not exist"
fi
echo ""

# 7. Nested associative arrays (simulated)
echo "7. Simulating nested associative arrays:"

declare -A student1
student1["name"]="Tuhina"
student1["city"]="Shyamnagar"
student1["age"]=21

declare -A student2
student2["name"]="Abhronila"
student2["city"]="Ichapur"
student2["age"]=22

declare -A student3
student3["name"]="Debangshu"
student3["city"]="Naihati"
student3["age"]=23

# Array of associative arrays (simulated by prefix)
echo "  Multiple students:"
for i in 1 2 3; do
    declare -n current_student="student$i"
    echo "    Student $i: \${current_student["name"]} from \${current_student["city"]}"
done
echo ""

# 8. Practical example: Word frequency counter
echo "8. Practical example: Word frequency counter:"

text="apple banana apple cherry banana apple date apple cherry"
declare -A word_count

for word in $text; do
    if [[ -v word_count["$word"] ]]; then
        ((word_count["$word"]++))
    else
        word_count["$word"]=1
    fi
done

echo "  Text: $text"
echo "  Word frequencies:"
for word in "\${!word_count[@]}"; do
    echo "    $word: \${word_count[$word]}"
done
echo ""

# 9. Practical example: Configuration storage
echo "9. Configuration storage example:"

declare -A server_config
server_config["hostname"]="web-server-01"
server_config["ip_address"]="192.168.1.100"
server_config["port"]=8080
server_config["max_connections"]=1000
server_config["timeout"]=30

echo "  Server Configuration:"
for key in "\${!server_config[@]}"; do
    printf "    %-20s: %s\\n" "$key" "\${server_config[$key]}"
done
echo ""

# 10. Copying associative arrays
echo "10. Copying associative arrays:"
declare -A student_copy
for key in "\${!student[@]}"; do
    student_copy["$key"]="\${student[$key]}"
done

echo "  Original student keys: \${!student[@]}"
echo "  Copied student keys: \${!student_copy[@]}"
echo "  Are they equal? $( [[ "\${student[*]}" == "\${student_copy[*]}" ]] && echo "Yes" || echo "No" )"
echo ""

# 11. Merging associative arrays
echo "11. Merging associative arrays:"
declare -A personal_info
personal_info["phone"]="7003756860"
personal_info["address"]="123 Main Street"

declare -A complete_profile
# Copy student info
for key in "\${!student[@]}"; do
    complete_profile["$key"]="\${student[$key]}"
done
# Merge with personal info
for key in "\${!personal_info[@]}"; do
    complete_profile["$key"]="\${personal_info[$key]}"
done

echo "  Complete profile keys: \${!complete_profile[@]}"
echo "  Complete profile values: \${complete_profile[@]}"
echo ""

# 12. Common operations
echo "12. Common operations on associative arrays:"

# Check if array is empty
declare -A empty_array
if [[ \${#empty_array[@]} -eq 0 ]]; then
    echo "  empty_array is empty"
fi

# Get all keys as array
keys_array=("\${!student[@]}")
echo "  Keys as array: \${keys_array[@]}"

# Get all values as array
values_array=("\${student[@]}")
echo "  Values as array: \${values_array[@]}"
echo ""

# 13. Limitations and workarounds
echo "13. Limitations and workarounds:"
echo "  Limitation 1: Keys with spaces need special handling"
declare -A test_array
test_array["key with spaces"]="value with spaces"
echo "    Key with spaces: \${test_array["key with spaces"]}"
echo ""
echo "  Limitation 2: Cannot store arrays inside associative arrays"
echo "    Workaround: Use serialization (JSON, comma-separated)"
echo ""

echo "=== When to Use Associative Arrays ==="
echo "• Configuration data with named parameters"
echo "• Counting occurrences (word frequencies, stats)"
echo "• Lookup tables (error codes, status messages)"
echo "• Object-like structures (user profiles, settings)"
echo "• When you need to access data by meaningful names, not positions"`,v=`#!/bin/bash
# Array Operations Examples

echo "=== Common Array Operations ==="
echo ""

# 1. Creating arrays from different sources
echo "1. Creating arrays from different sources:"

# From string
echo "  From string:"
string="apple,banana,cherry,date"
IFS=',' read -ra fruits_from_string <<< "$string"
echo "    String: $string"
echo "    Array: \${fruits_from_string[@]}"
echo ""

# From command output
echo "  From command output (ls):"
files_array=($(ls -1 | head -5))
echo "    First 5 files: \${files_array[@]}"
echo ""

# From file lines
echo "  From file lines:"
cat > /tmp/test_array.txt << EOF
Line 1
Line 2
Line 3
Line 4
EOF
mapfile -t lines_array < /tmp/test_array.txt
echo "    Lines from file: \${#lines_array[@]} lines"
echo "    First line: \${lines_array[0]}"
echo ""

# 2. Array concatenation
echo "2. Array concatenation:"
array1=("A" "B" "C")
array2=("D" "E" "F")
array3=("\${array1[@]}" "\${array2[@]}")
echo "  array1: \${array1[@]}"
echo "  array2: \${array2[@]}"
echo "  Concatenated: \${array3[@]}"
echo ""

# 3. Array slicing
echo "3. Array slicing:"
numbers=(0 1 2 3 4 5 6 7 8 9)
echo "  Original: \${numbers[@]}"
echo "  Slice 2-5: \${numbers[@]:2:4}"
echo "  Slice from 5 to end: \${numbers[@]:5}"
echo "  Last 3 elements: \${numbers[@]: -3}"
echo ""

# 4. Searching in arrays
echo "4. Searching in arrays:"
search_array=("apple" "banana" "cherry" "date" "elderberry")
search_for="cherry"

echo "  Array: \${search_array[@]}"
echo "  Searching for: '$search_for'"

# Method 1: Using regex
if [[ " \${search_array[@]} " =~ " \${search_for} " ]]; then
    echo "  Found using regex"
fi

# Method 2: Loop and check
found=false
for element in "\${search_array[@]}"; do
    if [[ "$element" == "$search_for" ]]; then
        found=true
        break
    fi
done
[[ $found == true ]] && echo "  Found using loop" || echo "  Not found"
echo ""

# 5. Removing duplicates
echo "5. Removing duplicates:"
duplicate_array=("apple" "banana" "apple" "cherry" "banana" "date")
echo "  With duplicates: \${duplicate_array[@]}"

declare -A seen
unique_array=()
for element in "\${duplicate_array[@]}"; do
    if [[ ! -v seen["$element"] ]]; then
        unique_array+=("$element")
        seen["$element"]=1
    fi
done
echo "  Without duplicates: \${unique_array[@]}"
echo ""

# 6. Sorting arrays
echo "6. Sorting arrays:"
unsorted=("zebra" "apple" "mango" "banana" "cherry")
echo "  Unsorted: \${unsorted[@]}"

# Ascending sort
sorted_asc=($(printf "%s\\n" "\${unsorted[@]}" | sort))
echo "  Ascending: \${sorted_asc[@]}"

# Descending sort
sorted_desc=($(printf "%s\\n" "\${unsorted[@]}" | sort -r))
echo "  Descending: \${sorted_desc[@]}"
echo ""

# 7. Reversing arrays
echo "7. Reversing arrays:"
original=("A" "B" "C" "D" "E")
echo "  Original: \${original[@]}"

reversed=()
for ((i=\${#original[@]}-1; i>=0; i--)); do
    reversed+=("\${original[i]}")
done
echo "  Reversed: \${reversed[@]}"
echo ""

# 8. Array comparison
echo "8. Array comparison:"
array_a=("A" "B" "C")
array_b=("A" "B" "C")
array_c=("A" "B" "D")

echo "  array_a: \${array_a[@]}"
echo "  array_b: \${array_b[@]}"
echo "  array_c: \${array_c[@]}"

# Compare as strings
if [[ "\${array_a[*]}" == "\${array_b[*]}" ]]; then
    echo "  array_a equals array_b"
else
    echo "  array_a not equal to array_b"
fi

if [[ "\${array_a[*]}" == "\${array_c[*]}" ]]; then
    echo "  array_a equals array_c"
else
    echo "  array_a not equal to array_c"
fi
echo ""

# 9. Array intersection
echo "9. Array intersection:"
array1=("A" "B" "C" "D" "E")
array2=("C" "D" "E" "F" "G")

declare -A count
intersection=()

# Count occurrences in first array
for element in "\${array1[@]}"; do
    count["$element"]=1
done

# Check second array
for element in "\${array2[@]}"; do
    if [[ \${count["$element"]} -eq 1 ]]; then
        intersection+=("$element")
        count["$element"]=2
    fi
done

echo "  Array1: \${array1[@]}"
echo "  Array2: \${array2[@]}"
echo "  Intersection: \${intersection[@]}"
echo ""

# 10. Array union
echo "10. Array union:"
declare -A union_map
union=()

for element in "\${array1[@]}" "\${array2[@]}"; do
    if [[ ! -v union_map["$element"] ]]; then
        union+=("$element")
        union_map["$element"]=1
    fi
done

echo "  Array1: \${array1[@]}"
echo "  Array2: \${array2[@]}"
echo "  Union: \${union[@]}"
echo ""

# 11. Array difference
echo "11. Array difference (elements in array1 but not in array2):"
declare -A array2_map
difference=()

# Create map of array2
for element in "\${array2[@]}"; do
    array2_map["$element"]=1
done

# Check array1 against map
for element in "\${array1[@]}"; do
    if [[ ! -v array2_map["$element"] ]]; then
        difference+=("$element")
    fi
done

echo "  Array1: \${array1[@]}"
echo "  Array2: \${array2[@]}"
echo "  Difference (A - B): \${difference[@]}"
echo ""

# 12. Transforming arrays
echo "12. Transforming arrays:"
numbers=(1 2 3 4 5)
echo "  Original numbers: \${numbers[@]}"

# Square each number
squares=()
for num in "\${numbers[@]}"; do
    squares+=($((num * num)))
done
echo "  Squares: \${squares[@]}"

# Convert to uppercase
words=("apple" "banana" "cherry")
uppercase_words=()
for word in "\${words[@]}"; do
    uppercase_words+=("\${word^^}")
done
echo "  Uppercase: \${uppercase_words[@]}"
echo ""

# 13. Filtering arrays
echo "13. Filtering arrays:"
mixed_numbers=(1 2 3 4 5 6 7 8 9 10)
even_numbers=()

for num in "\${mixed_numbers[@]}"; do
    if (( num % 2 == 0 )); then
        even_numbers+=("$num")
    fi
done

echo "  All numbers: \${mixed_numbers[@]}"
echo "  Even numbers only: \${even_numbers[@]}"
echo ""

# 14. Chunking arrays
echo "14. Chunking arrays (split into smaller arrays):"
big_array=(1 2 3 4 5 6 7 8 9 10 11 12)
chunk_size=3
chunks=()

for ((i=0; i<\${#big_array[@]}; i+=chunk_size)); do
    chunks+=("\${big_array[@]:i:chunk_size}")
done

echo "  Big array: \${big_array[@]}"
echo "  Chunk size: $chunk_size"
echo "  Chunks:"
for ((i=0; i<\${#chunks[@]}; i++)); do
    echo "    Chunk $((i+1)): \${chunks[i]}"
done
echo ""

# 15. Joining arrays
echo "15. Joining arrays into strings:"
array_to_join=("apple" "banana" "cherry")

# Join with comma
joined_comma=$(IFS=,; echo "\${array_to_join[*]}")
echo "  Joined with comma: $joined_comma"

# Join with newline
joined_newline=$(printf "%s\\n" "\${array_to_join[@]}")
echo "  Joined with newline:"
echo "$joined_newline"

# Join with custom separator
function join_by {
    local IFS="$1"
    shift
    echo "$*"
}
joined_custom=$(join_by ' - ' "\${array_to_join[@]}")
echo "  Joined with ' - ': $joined_custom"
echo ""

echo "=== Array Operations Summary ==="
echo "• Use mapfile for reading files into arrays"
echo "• Use parameter expansion for slicing: \\\${array[@]:start:length}"
echo "• Use associative arrays for efficient lookups and counting"
echo "• Always quote array expansions: \\"\\\${array[@]}\\""
echo "• Consider performance for large arrays (use external tools)"`,k=`#!/bin/bash
# Complete Array Management System

echo "=== Professional Array Management System ==="
echo ""

# Configuration
declare -A CONFIG
CONFIG=(
    ["MAX_ITEMS"]=100
    ["LOG_LEVEL"]="INFO"
    ["DATA_DIR"]="/tmp/array_data"
    ["BACKUP_ENABLED"]="true"
)

# Function to display array in formatted way
display_array() {
    local array_name="$1"
    declare -n arr_ref="$2"
    local array_type="$3"
    
    echo "=== $array_name ($array_type) ==="
    
    if [[ \${#arr_ref[@]} -eq 0 ]]; then
        echo "  [Empty array]"
        echo ""
        return
    fi
    
    case $array_type in
        "indexed")
            echo "  Elements: \${#arr_ref[@]}"
            echo "  Indices: \${!arr_ref[@]}"
            echo ""
            echo "  Values:"
            for index in "\${!arr_ref[@]}"; do
                printf "    [%d] = %s\\n" "$index" "\${arr_ref[$index]}"
            done
            ;;
        "associative")
            echo "  Elements: \${#arr_ref[@]}"
            echo ""
            echo "  Key-Value Pairs:"
            local max_key_len=0
            for key in "\${!arr_ref[@]}"; do
                if [[ \${#key} -gt $max_key_len ]]; then
                    max_key_len=\${#key}
                fi
            done
            
            for key in $(echo "\${!arr_ref[@]}" | tr ' ' '\\n' | sort); do
                printf "    %-\${max_key_len}s = %s\\n" "$key" "\${arr_ref[$key]}"
            done
            ;;
    esac
    echo ""
}

# Function to validate array operations
validate_array_operation() {
    local operation="$1"
    local array_name="$2"
    declare -n arr_ref="$3"
    
    case $operation in
        "add"|"update")
            if [[ \${#arr_ref[@]} -ge \${CONFIG[MAX_ITEMS]} ]]; then
                echo "ERROR: Cannot $operation. Maximum items (\${CONFIG[MAX_ITEMS]}) reached." >&2
                return 1
            fi
            ;;
        "get")
            if [[ \${#arr_ref[@]} -eq 0 ]]; then
                echo "ERROR: Array is empty." >&2
                return 1
            fi
            ;;
    esac
    return 0
}

# Function to backup array state
backup_array() {
    local array_name="$1"
    declare -n arr_ref="$2"
    local backup_file="\${CONFIG[DATA_DIR]}/backup_\${array_name}_$(date +%Y%m%d_%H%M%S).txt"
    
    if [[ "\${CONFIG[BACKUP_ENABLED]}" != "true" ]]; then
        return 0
    fi
    
    mkdir -p "\${CONFIG[DATA_DIR]}"
    
    echo "# Backup of $array_name at $(date)" > "$backup_file"
    echo "# Type: \${#arr_ref[@]} elements" >> "$backup_file"
    
    for key in "\${!arr_ref[@]}"; do
        echo "$key=\${arr_ref[$key]}" >> "$backup_file"
    done
    
    echo "  Backup saved to: $backup_file"
}

# Student Management System using arrays
main() {
    echo "Initializing Student Management System..."
    echo ""
    
    # Create necessary directories
    mkdir -p "\${CONFIG[DATA_DIR]}"
    
    # 1. Indexed array for student roll numbers in order
    echo "1. Creating indexed array for student roll numbers..."
    declare -a student_roll_numbers=()
    
    # Add students
    student_roll_numbers+=("S001")
    student_roll_numbers+=("S002")
    student_roll_numbers+=("S003")
    student_roll_numbers+=("S004")
    
    display_array "Student Roll Numbers" student_roll_numbers "indexed"
    backup_array "student_roll_numbers" student_roll_numbers
    
    # 2. Associative array for student details
    echo "2. Creating associative arrays for student details..."
    
    declare -A student_s001
    student_s001=(
        ["roll_no"]="S001"
        ["name"]="Swadeep Das"
        ["age"]=22
        ["city"]="Barrackpore"
        ["course"]="Computer Science"
        ["grades"]="A,B+,A-,B"
    )
    
    declare -A student_s002
    student_s002=(
        ["roll_no"]="S002"
        ["name"]="Tuhina Roy"
        ["age"]=21
        ["city"]="Shyamnagar"
        ["course"]="Information Technology"
        ["grades"]="A,A,B+,A-"
    )
    
    declare -A student_s003
    student_s003=(
        ["roll_no"]="S003"
        ["name"]="Abhronila Sen"
        ["age"]=22
        ["city"]="Ichapur"
        ["course"]="Electronics"
        ["grades"]="B+,A-,B,A"
    )
    
    declare -A student_s004
    student_s004=(
        ["roll_no"]="S004"
        ["name"]="Debangshu Ghosh"
        ["age"]=23
        ["city"]="Naihati"
        ["course"]="Mechanical"
        ["grades"]="A,A,A,B+"
    )
    
    # Display student details
    for student_ref in student_s001 student_s002 student_s003 student_s004; do
        declare -n student=$student_ref
        display_array "Student: \${student["name"]}" student "associative"
    done
    
    # 3. Array of student references (simulating array of objects)
    echo "3. Creating array of student references..."
    declare -a all_students=("student_s001" "student_s002" "student_s003" "student_s004")
    
    # 4. Operations on the student database
    echo "4. Performing operations on student database..."
    echo ""
    
    # Operation 1: Find student by roll number
    echo "Operation 1: Find student by roll number"
    search_roll="S002"
    found=false
    
    for student_ref in "\${all_students[@]}"; do
        declare -n student=$student_ref
        if [[ "\${student["roll_no"]}" == "$search_roll" ]]; then
            echo "  Found: \${student["name"]} from \${student["city"]}"
            found=true
            break
        fi
    done
    
    if [[ $found == false ]]; then
        echo "  Student with roll number $search_roll not found"
    fi
    echo ""
    
    # Operation 2: Calculate average age
    echo "Operation 2: Calculate statistics"
    total_age=0
    student_count=0
    cities=()
    
    for student_ref in "\${all_students[@]}"; do
        declare -n student=$student_ref
        total_age=$((total_age + student["age"]))
        student_count=$((student_count + 1))
        cities+=("\${student["city"]}")
    done
    
    average_age=$((total_age / student_count))
    echo "  Total students: $student_count"
    echo "  Average age: $average_age"
    echo "  Cities: \${cities[@]}"
    echo ""
    
    # Operation 3: Group by course
    echo "Operation 3: Group students by course"
    declare -A course_groups
    
    for student_ref in "\${all_students[@]}"; do
        declare -n student=$student_ref
        course="\${student["course"]}"
        
        if [[ -v course_groups["$course"] ]]; then
            course_groups["$course"]="\${course_groups["$course"]}, \${student["name"]}"
        else
            course_groups["$course"]="\${student["name"]}"
        fi
    done
    
    echo "  Course distribution:"
    for course in "\${!course_groups[@]}"; do
        echo "    $course: \${course_groups[$course]}"
    done
    echo ""
    
    # Operation 4: Parse and analyze grades
    echo "Operation 4: Grade analysis"
    declare -A grade_points=(
        ["A"]=4.0 ["A-"]=3.7 ["B+"]=3.3 ["B"]=3.0
        ["B-"]=2.7 ["C+"]=2.3 ["C"]=2.0 ["D"]=1.0 ["F"]=0.0
    )
    
    for student_ref in "\${all_students[@]}"; do
        declare -n student=$student_ref
        grades_str="\${student["grades"]}"
        
        # Convert comma-separated grades to array
        IFS=',' read -ra grades <<< "$grades_str"
        
        total_points=0
        grade_count=0
        
        for grade in "\${grades[@]}"; do
            grade_trimmed=\${grade// /}  # Remove spaces
            if [[ -v grade_points["$grade_trimmed"] ]]; then
                # Use bc for floating point arithmetic
                total_points=$(echo "$total_points + \${grade_points[$grade_trimmed]}" | bc)
                grade_count=$((grade_count + 1))
            fi
        done
        
        if [[ $grade_count -gt 0 ]]; then
            gpa=$(echo "scale=2; $total_points / $grade_count" | bc)
            student["gpa"]=$gpa
            echo "  \${student["name"]}: GPA = $gpa"
        fi
    done
    echo ""
    
    # 5. Export data to files
    echo "5. Exporting data to files..."
    
    # Export student list
    student_list_file="\${CONFIG[DATA_DIR]}/student_list.csv"
    echo "Roll No,Name,Age,City,Course,GPA" > "$student_list_file"
    
    for student_ref in "\${all_students[@]}"; do
        declare -n student=$student_ref
        echo "\${student["roll_no"]},\${student["name"]},\${student["age"]},\${student["city"]},\${student["course"]},\${student["gpa"]:-N/A}" >> "$student_list_file"
    done
    
    echo "  Student list exported to: $student_list_file"
    
    # Export configuration
    config_file="\${CONFIG[DATA_DIR]}/system_config.txt"
    echo "# System Configuration" > "$config_file"
    echo "# Generated: $(date)" >> "$config_file"
    echo "" >> "$config_file"
    
    for key in "\${!CONFIG[@]}"; do
        echo "$key=\${CONFIG[$key]}" >> "$config_file"
    done
    
    echo "  Configuration exported to: $config_file"
    echo ""
    
    # 6. Performance metrics
    echo "6. Performance metrics:"
    echo "  Total indexed arrays: 2"
    echo "  Total associative arrays: 4"
    echo "  Total array elements: $(( \${#student_roll_numbers[@]} + \${#all_students[@]} ))"
    echo "  Memory usage (estimated): Small"
    echo ""
    
    # 7. Cleanup demonstration
    echo "7. Array cleanup demonstration:"
    
    # Create a temporary array
    declare -a temp_array=("temp1" "temp2" "temp3")
    echo "  Before cleanup - temp_array: \${temp_array[@]}"
    
    # Proper array cleanup
    unset temp_array
    echo "  After unset - temp_array: \${temp_array[@]:-array deleted}"
    echo ""
    
    # 8. Best practices summary
    echo "8. Best Practices Used in This System:"
    echo "  ✓ Used indexed arrays for ordered data (roll numbers)"
    echo "  ✓ Used associative arrays for structured data (student details)"
    echo "  ✓ Used declare -n for name references (simulating pointers)"
    echo "  ✓ Validated array operations before performing them"
    echo "  ✓ Implemented backup functionality"
    echo "  ✓ Exported data to persistent storage"
    echo "  ✓ Properly cleaned up temporary arrays"
    echo ""
    
    # 9. Interactive demonstration
    echo "9. Interactive array exploration:"
    echo "  Try these commands in your shell:"
    echo ""
    echo "  # View all arrays in the script"
    echo "  declare -p | grep -E '(student_|CONFIG)'"
    echo ""
    echo "  # Access specific student data"
    echo "  echo \\"Swadeep's city: \\\${student_s001[\\"city\\"]}\\""
    echo ""
    echo "  # Loop through all students"
    echo "  for student_ref in \\"\\\${all_students[@]}\\"; do"
    echo "    declare -n student=\\$student_ref"
    echo "    echo \\"\\\${student[\\"name\\"]} - \\\${student[\\"course\\"]}\\""
    echo "  done"
    echo ""
    
    echo "=== System Initialization Complete ==="
    echo "Total students managed: \${#all_students[@]}"
    echo "Data directory: \${CONFIG[DATA_DIR]}"
    echo "Backup enabled: \${CONFIG[BACKUP_ENABLED]}"
    echo ""
    
    # Cleanup temporary files
    rm -f /tmp/test_array.txt
}

# Run the main function
main

echo ""
echo "=== Array Management Tips ==="
echo "• Use indexed arrays when order matters"
echo "• Use associative arrays for key-value data"
echo "• Always quote array expansions"
echo "• Use declare -n for indirect references"
echo "• Implement backup for important array data"
echo "• Validate array bounds before operations"`,N=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-4 md:p-8 transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-6xl mx-auto animate-[fadeInUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"mb-10 animate-[fadeInUp_0.8s_ease-out_0.1s]",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-12 h-12 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-6 h-6 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 bg-clip-text text-transparent",children:"Topic 6: Arrays in Bash"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-1",children:"Mastering indexed and associative arrays for data organization"})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-5 rounded-xl border border-indigo-200 dark:border-indigo-800/50 shadow-sm transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsx("div",{children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Arrays in Bash allow you to store multiple values in a single variable. Bash supports two types of arrays: ",e.jsx("strong",{children:"indexed arrays"})," (numbered indices) and ",e.jsx("strong",{children:"associative arrays"})," (key-value pairs). Understanding arrays is essential for handling lists of data, configuration sets, and complex data structures in shell scripts."]})})]})})]}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-indigo-300 dark:hover:border-indigo-700",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Array Types Visualization"]}),e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"mb-8",children:e.jsxs("svg",{className:"w-full h-auto",viewBox:"0 0 800 550",xmlns:"http://www.w3.org/2000/svg",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowhead-indigo",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6366f1"})}),e.jsxs("linearGradient",{id:"indexedGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#4f46e5"}),e.jsx("stop",{offset:"100%",stopColor:"#6366f1"})]}),e.jsxs("linearGradient",{id:"assocGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#059669"}),e.jsx("stop",{offset:"100%",stopColor:"#10b981"})]}),e.jsxs("linearGradient",{id:"cellGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),e.jsx("stop",{offset:"100%",stopColor:"#fbbf24"})]})]}),e.jsx("rect",{x:"50",y:"30",width:"300",height:"50",rx:"8",fill:"url(#indexedGradient)"}),e.jsx("text",{x:"200",y:"60",textAnchor:"middle",fill:"white",className:"font-sans text-lg font-bold",children:"Indexed Array"}),e.jsx("text",{x:"200",y:"85",textAnchor:"middle",fill:"#c7d2fe",className:"font-sans text-xs",children:"Numbered indices starting from 0"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"70",y:"110",width:"60",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"100",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"0"}),e.jsx("text",{x:"100",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:'"Apple"'}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("path",{d:"M100 150 L100 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"100",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"index"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"140",y:"110",width:"60",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"170",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"1"}),e.jsx("text",{x:"170",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:'"Banana"'}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"0.3s"})]}),e.jsx("path",{d:"M170 150 L170 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"170",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"index"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"210",y:"110",width:"60",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"240",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"2"}),e.jsx("text",{x:"240",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:'"Cherry"'}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"0.6s"})]}),e.jsx("path",{d:"M240 150 L240 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"240",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"index"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"280",y:"110",width:"60",height:"40",rx:"6",fill:"#6b7280"}),e.jsx("text",{x:"310",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:"..."})]}),e.jsx("rect",{x:"450",y:"30",width:"300",height:"50",rx:"8",fill:"url(#assocGradient)"}),e.jsx("text",{x:"600",y:"60",textAnchor:"middle",fill:"white",className:"font-sans text-lg font-bold",children:"Associative Array"}),e.jsx("text",{x:"600",y:"85",textAnchor:"middle",fill:"#d1fae5",className:"font-sans text-xs",children:"String keys (like dictionaries)"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"470",y:"110",width:"100",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"520",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'"name"'}),e.jsx("text",{x:"520",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:'"Swadeep"'}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"0.9s"})]}),e.jsx("path",{d:"M520 150 L520 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"520",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"key"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"580",y:"110",width:"100",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"630",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'"age"'}),e.jsx("text",{x:"630",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:"22"}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"1.2s"})]}),e.jsx("path",{d:"M630 150 L630 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"630",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"key"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"690",y:"110",width:"100",height:"40",rx:"6",fill:"url(#cellGradient)"}),e.jsx("text",{x:"740",y:"135",textAnchor:"middle",fill:"white",className:"font-sans text-sm",children:'"city"'}),e.jsx("text",{x:"740",y:"155",textAnchor:"middle",fill:"#fef3c7",className:"font-sans text-xs",children:'"Barrackpore"'}),e.jsx("animate",{attributeName:"opacity",values:"0.9;1;0.9",dur:"2s",repeatCount:"indefinite",begin:"1.5s"})]}),e.jsx("path",{d:"M740 150 L740 180",stroke:"#f59e0b",strokeWidth:"2",markerEnd:"url(#arrowhead-indigo)"}),e.jsx("text",{x:"740",y:"170",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-xs",children:"key"}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"220",width:"250",height:"120",rx:"10",fill:"#1f2937"}),e.jsx("text",{x:"175",y:"250",textAnchor:"middle",fill:"#60a5fa",className:"font-sans text-sm font-bold",children:"Array Operations"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"70",y:"270",width:"80",height:"30",rx:"6",fill:"#3b82f6"}),e.jsx("text",{x:"110",y:"290",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Declare"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"160",y:"270",width:"80",height:"30",rx:"6",fill:"#3b82f6"}),e.jsx("text",{x:"200",y:"290",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Access"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"70",y:"310",width:"80",height:"30",rx:"6",fill:"#3b82f6"}),e.jsx("text",{x:"110",y:"330",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Loop"})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"160",y:"310",width:"80",height:"30",rx:"6",fill:"#3b82f6"}),e.jsx("text",{x:"200",y:"330",textAnchor:"middle",fill:"white",className:"font-sans text-xs",children:"Modify"})]})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"330",y:"220",width:"420",height:"120",rx:"10",fill:"#1f2937"}),e.jsx("text",{x:"540",y:"250",textAnchor:"middle",fill:"#10b981",className:"font-sans text-sm font-bold",children:"Code Examples"}),e.jsx("text",{x:"340",y:"280",textAnchor:"start",fill:"#60a5fa",className:"font-sans text-xs font-mono",children:"# Indexed"}),e.jsx("text",{x:"340",y:"300",textAnchor:"start",fill:"#e5e7eb",className:"font-sans text-xs font-mono",children:'fruits=("Apple" "Banana" "Cherry")'}),e.jsx("text",{x:"340",y:"330",textAnchor:"start",fill:"#60a5fa",className:"font-sans text-xs font-mono",children:"# Associative"}),e.jsx("text",{x:"340",y:"350",textAnchor:"start",fill:"#e5e7eb",className:"font-sans text-xs font-mono",children:'declare -A person=([name]="Swadeep" [age]=22)'})]}),e.jsxs("g",{className:"cursor-pointer hover:opacity-90 transition-opacity duration-300",children:[e.jsx("rect",{x:"50",y:"380",width:"700",height:"140",rx:"10",fill:"#111827"}),e.jsx("text",{x:"400",y:"410",textAnchor:"middle",fill:"#f59e0b",className:"font-sans text-sm font-bold",children:"Memory Representation"}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"80",y:"440",width:"60",height:"30",rx:"4",fill:"#374151"}),e.jsx("text",{x:"110",y:"460",textAnchor:"middle",fill:"#9ca3af",className:"font-sans text-xs",children:"0x1000"}),e.jsx("text",{x:"110",y:"480",textAnchor:"middle",fill:"#60a5fa",className:"font-sans text-xs",children:'"Apple"'})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"150",y:"440",width:"60",height:"30",rx:"4",fill:"#374151"}),e.jsx("text",{x:"180",y:"460",textAnchor:"middle",fill:"#9ca3af",className:"font-sans text-xs",children:"0x1008"}),e.jsx("text",{x:"180",y:"480",textAnchor:"middle",fill:"#60a5fa",className:"font-sans text-xs",children:'"Banana"'})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"220",y:"440",width:"60",height:"30",rx:"4",fill:"#374151"}),e.jsx("text",{x:"250",y:"460",textAnchor:"middle",fill:"#9ca3af",className:"font-sans text-xs",children:"0x1010"}),e.jsx("text",{x:"250",y:"480",textAnchor:"middle",fill:"#60a5fa",className:"font-sans text-xs",children:'"Cherry"'})]}),e.jsx("text",{x:"300",y:"460",textAnchor:"start",fill:"#9ca3af",className:"font-sans text-xs",children:"..."}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"340",y:"440",width:"80",height:"30",rx:"4",fill:"#374151"}),e.jsx("text",{x:"380",y:"460",textAnchor:"middle",fill:"#9ca3af",className:"font-sans text-xs",children:"Hash Table"}),e.jsx("text",{x:"380",y:"480",textAnchor:"middle",fill:"#10b981",className:"font-sans text-xs",children:'"name"→"Swadeep"'})]}),e.jsxs("g",{className:"cursor-pointer hover:scale-105 transition-transform duration-300",children:[e.jsx("rect",{x:"430",y:"440",width:"80",height:"30",rx:"4",fill:"#374151"}),e.jsx("text",{x:"470",y:"460",textAnchor:"middle",fill:"#9ca3af",className:"font-sans text-xs",children:"Hash Table"}),e.jsx("text",{x:"470",y:"480",textAnchor:"middle",fill:"#10b981",className:"font-sans text-xs",children:'"age"→22'})]}),e.jsx("path",{d:"M290 455 L340 455",stroke:"#6b7280",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("text",{x:"315",y:"450",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Contiguous"}),e.jsx("path",{d:"M420 455 L470 455",stroke:"#6b7280",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("text",{x:"445",y:"450",textAnchor:"middle",fill:"#6b7280",className:"font-sans text-xs",children:"Hash-based"})]}),e.jsx("rect",{x:"50",y:"530",width:"250",height:"40",rx:"6",fill:"#1f2937",fillOpacity:"0.8"}),e.jsx("text",{x:"60",y:"550",fill:"#6366f1",className:"font-sans text-xs",children:"Indexed: Numbered, ordered"}),e.jsx("text",{x:"60",y:"565",fill:"#10b981",className:"font-sans text-xs",children:"Associative: Key-value, unordered"})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800 transition-all duration-300 hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700",children:[e.jsxs("h3",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})}),"Indexed Arrays"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Numbered indices starting from 0. Perfect for ordered lists, sequences, and when you need to preserve order."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-700",children:[e.jsxs("h3",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),"Associative Arrays"]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"String keys (like dictionaries). Ideal for configuration data, properties, and when you need named access."})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.3s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})}),"Array Types & Operations"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-indigo-300 dark:hover:border-indigo-700",children:[e.jsx("h3",{className:"font-bold text-xl text-indigo-600 dark:text-indigo-400 mb-3",children:"Indexed Arrays (Numbered)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Indexed arrays use numeric indices starting from 0. They're perfect for ordered collections where position matters, like lists of files, commands in sequence, or results from command output."}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 dark:border-indigo-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-indigo-600 dark:text-indigo-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-indigo-800 dark:text-indigo-300 font-semibold",children:"Key Characteristics"}),e.jsxs("div",{className:"text-indigo-700 dark:text-indigo-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsx("span",{children:"Indices: 0, 1, 2, 3, ..."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsx("span",{children:"Elements stored in insertion order"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsxs("span",{children:["Automatically created when you assign to a variable with ",e.jsx("code",{children:"()"})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"•"}),e.jsx("span",{children:"Can have sparse indices (gaps)"})]})]})]})]})}),e.jsx(o,{fileModule:y,title:"Indexed Array Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-emerald-300 dark:hover:border-emerald-700",children:[e.jsx("h3",{className:"font-bold text-xl text-emerald-600 dark:text-emerald-400 mb-3",children:"Associative Arrays (Key-Value)"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Associative arrays use string keys instead of numeric indices. They behave like dictionaries or hash maps in other languages. Must be explicitly declared with ",e.jsx("code",{children:"declare -A"}),"."]}),e.jsx("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 dark:border-emerald-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-emerald-800 dark:text-emerald-300 font-semibold",children:"When to Use Associative Arrays"}),e.jsxs("div",{className:"text-emerald-700 dark:text-emerald-400 text-sm mt-1 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Configuration data with named parameters"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Counting occurrences (word frequencies)"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Lookup tables and mappings"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"•"}),e.jsx("span",{children:"Properties of objects (user data, settings)"})]})]})]})]})}),e.jsx(o,{fileModule:j,title:"Associative Array Examples",highlightLines:[1,3,5,7,9,11,13,15,17]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-amber-300 dark:hover:border-amber-700",children:[e.jsx("h3",{className:"font-bold text-xl text-amber-600 dark:text-amber-400 mb-3",children:"Common Array Operations"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Both array types share common operations but with different syntax for accessing elements. Mastering these operations is key to effective array usage."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-700 dark:text-amber-300 mb-2",children:"Indexed Array Operations"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsx("code",{children:"arr=(a b c)"})," - Create"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsx("code",{children:"${arr[0]}"})," - Access element"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsx("code",{children:"${#arr[@]}"})," - Get length"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-amber-500",children:"▶"}),e.jsx("code",{children:"arr+=(d e)"})," - Append"]})]})]}),e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"Associative Array Operations"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"▶"}),e.jsx("code",{children:"declare -A arr"})," - Create"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"▶"}),e.jsx("code",{children:"${arr[key]}"})," - Access element"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"▶"}),e.jsx("code",{children:"${!arr[@]}"})," - Get keys"]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"▶"}),e.jsx("code",{children:"arr[key]=value"})," - Set value"]})]})]})]}),e.jsx(o,{fileModule:v,title:"Array Operations Examples",highlightLines:[1,3,5,7,9,11,13,15,17,19]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-orange-600 dark:text-orange-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"})}),"Real-World Scenarios & Student Projects"]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-5 rounded-xl border border-orange-200 dark:border-orange-800 transition-all duration-300 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"})}),"Swadeep's Student Management System"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Swadeep from Barrackpore is building a script to manage student records for his college project. He needs to handle multiple students with different attributes."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"I"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Indexed Array:"})," List of student names in roll number order"]}),e.jsx("code",{className:"text-xs bg-indigo-100 dark:bg-indigo-900 p-1 rounded block mt-1",children:'students=("Swadeep" "Tuhina" "Abhronila" "Debangshu")'})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"A"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Associative Array:"})," Student details with named fields"]}),e.jsx("code",{className:"text-xs bg-emerald-100 dark:bg-emerald-900 p-1 rounded block mt-1",children:'declare -A swadeep=([name]="Swadeep" [age]=22 [city]="Barrackpore")'})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"2D"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Array of Arrays:"})," Multiple students with same structure"]}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900 p-1 rounded block mt-1",children:"# Using indexed array of associative arrays"})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 transition-all duration-300 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-700",children:[e.jsxs("h3",{className:"font-bold text-lg text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})}),"Tuhina's Server Monitoring Dashboard"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Tuhina from Shyamnagar is creating a monitoring script that collects and displays statistics from multiple servers."}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"!"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Problem:"})," Hardcoded server names in multiple places"]}),e.jsx("code",{className:"text-xs bg-red-100 dark:bg-red-900 p-1 rounded block mt-1",children:`# Hard to maintain
                                                    check_server1() { ... }
                                                    check_server2() { ... }
                                                    check_server3() { ... }`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"✓"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Solution:"})," Array-based server configuration"]}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 p-1 rounded block mt-1",children:`servers=("web1" "web2" "db1" "cache1")
                                                for server in "\${servers[@]}"; do
                                                    check_server "$server"
                                                done`})]})]}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("div",{className:"w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5",children:"K"}),e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("strong",{children:"Associative Array:"})," Server configuration with keys"]}),e.jsx("code",{className:"text-xs bg-purple-100 dark:bg-purple-900 p-1 rounded block mt-1",children:'declare -A server_config=([web1]="192.168.1.10" [web2]="192.168.1.11")'})]})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:k,title:"Complete Array Management System",highlightLines:[1,3,5,7,9,11,13,15,17,19,21]})})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-red-600 dark:text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Common Array Pitfalls & Solutions"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 1: Forgetting declare -A for Associative Arrays"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:["Associative arrays MUST be declared with ",e.jsx("code",{children:"declare -A"}),". Without it, bash treats them as indexed arrays."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Wrong"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`#!/bin/bash
# Missing declare -A
person["name"]="Swadeep"
person["age"]=22

echo \${person["name"]}  # Might work but unpredictable
echo \${person["age"]}   # Could be wrong!`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Correct"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`#!/bin/bash
# Proper declaration
declare -A person
person["name"]="Swadeep"
person["age"]=22

echo \${person["name"]}  # Correct: Swadeep
echo \${person["age"]}   # Correct: 22`})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 2: Array Index Starting at 1 (Not 0)"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Bash arrays start at index 0, but many beginners assume they start at 1, leading to off-by-one errors."}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 dark:border-yellow-600 p-4",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("svg",{className:"w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-3 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-yellow-800 dark:text-yellow-300 font-semibold",children:"Common Mistake"}),e.jsx("code",{className:"text-yellow-700 dark:text-yellow-400 text-sm mt-1 block",children:`fruits=("Apple" "Banana" "Cherry")

# WRONG: Trying to get "Apple" with index 1
echo "First fruit: \${fruits[1]}"  # Output: Banana (not Apple!)

# CORRECT: Index 0 for first element
echo "First fruit: \${fruits[0]}"  # Output: Apple`})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-red-600 dark:text-red-400 mb-3",children:"Pitfall 3: Quoting Array Elements Incorrectly"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:"Forgetting to quote array expansions can cause word splitting and globbing issues, especially with filenames or strings with spaces."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Dangerous"}),e.jsx("code",{className:"text-red-700 dark:text-red-400 text-sm block",children:`files=("my document.txt" "another file.pdf")

                                            # WRONG: No quotes - word splitting occurs
                                            for file in \${files[@]}; do
                                                echo "Processing: $file"
                                            done
                                            # Would try to process 4 files: my, document.txt, another, file.pdf`})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Safe"}),e.jsx("code",{className:"text-green-700 dark:text-green-400 text-sm block",children:`files=("my document.txt" "another file.pdf")

                                                # CORRECT: Always quote array expansions
                                                for file in "\${files[@]}"; do
                                                    echo "Processing: $file"
                                                done
                                                # Correctly processes 2 files with spaces`})]})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-6 border border-emerald-200 dark:border-emerald-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Best Practices & Performance Tips"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Array Usage Guidelines"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Always use ",e.jsxs("code",{children:['"${array[@]}','"']})," for iteration"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use indexed arrays for ordered lists"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("svg",{className:"w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use associative arrays for key-value data"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md",children:[e.jsx("h3",{className:"font-bold text-lg text-emerald-600 dark:text-emerald-400 mb-3",children:"Performance Considerations"}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"Indexed Array Access"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-500 h-2 rounded-full w-32"})}),e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400",children:"Fast"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"Associative Array Access"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-400 h-2 rounded-full w-24"})}),e.jsx("span",{className:"text-emerald-500 dark:text-emerald-300",children:"Medium"})]}),e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("span",{children:"Large Array Iteration"}),e.jsx("div",{className:"w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2",children:e.jsx("div",{className:"bg-emerald-300 h-2 rounded-full w-20"})}),e.jsx("span",{className:"text-emerald-400 dark:text-emerald-200",children:"Slow"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 mt-2",children:"Tip: For large datasets, consider external tools like awk or jq"})]})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/10 dark:to-purple-900/10 rounded-2xl shadow-lg p-6 border border-violet-200 dark:border-violet-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-violet-600 dark:text-violet-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"})}),"Array Essentials Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"1"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"declare -A"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Always use for associative arrays"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"2"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Index 0"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Arrays start at 0, not 1"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"3"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Quote Expansions"}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:[e.jsx("code",{children:'"${array[@]}"'})," always"]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700",children:[e.jsx("div",{className:"w-8 h-8 bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center mb-3",children:"4"}),e.jsx("p",{className:"font-semibold text-gray-800 dark:text-gray-200",children:"Choose Right Type"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Indexed for order, associative for keys"})]})]})]})}),e.jsx("div",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 rounded-2xl shadow-lg p-6 border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2",children:[e.jsx("svg",{className:"w-6 h-6 text-amber-600 dark:text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})}),"Thinking Exercises"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Think about..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Why would Abhronila, managing a library database in Ichapur, choose associative arrays over indexed arrays for storing book information?"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Observe carefully..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["What happens when you create an associative array without ",e.jsx("code",{children:"declare -A"})," and then try to access elements by string keys? Try it with different bash versions."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-sm",children:[e.jsx("p",{className:"text-amber-700 dark:text-amber-400 font-semibold mb-2",children:"Try changing this..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Create a script that reads a CSV file into arrays. First use indexed arrays, then refactor to use associative arrays. Which is easier to maintain?"})]})]})]})}),e.jsx("div",{className:"animate-[fadeInUp_0.8s_ease-out_0.9s]",children:e.jsx("div",{className:"bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-2xl shadow-xl p-6 border border-slate-300 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:border-indigo-400 dark:hover:border-indigo-600",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"})})})}),e.jsxs("div",{className:"flex-grow",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-100",children:"Teacher's Note"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Sukanta Hui • 27 years experience"})]}),e.jsx("div",{className:"text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full",children:"sukantahui@codernaccotax.co.in"})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 dark:border-indigo-600 p-4 rounded-r-lg mb-4",children:e.jsxs("p",{className:"text-indigo-800 dark:text-indigo-300",children:[e.jsx("strong",{children:"Memory Aid:"})," Think of arrays like different types of storage.",e.jsx("strong",{children:"Indexed arrays"})," are like numbered lockers - you remember which locker (0, 1, 2) has your stuff.",e.jsx("strong",{children:"Associative arrays"}),' are like labeled drawers - you look for "socks" or "shirts" not drawer numbers. Remember: ',e.jsx("code",{children:"declare -A"})," is your label maker for associative arrays. Without it, bash thinks you're still using lockers!"]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Classroom Exercise"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Have students create both array types for the same data (student records). Compare accessing elements by index vs by key. Show how associative arrays make code more readable."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm",children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Professional Insight"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"In production scripts, use arrays to avoid temporary files. Process command output directly into arrays instead of writing to disk. For configuration, associative arrays are much cleaner than multiple separate variables."})]})]})]})]})})})]}),e.jsx("style",{jsx:!0,children:`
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
            `})]}),q=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),$=`#!/bin/bash
# String Length Examples
# Topic 7: String Manipulation

echo "=== STRING LENGTH EXAMPLES ==="
echo

# Example 1: Basic length calculation
name="Swadeep"
echo "Example 1: Basic length"
echo "Name: $name"
echo "Length: \${#name} characters"
echo

# Example 2: String with spaces
full_name="Swadeep Kumar"
echo "Example 2: String with spaces"
echo "Full Name: $full_name"
echo "Length (unquoted): \${#full_name} characters"
echo "Length (quoted): \${#\\"$full_name\\"} characters"
echo

# Example 3: Empty string
empty_string=""
echo "Example 3: Empty string"
echo "Empty string length: \${#empty_string}"
echo

# Example 4: Special characters
special="Hello@2024#Barrackpore"
echo "Example 4: String with special characters"
echo "String: $special"
echo "Length: \${#special}"
echo

# Example 5: Multi-line string (using variable)
address="123 Main Street
Barrackpore
Kolkata 700120"
echo "Example 5: Multi-line string length"
echo "Address:"
echo "$address"
echo "Length (first line only): \${#address}"
echo "Note: Newlines count as single character"
echo

# Example 6: Practical use - validation
validate_password() {
    local password="$1"
    local min_length=8
    
    if [ \${#password} -lt $min_length ]; then
        echo "Password too short! Minimum $min_length characters required."
    else
        echo "Password length OK."
    fi
}

echo "Example 6: Password validation"
validate_password "pass123"
validate_password "SecurePass@2024"`,w=`#!/bin/bash
# Substring Extraction Examples
# Topic 7: String Manipulation

echo "=== SUBSTRING EXTRACTION EXAMPLES ==="
echo

# Example 1: Extract from position to end
text="Hello from Ichapur"
echo "Example 1: Extract from position 6 to end"
echo "Original: $text"
echo "Substring: \${text:6}"
echo

# Example 2: Extract with specific length
echo "Example 2: Extract 4 characters from position 7"
echo "Original: $text"
echo "Substring: \${text:7:4}"
echo

# Example 3: Extract last characters (using negative position)
filename="assignment_final_v2.pdf"
echo "Example 3: Extract file extension"
echo "Filename: $filename"
extension="\${filename: -3}"  # Note: space before negative
echo "Extension: $extension"
echo

# Example 4: Extract middle portion
student_id="S2023001_CS101_A+"
echo "Example 4: Extract course code"
echo "Student ID: $student_id"
course_code="\${student_id:8:5}"
echo "Course Code: $course_code"
echo

# Example 5: Extract using variable positions
path="/home/tuhina/documents/report_2024.txt"
echo "Example 5: Extract filename without extension"
echo "Path: $path"

# Find last slash position (simulated)
filename_with_ext="\${path##*/}"
echo "Filename with ext: $filename_with_ext"

# Extract without extension
filename_no_ext="\${filename_with_ext%.*}"
echo "Filename without ext: $filename_no_ext"
echo

# Example 6: Practical - Extract date components
date_string="2024-12-15"
echo "Example 6: Extract date components"
echo "Date: $date_string"
year="\${date_string:0:4}"
month="\${date_string:5:2}"
day="\${date_string:8:2}"
echo "Year: $year, Month: $month, Day: $day"`,_=`#!/bin/bash
# String Replacement Examples
# Topic 7: String Manipulation

echo "=== STRING REPLACEMENT EXAMPLES ==="
echo

# Example 1: Replace first occurrence
text="The quick brown fox jumps over the lazy dog"
echo "Example 1: Replace first 'the' with 'a'"
echo "Original: $text"
echo "Modified: \${text/the/a}"
echo

# Example 2: Replace all occurrences
echo "Example 2: Replace all spaces with underscores"
echo "Original: $text"
echo "Modified: \${text// /_}"
echo

# Example 3: Replace at beginning only (prefix)
filename="backup_2024_12_15.tar.gz"
echo "Example 3: Replace 'backup' with 'archive' at beginning"
echo "Original: $filename"
echo "Modified: \${filename/#backup/archive}"
echo

# Example 4: Replace at end only (suffix)
echo "Example 4: Replace '.gz' with '.zip' at end"
echo "Original: $filename"
echo "Modified: \${filename/%.gz/.zip}"
echo

# Example 5: Practical - Sanitize filename
bad_filename="My Document (Final Version).pdf"
echo "Example 5: Sanitize filename"
echo "Original: $bad_filename"

# Remove spaces
sanitized="\${bad_filename// /_}"
# Remove parentheses
sanitized="\${sanitized//[()]/}"
# Convert to lowercase
sanitized="\${sanitized,,}"

echo "Sanitized: $sanitized"
echo

# Example 6: Replace with pattern
log_entry="ERROR: Connection timeout at 192.168.1.100"
echo "Example 6: Mask IP addresses"
echo "Original: $log_entry"

# Simple IP masking (for demonstration)
masked="\${log_entry//[0-9]/X}"
echo "Masked: $masked"
echo

# Example 7: Multiple replacements in sequence
message="Hello WORLD! Today is 2024-12-15"
echo "Example 7: Multiple transformations"
echo "Original: $message"

# Convert to lowercase
step1="\${message,,}"
# Replace spaces with hyphens
step2="\${step1// /-}"
# Remove punctuation
step3="\${step2//[!]/}"

echo "Step 1 (lowercase): $step1"
echo "Step 2 (hyphens): $step2"
echo "Step 3 (no punctuation): $step3"`,A=`#!/bin/bash
# Regex Pattern Matching Examples
# Topic 7: String Manipulation

echo "=== REGEX PATTERN MATCHING EXAMPLES ==="
echo

# Example 1: Simple pattern matching
email="abhronila@shyamnagar-college.edu.in"
echo "Example 1: Validate email format"
echo "Email: $email"

if [[ $email =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$ ]]; then
    echo "✓ Valid email format"
    
    # Extract domain using BASH_REMATCH
    echo "Domain: \${BASH_REMATCH[0]##*@}"
else
    echo "✗ Invalid email format"
fi
echo

# Example 2: Extract specific patterns
log_line="2024-12-15 14:30:25 [INFO] User 'debangshu' logged in from 192.168.1.50"
echo "Example 2: Parse log entry"
echo "Log line: $log_line"

if [[ $log_line =~ ([0-9]{4}-[0-9]{2}-[0-9]{2})\\ ([0-9]{2}:[0-9]{2}:[0-9]{2})\\ \\[(INFO|WARN|ERROR)\\] ]]; then
    echo "✓ Pattern matched"
    echo "Date: \${BASH_REMATCH[1]}"
    echo "Time: \${BASH_REMATCH[2]}"
    echo "Level: \${BASH_REMATCH[3]}"
fi

# Extract username
if [[ $log_line =~ \\'([A-Za-z]+)\\' ]]; then
    echo "Username: \${BASH_REMATCH[1]}"
fi

# Extract IP address
if [[ $log_line =~ ([0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}) ]]; then
    echo "IP Address: \${BASH_REMATCH[1]}"
fi
echo

# Example 3: Phone number validation
phone_numbers=("+91 98765 43210" "9876543210" "033 1234 5678" "12345" "abcd")
echo "Example 3: Phone number validation"

for phone in "\${phone_numbers[@]}"; do
    echo -n "Testing '$phone': "
    
    if [[ $phone =~ ^(\\+91[[:space:]])?[0-9]{10}$ ]] || \\
       [[ $phone =~ ^[0-9]{3}[[:space:]][0-9]{4}[[:space:]][0-9]{4}$ ]]; then
        echo "✓ Valid phone number"
    else
        echo "✗ Invalid phone number"
    fi
done
echo

# Example 4: URL parsing
url="https://www.naihati-college.edu.in:8080/department/cs/index.html"
echo "Example 4: Parse URL components"
echo "URL: $url"

if [[ $url =~ ^(https?)://([^:/]+)(:([0-9]+))?(/.*)$ ]]; then
    echo "Protocol: \${BASH_REMATCH[1]}"
    echo "Domain: \${BASH_REMATCH[2]}"
    echo "Port: \${BASH_REMATCH[4]:-80 (default)}"
    echo "Path: \${BASH_REMATCH[5]}"
fi
echo

# Example 5: File extension check
filename="report_final_v2.pdf"
echo "Example 5: Check file extension"
echo "Filename: $filename"

if [[ $filename =~ \\.(pdf|txt|docx?)$ ]]; then
    echo "✓ Supported document format"
    echo "Extension: \${BASH_REMATCH[1]}"
else
    echo "✗ Unsupported file format"
fi`,S=`#!/bin/bash
# Complete Practical Example
# Topic 7: String Manipulation - All operations combined

echo "=== COMPREHENSIVE PRACTICAL EXAMPLE ==="
echo "Scenario: Student Record Processing System"
echo

# Sample student records (simulating a database)
records=(
    "S2023001|Swadeep Kumar|swadeep@college.edu|9876543210|CS101|A+"
    "S2023002|Tuhina Das|tuhina_das@shyamnagar.edu|8765432109|MA202|B"
    "S2023003|Abhronila Sen|abroni.sen@naihati.edu.in|7654321098|PH303|A"
    "S2023004|Debangshu Roy|deban.roy@ichapur.ac.in|9012345678|CS101|A-"
    "S2023055|John Smith|john@test|12345|EE404|C"  # Invalid records
)

echo "Processing \${#records[@]} student records..."
echo

valid_count=0
invalid_count=0

for record in "\${records[@]}"; do
    echo "--- Processing Record ---"
    
    # Split record into components
    IFS='|' read -r student_id full_name email phone course grade <<< "$record"
    
    echo "Raw Data:"
    echo "  ID: $student_id"
    echo "  Name: $full_name"
    echo "  Email: $email"
    echo "  Phone: $phone"
    echo "  Course: $course"
    echo "  Grade: $grade"
    
    # ========== STRING VALIDATION & TRANSFORMATION ==========
    
    # 1. Validate Student ID format: S followed by 7 digits
    if [[ ! $student_id =~ ^S[0-9]{7}$ ]]; then
        echo "  ❌ Invalid Student ID format"
        ((invalid_count++))
        continue
    fi
    
    # 2. Extract year from student ID (positions 1-4)
    year="\${student_id:1:4}"
    echo "  📅 Admission Year: $year"
    
    # 3. Format name: Convert to "Last, First" format
    if [[ $full_name =~ ^([A-Za-z]+)[[:space:]]([A-Za-z]+)$ ]]; then
        first_name="\${BASH_REMATCH[1]}"
        last_name="\${BASH_REMATCH[2]}"
        formatted_name="$last_name, $first_name"
        echo "  👤 Formatted Name: $formatted_name"
    else
        echo "  ⚠️  Name format unusual: $full_name"
        formatted_name="$full_name"
    fi
    
    # 4. Validate and extract email domain
    if [[ $email =~ ^[A-Za-z0-9._%+-]+@([A-Za-z0-9.-]+\\.[A-Za-z]{2,})$ ]]; then
        domain="\${BASH_REMATCH[1]}"
        echo "  📧 Valid email | Domain: $domain"
        
        # Create username from email (part before @)
        username="\${email%@*}"
        echo "  👤 Username: $username"
    else
        echo "  ❌ Invalid email format"
        ((invalid_count++))
        continue
    fi
    
    # 5. Standardize phone number format
    # Remove all non-digits
    clean_phone="\${phone//[^0-9]/}"
    
    # Check if it's a valid 10-digit number
    if [[ \${#clean_phone} -eq 10 ]]; then
        # Format as +91 XXXXX XXXXX
        formatted_phone="+91 \${clean_phone:0:5} \${clean_phone:5:5}"
        echo "  📱 Formatted Phone: $formatted_phone"
    else
        echo "  ❌ Invalid phone number (must be 10 digits)"
        ((invalid_count++))
        continue
    fi
    
    # 6. Course code validation and expansion
    case $course in
        CS101)
            course_name="Computer Science Fundamentals"
            ;;
        MA202)
            course_name="Advanced Mathematics"
            ;;
        PH303)
            course_name="Modern Physics"
            ;;
        EE404)
            course_name="Electrical Engineering"
            ;;
        *)
            course_name="Unknown Course"
            ;;
    esac
    echo "  📚 Course: $course ($course_name)"
    
    # 7. Grade validation
    valid_grades=("A+" "A" "A-" "B+" "B" "B-" "C+" "C" "C-" "D" "F")
    if [[ " \${valid_grades[*]} " =~ " $grade " ]]; then
        echo "  🎓 Valid Grade: $grade"
        
        # Calculate grade points
        case $grade in
            "A+") points=4.0 ;;
            "A")  points=3.8 ;;
            "A-") points=3.6 ;;
            "B+") points=3.3 ;;
            "B")  points=3.0 ;;
            "B-") points=2.7 ;;
            "C+") points=2.3 ;;
            "C")  points=2.0 ;;
            "C-") points=1.7 ;;
            "D")  points=1.0 ;;
            "F")  points=0.0 ;;
        esac
        echo "  ⭐ Grade Points: $points"
    else
        echo "  ❌ Invalid grade"
        ((invalid_count++))
        continue
    fi
    
    # 8. Generate student summary
    summary="Student: $formatted_name | ID: $student_id | Course: $course_name | Grade: $grade"
    
    # Truncate if too long (max 80 chars)
    if [ \${#summary} -gt 80 ]; then
        summary="\${summary:0:77}..."
    fi
    echo "  📋 Summary: $summary"
    
    # 9. Generate filename for student report
    # Remove special characters from name for filename
    safe_name="\${formatted_name//[^A-Za-z0-9, ]/_}"
    safe_name="\${safe_name//, /_}"
    safe_name="\${safe_name// /_}"
    
    filename="report_\${student_id}_\${safe_name}.txt"
    echo "  💾 Report File: $filename"
    
    ((valid_count++))
    echo
done

# ========== FINAL REPORT ==========
echo "=== PROCESSING COMPLETE ==="
echo
echo "📊 Summary Statistics:"
echo "  Total Records Processed: \${#records[@]}"
echo "  ✅ Valid Records: $valid_count"
echo "  ❌ Invalid Records: $invalid_count"
echo "  📈 Success Rate: $(( (valid_count * 100) / \${#records[@]} ))%"
echo

# Additional analysis
echo "📈 Additional Analysis:"
echo -n "  📅 Students by admission year: "
for year in 2023 2024 2025; do
    count=0
    for record in "\${records[@]}"; do
        if [[ $record =~ ^S\${year}[0-9]{3} ]]; then
            ((count++))
        fi
    done
    [ $count -gt 0 ] && echo -n "$year: $count | "
done
echo

# Extract all domains from emails
echo -n "  🌐 Email domains found: "
declare -A domains
for record in "\${records[@]}"; do
    if [[ $record =~ @([A-Za-z0-9.-]+\\.[A-Za-z]{2,}) ]]; then
        domain="\${BASH_REMATCH[1]}"
        ((domains[$domain]++))
    fi
done

for domain in "\${!domains[@]}"; do
    echo -n "$domain (\${domains[$domain]}) | "
done
echo
echo
echo "🎯 This example demonstrates real-world application of:"
echo "   • String length validation"
echo "   • Substring extraction"
echo "   • Pattern replacement"
echo "   • Regular expression matching"
echo "   • Data transformation and formatting"`;function E(){const[s,l]=d.useState("overview");return d.useEffect(()=>{const n=new IntersectionObserver(a=>{a.forEach(i=>{i.isIntersecting&&(i.target.classList.add("animate-[slideUp_0.6s_ease-out_forwards]"),i.target.classList.remove("opacity-0"))})},{threshold:.1});return document.querySelectorAll(".section-reveal").forEach(a=>n.observe(a)),()=>n.disconnect()},[s]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6 transition-colors duration-300",children:[e.jsx("style",{children:`
          @keyframes slideUp {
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
          @keyframes svgFlow {
            0% { stroke-dashoffset: 100; }
            100% { stroke-dashoffset: 0; }
          }
        `}),e.jsx("header",{className:"section-reveal max-w-6xl mx-auto mb-12 opacity-0",children:e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-6",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("span",{className:"inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold mb-4 animate-pulse",children:"Topic 7"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"String Manipulation in Bash"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed",children:"Master the art of manipulating text in shell scripts: calculating length, extracting substrings, performing replacements, and pattern matching with regular expressions."})]}),e.jsx("div",{className:"w-full md:w-1/3",children:e.jsxs("svg",{viewBox:"0 0 400 200",className:"w-full h-48",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"textGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",style:{stopColor:"#3b82f6",stopOpacity:1}}),e.jsx("stop",{offset:"100%",style:{stopColor:"#8b5cf6",stopOpacity:1}})]})}),e.jsx("rect",{x:"20",y:"80",width:"360",height:"40",rx:"8",fill:"none",stroke:"url(#textGradient)",strokeWidth:"3",className:"stroke-dasharray-100 stroke-dashoffset-100 animate-[svgFlow_2s_ease-in-out_forwards]"}),e.jsx("rect",{x:"80",y:"85",width:"120",height:"30",rx:"4",fill:"#3b82f6",fillOpacity:"0.2",stroke:"#3b82f6",strokeWidth:"2",className:"hover:fill-opacity-40 transition-all duration-300",children:e.jsx("animate",{attributeName:"x",values:"80;100;80",dur:"4s",repeatCount:"indefinite"})}),e.jsx("text",{x:"200",y:"50",textAnchor:"middle",className:"text-2xl font-bold fill-gray-800 dark:fill-gray-200",children:"Hello, Swadeep!"}),e.jsx("line",{x1:"20",y1:"130",x2:"380",y2:"130",stroke:"#10b981",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("text",{x:"200",y:"150",textAnchor:"middle",className:"fill-emerald-600 dark:fill-emerald-400 font-semibold",children:"Length: 14"})]})})]})})}),e.jsx("nav",{className:"section-reveal max-w-6xl mx-auto mb-8 opacity-0",children:e.jsx("div",{className:"flex flex-wrap gap-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl",children:["overview","length","substring","replace","regex","practical","mistakes","best-practices"].map(n=>e.jsx("button",{onClick:()=>l(n),className:m("px-4 py-2 rounded-lg font-medium transition-all duration-300",s===n?"bg-white dark:bg-gray-700 shadow-md text-blue-600 dark:text-blue-400":"hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"),children:n.split("-").map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join(" ")},n))})}),e.jsxs("main",{className:"max-w-6xl mx-auto",children:[s==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-blue-100 dark:bg-blue-900 rounded-lg",children:"📝"}),"What is String Manipulation?"]}),e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["String manipulation refers to the process of ",e.jsx("span",{className:"font-semibold text-blue-600 dark:text-blue-400",children:"analyzing, modifying, and extracting information"})," from text data. In shell scripting, strings are sequences of characters that can represent filenames, paths, user input, configuration data, or any textual information."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-blue-700 dark:text-blue-300",children:"Common Use Cases"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:"Parsing log files from Naihati server"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:"Validating user input (Tuhina's registration form)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:"Transforming file names in bulk"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:"Extracting specific data from CSV files"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-6 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"Key Operations"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500 mt-1",children:"🔤"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Length:"})," Count characters in a string"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500 mt-1",children:"✂️"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Substring:"})," Extract portions of text"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500 mt-1",children:"🔄"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Replace:"})," Find and replace patterns"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-purple-500 mt-1",children:"🔍"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Regex:"})," Advanced pattern matching"]})]})]})]})]})]})]})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-200",children:e.jsxs("div",{className:"bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black rounded-2xl p-8 shadow-2xl",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-white text-center",children:"String Manipulation Journey"}),e.jsx("div",{className:"relative",children:e.jsxs("svg",{viewBox:"0 0 800 200",className:"w-full h-48",children:[e.jsx("path",{d:"M50,100 C150,100 250,50 350,100 S550,150 650,100",fill:"none",stroke:"url(#gradient)",strokeWidth:"4",strokeDasharray:"10,5",className:"stroke-dasharray-100 stroke-dashoffset-100 animate-[svgFlow_3s_ease-in-out_forwards]"}),[{x:50,y:100,text:"Input",color:"#3b82f6"},{x:200,y:50,text:"Length",color:"#10b981"},{x:350,y:100,text:"Substring",color:"#f59e0b"},{x:500,y:150,text:"Replace",color:"#ef4444"},{x:650,y:100,text:"Output",color:"#8b5cf6"}].map((n,a)=>e.jsxs("g",{children:[e.jsx("circle",{cx:n.x,cy:n.y,r:"20",fill:n.color,className:"hover:r-24 transition-all duration-300 cursor-pointer"}),e.jsx("text",{x:n.x,y:n.y+40,textAnchor:"middle",className:"fill-white text-sm font-semibold",children:n.text})]},a))]})})]})})]}),s==="length"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-green-100 dark:bg-green-900 rounded-lg",children:"📏"}),"Finding String Length"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-emerald-700 dark:text-emerald-300",children:"Syntax & Prototype"}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-6 rounded-xl mb-6",children:[e.jsx("code",{className:"text-lg text-gray-700 dark:text-gray-300 font-mono",children:"${#variable_name}"}),e.jsxs("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:["The ",e.jsx("span",{className:"font-semibold",children:"#"})," operator returns the number of characters in the string value of the variable."]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Purpose & Usage"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"1"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Input Validation:"})," Check if user input meets length requirements"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"2"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Data Truncation:"})," Ensure strings fit within database fields"]})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 text-sm",children:"3"})}),e.jsxs("span",{children:[e.jsx("strong",{children:"Progress Indicators:"})," Calculate percentage completion"]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-6 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-emerald-700 dark:text-emerald-300",children:"Real-world Example"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["When ",e.jsx("span",{className:"font-semibold",children:"Swadeep"})," submits his assignment filename, we need to check if it follows the naming convention: ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"studentID_assignment.ext"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{children:"Filename:"}),e.jsx("span",{className:"font-mono",children:"S2023001_bash_assignment.pdf"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{children:"Length:"}),e.jsx("span",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:"30 characters"})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:$,title:"String Length Examples",highlightLines:[4,7,10,14,17]})})]})})}),s==="substring"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-amber-100 dark:bg-amber-900 rounded-lg",children:"✂️"}),"Substring Extraction"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-amber-700 dark:text-amber-300",children:"Syntax Variations"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsxs("h4",{className:"font-mono text-lg mb-2",children:["$","${string:position}"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Extract from position to end"}),e.jsx("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-2",children:"Position starts at 0"})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsxs("h4",{className:"font-mono text-lg mb-2",children:["$","${string:position:length}"]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Extract specific number of characters"}),e.jsx("p",{className:"text-sm text-amber-600 dark:text-amber-400 mt-2",children:"Control exact substring size"})]})]})]}),e.jsxs("div",{className:"mb-8 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 p-6 rounded-xl",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-amber-800 dark:text-amber-300",children:"Visual Demonstration"}),e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"inline-block bg-gray-100 dark:bg-gray-900 p-4 rounded-lg",children:[e.jsx("div",{className:"flex items-center justify-center gap-1 mb-4",children:"Hello, Abhronila!".split("").map((n,a)=>e.jsx("div",{className:"w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-gray-800 font-mono",children:n},a))}),e.jsx("div",{className:"flex items-center gap-4",children:e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("div",{children:"Positions:"}),e.jsx("div",{className:"flex gap-1 mt-1",children:Array.from({length:16}).map((n,a)=>e.jsx("div",{className:"w-8 text-center",children:a},a))})]})})]})})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:w,title:"Substring Extraction Examples",highlightLines:[5,8,11,14,19]})})]})})}),s==="replace"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-red-100 dark:bg-red-900 rounded-lg",children:"🔄"}),"String Replacement"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-6 text-red-700 dark:text-red-300",children:"Replacement Patterns"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[{pattern:"${string/pattern/replacement}",desc:"First occurrence",type:"single"},{pattern:"${string//pattern/replacement}",desc:"All occurrences",type:"global"},{pattern:"${string/#pattern/replacement}",desc:"Start of string",type:"prefix"},{pattern:"${string/%pattern/replacement}",desc:"End of string",type:"suffix"}].map((n,a)=>e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-800 hover:scale-105 transition-transform duration-300",children:[e.jsx("code",{className:"font-mono text-sm block mb-2 text-red-700 dark:text-red-300",children:n.pattern}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:n.desc}),e.jsx("span",{className:"inline-block mt-2 px-2 py-1 text-xs bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 rounded-full",children:n.type})]},a))})]}),e.jsxs("div",{className:"mb-8 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 p-6 rounded-xl",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-red-800 dark:text-red-300",children:"Real Scenario: File Renaming"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:[e.jsx("span",{className:"font-semibold",children:"Debangshu"})," has uploaded photos from his trip to Barrackpore, but they have spaces in filenames which cause issues in scripts:"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-4 p-3 bg-white dark:bg-gray-900 rounded-lg",children:[e.jsx("span",{className:"text-red-500",children:"Before:"}),e.jsx("code",{className:"flex-1 font-mono",children:"IMG_2024 Barrackpore Trip.jpg"})]}),e.jsxs("div",{className:"flex items-center gap-4 p-3 bg-white dark:bg-gray-900 rounded-lg",children:[e.jsx("span",{className:"text-green-500",children:"After:"}),e.jsx("code",{className:"flex-1 font-mono",children:"IMG_2024_Barrackpore_Trip.jpg"})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:_,title:"String Replacement Examples",highlightLines:[5,9,13,17,21]})})]})})}),s==="regex"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-purple-100 dark:bg-purple-900 rounded-lg",children:"🔍"}),"Regular Expression Matching"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-purple-700 dark:text-purple-300",children:"Regex Operator: =~"}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-6 rounded-xl mb-6",children:[e.jsx("code",{className:"text-lg text-gray-700 dark:text-gray-300 font-mono",children:"[[ $string =~ pattern ]]"}),e.jsxs("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:["The ",e.jsx("span",{className:"font-semibold",children:"=~"})," operator is used within double brackets for pattern matching. Captured groups are stored in the ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"BASH_REMATCH"})," array."]})]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300",children:"Common Patterns"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{pattern:"^[A-Za-z]+$",desc:"Only letters"},{pattern:"^[0-9]{10}$",desc:"10-digit number (mobile)"},{pattern:"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",desc:"Email validation"},{pattern:"^\\+?[0-9\\s-]{10,}$",desc:"Phone numbers"},{pattern:"^\\d{2}-\\d{2}-\\d{4}$",desc:"Date format (DD-MM-YYYY)"},{pattern:"^[A-Z]{3}[0-9]{3}$",desc:"Vehicle registration"}].map((n,a)=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-400 transition-colors duration-300",children:[e.jsx("code",{className:"font-mono text-sm text-purple-600 dark:text-purple-400",children:n.pattern}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:n.desc})]},a))})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:A,title:"Regex Pattern Matching Examples",highlightLines:[5,9,14,19,24]})})]})})}),s==="practical"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg",children:"🚀"}),"Practical Applications"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-blue-700 dark:text-blue-300",children:"📊 Log File Analysis"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["Analyzing web server logs from ",e.jsx("span",{className:"font-semibold",children:"Shyamnagar College"})," to extract:"]}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsx("span",{children:"IP addresses of visitors"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsx("span",{children:"Requested URLs"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsx("span",{children:"Response status codes"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsx("span",{children:"Browser user agents"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-green-700 dark:text-green-300",children:"👨‍🎓 Student Data Processing"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Processing Ichapur University student records:"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),e.jsx("span",{children:"Extract roll numbers from IDs"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),e.jsx("span",{children:"Format names consistently"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),e.jsx("span",{children:"Validate email patterns"})]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),e.jsx("span",{children:"Generate username from names"})]})]})]})]}),e.jsx("div",{className:"mt-8",children:e.jsx(o,{fileModule:S,title:"Complete Practical Example",highlightLines:[7,12,17,22,27,32]})})]})})}),s==="mistakes"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 rounded-2xl p-8 shadow-lg border border-rose-200 dark:border-rose-800",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-rose-800 dark:text-rose-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-rose-100 dark:bg-rose-900 rounded-lg",children:"⚠️"}),"Common Pitfalls & Mistakes"]}),e.jsx("div",{className:"space-y-6",children:[{title:"Off-by-One Errors in Substring",description:"Forgetting that Bash substring positions start at 0, not 1",example:"Getting 'ello' instead of 'Hello' when using ${string:1:4}",fix:"Remember: position 0 = first character"},{title:"Unquoted Variables with Spaces",description:"Not quoting variables leads to word splitting",example:"name='Swadeep Kumar'; echo ${#name} vs echo ${#\"$name\"}",fix:'Always quote variables: ${#"$variable"}'},{title:"Regex Special Characters Not Escaped",description:"Forgetting to escape dots, stars, or other regex metacharacters",example:"Matching 'file.txt' with 'file.txt' instead of 'file\\.txt'",fix:"Use double backslashes: 'file\\.txt'"},{title:"Assuming Case-Insensitive Matching",description:"Bash regex is case-sensitive by default",example:"'Hello' =~ 'hello' returns false",fix:"Use [[ ${string,,} =~ ${pattern,,} ]] or shopt -s nocasematch"},{title:"Ignoring Empty Strings",description:"Not handling empty strings can cause unexpected behavior",example:"${empty:0:3} returns empty without error",fix:'Check if string is empty first: [[ -n "$string" ]]'}].map((n,a)=>e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-rose-300 dark:border-rose-700 hover:border-rose-500 transition-colors duration-300",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900 flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-rose-600 dark:text-rose-400 font-bold",children:a+1})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2 text-rose-700 dark:text-rose-300",children:n.title}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:n.description}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-sm font-semibold text-rose-600 dark:text-rose-400",children:"Example:"}),e.jsx("code",{className:"block mt-1 font-mono text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:n.example})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:"Fix:"}),e.jsx("code",{className:"block mt-1 font-mono text-sm bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded",children:n.fix})]})]})]})]})},a))})]})})}),s==="best-practices"&&e.jsxs("div",{className:"space-y-8",children:[e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-8 shadow-lg border border-emerald-200 dark:border-emerald-800",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-800 dark:text-emerald-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg",children:"✅"}),"Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"🛡️ Defensive Coding"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Always quote variables: ",e.jsxs("code",{children:["$",'"$variable"']})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Use parameter expansion defaults: ",e.jsxs("code",{children:["$","${var:-default}"]})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Validate input before processing"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"🔍 Pattern Clarity"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Comment complex regex patterns"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Use named groups when possible"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Test patterns with sample data first"})]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"⚡ Performance"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Use built-in expansion over external commands"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Avoid regex for simple patterns"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Store repeated operations in variables"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"📚 Readability"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Use descriptive variable names"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Break complex operations into steps"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Add comments explaining non-obvious logic"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-white dark:bg-gray-900 p-6 rounded-xl border border-blue-300 dark:border-blue-700",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-blue-700 dark:text-blue-300",children:"🧠 What to Remember"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:["Length: ${#string}","Substring: ${string:start:length}","Replace: ${string/pattern/replacement}","Regex: [[ $string =~ pattern ]]","Position starts at 0","Quote variables always"].map((n,a)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 text-sm",children:a+1})}),e.jsx("code",{className:"font-mono text-blue-700 dark:text-blue-300",children:n})]},a))})]})]})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-300",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-6",children:[e.jsx("div",{className:"w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center flex-shrink-0 shadow-lg",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-2xl font-bold mb-4 text-white",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-blue-100 leading-relaxed",children:[e.jsx("strong",{children:"String manipulation is fundamental"})," to effective shell scripting. When working with students like ",e.jsx("span",{className:"font-semibold",children:"Tuhina"})," or ",e.jsx("span",{className:"font-semibold",children:"Abhronila"}),", I emphasize understanding the ",e.jsx("span",{className:"text-yellow-300",children:"difference between pattern matching and literal string operations"}),"."]}),e.jsxs("p",{className:"text-blue-100 leading-relaxed",children:[e.jsx("strong",{children:"Tip:"})," Always test your string operations with edge cases - empty strings, strings with special characters, and strings containing spaces. This practice will save you hours of debugging."]}),e.jsxs("p",{className:"text-blue-100 leading-relaxed",children:[e.jsx("strong",{children:"Remember:"})," The ",e.jsx("code",{className:"bg-blue-800 px-2 py-1 rounded",children:"BASH_REMATCH"})," array is your best friend for regex. Capture groups make complex pattern extraction trivial."]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-blue-700",children:e.jsxs("div",{className:"flex flex-wrap gap-4 text-sm",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-blue-300",children:"Teacher:"}),e.jsx("span",{className:"ml-2 text-white font-semibold",children:"Sukanta Hui"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-blue-300",children:"Experience:"}),e.jsx("span",{className:"ml-2 text-white",children:"27 years"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-blue-300",children:"Skills:"}),e.jsx("span",{className:"ml-2 text-white",children:"Programming, Shell Scripting, System Administration"})]})]})})]})]})]})})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-600",children:e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8 border border-amber-300 dark:border-amber-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-amber-800 dark:text-amber-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-amber-100 dark:bg-amber-900 rounded-lg",children:"💡"}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you try to extract a substring that starts beyond the string's length? Does it return an empty string or an error?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing:"})," The global replace pattern ",e.jsxs("code",{children:["$","${string//pattern/replacement}"]}),"to a single replace. How does it affect the output when multiple matches exist?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," How would you handle a situation where you need to extract the domain name from ",e.jsx("span",{className:"font-semibold",children:"Swadeep's email"}),": ",e.jsx("code",{children:"swadeep@shyamnagar-college.edu.in"}),"?"]})]})]})})]}),e.jsx("footer",{className:"section-reveal max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700 opacity-0",children:e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-center gap-6",children:[e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Topic 7: String Manipulation • Shell Scripting Mastery"}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("button",{onClick:()=>l("overview"),className:"px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl",children:"Review Concepts"}),e.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"px-6 py-3 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-300",children:"Back to Top ↑"})]})]})})]})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),C=`#!/bin/bash
# Basic READ Command Examples
# Topic 8: Reading User Input

echo "=== BASIC READ COMMAND EXAMPLES ==="
echo

# Example 1: Simple read (waiting for Enter)
echo "Example 1: Simple read"
echo -n "What is your name? "
read username
echo "Hello, $username!"
echo

# Example 2: Read with prompt (-p option)
echo "Example 2: Using -p for inline prompt"
read -p "Where are you from? (e.g., Barrackpore, Naihati): " location
echo "Nice! $location is a beautiful place."
echo

# Example 3: Reading multiple variables
echo "Example 3: Reading multiple values at once"
read -p "Enter your full name (First Last): " first last
echo "First name: $first"
echo "Last name: $last"
echo

# Example 4: Silent input for passwords (-s option)
echo "Example 4: Silent mode for passwords"
read -sp "Enter your password (won't show): " password
echo -e "\\nPassword accepted! (Length: \${#password} characters)"
echo

# Example 5: Reading into an array (-a option)
echo "Example 5: Reading into an array"
echo "Enter your top 3 favorite subjects (separated by spaces):"
read -a subjects
echo "Your subjects:"
for i in "\${!subjects[@]}"; do
    echo "  $((i+1)). \${subjects[i]}"
done
echo

# Example 6: Reading with timeout (-t option)
echo "Example 6: Timeout after 5 seconds"
read -t 5 -p "Quick! Enter your favorite color: " color
if [ -z "$color" ]; then
    echo "Too slow! Timeout reached."
else
    echo "You chose: $color"
fi
echo

# Example 7: Reading exactly N characters (-n option)
echo "Example 7: Reading exactly 1 character (no Enter needed)"
read -n 1 -p "Continue? (y/n): " choice
echo -e "\\nYou chose: $choice"
echo

# Example 8: Reading with default value
echo "Example 8: Read with default value"
read -p "Enter editor [vim]: " editor
editor="\${editor:-vim}"  # Default to vim if empty
echo "Using editor: $editor"`,M=`#!/bin/bash
# Advanced READ Options
# Topic 8: Reading User Input

echo "=== ADVANCED READ OPTIONS ==="
echo

# Example 1: Raw input mode (-r) - preserves backslashes
echo "Example 1: Raw mode vs Normal mode"
echo "Enter a path with backslashes: C:\\\\Users\\\\Tuhina\\\\Documents"
echo -n "Normal read: "
read normal_path
echo "You entered: $normal_path"
echo -n "Raw read (-r): "
read -r raw_path
echo "You entered: $raw_path"
echo "Notice the difference in backslash handling!"
echo

# Example 2: Reading with delimiter
echo "Example 2: Custom delimiter"
IFS=: read -p "Enter name:age:city (separated by :): " name age city
echo "Name: $name, Age: $age, City: $city"
echo

# Example 3: Reading with validation loop
echo "Example 3: Input validation loop"
while true; do
    read -p "Enter a number between 1 and 10: " number
    
    # Check if it's a number
    if ! [[ "$number" =~ ^[0-9]+$ ]]; then
        echo "Error: Please enter a valid number"
        continue
    fi
    
    # Check range
    if [ "$number" -lt 1 ] || [ "$number" -gt 10 ]; then
        echo "Error: Number must be between 1 and 10"
        continue
    fi
    
    echo "Valid number entered: $number"
    break
done
echo

# Example 4: Reading file paths with validation
echo "Example 4: File path validation"
read -p "Enter a filename to check: " filename
if [ -f "$filename" ]; then
    echo "File exists: $filename"
    echo "Size: $(wc -c < "$filename") bytes"
else
    echo "File does not exist or is not a regular file"
fi
echo

# Example 5: Reading with line limit
echo "Example 5: Limiting input length"
read -n 20 -p "Enter a short message (max 20 chars): " message
echo -e "\\nYou entered: '$message'"
echo "Length: \${#message} characters"
echo

# Example 6: Reading with default and timeout
echo "Example 6: Combined options - timeout with default"
read -t 3 -p "Press Enter quickly or use default [3 seconds]: " response
response="\${response:-default_value}"
echo "Result: $response"
echo

# Example 7: Reading and processing immediately
echo "Example 7: Processing while reading"
echo "Enter numbers to sum (press Ctrl+D when done):"
sum=0
count=0
while read -p "Number: " num; do
    if [[ "$num" =~ ^[0-9]+$ ]]; then
        sum=$((sum + num))
        count=$((count + 1))
        echo "Current sum: $sum"
    else
        echo "Invalid number, skipping..."
    fi
done
echo "Final sum: $sum (from $count numbers)"`,I=`#!/bin/bash
# Positional Parameters Examples
# Topic 8: Reading User Input

echo "=== POSITIONAL PARAMETERS EXAMPLES ==="
echo

# Example 1: Basic positional parameters
echo "Example 1: Basic usage"
echo "Script name: $0"
echo "First argument: $1"
echo "Second argument: $2"
echo "Third argument: $3"
echo

# Example 2: Argument count
echo "Example 2: Argument count checking"
echo "Total arguments: $#"
echo "All arguments: $@"
echo

# Example 3: Looping through all arguments
echo "Example 3: Processing all arguments"
echo "Processing $# file(s):"
count=1
for file in "$@"; do
    echo "  $count. $file"
    count=$((count + 1))
done
echo

# Example 4: Using shift
echo "Example 4: Using shift to process arguments"
echo "Original arguments: $@"
echo "Processing first argument: $1"
shift  # Remove first argument
echo "After shift, remaining: $@"
echo "New first argument: $1"
echo

# Example 5: Default values
echo "Example 5: Default values for arguments"
input_file="\${1:-input.txt}"
output_file="\${2:-output.txt}"
echo "Input file: $input_file"
echo "Output file: $output_file"
echo

# Example 6: Argument validation
echo "Example 6: Argument validation"
if [ $# -lt 2 ]; then
    echo "Error: Insufficient arguments"
    echo "Usage: $0 source destination"
    echo "Example: $0 /home/tuhina /backup"
    exit 1
fi

source="$1"
destination="$2"

if [ ! -d "$source" ]; then
    echo "Error: Source directory '$source' not found"
    exit 1
fi

if [ ! -d "$destination" ]; then
    echo "Warning: Destination '$destination' doesn't exist, creating..."
    mkdir -p "$destination"
fi

echo "Backup from $source to $destination"
echo

# Example 7: Processing specific arguments
echo "Example 7: Named argument processing"
while [ $# -gt 0 ]; do
    case "$1" in
        -v|--verbose)
            verbose=1
            shift
            ;;
        -o|--output)
            output="$2"
            shift 2
            ;;
        *)
            # Assume it's a filename
            files+=("$1")
            shift
            ;;
    esac
done

echo "Verbose mode: \${verbose:-0}"
echo "Output file: \${output:-stdout}"
echo "Files to process: \${files[*]}"
echo

# Example 8: All special parameters
echo "Example 8: All special parameters"
echo "\\$0 (script): $0"
echo "\\$# (count): $#"
echo "\\$@ (all): $@"
echo "\\$* (all as one): $*"
echo "\\$$ (PID): $$"
echo "\\$? (exit code): $?"
echo

# Example 9: Practical file processing
echo "Example 9: Practical file processing example"
if [ $# -eq 0 ]; then
    echo "No files specified. Processing all .txt files in current directory..."
    files=(*.txt)
else
    files=("$@")
fi

echo "Processing \${#files[@]} file(s):"
for file in "\${files[@]}"; do
    if [ -f "$file" ]; then
        lines=$(wc -l < "$file")
        words=$(wc -w < "$file")
        echo "  $file: $lines lines, $words words"
    else
        echo "  Warning: $file not found"
    fi
done`,R=`#!/bin/bash
# Complete Practical Example: Student Grade Calculator
# Topic 8: Reading User Input

echo "=== STUDENT GRADE CALCULATOR ==="
echo

# Function to display usage
usage() {
    echo "Usage: $0 [OPTIONS]"
    echo "Calculate student grades and generate reports"
    echo
    echo "Options:"
    echo "  -h, --help          Show this help message"
    echo "  -s, --student NAME  Student name (required)"
    echo "  -m, --math SCORE    Math score (0-100)"
    echo "  -s, --science SCORE Science score (0-100)"
    echo "  -e, --english SCORE English score (0-100)"
    echo "  -i, --interactive   Use interactive mode"
    echo
    echo "Examples:"
    echo "  $0 -s Swadeep -m 85 -s 92 -e 78"
    echo "  $0 --interactive"
    echo "  $0 --help"
}

# Function to calculate grade
calculate_grade() {
    local score=$1
    if [ $score -ge 90 ]; then
        echo "A+"
    elif [ $score -ge 80 ]; then
        echo "A"
    elif [ $score -ge 70 ]; then
        echo "B+"
    elif [ $score -ge 60 ]; then
        echo "B"
    elif [ $score -ge 50 ]; then
        echo "C"
    elif [ $score -ge 40 ]; then
        echo "D"
    else
        echo "F"
    fi
}

# Function to generate report
generate_report() {
    local name="$1"
    local math=$2
    local science=$3
    local english=$4
    
    # Calculate grades
    math_grade=$(calculate_grade $math)
    science_grade=$(calculate_grade $science)
    english_grade=$(calculate_grade $english)
    
    # Calculate average
    average=$(( (math + science + english) / 3 ))
    overall_grade=$(calculate_grade $average)
    
    # Generate report
    echo
    echo "========================================"
    echo "        STUDENT GRADE REPORT"
    echo "========================================"
    echo "Student: $name"
    echo "Date: $(date '+%Y-%m-%d %H:%M:%S')"
    echo "----------------------------------------"
    echo "SUBJECT       SCORE     GRADE"
    echo "----------------------------------------"
    printf "Mathematics   %3d       %s\\n" $math "$math_grade"
    printf "Science       %3d       %s\\n" $science "$science_grade"
    printf "English       %3d       %s\\n" $english "$english_grade"
    echo "----------------------------------------"
    printf "AVERAGE       %3d       %s\\n" $average "$overall_grade"
    echo "========================================"
    echo
}

# Initialize variables
student_name=""
math_score=""
science_score=""
english_score=""
interactive_mode=0

# Parse command line arguments
while [ $# -gt 0 ]; do
    case "$1" in
        -h|--help)
            usage
            exit 0
            ;;
        -s|--student)
            student_name="$2"
            shift 2
            ;;
        -m|--math)
            math_score="$2"
            shift 2
            ;;
        --science)
            science_score="$2"
            shift 2
            ;;
        -e|--english)
            english_score="$2"
            shift 2
            ;;
        -i|--interactive)
            interactive_mode=1
            shift
            ;;
        *)
            echo "Error: Unknown option '$1'"
            usage
            exit 1
            ;;
    esac
done

# Interactive mode
if [ $interactive_mode -eq 1 ] || [ -z "$student_name" ]; then
    echo "=== INTERACTIVE MODE ==="
    echo
    
    # Get student name
    while [ -z "$student_name" ]; do
        read -p "Enter student name (e.g., Swadeep, Tuhina): " student_name
        if [ -z "$student_name" ]; then
            echo "Error: Student name cannot be empty"
        fi
    done
    
    # Get math score
    while true; do
        read -p "Enter math score (0-100): " math_score
        if [[ "$math_score" =~ ^[0-9]+$ ]] && [ "$math_score" -ge 0 ] && [ "$math_score" -le 100 ]; then
            break
        else
            echo "Error: Please enter a number between 0 and 100"
        fi
    done
    
    # Get science score
    while true; do
        read -p "Enter science score (0-100): " science_score
        if [[ "$science_score" =~ ^[0-9]+$ ]] && [ "$science_score" -ge 0 ] && [ "$science_score" -le 100 ]; then
            break
        else
            echo "Error: Please enter a number between 0 and 100"
        fi
    done
    
    # Get english score
    while true; do
        read -p "Enter english score (0-100): " english_score
        if [[ "$english_score" =~ ^[0-9]+$ ]] && [ "$english_score" -ge 0 ] && [ "$english_score" -le 100 ]; then
            break
        else
            echo "Error: Please enter a number between 0 and 100"
        fi
    done
fi

# Validate all inputs
if [ -z "$student_name" ] || [ -z "$math_score" ] || [ -z "$science_score" ] || [ -z "$english_score" ]; then
    echo "Error: Missing required information"
    echo
    usage
    exit 1
fi

# Generate report
generate_report "$student_name" "$math_score" "$science_score" "$english_score"

# Additional statistics
echo "Additional Statistics:"
echo "----------------------"

# Check if student passed all subjects
passed=0
if [ $math_score -ge 40 ]; then ((passed++)); fi
if [ $science_score -ge 40 ]; then ((passed++)); fi
if [ $english_score -ge 40 ]; then ((passed++)); fi

if [ $passed -eq 3 ]; then
    echo "✓ Passed all subjects"
elif [ $passed -eq 2 ]; then
    echo "⚠ Passed 2 out of 3 subjects"
elif [ $passed -eq 1 ]; then
    echo "⚠ Passed only 1 subject"
else
    echo "✗ Failed all subjects"
fi

# Subject with highest score
if [ $math_score -ge $science_score ] && [ $math_score -ge $english_score ]; then
    echo "✓ Strongest subject: Mathematics"
elif [ $science_score -ge $math_score ] && [ $science_score -ge $english_score ]; then
    echo "✓ Strongest subject: Science"
else
    echo "✓ Strongest subject: English"
fi

# Save to file
report_file="\${student_name// /_}_report_$(date +%Y%m%d).txt"
{
    generate_report "$student_name" "$math_score" "$science_score" "$english_score"
    echo "Additional Statistics:"
    echo "----------------------"
    if [ $passed -eq 3 ]; then
        echo "✓ Passed all subjects"
    elif [ $passed -eq 2 ]; then
        echo "⚠ Passed 2 out of 3 subjects"
    elif [ $passed -eq 1 ]; then
        echo "⚠ Passed only 1 subject"
    else
        echo "✗ Failed all subjects"
    fi
} > "$report_file"

echo
echo "Report saved to: $report_file"`,T=`#!/bin/bash
# Interactive Menu System
# Topic 8: Reading User Input

echo "=== STUDENT MANAGEMENT SYSTEM ==="
echo "Location: Shyamnagar College"
echo

# Function to display menu
show_menu() {
    echo "========================================"
    echo "            MAIN MENU"
    echo "========================================"
    echo "1. Add New Student"
    echo "2. View Student Records"
    echo "3. Calculate Grades"
    echo "4. Search Student"
    echo "5. Backup Data"
    echo "6. Exit"
    echo "========================================"
}

# Function to add student
add_student() {
    echo
    echo "=== ADD NEW STUDENT ==="
    
    # Read student details
    read -p "Enter student ID (e.g., S2024001): " student_id
    read -p "Enter full name: " student_name
    read -p "Enter class: " student_class
    read -p "Enter phone number: " phone
    
    # Validate email
    while true; do
        read -p "Enter email: " email
        if [[ "$email" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$ ]]; then
            break
        else
            echo "Invalid email format. Please try again."
        fi
    done
    
    # Read marks
    echo "Enter marks (0-100):"
    read -p "  Mathematics: " math
    read -p "  Science: " science
    read -p "  English: " english
    
    # Save to file
    record="$student_id|$student_name|$student_class|$phone|$email|$math|$science|$english"
    echo "$record" >> students.txt
    
    echo
    echo "✓ Student added successfully!"
    echo "Record saved to students.txt"
    
    # Ask if user wants to add another
    read -n 1 -p "Add another student? (y/n): " another
    echo
    if [[ "$another" =~ ^[Yy]$ ]]; then
        add_student
    fi
}

# Function to view records
view_records() {
    echo
    echo "=== STUDENT RECORDS ==="
    
    if [ ! -f "students.txt" ] || [ ! -s "students.txt" ]; then
        echo "No student records found."
        return
    fi
    
    echo "Total records: $(wc -l < students.txt)"
    echo
    
    # Ask for display mode
    echo "Display options:"
    echo "1. View all records"
    echo "2. View with pagination (10 per page)"
    echo "3. Search and view specific"
    read -n 1 -p "Choose option (1-3): " view_option
    echo
    
    case $view_option in
        1)
            # View all
            echo "=================================================================================================="
            printf "%-10s %-20s %-10s %-15s %-25s %-5s %-5s %-5s\\n" \\
                   "ID" "Name" "Class" "Phone" "Email" "M" "S" "E"
            echo "=================================================================================================="
            while IFS='|' read -r id name class phone email math science english; do
                printf "%-10s %-20s %-10s %-15s %-25s %-5s %-5s %-5s\\n" \\
                       "$id" "$name" "$class" "$phone" "$email" "$math" "$science" "$english"
            done < students.txt
            ;;
        2)
            # Paginated view
            page=1
            lines_per_page=10
            total_lines=$(wc -l < students.txt)
            total_pages=$(( (total_lines + lines_per_page - 1) / lines_per_page ))
            
            while true; do
                echo "=== Page $page of $total_pages ==="
                echo "=================================================================================================="
                printf "%-10s %-20s %-10s %-15s %-25s %-5s %-5s %-5s\\n" \\
                       "ID" "Name" "Class" "Phone" "Email" "M" "S" "E"
                echo "=================================================================================================="
                
                # Calculate which lines to show
                start_line=$(( (page - 1) * lines_per_page + 1 ))
                end_line=$(( page * lines_per_page ))
                
                # Display the page
                sed -n "\${start_line},\${end_line}p" students.txt | \\
                while IFS='|' read -r id name class phone email math science english; do
                    printf "%-10s %-20s %-10s %-15s %-25s %-5s %-5s %-5s\\n" \\
                           "$id" "$name" "$class" "$phone" "$email" "$math" "$science" "$english"
                done
                
                echo
                echo "Navigation: n=next, p=previous, q=quit"
                read -n 1 -p "Command: " nav_cmd
                echo
                
                case $nav_cmd in
                    n|N)
                        if [ $page -lt $total_pages ]; then
                            ((page++))
                        else
                            echo "Already on last page"
                        fi
                        ;;
                    p|P)
                        if [ $page -gt 1 ]; then
                            ((page--))
                        else
                            echo "Already on first page"
                        fi
                        ;;
                    q|Q)
                        break
                        ;;
                    *)
                        echo "Invalid command"
                        ;;
                esac
            done
            ;;
        3)
            # Search view
            read -p "Enter search term (name or ID): " search_term
            echo
            echo "Search results for '$search_term':"
            echo "=================================================================================================="
            grep -i "$search_term" students.txt | \\
            while IFS='|' read -r id name class phone email math science english; do
                printf "%-10s %-20s %-10s %-15s %-25s %-5s %-5s %-5s\\n" \\
                       "$id" "$name" "$class" "$phone" "$email" "$math" "$science" "$english"
            done
            ;;
        *)
            echo "Invalid option"
            ;;
    esac
}

# Function to calculate statistics
calculate_stats() {
    echo
    echo "=== GRADE STATISTICS ==="
    
    if [ ! -f "students.txt" ]; then
        echo "No data available"
        return
    fi
    
    # Initialize counters
    total_students=0
    math_sum=0
    science_sum=0
    english_sum=0
    pass_count=0
    
    # Process each student
    while IFS='|' read -r id name class phone email math science english; do
        ((total_students++))
        math_sum=$((math_sum + math))
        science_sum=$((science_sum + science))
        english_sum=$((english_sum + english))
        
        # Check if passed all subjects (40+)
        if [ $math -ge 40 ] && [ $science -ge 40 ] && [ $english -ge 40 ]; then
            ((pass_count++))
        fi
    done < students.txt
    
    if [ $total_students -eq 0 ]; then
        echo "No students in database"
        return
    fi
    
    # Calculate averages
    math_avg=$((math_sum / total_students))
    science_avg=$((science_sum / total_students))
    english_avg=$((english_sum / total_students))
    pass_percentage=$((pass_count * 100 / total_students))
    
    # Display statistics
    echo "Total Students: $total_students"
    echo "Average Scores:"
    echo "  Mathematics: $math_avg"
    echo "  Science: $science_avg"
    echo "  English: $english_avg"
    echo
    echo "Pass Rate: $pass_count/$total_students ($pass_percentage%)"
    echo
    
    # Find top student
    echo "=== TOP PERFORMERS ==="
    echo "Finding student with highest average..."
    
    highest_avg=0
    top_student=""
    
    while IFS='|' read -r id name class phone email math science english; do
        avg=$(( (math + science + english) / 3 ))
        if [ $avg -gt $highest_avg ]; then
            highest_avg=$avg
            top_student="$name (ID: $id)"
        fi
    done < students.txt
    
    echo "Top Student: $top_student"
    echo "Average Score: $highest_avg"
}

# Function to search student
search_student() {
    echo
    echo "=== SEARCH STUDENT ==="
    
    read -p "Enter search term (name, ID, or class): " search_term
    
    # Search in file
    results=$(grep -i "$search_term" students.txt 2>/dev/null)
    
    if [ -z "$results" ]; then
        echo "No students found matching '$search_term'"
        return
    fi
    
    echo
    echo "Found $(echo "$results" | wc -l) student(s):"
    echo "=================================================================================================="
    
    echo "$results" | while IFS='|' read -r id name class phone email math science english; do
        avg=$(( (math + science + english) / 3 ))
        grade=""
        if [ $avg -ge 80 ]; then
            grade="A"
        elif [ $avg -ge 60 ]; then
            grade="B"
        elif [ $avg -ge 40 ]; then
            grade="C"
        else
            grade="F"
        fi
        
        printf "%-10s %-20s %-10s %-15s %-25s AVG: %-3d GRADE: %s\\n" \\
               "$id" "$name" "$class" "$phone" "$email" "$avg" "$grade"
    done
}

# Function to backup data
backup_data() {
    echo
    echo "=== DATA BACKUP ==="
    
    timestamp=$(date +%Y%m%d_%H%M%S)
    backup_dir="backups"
    
    # Create backup directory if it doesn't exist
    if [ ! -d "$backup_dir" ]; then
        mkdir -p "$backup_dir"
    fi
    
    # Create backup
    backup_file="$backup_dir/students_backup_$timestamp.txt"
    cp students.txt "$backup_file"
    
    if [ $? -eq 0 ]; then
        echo "✓ Backup created successfully: $backup_file"
        echo "Backup size: $(wc -l < "$backup_file") records"
        
        # List recent backups
        echo
        echo "Recent backups:"
        ls -lt "$backup_dir"/*.txt 2>/dev/null | head -5
    else
        echo "✗ Backup failed!"
    fi
}

# Main program loop
while true; do
    show_menu
    echo
    read -n 1 -p "Enter your choice (1-6): " choice
    echo
    echo
    
    case $choice in
        1)
            add_student
            ;;
        2)
            view_records
            ;;
        3)
            calculate_stats
            ;;
        4)
            search_student
            ;;
        5)
            backup_data
            ;;
        6)
            echo "Exiting Student Management System..."
            echo "Goodbye!"
            exit 0
            ;;
        *)
            echo "Invalid choice. Please enter a number between 1 and 6."
            ;;
    esac
    
    # Pause before showing menu again
    echo
    read -n 1 -p "Press any key to continue to main menu..."
    echo
    echo
done`;function P(){const[s,l]=d.useState("overview"),[n,a]=d.useState(""),[i,c]=d.useState(["","",""]);d.useEffect(()=>{const r=new IntersectionObserver(t=>{t.forEach(x=>{x.isIntersecting&&x.target.classList.add("animate-[slideUp_0.6s_ease-out_forwards]")})},{threshold:.1});return document.querySelectorAll(".section-reveal").forEach(t=>r.observe(t)),()=>r.disconnect()},[]);const h=r=>{c(r)};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6 transition-colors duration-300",children:[e.jsx("style",{children:`
          @keyframes slideUp {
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
          @keyframes svgFlow {
            0% { stroke-dashoffset: 100; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes pulseGlow {
            0%, 100% { box-shadow: 0 0 5px #3b82f6; }
            50% { box-shadow: 0 0 20px #3b82f6; }
          }
        `}),e.jsx("header",{className:"section-reveal max-w-6xl mx-auto mb-12 opacity-0",children:e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex flex-col lg:flex-row items-start justify-between gap-8",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("span",{className:"inline-block px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-semibold mb-4 animate-pulse",children:"Topic 8"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400",children:"Reading User Input & Positional Parameters"}),e.jsxs("p",{className:"text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed",children:["Learn how to make your shell scripts interactive by reading user input and accepting command-line arguments using ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"read"})," command and positional parameters ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"$1, $2, $@, $#"}),"."]}),e.jsxs("div",{className:"flex flex-wrap gap-4 mt-8",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500 animate-pulse"}),e.jsx("span",{className:"text-gray-600 dark:text-gray-400",children:"Interactive Scripts"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-blue-500 animate-pulse"}),e.jsx("span",{className:"text-gray-600 dark:text-gray-400",children:"Command-line Arguments"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-purple-500 animate-pulse"}),e.jsx("span",{className:"text-gray-600 dark:text-gray-400",children:"User Feedback"})]})]})]}),e.jsxs("div",{className:"w-full lg:w-2/5 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-indigo-800 dark:text-indigo-300",children:"💻 Live Demo"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300",children:"Enter command (simulated):"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"flex-shrink-0 text-green-600 dark:text-green-400 font-mono",children:"$"}),e.jsxs("div",{className:"flex-1 font-mono bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-lg",children:["./student_grades.sh",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400",children:" Swadeep"}),e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:" 85"}),e.jsx("span",{className:"text-green-600 dark:text-green-400",children:" 92"}),e.jsx("span",{className:"text-purple-600 dark:text-purple-400",children:" 78"})]})]})]}),e.jsxs("div",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm",children:[e.jsx("div",{className:"text-green-400",children:"Processing arguments:"}),e.jsxs("div",{className:"mt-2 space-y-1",children:[e.jsxs("div",{children:["$0: ",e.jsx("span",{className:"text-yellow-300",children:"./student_grades.sh"})]}),e.jsxs("div",{children:["$1: ",e.jsx("span",{className:"text-indigo-300",children:"Swadeep"})," (Student Name)"]}),e.jsxs("div",{children:["$2: ",e.jsx("span",{className:"text-blue-300",children:"85"})," (Math Score)"]}),e.jsxs("div",{children:["$3: ",e.jsx("span",{className:"text-green-300",children:"92"})," (Science Score)"]}),e.jsxs("div",{children:["$4: ",e.jsx("span",{className:"text-purple-300",children:"78"})," (English Score)"]}),e.jsxs("div",{className:"mt-2",children:["Total arguments ($#): ",e.jsx("span",{className:"text-yellow-300",children:"4"})]})]})]})]})]})]})})}),e.jsx("nav",{className:"section-reveal max-w-6xl mx-auto mb-8 opacity-0",children:e.jsx("div",{className:"flex flex-wrap gap-2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl",children:["overview","read-command","positional","practical","pitfalls","best-practices"].map(r=>e.jsx("button",{onClick:()=>l(r),className:m("px-4 py-2 rounded-lg font-medium transition-all duration-300",s===r?"bg-white dark:bg-gray-700 shadow-md text-indigo-600 dark:text-indigo-400":"hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"),children:r.split("-").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")},r))})}),e.jsxs("main",{className:"max-w-6xl mx-auto",children:[s==="overview"&&e.jsxs("div",{className:"space-y-8",children:[e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg",children:"🎯"}),"Two Ways to Get Input in Shell Scripts"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800 hover:scale-[1.02] transition-transform duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 text-xl",children:"⌨️"})}),e.jsx("h3",{className:"text-2xl font-bold text-blue-700 dark:text-blue-300",children:"Interactive Input"})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["Using the ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"read"})," command to prompt users for input while the script is running."]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Best for:"})," Forms, surveys, configuration setup"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Example:"})," Asking ",e.jsx("span",{className:"font-semibold",children:"Tuhina"})," for her marks"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Command:"})," ",e.jsx("code",{children:'read -p "Enter name: " username'})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800 hover:scale-[1.02] transition-transform duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-400 text-xl",children:"⚡"})}),e.jsx("h3",{className:"text-2xl font-bold text-purple-700 dark:text-purple-300",children:"Positional Parameters"})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["Using command-line arguments passed when executing the script: ",e.jsx("code",{children:"$1, $2, $3, ..."})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-purple-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Best for:"})," Automation, batch processing, cron jobs"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-purple-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Example:"})," Processing files from ",e.jsx("span",{className:"font-semibold",children:"Naihati"})," server"]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-purple-500 rounded-full"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Usage:"})," ",e.jsx("code",{children:"./script.sh file1.txt file2.txt"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-6 text-gray-700 dark:text-gray-300 text-center",children:"When to Use Which Method?"}),e.jsx("div",{className:"bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black rounded-2xl p-8",children:e.jsxs("svg",{viewBox:"0 0 800 400",className:"w-full h-64",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow",viewBox:"0 0 10 10",refX:"5",refY:"5",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:e.jsx("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"#8b5cf6"})})}),e.jsx("rect",{x:"350",y:"50",width:"100",height:"60",rx:"10",fill:"#4f46e5",className:"hover:fill-opacity-80 transition-all duration-300"}),e.jsx("text",{x:"400",y:"85",textAnchor:"middle",className:"fill-white font-bold text-xl",children:"Start"}),e.jsx("rect",{x:"250",y:"150",width:"300",height:"60",rx:"10",fill:"#7c3aed",className:"hover:fill-opacity-80 transition-all duration-300"}),e.jsx("text",{x:"400",y:"185",textAnchor:"middle",className:"fill-white font-semibold",children:"Need user interaction during execution?"}),e.jsx("path",{d:"M 400 210 L 400 250 L 200 250 L 200 300",fill:"none",stroke:"#10b981",strokeWidth:"3","marker-end":"url(#arrow)"}),e.jsx("path",{d:"M 400 210 L 400 250 L 600 250 L 600 300",fill:"none",stroke:"#ef4444",strokeWidth:"3","marker-end":"url(#arrow)"}),e.jsx("rect",{x:"100",y:"300",width:"200",height:"60",rx:"10",fill:"#10b981",className:"hover:fill-opacity-80 transition-all duration-300"}),e.jsx("text",{x:"200",y:"335",textAnchor:"middle",className:"fill-white font-semibold",children:"Use READ Command"}),e.jsx("rect",{x:"500",y:"300",width:"200",height:"60",rx:"10",fill:"#ef4444",className:"hover:fill-opacity-80 transition-all duration-300"}),e.jsx("text",{x:"600",y:"335",textAnchor:"middle",className:"fill-white font-semibold",children:"Use Positional Parameters"}),e.jsx("text",{x:"300",y:"240",textAnchor:"middle",className:"fill-green-400 font-bold",children:"YES"}),e.jsx("text",{x:"500",y:"240",textAnchor:"middle",className:"fill-red-400 font-bold",children:"NO"})]})})]})]})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-200",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8 border border-amber-200 dark:border-amber-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-amber-800 dark:text-amber-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-amber-100 dark:bg-amber-900 rounded-lg",children:"🔑"}),"Key Concepts to Remember"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[{icon:"💾",title:"Variable Storage",desc:"Both methods store input in variables for later use",example:"read stores in named variables, $1 stores first argument"},{icon:"🔄",title:"Flexibility",desc:"Can combine both methods in same script",example:"Use $1 for filename, read for user confirmation"},{icon:"⚡",title:"Script Execution",desc:"Positional parameters must be provided at script start",example:"./backup.sh /home/tuhina /backup"},{icon:"👤",title:"User Experience",desc:"read provides interactive feedback",example:"Prompts and validation messages"},{icon:"🔧",title:"Automation",desc:"Positional parameters enable script automation",example:"Cron jobs with predefined arguments"},{icon:"🛡️",title:"Validation",desc:"Both need input validation",example:"Check if $1 exists, validate read input"}].map((r,t)=>e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-5 rounded-xl border border-amber-300 dark:border-amber-700 hover:border-amber-500 transition-colors duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsx("span",{className:"text-2xl",children:r.icon}),e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200",children:r.title})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mb-3",children:r.desc}),e.jsx("code",{className:"text-xs bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-2 py-1 rounded block",children:r.example})]},t))})]})})]}),s==="read-command"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-blue-100 dark:bg-blue-900 rounded-lg",children:"⌨️"}),"The READ Command"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-blue-700 dark:text-blue-300",children:"Basic Syntax & Prototype"}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl mb-6",children:[e.jsx("code",{className:"text-xl text-gray-700 dark:text-gray-300 font-mono block mb-4",children:"read [options] variable_name"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Reads a line from standard input (keyboard) and stores it in the specified variable."})]})]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-6 text-blue-700 dark:text-blue-300",children:"Common Options"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:[{option:"-p 'prompt'",desc:"Display prompt before reading",example:"read -p 'Name: ' name"},{option:"-s",desc:"Silent mode (for passwords)",example:"read -sp 'Password: ' pass"},{option:"-n N",desc:"Read exactly N characters",example:"read -n 1 choice"},{option:"-t SEC",desc:"Timeout after SEC seconds",example:"read -t 10 -p 'Quick! '"},{option:"-a array",desc:"Read into array",example:"read -a numbers"},{option:"-r",desc:"Raw input (preserve backslashes)",example:"read -r path"}].map((r,t)=>e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800 hover:scale-105 transition-transform duration-300",children:[e.jsx("code",{className:"font-mono text-blue-700 dark:text-blue-300 text-lg block mb-2",children:r.option}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 text-sm mb-3",children:r.desc}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded block",children:r.example})]},t))})]}),e.jsx("div",{className:"mb-8",children:e.jsx(o,{fileModule:C,title:"Basic READ Command Examples",highlightLines:[4,8,12,16,20,24]})}),e.jsx("div",{children:e.jsx(o,{fileModule:M,title:"Advanced READ Options",highlightLines:[5,11,17,23,29,35]})}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-blue-800 dark:text-blue-300",children:"🎮 Interactive Demo"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300",children:"Try the -n option (simulated): Enter 1 character"}),e.jsx("input",{type:"text",maxLength:1,value:n,onChange:r=>a(r.target.value.slice(0,1)),className:"w-16 text-center font-mono text-xl border-2 border-blue-300 rounded-lg p-2 bg-white dark:bg-gray-900",placeholder:"X"}),e.jsxs("div",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:["Characters entered: ",n.length,"/1"]})]}),e.jsx("div",{className:"mt-4 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg",children:e.jsxs("div",{className:"font-mono text-sm",children:[e.jsx("div",{className:"text-green-600 dark:text-green-400",children:"# Simulated read command:"}),e.jsxs("div",{className:"mt-2",children:[e.jsx("span",{className:"text-blue-500",children:'read -n 1 -p "Continue? (y/n): "'})," choice"]}),e.jsxs("div",{className:"mt-2",children:[e.jsx("span",{className:"text-purple-500",children:"echo"}),' "You chose: ',e.jsx("span",{className:"text-yellow-600 dark:text-yellow-400",children:n||"[waiting...]"}),'"']})]})})]})]})]})})}),s==="positional"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-purple-100 dark:bg-purple-900 rounded-lg",children:"⚡"}),"Positional Parameters"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-purple-700 dark:text-purple-300",children:"Special Parameters"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full divide-y divide-gray-300 dark:divide-gray-700",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-purple-50 dark:bg-purple-900/30",children:[e.jsx("th",{className:"px-6 py-3 text-left text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider",children:"Parameter"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider",children:"Description"}),e.jsx("th",{className:"px-6 py-3 text-left text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider",children:"Example"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-800",children:[{param:"$0",desc:"Script name/path",example:"./backup.sh"},{param:"$1, $2, $3...",desc:"First, second, third arguments",example:"file1.txt, file2.txt"},{param:"$#",desc:"Number of arguments",example:"3 (if 3 args passed)"},{param:"$@",desc:"All arguments as separate words",example:"arg1 arg2 arg3"},{param:"$*",desc:"All arguments as single word",example:"arg1 arg2 arg3"},{param:"$?",desc:"Exit status of last command",example:"0 (success)"},{param:"$$",desc:"Process ID of script",example:"12345"},{param:"$!",desc:"Process ID of last background job",example:"12346"}].map((r,t)=>e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200",children:[e.jsx("td",{className:"px-6 py-4 whitespace-nowrap",children:e.jsx("code",{className:"font-mono text-lg text-purple-600 dark:text-purple-400",children:r.param})}),e.jsx("td",{className:"px-6 py-4 text-gray-700 dark:text-gray-300",children:r.desc}),e.jsx("td",{className:"px-6 py-4",children:e.jsx("code",{className:"text-sm bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded",children:r.example})})]},t))})]})})]}),e.jsxs("div",{className:"mb-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 p-6 rounded-xl",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-purple-800 dark:text-purple-300",children:"📊 Visual Representation"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"inline-block bg-gray-900 p-4 rounded-xl",children:[e.jsx("div",{className:"text-green-400 font-mono text-sm mb-2",children:"Command:"}),e.jsxs("div",{className:"font-mono text-lg",children:[e.jsx("span",{className:"text-yellow-300",children:"./process_data.sh"}),e.jsx("span",{className:"text-blue-300",children:" student_records.csv"}),e.jsx("span",{className:"text-green-300",children:" 2024-12-15"}),e.jsx("span",{className:"text-purple-300",children:" verbose"})]})]})}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[{param:"$0",value:"./process_data.sh",color:"text-yellow-300"},{param:"$1",value:"student_records.csv",color:"text-blue-300"},{param:"$2",value:"2024-12-15",color:"text-green-300"},{param:"$3",value:"verbose",color:"text-purple-300"}].map((r,t)=>e.jsxs("div",{className:"bg-gray-800 p-4 rounded-lg text-center hover:scale-105 transition-transform duration-300",children:[e.jsx("div",{className:"text-gray-400 text-sm mb-1",children:r.param}),e.jsx("div",{className:`font-mono ${r.color} text-lg`,children:r.value})]},t))}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-gray-800 p-4 rounded-lg",children:[e.jsx("div",{className:"text-gray-400 text-sm",children:"$# (Argument Count):"}),e.jsx("div",{className:"text-yellow-300 text-2xl font-bold",children:"3"})]}),e.jsxs("div",{className:"bg-gray-800 p-4 rounded-lg",children:[e.jsx("div",{className:"text-gray-400 text-sm",children:"$@ (All Arguments):"}),e.jsx("div",{className:"text-green-300 font-mono text-sm",children:"student_records.csv 2024-12-15 verbose"})]})]})]})]}),e.jsx("div",{children:e.jsx(o,{fileModule:I,title:"Positional Parameters Examples",highlightLines:[5,10,15,21,27,34,40]})})]})})}),s==="practical"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-green-100 dark:bg-green-900 rounded-lg",children:"🚀"}),"Practical Applications"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-green-700 dark:text-green-300",children:"🏫 Student Management System"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:[e.jsx("span",{className:"font-semibold",children:"Shyamnagar College"})," uses scripts to manage student data:"]}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:e.jsx("code",{children:"./add_student.sh Swadeep Kumar 85 92"})})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Interactive grade entry for ",e.jsx("span",{className:"font-semibold",children:"Abhronila"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),e.jsx("span",{children:"Batch processing of Ichapur branch records"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("h3",{className:"text-xl font-semibold mb-4 text-blue-700 dark:text-blue-300",children:"🖥️ System Administration"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:[e.jsx("span",{className:"font-semibold",children:"Naihati Server"})," automation scripts:"]}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"✓"}),e.jsx("span",{children:e.jsx("code",{children:"./backup.sh /home /backup weekly"})})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"✓"}),e.jsx("span",{children:"Interactive log file analysis"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-blue-500 mt-1",children:"✓"}),e.jsx("span",{children:"User account creation with confirmation prompts"})]})]})]})]}),e.jsx("div",{className:"mb-8",children:e.jsx(o,{fileModule:R,title:"Complete Practical Example: Student Grade Calculator",highlightLines:[7,14,21,28,35,42,50]})}),e.jsx("div",{children:e.jsx(o,{fileModule:T,title:"Interactive Menu System",highlightLines:[5,11,17,24,31,38,46,54]})}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 p-6 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"text-xl font-semibold mb-4 text-amber-800 dark:text-amber-300",children:"🎯 Try It Yourself"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Imagine you're creating a script for ",e.jsx("span",{className:"font-semibold",children:"Debangshu"})," to manage his photography files from Barrackpore:"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("button",{onClick:()=>h(["IMG_001.jpg","IMG_002.jpg","resized/"]),className:"p-4 bg-gray-100 dark:bg-gray-900 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors duration-300",children:[e.jsx("div",{className:"font-mono text-sm mb-2",children:"Batch Resize:"}),e.jsx("div",{children:"./resize.sh file1 file2 output/"})]}),e.jsxs("button",{onClick:()=>h(["2024-12-","Barrackpore","jpg"]),className:"p-4 bg-gray-100 dark:bg-gray-900 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors duration-300",children:[e.jsx("div",{className:"font-mono text-sm mb-2",children:"Search Photos:"}),e.jsx("div",{children:'./search.sh "2024-12-" "Barrackpore"'})]}),e.jsxs("button",{onClick:()=>h(["backup","photos/","/external/"]),className:"p-4 bg-gray-100 dark:bg-gray-900 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors duration-300",children:[e.jsx("div",{className:"font-mono text-sm mb-2",children:"Backup Script:"}),e.jsx("div",{children:"./backup.sh mode source dest"})]})]}),i.some(r=>r)&&e.jsxs("div",{className:"mt-4 p-4 bg-gray-800 rounded-lg",children:[e.jsx("div",{className:"text-green-400 text-sm mb-2",children:"Arguments would be:"}),e.jsx("div",{className:"font-mono",children:i.map((r,t)=>e.jsxs("div",{className:"ml-4",children:["$",`${t+1}`,": ",e.jsx("span",{className:"text-yellow-300",children:r||"(empty)"})]},t))})]})]})]})]})})}),s==="pitfalls"&&e.jsx("div",{className:"space-y-8",children:e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 rounded-2xl p-8 shadow-lg border border-rose-200 dark:border-rose-800",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-rose-800 dark:text-rose-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-rose-100 dark:bg-rose-900 rounded-lg",children:"⚠️"}),"Common Pitfalls & Mistakes"]}),e.jsx("div",{className:"space-y-6",children:[{title:"Not Checking Argument Count",description:"Using $1 without checking if arguments were provided",example:'echo "File: $1"  # Empty if no args',fix:'Check $# first: [ $# -eq 0 ] && echo "Usage..."',impact:"Script crashes or produces incorrect output"},{title:"Forgetting to Quote Variables",description:"Arguments with spaces get split incorrectly",example:"cp $1 $2  # Fails if $1 has spaces",fix:'Always quote: cp "$1" "$2"',impact:"File operations fail, data loss possible"},{title:"Read Without -r for Paths",description:"Backslashes in paths get interpreted",example:"read path; ls $path  #  gets removed",fix:"Use read -r for raw input",impact:"File paths don't work correctly"},{title:"Assuming $* and $@ are Same",description:"They behave differently in loops",example:'for arg in $* vs for arg in "$@"',fix:'Use "$@" for separate arguments',impact:"Word splitting issues in loops"},{title:"No Input Validation for Read",description:"Accepting empty or invalid input",example:'read name; echo "Hello $name"',fix:"while [[ -z $name ]]; do read -p...",impact:"Empty variables cause errors"},{title:"Confusing $0 with Script Name",description:"$0 includes path when script is sourced",example:"./scripts/tool.sh vs . scripts/tool.sh",fix:'Use basename "$0" for just name',impact:"Log messages show full paths"}].map((r,t)=>e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-rose-300 dark:border-rose-700 hover:border-rose-500 transition-colors duration-300",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900 flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("span",{className:"text-rose-600 dark:text-rose-400 font-bold",children:t+1})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-xl font-semibold mb-2 text-rose-700 dark:text-rose-300",children:r.title}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:r.description}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-sm font-semibold text-rose-600 dark:text-rose-400",children:"Example:"}),e.jsx("code",{className:"block mt-1 font-mono text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded",children:r.example})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:"Fix:"}),e.jsx("code",{className:"block mt-1 font-mono text-sm bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded",children:r.fix})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sm font-semibold text-amber-600 dark:text-amber-400",children:"Impact:"}),e.jsx("div",{className:"mt-1 text-sm text-gray-700 dark:text-gray-300 p-2 bg-amber-50 dark:bg-amber-900/20 rounded",children:r.impact})]})]})]})]})},t))})]})})}),s==="best-practices"&&e.jsxs("div",{className:"space-y-8",children:[e.jsx("section",{className:"section-reveal opacity-0",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-8 shadow-lg border border-emerald-200 dark:border-emerald-800",children:[e.jsxs("h2",{className:"text-3xl font-bold mb-6 text-emerald-800 dark:text-emerald-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg",children:"✅"}),"Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 mb-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"🛡️ Defensive Scripting"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Always validate input: ",e.jsx("code",{children:'[ -z "$1" ] && exit 1'})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Use default values: ",e.jsxs("code",{children:["$","${1:-default}"]})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Check file existence before processing"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"📝 Read Command Tips"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Use ",e.jsx("code",{children:"-p"})," for clear prompts"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:[e.jsx("code",{children:"-t"})," for timeout in automated scripts"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:[e.jsx("code",{children:"-s"})," for passwords/sensitive data"]})]})]})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"⚡ Positional Parameter Tips"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Shift arguments after processing: ",e.jsx("code",{children:"shift"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsxs("span",{children:["Use ",e.jsxs("code",{children:["$","${@:2}"]})," for all args except first"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Store in named variables for readability"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3 text-emerald-700 dark:text-emerald-300",children:"📚 Readability & Maintenance"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Add usage/help function"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Comment complex argument parsing"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-500 mt-1",children:"✓"}),e.jsx("span",{children:"Use getopts for complex options"})]})]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-white dark:bg-gray-900 p-6 rounded-xl border border-blue-300 dark:border-blue-700",children:[e.jsx("h3",{className:"text-2xl font-semibold mb-4 text-blue-700 dark:text-blue-300",children:"🧠 What to Remember"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:["Check $# before using $1",'Quote all variables: "$1"',"Use read -r for paths","read -p for prompts","read -s for passwords","Shift processed args","Default values: ${1:-default}",'Use "$@" in loops',"Validate all user input"].map((r,t)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-400 text-sm",children:t+1})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:r})]},t))})]})]})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-300",children:e.jsx("div",{className:"bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-6",children:[e.jsx("div",{className:"w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"text-2xl font-bold mb-4 text-white",children:"Teacher's Note"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-indigo-100 leading-relaxed",children:[e.jsx("strong",{children:"Input handling separates amateur scripts from professional ones."})," When",e.jsx("span",{className:"font-semibold",children:" Tuhina"})," or ",e.jsx("span",{className:"font-semibold",children:"Swadeep"}),"write scripts, I emphasize the ",e.jsx("span",{className:"text-yellow-300",children:"importance of validation"})," - never trust user input or command-line arguments blindly."]}),e.jsxs("p",{className:"text-indigo-100 leading-relaxed",children:[e.jsx("strong",{children:"Professional Tip:"})," Always write a ",e.jsx("code",{className:"bg-indigo-800 px-2 py-1 rounded",children:"usage()"})," function that explains how to use your script. This helps users (and your future self) understand the expected arguments."]}),e.jsxs("p",{className:"text-indigo-100 leading-relaxed",children:[e.jsx("strong",{children:"Remember:"})," The ",e.jsx("code",{className:"bg-indigo-800 px-2 py-1 rounded",children:"shift"})," command is your friend when processing multiple arguments. It lets you handle arguments in a loop without complex indexing."]}),e.jsx("div",{className:"mt-6 pt-6 border-t border-indigo-700",children:e.jsxs("div",{className:"flex flex-wrap gap-4 text-sm",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-indigo-300",children:"Teacher:"}),e.jsx("span",{className:"ml-2 text-white font-semibold",children:"Sukanta Hui"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-indigo-300",children:"Experience:"}),e.jsx("span",{className:"ml-2 text-white",children:"27 years"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-indigo-300",children:"Contact:"}),e.jsx("span",{className:"ml-2 text-white",children:"sukantahui@codernaccotax.co.in"})]})]})})]})]})]})})}),e.jsx("section",{className:"section-reveal opacity-0 animation-delay-600",children:e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 rounded-2xl p-8 border border-amber-300 dark:border-amber-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-amber-800 dark:text-amber-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-amber-100 dark:bg-amber-900 rounded-lg",children:"💡"}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Observe carefully:"})," What happens when you pass arguments with special characters like ",e.jsx("code",{children:"*"})," or ",e.jsx("code",{children:"?"})," to your script? How does the shell interpret them before they reach ",e.jsx("code",{children:"$1"}),"?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Try changing:"})," The timeout value in ",e.jsx("code",{children:"read -t 5"})," to see how it affects user experience. What's a reasonable timeout for different types of scripts?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Consider:"})," How would you design a script that accepts ",e.jsx("span",{className:"font-semibold",children:"both"}),"command-line arguments ",e.jsx("span",{className:"font-semibold",children:"and"})," interactive input? When would each method be appropriate in the same script?"]})]})]})})]}),e.jsx("footer",{className:"section-reveal max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-300 dark:border-gray-700 opacity-0",children:e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-center gap-6",children:[e.jsx("div",{className:"text-gray-600 dark:text-gray-400",children:"Topic 8: Reading User Input • Shell Scripting Mastery"}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("button",{onClick:()=>l("overview"),className:"px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl",children:"Review Concepts"}),e.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"px-6 py-3 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-300",children:"Back to Top ↑"})]})]})})]})]})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),L=`# topic9_files/command_sub_basic1.sh\r
#!/bin/bash\r
# Basic command substitution - variable assignment\r
\r
# Get current date in YYYY-MM-DD format\r
current_date=$(date +%Y-%m-%d)\r
echo "Today is: $current_date"\r
\r
# Get system hostname\r
system_name=$(hostname)\r
echo "You are logged into: $system_name"\r
\r
# Count number of files in current directory\r
file_count=$(ls -1 | wc -l)\r
echo "This directory has $file_count files"`,B=`# topic9_files/command_sub_basic2.sh\r
#!/bin/bash\r
# Inline command substitution\r
\r
# Direct usage in echo\r
echo "Current directory: $(pwd)"\r
echo "Logged in as: $(whoami)"\r
echo "System uptime: $(uptime -p)"\r
\r
# Using in file operations\r
echo "Creating backup of config files..."\r
tar -czf "backup-$(date +%s).tar.gz" /etc/*.conf\r
echo "Backup created: backup-$(date +%s).tar.gz"`,U=`# topic9_files/command_sub_nested.sh\r
#!/bin/bash\r
# Nested command substitution examples\r
\r
# Simple nesting: count lines in output of another command\r
line_count=$(wc -l <<< "$(ls -la)")\r
echo "Detailed listing has $line_count lines"\r
\r
# Complex nesting: process within process\r
echo "Current processes by user $(whoami):"\r
process_list=$(ps aux | grep "$(whoami)" | wc -l)\r
echo "You have $process_list processes running"\r
\r
# Multiple levels of nesting (use sparingly!)\r
echo "Disk usage analysis:"\r
echo "Largest 5 directories:"\r
du -sh * 2>/dev/null | sort -hr | head -5 | while read size name; do\r
    echo "  $name: $size ($(find "$name" -type f 2>/dev/null | wc -l) files)"\r
done\r
\r
# Nested substitution in arithmetic\r
folder_size_kb=$(du -sk "$(pwd)" | cut -f1)\r
folder_size_mb=$((folder_size_kb / 1024))\r
echo "Current folder size: \${folder_size_mb}MB"`,F=`# topic9_files/command_sub_backticks.sh\r
#!/bin/bash\r
# Backticks syntax (legacy - not recommended for new scripts)\r
\r
# Using backticks for command substitution\r
current_date=\`date +%Y-%m-%d\`\r
echo "Backticks date: $current_date"\r
\r
# Problems with backticks - escaping becomes confusing\r
# This works but is hard to read:\r
output=\`echo "The date is \\\`date\\\`"\`\r
echo "$output"\r
\r
# Nested backticks are particularly ugly\r
# Don't do this:\r
inner=\`date +%Y\`\r
outer=\`echo "Year: \\\`echo $inner\\\`"\`\r
echo "Nested backticks: $outer"\r
\r
# Compare with modern $( ) syntax - much cleaner!\r
modern_inner=$(date +%Y)\r
modern_outer=$(echo "Year: $(echo $modern_inner)")\r
echo "Modern syntax: $modern_outer"\r
\r
# Backticks inside double quotes\r
echo "Current dir: \`pwd\`"\r
\r
# Recommendation: Always use $(command) instead`,D=`# topic9_files/command_sub_pitfall.sh\r
#!/bin/bash\r
# Common pitfalls with command substitution\r
\r
# Pitfall 1: Forgetting to quote substitutions with spaces\r
files=$(ls *.txt 2>/dev/null)  # This splits by spaces!\r
echo "Unquoted count: \${#files[@]}"  # Wrong count if spaces in filenames\r
\r
files="$(ls *.txt 2>/dev/null)"  # Correct: quoted\r
echo "Quoted as string"\r
\r
# Pitfall 2: Command fails but substitution continues\r
content=$(cat non_existent_file.txt)  # This will fail\r
echo "Exit status of failed command: $?"\r
echo "Content (empty): '$content'"\r
\r
# Better approach: check if command succeeded\r
if content=$(cat existing_file.txt 2>/dev/null); then\r
    echo "File read successfully"\r
else\r
    echo "Failed to read file"\r
fi\r
\r
# Pitfall 3: Trailing newlines are removed\r
multiline=$(printf "Line 1\\nLine 2\\nLine 3\\n")\r
echo "Without newlines: '$multiline'"\r
\r
# Preserve newlines with proper quoting\r
printf "Line 1\\nLine 2\\nLine 3\\n" > temp.txt\r
multiline=$(cat temp.txt)\r
echo "With quoting in echo:"\r
echo "$multiline"\r
\r
# Pitfall 4: Using backticks with single quotes\r
# This won't work as expected:\r
# result=\`echo 'Today is \`date\`'\`\r
\r
# Clean up\r
rm -f temp.txt`,O=()=>{const[s,l]=d.useState("basic"),n={basic:"Basic Command Substitution",nested:"Nested Command Substitution",backticks:"Backticks Usage",pitfall:"Common Pitfall"},a=({stage:i})=>e.jsx("div",{className:"w-full max-w-2xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-500",children:e.jsxs("svg",{viewBox:"0 0 800 400",className:"w-full h-auto","aria-label":"Command Substitution Process Visualization",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:"commandGradient",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#3B82F6",stopOpacity:"0.8"}),e.jsx("stop",{offset:"100%",stopColor:"#10B981",stopOpacity:"0.8"})]}),e.jsxs("filter",{id:"glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[e.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"blur"}),e.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),e.jsxs("g",{className:"transition-all duration-300",children:[e.jsx("rect",{x:"50",y:"150",width:"200",height:"60",rx:"10",fill:"url(#commandGradient)",stroke:"#3B82F6",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"150",y:"185",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Command"}),e.jsx("text",{x:"150",y:"205",textAnchor:"middle",fill:"#E5E7EB",fontSize:"11",children:"date +%Y-%m-%d"}),e.jsx("rect",{x:"300",y:"150",width:"200",height:"60",rx:"10",fill:"#F59E0B",fillOpacity:"0.9",stroke:"#D97706",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"400",y:"185",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Execution"}),e.jsx("text",{x:"400",y:"205",textAnchor:"middle",fill:"#FEF3C7",fontSize:"11",children:"2024-03-15"}),e.jsx("rect",{x:"550",y:"150",width:"200",height:"60",rx:"10",fill:"#10B981",fillOpacity:"0.9",stroke:"#059669",strokeWidth:"2",className:"hover:stroke-[3] hover:filter hover:drop-shadow-lg transition-all duration-300"}),e.jsx("text",{x:"650",y:"185",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Substitution"}),e.jsx("text",{x:"650",y:"205",textAnchor:"middle",fill:"#D1FAE5",fontSize:"11",children:'echo "Today: 2024-03-15"'}),e.jsx("path",{d:"M250 180 L300 180",stroke:"#6B7280",strokeWidth:"2",markerEnd:"url(#arrowhead)",className:"motion-safe:animate-pulse"}),e.jsx("path",{d:"M500 180 L550 180",stroke:"#6B7280",strokeWidth:"2",markerEnd:"url(#arrowhead)",className:"motion-safe:animate-pulse"}),e.jsx("text",{x:"175",y:"100",textAnchor:"middle",fill:"#6B7280",fontSize:"12",fontWeight:"bold",children:"1. $(date +%Y-%m-%d)"}),e.jsx("text",{x:"400",y:"100",textAnchor:"middle",fill:"#6B7280",fontSize:"12",fontWeight:"bold",children:"2. Command runs"}),e.jsx("text",{x:"625",y:"100",textAnchor:"middle",fill:"#6B7280",fontSize:"12",fontWeight:"bold",children:"3. Output replaces $()"}),e.jsxs("g",{transform:"translate(50 250)",children:[e.jsx("rect",{x:"0",y:"0",width:"700",height:"120",rx:"8",fill:"#1F2937",fillOpacity:"0.1",stroke:"#4B5563",strokeWidth:"1"}),e.jsx("text",{x:"20",y:"30",fill:"#374151",fontSize:"12",fontWeight:"bold",children:"Modern Syntax:"}),e.jsx("text",{x:"40",y:"55",fill:"#10B981",fontSize:"11",fontFamily:"monospace",children:"$(command)"}),e.jsx("text",{x:"40",y:"75",fill:"#6B7280",fontSize:"10",children:"Preferred method - supports nesting, cleaner escaping"}),e.jsx("text",{x:"20",y:"105",fill:"#374151",fontSize:"12",fontWeight:"bold",children:"Legacy Syntax:"}),e.jsx("text",{x:"40",y:"130",fill:"#F59E0B",fontSize:"11",fontFamily:"monospace",children:"`command`"}),e.jsx("text",{x:"40",y:"150",fill:"#6B7280",fontSize:"10",children:"Deprecated - avoid for complex commands"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6B7280"})})})]})]})});return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 p-6",children:[e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-blue-400 dark:to-emerald-400",children:"Topic 9: Command Substitution"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-400",children:"$(command) and backticks - Capturing command output"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-8",children:[e.jsxs("div",{className:"lg:col-span-2 space-y-8",children:[e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.1s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-blue-100 dark:bg-blue-900 rounded-lg",children:"📘"}),"What is Command Substitution?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4 leading-relaxed",children:["Command substitution allows you to ",e.jsx("strong",{children:"capture the output of a command"})," and use it as a value within another command. Think of it as a way to make your shell scripts dynamic by incorporating live data from system commands."]}),e.jsxs("div",{className:"mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded",children:[e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Real-world Analogy"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400",children:["Imagine ",e.jsx("strong",{children:"Swadeep"}),` asking his teacher: "What's today's date?" The teacher checks the calendar and replies "March 15". Swadeep then writes in his notebook: "Today is March 15". The command substitution works similarly - it runs a command, gets the answer, and places it where needed.`]})]})]}),e.jsx("section",{className:"animate-[fadeInUp_0.8s_ease-out_0.2s_both]",children:e.jsx(a,{})}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-emerald-700 dark:text-emerald-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg",children:"🔧"}),"How Command Substitution Works"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600",children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-200 mb-2",children:"Prototype / Signature"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"$(command)"}),e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block",children:"`command`"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"font-bold text-lg text-gray-800 dark:text-gray-200",children:"Return Type"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Returns the ",e.jsx("strong",{children:"standard output (stdout)"})," of the executed command as a string. Any trailing newlines are removed, making it suitable for variable assignment."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"font-bold text-lg text-gray-800 dark:text-gray-200",children:"Purpose"}),e.jsxs("ul",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"mt-1 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Dynamically generate values based on system state"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"mt-1 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Create complex commands by combining simpler ones"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("span",{className:"mt-1 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"}),e.jsx("span",{children:"Simplify scripts by avoiding intermediate files"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"font-bold text-lg text-gray-800 dark:text-gray-200",children:"When & Why It's Used"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700",children:[e.jsx("h4",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Configuration Scripts"}),e.jsx("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:"Setting variables based on system information"})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700",children:[e.jsx("h4",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Logging"}),e.jsx("p",{className:"text-sm text-green-700 dark:text-green-400",children:"Creating timestamps for log files"})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700",children:[e.jsx("h4",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"File Operations"}),e.jsx("p",{className:"text-sm text-purple-700 dark:text-purple-400",children:"Processing lists of files"})]}),e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"Conditional Logic"}),e.jsx("p",{className:"text-sm text-amber-700 dark:text-amber-400",children:"Making decisions based on command output"})]})]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-purple-700 dark:text-purple-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-purple-100 dark:bg-purple-900 rounded-lg",children:"📝"}),"Interactive Examples"]}),e.jsxs("div",{className:"mb-6",children:[e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",children:Object.entries(n).map(([i,c],h)=>e.jsx("button",{onClick:()=>l(i),className:m("px-4 py-2 rounded-lg font-medium transition-all duration-300",s===i?"bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),style:{animationDelay:`${.5+h*.1}s`},children:c},i))}),e.jsxs("div",{className:"animate-[fadeIn_0.5s_ease-out]",children:[s==="basic"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{fileModule:L,title:"Basic Variable Assignment",highlightLines:[1,2,3]}),e.jsx(o,{fileModule:B,title:"Inline Command Substitution",highlightLines:[1,2,3]})]}),s==="nested"&&e.jsx(o,{fileModule:U,title:"Nested Command Substitution",highlightLines:[1,3,5]}),s==="backticks"&&e.jsx(o,{fileModule:F,title:"Backticks Syntax",highlightLines:[1,3,5]}),s==="pitfall"&&e.jsx(o,{fileModule:D,title:"Common Pitfall - Spaces",highlightLines:[1,4,7]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-red-700 dark:text-red-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-red-100 dark:bg-red-900 rounded-lg",children:"⚠️"}),"Common Pitfalls & Mistakes"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded",children:[e.jsx("h3",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"1. Forgetting $() Syntax"}),e.jsxs("p",{className:"text-red-700 dark:text-red-400",children:["Beginners often write ",e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:"command"})," instead of ",e.jsx("code",{className:"bg-red-100 dark:bg-red-800 px-1 rounded",children:"$(command)"})," and wonder why the output isn't captured."]})]}),e.jsxs("div",{className:"p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded",children:[e.jsx("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"2. Using Backticks for Complex Commands"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-400",children:["Backticks ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"`command`"})," don't handle nesting well and have confusing escaping rules. ",e.jsx("strong",{children:"Always prefer $(command)"})," for modern scripts."]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded",children:[e.jsx("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"3. Ignoring Exit Status"}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400",children:["Command substitution only captures stdout, not the exit status. Use separate checks if the command's success matters:",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block mt-2",children:'output=$(command) && echo "Success: $output" || echo "Command failed"'})]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 rounded",children:[e.jsx("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-2",children:"4. Word Splitting Issues"}),e.jsxs("p",{className:"text-purple-700 dark:text-purple-400",children:["Without proper quoting, output with spaces gets split:",e.jsx("code",{className:"text-sm text-gray-700 dark:text-gray-300 block mt-2",children:`# Wrong: files=$(ls *.txt)  # Splits by spaces
# Correct: files="$(ls *.txt)"  # Preserves as single string`})]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.6s_both]",children:[e.jsxs("h2",{className:"text-2xl font-bold mb-6 text-green-700 dark:text-green-300 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-green-100 dark:bg-green-900 rounded-lg",children:"✅"}),"Best Practices"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-700 hover:border-green-400 dark:hover:border-green-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-green-800 dark:text-green-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"1."})," Always Use $()"]}),e.jsx("p",{className:"text-green-700 dark:text-green-400 text-sm",children:"$(command) is clearer, supports nesting, and has consistent escaping rules across all shells."})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"2."})," Quote Your Substitutions"]}),e.jsxs("p",{className:"text-blue-700 dark:text-blue-400 text-sm",children:["Always use double quotes around command substitutions: ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-800 px-1 rounded",children:'"$(command)"'})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-purple-800 dark:text-purple-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"3."})," Check Exit Status Separately"]}),e.jsx("p",{className:"text-purple-700 dark:text-purple-400 text-sm",children:"If command success matters, check $? after the substitution or use conditional execution."})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700 hover:border-amber-400 dark:hover:border-amber-400 transition-all duration-300",children:[e.jsxs("h3",{className:"font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-xl",children:"4."})," Use for Simple Commands"]}),e.jsx("p",{className:"text-amber-700 dark:text-amber-400 text-sm",children:"Avoid complex pipelines inside $(). If it's getting long, break it into multiple steps for readability."})]})]})]}),e.jsx("section",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 shadow-xl animate-[fadeInUp_0.8s_ease-out_0.7s_both] hover:shadow-2xl transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"p-3 bg-white/20 rounded-xl group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold text-white mb-4",children:"Teacher's Note"}),e.jsxs("div",{className:"bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20",children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"Professional Insight"}),e.jsxs("p",{className:"text-white/90 leading-relaxed",children:["Command substitution is one of the most powerful features in shell scripting. It transforms static scripts into dynamic tools. Remember the mnemonic: ",e.jsx("strong",{children:'"Dollar-parentheses captures, backticks are legacy"'}),"."]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["In production scripts at ",e.jsx("strong",{children:"Barrackpore Tech Solutions"}),", we always use $(command) and never backticks."]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsxs("p",{className:"text-white/80 text-sm",children:["Teach ",e.jsx("strong",{children:"Tuhina and Abhronila"}),' to visualize command substitution as "asking the computer a question and using the answer".']})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-2 h-2 bg-white rounded-full"}),e.jsx("p",{className:"text-white/80 text-sm",children:"Always validate: Did the command inside $() actually succeed? Check $? if it matters."})]})]}),e.jsx("div",{className:"mt-6 pt-4 border-t border-white/30",children:e.jsxs("div",{className:"text-white/70 text-sm",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Sukanta Hui"})," • 27 years experience"]}),e.jsx("p",{children:"sukantahui@codernaccotax.co.in • 7003756860"}),e.jsx("p",{children:"Expertise: Shell Scripting, System Administration, DevOps"})]})})]})]})]})})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.2s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"⚡"}),"Quick Reference"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gray-700/50 rounded-lg border border-gray-600 group-hover:border-gray-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-emerald-400 mb-2",children:"Modern Syntax"}),e.jsx("code",{className:"text-sm text-gray-300 block bg-gray-900 p-2 rounded",children:"$(command)"}),e.jsx("p",{className:"text-gray-400 text-sm mt-2",children:"Supports nesting, clear syntax"})]}),e.jsxs("div",{className:"p-4 bg-gray-700/50 rounded-lg border border-gray-600 group-hover:border-gray-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-amber-400 mb-2",children:"Legacy Syntax"}),e.jsx("code",{className:"text-sm text-gray-300 block bg-gray-900 p-2 rounded",children:"`command`"}),e.jsx("p",{className:"text-gray-400 text-sm mt-2",children:"Avoid in new scripts"})]}),e.jsxs("div",{className:"p-4 bg-gray-700/50 rounded-lg border border-gray-600 group-hover:border-gray-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-blue-400 mb-2",children:"With Quoting"}),e.jsx("code",{className:"text-sm text-gray-300 block bg-gray-900 p-2 rounded",children:'"$(command)"'}),e.jsx("p",{className:"text-gray-400 text-sm mt-2",children:"Prevents word splitting"})]}),e.jsxs("div",{className:"p-4 bg-gray-700/50 rounded-lg border border-gray-600 group-hover:border-gray-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-purple-400 mb-2",children:"Nested Example"}),e.jsx("code",{className:"text-sm text-gray-300 block bg-gray-900 p-2 rounded",children:'$(echo "Count: $(wc -l < file.txt)")'}),e.jsx("p",{className:"text-gray-400 text-sm mt-2",children:"Inner command runs first"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-800 to-blue-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.3s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"🌍"}),"Real-world Usage"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-blue-700/30 rounded-lg border border-blue-600 group-hover:border-blue-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"Log File Naming"}),e.jsx("code",{className:"text-xs text-blue-100 block bg-blue-900/50 p-2 rounded",children:'logfile="app-$(date +%Y%m%d-%H%M%S).log"'}),e.jsx("p",{className:"text-blue-200 text-xs mt-2",children:"Creates timestamped logs"})]}),e.jsxs("div",{className:"p-4 bg-blue-700/30 rounded-lg border border-blue-600 group-hover:border-blue-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"System Monitoring"}),e.jsx("code",{className:"text-xs text-blue-100 block bg-blue-900/50 p-2 rounded",children:'echo "CPU: $(uptime), Memory: $(free -h | grep Mem)"'}),e.jsx("p",{className:"text-blue-200 text-xs mt-2",children:"Dynamic system status"})]}),e.jsxs("div",{className:"p-4 bg-blue-700/30 rounded-lg border border-blue-600 group-hover:border-blue-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"Backup Scripts"}),e.jsx("code",{className:"text-xs text-blue-100 block bg-blue-900/50 p-2 rounded",children:"tar -czf backup-$(hostname)-$(date +%F).tar.gz /data"}),e.jsx("p",{className:"text-blue-200 text-xs mt-2",children:"Unique backup names"})]}),e.jsxs("div",{className:"p-4 bg-blue-700/30 rounded-lg border border-blue-600 group-hover:border-blue-400 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"User Greeting"}),e.jsx("code",{className:"text-xs text-blue-100 block bg-blue-900/50 p-2 rounded",children:`echo "Welcome $(whoami)! Today is $(date '+%A')"`}),e.jsx("p",{className:"text-blue-200 text-xs mt-2",children:"Personalized messages"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.4s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform duration-300",children:"📋"}),"Mini Checklist"]}),e.jsx("div",{className:"space-y-3",children:["Do I need $(command) or just command?","Have I quoted the substitution?","Does the inner command need to succeed?","Is nesting making this too complex?","Am I using backticks anywhere? (Remove them!)","Have I tested with spaces in output?"].map((i,c)=>e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-emerald-700/30 rounded-lg border border-emerald-600 group-hover:border-emerald-400 transition-all duration-300 animate-[fadeIn_0.5s_ease-out]",style:{animationDelay:`${.5+c*.1}s`},children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-emerald-400 bg-gray-800 border-gray-600 rounded"}),e.jsx("span",{className:"text-emerald-100 text-sm",children:i})]},c))}),e.jsxs("div",{className:"mt-6 p-4 bg-emerald-700/40 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-white mb-2",children:"Remember"}),e.jsxs("p",{className:"text-emerald-200 text-sm",children:["Command substitution makes your scripts ",e.jsx("strong",{children:"dynamic"}),". Use it to ask the system questions and use the answers in your logic."]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-800 to-pink-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-[fadeInUp_0.8s_ease-out_0.5s_both] group",children:[e.jsxs("h2",{className:"text-xl font-bold text-white mb-6 flex items-center gap-3",children:[e.jsx("span",{className:"p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300",children:"💡"}),"Think About..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-4 bg-purple-700/30 rounded-lg border border-purple-600 group-hover:border-purple-400 transition-all duration-300",children:e.jsx("p",{className:"text-purple-100 text-sm italic",children:'"What happens if the command inside $() produces no output?"'})}),e.jsx("div",{className:"p-4 bg-pink-700/30 rounded-lg border border-pink-600 group-hover:border-pink-400 transition-all duration-300",children:e.jsxs("p",{className:"text-pink-100 text-sm italic",children:['"How would ',e.jsx("strong",{children:"Debangshu"}),' use command substitution to check disk space before a backup?"']})}),e.jsx("div",{className:"p-4 bg-fuchsia-700/30 rounded-lg border border-fuchsia-600 group-hover:border-fuchsia-400 transition-all duration-300",children:e.jsx("p",{className:"text-fuchsia-100 text-sm italic",children:'"Try changing $(date) to $(date +%s) - observe the difference in output format"'})}),e.jsx("div",{className:"p-4 bg-rose-700/30 rounded-lg border border-rose-600 group-hover:border-rose-400 transition-all duration-300",children:e.jsx("p",{className:"text-rose-100 text-sm italic",children:`"What's the maximum level of nesting you can reasonably use before the script becomes unreadable?"`})})]}),e.jsx("div",{className:"mt-6 text-center",children:e.jsx("button",{className:"px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all duration-300 text-sm font-medium",children:"Explore These Questions"})})]})]})]}),e.jsxs("div",{className:"flex justify-between items-center pt-8 border-t border-gray-300 dark:border-gray-700 animate-[fadeIn_0.8s_ease-out_0.8s_both]",children:[e.jsxs("a",{href:"#prev",className:"px-6 py-3 bg-gray-200 dark:bg-gray-800 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 group",children:[e.jsx("span",{className:"group-hover:-translate-x-1 transition-transform duration-300",children:"←"}),"Previous: Quoting Rules"]}),e.jsx("div",{className:"text-center text-gray-600 dark:text-gray-400 text-sm",children:"Topic 9 of 41 • Command Substitution"}),e.jsxs("a",{href:"#next",className:"px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center gap-2 group",children:["Next: Conditional Statements",e.jsx("span",{className:"group-hover:translate-x-1 transition-transform duration-300",children:"→"})]})]})]}),e.jsx("style",{jsx:!0,children:`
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
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));export{G as T,q as a,H as b,V as c,Y as d};
