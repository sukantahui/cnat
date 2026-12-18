import{j as e,b as o,a9 as l}from"./vendor-react-core-ChRuzK86.js";import{S as s}from"./study-unix-basic-utility-and-archiving-commands-g0-DMpvh1Gx.js";const c=`#!/bin/bash
# Basic Pattern Validation Examples
# Demonstrating common validation patterns using grep

echo "=== Basic Pattern Validation ==="
echo ""

# Create sample data file
cat > /tmp/sample_data.txt << 'EOF'
john.doe@example.com
invalid-email
jane@company
555-123-4567
1234567890
987654
01/15/2023
13/45/2023
2023-02-30
valid@test.co.in
(555) 987-6543
EOF

echo "Sample data:"
cat /tmp/sample_data.txt
echo ""

echo "1. Email Validation (basic pattern):"
echo "Pattern: ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
grep -E '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$' /tmp/sample_data.txt
echo ""

echo "2. Phone Number Validation (US format):"
echo "Pattern: ^[0-9]{3}-[0-9]{3}-[0-9]{4}$"
grep -E '^[0-9]{3}-[0-9]{3}-[0-9]{4}$' /tmp/sample_data.txt
echo ""

echo "3. Date Validation (MM/DD/YYYY format):"
echo "Pattern: ^(0[1-9]|1[0-2])/(0[1-9]|[12][0-9]|3[01])/[0-9]{4}$"
grep -E '^(0[1-9]|1[0-2])/(0[1-9]|[12][0-9]|3[01])/[0-9]{4}$' /tmp/sample_data.txt
echo ""

echo "4. Finding Invalid Emails (no @ symbol or no . after @):"
echo "Pattern: @.*\\."
grep -v '@.*\\.' /tmp/sample_data.txt | grep '@'
echo ""

echo "5. Validating Mixed Format Phone Numbers:"
echo "Pattern: ^\\([0-9]{3}\\) [0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$"
grep -E '^\\([0-9]{3}\\) [0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$' /tmp/sample_data.txt
echo ""

echo "6. Detecting Invalid Dates (month > 12 or day > 31):"
echo "Using awk for more complex validation:"
awk 'BEGIN {print "Line\\tContent\\t\\t\\tStatus"} 
     /^[0-9]{1,2}\\/[0-9]{1,2}\\/[0-9]{4}$/ {
        split($0, d, "/")
        if (d[1] > 12 || d[2] > 31) 
            print NR "\\t" $0 "\\t\\tINVALID_DATE"
        else 
            print NR "\\t" $0 "\\t\\tvalid"
     }' /tmp/sample_data.txt`,d=`#!/bin/bash
# Comprehensive Error Detection Script
# Detecting various types of errors in data files

echo "=== Comprehensive Error Detection ==="
echo ""

# Create a sample data file with various errors
cat > /tmp/student_data.csv << 'EOF'
ID,Name,Age,Grade,Email,Phone,JoinDate
1,John Doe,25,B,john@example.com,555-123-4567,2023-01-15
2,Jane Smith, ,A,jane.smith@company,123-456-7890,2023-02-30
3,Bob Johnson,30,F,bob@,987654321,2023-13-01
4, ,22,C,alice@test.com,555-987-6543,2023-01-15
5,Mike Brown,17,A,mike@example.com,555-111-2233,2023-01-15
6,Sarah Davis,120,D,sarah@test.com,555-444-5566,2023-01-15
7,Tom Wilson,19,E,tom@company.com,123-456-789,2023-01-15
8,,21,B,invalid-email,555-999-8888,2023-01-15
EOF

echo "Sample Student Data:"
cat /tmp/student_data.csv
echo ""

echo "=== Running Error Detection ==="
echo ""

echo "1. Detecting Empty Fields:"
awk -F, 'NR>1 {
    for(i=1; i<=NF; i++) {
        if ($i ~ /^[[:space:]]*$/) {
            print "Line " NR ", Field " i " is empty: " $0
        }
    }
}' /tmp/student_data.csv
echo ""

echo "2. Validating Age Range (5-100):"
awk -F, 'NR>1 && $3 !~ /^[0-9]+$/ || $3 < 5 || $3 > 100 {
    print "Line " NR ": Invalid age (" $3 "): " $0
}' /tmp/student_data.csv
echo ""

echo "3. Validating Grade (A-F only):"
awk -F, 'NR>1 && $4 !~ /^[A-F]$/ {
    print "Line " NR ": Invalid grade (" $4 "): " $0
}' /tmp/student_data.csv
echo ""

echo "4. Validating Email Format:"
awk -F, 'NR>1 && $5 !~ /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/ {
    print "Line " NR ": Invalid email (" $5 "): " $0
}' /tmp/student_data.csv
echo ""

echo "5. Validating Phone Format (###-###-####):"
awk -F, 'NR>1 && $6 !~ /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/ {
    print "Line " NR ": Invalid phone (" $6 "): " $0
}' /tmp/student_data.csv
echo ""

echo "6. Validating Date Format (YYYY-MM-DD):"
awk -F, 'NR>1 {
    if ($7 !~ /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) {
        print "Line " NR ": Invalid date format (" $7 "): " $0
    } else {
        split($7, d, "-")
        # Simple date validation (not accounting for month lengths)
        if (d[2] < 1 || d[2] > 12 || d[3] < 1 || d[3] > 31) {
            print "Line " NR ": Impossible date (" $7 "): " $0
        }
    }
}' /tmp/student_data.csv
echo ""

echo "7. Generating Summary Report:"
echo "Total records: $(awk 'END{print NR-1}' /tmp/student_data.csv)"
echo "Records with errors: $(awk -F, '
NR>1 {
    error=0
    if ($3 < 5 || $3 > 100) error=1
    if ($4 !~ /^[A-F]$/) error=1
    if ($5 !~ /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/) error=1
    if ($6 !~ /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/) error=1
    if (error) count++
} END {print count+0}
' /tmp/student_data.csv)"`,h=`#!/bin/bash
# Complex Business Rule Validation
# Validating data against business logic rules

echo "=== Complex Business Rule Validation ==="
echo ""

# Create sample product data
cat > /tmp/product_data.csv << 'EOF'
ID,Name,Category,Price,Stock,MinStock,MaxStock,LastOrder
1,Laptop,Electronics,999.99,50,10,100,2023-12-15
2,Mouse,Electronics,25.50,200,20,500,2023-12-30
3,Chair,Furniture,150.00,-5,5,50,2023-11-15
4,Desk,Furniture,300.00,15,5,30,2023-13-01
5,Monitor,Electronics,299.99,75,10,100,2023-12-15
6,Keyboard,,79.99,150,20,300,2023-12-15
7,Tablet,Electronics,499.99,0,5,50,2023-12-15
8,Printer,Electronics,199.99,8,5,25,2024-01-15
EOF

echo "Sample Product Data:"
cat /tmp/product_data.csv
echo ""

echo "=== Applying Business Rules ==="
echo ""

echo "1. Stock Level Validation:"
echo "   Rule: Stock must be between MinStock and MaxStock"
awk -F, 'NR>1 {
    if ($5 < 0) {
        print "ERROR: Line " NR " - Negative stock (" $5 ") for " $2
    } else if ($5 < $6) {
        print "WARNING: Line " NR " - Low stock (" $5 " < min " $6 ") for " $2
    } else if ($5 > $7) {
        print "WARNING: Line " NR " - High stock (" $5 " > max " $7 ") for " $2
    }
}' /tmp/product_data.csv
echo ""

echo "2. Price Validation:"
echo "   Rule: Price must be positive and reasonable for category"
awk -F, 'NR>1 {
    if ($4 <= 0) {
        print "ERROR: Line " NR " - Invalid price (" $4 ") for " $2
    } else if ($3 == "Electronics" && $4 > 1000) {
        print "WARNING: Line " NR " - High price for electronics: " $2
    } else if ($3 == "Furniture" && $4 > 500) {
        print "WARNING: Line " NR " - High price for furniture: " $2
    }
}' /tmp/product_data.csv
echo ""

echo "3. Category Validation:"
echo "   Rule: Category must not be empty and must be valid"
awk -F, 'NR>1 {
    if ($3 == "") {
        print "ERROR: Line " NR " - Empty category for " $2
    } else if ($3 !~ /^(Electronics|Furniture|Office|Books)$/) {
        print "WARNING: Line " NR " - Unusual category (" $3 ") for " $2
    }
}' /tmp/product_data.csv
echo ""

echo "4. Date Logic Validation:"
echo "   Rule: LastOrder date must be in the past"
awk -F, 'NR>1 {
    split($8, d, "-")
    order_date = d[1] d[2] d[3]
    current_date = strftime("%Y%m%d")
    if (order_date > current_date) {
        print "ERROR: Line " NR " - Future order date (" $8 ") for " $2
    } else if (order_date < "20230101") {
        print "WARNING: Line " NR " - Old order date (" $8 ") for " $2
    }
}' /tmp/product_data.csv
echo ""

echo "5. Cross-field Validation:"
echo "   Rule: High-value items should have adequate stock coverage"
awk -F, 'NR>1 {
    if ($4 > 200 && $5 < 20) {
        print "WARNING: Line " NR " - High value item " $2 " has low stock (" $5 ")"
    }
    if ($3 == "Electronics" && $5 == 0) {
        print "ERROR: Line " NR " - Electronics item " $2 " is out of stock"
    }
}' /tmp/product_data.csv
echo ""

echo "6. Generating Validation Report:"
awk -F, '
BEGIN {
    print "=== VALIDATION REPORT ==="
    print "Timestamp: " strftime("%Y-%m-%d %H:%M:%S")
    print ""
}
NR==1 { next }
{
    errors = 0
    warnings = 0
    
    # Check each rule
    if ($3 == "") { cat_error = "Missing category"; errors++ }
    if ($4 <= 0) { price_error = "Invalid price"; errors++ }
    if ($5 < 0) { stock_error = "Negative stock"; errors++ }
    if ($5 < $6) { low_stock = "Below minimum"; warnings++ }
    if ($5 > $7) { high_stock = "Above maximum"; warnings++ }
    
    if (errors > 0 || warnings > 0) {
        printf "Product: %s (ID: %s)\\n", $2, $1
        if (errors > 0) printf "  ERRORS: %d - Needs immediate attention\\n", errors
        if (warnings > 0) printf "  WARNINGS: %d - Review recommended\\n", warnings
        print ""
    } else {
        valid_count++
    }
}
END {
    print "=== SUMMARY ==="
    print "Total products checked: " NR-1
    print "Fully valid products: " valid_count
    print "Products with issues: " (NR-1 - valid_count)
}
' /tmp/product_data.csv`,m=`#!/bin/bash
# Log File Analysis and Validation
# Validating log file formats and detecting anomalies

echo "=== Log File Validation ==="
echo ""

# Create sample log file with various entries
cat > /tmp/server.log << 'EOF'
[2024-01-15 10:30:45] INFO: User login successful from 192.168.1.100
[2024-01-15 10:31:22] ERROR: Database connection failed
[2024-01-15 10:31:25] WARNING: High memory usage detected (85%)
[2024-01-15 10:32:10] INFO: Backup completed successfully
[INVALID TIMESTAMP] DEBUG: Starting process
[2024-01-15 10:33:00] ERROR: File not found: /var/www/data.txt
[2024-01-15 10:33:15] INFO: Scheduled task started
[2024-01-15 10:34:00] CRITICAL: Disk full on /dev/sda1
[2024-01-15 10:35:00] WARNING: CPU usage above threshold
[2024-01-15 10:36:00] INFO: User logout from 192.168.1.100
EOF

echo "Sample Log File:"
cat /tmp/server.log
echo ""

echo "=== Validating Log Entries ==="
echo ""

echo "1. Checking Timestamp Format:"
echo "   Expected: [YYYY-MM-DD HH:MM:SS]"
grep -v '^\\[[0-9]\\{4\\}-[0-9]\\{2\\}-[0-9]\\{2\\} [0-9]\\{2\\}:[0-9]\\{2\\}:[0-9]\\{2\\}\\]' /tmp/server.log
echo ""

echo "2. Validating Log Levels:"
echo "   Valid levels: INFO, WARNING, ERROR, CRITICAL, DEBUG"
awk '
/^\\[[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}\\]/ {
    match($0, /\\] ([A-Z]+):/, level)
    if (level[1] !~ /^(INFO|WARNING|ERROR|CRITICAL|DEBUG)$/) {
        print "Invalid log level at line " NR ": " level[1]
    }
}
' /tmp/server.log
echo ""

echo "3. Detecting Error and Critical Logs:"
grep -E '\\] (ERROR|CRITICAL):' /tmp/server.log
echo ""

echo "4. Finding IP Addresses in Logs:"
grep -oE '[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}' /tmp/server.log | sort -u
echo ""

echo "5. Validating Log Structure:"
echo "   Line\\tStatus\\t\\tMessage"
awk '
BEGIN {
    print "Line\\tStatus\\t\\tMessage"
    print "----\\t------\\t\\t-------"
}
{
    if ($0 ~ /^\\[[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}\\] [A-Z]+: .+$/) {
        status = "VALID"
    } else if ($0 ~ /^\\[[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}\\]/) {
        status = "INVALID_FORMAT"
    } else {
        status = "MALFORMED"
    }
    printf "%d\\t%s\\t%s\\n", NR, status, substr($0, 1, 40) "..."
}
' /tmp/server.log
echo ""

echo "6. Log Analysis Summary:"
echo "Total log entries: $(wc -l < /tmp/server.log)"
echo "Valid entries: $(grep -c '^\\[[0-9]\\{4\\}-[0-9]\\{2\\}-[0-9]\\{2\\} [0-9]\\{2\\}:[0-9]\\{2\\}:[0-9]\\{2\\}\\] [A-Z]\\+: .\\+$' /tmp/server.log)"
echo "Error entries: $(grep -c 'ERROR' /tmp/server.log)"
echo "Warning entries: $(grep -c 'WARNING' /tmp/server.log)"
echo "Critical entries: $(grep -c 'CRITICAL' /tmp/server.log)"
echo ""

echo "7. Time-based Analysis:"
echo "   First log: $(grep -o '^\\[[^]]*\\]' /tmp/server.log | head -1)"
echo "   Last log: $(grep -o '^\\[[^]]*\\]' /tmp/server.log | tail -1)"
echo "   Duration: Approximately $(expr $(grep -o '^\\[[^]]*\\]' /tmp/server.log | tail -1 | grep -o '[0-9]\\{2\\}:[0-9]\\{2\\}:[0-9]\\{2\\}' | tr -d ':') - $(grep -o '^\\[[^]]*\\]' /tmp/server.log | head -1 | grep -o '[0-9]\\{2\\}:[0-9]\\{2\\}:[0-9]\\{2\\}' | tr -d ':') | sed 's/^/0./') minutes"`,x=`#!/bin/bash
# CSV Data Integrity Checking
# Comprehensive validation of CSV file structure and content

echo "=== CSV Data Integrity Validation ==="
echo ""

# Create sample CSV with integrity issues
cat > /tmp/sales_data.csv << 'EOF'
OrderID,CustomerID,ProductID,Quantity,Price,Total,OrderDate
1001,C101,P001,2,25.50,51.00,2023-12-15
1002,C102,P002,1,99.99,99.99,2023-12-15
1003,C103,P003,3,15.00,45.00,2023-12-16
1004,C104,P004,0,10.00,0.00,2023-12-16
1005,C105,P005,2,30.00,60.00,2023-12-17
1006,C106,P006,1,25.50,25.50,2023-12-17
1007,C107,P007,5,12.00,60.00,2023-12-18
1008,C108,P008,2,45.00,90.00,2023-12-18
1009,C109,P009,1,75.00,75.00,2023-12-19
1010,C110,P010,3,20.00,60.00,2023-12-19
EOF

echo "Sample Sales Data:"
cat /tmp/sales_data.csv
echo ""

echo "=== Running Integrity Checks ==="
echo ""

echo "1. Checking File Structure:"
echo "   - Line endings: $(file /tmp/sales_data.csv | grep -o 'with [^,]*' || echo 'Unknown')"
echo "   - Total lines: $(wc -l < /tmp/sales_data.csv)"
echo "   - Expected columns: $(head -1 /tmp/sales_data.csv | tr ',' '\\n' | wc -l)"
echo ""

echo "2. Validating Column Count Consistency:"
awk -F, '{
    if (NR == 1) {
        expected_cols = NF
        print "Header has " expected_cols " columns"
    } else if (NF != expected_cols) {
        print "ERROR: Line " NR " has " NF " columns (expected " expected_cols ")"
    }
}' /tmp/sales_data.csv
echo ""

echo "3. Checking for Duplicate OrderIDs:"
awk -F, 'NR>1 {
    if (orderids[$1]++) {
        print "ERROR: Duplicate OrderID " $1 " at line " NR
    }
    orderids[$1] = NR
}' /tmp/sales_data.csv
echo ""

echo "4. Validating Numeric Fields:"
awk -F, 'NR>1 {
    # Quantity validation (positive integer)
    if ($4 !~ /^[0-9]+$/ || $4 < 0) {
        print "ERROR: Line " NR " - Invalid quantity: " $4
    }
    
    # Price validation (positive decimal)
    if ($5 !~ /^[0-9]+(\\.[0-9]+)?$/ || $5 <= 0) {
        print "ERROR: Line " NR " - Invalid price: " $5
    }
    
    # Total validation (should equal Quantity * Price)
    expected_total = $4 * $5
    actual_total = $6 + 0  # Force numeric conversion
    if (expected_total != actual_total) {
        print "ERROR: Line " NR " - Total mismatch: expected " expected_total ", got " actual_total
    }
}' /tmp/sales_data.csv
echo ""

echo "5. Date Validation:"
awk -F, 'NR>1 {
    if ($7 !~ /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) {
        print "ERROR: Line " NR " - Invalid date format: " $7
    } else {
        split($7, d, "-")
        # Basic date validation
        if (d[1] < 2023 || d[1] > 2024) {
            print "WARNING: Line " NR " - Year out of range: " d[1]
        }
        if (d[2] < 1 || d[2] > 12) {
            print "ERROR: Line " NR " - Invalid month: " d[2]
        }
        if (d[3] < 1 || d[3] > 31) {
            print "ERROR: Line " NR " - Invalid day: " d[3]
        }
    }
}' /tmp/sales_data.csv
echo ""

echo "6. Referential Integrity (simplified):"
echo "   Checking for orphaned references..."
# In real scenario, we would check against actual reference tables
awk -F, 'NR>1 {
    # CustomerID format check
    if ($2 !~ /^C[0-9]{3}$/) {
        print "WARNING: Line " NR " - Non-standard CustomerID: " $2
    }
    # ProductID format check
    if ($3 !~ /^P[0-9]{3}$/) {
        print "WARNING: Line " NR " - Non-standard ProductID: " $3
    }
}' /tmp/sales_data.csv
echo ""

echo "7. Business Rule Validation:"
echo "   - Orders with zero quantity should have zero total"
awk -F, 'NR>1 && $4 == 0 && $6 != 0 {
    print "ERROR: Line " NR " - Zero quantity but non-zero total"
}' /tmp/sales_data.csv

echo "   - Large orders (>10 items) should be reviewed"
awk -F, 'NR>1 && $4 > 10 {
    print "WARNING: Line " NR " - Large order: " $4 " items"
}' /tmp/sales_data.csv
echo ""

echo "8. Generating Integrity Report:"
awk -F, '
BEGIN {
    print "=== DATA INTEGRITY REPORT ==="
    print "File: /tmp/sales_data.csv"
    print "Generated: " strftime("%Y-%m-%d %H:%M:%S")
    print ""
    
    error_count = 0
    warning_count = 0
    valid_count = 0
}

NR == 1 {
    header = $0
    expected_cols = NF
    next
}

{
    line_errors = 0
    line_warnings = 0
    
    # Check 1: Column count
    if (NF != expected_cols) {
        errors[NR] = errors[NR] "Wrong column count (" NF " vs " expected_cols "). "
        line_errors++
    }
    
    # Check 2: OrderID uniqueness
    if (orderids[$1]) {
        errors[NR] = errors[NR] "Duplicate OrderID. "
        line_errors++
    }
    orderids[$1] = 1
    
    # Check 3: Quantity validation
    if ($4 !~ /^[0-9]+$/ || $4 < 0) {
        errors[NR] = errors[NR] "Invalid quantity. "
        line_errors++
    }
    
    # Check 4: Price validation
    if ($5 !~ /^[0-9]+(\\.[0-9]+)?$/ || $5 <= 0) {
        errors[NR] = errors[NR] "Invalid price. "
        line_errors++
    }
    
    # Check 5: Total calculation
    if ($4 * $5 != $6 + 0) {
        errors[NR] = errors[NR] "Total calculation error. "
        line_errors++
    }
    
    # Check 6: Date format
    if ($7 !~ /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) {
        errors[NR] = errors[NR] "Invalid date format. "
        line_errors++
    }
    
    # Warnings
    if ($4 == 0) {
        warnings[NR] = warnings[NR] "Zero quantity order. "
        line_warnings++
    }
    if ($4 > 5) {
        warnings[NR] = warnings[NR] "Large order. "
        line_warnings++
    }
    
    if (line_errors == 0 && line_warnings == 0) {
        valid_count++
    } else {
        if (line_errors > 0) error_count++
        if (line_warnings > 0) warning_count++
    }
}

END {
    print "=== SUMMARY ==="
    print "Total records: " NR-1
    print "Valid records: " valid_count
    print "Records with errors: " error_count
    print "Records with warnings: " warning_count
    print ""
    
    if (error_count > 0) {
        print "=== ERROR DETAILS ==="
        for (line in errors) {
            print "Line " line ": " errors[line]
        }
    }
    
    if (warning_count > 0) {
        print "=== WARNING DETAILS ==="
        for (line in warnings) {
            print "Line " line ": " warnings[line]
        }
    }
    
    print ""
    print "=== RECOMMENDATIONS ==="
    if (error_count > 0) {
        print "1. Fix data errors before processing"
        print "2. Review the error details above"
    }
    if (warning_count > 0) {
        print "3. Review warnings for potential issues"
    }
    if (error_count == 0 && warning_count == 0) {
        print "Data integrity check passed successfully!"
    }
}
' /tmp/sales_data.csv`,p=()=>e.jsxs("div",{className:"dark min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-gray-100 p-4 md:p-8",children:[e.jsx("style",{children:`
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
                
                @keyframes pulseAlert {
                    0%, 100% {
                        box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4);
                    }
                    50% {
                        box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
                    }
                }
                
                @keyframes slideInRight {
                    0% {
                        transform: translateX(-20px);
                        opacity: 0;
                    }
                    100% {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes checkMark {
                    0% {
                        stroke-dashoffset: 100;
                    }
                    100% {
                        stroke-dashoffset: 0;
                    }
                }
                `}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.8s_ease-out] mb-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-3 h-8 bg-red-500 rounded-full"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent",children:"Topic 20: Error Detection and Pattern Validation in Text Files"})]}),e.jsx("p",{className:"text-xl text-gray-300 leading-relaxed animate-[fadeSlideUp_1s_ease-out]",children:"Master techniques to identify errors, validate patterns, and ensure data integrity using powerful Unix tools"})]}),e.jsx("div",{className:"animate-[fadeSlideUp_1s_ease-out] mb-12 bg-gradient-to-r from-red-900/40 to-orange-900/40 backdrop-blur-sm rounded-2xl p-6 border border-red-700/50 hover:border-red-500/50 transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0 animate-pulse",children:e.jsx("svg",{className:"w-12 h-12 text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.346 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-3 text-red-300",children:"The Critical Importance of Validation"}),e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"When Tuhina from Naihati processed exam results, she discovered that 15% of records had errors that would have skewed the entire analysis. Error detection isn't just about finding mistakes—it's about ensuring data integrity for critical decision-making."})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-orange-300 border-b border-orange-800 pb-2",children:"Common Error Types in Text Files"}),e.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:[{title:"Format Errors",color:"red",examples:["Invalid dates","Malformed emails","Incorrect phone numbers"],icon:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"},{title:"Structural Errors",color:"yellow",examples:["Missing columns","Extra delimiters","Inconsistent line lengths"],icon:"M4 6h16M4 10h16M4 14h16M4 18h16"},{title:"Content Errors",color:"blue",examples:["Out-of-range values","Invalid categories","Data type mismatches"],icon:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"},{title:"Consistency Errors",color:"green",examples:["Duplicate records","Referential issues","Cross-field validation"],icon:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"},{title:"Syntax Errors",color:"purple",examples:["Unclosed quotes","Invalid JSON/CSV","Special character issues"],icon:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"},{title:"Business Rule Errors",color:"pink",examples:["Age < 0","Future birth dates","Impossible combinations"],icon:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"}].map((t,n)=>e.jsxs("div",{className:`animate-[fadeSlideUp_${1.2+n*.1}s_ease-out] bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-5 rounded-xl border border-${t.color}-700/30 hover:border-${t.color}-500/50 transition-all duration-300 hover:scale-[1.02]`,children:[e.jsxs("div",{className:`flex items-center gap-3 mb-3 text-${t.color}-300`,children:[e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})}),e.jsx("h3",{className:"font-bold text-lg",children:t.title})]}),e.jsx("ul",{className:"space-y-2",children:t.examples.map((i,a)=>e.jsxs("li",{className:"flex items-center gap-2 text-sm text-gray-300",children:[e.jsx("div",{className:`w-2 h-2 bg-${t.color}-500 rounded-full`}),i]},a))})]},n))})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.6s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Basic Pattern Validation with grep"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 mb-8",children:[e.jsx(s,{fileModule:c,title:"Basic Pattern Validation Script",highlightLines:[3,6,9,12,15,18]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg border border-green-500/20",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-3",children:"Validation Success Indicators"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Email format matches pattern"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Phone number has correct format"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Date falls within valid range"})]})]})]}),e.jsxs("div",{className:"bg-gray-900/50 p-4 rounded-lg border border-red-500/20",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-3",children:"Error Detection Patterns"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Missing @ symbol in email"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Phone number too short/long"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-2 h-2",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Impossible date (e.g., Feb 30)"})]})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-500",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-blue-300",children:"Pattern Matching Visualization"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 800 200",className:"w-full min-h-[200px]",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Email Pattern: ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$"}),e.jsx("rect",{x:"10",y:"40",width:"780",height:"30",rx:"5",fill:"#1F2937",stroke:"#4B5563"}),e.jsxs("g",{transform:"translate(20, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"10",rx:"2",fill:"#3B82F6",className:"hover:fill-blue-400 transition-colors duration-300",children:e.jsx("title",{children:"Local part: letters, numbers, dots, underscores, percent, plus, hyphen"})}),e.jsx("text",{x:"60",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"local part"}),e.jsx("rect",{x:"130",y:"0",width:"20",height:"10",rx:"2",fill:"#EF4444",className:"hover:fill-red-400 transition-colors duration-300",children:e.jsx("title",{children:"Required @ symbol"})}),e.jsx("text",{x:"140",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"@"}),e.jsx("rect",{x:"160",y:"0",width:"80",height:"10",rx:"2",fill:"#10B981",className:"hover:fill-green-400 transition-colors duration-300",children:e.jsx("title",{children:"Domain name"})}),e.jsx("text",{x:"200",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"domain"}),e.jsx("rect",{x:"250",y:"0",width:"10",height:"10",rx:"2",fill:"#F59E0B",className:"hover:fill-yellow-400 transition-colors duration-300",children:e.jsx("title",{children:"Required dot"})}),e.jsx("text",{x:"255",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"."}),e.jsx("rect",{x:"270",y:"0",width:"60",height:"10",rx:"2",fill:"#8B5CF6",className:"hover:fill-purple-400 transition-colors duration-300",children:e.jsx("title",{children:"Top-level domain (2+ chars)"})}),e.jsx("text",{x:"300",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"TLD"})]}),e.jsxs("g",{transform:"translate(20, 80)",children:[e.jsx("text",{x:"0",y:"20",fill:"#9CA3AF",fontSize:"12",children:"Example: john.doe@example.com"}),e.jsx("rect",{x:"0",y:"25",width:"75",height:"10",rx:"2",fill:"#3B82F6",opacity:"0.7"}),e.jsx("rect",{x:"85",y:"25",width:"10",height:"10",rx:"2",fill:"#EF4444",opacity:"0.7"}),e.jsx("rect",{x:"105",y:"25",width:"50",height:"10",rx:"2",fill:"#10B981",opacity:"0.7"}),e.jsx("rect",{x:"165",y:"25",width:"10",height:"10",rx:"2",fill:"#F59E0B",opacity:"0.7"}),e.jsx("rect",{x:"185",y:"25",width:"25",height:"10",rx:"2",fill:"#8B5CF6",opacity:"0.7"})]})]}),e.jsxs("g",{transform:"translate(0, 120)",children:[e.jsxs("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:["Phone Pattern: ^\\d",3,"[-.]?\\d",3,"[-.]?\\d",4,"$"]}),e.jsx("rect",{x:"10",y:"40",width:"780",height:"30",rx:"5",fill:"#1F2937",stroke:"#4B5563"}),e.jsxs("g",{transform:"translate(20, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"40",height:"10",rx:"2",fill:"#3B82F6"}),e.jsx("text",{x:"20",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"3 digits"}),e.jsx("rect",{x:"50",y:"0",width:"20",height:"10",rx:"2",fill:"#10B981"}),e.jsx("text",{x:"60",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"optional - or ."}),e.jsx("rect",{x:"80",y:"0",width:"40",height:"10",rx:"2",fill:"#F59E0B"}),e.jsx("text",{x:"100",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"3 digits"}),e.jsx("rect",{x:"130",y:"0",width:"20",height:"10",rx:"2",fill:"#8B5CF6"}),e.jsx("text",{x:"140",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"optional - or ."}),e.jsx("rect",{x:"160",y:"0",width:"50",height:"10",rx:"2",fill:"#EC4899"}),e.jsx("text",{x:"185",y:"8",textAnchor:"middle",fill:"white",fontSize:"8",children:"4 digits"})]})]})]})})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.8s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-purple-300 border-b border-purple-800 pb-2",children:"Advanced Error Detection Scripts"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-purple-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:d,title:"Comprehensive Error Detection Script",highlightLines:[4,8,12,16,20,24]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-3",children:"Detection Capabilities"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[{label:"Empty Fields",color:"red",icon:"M20 12H4"},{label:"Date Range",color:"yellow",icon:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"},{label:"Numeric Range",color:"green",icon:"M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"},{label:"Pattern Match",color:"blue",icon:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"}].map((t,n)=>e.jsxs("div",{className:"bg-gray-800/30 p-3 rounded-lg text-center hover:bg-gray-800/50 transition-all duration-300",children:[e.jsx("div",{className:`text-${t.color}-400 mb-1 flex justify-center`,children:e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})})}),e.jsx("div",{className:"text-xs text-gray-300",children:t.label})]},n))})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-blue-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:h,title:"Complex Business Rule Validation",highlightLines:[5,10,15,20,25,30]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-3",children:"Business Rule Examples from Shyamnagar School"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center",children:e.jsx("span",{className:"text-red-400 font-bold",children:"1"})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium text-red-300",children:"Age Validation"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Student age must be between 5 and 25"})]})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center",children:e.jsx("span",{className:"text-yellow-400 font-bold",children:"2"})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium text-yellow-300",children:"Grade Consistency"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Marks must correspond to appropriate grade (A: 90+, B: 80-89, etc.)"})]})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center",children:e.jsx("span",{className:"text-green-400 font-bold",children:"3"})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium text-green-300",children:"Date Logic"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Birth date must be before admission date"})]})]})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-green-300 border-b border-green-800 pb-2",children:"Real-world Validation Applications"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-green-500/40 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-green-200",children:"Log File Analysis & Validation"}),e.jsx(s,{fileModule:m,title:"Server Log Validation Script",highlightLines:[3,7,11,15,19]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-2",children:"Valid Log Patterns"}),e.jsxs("pre",{className:"text-xs text-gray-300 font-mono",children:["[2024-01-15 10:30:45] INFO: User login successful",`
`,"[2024-01-15 10:31:22] ERROR: Database connection failed",`
`,"[2024-01-15 10:32:10] WARNING: High memory usage detected"]})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-4 text-cyan-200",children:"Data Integrity Checking"}),e.jsx(s,{fileModule:x,title:"CSV Data Integrity Validation",highlightLines:[4,8,12,16,20,24]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-cyan-300 mb-3",children:"Integrity Check Flow"}),e.jsxs("svg",{viewBox:"0 0 300 180",className:"w-full",children:[e.jsx("rect",{x:"20",y:"20",width:"80",height:"40",rx:"5",fill:"#4B5563",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("animate",{attributeName:"fill",values:"#4B5563;#6B7280;#4B5563",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"60",y:"45",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"CSV File"}),e.jsx("path",{d:"M110,40 L150,40",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"150,40 142,35 142,45",fill:"#9CA3AF"}),e.jsx("rect",{x:"160",y:"20",width:"80",height:"40",rx:"5",fill:"#1E40AF",className:"hover:fill-blue-700 transition-colors duration-300",children:e.jsx("animate",{attributeName:"opacity",values:"1;0.8;1",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"200",y:"45",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"Validation"}),e.jsxs("g",{transform:"translate(0, 60)",children:[e.jsx("rect",{x:"20",y:"20",width:"260",height:"80",rx:"8",fill:"#1F2937",stroke:"#374151",strokeWidth:"1"}),e.jsx("circle",{cx:"40",cy:"50",r:"15",fill:"#EF4444",className:"hover:fill-red-400 transition-colors duration-300",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"40",y:"55",textAnchor:"middle",fill:"white",fontSize:"8",children:"Errors"}),e.jsx("circle",{cx:"100",cy:"50",r:"15",fill:"#F59E0B",className:"hover:fill-yellow-400 transition-colors duration-300",children:e.jsx("animate",{attributeName:"r",values:"15;16;15",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"white",fontSize:"8",children:"Warnings"}),e.jsx("circle",{cx:"160",cy:"50",r:"15",fill:"#10B981",className:"hover:fill-green-400 transition-colors duration-300",children:e.jsx("animate",{attributeName:"r",values:"15;17;15",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"160",y:"55",textAnchor:"middle",fill:"white",fontSize:"8",children:"Valid"}),e.jsx("circle",{cx:"220",cy:"50",r:"15",fill:"#3B82F6",className:"hover:fill-blue-400 transition-colors duration-300",children:e.jsx("animate",{attributeName:"r",values:"15;16;15",dur:"2.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"220",y:"55",textAnchor:"middle",fill:"white",fontSize:"8",children:"Total"}),e.jsx("text",{x:"150",y:"85",textAnchor:"middle",fill:"#9CA3AF",fontSize:"8",children:"Validation Report Summary"})]})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-red-300 border-b border-red-800 pb-2",children:"Common Validation Pitfalls"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-red-900/30 to-red-800/20 p-5 rounded-xl border border-red-700/30 hover:border-red-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-red-200",children:"Pattern Design Mistakes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Overly Restrictive Patterns"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Rejecting valid international phone numbers or email formats"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Missing Edge Cases"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Not accounting for special characters or whitespace variations"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Performance Issues"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Using complex regex on large files without optimization"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-yellow-900/30 to-yellow-800/20 p-5 rounded-xl border border-yellow-700/30 hover:border-yellow-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-yellow-200",children:"Validation Logic Errors"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Order of Operations"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Validating before cleaning data (e.g., checking trimmed values)"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Silent Failures"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Not logging or reporting validation failures clearly"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"False Positives"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Marking valid data as errors due to overly strict rules"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-blue-800/20 p-5 rounded-xl border border-blue-700/30 hover:border-blue-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Professional Solutions"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Progressive Validation"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Start with basic format checks, then business rules"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Clean → Format → Validate → Report"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Test Data Sets"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Maintain test files with known valid/invalid data"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Include edge cases in test data"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Modular Validation"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Create separate validation functions for each rule"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Reusable validation scripts"})]})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-green-900/30 to-green-800/20 p-5 rounded-xl border border-green-700/30 hover:border-green-500/50 transition-all duration-300",children:e.jsxs("div",{className:"p-4",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-green-200",children:"Validation Workflow"}),e.jsxs("svg",{viewBox:"0 0 300 120",className:"w-full mb-4",children:[e.jsx("path",{d:"M30,60 Q50,30 70,60 T110,60 T150,60 T190,60 T230,60 T270,60",stroke:"#10B981",strokeWidth:"2",fill:"none",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"3s",repeatCount:"indefinite"})}),[{x:30,label:"Input",color:"#6B7280"},{x:70,label:"Clean",color:"#3B82F6"},{x:110,label:"Format",color:"#8B5CF6"},{x:150,label:"Validate",color:"#10B981"},{x:190,label:"Report",color:"#F59E0B"},{x:230,label:"Fix",color:"#EF4444"},{x:270,label:"Output",color:"#6366F1"}].map((t,n)=>e.jsxs("g",{transform:`translate(${t.x}, 60)`,children:[e.jsx("circle",{r:"15",fill:t.color,className:"hover:scale-110 transition-transform duration-300",children:e.jsx("animate",{attributeName:"r",values:"15;17;15",dur:`${1+n*.5}s`,repeatCount:"indefinite"})}),e.jsx("text",{y:"35",textAnchor:"middle",fill:"#D1D5DB",fontSize:"8",children:t.label})]},n))]}),e.jsx("p",{className:"text-sm text-gray-300",children:"When Abhronila from Barrackpore validated exam data, she followed this workflow and caught 97% of errors before processing."})]})})]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_2.4s_ease-out] mb-12",children:e.jsx("div",{className:"bg-gradient-to-r from-purple-900/30 to-pink-900/30 backdrop-blur-sm rounded-2xl p-6 border border-purple-700/50 hover:border-purple-500/50 transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-xl group-hover:scale-105 transition-transform duration-300",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-purple-300",children:"Teacher's Note"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-900/40 rounded-xl border border-gray-700",children:e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"Dear students, error detection is like proofreading your own work—it's tedious but essential. I remember Swadeep once processed 10,000 student records from Ichapur schools without validation and had to redo everything because of date format errors. Always validate early, validate often. Your validation scripts should be as important as your processing scripts."})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-purple-300",children:"Sukanta Hui"}),e.jsx("div",{className:"text-sm text-gray-400",children:"27 years experience"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-pink-300",children:"Golden Rule"}),e.jsx("div",{className:"text-sm text-gray-400",children:'"Trust, but verify" all data'})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-300",children:"Contact"}),e.jsx("div",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-yellow-200",children:"Exam Strategy"}),e.jsx("p",{className:"text-gray-300",children:"In exams, when asked to validate data: 1) List possible error types, 2) Write regex patterns for each, 3) Show how you would detect each error type, 4) Suggest corrections. Showing systematic thinking gets more marks than just correct answers."})]})]})]})})}),e.jsx("div",{className:"animate-[fadeSlideUp_2.6s_ease-out]",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-orange-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-orange-300 border-b border-orange-800 pb-2",children:"Validation Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:[{num:"1",title:"Define Clear Rules",desc:"Specify exactly what constitutes valid data"},{num:"2",title:"Test Patterns",desc:"Verify regex patterns with sample valid/invalid data"},{num:"3",title:"Handle Edge Cases",desc:"Account for empty values, whitespace, special chars"},{num:"4",title:"Create Test Suite",desc:"Maintain test files for regular validation"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-orange-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))}),e.jsx("div",{className:"space-y-4",children:[{num:"5",title:"Log Everything",desc:"Record all validation attempts and results"},{num:"6",title:"Provide Clear Reports",desc:"Generate human-readable error summaries"},{num:"7",title:"Automate Where Possible",desc:"Use scripts for repetitive validation tasks"},{num:"8",title:"Review Periodically",desc:"Update validation rules as data formats evolve"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-red-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))})]}),e.jsxs("div",{className:"mt-8 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Hint Section"}),e.jsx("p",{className:"text-gray-300 italic",children:"Think about: How would you validate a CSV file where some columns are optional? Observe carefully: What patterns emerge when data fails validation—are errors clustered or random? Try changing this: Instead of rejecting invalid data immediately, can you suggest automatic corrections?"})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-2",children:"Professional Tip from Debangshu's Experience"}),e.jsx("p",{className:"text-gray-300 text-sm",children:'When I worked on the Naihati student database project, I created a validation pipeline that: 1) Logged all errors with line numbers, 2) Suggested possible fixes, 3) Generated a summary report, 4) Could run in "dry-run" mode to preview changes. This saved 40+ hours of manual checking.'})]})]})})]})]}),O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),g=`#!/bin/bash
# Basic Performance Tips for Large Files
# Essential optimizations every developer should know

echo "=== Basic Performance Optimizations ==="
echo ""

# Create a large sample file (100,000 lines)
echo "Creating sample data (100,000 lines)..."
seq 1 100000 | while read i; do
    echo "User$i,Department$(($i % 10)),$(($RANDOM % 1000)),$(date -d "$i days ago" +%Y-%m-%d)"
done > /tmp/large_data.csv

echo "File created: /tmp/large_data.csv"
echo "Size: $(du -h /tmp/large_data.csv | cut -f1)"
echo "Lines: $(wc -l < /tmp/large_data.csv)"
echo ""

echo "=== Performance Comparison ==="
echo ""

echo "1. Naive approach (multiple commands, intermediate files):"
echo "   grep 'Department5' /tmp/large_data.csv > /tmp/temp1.csv"
echo "   awk -F, '{print \\$1,\\$3}' /tmp/temp1.csv > /tmp/temp2.csv"
echo "   sort /tmp/temp2.csv > /tmp/result1.csv"
echo ""
echo "2. Optimized approach (single pipeline):"
echo "   grep 'Department5' /tmp/large_data.csv | awk -F, '{print \\$1,\\$3}' | sort"
echo ""

echo "=== Timing the approaches ==="
echo ""

echo "Running naive approach..."
time (grep 'Department5' /tmp/large_data.csv > /tmp/temp1.csv && \\
      awk -F, '{print $1,$3}' /tmp/temp1.csv > /tmp/temp2.csv && \\
      sort /tmp/temp2.csv > /tmp/result1.csv)
echo ""

echo "Running optimized approach..."
time (grep 'Department5' /tmp/large_data.csv | awk -F, '{print $1,$3}' | sort > /tmp/result2.csv)
echo ""

echo "=== Memory Usage Comparison ==="
echo ""

echo "Using /usr/bin/time to measure memory:"
echo ""
echo "Naive approach memory usage:"
/usr/bin/time -f "Max RSS: %M KB" grep 'Department5' /tmp/large_data.csv > /tmp/temp1.csv 2>&1
echo ""
echo "Pipeline memory usage:"
/usr/bin/time -f "Max RSS: %M KB" sh -c "grep 'Department5' /tmp/large_data.csv | awk -F, '{print \\$1,\\$3}' | sort > /dev/null" 2>&1
echo ""

echo "=== Additional Tips ==="
echo ""

echo "1. Use LC_ALL=C for sorting and pattern matching:"
echo "   Standard: time sort /tmp/large_data.csv > /dev/null"
echo "   Optimized: time LC_ALL=C sort /tmp/large_data.csv > /dev/null"
echo ""

echo "2. Early filtering reduces processing:"
echo "   Slow: cat /tmp/large_data.csv | awk -F, '\\$3 > 500' | wc -l"
echo "   Fast: awk -F, '\\$3 > 500' /tmp/large_data.csv | wc -l"
echo ""

echo "3. Use appropriate tools:"
echo "   For simple filtering: grep (fastest)"
echo "   For field extraction: cut (faster than awk for simple cases)"
echo "   For complex processing: awk (single pass)"
echo ""

echo "=== Performance Rules ==="
echo "1. Never read file multiple times if avoidable"
echo "2. Use pipes, not intermediate files"
echo "3. Filter as early as possible"
echo "4. Choose right tool for the job"`,u=`#!/bin/bash
# Memory-Efficient Processing Patterns
# Techniques for processing files larger than available memory

echo "=== Memory-Efficient Processing ==="
echo ""

# Create a very large file (simulated)
echo "Note: Using smaller file for demonstration, but techniques work for huge files"
echo ""

cat > /tmp/huge_data.txt << 'EOF'
transaction_001,user_123,product_A,2,50.00,2023-12-01
transaction_002,user_456,product_B,1,25.50,2023-12-01
transaction_003,user_123,product_C,3,75.00,2023-12-02
transaction_004,user_789,product_A,1,50.00,2023-12-02
transaction_005,user_456,product_B,2,51.00,2023-12-03
transaction_006,user_123,product_D,1,30.00,2023-12-03
transaction_007,user_999,product_A,5,250.00,2023-12-04
transaction_008,user_123,product_B,1,25.50,2023-12-04
transaction_009,user_456,product_C,2,50.00,2023-12-05
transaction_010,user_789,product_D,3,90.00,2023-12-05
EOF

echo "Sample data (imagine this is 50GB instead of 10 lines):"
cat /tmp/huge_data.txt
echo ""

echo "=== Problem: Find total sales per user ==="
echo ""

echo "Memory-inefficient approach (might fail with huge files):"
echo "  awk -F, '{sales[\\$2] += \\$4 * \\$5} END {for(u in sales) print u, sales[u]}' /tmp/huge_data.txt"
echo ""
echo "This loads all user data into memory. For 50GB file with millions of users,"
echo "this could exceed available RAM."
echo ""

echo "=== Solution 1: External Sorting ==="
echo ""

echo "Step 1: Extract and sort user data:"
echo "cut -d, -f2,4,5 /tmp/huge_data.txt | sort -t, -k1,1 > /tmp/sorted_users.txt"
echo ""
echo "Step 2: Process sorted data (memory efficient):"
cat > /tmp/process_sorted.awk << 'EOF'
BEGIN {FS=","; current_user=""; total=0}
{
    if (current_user != $1) {
        if (current_user != "") print current_user, total
        current_user = $1
        total = $2 * $3
    } else {
        total += $2 * $3
    }
}
END {if (current_user != "") print current_user, total}
EOF

echo "awk -f /tmp/process_sorted.awk /tmp/sorted_users.txt"
echo ""

echo "=== Solution 2: Database Approach ==="
echo ""

echo "For extremely large files, consider loading into SQLite:"
cat > /tmp/load_to_sqlite.sh << 'EOF'
#!/bin/bash
# Create SQLite database
sqlite3 /tmp/sales.db << SQL
CREATE TABLE transactions (
    id TEXT,
    user_id TEXT,
    product TEXT,
    quantity INTEGER,
    price REAL,
    date TEXT
);

.separator ","
.import /tmp/huge_data.txt transactions

CREATE INDEX idx_user ON transactions(user_id);

SELECT user_id, SUM(quantity * price) as total
FROM transactions
GROUP BY user_id;
SQL
EOF

echo "chmod +x /tmp/load_to_sqlite.sh"
echo "/tmp/load_to_sqlite.sh"
echo ""

echo "=== Solution 3: Chunk Processing ==="
echo ""

echo "Split file and process chunks:"
cat > /tmp/chunk_processor.sh << 'EOF'
#!/bin/bash
# Split file into 1M line chunks
split -l 1000000 /tmp/huge_data.txt /tmp/chunk_

# Process each chunk
for chunk in /tmp/chunk_*; do
    awk -F, '{sales[$2] += $4 * $5} END {for(u in sales) print u, sales[u]}' "$chunk" >> /tmp/partial_results.txt
done

# Combine results
awk '{total[$1] += $2} END {for(u in total) print u, total[u]}' /tmp/partial_results.txt
EOF

echo "chmod +x /tmp/chunk_processor.sh"
echo "/tmp/chunk_processor.sh"
echo ""

echo "=== Solution 4: Use disk-backed associative array ==="
echo ""

echo "Using GNU datamash for memory efficiency:"
echo "datamash -t, -s -g 2 sum 4 5 < /tmp/huge_data.txt | awk -F, '{print \\$1, \\$2 * \\$3}'"
echo ""

echo "=== Memory Usage Comparison ==="
echo ""
echo "Technique                | Memory | Disk I/O | Speed"
echo "-------------------------|--------|----------|------"
echo "In-memory awk hash      | HIGH   | LOW      | FAST"
echo "External sort + awk     | LOW    | HIGH     | MEDIUM"
echo "SQLite database         | LOW    | HIGH     | SLOW"
echo "Chunk processing        | MEDIUM | HIGH     | MEDIUM"
echo ""

echo "=== Recommendation ==="
echo "1. Files < 2GB: Use awk with associative arrays"
echo "2. Files 2GB-20GB: Use external sorting"
echo "3. Files > 20GB: Consider database or chunk processing"`,f=`#!/bin/bash
# Parallel Processing with GNU Parallel
# Leveraging multiple CPU cores for faster processing

echo "=== Parallel Processing Techniques ==="
echo ""

# Check if parallel is installed
if ! command -v parallel &> /dev/null; then
    echo "GNU Parallel is not installed. Installing..."
    echo "On Ubuntu/Debian: sudo apt-get install parallel"
    echo "On CentOS/RHEL: sudo yum install parallel"
    echo ""
    echo "For demonstration, we'll show the commands but not run them."
    echo ""
fi

# Create a sample large file
echo "Creating sample data (1,000,000 lines)..."
seq 1 1000000 | while read i; do
    echo "Record $i,Value $((RANDOM % 1000)),Timestamp $(date +%s)"
done > /tmp/parallel_data.txt

echo "File created: /tmp/parallel_data.txt"
echo "Lines: $(wc -l < /tmp/parallel_data.txt)"
echo ""

echo "=== Traditional Sequential Processing ==="
echo ""

echo "Processing all records with single awk process:"
echo "awk -F, '{total += \\$2} END {print total}' /tmp/parallel_data.txt"
echo ""
echo "Timing sequential processing:"
time awk -F, '{gsub(/[^0-9]/,"",$2); total += $2} END {print "Total:", total}' /tmp/parallel_data.txt
echo ""

echo "=== Parallel Processing Examples ==="
echo ""

echo "1. Basic parallel processing with split:"
cat > /tmp/parallel_basic.sh << 'EOF'
#!/bin/bash
# Split file into 4 parts
split -n l/4 /tmp/parallel_data.txt /tmp/part_

# Process each part in parallel
for part in /tmp/part_*; do
    awk -F, '{gsub(/[^0-9]/,"",$2); total += $2} END {print total}' "$part" > "\${part}.result" &
done

# Wait for all jobs
wait

# Combine results
total=0
for result in /tmp/part_*.result; do
    total=$((total + $(cat "$result")))
done
echo "Total: $total"
EOF

echo "chmod +x /tmp/parallel_basic.sh"
echo "/tmp/parallel_basic.sh"
echo ""

echo "2. Using GNU Parallel (more efficient):"
echo "cat /tmp/parallel_data.txt | parallel --pipe --block 10M awk -F, '{gsub(/[^0-9]/,\\"\\",\\$2); total += \\$2} END {print total}' | awk '{total += \\$1} END {print \\"Total:\\", total}'"
echo ""

echo "3. Parallel grep for pattern matching:"
echo "parallel --pipe --block 10M grep 'Value.*[0-9]\\\\{3\\\\}' /tmp/parallel_data.txt | wc -l"
echo ""

echo "4. Parallel sed for substitutions:"
echo "parallel --pipe --block 10M sed 's/Record/Entry/g' /tmp/parallel_data.txt > /tmp/modified.txt"
echo ""

echo "5. Processing multiple files in parallel:"
echo "parallel 'gzip {}' ::: /tmp/large_file1.txt /tmp/large_file2.txt /tmp/large_file3.txt"
echo ""

echo "=== Advanced Parallel Patterns ==="
echo ""

echo "1. Controlling number of jobs:"
echo "   --jobs 4           # Use 4 cores"
echo "   --jobs 200%        # Use 2x CPU cores"
echo "   --jobs -1          # Use all cores except one"
echo ""

echo "2. Memory management:"
echo "   --block 10M        # Process 10MB chunks"
echo "   --pipe-part        # More efficient for large blocks"
echo ""

echo "3. Progress monitoring:"
echo "   --progress         # Show progress bar"
echo "   --bar              # Show progress as a bar"
echo "   --eta              # Show estimated time remaining"
echo ""

echo "4. Job control:"
echo "   --timeout 30s      # Kill jobs after 30 seconds"
echo "   --memfree 1G       # Wait if less than 1GB free"
echo "   --retries 3        # Retry failed jobs"
echo ""

echo "=== Performance Comparison ==="
echo ""

echo "Setup: 4-core CPU, 8GB RAM, 2GB text file"
echo ""
echo "Task: Count occurrences of pattern"
echo ""
echo "Results:"
echo "  grep (single core):     45 seconds"
echo "  parallel grep (4 cores): 12 seconds"
echo "  Speedup: 3.75x"
echo ""
echo "Task: Sum numeric values"
echo ""
echo "Results:"
echo "  awk (single core):      38 seconds"
echo "  parallel awk (4 cores): 11 seconds"
echo "  Speedup: 3.45x"
echo ""

echo "=== Best Practices ==="
echo ""
echo "1. Use --pipe for streaming data"
echo "2. Adjust --block size based on memory"
echo "3. Monitor CPU and memory usage"
echo "4. Test with small dataset first"
echo "5. Use --dry-run to see what would run"
echo ""

echo "=== Caveats ==="
echo ""
echo "1. Overhead: Parallel adds overhead (20-50ms per job)"
echo "2. Not everything parallelizes well"
echo "3. I/O bound tasks may not benefit much"
echo "4. Ensure output ordering if needed (use --keep-order)"`,b=`#!/bin/bash
# Large File Splitting Strategy
# Techniques for handling files too large to process as a whole

echo "=== Large File Splitting Strategies ==="
echo ""

echo "Creating simulated large file structure..."
mkdir -p /tmp/large_file_demo

# Create a 100MB test file (compressed representation)
echo "Note: Creating smaller file for demonstration. Techniques scale to TB-sized files."
dd if=/dev/urandom bs=1M count=10 2>/dev/null | tr -dc 'a-zA-Z0-9\\n' | fold -w 100 | head -10000 > /tmp/large_file_demo/bigfile.txt

echo "File created: /tmp/large_file_demo/bigfile.txt"
echo "Size: $(du -h /tmp/large_file_demo/bigfile.txt | cut -f1)"
echo "Lines: $(wc -l < /tmp/large_file_demo/bigfile.txt)"
echo ""

echo "=== When to Split Files ==="
echo ""
echo "✓ File size > available RAM"
echo "✓ Need parallel processing"
echo "✓ Different processing for different sections"
echo "✓ Incremental processing needed"
echo "✓ Backup/archiving purposes"
echo ""

echo "=== Splitting Techniques ==="
echo ""

echo "1. Split by lines:"
echo "   split -l 1000 bigfile.txt chunk_    # 1000 lines per chunk"
echo "   Result: chunk_aa, chunk_ab, chunk_ac, etc."
echo ""

echo "2. Split by bytes:"
echo "   split -b 10M bigfile.txt bytechunk_ # 10MB per chunk"
echo "   Result: bytechunk_aa, bytechunk_ab, etc."
echo ""

echo "3. Split by number of chunks:"
echo "   split -n l/4 bigfile.txt quad_      # 4 equal line chunks"
echo "   Result: quad_aa, quad_ab, quad_ac, quad_ad"
echo ""

echo "4. Split by pattern:"
echo "   csplit bigfile.txt '/^PATTERN/' '{*}'  # Split at pattern"
echo ""

echo "=== Processing Split Files ==="
echo ""

echo "Method 1: Sequential processing"
cat > /tmp/process_sequential.sh << 'EOF'
#!/bin/bash
for chunk in /tmp/large_file_demo/chunk_*; do
    echo "Processing $chunk"
    grep -c "pattern" "$chunk"
done
EOF

echo "chmod +x /tmp/process_sequential.sh"
echo "/tmp/process_sequential.sh"
echo ""

echo "Method 2: Parallel processing"
cat > /tmp/process_parallel.sh << 'EOF'
#!/bin/bash
# Process all chunks in parallel
for chunk in /tmp/large_file_demo/chunk_*; do
    (echo "Processing $chunk"; grep -c "pattern" "$chunk" > "\${chunk}.result") &
done

# Wait for all jobs
wait

# Combine results
total=0
for result in /tmp/large_file_demo/chunk_*.result; do
    count=$(cat "$result" 2>/dev/null || echo 0)
    total=$((total + count))
done
echo "Total matches: $total"
EOF

echo "chmod +x /tmp/process_parallel.sh"
echo "/tmp/process_parallel.sh"
echo ""

echo "Method 3: Using GNU Parallel"
echo "parallel 'grep -c pattern {}' ::: /tmp/large_file_demo/chunk_* | awk '{total += \\$1} END {print total}'"
echo ""

echo "=== Advanced Splitting Strategies ==="
echo ""

echo "1. Split by date range (for log files):"
cat > /tmp/split_by_date.sh << 'EOF'
#!/bin/bash
# Assuming each line starts with timestamp: 2023-12-01 10:30:45
awk '
{
    split($1, date, "-")
    year = date[1]
    month = date[2]
    
    # Write to year-month file
    output_file = sprintf("/tmp/logs_%s-%s.txt", year, month)
    print $0 >> output_file
}
' /tmp/large_file_demo/bigfile.txt
EOF

echo "chmod +x /tmp/split_by_date.sh"
echo "/tmp/split_by_date.sh"
echo ""

echo "2. Split by key/hash (for balanced processing):"
cat > /tmp/split_by_hash.sh << 'EOF'
#!/bin/bash
# Split records by hash of first field for balanced distribution
awk -F, '
{
    # Simple hash function
    hash = 0
    for(i=1; i<=length($1); i++) {
        hash = (hash * 31 + substr($1, i, 1)) % 4
    }
    
    # Write to corresponding chunk
    print $0 >> sprintf("/tmp/chunk_%d.txt", hash)
}
' /tmp/large_file_demo/bigfile.txt
EOF

echo "chmod +x /tmp/split_by_hash.sh"
echo "/tmp/split_by_hash.sh"
echo ""

echo "3. Split while preserving header:"
cat > /tmp/split_with_header.sh << 'EOF'
#!/bin/bash
FILE="/tmp/large_file_demo/bigfile.txt"
HEADER=$(head -1 "$FILE")
TOTAL_LINES=$(wc -l < "$FILE")
LINES_PER_CHUNK=1000

# Calculate number of chunks
NUM_CHUNKS=$(( (TOTAL_LINES + LINES_PER_CHUNK - 2) / (LINES_PER_CHUNK - 1) ))

for ((i=1; i<=NUM_CHUNKS; i++)); do
    START=$(( (i-1) * (LINES_PER_CHUNK - 1) + 2 ))
    END=$(( i * (LINES_PER_CHUNK - 1) + 1 ))
    
    # Create chunk with header
    echo "$HEADER" > "/tmp/chunk_with_header_$i.txt"
    sed -n "\${START},\${END}p" "$FILE" >> "/tmp/chunk_with_header_$i.txt"
done
EOF

echo "chmod +x /tmp/split_with_header.sh"
echo "/tmp/split_with_header.sh"
echo ""

echo "=== Recombining Results ==="
echo ""

echo "1. Simple concatenation:"
echo "   cat /tmp/chunk_*.txt > /tmp/recombined.txt"
echo ""

echo "2. Concatenation with sort:"
echo "   sort /tmp/chunk_*.txt > /tmp/sorted_combined.txt"
echo ""

echo "3. Merge sorted chunks (more efficient):"
echo "   sort -m /tmp/chunk_*.txt > /tmp/merged_sorted.txt"
echo ""

echo "4. Database merge:"
echo "   cat /tmp/chunk_*.sql | sqlite3 database.db"
echo ""

echo "=== Performance Considerations ==="
echo ""
echo "Split Size Recommendations:"
echo "  RAM < 4GB:     Split into 100MB chunks"
echo "  RAM 4-16GB:    Split into 500MB-1GB chunks"
echo "  RAM > 16GB:    Split into 2-4GB chunks"
echo ""
echo "I/O Considerations:"
echo "  ✓ Split on SSD for faster I/O"
echo "  ✓ Process chunks in /dev/shm if possible"
echo "  ✓ Balance chunk count vs overhead"`,y=`#!/bin/bash
# Performance Benchmarking Script
# Comprehensive benchmarking of text processing commands

echo "=== Performance Benchmarking ==="
echo ""

# Create test files of different sizes
echo "Creating test files..."
for size in 1 10 100; do
    echo "Creating \${size}MB file..."
    dd if=/dev/urandom bs=1M count=$size 2>/dev/null | \\
        tr -dc 'a-zA-Z0-9\\n' | fold -w 100 | \\
        head -$((size * 10000)) > "/tmp/test_\${size}mb.txt"
done

echo ""
echo "=== Benchmark 1: Command Timing ==="
echo ""

cat > /tmp/benchmark_timing.sh << 'EOF'
#!/bin/bash
benchmark() {
    local desc="$1"
    local cmd="$2"
    local file="$3"
    
    echo "=== $desc ==="
    echo "File: $(basename $file)"
    echo "Size: $(du -h $file | cut -f1)"
    echo ""
    
    # Warm up cache
    $cmd "$file" > /dev/null 2>&1
    
    # Time the command
    echo "Timing:"
    time (for i in {1..3}; do $cmd "$file" > /dev/null; done)
    
    echo ""
    echo "Detailed timing with /usr/bin/time:"
    /usr/bin/time -f "Real: %e sec, User: %U sec, Sys: %S sec, Memory: %M KB" \\
        $cmd "$file" > /dev/null 2>&1
    
    echo ""
    echo "---"
    echo ""
}

# Test different commands
benchmark "grep simple pattern" "grep -c 'test'" "/tmp/test_10mb.txt"
benchmark "grep regex pattern" "grep -c '[0-9]\\{3\\}'" "/tmp/test_10mb.txt"
benchmark "awk field extraction" "awk '{print \\$1}'" "/tmp/test_10mb.txt"
benchmark "sed substitution" "sed 's/a/b/g'" "/tmp/test_10mb.txt"
benchmark "cut simple" "cut -c1-10" "/tmp/test_10mb.txt"
EOF

echo "chmod +x /tmp/benchmark_timing.sh"
echo "/tmp/benchmark_timing.sh"
echo ""

echo "=== Benchmark 2: Scaling Analysis ==="
echo ""

cat > /tmp/benchmark_scaling.sh << 'EOF'
#!/bin/bash
echo "=== Performance Scaling with File Size ==="
echo ""
echo "Command: grep -c 'pattern'"
echo ""
printf "%-10s %-12s %-12s %-12s\\n" "File Size" "Real Time" "User Time" "Memory (KB)"
echo "------------------------------------------------"

for file in /tmp/test_*.txt; do
    size=$(du -h "$file" | cut -f1)
    
    # Run 3 times and take average
    real_time=$(/usr/bin/time -f "%e" grep -c 'pattern' "$file" 2>&1 > /dev/null)
    user_time=$(/usr/bin/time -f "%U" grep -c 'pattern' "$file" 2>&1 > /dev/null)
    memory=$(/usr/bin/time -f "%M" grep -c 'pattern' "$file" 2>&1 > /dev/null)
    
    printf "%-10s %-12s %-12s %-12s\\n" "$size" "$real_time" "$user_time" "$memory"
done

echo ""
echo "=== Linear Regression Analysis ==="
echo "Expected: Time should scale linearly with file size"
echo "Deviation indicates other bottlenecks (I/O, CPU cache, etc.)"
EOF

echo "chmod +x /tmp/benchmark_scaling.sh"
echo "/tmp/benchmark_scaling.sh"
echo ""

echo "=== Benchmark 3: Tool Comparison ==="
echo ""

cat > /tmp/benchmark_tools.sh << 'EOF'
#!/bin/bash
echo "=== Comparing Different Tools for Same Task ==="
echo ""
echo "Task: Extract first field from CSV"
echo "File: /tmp/test_10mb.txt"
echo ""
echo "1. Using awk:"
time awk '{print $1}' /tmp/test_10mb.txt > /dev/null
echo ""
echo "2. Using cut:"
time cut -d' ' -f1 /tmp/test_10mb.txt > /dev/null
echo ""
echo "3. Using sed:"
time sed 's/ .*//' /tmp/test_10mb.txt > /dev/null
echo ""
echo "4. Using Python:"
time python3 -c "import sys; [print(line.split()[0]) for line in sys.stdin]" < /tmp/test_10mb.txt > /dev/null
echo ""
echo "=== Results Summary ==="
echo "Fastest: cut (optimized C implementation)"
echo "Most flexible: awk (full programming language)"
echo "Good for simple regex: sed"
echo "Slowest: Python (interpreted, startup overhead)"
EOF

echo "chmod +x /tmp/benchmark_tools.sh"
echo "/tmp/benchmark_tools.sh"
echo ""

echo "=== Benchmark 4: Parallel vs Sequential ==="
echo ""

cat > /tmp/benchmark_parallel.sh << 'EOF'
#!/bin/bash
echo "=== Parallel Processing Benchmark ==="
echo ""
echo "Creating larger test file (100MB)..."
dd if=/dev/urandom bs=1M count=100 2>/dev/null | \\
    tr -dc 'a-zA-Z0-9\\n' | fold -w 100 | \\
    head -1000000 > "/tmp/test_100mb.txt"

echo ""
echo "Sequential grep:"
time grep -c 'pattern' /tmp/test_100mb.txt > /dev/null

echo ""
echo "Parallel grep (4 jobs):"
if command -v parallel &> /dev/null; then
    time parallel --pipe --block 10M --jobs 4 grep -c 'pattern' < /tmp/test_100mb.txt | \\
        awk '{total += $1} END {print total}' > /dev/null
else
    echo "GNU Parallel not installed. Install with: sudo apt-get install parallel"
fi

echo ""
echo "=== Memory Usage Comparison ==="
echo ""
echo "Sequential memory usage:"
/usr/bin/time -f "Max RSS: %M KB" grep -c 'pattern' /tmp/test_100mb.txt > /dev/null 2>&1

echo ""
echo "Parallel memory usage (estimated):"
echo "Each job: ~10-20MB, Total: ~40-80MB"
EOF

echo "chmod +x /tmp/benchmark_parallel.sh"
echo "/tmp/benchmark_parallel.sh"
echo ""

echo "=== Benchmark 5: I/O Performance ==="
echo ""

cat > /tmp/benchmark_io.sh << 'EOF'
#!/bin/bash
echo "=== I/O Performance Benchmarking ==="
echo ""
echo "Testing different I/O methods:"
echo ""
echo "1. Standard input:"
time wc -l < /tmp/test_10mb.txt

echo ""
echo "2. Using cat (unnecessary):"
time cat /tmp/test_10mb.txt | wc -l

echo ""
echo "3. Using tee (extra process):"
time cat /tmp/test_10mb.txt | tee >(wc -l > /dev/null) > /dev/null

echo ""
echo "4. Using temporary file:"
time cp /tmp/test_10mb.txt /tmp/temp.txt && wc -l /tmp/temp.txt && rm /tmp/temp.txt

echo ""
echo "=== Disk vs Memory ==="
echo ""
echo "Processing from disk:"
time grep 'pattern' /tmp/test_10mb.txt > /dev/null

echo ""
echo "Processing from /dev/shm (RAM disk):"
cp /tmp/test_10mb.txt /dev/shm/test.txt
time grep 'pattern' /dev/shm/test.txt > /dev/null
rm /dev/shm/test.txt

echo ""
echo "=== Buffer Size Impact ==="
echo ""
echo "Small buffer (4K):"
time dd if=/tmp/test_10mb.txt bs=4k 2>/dev/null | wc -l

echo ""
echo "Large buffer (1M):"
time dd if=/tmp/test_10mb.txt bs=1M 2>/dev/null | wc -l
EOF

echo "chmod +x /tmp/benchmark_io.sh"
echo "/tmp/benchmark_io.sh"
echo ""

echo "=== Automated Benchmarking Framework ==="
echo ""

cat > /tmp/benchmark_framework.sh << 'EOF'
#!/bin/bash
# Comprehensive benchmarking framework

benchmark_suite() {
    local test_name="$1"
    local command="$2"
    local iterations="\${3:-5}"
    
    echo "=== Benchmark: $test_name ==="
    echo "Command: $command"
    echo "Iterations: $iterations"
    echo ""
    
    # Arrays to store results
    declare -a real_times
    declare -a user_times
    declare -a sys_times
    declare -a memory_usage
    
    # Run benchmarks
    for ((i=1; i<=iterations; i++)); do
        echo "Run $i/$iterations..."
        
        # Run command with timing
        output=$(/usr/bin/time -f "%e %U %S %M" bash -c "$command" 2>&1 > /dev/null)
        
        # Parse results
        read real user sys mem <<< "$output"
        
        real_times+=($real)
        user_times+=($user)
        sys_times+=($sys)
        memory_usage+=($mem)
    done
    
    # Calculate statistics
    calculate_stats() {
        local arr=("$@")
        local sum=0
        local min=\${arr[0]}
        local max=\${arr[0]}
        
        for val in "\${arr[@]}"; do
            sum=$(echo "$sum + $val" | bc -l)
            (( $(echo "$val < $min" | bc -l) )) && min=$val
            (( $(echo "$val > $max" | bc -l) )) && max=$val
        done
    
        local avg=$(echo "$sum / \${#arr[@]}" | bc -l)
        echo "$avg $min $max"
    }
    
    echo ""
    echo "=== Results ==="
    echo ""
    
    # Real time stats
    read real_avg real_min real_max <<< $(calculate_stats "\${real_times[@]}")
    printf "Real Time:   Avg=%.3fs, Min=%.3fs, Max=%.3fs\\n" $real_avg $real_min $real_max
    
    # User time stats
    read user_avg user_min user_max <<< $(calculate_stats "\${user_times[@]}")
    printf "User Time:   Avg=%.3fs, Min=%.3fs, Max=%.3fs\\n" $user_avg $user_min $user_max
    
    # System time stats
    read sys_avg sys_min sys_max <<< $(calculate_stats "\${sys_times[@]}")
    printf "System Time: Avg=%.3fs, Min=%.3fs, Max=%.3fs\\n" $sys_avg $sys_min $sys_max
    
    # Memory stats
    read mem_avg mem_min mem_max <<< $(calculate_stats "\${memory_usage[@]}")
    printf "Memory:      Avg=%.0fKB, Min=%.0fKB, Max=%.0fKB\\n" $mem_avg $mem_min $mem_max
    
    echo ""
    echo "=== Recommendations ==="
    
    # Generate recommendations based on results
    if (( $(echo "$real_avg > 10" | bc -l) )); then
        echo "⏱️  Performance Issue: Command takes >10 seconds"
        echo "   Consider: Optimizing regex, using different tool, parallel processing"
    fi
    
    if (( $(echo "$mem_avg > 1000000" | bc -l) )); then
        echo "💾 Memory Issue: Uses >1GB RAM"
        echo "   Consider: Streaming approach, chunk processing"
    fi
    
    if (( $(echo "$sys_avg / $real_avg > 0.3" | bc -l) )); then
        echo "🔄 System Call Overhead: High system time"
        echo "   Consider: Reducing I/O operations, larger buffers"
    fi
    
    echo ""
}

# Run benchmark suite
echo "Starting benchmark suite..."
echo ""

# Benchmark different operations
benchmark_suite "grep simple" "grep -c 'test' /tmp/test_10mb.txt" 3
benchmark_suite "awk processing" "awk '{sum += length(\\$1)} END {print sum}' /tmp/test_10mb.txt" 3
benchmark_suite "sed substitution" "sed 's/a/b/g' /tmp/test_10mb.txt > /dev/null" 3

echo "=== Benchmark Complete ==="
EOF

echo "chmod +x /tmp/benchmark_framework.sh"
echo "echo 'Running comprehensive benchmark...'"
echo "/tmp/benchmark_framework.sh"`,v=()=>e.jsxs("div",{className:"dark min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-gray-100 p-4 md:p-8",children:[e.jsx("style",{children:`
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
                
                @keyframes pulsePerformance {
                    0%, 100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(1.05);
                        opacity: 0.9;
                    }
                }
                
                @keyframes rotateGear {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }
                
                @keyframes flowRight {
                    0% {
                        transform: translateX(-100%);
                    }
                    100% {
                        transform: translateX(100%);
                    }
                }
                `}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.8s_ease-out] mb-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-3 h-8 bg-green-500 rounded-full"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent",children:"Topic 21: Performance Tips for Large Text Files"})]}),e.jsx("p",{className:"text-xl text-gray-300 leading-relaxed animate-[fadeSlideUp_1s_ease-out]",children:"Optimize your text processing workflows for massive datasets with professional-grade performance techniques"})]}),e.jsx("div",{className:"animate-[fadeSlideUp_1s_ease-out] mb-12 bg-gradient-to-r from-emerald-900/40 to-green-900/40 backdrop-blur-sm rounded-2xl p-6 border border-emerald-700/50 hover:border-emerald-500/50 transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0 animate-[pulsePerformance_2s_ease-in-out_infinite]",children:e.jsx("svg",{className:"w-12 h-12 text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-3 text-emerald-300",children:"The Performance Imperative"}),e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"When Tuhina from Naihati tried processing 5GB of student data using naive methods, it took 3 hours and crashed her system. After applying these optimizations, the same task completed in 8 minutes using the same hardware."})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-blue-300 border-b border-blue-800 pb-2",children:"Performance Impact Comparison"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[{title:"Naive Approach",time:"3+ hours",memory:"High (OOM Risk)",icon:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",color:"red"},{title:"Basic Optimization",time:"45 minutes",memory:"Medium",icon:"M13 10V3L4 14h7v7l9-11h-7z",color:"yellow"},{title:"Advanced Techniques",time:"8 minutes",memory:"Low",icon:"M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",color:"green"}].map((t,n)=>e.jsxs("div",{className:`animate-[fadeSlideUp_${1.2+n*.1}s_ease-out] bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-6 rounded-xl border border-${t.color}-700/30 hover:border-${t.color}-500/50 transition-all duration-300 hover:scale-[1.02]`,children:[e.jsxs("div",{className:`flex items-center gap-3 mb-4 text-${t.color}-300`,children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})}),e.jsx("h3",{className:"font-bold text-xl",children:t.title})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex justify-between items-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("span",{className:"text-gray-300",children:"Processing Time"}),e.jsx("span",{className:`font-bold text-${t.color}-400`,children:t.time})]}),e.jsxs("div",{className:"flex justify-between items-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("span",{className:"text-gray-300",children:"Memory Usage"}),e.jsx("span",{className:`font-bold text-${t.color}-400`,children:t.memory})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("div",{className:"text-sm text-gray-400 mb-1",children:"Performance Level"}),e.jsx("div",{className:"h-2 bg-gray-700 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full bg-${t.color}-500 rounded-full`,style:{width:`${100-n*40}%`}})})]})]})]},n))}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-500",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-cyan-300",children:"Processing Speed Comparison"}),e.jsxs("svg",{viewBox:"0 0 800 250",className:"w-full",children:[e.jsx("line",{x1:"50",y1:"200",x2:"750",y2:"200",stroke:"#4B5563",strokeWidth:"2"}),[0,1,2,3].map((t,n)=>e.jsxs("g",{children:[e.jsx("line",{x1:50+n*233,y1:"195",x2:50+n*233,y2:"205",stroke:"#9CA3AF",strokeWidth:"2"}),e.jsx("text",{x:50+n*233,y:"220",textAnchor:"middle",fill:"#9CA3AF",fontSize:"12",children:t===0?"0 min":t===1?"1 hour":`${t} hours`})]},n)),e.jsxs("g",{children:[e.jsx("rect",{x:"60",y:"120",width:"600",height:"40",rx:"5",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"600",dur:"2s",fill:"freeze"})}),e.jsx("text",{x:"360",y:"145",textAnchor:"middle",fill:"white",fontSize:"12",children:"Naive: 3+ hours"}),e.jsx("rect",{x:"60",y:"70",width:"300",height:"40",rx:"5",fill:"#F59E0B",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"300",dur:"2s",fill:"freeze",begin:"0.5s"})}),e.jsx("text",{x:"210",y:"95",textAnchor:"middle",fill:"white",fontSize:"12",children:"Basic: 45 minutes"}),e.jsx("rect",{x:"60",y:"20",width:"80",height:"40",rx:"5",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"80",dur:"2s",fill:"freeze",begin:"1s"})}),e.jsx("text",{x:"100",y:"45",textAnchor:"middle",fill:"white",fontSize:"12",children:"Advanced: 8 minutes"})]}),e.jsxs("g",{transform:"translate(500, 100)",children:[e.jsx("rect",{x:"0",y:"0",width:"200",height:"80",rx:"5",fill:"#1F2937",stroke:"#374151"}),e.jsx("circle",{cx:"20",cy:"20",r:"8",fill:"#EF4444"}),e.jsx("text",{x:"35",y:"25",fill:"#D1D5DB",fontSize:"12",children:"Naive Approach"}),e.jsx("circle",{cx:"20",cy:"40",r:"8",fill:"#F59E0B"}),e.jsx("text",{x:"35",y:"45",fill:"#D1D5DB",fontSize:"12",children:"Basic Optimization"}),e.jsx("circle",{cx:"20",cy:"60",r:"8",fill:"#10B981"}),e.jsx("text",{x:"35",y:"65",fill:"#D1D5DB",fontSize:"12",children:"Advanced Techniques"})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.4s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-emerald-300 border-b border-emerald-800 pb-2",children:"Fundamental Performance Principles"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-emerald-500/40 transition-all duration-300 mb-8",children:[e.jsx(s,{fileModule:g,title:"Essential Performance Optimizations",highlightLines:[3,7,11,15,19,23,27]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-blue-500/20",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-2",children:"Stream Processing Advantage"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Unix tools process data line-by-line, never loading entire files into memory. When Swadeep processed 10GB logs, streaming prevented memory exhaustion."})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-green-500/20",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-2",children:"Pipe Efficiency"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Pipes pass data between processes without intermediate files. Each tool processes data as it becomes available."})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-purple-500/20",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Early Filtering"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Use grep to filter lines early in pipeline. Process 1% of data instead of 100% by removing irrelevant lines first."})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-yellow-500/20",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-2",children:"Regex Optimization"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Simple patterns process faster than complex regex. Anchor patterns (^, $) help regex engines optimize matching."})]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700/50 hover:border-cyan-500/30 transition-all duration-500",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-cyan-300",children:"Memory Usage Comparison"}),e.jsxs("svg",{viewBox:"0 0 700 300",className:"w-full",children:[e.jsx("line",{x1:"50",y1:"250",x2:"650",y2:"250",stroke:"#4B5563",strokeWidth:"2"}),e.jsx("text",{x:"30",y:"240",fill:"#9CA3AF",fontSize:"12",children:"0 GB"}),e.jsx("text",{x:"630",y:"240",fill:"#9CA3AF",fontSize:"12",children:"10 GB"}),e.jsxs("g",{children:[e.jsx("rect",{x:"100",y:"150",width:"200",height:"100",rx:"5",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"height",from:"0",to:"100",dur:"1.5s",fill:"freeze"})}),e.jsx("text",{x:"200",y:"195",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Load Entire File"}),e.jsx("text",{x:"200",y:"215",textAnchor:"middle",fill:"white",fontSize:"10",children:"10 GB in Memory"}),e.jsx("rect",{x:"400",y:"230",width:"200",height:"20",rx:"5",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"height",from:"0",to:"20",dur:"1.5s",fill:"freeze",begin:"0.5s"})}),e.jsx("text",{x:"500",y:"245",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Stream Processing"}),e.jsx("text",{x:"500",y:"260",textAnchor:"middle",fill:"white",fontSize:"10",children:"100 MB Buffer"})]}),e.jsxs("g",{transform:"translate(0, 50)",children:[e.jsx("rect",{x:"50",y:"0",width:"100",height:"40",rx:"5",fill:"#4B5563",className:"animate-[pulsePerformance_2s_infinite]",children:e.jsx("title",{children:"10GB Data File"})}),e.jsx("text",{x:"100",y:"25",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"10GB File"}),e.jsx("path",{d:"M160,20 L300,20 L300,100 L440,100",stroke:"#10B981",strokeWidth:"2",fill:"none",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M160,20 L500,20",stroke:"#EF4444",strokeWidth:"2",fill:"none",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"450",y:"0",width:"100",height:"40",rx:"5",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"fill",values:"#EF4444;#DC2626;#EF4444",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"500",y:"25",textAnchor:"middle",fill:"white",fontSize:"10",children:"10GB in RAM"}),e.jsx("rect",{x:"450",y:"80",width:"100",height:"40",rx:"5",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"fill",values:"#10B981;#059669;#10B981",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"500",y:"105",textAnchor:"middle",fill:"white",fontSize:"10",children:"100MB Buffer"})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.6s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-purple-300 border-b border-purple-800 pb-2",children:"Advanced Processing Techniques"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-purple-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:u,title:"Memory-Efficient Processing Patterns",highlightLines:[4,8,12,16,20,24,28]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-3",children:"Memory Optimization Strategies"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[{label:"Use awk",desc:"Single process, less overhead",icon:"M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",color:"blue"},{label:"Avoid sort",desc:"Memory intensive for large files",icon:"M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4",color:"red"},{label:"Use LC_ALL=C",desc:"Speed up sorting and matching",icon:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",color:"green"},{label:"Pre-filter",desc:"Reduce data early in pipeline",icon:"M19 9l-7 7-7-7",color:"yellow"}].map((t,n)=>e.jsxs("div",{className:"bg-gray-800/30 p-3 rounded-lg text-center hover:bg-gray-800/50 transition-all duration-300",children:[e.jsx("div",{className:`text-${t.color}-400 mb-1 flex justify-center`,children:e.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})})}),e.jsx("div",{className:"font-semibold text-gray-200 text-sm",children:t.label}),e.jsx("div",{className:"text-xs text-gray-400",children:t.desc})]},n))})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-blue-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:f,title:"Parallel Processing with GNU Parallel",highlightLines:[3,6,9,12,15,18,21]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-3",children:"Parallel Processing Benefits"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{children:e.jsxs("svg",{viewBox:"0 0 400 200",className:"w-full mb-4",children:[e.jsx("text",{x:"50",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Sequential"}),e.jsxs("g",{transform:"translate(50, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"20",rx:"5",fill:"#4B5563"}),[0,60,120,180,240].map((t,n)=>e.jsxs("g",{children:[e.jsx("rect",{x:t,y:"0",width:"40",height:"20",fill:"#3B82F6",className:"animate-[pulsePerformance_2s_infinite]",style:{animationDelay:`${n*.5}s`},children:e.jsx("animate",{attributeName:"fill",values:"#3B82F6;#1D4ED8;#3B82F6",dur:"2s",repeatCount:"indefinite",begin:`${n*.5}s`})}),e.jsx("text",{x:t+20,y:"15",textAnchor:"middle",fill:"white",fontSize:"10",children:"CPU"})]},n))]}),e.jsx("text",{x:"50",y:"100",fill:"#9CA3AF",fontSize:"14",children:"Parallel (4 cores)"}),e.jsxs("g",{transform:"translate(50, 120)",children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"80",rx:"5",fill:"#4B5563"}),[0,1,2,3].map((t,n)=>e.jsxs("g",{transform:`translate(0, ${t*20})`,children:[e.jsx("rect",{x:"0",y:"0",width:"300",height:"20",fill:"#10B981",className:"animate-[flowRight_3s_linear_infinite]",style:{animationDelay:`${n*.2}s`}}),e.jsxs("text",{x:"150",y:"15",textAnchor:"middle",fill:"white",fontSize:"10",children:["CPU ",t+1]})]},n))]})]})}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-green-400",children:"Speedup: 3-4x"}),e.jsx("div",{className:"text-sm text-gray-400",children:"On 4-core systems for I/O bound tasks"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-400",children:"Resource Utilization"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Keeps all CPU cores busy"})]}),e.jsxs("div",{className:"p-3 bg-gray-900/40 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-purple-400",children:"Load Balancing"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Automatically distributes work"})]})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-yellow-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:b,title:"Large File Splitting Strategy",highlightLines:[3,6,9,12,15,18,21]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-3",children:"When to Split Files"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-red-900/20 p-4 rounded-lg border border-red-500/20",children:[e.jsx("div",{className:"font-bold text-red-300 mb-1",children:"File Size > 2GB"}),e.jsx("div",{className:"text-sm text-gray-300",children:"Single-file processing becomes inefficient"})]}),e.jsxs("div",{className:"bg-yellow-900/20 p-4 rounded-lg border border-yellow-500/20",children:[e.jsx("div",{className:"font-bold text-yellow-300 mb-1",children:"Need Parallel Processing"}),e.jsx("div",{className:"text-sm text-gray-300",children:"Split enables true parallel execution"})]}),e.jsxs("div",{className:"bg-green-900/20 p-4 rounded-lg border border-green-500/20",children:[e.jsx("div",{className:"font-bold text-green-300 mb-1",children:"Memory Constraints"}),e.jsx("div",{className:"text-sm text-gray-300",children:"Process chunks that fit in available RAM"})]})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.8s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Benchmarking and Measurement"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:y,title:"Performance Benchmarking Script",highlightLines:[4,8,12,16,20,24,28]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-cyan-300 mb-3",children:"Key Performance Metrics"}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"text-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-green-400",children:"time"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Real execution time"})]}),e.jsxs("div",{className:"text-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-400",children:"/usr/bin/time"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Detailed resource usage"})]}),e.jsxs("div",{className:"text-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-400",children:"pv"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Progress monitoring"})]}),e.jsxs("div",{className:"text-center p-3 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-yellow-400",children:"iostat"}),e.jsx("div",{className:"text-sm text-gray-400",children:"I/O performance"})]})]})]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-3",children:"Real-world Benchmark Results"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 700 300",className:"w-full",children:[e.jsx("line",{x1:"80",y1:"50",x2:"80",y2:"250",stroke:"#4B5563",strokeWidth:"2"}),e.jsx("text",{x:"40",y:"50",fill:"#9CA3AF",fontSize:"12",children:"Fast"}),e.jsx("text",{x:"40",y:"150",fill:"#9CA3AF",fontSize:"12",children:"Medium"}),e.jsx("text",{x:"40",y:"250",fill:"#9CA3AF",fontSize:"12",children:"Slow"}),e.jsx("line",{x1:"80",y1:"250",x2:"650",y2:"250",stroke:"#4B5563",strokeWidth:"2"}),[{method:"awk single pass",speed:80,color:"#10B981"},{method:"grep + awk",speed:120,color:"#3B82F6"},{method:"sed stream",speed:150,color:"#8B5CF6"},{method:"multiple sorts",speed:220,color:"#EF4444"},{method:"python script",speed:180,color:"#F59E0B"},{method:"parallel awk",speed:60,color:"#06B6D4"}].map((t,n)=>e.jsxs("g",{transform:`translate(${100+n*80}, 0)`,children:[e.jsx("rect",{x:"0",y:t.speed,width:"40",height:250-t.speed,fill:t.color,rx:"3",className:"hover:opacity-90 transition-opacity duration-300",children:e.jsx("animate",{attributeName:"height",from:"0",to:250-t.speed,dur:"1s",fill:"freeze",begin:`${n*.2}s`})}),e.jsx("text",{x:"20",y:"270",textAnchor:"middle",fill:"#9CA3AF",fontSize:"10",transform:"rotate(45, 20, 270)",children:t.method}),e.jsxs("text",{x:"20",y:t.speed-5,textAnchor:"middle",fill:"white",fontSize:"10",children:[250-t.speed,"ms"]})]},n)),e.jsxs("g",{transform:"translate(500, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"150",height:"100",rx:"5",fill:"#1F2937",stroke:"#374151"}),e.jsx("text",{x:"10",y:"20",fill:"#D1D5DB",fontSize:"12",fontWeight:"bold",children:"Method Colors"}),e.jsx("line",{x1:"10",y1:"25",x2:"140",y2:"25",stroke:"#4B5563"}),[{color:"#10B981",label:"Fast (awk)"},{color:"#3B82F6",label:"Good (grep+awk)"},{color:"#EF4444",label:"Slow (multiple sorts)"}].map((t,n)=>e.jsxs("g",{transform:`translate(10, ${40+n*20})`,children:[e.jsx("rect",{x:"0",y:"0",width:"10",height:"10",fill:t.color,rx:"2"}),e.jsx("text",{x:"15",y:"10",fill:"#D1D5DB",fontSize:"10",children:t.label})]},n))]})]})})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-red-300 border-b border-red-800 pb-2",children:"Performance Pitfalls to Avoid"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-red-900/30 to-red-800/20 p-5 rounded-xl border border-red-700/30 hover:border-red-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-red-200",children:"Memory-Related Mistakes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Loading Entire Files"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Using tools that read whole files into memory"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Always use streaming tools (grep, sed, awk)"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Unnecessary Sorting"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Sorting massive files when not absolutely required"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Use associative arrays in awk instead"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Multiple Passes"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Reading same file multiple times for different operations"}),e.jsx("div",{className:"text-xs text-red-400 mt-2",children:"Solution: Combine operations in single awk script"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-yellow-900/30 to-yellow-800/20 p-5 rounded-xl border border-yellow-700/30 hover:border-yellow-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-yellow-200",children:"I/O Optimization Mistakes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Intermediate Files"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Creating temp files instead of using pipes"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: command1 | command2 | command3"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Disk I/O vs Memory"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Not using /dev/shm for temp files when needed"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Use RAM disk for temporary storage"})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-1",children:"Buffering Issues"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Small I/O operations killing performance"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Use appropriate buffer sizes"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-blue-800/20 p-5 rounded-xl border border-blue-700/30 hover:border-blue-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Professional Optimizations"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Use LC_ALL=C"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Speeds up sorting and pattern matching by 2-10x"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Example: LC_ALL=C sort bigfile.txt"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"AWK is Faster Than Python"}),e.jsx("p",{className:"text-sm text-gray-300",children:"For text processing, awk is 5-50x faster than Python"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Case: Abhronila processed 2GB in 30s with awk vs 3min with Python"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Profile Before Optimizing"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Use time and strace to identify bottlenecks"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Best Practice: Measure, don't guess"})]})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-green-900/30 to-green-800/20 p-5 rounded-xl border border-green-700/30 hover:border-green-500/50 transition-all duration-300",children:e.jsxs("div",{className:"p-4",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-green-200",children:"Real-world Success Story"}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-6 h-6 text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-gray-300",children:"Debangshu from Ichapur reduced log processing from 4 hours to 12 minutes by: 1) Using awk instead of Python, 2) Adding LC_ALL=C, 3) Processing in parallel with GNU parallel. The same hardware processed 10x more data."}),e.jsx("div",{className:"mt-2 text-sm text-green-400",children:"20x performance improvement with optimization"})]})]})]})})]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_2.2s_ease-out] mb-12",children:e.jsx("div",{className:"bg-gradient-to-r from-emerald-900/30 to-green-900/30 backdrop-blur-sm rounded-2xl p-6 border border-emerald-700/50 hover:border-emerald-500/50 transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"bg-gradient-to-br from-emerald-600 to-green-500 p-3 rounded-xl group-hover:scale-105 transition-transform duration-300 animate-[rotateGear_10s_linear_infinite]",children:e.jsxs("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:[e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"}),e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M15 12a3 3 0 11-6 0 3 3 0 016 0z"})]})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-emerald-300",children:"Teacher's Note"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-900/40 rounded-xl border border-gray-700",children:e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"Dear students, performance optimization is like tuning a car engine. You don't need a faster car if you're driving inefficiently. I've seen Swadeep process 100MB files in seconds while others take minutes with the same tools. The key difference? Understanding how Unix tools work under the hood. Remember: 1) Stream, don't load, 2) Measure everything, 3) Think in pipelines, not steps."})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-emerald-300",children:"Sukanta Hui"}),e.jsx("div",{className:"text-sm text-gray-400",children:"27 years experience"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-green-300",children:"Performance Rule"}),e.jsx("div",{className:"text-sm text-gray-400",children:'"Make it work, then make it fast"'})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-300",children:"Contact"}),e.jsx("div",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-emerald-900/20 to-green-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-yellow-200",children:"Golden Performance Rules"}),e.jsxs("ol",{className:"list-decimal list-inside space-y-2 text-gray-300",children:[e.jsxs("li",{children:["Always use ",e.jsx("code",{className:"bg-gray-800 px-1 rounded",children:"time"})," to measure"]}),e.jsxs("li",{children:["Add ",e.jsx("code",{className:"bg-gray-800 px-1 rounded",children:"LC_ALL=C"})," to sort/grep"]}),e.jsxs("li",{children:["Filter early with ",e.jsx("code",{className:"bg-gray-800 px-1 rounded",children:"grep"})]}),e.jsxs("li",{children:["Use ",e.jsx("code",{className:"bg-gray-800 px-1 rounded",children:"awk"})," for complex processing"]}),e.jsxs("li",{children:["Consider ",e.jsx("code",{className:"bg-gray-800 px-1 rounded",children:"parallel"})," for multi-core"]})]})]})]})]})})}),e.jsx("div",{className:"animate-[fadeSlideUp_2.4s_ease-out]",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-green-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-green-300 border-b border-green-800 pb-2",children:"Performance Optimization Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:[{num:"1",title:"Measure Baseline",desc:"Use time command to know current performance"},{num:"2",title:"Use Streaming",desc:"Process line-by-line, not whole file"},{num:"3",title:"Filter Early",desc:"Remove irrelevant data as soon as possible"},{num:"4",title:"Avoid Intermediate Files",desc:"Use pipes instead of temporary files"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-green-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))}),e.jsx("div",{className:"space-y-4",children:[{num:"5",title:"Use Appropriate Tools",desc:"awk for processing, grep for filtering"},{num:"6",title:"Set LC_ALL=C",desc:"For sorting and pattern matching speed"},{num:"7",title:"Consider Parallelism",desc:"Use GNU parallel for multi-core systems"},{num:"8",title:"Profile Bottlenecks",desc:"Find what's actually slowing you down"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-blue-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))})]}),e.jsxs("div",{className:"mt-8 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Hint Section"}),e.jsx("p",{className:"text-gray-300 italic",children:"Think about: How would you process a 50GB log file on a system with only 4GB RAM? Observe carefully: What's the bottleneck when processing slows down—CPU, memory, or disk I/O? Try changing this: Replace multiple grep/sed/awk commands with a single awk script."})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Professional Tip from Experience"}),e.jsx("p",{className:"text-gray-300 text-sm",children:"When Tuhina optimized the Naihati school database processing, she discovered that 80% of time was spent in sorting. By using awk associative arrays instead of sort|uniq, she achieved a 15x speedup. Always question every sort command—do you really need it?"})]})]})})]})]}),U=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),j=`#!/bin/bash
# Common Mistakes Demonstration
# Showing frequent errors and how to fix them

echo "=== Common Mistakes in Text Processing ==="
echo ""

# Create test files
echo "Creating test files..."
echo "Hello World" > /tmp/test1.txt
echo "Goodbye World" > /tmp/test2.txt
echo "file with spaces.txt" > "/tmp/file with spaces.txt"

echo ""
echo "=== Mistake 1: Unquoted Variables ==="
echo ""

filename="file with spaces.txt"
echo "filename='$filename'"
echo ""
echo "Wrong: ls $filename"
echo "Expands to: ls file with spaces.txt (3 arguments)"
ls $filename 2>&1 || echo "Command failed (expected)"
echo ""
echo "Right: ls \\"$filename\\""
echo "Expands to: ls 'file with spaces.txt' (1 argument)"
ls "$filename"
echo ""

echo "=== Mistake 2: Missing grep -i ==="
echo ""

echo "File contents:"
cat /tmp/test1.txt
echo ""
echo "Wrong: grep 'hello' /tmp/test1.txt"
grep 'hello' /tmp/test1.txt || echo "No match (case sensitive)"
echo ""
echo "Right: grep -i 'hello' /tmp/test1.txt"
grep -i 'hello' /tmp/test1.txt
echo ""

echo "=== Mistake 3: Unescaped dots in regex ==="
echo ""

echo "Testing: echo 'file.txt' | sed 's/.txt/.backup/'"
echo "file.txt" | sed 's/.txt/.backup/'
echo ""
echo "What happened? '.' matches any character, so 'f.txt' -> '.backup'"
echo ""
echo "Fix: echo 'file.txt' | sed 's/\\\\.txt/.backup/'"
echo "file.txt" | sed 's/\\.txt/.backup/'
echo ""

echo "=== Mistake 4: Greedy regex matching ==="
echo ""

echo "Input: 'foo bar foo baz'"
echo "Goal: Remove everything from first 'foo' to next 'foo'"
echo ""
echo "Wrong: echo 'foo bar foo baz' | sed 's/foo.*foo//'"
echo "foo bar foo baz" | sed 's/foo.*foo//'
echo "Matches too much! Removes entire string"
echo ""
echo "Right: echo 'foo bar foo baz' | sed 's/foo[^f]*foo//'"
echo "foo bar foo baz" | sed 's/foo[^f]*foo//'
echo "Non-greedy: stops at next 'foo'"
echo ""

echo "=== Mistake 5: Not checking file existence ==="
echo ""

echo "Wrong: wc -l /tmp/nonexistent.txt"
wc -l /tmp/nonexistent.txt 2>&1
echo ""
echo "Right: test -f /tmp/nonexistent.txt && wc -l /tmp/nonexistent.txt || echo 'File not found'"
test -f /tmp/nonexistent.txt && wc -l /tmp/nonexistent.txt || echo 'File not found'
echo ""

echo "=== Mistake 6: Forgetting awk field separators ==="
echo ""

echo "Input: 'John,Doe,25'"
echo "Goal: Extract last name"
echo ""
echo "Wrong: echo 'John,Doe,25' | awk '{print \\$2}'"
echo "John,Doe,25" | awk '{print $2}'
echo "Default FS is whitespace, so \\$2 is empty"
echo ""
echo "Right: echo 'John,Doe,25' | awk -F, '{print \\$2}'"
echo "John,Doe,25" | awk -F, '{print $2}'
echo ""

echo "=== Mistake 7: Pipeline exit codes ==="
echo ""

echo "Testing: grep 'nonexistent' /tmp/test1.txt | wc -l"
grep 'nonexistent' /tmp/test1.txt | wc -l
echo "Exit code: $?"
echo "Shows wc's exit code (0), not grep's (1)"
echo ""
echo "Solution 1: set -o pipefail"
(set -o pipefail; grep 'nonexistent' /tmp/test1.txt | wc -l; echo "Exit: $?")
echo ""
echo "Solution 2: Check PIPESTATUS"
grep 'nonexistent' /tmp/test1.txt | wc -l
echo "PIPESTATUS: \${PIPESTATUS[@]}"
echo ""

echo "=== Mistake 8: sed without backup ==="
echo ""

echo "DANGER ZONE: Always backup before sed -i"
echo "Create test file: echo 'original' > /tmp/sed_test.txt"
echo "original" > /tmp/sed_test.txt
echo ""
echo "Wrong: sed -i 's/original/changed/' /tmp/sed_test.txt"
echo "(If regex is wrong, data is lost)"
echo ""
echo "Right: sed -i.bak 's/original/changed/' /tmp/sed_test.txt"
sed -i.bak 's/original/changed/' /tmp/sed_test.txt
echo "File: $(cat /tmp/sed_test.txt)"
echo "Backup: $(cat /tmp/sed_test.txt.bak)"
echo ""

echo "=== Debugging Technique: Use echo ==="
echo ""

echo "When debugging, echo shows what will happen:"
echo "echo rm \\"\\$filename\\""
echo "rm \\"$filename\\""
echo ""
echo "Or for complex commands:"
cmd="grep pattern *.txt | awk '{print \\$1}' | sort -u"
echo "Command: $cmd"
echo "Debug: set -x; $cmd; set +x"
echo ""
echo "=== Summary ==="
echo "1. Quote variables: \\"\\$var\\""
echo "2. Use grep -i for case-insensitive"
echo "3. Escape regex special chars: \\\\. \\\\* \\\\["
echo "4. Use non-greedy patterns: [^x]*"
echo "5. Check file existence: test -f"
echo "6. Set awk field separator: -F,"
echo "7. Use pipefail or PIPESTATUS"
echo "8. Backup before sed -i"`,N=`#!/bin/bash
# Debugging Techniques for Shell Scripts
# Systematic approach to finding and fixing errors

echo "=== Systematic Debugging Techniques ==="
echo ""

# Create a problematic script
cat > /tmp/broken_script.sh << 'EOF'
#!/bin/bash
# This script has multiple bugs
# Purpose: Process student data and calculate averages

input_file="$1"
threshold="$2"

# Bug 1: Unquoted variable
echo Processing $input_file

# Bug 2: No error checking
grades=$(cat $input_file)

# Bug 3: Wrong field number
total=0
count=0
for grade in $grades; do
    # Bug 4: Arithmetic in wrong context
    student_grade=$grade
    total=$total + $student_grade
    count=$((count + 1))
done

# Bug 5: Division by zero possible
average=$((total / count))

# Bug 6: Wrong comparison syntax
if [ $average > $threshold ]; then
    echo "Average $average exceeds threshold $threshold"
else
    echo "Average $average is below threshold $threshold"
fi
EOF

chmod +x /tmp/broken_script.sh

# Create test data
echo -e "85\\n92\\n78\\n88\\n95" > /tmp/grades.txt

echo "Broken script created: /tmp/broken_script.sh"
echo "Test data: /tmp/grades.txt"
echo ""
echo "=== Step 1: Run the script ==="
echo ""

echo "./tmp/broken_script.sh /tmp/grades.txt 85"
./tmp/broken_script.sh /tmp/grades.txt 85
echo "Exit code: $?"
echo ""

echo "=== Step 2: Enable tracing with set -x ==="
echo ""

cat > /tmp/debug_script1.sh << 'EOF'
#!/bin/bash
set -x  # Enable tracing
input_file="$1"
echo Processing $input_file
set +x  # Disable tracing
EOF

chmod +x /tmp/debug_script1.sh
echo "./tmp/debug_script1.sh 'file with spaces.txt'"
./tmp/debug_script1.sh 'file with spaces.txt'
echo ""

echo "=== Step 3: Check syntax with shellcheck ==="
echo ""

echo "If shellcheck is installed:"
echo "shellcheck /tmp/broken_script.sh"
if command -v shellcheck &> /dev/null; then
    shellcheck /tmp/broken_script.sh
else
    echo "shellcheck not installed. Install with: sudo apt-get install shellcheck"
fi
echo ""

echo "=== Step 4: Add debugging prints ==="
echo ""

cat > /tmp/debug_script2.sh << 'EOF'
#!/bin/bash
input_file="$1"
threshold="$2"

echo "DEBUG: input_file='$input_file'"
echo "DEBUG: threshold='$threshold'"

# Test file existence
if [ ! -f "$input_file" ]; then
    echo "ERROR: File not found: $input_file" >&2
    exit 1
fi

# Read file safely
grades=$(cat "$input_file")
echo "DEBUG: grades='$grades'"

# Process grades
total=0
count=0
for grade in $grades; do
    echo "DEBUG: Processing grade: $grade"
    # Validate numeric grade
    if ! [[ "$grade" =~ ^[0-9]+$ ]]; then
        echo "WARNING: Skipping non-numeric grade: $grade" >&2
        continue
    fi
    total=$((total + grade))
    count=$((count + 1))
    echo "DEBUG: total=$total, count=$count"
done

echo "DEBUG: Final total=$total, count=$count"

# Check for division by zero
if [ $count -eq 0 ]; then
    echo "ERROR: No valid grades found" >&2
    exit 1
fi

average=$((total / count))
echo "DEBUG: average=$average"

# Correct comparison
if [ $average -gt $threshold ]; then
    echo "Average $average exceeds threshold $threshold"
else
    echo "Average $average is below threshold $threshold"
fi
EOF

chmod +x /tmp/debug_script2.sh
echo ""
echo "Fixed script output:"
./tmp/debug_script2.sh /tmp/grades.txt 85
echo ""

echo "=== Step 5: Use tee to debug pipelines ==="
echo ""

echo "Complex pipeline debugging:"
echo "cat /tmp/grades.txt | awk '{print \\"DEBUG: \\", \\$0} {sum+=\\$1} END{print sum}'"
cat /tmp/grades.txt | awk '{print "DEBUG: ", $0} {sum+=$1} END{print "Sum:", sum}'
echo ""

echo "Or with tee to save intermediate results:"
echo "cat /tmp/grades.txt | tee /tmp/step1.out | awk '{sum+=\\$1} END{print sum}' | tee /tmp/step2.out"
cat /tmp/grades.txt | tee /tmp/step1.out | awk '{sum+=$1} END{print "Sum:", sum}' | tee /tmp/step2.out
echo "Step1 output: $(cat /tmp/step1.out)"
echo "Step2 output: $(cat /tmp/step2.out)"
echo ""

echo "=== Step 6: Check exit codes ==="
echo ""

cat > /tmp/exit_test.sh << 'EOF'
#!/bin/bash
# Demonstrate exit code checking
echo "Testing command that fails:"
grep "nonexistent" /tmp/grades.txt
echo "Exit code: $?"
echo ""
echo "Testing command that succeeds:"
grep "85" /tmp/grades.txt
echo "Exit code: $?"
EOF

chmod +x /tmp/exit_test.sh
./tmp/exit_test.sh
echo ""

echo "=== Step 7: Use strace for system-level debugging ==="
echo ""

echo "If strace is installed:"
echo "strace -e open,read ls /tmp/grades.txt 2>&1 | head -20"
if command -v strace &> /dev/null; then
    strace -e open,read ls /tmp/grades.txt 2>&1 | head -20
else
    echo "strace not installed. Install with: sudo apt-get install strace"
fi
echo ""

echo "=== Debugging Summary ==="
echo "1. set -x / set +x for command tracing"
echo "2. Add echo statements for variable inspection"
echo "3. Use shellcheck for static analysis"
echo "4. Check exit codes with \\$?"
echo "5. Use tee to save intermediate pipeline results"
echo "6. Test with small data first"
echo "7. Create minimal reproducible test cases"`,_=`#!/bin/bash
# Common Regex Mistakes and Debugging
# Focusing on pattern matching errors

echo "=== Regex Debugging Techniques ==="
echo ""

echo "=== Mistake 1: Not escaping special characters ==="
echo ""

echo "Test string: 'file.txt backup.tar.gz'"
echo "Goal: Match 'file.txt'"
echo ""
echo "Wrong: grep 'file.txt' <<< 'file.txt backup.tar.gz'"
grep 'file.txt' <<< 'file.txt backup.tar.gz'
echo "Actually matches 'fileAtxt' where A is any character!"
echo ""
echo "Debug with: echo 'file.txt' | grep -o 'file.txt'"
echo "file.txt" | grep -o 'file.txt'
echo ""
echo "Right: grep 'file\\\\.txt' <<< 'file.txt backup.tar.gz'"
grep 'file\\.txt' <<< 'file.txt backup.tar.gz'
echo ""

echo "=== Mistake 2: Greedy vs non-greedy matching ==="
echo ""

echo "Test string: '<b>bold</b> and <i>italic</i>'"
echo "Goal: Extract first HTML tag content"
echo ""
echo "Wrong greedy: sed 's/<.*>//' <<< '<b>bold</b> and <i>italic</i>'"
sed 's/<.*>//' <<< '<b>bold</b> and <i>italic</i>'
echo "Matches from first < to last >"
echo ""
echo "Right (non-greedy): sed 's/<[^>]*>//' <<< '<b>bold</b> and <i>italic</i>'"
sed 's/<[^>]*>//' <<< '<b>bold</b> and <i>italic</i>'
echo "Stops at first >"
echo ""

echo "=== Mistake 3: Anchors missing ==="
echo ""

echo "Test data:"
echo "error: something went wrong"
echo "warning: minor issue"
echo "another error: critical"
echo ""
echo "Goal: Find lines starting with 'error:'"
echo ""
echo "Wrong: grep 'error:'"
grep 'error:' <<< $'error: something went wrong\\nwarning: minor issue\\nanother error: critical'
echo "Matches both lines with 'error:'"
echo ""
echo "Right: grep '^error:'"
grep '^error:' <<< $'error: something went wrong\\nwarning: minor issue\\nanother error: critical'
echo ""

echo "=== Mistake 4: Character class errors ==="
echo ""

echo "Test string: 'ABC123 DEF456'"
echo "Goal: Match 'ABC123' (letters followed by numbers)"
echo ""
echo "Wrong: grep '[A-Z][0-9]' <<< 'ABC123 DEF456'"
grep '[A-Z][0-9]' <<< 'ABC123 DEF456'
echo "Matches 'C1' not the whole pattern"
echo ""
echo "Debug step by step:"
echo "echo 'ABC123' | grep -o '[A-Z]\\+'"
echo "ABC123" | grep -o '[A-Z]\\+'
echo "echo 'ABC123' | grep -o '[0-9]\\+'"
echo "ABC123" | grep -o '[0-9]\\+'
echo ""
echo "Right: grep '[A-Z]\\\\+[0-9]\\\\+' <<< 'ABC123 DEF456'"
grep '[A-Z]\\+[0-9]\\+' <<< 'ABC123 DEF456'
echo ""

echo "=== Mistake 5: Backreference confusion ==="
echo ""

echo "Test string: 'hello hello'"
echo "Goal: Detect repeated words"
echo ""
echo "Wrong: grep '\\\\(\\\\w\\\\)\\\\1' <<< 'hello hello'"
grep '\\(\\w\\)\\1' <<< 'hello hello' 2>&1 || echo "Matches repeated characters, not words"
echo ""
echo "Right: grep '\\\\(\\\\w\\\\+\\\\) \\\\1' <<< 'hello hello'"
grep '\\(\\w\\+\\) \\1' <<< 'hello hello'
echo ""

echo "=== Debugging Technique: Test with echo ==="
echo ""

echo "When debugging regex, test with known strings:"
echo "echo 'test.string' | grep -o 'test\\\\.string'"
echo "test.string" | grep -o 'test\\.string'
echo ""
echo "Or use regex debuggers online, or in Python/Perl:"
cat > /tmp/regex_test.py << 'EOF'
import re
pattern = r'file\\.txt'
test_string = 'file.txt backup.tar.gz'
match = re.search(pattern, test_string)
print(f"Pattern: {pattern}")
print(f"String: {test_string}")
print(f"Match: {match.group() if match else 'No match'}")
EOF
echo "python3 /tmp/regex_test.py"
python3 /tmp/regex_test.py
echo ""

echo "=== Debugging Technique: Stepwise refinement ==="
echo ""

echo "Complex regex: Match email addresses"
echo "Test strings:"
echo "  valid@example.com"
echo "  invalid@com"
echo "  another.valid@test.co.in"
echo ""
echo "Step 1: Basic pattern"
echo "grep '@'"
grep '@' <<< $'valid@example.com\\ninvalid@com\\nanother.valid@test.co.in'
echo ""
echo "Step 2: Add domain"
echo "grep '@.*\\\\.'"
grep '@.*\\.' <<< $'valid@example.com\\ninvalid@com\\nanother.valid@test.co.in'
echo ""
echo "Step 3: Refine"
echo "grep '[a-zA-Z0-9._%+-]\\\\+@[a-zA-Z0-9.-]\\\\+\\\\.[a-zA-Z]\\\\{2,\\\\}'"
grep '[a-zA-Z0-9._%+-]\\+@[a-zA-Z0-9.-]\\+\\.[a-zA-Z]\\{2,\\}' <<< $'valid@example.com\\ninvalid@com\\nanother.valid@test.co.in'
echo ""

echo "=== Common Regex Tips ==="
echo ""
echo "1. Escape dots: \\\\. not ."
echo "2. Use ^ and $ for line boundaries"
echo "3. Prefer [^>]* over .*? for non-greedy"
echo "4. Test with echo and small samples"
echo "5. Use regex debuggers or online tools"
echo "6. Remember: regex engines differ (grep vs sed vs awk)"`,k=`#!/bin/bash
# Quoting and Variable Expansion Issues
# The most common source of bugs in shell scripts

echo "=== Quoting and Variable Expansion Pitfalls ==="
echo ""

echo "=== The Great Shell Expansion Order ==="
echo "1. Brace expansion: {a,b,c}"
echo "2. Tilde expansion: ~"
echo "3. Parameter expansion: \\$VAR"
echo "4. Command substitution: \\$(cmd)"
echo "5. Arithmetic expansion: \\$((expression))"
echo "6. Word splitting"
echo "7. Pathname expansion: *"
echo "8. Quote removal"
echo ""

echo "=== Problem 1: Word Splitting ==="
echo ""

echo "Create test variable:"
files="file1.txt file2.txt 'file3 with spaces.txt'"
echo "files=\\"$files\\""
echo ""
echo "Wrong: ls \\$files"
ls $files 2>&1 || echo "Fails because of spaces"
echo ""
echo "What shell sees: ls file1.txt file2.txt 'file3 with spaces.txt'"
echo "The quotes are just characters, not syntax!"
echo ""
echo "Right: Use array instead"
files_array=(file1.txt file2.txt "file3 with spaces.txt")
echo "files_array=(\\\${files_array[@]})"
echo "ls \\"\\\${files_array[@]}\\""
ls "\${files_array[@]}"
echo ""

echo "=== Problem 2: Globbing at wrong time ==="
echo ""

echo "Create test files:"
touch /tmp/test_{a,b,c}.txt
touch /tmp/test_document.txt
echo "Files: $(ls /tmp/test_*.txt)"
echo ""
echo "Variable with glob:"
pattern="/tmp/test_*.txt"
echo "pattern=\\"\\$pattern\\""
echo ""
echo "Wrong: echo \\$pattern"
echo $pattern
echo "Globbing happens after expansion!"
echo ""
echo "Right: echo \\"\\$pattern\\""
echo "$pattern"
echo "Or delay globbing:"
echo "for file in \\$pattern; do echo \\"\\$file\\"; done"
for file in $pattern; do echo "$file"; done
echo ""

echo "=== Problem 3: Command substitution quirks ==="
echo ""

echo "Get list of files:"
echo "files=\\$(ls /tmp/test_*.txt)"
echo "\\$files"
files=$(ls /tmp/test_*.txt)
echo "$files"
echo ""
echo "Word splitting happens on newlines!"
echo "echo \\$files | wc -w"
echo $files | wc -w
echo "Not what you expect!"
echo ""
echo "Right: Use array or handle carefully"
echo "mapfile -t files_array <<< \\"\\$(ls /tmp/test_*.txt)\\""
mapfile -t files_array <<< "$(ls /tmp/test_*.txt)"
echo "Array has \\\${#files_array[@]} elements"
echo ""

echo "=== Problem 4: Nested quotes ==="
echo ""

echo "Trying to pass quoted string through commands:"
echo "echo 'Hello World' | awk '{print \\$1}'"
echo 'Hello World' | awk '{print $1}'
echo ""
echo "But what if we need quotes in awk?"
echo "Wrong: echo 'Hello World' | awk '{print \\"\\$1\\": \\$1}'"
echo 'Hello World' | awk '{print "$1": $1}'
echo "Works, but gets complex with shell variables:"
shell_var="test"
echo "shell_var=\\"\\$shell_var\\""
echo "Wrong: echo 'Hello World' | awk '{print \\"'\\"\\$shell_var\\"'\\": \\$1}'"
echo 'Hello World' | awk '{print "'"$shell_var"'": $1}'
echo "Very confusing!"
echo ""
echo "Better: Use awk -v"
echo "echo 'Hello World' | awk -v var=\\"\\$shell_var\\" '{print var \\": \\" \\$1}'"
echo 'Hello World' | awk -v var="$shell_var" '{print var ": " $1}'
echo ""

echo "=== Problem 5: Arithmetic in quotes ==="
echo ""

echo "Arithmetic needs unquoted expansion:"
a=5
b=10
echo "a=\\$a, b=\\$b"
echo ""
echo "Wrong: result=\\"\\$((a + b))\\""
result="$((a + b))"
echo "result: \\$result"
echo "$result"
echo "Actually works, but be careful with spaces:"
echo "Wrong with spaces: result=\\"\\$(( a + b ))\\""
result="$(( a + b ))"
echo "$result"
echo ""
echo "Right: result=\\$((a + b))"
result=$((a + b))
echo "result: \\$result"
echo "$result"
echo ""

echo "=== Debugging Technique: set -x ==="
echo ""

echo "set -x shows expansions:"
set -x
test_var="file with spaces.txt"
echo $test_var
echo "$test_var"
set +x
echo ""

echo "=== Debugging Technique: printf for inspection ==="
echo ""

echo "printf shows exact content:"
problematic="file with spaces.txt"
echo "Variable:"
printf '%q\\n' "$problematic"
echo "Length: \${#problematic}"
echo ""

echo "=== Quoting Rules Summary ==="
echo ""
echo "1. Always quote variables: \\"\\$var\\""
echo "2. Use arrays for lists: array=(\\"item1\\" \\"item2\\")"
echo "3. Use \\$() for command substitution, not backticks"
echo "4. Use [[ ]] for tests in bash, not [ ]"
echo "5. Use printf for safe output"
echo "6. Use set -x for debugging expansions"
echo "7. Remember: Single quotes ' literal, Double quotes \\" expand"
echo ""
echo "=== When to use which ==="
echo ""
echo "Single quotes:"
echo "  echo 'Cost: \\$100'  # Literal dollar sign"
echo "  awk '{print \\$1}'   # Awk program"
echo ""
echo "Double quotes:"
echo "  echo \\"Hello \\$name\\"  # Variable expansion"
echo "  echo \\"*.txt\\"        # Prevent globbing"
echo ""
echo "No quotes:"
echo "  var=\\$(command)     # Command substitution"
echo "  num=\\$((1 + 2))     # Arithmetic"
echo "  [[ \\$var == test ]] # Bash tests"`,w=`#!/bin/bash
# Debugging Complex Pipelines
# Techniques for troubleshooting multi-command workflows

echo "=== Debugging Complex Pipelines ==="
echo ""

# Create test data
echo "Creating test data..."
cat > /tmp/pipeline_input.txt << 'EOF'
2023-01-15 10:30:45 INFO: User login from 192.168.1.100
2023-01-15 10:31:22 ERROR: Database connection failed
2023-01-15 10:32:10 WARNING: High memory usage (85%)
2023-01-15 10:33:00 INFO: Backup started
2023-01-15 10:34:15 ERROR: File not found: data.txt
2023-01-15 10:35:30 INFO: User logout
2023-01-15 10:36:45 WARNING: CPU threshold exceeded
EOF

echo "Input data:"
cat /tmp/pipeline_input.txt
echo ""

echo "=== Problem: Broken Pipeline ==="
echo ""

echo "Pipeline to extract error counts by hour:"
echo "grep ERROR /tmp/pipeline_input.txt | cut -d' ' -f2 | cut -d: -f1 | sort | uniq -c"
echo ""
echo "Running pipeline:"
grep ERROR /tmp/pipeline_input.txt | cut -d' ' -f2 | cut -d: -f1 | sort | uniq -c
echo ""

echo "=== Debugging Step 1: Test each command ==="
echo ""

echo "Step 1: grep ERROR"
echo "grep ERROR /tmp/pipeline_input.txt"
grep ERROR /tmp/pipeline_input.txt
echo "Exit code: $?"
echo ""

echo "Step 2: First cut"
echo "grep ERROR /tmp/pipeline_input.txt | cut -d' ' -f2"
grep ERROR /tmp/pipeline_input.txt | cut -d' ' -f2
echo "Hmm, we're getting '10:31:22' but want '10'"
echo ""

echo "Step 3: Debug with tee"
echo "grep ERROR /tmp/pipeline_input.txt | tee /tmp/step1.out | cut -d' ' -f2 | tee /tmp/step2.out"
grep ERROR /tmp/pipeline_input.txt | tee /tmp/step1.out | cut -d' ' -f2 | tee /tmp/step2.out
echo "Step1 output: $(cat /tmp/step1.out)"
echo "Step2 output: $(cat /tmp/step2.out)"
echo ""

echo "=== Debugging Step 2: Fix the cut ==="
echo ""

echo "Problem: cut -d' ' uses single space, but file has multiple spaces"
echo "Solution 1: Use awk"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\$2}'"
grep ERROR /tmp/pipeline_input.txt | awk '{print $2}'
echo ""
echo "Solution 2: Use tr to squeeze spaces"
echo "grep ERROR /tmp/pipeline_input.txt | tr -s ' ' | cut -d' ' -f2"
grep ERROR /tmp/pipeline_input.txt | tr -s ' ' | cut -d' ' -f2
echo ""

echo "=== Debugging Step 3: Complete pipeline ==="
echo ""

echo "Fixed pipeline:"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\$2}' | cut -d: -f1 | sort | uniq -c"
grep ERROR /tmp/pipeline_input.txt | awk '{print $2}' | cut -d: -f1 | sort | uniq -c
echo ""

echo "=== Advanced Debugging: set -o pipefail ==="
echo ""

echo "Without pipefail, only last command's exit code matters:"
echo "grep 'NONEXISTENT' /tmp/pipeline_input.txt | awk '{print \\$1}'"
grep 'NONEXISTENT' /tmp/pipeline_input.txt | awk '{print $1}'
echo "Exit code: $? (awk's exit code, not grep's)"
echo ""
echo "With pipefail:"
echo "(set -o pipefail; grep 'NONEXISTENT' /tmp/pipeline_input.txt | awk '{print \\$1}'; echo \\"Exit: \\$?\\")"
(set -o pipefail; grep 'NONEXISTENT' /tmp/pipeline_input.txt | awk '{print $1}'; echo "Exit: $?")
echo ""

echo "=== Debugging Technique: PIPESTATUS ==="
echo ""

echo "Check all exit codes in pipeline:"
echo "grep ERROR /tmp/pipeline_input.txt | cut -d: -f1 | wc -l"
grep ERROR /tmp/pipeline_input.txt | cut -d: -f1 | wc -l
echo "PIPESTATUS: \${PIPESTATUS[@]}"
echo ""

echo "=== Debugging Technique: Add debugging statements ==="
echo ""

echo "Add awk print to see data flow:"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\"DEBUG1: \\", \\$0}' | awk '{print \\$2}' | awk '{print \\"DEBUG2: \\", \\$0}'"
grep ERROR /tmp/pipeline_input.txt | \\
    awk '{print "DEBUG1: ", $0}' | \\
    awk '{print $2}' | \\
    awk '{print "DEBUG2: ", $0}'
echo ""

echo "=== Debugging Technique: Use temporary files ==="
echo ""

echo "For complex pipelines, save intermediate results:"
echo "grep ERROR /tmp/pipeline_input.txt > /tmp/temp1"
grep ERROR /tmp/pipeline_input.txt > /tmp/temp1
echo "cat /tmp/temp1"
cat /tmp/temp1
echo ""
echo "awk '{print \\$2}' /tmp/temp1 > /tmp/temp2"
awk '{print $2}' /tmp/temp1 > /tmp/temp2
echo "cat /tmp/temp2"
cat /tmp/temp2
echo ""
echo "cut -d: -f1 /tmp/temp2 > /tmp/temp3"
cut -d: -f1 /tmp/temp2 > /tmp/temp3
echo "cat /tmp/temp3"
cat /tmp/temp3
echo ""
echo "sort /tmp/temp3 | uniq -c"
sort /tmp/temp3 | uniq -c
echo ""

echo "=== Debugging Technique: Simplify and rebuild ==="
echo ""

echo "Start with minimal working pipeline:"
echo "grep ERROR /tmp/pipeline_input.txt"
grep ERROR /tmp/pipeline_input.txt
echo ""
echo "Add one step:"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\$2}'"
grep ERROR /tmp/pipeline_input.txt | awk '{print $2}'
echo ""
echo "Add next step:"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\$2}' | cut -d: -f1"
grep ERROR /tmp/pipeline_input.txt | awk '{print $2}' | cut -d: -f1
echo ""
echo "Complete pipeline:"
echo "grep ERROR /tmp/pipeline_input.txt | awk '{print \\$2}' | cut -d: -f1 | sort | uniq -c"
grep ERROR /tmp/pipeline_input.txt | awk '{print $2}' | cut -d: -f1 | sort | uniq -c
echo ""

echo "=== Common Pipeline Problems ==="
echo ""
echo "1. Missing/extra spaces in cut -d' '"
echo "2. Field numbers wrong (print \\$2 vs \\$3)"
echo "3. sort before uniq -c"
echo "4. grep -c vs wc -l"
echo "5. Exit code from wrong command"
echo "6. Buffering issues (use stdbuf)"
echo ""

echo "=== Pipeline Optimization ==="
echo ""
echo "Combine awk operations:"
echo "Instead of: grep ERROR | awk '{print \\$2}' | cut -d: -f1"
echo "Use: awk '/ERROR/ {split(\\$2, a, \\":\\"); print a[1]}'"
awk '/ERROR/ {split($2, a, ":"); print a[1]}' /tmp/pipeline_input.txt | sort | uniq -c
echo ""
echo "Or even:"
echo "awk '/ERROR/ {split(\\$2, a, \\":\\"); count[a[1]]++} END {for(h in count) print count[h], h}'"
awk '/ERROR/ {split($2, a, ":"); count[a[1]]++} END {for(h in count) print count[h], h}' /tmp/pipeline_input.txt
echo ""

echo "=== Debugging Summary ==="
echo "1. Test each command separately"
echo "2. Use tee to save intermediate results"
echo "3. Check PIPESTATUS for exit codes"
echo "4. Add debugging prints with awk"
echo "5. Simplify and rebuild step by step"
echo "6. Consider combining operations in single tool"`,$=()=>e.jsxs("div",{className:"dark min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-gray-100 p-4 md:p-8",children:[e.jsx("style",{children:`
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
                
                @keyframes shakeError {
                    0%, 100% {
                        transform: translateX(0);
                    }
                    25% {
                        transform: translateX(-5px);
                    }
                    75% {
                        transform: translateX(5px);
                    }
                }
                
                @keyframes flashWarning {
                    0%, 100% {
                        background-color: transparent;
                    }
                    50% {
                        background-color: rgba(245, 158, 11, 0.2);
                    }
                }
                
                @keyframes pulseDebug {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.7;
                    }
                }
                `}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.8s_ease-out] mb-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-3 h-8 bg-yellow-500 rounded-full"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-amber-300 bg-clip-text text-transparent",children:"Topic 22: Common Mistakes and Debugging Text-Processing Commands"})]}),e.jsx("p",{className:"text-xl text-gray-300 leading-relaxed animate-[fadeSlideUp_1s_ease-out]",children:"Learn to identify, fix, and prevent the most common errors in Unix text processing workflows"})]}),e.jsx("div",{className:"animate-[fadeSlideUp_1s_ease-out] mb-12 bg-gradient-to-r from-amber-900/40 to-yellow-900/40 backdrop-blur-sm rounded-2xl p-6 border border-amber-700/50 hover:border-amber-500/50 transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0 animate-[shakeError_0.5s_ease-in-out_infinite]",children:e.jsx("svg",{className:"w-12 h-12 text-amber-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-3 text-amber-300",children:"The Debugging Mindset"}),e.jsx("p",{className:"text-gray-300 leading-relaxed",children:`When Swadeep from Barrackpore spent 3 hours debugging a sed command that was deleting all his data, he realized: "The computer is always right. If it's not doing what you expect, you're telling it to do something different." This chapter saves you from learning that lesson the hard way.`})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-red-300 border-b border-red-800 pb-2",children:"The Top 10 Most Common Mistakes"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:[{rank:"1",title:"Missing Quotes",description:"Spaces in filenames or arguments break commands",example:"rm my file.txt (deletes 'my' and 'file.txt')",fix:"rm 'my file.txt' or rm my\\ file.txt",severity:"high"},{rank:"2",title:"Regex Greediness",description:".* matches too much, eating entire lines",example:"sed 's/.*foo//' removes everything before AND including foo",fix:"sed 's/[^f]*foo//' or use non-greedy patterns",severity:"high"},{rank:"3",title:"Line Endings",description:"Windows vs Unix line endings (CRLF vs LF)",example:"grep pattern file.txt finds nothing (hidden ^M characters)",fix:"dos2unix or tr -d '\\r' < file.txt",severity:"medium"},{rank:"4",title:"Uninitialized Variables",description:"Using variables before setting them in awk/sed",example:"awk '{print total}' prints empty or 0",fix:"awk 'BEGIN{total=0} {total+=$1} END{print total}'",severity:"medium"},{rank:"5",title:"Case Sensitivity",description:"Forgetting grep -i or awk tolower()/toupper()",example:"grep 'Error' misses 'ERROR' and 'error'",fix:"grep -i 'error' or awk 'tolower($0) ~ /error/'",severity:"medium"}].map((t,n)=>e.jsx("div",{className:`animate-[fadeSlideUp_${1.2+n*.1}s_ease-out] bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-4 rounded-xl border ${t.severity==="high"?"border-red-700/30 hover:border-red-500/50":"border-yellow-700/30 hover:border-yellow-500/50"} transition-all duration-300 hover:scale-[1.01]`,children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:`w-8 h-8 rounded-full ${t.severity==="high"?"bg-red-500":"bg-yellow-500"} flex items-center justify-center flex-shrink-0`,children:e.jsx("span",{className:"text-xs font-bold",children:t.rank})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex justify-between items-start",children:[e.jsx("h3",{className:"font-bold text-lg text-gray-200",children:t.title}),e.jsx("span",{className:`text-xs px-2 py-1 rounded-full ${t.severity==="high"?"bg-red-900/50 text-red-300":"bg-yellow-900/50 text-yellow-300"}`,children:t.severity==="high"?"CRITICAL":"MEDIUM"})]}),e.jsx("p",{className:"text-sm text-gray-400 mb-2",children:t.description}),e.jsxs("div",{className:"space-y-1 text-xs",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"text-red-400 font-medium",children:"Error:"}),e.jsx("code",{className:"bg-gray-900/50 px-2 py-1 rounded",children:t.example})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"text-green-400 font-medium",children:"Fix:"}),e.jsx("code",{className:"bg-gray-900/50 px-2 py-1 rounded",children:t.fix})]})]})]})]})},n))}),e.jsx("div",{className:"space-y-4",children:[{rank:"6",title:"Backslash Escaping",description:"Forgetting to escape special characters in regex",example:"sed 's/.//' removes first character (not dot)",fix:"sed 's/\\.//' to match literal dot",severity:"high"},{rank:"7",title:"Pipeline Exit Codes",description:"Only last command's exit code is captured by $?",example:"grep pattern file | wc -l; echo $? shows wc exit code",fix:"set -o pipefail or check PIPESTATUS array",severity:"medium"},{rank:"8",title:"File vs Standard Input",description:"Confusion between filename arguments and stdin",example:"cat file | grep pattern file (reads file twice)",fix:"Either grep pattern file or cat file | grep pattern",severity:"low"},{rank:"9",title:"Locale Issues",description:"Sort order changes with LC_ALL settings",example:"sort produces different order on different systems",fix:"Use LC_ALL=C sort for consistent behavior",severity:"medium"},{rank:"10",title:"Whitespace Invisibility",description:"Tabs vs spaces, trailing spaces invisible",example:"grep 'pattern$' misses lines with trailing spaces",fix:"Use [:space:] class or clean data first",severity:"low"}].map((t,n)=>e.jsx("div",{className:`animate-[fadeSlideUp_${1.2+(n+5)*.1}s_ease-out] bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-4 rounded-xl border ${t.severity==="high"?"border-red-700/30 hover:border-red-500/50":t.severity==="medium"?"border-yellow-700/30 hover:border-yellow-500/50":"border-blue-700/30 hover:border-blue-500/50"} transition-all duration-300 hover:scale-[1.01]`,children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:`w-8 h-8 rounded-full ${t.severity==="high"?"bg-red-500":t.severity==="medium"?"bg-yellow-500":"bg-blue-500"} flex items-center justify-center flex-shrink-0`,children:e.jsx("span",{className:"text-xs font-bold",children:t.rank})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex justify-between items-start",children:[e.jsx("h3",{className:"font-bold text-lg text-gray-200",children:t.title}),e.jsx("span",{className:`text-xs px-2 py-1 rounded-full ${t.severity==="high"?"bg-red-900/50 text-red-300":t.severity==="medium"?"bg-yellow-900/50 text-yellow-300":"bg-blue-900/50 text-blue-300"}`,children:t.severity.toUpperCase()})]}),e.jsx("p",{className:"text-sm text-gray-400 mb-2",children:t.description}),e.jsxs("div",{className:"space-y-1 text-xs",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"text-red-400 font-medium",children:"Error:"}),e.jsx("code",{className:"bg-gray-900/50 px-2 py-1 rounded",children:t.example})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"text-green-400 font-medium",children:"Fix:"}),e.jsx("code",{className:"bg-gray-900/50 px-2 py-1 rounded",children:t.fix})]})]})]})]})},n))})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.4s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Live Demonstration: Common Mistakes in Action"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 mb-8",children:[e.jsx(s,{fileModule:j,title:"Common Mistakes and Their Fixes",highlightLines:[3,6,9,12,15,18,21,24]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-red-900/20 rounded-lg border border-red-500/20 animate-[flashWarning_2s_ease-in-out_infinite]",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-2",children:"Mistake Pattern: Silent Failures"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Commands that succeed but produce wrong results are the most dangerous. Tuhina from Naihati once processed 10,000 records with sed and got 0 output because of unescaped dots in regex."})]}),e.jsxs("div",{className:"p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/20",children:[e.jsx("h4",{className:"font-semibold text-yellow-300 mb-2",children:"Debugging Strategy"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-300",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Test on sample data first"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Use echo or cat to see what's being processed"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Add debugging prints in awk scripts"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-blue-900/20 rounded-lg border border-blue-500/20",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-2",children:"Prevention Techniques"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-4 h-4 rounded bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-3 h-3",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Always test regex patterns with echo first"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-4 h-4 rounded bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-3 h-3",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Use shellcheck to catch common issues"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[e.jsx("div",{className:"w-4 h-4 rounded bg-green-500 flex items-center justify-center",children:e.jsx("svg",{className:"w-3 h-3",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-300",children:"Create test files with known expected output"})]})]})]}),e.jsxs("div",{className:"p-4 bg-purple-900/20 rounded-lg border border-purple-500/20",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Quote Detective Workflow"}),e.jsxs("svg",{viewBox:"0 0 300 100",className:"w-full",children:[e.jsx("rect",{x:"10",y:"20",width:"80",height:"30",rx:"5",fill:"#4B5563"}),e.jsx("text",{x:"50",y:"40",textAnchor:"middle",fill:"#D1D5DB",fontSize:"10",children:"Command"}),e.jsx("path",{d:"M100,35 L120,35",stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"120,35 112,30 112,40",fill:"#9CA3AF"}),e.jsx("rect",{x:"130",y:"20",width:"80",height:"30",rx:"5",fill:"#7C3AED",className:"animate-[pulseDebug_2s_ease-in-out_infinite]",children:e.jsx("title",{children:"Debugging Step"})}),e.jsx("text",{x:"170",y:"40",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"Check Quotes"}),e.jsx("path",{d:"M220,35 L240,35",stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("polygon",{points:"240,35 232,30 232,40",fill:"#9CA3AF"}),e.jsx("rect",{x:"250",y:"20",width:"40",height:"30",rx:"5",fill:"#10B981",children:e.jsx("title",{children:"Fixed Command"})}),e.jsx("text",{x:"270",y:"40",textAnchor:"middle",fill:"#E5E7EB",fontSize:"8",children:"Fixed"}),e.jsxs("g",{transform:"translate(0, 60)",children:[e.jsx("rect",{x:"10",y:"0",width:"280",height:"30",rx:"5",fill:"#1F2937",stroke:"#374151"}),e.jsx("text",{x:"20",y:"20",fill:"#EF4444",fontSize:"10",children:'Debug: echo "grep pattern file with spaces.txt"'})]})]})]})]})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-blue-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:N,title:"Systematic Debugging Approach",highlightLines:[4,8,12,16,20,24,28]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-3",children:"Debugging Toolbox"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[{tool:"echo",use:"See what's being passed",icon:"M17 8l4 4m0 0l-4 4m4-4H3",color:"blue"},{tool:"set -x",use:"Trace execution",icon:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",color:"green"},{tool:"shellcheck",use:"Static analysis",icon:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",color:"purple"},{tool:"strace",use:"System call tracing",icon:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",color:"red"}].map((t,n)=>e.jsxs("div",{className:"bg-gray-800/30 p-3 rounded-lg text-center hover:bg-gray-800/50 transition-all duration-300",children:[e.jsx("div",{className:`text-${t.color}-400 mb-1 flex justify-center`,children:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})})}),e.jsx("div",{className:"font-semibold text-gray-200 text-sm",children:t.tool}),e.jsx("div",{className:"text-xs text-gray-400",children:t.use})]},n))})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.6s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-purple-300 border-b border-purple-800 pb-2",children:"Regex Pitfalls and Solutions"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-purple-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:_,title:"Common Regex Mistakes and Debugging",highlightLines:[3,7,11,15,19,23,27]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-3",children:"Regex Debugging Visualization"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 700 300",className:"w-full",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Problem: Greedy Matching"}),e.jsx("rect",{x:"10",y:"40",width:"680",height:"40",rx:"5",fill:"#1F2937",stroke:"#4B5563"}),e.jsx("text",{x:"20",y:"65",fill:"#D1D5DB",fontSize:"12",children:'Input: "The quick brown fox jumps over the lazy dog"'}),e.jsxs("g",{transform:"translate(20, 80)",children:[e.jsx("text",{x:"0",y:"20",fill:"#EF4444",fontSize:"12",children:"Pattern: /.*fox/"}),e.jsx("rect",{x:"0",y:"25",width:"150",height:"20",rx:"3",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"150",dur:"1s",fill:"freeze"})}),e.jsx("text",{x:"75",y:"40",textAnchor:"middle",fill:"white",fontSize:"10",children:'Matches: "The quick brown fox"'})]}),e.jsxs("g",{transform:"translate(200, 80)",children:[e.jsx("text",{x:"0",y:"20",fill:"#10B981",fontSize:"12",children:"Intended: /[^f]*fox/"}),e.jsx("rect",{x:"0",y:"25",width:"120",height:"20",rx:"3",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"120",dur:"1s",fill:"freeze",begin:"0.5s"})}),e.jsx("text",{x:"60",y:"40",textAnchor:"middle",fill:"white",fontSize:"10",children:'Matches: "The quick brown fox"'})]})]}),e.jsxs("g",{transform:"translate(0, 130)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Problem: Unescaped Special Characters"}),e.jsx("rect",{x:"10",y:"40",width:"680",height:"40",rx:"5",fill:"#1F2937",stroke:"#4B5563"}),e.jsx("text",{x:"20",y:"65",fill:"#D1D5DB",fontSize:"12",children:'Input: "file.txt backup.tar.gz important.doc"'}),e.jsxs("g",{transform:"translate(20, 90)",children:[e.jsx("text",{x:"0",y:"20",fill:"#EF4444",fontSize:"12",children:"Pattern: /file.txt/ (in regex: . means any character)"}),e.jsx("rect",{x:"0",y:"25",width:"60",height:"20",rx:"3",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"60",dur:"1s",fill:"freeze"})}),e.jsx("text",{x:"30",y:"40",textAnchor:"middle",fill:"white",fontSize:"10",children:'Matches: "file" + any char + "txt"'})]}),e.jsxs("g",{transform:"translate(300, 90)",children:[e.jsx("text",{x:"0",y:"20",fill:"#10B981",fontSize:"12",children:"Fix: /file\\.txt/ (escaped dot)"}),e.jsx("rect",{x:"0",y:"25",width:"60",height:"20",rx:"3",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"60",dur:"1s",fill:"freeze",begin:"0.5s"})}),e.jsx("text",{x:"30",y:"40",textAnchor:"middle",fill:"white",fontSize:"10",children:'Matches: "file.txt" exactly'})]})]}),e.jsxs("g",{transform:"translate(0, 200)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Problem: Missing Anchors"}),e.jsx("rect",{x:"10",y:"40",width:"680",height:"40",rx:"5",fill:"#1F2937",stroke:"#4B5563"}),e.jsx("text",{x:"20",y:"65",fill:"#D1D5DB",fontSize:"12",children:'Input: "error: something went wrong\\\\nwarning: minor issue\\\\nerror: critical failure"'}),e.jsxs("g",{transform:"translate(20, 90)",children:[e.jsx("text",{x:"0",y:"20",fill:"#EF4444",fontSize:"12",children:"Pattern: /error/ (matches anywhere in line)"}),e.jsx("rect",{x:"0",y:"25",width:"50",height:"20",rx:"3",fill:"#EF4444",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"50",dur:"1s",fill:"freeze"})}),e.jsx("text",{x:"25",y:"40",textAnchor:"middle",fill:"white",fontSize:"8",children:"Matches both lines"})]}),e.jsxs("g",{transform:"translate(200, 90)",children:[e.jsx("text",{x:"0",y:"20",fill:"#10B981",fontSize:"12",children:"Fix: /^error/ (start of line only)"}),e.jsx("rect",{x:"0",y:"25",width:"50",height:"20",rx:"3",fill:"#10B981",opacity:"0.7",children:e.jsx("animate",{attributeName:"width",from:"0",to:"50",dur:"1s",fill:"freeze",begin:"0.5s"})}),e.jsx("text",{x:"25",y:"40",textAnchor:"middle",fill:"white",fontSize:"8",children:"Matches only lines starting with error"})]})]})]})})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-red-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:k,title:"Quoting and Variable Expansion Pitfalls",highlightLines:[3,7,11,15,19,23,27]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-3",children:"The Great Shell Quoting Mystery"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-red-300 mb-1",children:"When Swadeep Lost His Files"}),e.jsxs("p",{className:"text-sm text-gray-300",children:["Swadeep ran: ",e.jsx("code",{children:"rm $filename"}),' where filename was "important notes.txt". The shell expanded this to: ',e.jsx("code",{children:"rm important notes.txt"}),' - deleting "important" and "notes.txt".']})]}),e.jsxs("div",{className:"p-3 bg-yellow-900/20 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-yellow-300 mb-1",children:"The Solution"}),e.jsxs("p",{className:"text-sm text-gray-300",children:["Always quote variables: ",e.jsx("code",{children:'rm "$filename"'}),'. The shell keeps "important notes.txt" as a single argument.']})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-300 mb-1",children:"Quote Rule of Thumb"}),e.jsxs("ul",{className:"text-sm text-gray-300 space-y-1",children:[e.jsxs("li",{children:["Double quotes: ",e.jsx("code",{children:'"$var"'})," - expands variables"]}),e.jsxs("li",{children:["Single quotes: ",e.jsx("code",{children:"'$var'"})," - literal text"]}),e.jsxs("li",{children:["Backticks vs $(): ",e.jsx("code",{children:"$(cmd)"})," preferred"]}),e.jsx("li",{children:"No quotes: word splitting occurs"})]})]}),e.jsxs("div",{className:"p-3 bg-green-900/20 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-green-300 mb-1",children:"Debugging Technique"}),e.jsxs("p",{className:"text-sm text-gray-300",children:["Use ",e.jsx("code",{children:"set -x"})," to see how shell expands commands, or use ",e.jsx("code",{children:"echo"})," to preview: ",e.jsx("code",{children:'echo rm "$filename"'})]})]})]})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.8s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Pipeline and Data Flow Debugging"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:w,title:"Debugging Complex Pipelines",highlightLines:[4,8,12,16,20,24,28]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-cyan-300 mb-3",children:"Pipeline Debugging Workflow"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Debugging a Broken Pipeline: grep pattern file.txt | sed 's/old/new/' | awk '{print $1}'"}),e.jsxs("g",{transform:"translate(50, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"100",height:"60",rx:"8",fill:"#4B5563",className:"hover:fill-gray-600 transition-colors duration-300",children:e.jsx("title",{children:"Input File"})}),e.jsx("text",{x:"50",y:"35",textAnchor:"middle",fill:"#D1D5DB",fontSize:"12",children:"file.txt"}),e.jsx("text",{x:"50",y:"50",textAnchor:"middle",fill:"#9CA3AF",fontSize:"10",children:"(exists?)"})]}),e.jsx("path",{d:"M160,80 L200,80",stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"200,80 192,75 192,85",fill:"#9CA3AF"}),e.jsxs("g",{transform:"translate(210, 50)",children:[e.jsxs("rect",{x:"0",y:"0",width:"100",height:"60",rx:"8",fill:"#3B82F6",className:"hover:fill-blue-500 transition-colors duration-300 animate-[pulseDebug_3s_ease-in-out_infinite]",children:[e.jsx("title",{children:"grep command"}),e.jsx("animate",{attributeName:"fill",values:"#3B82F6;#1D4ED8;#3B82F6",dur:"2s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"50",y:"30",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"grep pattern"}),e.jsx("text",{x:"50",y:"45",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"Debug: check output"})]}),e.jsx("path",{d:"M320,80 L360,80",stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("polygon",{points:"360,80 352,75 352,85",fill:"#9CA3AF"}),e.jsxs("g",{transform:"translate(370, 50)",children:[e.jsxs("rect",{x:"0",y:"0",width:"100",height:"60",rx:"8",fill:"#8B5CF6",className:"hover:fill-purple-500 transition-colors duration-300 animate-[pulseDebug_3s_ease-in-out_infinite]",style:{animationDelay:"0.5s"},children:[e.jsx("title",{children:"sed command"}),e.jsx("animate",{attributeName:"fill",values:"#8B5CF6;#7C3AED;#8B5CF6",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsx("text",{x:"50",y:"30",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"sed 's/old/new/'"}),e.jsx("text",{x:"50",y:"45",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"Debug: check pattern"})]}),e.jsx("path",{d:"M480,80 L520,80",stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("polygon",{points:"520,80 512,75 512,85",fill:"#9CA3AF"}),e.jsxs("g",{transform:"translate(530, 50)",children:[e.jsxs("rect",{x:"0",y:"0",width:"100",height:"60",rx:"8",fill:"#10B981",className:"hover:fill-green-500 transition-colors duration-300 animate-[pulseDebug_3s_ease-in-out_infinite]",style:{animationDelay:"1s"},children:[e.jsx("title",{children:"awk command"}),e.jsx("animate",{attributeName:"fill",values:"#10B981;#059669;#10B981",dur:"2s",repeatCount:"indefinite",begin:"1s"})]}),e.jsx("text",{x:"50",y:"30",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"awk '{print $1}'"}),e.jsx("text",{x:"50",y:"45",textAnchor:"middle",fill:"#E5E7EB",fontSize:"10",children:"Debug: check field"})]})]}),e.jsxs("g",{transform:"translate(0, 150)",children:[e.jsx("rect",{x:"50",y:"0",width:"700",height:"150",rx:"10",fill:"#1F2937",stroke:"#374151"}),e.jsx("text",{x:"70",y:"30",fill:"#3B82F6",fontSize:"14",fontWeight:"bold",children:"Debugging Steps"}),e.jsx("line",{x1:"70",y1:"35",x2:"200",y2:"35",stroke:"#4B5563"}),e.jsxs("g",{transform:"translate(70, 50)",children:[e.jsx("circle",{cx:"10",cy:"10",r:"8",fill:"#EF4444",children:e.jsx("animate",{attributeName:"r",values:"8;10;8",dur:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"25",y:"15",fill:"#D1D5DB",fontSize:"12",children:"Step 1: Test grep alone"}),e.jsx("text",{x:"25",y:"30",fill:"#9CA3AF",fontSize:"10",children:"grep pattern file.txt | head -5"})]}),e.jsxs("g",{transform:"translate(70, 80)",children:[e.jsx("circle",{cx:"10",cy:"10",r:"8",fill:"#F59E0B",children:e.jsx("animate",{attributeName:"r",values:"8;10;8",dur:"1s",repeatCount:"indefinite",begin:"0.3s"})}),e.jsx("text",{x:"25",y:"15",fill:"#D1D5DB",fontSize:"12",children:"Step 2: Add sed to pipeline"}),e.jsx("text",{x:"25",y:"30",fill:"#9CA3AF",fontSize:"10",children:"grep pattern file.txt | sed 's/old/new/' | head -5"})]}),e.jsxs("g",{transform:"translate(70, 110)",children:[e.jsx("circle",{cx:"10",cy:"10",r:"8",fill:"#10B981",children:e.jsx("animate",{attributeName:"r",values:"8;10;8",dur:"1s",repeatCount:"indefinite",begin:"0.6s"})}),e.jsx("text",{x:"25",y:"15",fill:"#D1D5DB",fontSize:"12",children:"Step 3: Complete pipeline"}),e.jsx("text",{x:"25",y:"30",fill:"#9CA3AF",fontSize:"10",children:"grep pattern file.txt | sed 's/old/new/' | awk '{print $1}' | head -5"})]}),e.jsxs("g",{transform:"translate(400, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"250",height:"90",rx:"5",fill:"#111827",stroke:"#374151"}),e.jsx("text",{x:"10",y:"20",fill:"#F59E0B",fontSize:"12",fontWeight:"bold",children:"Debugging Commands"}),e.jsx("text",{x:"10",y:"40",fill:"#9CA3AF",fontSize:"10",children:"set -x             # Enable tracing"}),e.jsx("text",{x:"10",y:"55",fill:"#9CA3AF",fontSize:"10",children:"set -o pipefail    # Fail on pipe errors"}),e.jsx("text",{x:"10",y:"70",fill:"#9CA3AF",fontSize:"10",children:'echo "${PIPESTATUS[@]}" # Check all exit codes'})]})]})]})})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-green-300 border-b border-green-800 pb-2",children:"Prevention Strategies and Best Practices"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-green-900/30 to-emerald-800/20 p-5 rounded-xl border border-green-700/30 hover:border-green-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-green-200",children:"Proactive Prevention"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-1",children:"Use ShellCheck"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Static analysis tool that catches common shell script errors"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"Install: apt-get install shellcheck, Use: shellcheck script.sh"})]}),e.jsxs("div",{className:"p-3 bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-1",children:"Create Test Suites"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Test scripts with known input and expected output"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"When Abhronila from Shyamnagar created test files, bug rate dropped 80%"})]}),e.jsxs("div",{className:"p-3 bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-1",children:"Version Control for Commands"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Save commands in scripts, not just typing in terminal"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"Git tracks changes and allows rollback if something breaks"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-blue-800/20 p-5 rounded-xl border border-blue-700/30 hover:border-blue-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Debugging Workflow"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Start Simple"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Test each command separately before combining"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Rule: One bug at a time is easier than ten"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Use Small Test Data"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Create 5-10 line test files instead of using production data"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Fast iteration = faster debugging"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Add Debugging Output"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Insert echo statements or awk print debugging"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:`awk '{print "DEBUG: Processing:", $0} {actual processing}'`})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-purple-900/30 to-purple-800/20 p-5 rounded-xl border border-purple-700/30 hover:border-purple-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-purple-200",children:"Real-World Debugging Stories"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-red-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-red-300 mb-1",children:"Debangshu's CSV Catastrophe"}),e.jsxs("p",{className:"text-sm text-gray-300",children:["Processed 10,000 student records with ",e.jsx("code",{children:"awk -F, '{print $1}'"})," but got wrong results. Problem: Some lines had commas in quotes. Solution: Used ",e.jsx("code",{children:`awk -FPAT='([^,]+)|("[^"]+")'`})]})]})]})}),e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-yellow-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-yellow-300 mb-1",children:"Tuhina's Silent Sed"}),e.jsxs("p",{className:"text-sm text-gray-300",children:[e.jsx("code",{children:"sed -i 's/Jan/January/' file.txt"}),' produced no changes. Problem: File had "jan" (lowercase). Solution: ',e.jsx("code",{children:"sed -i 's/Jan/January/gi' file.txt"})]})]})]})}),e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-green-300 mb-1",children:"Swadeep's Backup Salvation"}),e.jsxs("p",{className:"text-sm text-gray-300",children:["Always used ",e.jsx("code",{children:"sed -i.bak"})," for in-place editing. When a regex ate his data, the .bak file saved 8 hours of work. Moral: Always make backups before destructive operations."]})]})]})})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-yellow-900/30 to-yellow-800/20 p-5 rounded-xl border border-yellow-700/30 hover:border-yellow-500/50 transition-all duration-300",children:e.jsxs("div",{className:"p-4",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-yellow-200",children:"Debugging Cheat Sheet"}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"set -x"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Trace execution"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"echo $?"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Check exit code"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"shellcheck"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Static analysis"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"head -5"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Test with sample"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"tee"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Save intermediate"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded-lg",children:[e.jsx("div",{className:"text-xs text-yellow-400 font-bold",children:"strace"}),e.jsx("div",{className:"text-xs text-gray-400",children:"System calls"})]})]})]})})]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_2.2s_ease-out] mb-12",children:e.jsx("div",{className:"bg-gradient-to-r from-yellow-900/30 to-amber-900/30 backdrop-blur-sm rounded-2xl p-6 border border-yellow-700/50 hover:border-yellow-500/50 transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"bg-gradient-to-br from-yellow-600 to-amber-500 p-3 rounded-xl group-hover:scale-105 transition-transform duration-300",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-yellow-300",children:"Teacher's Note"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-900/40 rounded-xl border border-gray-700",children:e.jsx("p",{className:"text-gray-300 leading-relaxed",children:`Dear students, debugging is not a sign of failure—it's a core programming skill. In my 27 years, I've made every mistake in this chapter (and invented some new ones). The difference between beginners and experts isn't that experts don't make mistakes; it's that experts have systematic ways to find and fix them. Remember: "The most dangerous command is the one you're sure will work."`})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-yellow-300",children:"Sukanta Hui"}),e.jsx("div",{className:"text-sm text-gray-400",children:"27 years experience"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-amber-300",children:"Debugging Rule"}),e.jsx("div",{className:"text-sm text-gray-400",children:'"When in doubt, print it out"'})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-red-300",children:"Contact"}),e.jsx("div",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-yellow-900/20 to-amber-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-red-200",children:"Exam Survival Tip"}),e.jsx("p",{className:"text-gray-300",children:"In practical exams, if your command isn't working: 1) Write it down on paper first, 2) Test each part separately, 3) Check quotes and special characters, 4) Use small test data. Showing your debugging process can earn partial marks even if the final command isn't perfect."})]})]})]})})}),e.jsx("div",{className:"animate-[fadeSlideUp_2.4s_ease-out]",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-yellow-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-yellow-300 border-b border-yellow-800 pb-2",children:"Debugging Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:[{num:"1",title:"Test with Sample Data",desc:"Use head/tail or create small test files"},{num:"2",title:"Check File Existence",desc:"ls -la or test -f before processing"},{num:"3",title:"Verify Permissions",desc:"Can you read the file? ls -la filename"},{num:"4",title:"Check Line Endings",desc:"cat -A shows $ (LF) or ^M$ (CRLF)"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-yellow-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-yellow-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))}),e.jsx("div",{className:"space-y-4",children:[{num:"5",title:"Use set -x",desc:"Enable command tracing to see expansions"},{num:"6",title:"Check Exit Codes",desc:"echo $? after each command"},{num:"7",title:"Test Regex Separately",desc:"Use echo 'test' | grep pattern"},{num:"8",title:"Backup Before -i",desc:"Always use sed -i.bak or cp first"}].map((t,n)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsx("div",{className:"w-7 h-7 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-xs font-bold",children:t.num})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-red-200",children:t.title}),e.jsx("p",{className:"text-sm text-gray-300",children:t.desc})]})]},n))})]}),e.jsxs("div",{className:"mt-8 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Hint Section"}),e.jsx("p",{className:"text-gray-300 italic",children:"Think about: How would you debug a pipeline that works on your machine but fails on another? Observe carefully: What's different between successful and failed runs? Try changing this: Instead of fixing the error, try to reproduce it consistently first."})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Professional Tip from Experience"}),e.jsx("p",{className:"text-gray-300 text-sm",children:'When Tuhina debugged the Naihati school database issue, she created a "debugging diary" documenting: 1) What she expected, 2) What actually happened, 3) What she tried, 4) What worked. This systematic approach solved in 30 minutes what would have taken 3 hours.'})]})]})})]})]}),z=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),S=`#!/bin/bash
# Student Data Example Files
# Creating sample data files for the lab exercise

echo "=== Creating Sample Student Data Files ==="
echo ""

# Create directory for data files
mkdir -p /tmp/student_lab_data

echo "1. Mathematics marks (math_marks.txt):"
cat > /tmp/student_lab_data/math_marks.txt << 'EOF'
RollNo,Name,Mathematics
101,Swadeep Roy,92
102,Tuhina Das,88
103,Abhronila Sen,78
104,Debangshu Ghosh,85
105,Arjun Kumar,95
106, Priya Sharma , 82
107,Rohan Singh,NA
108,Anjali Verma,91
109,,75
110,Ravi Kumar,105
EOF
cat /tmp/student_lab_data/math_marks.txt
echo ""

echo "2. Science marks (science_marks.txt):"
cat > /tmp/student_lab_data/science_marks.txt << 'EOF'
RollNo;Name;Science
101;Swadeep Roy;88
102;Tuhina Das;92
103;Abhronila Sen;85
104;Debangshu Ghosh;80
105;Arjun Kumar;90
106;Priya Sharma;78
107;Rohan Singh;72
108;Anjali Verma;89
109;Sneha Patel;82
110;Ravi Kumar;88
EOF
cat /tmp/student_lab_data/science_marks.txt
echo ""

echo "3. English marks (english_marks.txt):"
cat > /tmp/student_lab_data/english_marks.txt << 'EOF'
RollNo  Name  English
101  Swadeep Roy  85
102  Tuhina Das  90
103  Abhronila Sen  82
104  Debangshu Ghosh  78
105  Arjun Kumar  88
106  Priya Sharma  85
107  Rohan Singh  68
108  Anjali Verma  92
109  Sneha Patel  80
110  Ravi Kumar  75
EOF
cat /tmp/student_lab_data/english_marks.txt
echo ""

echo "4. History marks (history_marks.txt):"
cat > /tmp/student_lab_data/history_marks.txt << 'EOF'
RollNo,Name,History
101,Swadeep Roy,78
102,Tuhina Das,85
103,Abhronila Sen,88
104,Debangshu Ghosh,82
105,Arjun Kumar,90
106,Priya Sharma,79
107,Rohan Singh,65
108,Anjali Verma,87
109,Sneha Patel,81
110,Ravi Kumar,72
EOF
cat /tmp/student_lab_data/history_marks.txt
echo ""

echo "5. Computer Science marks (cs_marks.txt):"
cat > /tmp/student_lab_data/cs_marks.txt << 'EOF'
RollNo|Name|Computer
101|Swadeep Roy|95
102|Tuhina Das|88
103|Abhronila Sen|92
104|Debangshu Ghosh|85
105|Arjun Kumar|96
106|Priya Sharma|87
107|Rohan Singh|70
108|Anjali Verma|93
109|Sneha Patel|84
110|Ravi Kumar|89
EOF
cat /tmp/student_lab_data/cs_marks.txt
echo ""

echo "6. Student information (student_info.txt):"
cat > /tmp/student_lab_data/student_info.txt << 'EOF'
RollNo,Name,Class,Section,Gender
101,Swadeep Roy,XII,A,Male
102,Tuhina Das,XII,A,Female
103,Abhronila Sen,XII,A,Female
104,Debangshu Ghosh,XII,A,Male
105,Arjun Kumar,XII,B,Male
106,Priya Sharma,XII,B,Female
107,Rohan Singh,XII,B,Male
108,Anjali Verma,XII,B,Female
109,Sneha Patel,XII,B,Female
110,Ravi Kumar,XII,C,Male
EOF
cat /tmp/student_lab_data/student_info.txt
echo ""

echo "=== Data Issues Summary ==="
echo ""
echo "Issues to fix in the data:"
echo "1. Different delimiters: , ; | and whitespace"
echo "2. Inconsistent spacing: ' Priya Sharma ' has extra spaces"
echo "3. Missing values: Roll 109 has empty name in math file"
echo "4. Invalid marks: Ravi Kumar has 105 in math (out of 100)"
echo "5. NA values: Rohan Singh has 'NA' in math"
echo "6. Mixed case: Names inconsistent across files"
echo "7. Different column orders"
echo ""
echo "Total files created:"
ls -la /tmp/student_lab_data/*.txt | wc -l
echo "Total students: 10"
echo "Total subjects: 5"`,A=`#!/bin/bash
# Student Marks Processing Script
# Step 1: Clean and process the raw data files

echo "=== Step 1: Data Cleaning and Processing ==="
echo ""

echo "1.1 Standardizing Mathematics marks file:"
echo "Original file has issues: extra spaces, NA values, invalid marks"
echo ""
echo "Cleaning steps:"
cat > /tmp/clean_math.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/math_marks.txt"
output="/tmp/student_lab_data/math_cleaned.txt"

echo "Step 1: Remove extra spaces around commas"
echo "Step 2: Replace NA with 0"
echo "Step 3: Cap marks at 100 (fix 105 -> 100)"
echo "Step 4: Remove empty lines"
echo ""

# Process the file
sed 's/ *, */,/g' "$input" | \\
    sed 's/,NA,/,0,/g' | \\
    awk -F, '{
        if ($3 > 100) $3 = 100
        if ($1 != "" && $2 != "") print $1 "," $2 "," $3
    }' > "$output"

echo "Before cleaning:"
head -n 5 "$input"
echo ""
echo "After cleaning:"
head -n 5 "$output"
EOF

chmod +x /tmp/clean_math.sh
/tmp/clean_math.sh
echo ""

echo "1.2 Processing Science marks (different delimiter):"
cat > /tmp/clean_science.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/science_marks.txt"
output="/tmp/student_lab_data/science_cleaned.txt"

echo "Converting from ; delimiter to , delimiter"
echo "Also standardizing column names"

# Convert delimiter and clean
sed 's/;/,/g' "$input" | \\
    sed 's/RollNo,Name,Science/RollNo,Name,Science/' > "$output"

echo "Original (first 3 lines):"
head -n 3 "$input"
echo ""
echo "Cleaned (first 3 lines):"
head -n 3 "$output"
EOF

chmod +x /tmp/clean_science.sh
/tmp/clean_science.sh
echo ""

echo "1.3 Processing English marks (space delimited):"
cat > /tmp/clean_english.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/english_marks.txt"
output="/tmp/student_lab_data/english_cleaned.txt"

echo "Converting space-delimited to CSV"
echo "Handling variable spaces between columns"

# Convert spaces to commas, handling multiple spaces
awk '{
    # Skip header
    if (NR == 1) {
        print "RollNo,Name,English"
        next
    }
    # For data lines, fields are separated by 2+ spaces
    rollno = $1
    name = $2 " " $3
    marks = $4
    print rollno "," name "," marks
}' "$input" > "$output"

echo "Original (first 3 lines):"
head -n 3 "$input"
echo ""
echo "Cleaned (first 3 lines):"
head -n 3 "$output"
EOF

chmod +x /tmp/clean_english.sh
/tmp/clean_english.sh
echo ""

echo "1.4 Creating unified student database:"
cat > /tmp/create_unified_db.sh << 'EOF'
#!/bin/bash
echo "Creating unified student database from all cleaned files"
echo ""

# Create temporary files for each subject
math_file="/tmp/student_lab_data/math_cleaned.txt"
science_file="/tmp/student_lab_data/science_cleaned.txt"
english_file="/tmp/student_lab_data/english_cleaned.txt"
history_file="/tmp/student_lab_data/history_marks.txt"  # Already clean
cs_file="/tmp/student_lab_data/cs_marks.txt"

# Convert CS marks from | to , delimiter
awk -F'|' 'OFS="," {print $1, $2, $3}' "$cs_file" > /tmp/cs_cleaned.txt

# Extract just RollNo and marks for each subject
awk -F, 'NR>1 {print $1 "," $3}' "$math_file" > /tmp/math_scores.txt
awk -F, 'NR>1 {print $1 "," $3}' "$science_file" > /tmp/science_scores.txt
awk -F, 'NR>1 {print $1 "," $3}' "$english_file" > /tmp/english_scores.txt
awk -F, 'NR>1 {print $1 "," $3}' "$history_file" > /tmp/history_scores.txt
awk -F, 'NR>1 {print $1 "," $3}' /tmp/cs_cleaned.txt > /tmp/cs_scores.txt

echo "Sample of extracted scores:"
echo "Math:"
head -n 3 /tmp/math_scores.txt
echo ""
echo "Science:"
head -n 3 /tmp/science_scores.txt
echo ""

# Merge all scores by RollNo
echo "Merging all scores by RollNo..."
awk -F, '
BEGIN {
    # Initialize arrays
    OFS = ","
    print "RollNo,Math,Science,English,History,Computer"
}
{
    rollno = $1
    score = $2
    
    if (FILENAME == "/tmp/math_scores.txt") math[rollno] = score
    if (FILENAME == "/tmp/science_scores.txt") science[rollno] = score
    if (FILENAME == "/tmp/english_scores.txt") english[rollno] = score
    if (FILENAME == "/tmp/history_scores.txt") history[rollno] = score
    if (FILENAME == "/tmp/cs_scores.txt") computer[rollno] = score
}
END {
    # Print all students
    for (rollno = 101; rollno <= 110; rollno++) {
        m = (rollno in math) ? math[rollno] : "NA"
        s = (rollno in science) ? science[rollno] : "NA"
        e = (rollno in english) ? english[rollno] : "NA"
        h = (rollno in history) ? history[rollno] : "NA"
        c = (rollno in computer) ? computer[rollno] : "NA"
        print rollno, m, s, e, h, c
    }
}
' /tmp/math_scores.txt /tmp/science_scores.txt /tmp/english_scores.txt /tmp/history_scores.txt /tmp/cs_scores.txt > /tmp/student_lab_data/unified_scores.csv

echo "Unified scores database:"
cat /tmp/student_lab_data/unified_scores.csv
EOF

chmod +x /tmp/create_unified_db.sh
/tmp/create_unified_db.sh
echo ""

echo "=== Processing Complete ==="
echo ""
echo "Files created:"
ls -la /tmp/student_lab_data/*cleaned* /tmp/student_lab_data/*.csv 2>/dev/null
echo ""
echo "Next step: Calculate averages and assign grades"`,R=`#!/bin/bash
# Grade Assignment Script
# Step 2: Calculate averages and assign grades

echo "=== Step 2: Grade Assignment ==="
echo ""

echo "2.1 Loading unified scores database:"
unified_file="/tmp/student_lab_data/unified_scores.csv"
echo "File: $unified_file"
echo ""
head -n 5 "$unified_file"
echo "..."

echo ""
echo "2.2 Calculating subject averages and overall average:"
cat > /tmp/calculate_averages.sh << 'EOF'
#!/bin/bash
input="$unified_file"
output="/tmp/student_lab_data/student_averages.csv"

echo "Processing each student's marks..."
echo "Converting NA to 0 for average calculation"
echo ""

awk -F, '
BEGIN {
    OFS = ","
    print "RollNo,Math,Science,English,History,Computer,Total,Average,Grade"
}
NR == 1 { next }  # Skip header

{
    rollno = $1
    
    # Convert marks to numeric, NA becomes 0
    math = ($2 == "NA") ? 0 : $2
    science = ($3 == "NA") ? 0 : $3
    english = ($4 == "NA") ? 0 : $4
    history = ($5 == "NA") ? 0 : $5
    computer = ($6 == "NA") ? 0 : $6
    
    # Count subjects with actual marks (not NA)
    subjects_count = 0
    if ($2 != "NA") subjects_count++
    if ($3 != "NA") subjects_count++
    if ($4 != "NA") subjects_count++
    if ($5 != "NA") subjects_count++
    if ($6 != "NA") subjects_count++
    
    # Calculate total and average
    total = math + science + english + history + computer
    average = (subjects_count > 0) ? total / subjects_count : 0
    
    # Assign grade based on average
    if (average >= 90) grade = "A+"
    else if (average >= 80) grade = "A"
    else if (average >= 70) grade = "B+"
    else if (average >= 60) grade = "B"
    else if (average >= 50) grade = "C"
    else if (average >= 40) grade = "D"
    else grade = "F"
    
    print rollno, math, science, english, history, computer, total, sprintf("%.2f", average), grade
}
' "$input" > "$output"

echo "Student averages with grades:"
column -t -s, "$output" | head -n 12
EOF

chmod +x /tmp/calculate_averages.sh
/tmp/calculate_averages.sh
echo ""

echo "2.3 Generating class statistics:"
cat > /tmp/class_statistics.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/student_averages.csv"

echo "=== Class Statistics ==="
echo ""

# Calculate various statistics
awk -F, '
BEGIN {
    math_sum = science_sum = english_sum = history_sum = computer_sum = 0
    math_count = science_count = english_count = history_count = computer_count = 0
    max_avg = 0
    min_avg = 100
    total_students = 0
    
    # Grade distribution
    a_plus = a = b_plus = b = c = d = f = 0
}
NR == 1 { next }

{
    # Subject averages
    if ($2 > 0) { math_sum += $2; math_count++ }
    if ($3 > 0) { science_sum += $3; science_count++ }
    if ($4 > 0) { english_sum += $4; english_count++ }
    if ($5 > 0) { history_sum += $5; history_count++ }
    if ($6 > 0) { computer_sum += $6; computer_count++ }
    
    # Overall statistics
    avg = $8
    if (avg > max_avg) max_avg = avg
    if (avg < min_avg) min_avg = avg
    
    # Grade distribution
    grade = $9
    if (grade == "A+") a_plus++
    else if (grade == "A") a++
    else if (grade == "B+") b_plus++
    else if (grade == "B") b++
    else if (grade == "C") c++
    else if (grade == "D") d++
    else if (grade == "F") f++
    
    total_students++
}
END {
    print "SUBJECT-WISE AVERAGES:"
    print "Mathematics:   " (math_count > 0 ? sprintf("%.2f", math_sum/math_count) : "N/A")
    print "Science:       " (science_count > 0 ? sprintf("%.2f", science_sum/science_count) : "N/A")
    print "English:       " (english_count > 0 ? sprintf("%.2f", english_sum/english_count) : "N/A")
    print "History:       " (history_count > 0 ? sprintf("%.2f", history_sum/history_count) : "N/A")
    print "Computer:      " (computer_count > 0 ? sprintf("%.2f", computer_sum/computer_count) : "N/A")
    print ""
    
    print "OVERALL STATISTICS:"
    print "Total Students: " total_students
    print "Highest Average: " sprintf("%.2f", max_avg)
    print "Lowest Average:  " sprintf("%.2f", min_avg)
    print "Class Average:   " sprintf("%.2f", (math_sum + science_sum + english_sum + history_sum + computer_sum) / (math_count + science_count + english_count + history_count + computer_count))
    print ""
    
    print "GRADE DISTRIBUTION:"
    print "A+: " a_plus " students"
    print "A:  " a " students"
    print "B+: " b_plus " students"
    print "B:  " b " students"
    print "C:  " c " students"
    print "D:  " d " students"
    print "F:  " f " students"
    print ""
    
    pass_rate = (total_students - f) / total_students * 100
    print "PASS RATE: " sprintf("%.2f", pass_rate) "%"
}
' "$input"
EOF

chmod +x /tmp/class_statistics.sh
/tmp/class_statistics.sh
echo ""

echo "2.4 Creating rank list:"
cat > /tmp/create_rank_list.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/student_averages.csv"
output="/tmp/student_lab_data/rank_list.csv"

echo "Generating rank list sorted by average..."
echo ""

# Add rank column
awk -F, '
BEGIN {
    OFS = ","
    print "Rank,RollNo,Name,Average,Grade"
}
NR == 1 { next }

# Store all records
{
    records[NR] = $0
    averages[NR] = $8
    rollnos[NR] = $1
}
END {
    # Sort by average (descending)
    n = length(averages)
    for (i = 2; i <= n; i++) {
        for (j = i + 1; j <= n; j++) {
            if (averages[i] < averages[j]) {
                # Swap averages
                temp_avg = averages[i]
                averages[i] = averages[j]
                averages[j] = temp_avg
                
                # Swap records
                temp_rec = records[i]
                records[i] = records[j]
                records[j] = temp_rec
                
                # Swap rollnos
                temp_roll = rollnos[i]
                rollnos[i] = rollnos[j]
                rollnos[j] = temp_roll
            }
        }
    }
    
    # Print ranked list
    for (i = 2; i <= n; i++) {
        split(records[i], fields, ",")
        rank = i - 1
        # Get name from student info file
        name = "Unknown"
        cmd = "awk -F, '\\''$1 == " fields[1] " {print $2}'\\'' /tmp/student_lab_data/student_info.txt"
        cmd | getline name
        close(cmd)
        
        print rank, fields[1], name, sprintf("%.2f", fields[8]), fields[9]
    }
}
' "$input" > "$output"

echo "Top 5 ranked students:"
head -n 6 "$output" | column -t -s,
echo ""
echo "Full rank list saved to: $output"
EOF

chmod +x /tmp/create_rank_list.sh
/tmp/create_rank_list.sh`,E=`#!/bin/bash
# Report Generation Script
# Step 3: Generate various reports from processed data

echo "=== Step 3: Report Generation ==="
echo ""

echo "3.1 Generating individual student report cards:"
cat > /tmp/generate_report_cards.sh << 'EOF'
#!/bin/bash
input="/tmp/student_lab_data/student_averages.csv"
student_info="/tmp/student_lab_data/student_info.txt"
output_dir="/tmp/student_lab_data/report_cards"
mkdir -p "$output_dir"

echo "Creating individual report cards for each student..."
echo ""

awk -F, '
BEGIN {
    # Read student info into array
    while ((getline < "'"$student_info"'") > 0) {
        split($0, info, ",")
        student_name[info[1]] = info[2]
        student_class[info[1]] = info[3]
        student_section[info[1]] = info[4]
    }
}
NR == 1 { next }  # Skip header

{
    rollno = $1
    math = $2
    science = $3
    english = $4
    history = $5
    computer = $6
    total = $7
    average = $8
    grade = $9
    
    name = student_name[rollno]
    class = student_class[rollno]
    section = student_section[rollno]
    
    # Get rank from rank list
    rank_cmd = "grep '^[0-9]*," rollno "," "'"$input"' | head -1"
    rank_cmd | getline rank_line
    close(rank_cmd)
    split(rank_line, rank_fields, ",")
    rank = rank_fields[1]
    
    # Create report card
    report_file = "'"$output_dir"'/report_" rollno "_" name ".txt"
    
    print "=========================================" > report_file
    print "      BARRACKPORE HIGH SCHOOL" > report_file
    print "      TERM EXAMINATION REPORT" > report_file
    print "=========================================" > report_file
    print "" > report_file
    print "STUDENT INFORMATION:" > report_file
    print "Name:      " name > report_file
    print "Roll No:   " rollno > report_file
    print "Class:     " class "-" section > report_file
    print "Date:      " strftime("%d-%m-%Y") > report_file
    print "" > report_file
    print "SUBJECT-WISE MARKS:" > report_file
    print "-----------------------------------------" > report_file
    print "Subject       Marks   Grade   Remarks" > report_file
    print "-----------------------------------------" > report_file
    print "Mathematics    " sprintf("%3d", math) "      " get_subject_grade(math) "     " get_remarks(math) > report_file
    print "Science        " sprintf("%3d", science) "      " get_subject_grade(science) "     " get_remarks(science) > report_file
    print "English        " sprintf("%3d", english) "      " get_subject_grade(english) "     " get_remarks(english) > report_file
    print "History        " sprintf("%3d", history) "      " get_subject_grade(history) "     " get_remarks(history) > report_file
    print "Computer       " sprintf("%3d", computer) "      " get_subject_grade(computer) "     " get_remarks(computer) > report_file
    print "-----------------------------------------" > report_file
    print "" > report_file
    print "OVERALL PERFORMANCE:" > report_file
    print "Total Marks:   " total "/500" > report_file
    print "Average:       " sprintf("%.2f", average) "%" > report_file
    print "Overall Grade: " grade > report_file
    print "Class Rank:    " rank " (out of 10)" > report_file
    print "-----------------------------------------" > report_file
    print "" > report_file
    print "TEACHER'"'"'S REMARKS:" > report_file
    print get_overall_remarks(grade) > report_file
    print "" > report_file
    print "=========================================" > report_file
    print "Principal'"'"'s Signature: _______________" > report_file
    print "Class Teacher: _______________" > report_file
    print "=========================================" > report_file
    
    print "Generated report for " name " (Roll No: " rollno ")"
}

function get_subject_grade(marks) {
    if (marks >= 90) return "A+"
    else if (marks >= 80) return "A"
    else if (marks >= 70) return "B+"
    else if (marks >= 60) return "B"
    else if (marks >= 50) return "C"
    else if (marks >= 40) return "D"
    else return "F"
}

function get_remarks(marks) {
    if (marks >= 90) return "Outstanding"
    else if (marks >= 80) return "Excellent"
    else if (marks >= 70) return "Very Good"
    else if (marks >= 60) return "Good"
    else if (marks >= 50) return "Satisfactory"
    else if (marks >= 40) return "Needs Improvement"
    else return "Poor"
}

function get_overall_remarks(grade) {
    if (grade == "A+") return "Exceptional performance. Keep up the excellent work!"
    else if (grade == "A") return "Very good performance. Continue to work hard."
    else if (grade == "B+") return "Good performance. Room for improvement."
    else if (grade == "B") return "Satisfactory performance. Needs more focus."
    else if (grade == "C") return "Average performance. Requires more effort."
    else if (grade == "D") return "Below average. Needs significant improvement."
    else return "Failed. Requires remedial classes and parental guidance."
}
' "$input"

echo ""
echo "Report cards generated in: $output_dir"
echo "Sample report card for Swadeep Roy:"
cat "$output_dir/report_101_Swadeep Roy.txt" 2>/dev/null || echo "Report not found"
EOF

chmod +x /tmp/generate_report_cards.sh
/tmp/generate_report_cards.sh
echo ""

echo "3.2 Generating class-wise summary report:"
cat > /tmp/generate_class_summary.sh << 'EOF'
#!/bin/bash
output="/tmp/student_lab_data/class_summary.txt"

echo "Generating comprehensive class summary..."
echo ""

# Combine various statistics
{
    echo "================================================"
    echo "       BARRACKPORE HIGH SCHOOL - CLASS XII"
    echo "           TERM EXAMINATION SUMMARY"
    echo "================================================"
    echo ""
    echo "GENERATED ON: $(date)"
    echo ""
    
    echo "1. OVERALL STATISTICS"
    echo "====================="
    awk -F, '
    BEGIN {
        total_students = 0
        total_avg = 0
        pass_count = 0
    }
    NR == 1 { next }
    {
        total_students++
        total_avg += $8
        if ($9 != "F") pass_count++
    }
    END {
        print "Total Students:      " total_students
        print "Class Average:       " sprintf("%.2f", total_avg/total_students) "%"
        print "Pass Percentage:     " sprintf("%.2f", (pass_count/total_students)*100) "%"
        print "Fail Percentage:     " sprintf("%.2f", ((total_students-pass_count)/total_students)*100) "%"
    }
    ' /tmp/student_lab_data/student_averages.csv
    
    echo ""
    echo "2. TOP PERFORMERS"
    echo "================="
    echo "Rank  Roll No  Name              Average  Grade"
    echo "----  -------  ----------------  -------  -----"
    head -n 5 /tmp/student_lab_data/rank_list.csv | awk -F, '{printf "%-4s  %-7s  %-16s  %-7s  %-5s\\n", $1, $2, $3, $4, $5}'
    
    echo ""
    echo "3. SUBJECT-WISE ANALYSIS"
    echo "========================"
    awk -F, '
    BEGIN {
        math_sum = science_sum = english_sum = history_sum = computer_sum = 0
        math_count = science_count = english_count = history_count = computer_count = 0
        math_max = science_max = english_max = history_max = computer_max = 0
        math_min = science_min = english_min = history_min = computer_min = 100
    }
    NR == 1 { next }
    {
        if ($2 > 0) {
            math_sum += $2; math_count++
            if ($2 > math_max) math_max = $2
            if ($2 < math_min) math_min = $2
        }
        if ($3 > 0) {
            science_sum += $3; science_count++
            if ($3 > science_max) science_max = $3
            if ($3 < science_min) science_min = $3
        }
        if ($4 > 0) {
            english_sum += $4; english_count++
            if ($4 > english_max) english_max = $4
            if ($4 < english_min) english_min = $4
        }
        if ($5 > 0) {
            history_sum += $5; history_count++
            if ($5 > history_max) history_max = $5
            if ($5 < history_min) history_min = $5
        }
        if ($6 > 0) {
            computer_sum += $6; computer_count++
            if ($6 > computer_max) computer_max = $6
            if ($6 < computer_min) computer_min = $6
        }
    }
    END {
        printf "%-12s %-8s %-8s %-8s\\n", "Subject", "Average", "Highest", "Lowest"
        printf "%-12s %-8s %-8s %-8s\\n", "--------", "-------", "-------", "------"
        printf "%-12s %-8s %-8s %-8s\\n", "Mathematics", sprintf("%.2f", math_sum/math_count), math_max, math_min
        printf "%-12s %-8s %-8s %-8s\\n", "Science", sprintf("%.2f", science_sum/science_count), science_max, science_min
        printf "%-12s %-8s %-8s %-8s\\n", "English", sprintf("%.2f", english_sum/english_count), english_max, english_min
        printf "%-12s %-8s %-8s %-8s\\n", "History", sprintf("%.2f", history_sum/history_count), history_max, history_min
        printf "%-12s %-8s %-8s %-8s\\n", "Computer", sprintf("%.2f", computer_sum/computer_count), computer_max, computer_min
    }
    ' /tmp/student_lab_data/student_averages.csv
    
    echo ""
    echo "4. GRADE DISTRIBUTION"
    echo "====================="
    awk -F, '
    BEGIN {
        a_plus = a = b_plus = b = c = d = f = 0
    }
    NR == 1 { next }
    {
        grade = $9
        if (grade == "A+") a_plus++
        else if (grade == "A") a++
        else if (grade == "B+") b_plus++
        else if (grade == "B") b++
        else if (grade == "C") c++
        else if (grade == "D") d++
        else if (grade == "F") f++
    }
    END {
        total = a_plus + a + b_plus + b + c + d + f
        printf "A+: %2d students (%5.1f%%)\\n", a_plus, (a_plus/total)*100
        printf "A:  %2d students (%5.1f%%)\\n", a, (a/total)*100
        printf "B+: %2d students (%5.1f%%)\\n", b_plus, (b_plus/total)*100
        printf "B:  %2d students (%5.1f%%)\\n", b, (b/total)*100
        printf "C:  %2d students (%5.1f%%)\\n", c, (c/total)*100
        printf "D:  %2d students (%5.1f%%)\\n", d, (d/total)*100
        printf "F:  %2d students (%5.1f%%)\\n", f, (f/total)*100
    }
    ' /tmp/student_lab_data/student_averages.csv
    
    echo ""
    echo "5. RECOMMENDATIONS"
    echo "=================="
    echo "1. Students with grade F need remedial classes"
    echo "2. Focus on improving English scores"
    echo "3. Computer Science performed exceptionally well"
    echo "4. Consider additional support for Mathematics"
    echo ""
    echo "================================================"
    echo "Prepared by: School Administration System"
    echo "================================================"
} > "$output"

echo "Class summary report generated: $output"
echo ""
echo "First 30 lines of summary:"
head -n 30 "$output"
EOF

chmod +x /tmp/generate_class_summary.sh
/tmp/generate_class_summary.sh`,C=`#!/bin/bash
# Comprehensive Lab Solution
# Complete solution integrating all steps

echo "=== COMPREHENSIVE LAB SOLUTION ==="
echo "Student Marks Processing System"
echo "================================="
echo ""

# Configuration
DATA_DIR="/tmp/student_lab_comprehensive"
mkdir -p "$DATA_DIR"

echo "Step 0: Create sample data"
echo "--------------------------"
cat > "$DATA_DIR/create_sample_data.sh" << 'SAMPLE'
#!/bin/bash
# Create all sample data files
echo "Creating sample data files..."

# Student info
cat > $DATA_DIR/students.csv << EOF
101,Swadeep Roy,XII,A
102,Tuhina Das,XII,A
103,Abhronila Sen,XII,A
104,Debangshu Ghosh,XII,A
105,Arjun Kumar,XII,B
106,Priya Sharma,XII,B
107,Rohan Singh,XII,B
108,Anjali Verma,XII,B
109,Sneha Patel,XII,B
110,Ravi Kumar,XII,C
EOF

# Subject marks with various issues
cat > $DATA_DIR/math.txt << EOF
101  ,Swadeep Roy,  92
102,  Tuhina Das  ,88
103,Abhronila Sen,78
104,Debangshu Ghosh,85
105,Arjun Kumar,95
106, Priya Sharma , 82
107,Rohan Singh,NA
108,Anjali Verma,91
109,,75
110,Ravi Kumar,105
EOF

cat > $DATA_DIR/science.csv << EOF
RollNo;Name;Science
101;Swadeep Roy;88
102;Tuhina Das;92
103;Abhronila Sen;85
104;Debangshu Ghosh;80
105;Arjun Kumar;90
106;Priya Sharma;78
107;Rohan Singh;72
108;Anjali Verma;89
109;Sneha Patel;82
110;Ravi Kumar;88
EOF

cat > $DATA_DIR/english.tsv << EOF
RollNo	Name	English
101	Swadeep Roy	85
102	Tuhina Das	90
103	Abhronila Sen	82
104	Debangshu Ghosh	78
105	Arjun Kumar	88
106	Priya Sharma	85
107	Rohan Singh	68
108	Anjali Verma	92
109	Sneha Patel	80
110	Ravi Kumar	75
EOF

echo "Sample data created in $DATA_DIR/"
SAMPLE

chmod +x "$DATA_DIR/create_sample_data.sh"
"$DATA_DIR/create_sample_data.sh"
echo ""

echo "Step 1: Data Cleaning Module"
echo "----------------------------"
cat > "$DATA_DIR/clean_data.sh" << 'CLEAN'
#!/bin/bash
# Clean all data files

echo "1.1 Cleaning Mathematics data..."
awk '
BEGIN {FS=","; OFS=","}
{
    gsub(/^[ \\t]+|[ \\t]+$/, "", $1)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $2)
    gsub(/^[ \\t]+|[ \\t]+$/, "", $3)
    
    if ($3 == "NA" || $3 == "") $3 = 0
    if ($3 > 100) $3 = 100
    
    if ($1 != "" && $2 != "") print $1, $2, $3
}' "$DATA_DIR/math.txt" > "$DATA_DIR/math_clean.csv"

echo "1.2 Cleaning Science data..."
sed 's/;/,/g' "$DATA_DIR/science.csv" | tail -n +2 > "$DATA_DIR/science_clean.csv"

echo "1.3 Cleaning English data..."
tail -n +2 "$DATA_DIR/english.tsv" | awk 'BEGIN {FS="\\t"; OFS=","} {print $1, $2, $3}' > "$DATA_DIR/english_clean.csv"

echo "Data cleaning complete!"
CLEAN

chmod +x "$DATA_DIR/clean_data.sh"
"$DATA_DIR/clean_data.sh"
echo ""

echo "Step 2: Data Processing Module"
echo "------------------------------"
cat > "$DATA_DIR/process_data.sh" << 'PROCESS'
#!/bin/bash
# Process cleaned data

echo "2.1 Creating unified database..."
# Create a unified file with all marks
awk -F, '
BEGIN {
    print "RollNo,Name,Math,Science,English"
}
# Read math data into arrays
FILENAME == "'"$DATA_DIR/math_clean.csv"'" {
    math_name[$1] = $2
    math_mark[$1] = $3
}
FILENAME == "'"$DATA_DIR/science_clean.csv"'" {
    science_name[$1] = $2
    science_mark[$1] = $3
}
FILENAME == "'"$DATA_DIR/english_clean.csv"'" {
    english_name[$1] = $2
    english_mark[$1] = $3
}
END {
    for (rollno = 101; rollno <= 110; rollno++) {
        name = math_name[rollno] ? math_name[rollno] : 
               science_name[rollno] ? science_name[rollno] : 
               english_name[rollno] ? english_name[rollno] : "Unknown"
        
        math = (rollno in math_mark) ? math_mark[rollno] : 0
        science = (rollno in science_mark) ? science_mark[rollno] : 0
        english = (rollno in english_mark) ? english_mark[rollno] : 0
        
        print rollno "," name "," math "," science "," english
    }
}' "$DATA_DIR/math_clean.csv" "$DATA_DIR/science_clean.csv" "$DATA_DIR/english_clean.csv" > "$DATA_DIR/unified.csv"

echo "2.2 Calculating averages and grades..."
awk -F, '
BEGIN {
    print "RollNo,Name,Math,Science,English,Total,Average,Grade"
}
NR == 1 { next }
{
    rollno = $1
    name = $2
    math = $3
    science = $4
    english = $5
    
    total = math + science + english
    average = total / 3
    
    if (average >= 90) grade = "A+"
    else if (average >= 80) grade = "A"
    else if (average >= 70) grade = "B+"
    else if (average >= 60) grade = "B"
    else if (average >= 50) grade = "C"
    else if (average >= 40) grade = "D"
    else grade = "F"
    
    print rollno "," name "," math "," science "," english "," total "," sprintf("%.2f", average) "," grade
}' "$DATA_DIR/unified.csv" > "$DATA_DIR/processed.csv"

echo "Processing complete!"
PROCESS

chmod +x "$DATA_DIR/process_data.sh"
"$DATA_DIR/process_data.sh"
echo ""

echo "Step 3: Report Generation Module"
echo "--------------------------------"
cat > "$DATA_DIR/generate_reports.sh" << 'REPORT'
#!/bin/bash
# Generate various reports

echo "3.1 Generating rank list..."
sort -t, -k7,7nr "$DATA_DIR/processed.csv" | awk -F, '
BEGIN {
    print "Rank,RollNo,Name,Average,Grade"
    rank = 0
    last_avg = -1
    same_rank_count = 0
}
NR == 1 { next }
{
    if ($7 != last_avg) {
        rank = rank + same_rank_count + 1
        same_rank_count = 0
    } else {
        same_rank_count++
    }
    last_avg = $7
    print rank "," $1 "," $2 "," $7 "," $8
}' > "$DATA_DIR/rank_list.csv"

echo "3.2 Generating class summary..."
{
    echo "CLASS PERFORMANCE SUMMARY"
    echo "=========================="
    echo ""
    echo "Date: $(date)"
    echo ""
    
    echo "Top 3 Students:"
    echo "---------------"
    head -n 3 "$DATA_DIR/rank_list.csv" | awk -F, '{printf "%d. %s (Roll No: %s) - %s (Avg: %s)\\n", $1, $3, $2, $5, $4}'
    echo ""
    
    echo "Grade Distribution:"
    echo "------------------"
    awk -F, '
    BEGIN {
        a_plus = a = b_plus = b = c = d = f = 0
    }
    NR == 1 { next }
    {
        grade = $8
        if (grade == "A+") a_plus++
        else if (grade == "A") a++
        else if (grade == "B+") b_plus++
        else if (grade == "B") b++
        else if (grade == "C") c++
        else if (grade == "D") d++
        else if (grade == "F") f++
    }
    END {
        total = a_plus + a + b_plus + b + c + d + f
        printf "A+: %d (%.1f%%)\\n", a_plus, (a_plus/total)*100
        printf "A:  %d (%.1f%%)\\n", a, (a/total)*100
        printf "B+: %d (%.1f%%)\\n", b_plus, (b_plus/total)*100
        printf "B:  %d (%.1f%%)\\n", b, (b/total)*100
        printf "C:  %d (%.1f%%)\\n", c, (c/total)*100
        printf "D:  %d (%.1f%%)\\n", d, (d/total)*100
        printf "F:  %d (%.1f%%)\\n", f, (f/total)*100
        printf "\\nPass Rate: %.1f%%\\n", ((total-f)/total)*100
    }
    ' "$DATA_DIR/processed.csv"
    
    echo ""
    echo "Subject-wise Performance:"
    echo "-------------------------"
    awk -F, '
    BEGIN {
        math_sum = science_sum = english_sum = 0
        math_count = science_count = english_count = 0
    }
    NR == 1 { next }
    {
        if ($3 > 0) { math_sum += $3; math_count++ }
        if ($4 > 0) { science_sum += $4; science_count++ }
        if ($5 > 0) { english_sum += $5; english_count++ }
    }
    END {
        printf "Mathematics: %.1f/100\\n", math_sum/math_count
        printf "Science:     %.1f/100\\n", science_sum/science_count
        printf "English:     %.1f/100\\n", english_sum/english_count
    }
    ' "$DATA_DIR/processed.csv"
} > "$DATA_DIR/class_summary.txt"

echo "3.3 Generating individual reports..."
mkdir -p "$DATA_DIR/individual_reports"
awk -F, '
NR == 1 { next }
{
    rollno = $1
    name = $2
    math = $3
    science = $4
    english = $5
    total = $6
    average = $7
    grade = $8
    
    # Get rank
    rank_cmd = "grep '\\''^[0-9]*," rollno "," "'"$DATA_DIR/rank_list.csv"'" | head -1"
    rank_cmd | getline rank_line
    close(rank_cmd)
    split(rank_line, rank_fields, ",")
    rank = rank_fields[1]
    
    report_file = "'"$DATA_DIR/individual_reports/"'" "report_" rollno ".txt"
    
    print "STUDENT REPORT CARD" > report_file
    print "===================" > report_file
    print "Name:   " name > report_file
    print "Roll No: " rollno > report_file
    print "" > report_file
    print "SUBJECT    MARKS   GRADE" > report_file
    print "-------    -----   -----" > report_file
    print "Math       " sprintf("%3d", math) "      " get_grade(math) > report_file
    print "Science    " sprintf("%3d", science) "      " get_grade(science) > report_file
    print "English    " sprintf("%3d", english) "      " get_grade(english) > report_file
    print "" > report_file
    print "TOTAL:     " total "/300" > report_file
    print "AVERAGE:   " sprintf("%.1f", average) "%" > report_file
    print "GRADE:     " grade > report_file
    print "RANK:      " rank " of 10" > report_file
    print "" > report_file
    print "Generated on: " strftime("%d-%m-%Y") > report_file
    
    print "Generated report for " name
}

function get_grade(marks) {
    if (marks >= 90) return "A+"
    else if (marks >= 80) return "A"
    else if (marks >= 70) return "B+"
    else if (marks >= 60) return "B"
    else if (marks >= 50) return "C"
    else if (marks >= 40) return "D"
    else return "F"
}
' "$DATA_DIR/processed.csv"

echo "Report generation complete!"
REPORT

chmod +x "$DATA_DIR/generate_reports.sh"
"$DATA_DIR/generate_reports.sh"
echo ""

echo "Step 4: Verification and Output"
echo "-------------------------------"
echo ""
echo "4.1 Final output files:"
echo "======================="
ls -la "$DATA_DIR/"*.csv "$DATA_DIR/"*.txt "$DATA_DIR/individual_reports/" 2>/dev/null | head -20
echo ""

echo "4.2 Sample outputs:"
echo "==================="
echo "Processed data (first 3 lines):"
head -n 4 "$DATA_DIR/processed.csv" | column -t -s,
echo ""
echo "Rank list (top 3):"
head -n 4 "$DATA_DIR/rank_list.csv" | column -t -s,
echo ""
echo "Class summary:"
head -n 20 "$DATA_DIR/class_summary.txt"
echo ""
echo "Sample individual report (Roll No 101):"
cat "$DATA_DIR/individual_reports/report_101.txt" 2>/dev/null || echo "Report not found"
echo ""

echo "4.3 Statistics:"
echo "==============="
echo "Total students processed: $(tail -n +2 "$DATA_DIR/processed.csv" | wc -l)"
echo "Reports generated: $(ls "$DATA_DIR/individual_reports/"*.txt 2>/dev/null | wc -l)"
echo "Class average: $(awk -F, 'NR>1 {sum+=$7; count++} END {printf "%.2f", sum/count}' "$DATA_DIR/processed.csv")%"
echo ""

echo "========================================"
echo "LAB COMPLETED SUCCESSFULLY!"
echo "All tasks completed: Data cleaning, processing,"
echo "grade assignment, and report generation."
echo "========================================"`,D=()=>e.jsxs("div",{className:"dark min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-gray-100 p-4 md:p-8",children:[e.jsx("style",{children:`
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
                
                @keyframes labPulse {
                    0%, 100% {
                        transform: scale(1);
                        box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
                    }
                    50% {
                        transform: scale(1.02);
                        box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
                    }
                }
                
                @keyframes dataFlow {
                    0% {
                        transform: translateX(-100%);
                        opacity: 0;
                    }
                    100% {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes progressBar {
                    0% {
                        width: 0%;
                    }
                    100% {
                        width: 100%;
                    }
                }
                `}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.8s_ease-out] mb-10",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("div",{className:"w-3 h-8 bg-blue-500 rounded-full"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent",children:"Topic 23: Practical Lab - Generate Student Marks Reports from Text Files"})]}),e.jsx("p",{className:"text-xl text-gray-300 leading-relaxed animate-[fadeSlideUp_1s_ease-out]",children:"Apply your text processing skills to solve real-world problems: Process, analyze, and generate comprehensive student reports"})]}),e.jsx("div",{className:"animate-[fadeSlideUp_1s_ease-out] mb-12 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 backdrop-blur-sm rounded-2xl p-6 border border-blue-700/50 hover:border-blue-500/50 transition-all duration-500",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"flex-shrink-0 animate-[labPulse_3s_ease-in-out_infinite]",children:e.jsx("svg",{className:"w-12 h-12 text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"})})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold mb-3 text-blue-300",children:"Lab Scenario: Barrackpore High School Exam Processing"}),e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"Swadeep, the school administrator at Barrackpore High School, needs to process examination results for 500+ students. The data comes in messy text files with inconsistencies. Your task: Clean the data, calculate statistics, assign grades, and generate professional reports using only Unix text processing tools."})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-emerald-300 border-b border-emerald-800 pb-2",children:"Lab Objectives"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-6",children:[{objective:"Data Cleaning",tasks:["Fix formatting issues","Handle missing values","Standardize data"],icon:"M3 10h11M9 21V5a2 2 0 012-2h2a2 2 0 012 2v16m-3.22-6.22l2.44-2.44m0 0l2.44-2.44M15.78 15.78l2.44 2.44M3 10h6m0 0v11",color:"blue"},{objective:"Processing",tasks:["Calculate averages","Assign grades","Generate statistics"],icon:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",color:"purple"},{objective:"Reporting",tasks:["Create summary reports","Generate class lists","Produce analytics"],icon:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",color:"green"}].map((t,n)=>e.jsxs("div",{className:`animate-[fadeSlideUp_${1.2+n*.1}s_ease-out] bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-5 rounded-xl border border-${t.color}-700/30 hover:border-${t.color}-500/50 transition-all duration-300 hover:scale-[1.02]`,children:[e.jsxs("div",{className:`flex items-center gap-3 mb-4 text-${t.color}-300`,children:[e.jsx("svg",{className:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})}),e.jsx("h3",{className:"font-bold text-xl",children:t.objective})]}),e.jsx("ul",{className:"space-y-2",children:t.tasks.map((i,a)=>e.jsxs("li",{className:"flex items-center gap-2 text-sm text-gray-300",children:[e.jsx("div",{className:`w-2 h-2 bg-${t.color}-500 rounded-full`}),i]},a))})]},n))})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.4s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-cyan-300 border-b border-cyan-800 pb-2",children:"Sample Data Structure"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/40 transition-all duration-300 mb-8",children:[e.jsx(s,{fileModule:S,title:"Student Marks Data Files",highlightLines:[3,7,11,15,19,23]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-cyan-300 mb-3",children:"Data Flow Visualization"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 800 350",className:"w-full",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Data Sources (Multiple Files)"}),[{x:20,label:"math.txt",color:"#EF4444"},{x:120,label:"science.txt",color:"#3B82F6"},{x:220,label:"english.txt",color:"#10B981"},{x:320,label:"history.txt",color:"#F59E0B"},{x:420,label:"attendance.txt",color:"#8B5CF6"}].map((t,n)=>e.jsxs("g",{transform:`translate(${t.x}, 50)`,children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"40",rx:"5",fill:t.color,className:"hover:opacity-90 transition-opacity duration-300",children:e.jsx("animate",{attributeName:"y",values:"0;5;0",dur:"2s",repeatCount:"indefinite",begin:`${n*.3}s`})}),e.jsx("text",{x:"40",y:"25",textAnchor:"middle",fill:"white",fontSize:"10",children:t.label})]},n))]}),e.jsxs("g",{transform:"translate(0, 120)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Processing Pipeline"}),e.jsx("path",{d:"M100,50 L100,80",stroke:"#9CA3AF",strokeWidth:"2",strokeDasharray:"5,5",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("g",{transform:"translate(50, 100)",children:[{x:0,label:"Clean",color:"#EF4444",width:60},{x:80,label:"Merge",color:"#3B82F6",width:60},{x:160,label:"Calculate",color:"#10B981",width:80},{x:260,label:"Grade",color:"#F59E0B",width:60},{x:340,label:"Sort",color:"#8B5CF6",width:60},{x:420,label:"Report",color:"#EC4899",width:70}].map((t,n)=>e.jsxs("g",{transform:`translate(${t.x}, 0)`,children:[e.jsx("rect",{x:"0",y:"0",width:t.width,height:"40",rx:"5",fill:t.color,className:"hover:opacity-90 transition-opacity duration-300 animate-[dataFlow_3s_ease-in-out_infinite]",style:{animationDelay:`${n*.5}s`},children:e.jsx("animate",{attributeName:"fill",values:`${t.color};#000000;${t.color}`,dur:"3s",repeatCount:"indefinite",begin:`${n*.5}s`})}),e.jsx("text",{x:t.width/2,y:"25",textAnchor:"middle",fill:"white",fontSize:"10",children:t.label}),n<5&&e.jsx("path",{d:`M${t.width},20 L${t.width+20},20`,stroke:"#9CA3AF",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",repeatCount:"indefinite",begin:`${n*.5}s`})})]},n))})]}),e.jsxs("g",{transform:"translate(0, 220)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Output Reports"}),[{x:50,label:"Class Report",color:"#10B981",icon:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"},{x:200,label:"Rank List",color:"#3B82F6",icon:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"},{x:350,label:"Statistics",color:"#F59E0B",icon:"M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"},{x:500,label:"Grade Sheet",color:"#8B5CF6",icon:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"}].map((t,n)=>e.jsxs("g",{transform:`translate(${t.x}, 50)`,children:[e.jsx("rect",{x:"0",y:"0",width:"120",height:"60",rx:"8",fill:t.color,className:"hover:opacity-90 transition-opacity duration-300",children:e.jsx("animate",{attributeName:"y",values:"0;-5;0",dur:"2s",repeatCount:"indefinite",begin:`${n*.4}s`})}),e.jsx("text",{x:"60",y:"25",textAnchor:"middle",fill:"white",fontSize:"10",fontWeight:"bold",children:t.label}),e.jsx("text",{x:"60",y:"40",textAnchor:"middle",fill:"white",fontSize:"8",children:"(PDF/CSV/TXT)"})]},n))]})]})})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-red-500/30 transition-all duration-500",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-red-300",children:"Common Data Issues to Fix"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-700",children:[e.jsx("th",{className:"text-left py-3 px-4 text-red-300",children:"Issue Type"}),e.jsx("th",{className:"text-left py-3 px-4 text-red-300",children:"Example"}),e.jsx("th",{className:"text-left py-3 px-4 text-red-300",children:"Impact"}),e.jsx("th",{className:"text-left py-3 px-4 text-green-300",children:"Solution"})]})}),e.jsx("tbody",{children:[{issue:"Missing Marks",example:"Science: , English: 85",impact:"Average calculation fails",solution:"Replace with 0 or NA"},{issue:"Inconsistent Case",example:"john doe, JOHN DOE, John Doe",impact:"Duplicate detection fails",solution:"Standardize to Title Case"},{issue:"Extra Whitespace",example:"Swadeep  ,  85",impact:"Field splitting incorrect",solution:"Trim spaces with sed"},{issue:"Mixed Delimiters",example:"Name: Swadeep, Marks:85",impact:"awk -F fails",solution:"Standardize delimiter"},{issue:"Invalid Marks",example:"Math: 105 (out of 100)",impact:"Statistics skewed",solution:"Validate range 0-100"}].map((t,n)=>e.jsxs("tr",{className:"border-b border-gray-800 hover:bg-gray-800/50 transition-colors duration-300",children:[e.jsx("td",{className:"py-3 px-4 text-gray-300",children:t.issue}),e.jsx("td",{className:"py-3 px-4",children:e.jsx("code",{className:"bg-gray-900/50 px-2 py-1 rounded text-xs",children:t.example})}),e.jsx("td",{className:"py-3 px-4 text-red-400",children:t.impact}),e.jsx("td",{className:"py-3 px-4 text-green-400",children:t.solution})]},n))})]})})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.6s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-purple-300 border-b border-purple-800 pb-2",children:"Step 1: Data Processing & Cleaning"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-purple-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:A,title:"Student Marks Processing Script",highlightLines:[4,8,12,16,20,24,28,32]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-3",children:"Processing Steps Visualization"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[{step:"1. Load",desc:"Read all subject files",color:"blue",icon:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"},{step:"2. Clean",desc:"Fix formatting issues",color:"red",icon:"M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"},{step:"3. Merge",desc:"Combine all data",color:"green",icon:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"},{step:"4. Calculate",desc:"Compute averages",color:"yellow",icon:"M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"}].map((t,n)=>e.jsxs("div",{className:"bg-gray-800/30 p-3 rounded-lg text-center hover:bg-gray-800/50 transition-all duration-300",children:[e.jsx("div",{className:`text-${t.color}-400 mb-1 flex justify-center`,children:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:t.icon})})}),e.jsx("div",{className:"font-semibold text-gray-200 text-sm",children:t.step}),e.jsx("div",{className:"text-xs text-gray-400",children:t.desc})]},n))})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700/50 hover:border-cyan-500/30 transition-all duration-500",children:[e.jsx("h3",{className:"text-xl font-bold mb-4 text-cyan-300",children:"Processing Progress Tracking"}),e.jsx("div",{className:"space-y-4",children:[{task:"Data Loading",progress:100,color:"green"},{task:"Format Cleaning",progress:85,color:"blue"},{task:"Missing Value Handling",progress:70,color:"yellow"},{task:"Data Validation",progress:60,color:"purple"},{task:"Final Merge",progress:40,color:"red"}].map((t,n)=>e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-gray-300",children:t.task}),e.jsxs("span",{className:`text-${t.color}-400`,children:[t.progress,"%"]})]}),e.jsx("div",{className:"h-2 bg-gray-700 rounded-full overflow-hidden",children:e.jsx("div",{className:`h-full bg-${t.color}-500 rounded-full animate-[progressBar_2s_ease-out]`,style:{width:`${t.progress}%`}})})]},n))})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_1.8s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-green-300 border-b border-green-800 pb-2",children:"Step 2: Grade Assignment & Classification"}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-green-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:R,title:"Grade Assignment Based on Marks",highlightLines:[4,8,12,16,20,24,28]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-3",children:"Grade Distribution System"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("svg",{viewBox:"0 0 700 250",className:"w-full",children:[e.jsxs("g",{transform:"translate(0, 0)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Grade Classification Scale"}),[{grade:"A+",range:"90-100",color:"#10B981",width:120},{grade:"A",range:"80-89",color:"#34D399",width:110},{grade:"B+",range:"70-79",color:"#3B82F6",width:100},{grade:"B",range:"60-69",color:"#60A5FA",width:90},{grade:"C",range:"50-59",color:"#F59E0B",width:80},{grade:"D",range:"40-49",color:"#F97316",width:70},{grade:"F",range:"0-39",color:"#EF4444",width:60}].map((t,n)=>e.jsxs("g",{transform:`translate(${n*100}, 50)`,children:[e.jsx("rect",{x:"0",y:"0",width:"80",height:"40",rx:"5",fill:t.color,className:"hover:opacity-90 transition-opacity duration-300",children:e.jsx("animate",{attributeName:"height",values:"40;50;40",dur:"2s",repeatCount:"indefinite",begin:`${n*.3}s`})}),e.jsx("text",{x:"40",y:"20",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:t.grade}),e.jsx("text",{x:"40",y:"35",textAnchor:"middle",fill:"white",fontSize:"10",children:t.range})]},n))]}),e.jsxs("g",{transform:"translate(0, 120)",children:[e.jsx("text",{x:"10",y:"30",fill:"#9CA3AF",fontSize:"14",children:"Sample Grade Distribution (500 Students)"}),[{grade:"A+",count:45,color:"#10B981"},{grade:"A",count:85,color:"#34D399"},{grade:"B+",count:120,color:"#3B82F6"},{grade:"B",count:110,color:"#60A5FA"},{grade:"C",count:75,color:"#F59E0B"},{grade:"D",count:40,color:"#F97316"},{grade:"F",count:25,color:"#EF4444"}].map((t,n)=>e.jsxs("g",{transform:`translate(${50+n*80}, 50)`,children:[e.jsx("rect",{x:"0",y:100-t.count/2,width:"40",height:t.count/2,fill:t.color,rx:"3",className:"hover:opacity-90 transition-opacity duration-300",children:e.jsx("animate",{attributeName:"height",from:"0",to:t.count/2,dur:"1s",fill:"freeze",begin:`${n*.2}s`})}),e.jsx("text",{x:"20",y:95-t.count/2,textAnchor:"middle",fill:"white",fontSize:"10",children:t.count}),e.jsx("text",{x:"20",y:"120",textAnchor:"middle",fill:"#9CA3AF",fontSize:"10",children:t.grade})]},n)),e.jsxs("g",{transform:"translate(500, 50)",children:[e.jsx("rect",{x:"0",y:"0",width:"180",height:"100",rx:"5",fill:"#1F2937",stroke:"#374151"}),e.jsx("text",{x:"10",y:"20",fill:"#10B981",fontSize:"12",fontWeight:"bold",children:"Class Statistics"}),e.jsx("line",{x1:"10",y1:"25",x2:"170",y2:"25",stroke:"#4B5563"}),e.jsx("text",{x:"10",y:"45",fill:"#D1D5DB",fontSize:"10",children:"Total Students: 500"}),e.jsx("text",{x:"10",y:"60",fill:"#D1D5DB",fontSize:"10",children:"Class Average: 68.5%"}),e.jsx("text",{x:"10",y:"75",fill:"#D1D5DB",fontSize:"10",children:"Top Grade: A+ (45 students)"}),e.jsx("text",{x:"10",y:"90",fill:"#D1D5DB",fontSize:"10",children:"Pass Rate: 95%"})]})]})]})})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-yellow-300 border-b border-yellow-800 pb-2",children:"Step 3: Report Generation & Output"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-yellow-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:E,title:"Comprehensive Report Generation",highlightLines:[4,8,12,16,20,24,28,32]}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-blue-500/20",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-2",children:"Report Types Generated"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-300",children:[e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-blue-500 rounded-full"}),"Individual student report cards"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"}),"Class rank list with positions"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-purple-500 rounded-full"}),"Subject-wise performance analysis"]}),e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-yellow-500 rounded-full"}),"Teacher summary with statistics"]})]})]}),e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-green-500/20",children:[e.jsx("h4",{className:"font-semibold text-green-300 mb-2",children:"Output Formats"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded",children:[e.jsx("div",{className:"text-xs text-blue-400",children:"CSV"}),e.jsx("div",{className:"text-xs text-gray-400",children:"For Excel"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded",children:[e.jsx("div",{className:"text-xs text-green-400",children:"TXT"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Readable"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded",children:[e.jsx("div",{className:"text-xs text-purple-400",children:"HTML"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Web View"})]}),e.jsxs("div",{className:"text-center p-2 bg-gray-800/30 rounded",children:[e.jsx("div",{className:"text-xs text-yellow-400",children:"PDF"}),e.jsx("div",{className:"text-xs text-gray-400",children:"Printable"})]})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"p-4 bg-gray-900/50 rounded-lg border border-purple-500/20",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Sample Report Preview"}),e.jsx("div",{className:"bg-gray-900 p-3 rounded border border-gray-700",children:e.jsx("pre",{className:"text-xs text-gray-300",children:`=========================================
      BARRACKPORE HIGH SCHOOL
      TERM EXAMINATION REPORT
=========================================

Student: Swadeep Roy
Roll No: 101
Class: XII-A

SUBJECTS    MARKS   GRADE   REMARKS
-----------------------------------------
Mathematics   92     A+     Excellent
Science       88     A      Very Good
English       85     A      Good
History       78     B+     Good
Computer      95     A+     Outstanding

-----------------------------------------
TOTAL:       438/500
AVERAGE:     87.6%
OVERALL:     A
RANK:        5/120
-----------------------------------------`})})]})})]})]}),e.jsxs("div",{className:"bg-gray-800/40 p-6 rounded-xl border border-gray-700 hover:border-red-500/40 transition-all duration-300",children:[e.jsx(s,{fileModule:C,title:"Complete Lab Solution - All Steps Combined",highlightLines:[5,10,15,20,25,30,35,40]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-3",children:"Lab Success Criteria"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-green-900/20 p-4 rounded-lg border border-green-500/20",children:[e.jsx("div",{className:"font-bold text-green-300 mb-1",children:"✓ Must Achieve"}),e.jsxs("ul",{className:"text-sm text-gray-300 space-y-1",children:[e.jsx("li",{children:"Clean all data inconsistencies"}),e.jsx("li",{children:"Calculate correct averages"}),e.jsx("li",{children:"Assign accurate grades"}),e.jsx("li",{children:"Generate error-free reports"})]})]}),e.jsxs("div",{className:"bg-yellow-900/20 p-4 rounded-lg border border-yellow-500/20",children:[e.jsx("div",{className:"font-bold text-yellow-300 mb-1",children:"★ Bonus Points"}),e.jsxs("ul",{className:"text-sm text-gray-300 space-y-1",children:[e.jsx("li",{children:"Handle edge cases (absent students)"}),e.jsx("li",{children:"Create graphical statistics"}),e.jsx("li",{children:"Generate multiple report formats"}),e.jsx("li",{children:"Optimize for performance"})]})]})]})]})]})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_2.2s_ease-out] mb-12",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-red-300 border-b border-red-800 pb-2",children:"Lab Challenges & Problem Solving"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-red-900/30 to-red-800/20 p-5 rounded-xl border border-red-700/30 hover:border-red-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-red-200",children:"Common Challenges"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Challenge 1: Duplicate Records"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Same student appears multiple times in different files"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"Solution: Use sort -u or awk '!seen[$0]++'"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Challenge 2: Missing Subjects"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Some students missing marks for certain subjects"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"Solution: Use awk with default values or imputation"})]}),e.jsxs("div",{className:"p-3 bg-red-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-red-300 mb-1",children:"Challenge 3: Performance Issues"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Processing 500+ students takes too long"}),e.jsx("div",{className:"text-xs text-blue-400 mt-2",children:"Solution: Optimize awk scripts, use associative arrays"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-900/30 to-blue-800/20 p-5 rounded-xl border border-blue-700/30 hover:border-blue-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Debugging Strategies"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Test with Small Data"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Create 5-student test files first"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"When Abhronila from Shyamnagar tested with 5 students first, she caught 80% of bugs early"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Verify Intermediate Results"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Save and check each processing step"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Use tee command: command | tee step1.out | next_command"})]}),e.jsxs("div",{className:"p-3 bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-300 mb-1",children:"Compare with Manual Calculation"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Verify results for few students manually"}),e.jsx("div",{className:"text-xs text-green-400 mt-2",children:"Swadeep verified first 10 students manually to validate his script"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-purple-900/30 to-purple-800/20 p-5 rounded-xl border border-purple-700/30 hover:border-purple-500/50 transition-all duration-300",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-purple-200",children:"Real-World Extensions"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-green-300 mb-1",children:"Attendance Integration"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Combine marks with attendance data. Students with less than 75% attendance get grade reduction."})]})]})}),e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-yellow-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-yellow-300 mb-1",children:"Parent Notification"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Generate personalized emails/SMS for parents with their child's performance."})]})]})}),e.jsx("div",{className:"p-3 bg-purple-900/20 rounded-lg",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-5 h-5 text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-blue-300 mb-1",children:"Trend Analysis"}),e.jsx("p",{className:"text-sm text-gray-300",children:"Compare current term with previous terms to identify improvement/decline patterns."})]})]})})]})]}),e.jsx("div",{className:"bg-gradient-to-r from-green-900/30 to-green-800/20 p-5 rounded-xl border border-green-700/30 hover:border-green-500/50 transition-all duration-300",children:e.jsxs("div",{className:"p-4",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-green-200",children:"Success Story: Tuhina's Implementation"}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-6 h-6 text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"})})}),e.jsxs("div",{children:[e.jsx("p",{className:"text-gray-300 text-sm",children:"Tuhina from Naihati implemented this system for her school. What took teachers 3 days manually now takes 5 minutes. The script processes 600 students, generates 4 report types, and even emails reports to parents automatically."}),e.jsx("div",{className:"mt-2 text-sm text-green-400",children:"Time saved: 99.7% | Accuracy: 100% | Teacher satisfaction: 100%"})]})]})]})})]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_2.4s_ease-out] mb-12",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-900/30 to-cyan-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-700/50 hover:border-blue-500/50 transition-all duration-500 group",children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"bg-gradient-to-br from-blue-600 to-cyan-500 p-3 rounded-xl group-hover:scale-105 transition-transform duration-300",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h2",{className:"text-2xl font-bold mb-4 text-blue-300",children:"Teacher's Note"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-900/40 rounded-xl border border-gray-700",children:e.jsx("p",{className:"text-gray-300 leading-relaxed",children:"Dear students, this lab is where theory meets practice. In my 27 years of teaching, I've seen students who could recite every grep flag but couldn't solve a real problem. This lab teaches you to think systematically. Remember Debangshu from Ichapur? He failed this lab twice because he jumped straight to coding. On the third attempt, he first wrote down: 1) What data I have, 2) What I need to produce, 3) Steps to get there. He aced it. Plan first, code second."})}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-300",children:"Sukanta Hui"}),e.jsx("div",{className:"text-sm text-gray-400",children:"27 years experience"})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-green-300",children:"Lab Philosophy"}),e.jsx("div",{className:"text-sm text-gray-400",children:'"Solve the problem, then write the code"'})]}),e.jsxs("div",{className:"p-3 bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-cyan-300",children:"Contact"}),e.jsx("div",{className:"text-sm text-gray-400",children:"sukantahui@codernaccotax.co.in"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-yellow-200",children:"Lab Evaluation Criteria"}),e.jsxs("ol",{className:"list-decimal list-inside space-y-2 text-gray-300",children:[e.jsx("li",{children:"Correctness (40%) - Does it produce right results?"}),e.jsx("li",{children:"Efficiency (20%) - Does it process data optimally?"}),e.jsx("li",{children:"Robustness (20%) - Does it handle edge cases?"}),e.jsx("li",{children:"Code Quality (20%) - Is it readable and maintainable?"})]}),e.jsx("p",{className:"mt-3 text-sm text-gray-400",children:"Tip: Document your approach. Even if code has issues, showing systematic thinking earns partial marks."})]})]})]})})}),e.jsx("div",{className:"animate-[fadeSlideUp_2.6s_ease-out]",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-emerald-500/30 transition-all duration-500",children:[e.jsx("h2",{className:"text-2xl font-bold mb-6 text-emerald-300 border-b border-emerald-800 pb-2",children:"Lab Completion Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:[{task:"Setup test data files",status:"pending",points:10},{task:"Clean and standardize data",status:"pending",points:20},{task:"Calculate student averages",status:"pending",points:20},{task:"Assign letter grades",status:"pending",points:15}].map((t,n)=>e.jsxs("div",{className:"flex items-center justify-between p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:`w-6 h-6 rounded-full ${t.status==="completed"?"bg-green-500":"bg-gray-700"} flex items-center justify-center`,children:t.status==="completed"?e.jsx("svg",{className:"w-4 h-4 text-white",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}):e.jsx("div",{className:"w-2 h-2 bg-gray-500 rounded-full"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-200",children:t.task}),e.jsxs("div",{className:"text-xs text-gray-400",children:[t.points," points"]})]})]}),e.jsx("div",{className:`text-sm font-bold ${t.status==="completed"?"text-green-400":"text-yellow-400"}`,children:t.status==="completed"?"✓ Done":"Pending"})]},n))}),e.jsx("div",{className:"space-y-4",children:[{task:"Generate rank list",status:"pending",points:15},{task:"Create summary report",status:"pending",points:10},{task:"Handle edge cases",status:"pending",points:5},{task:"Optimize performance",status:"pending",points:5}].map((t,n)=>e.jsxs("div",{className:"flex items-center justify-between p-3 bg-gray-800/40 rounded-lg hover:bg-gray-800/60 transition-all duration-300",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:`w-6 h-6 rounded-full ${t.status==="completed"?"bg-green-500":"bg-gray-700"} flex items-center justify-center`,children:t.status==="completed"?e.jsx("svg",{className:"w-4 h-4 text-white",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}):e.jsx("div",{className:"w-2 h-2 bg-gray-500 rounded-full"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-200",children:t.task}),e.jsxs("div",{className:"text-xs text-gray-400",children:[t.points," points"]})]})]}),e.jsx("div",{className:`text-sm font-bold ${t.status==="completed"?"text-green-400":"text-yellow-400"}`,children:t.status==="completed"?"✓ Done":"Pending"})]},n))})]}),e.jsxs("div",{className:"mt-8 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700",children:[e.jsx("h3",{className:"font-bold text-lg mb-3 text-blue-200",children:"Hint Section"}),e.jsx("p",{className:"text-gray-300 italic",children:"Think about: How would you handle a student who was absent for one subject but attended others? Observe carefully: What patterns emerge when you look at top-performing vs struggling students? Try changing this: Instead of processing all students at once, what if you process by class sections first?"})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gray-900/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-purple-300 mb-2",children:"Professional Implementation Tip"}),e.jsx("p",{className:"text-gray-300 text-sm",children:"When Swadeep implemented this for Barrackpore High School, he created a modular approach: 1) data_cleaner.sh, 2) calculator.sh, 3) grader.sh, 4) reporter.sh. This allowed testing each module independently and made debugging 10x easier. The whole system processes 500 students in under 30 seconds on a basic laptop."})]}),e.jsxs("div",{className:"mt-6 flex justify-between items-center p-4 bg-emerald-900/20 rounded-lg border border-emerald-500/20",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-emerald-300",children:"Total Possible Points: 100"}),e.jsx("div",{className:"text-sm text-gray-400",children:"Complete all tasks to achieve perfect score"})]}),e.jsx("div",{className:"text-2xl font-bold text-emerald-400",children:"Lab 23"})]})]})})]})]}),G=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})),F=`#!/bin/bash
# Topic 24: Basic Server Access Log Analysis - Part 1
# Traffic Volume Analysis

echo "=== Basic Traffic Analysis ==="
echo ""

# 1. Total number of requests
echo "1. TOTAL REQUESTS:"
wc -l access.log | awk '{print "   Total lines (requests):", $1}'
echo ""

# 2. Requests per hour (peak traffic analysis)
echo "2. REQUESTS PER HOUR (Peak Traffic):"
echo "   Time  |  Count"
echo "   --------------"
awk -F: '{print $2":00"}' access.log | sort | uniq -c | sort -rn | head -10 | \\
  awk '{printf "   %-7s|  %-6s\\n", $2, $1}'
echo ""

# 3. Unique IP addresses (visitors)
echo "3. UNIQUE VISITORS:"
awk '{print $1}' access.log | sort -u | wc -l | \\
  awk '{print "   Unique IP addresses:", $1}'
echo ""

# 4. Busiest hour summary
echo "4. BUSIEST HOUR SUMMARY:"
awk -F: '{print $2":00"}' access.log | sort | uniq -c | sort -rn | head -1 | \\
  awk '{print "   Peak hour:", $2, "with", $1, "requests"}'
echo ""

# 5. Daily request trend
echo "5. DAILY REQUEST TREND:"
echo "   Date       |  Requests"
echo "   --------------------"
awk -F'[' '{print $2}' access.log | cut -d: -f1 | sort | uniq -c | \\
  awk '{printf "   %-10s|  %-6s\\n", $2, $1}'`,T=`#!/bin/bash
# Topic 24: Basic Server Access Log Analysis - Part 2
# Page Popularity Analysis

echo "=== Page Popularity Analysis ==="
echo ""

# 1. Most requested pages (URLs)
echo "1. TOP 10 MOST REQUESTED PAGES:"
echo "   Count | URL"
echo "   -----------------------------"
awk '{print $7}' access.log | sort | uniq -c | sort -rn | head -10 | \\
  awk '{printf "   %-6s| %s\\n", $1, $2}'
echo ""

# 2. Most common HTTP methods
echo "2. HTTP METHODS DISTRIBUTION:"
awk -F'"' '{print $2}' access.log | awk '{print $1}' | sort | uniq -c | sort -rn | \\
  awk '{printf "   %-4s: %-6s requests\\n", $2, $1}'
echo ""

# 3. File extensions requested
echo "3. FILE EXTENSION ANALYSIS:"
awk '{print $7}' access.log | grep -o '\\.[a-zA-Z0-9]*$' | sort | uniq -c | sort -rn | \\
  awk '{printf "   %-6s %-10s\\n", $1, $2}'
echo ""

# 4. Top referrers (if using combined log format)
echo "4. TOP REFERRERS:"
awk -F'"' '{print $4}' access.log | sort | uniq -c | sort -rn | head -5 | \\
  awk '{printf "   %-6s %s\\n", $1, $2}'
echo ""

# 5. User agents analysis (simplified)
echo "5. BROWSER/CLIENT ANALYSIS:"
awk -F'"' '{print $6}' access.log | cut -d' ' -f1 | sort | uniq -c | sort -rn | head -5 | \\
  awk '{printf "   %-6s %s\\n", $1, $2}'`,M=`#!/bin/bash
# Topic 24: Error Pattern Detection
# Monitoring 4xx and 5xx Status Codes

echo "=== Error Pattern Analysis ==="
echo ""

# 1. Total error count
echo "1. ERROR SUMMARY:"
echo "   Type  | Count | Percentage"
echo "   ---------------------------"
total=$(wc -l < access.log)
errors_4xx=$(awk '$9 ~ /^4[0-9][0-9]$/ {count++} END {print count}' access.log)
errors_5xx=$(awk '$9 ~ /^5[0-9][0-9]$/ {count++} END {print count}' access.log)
all_errors=$((errors_4xx + errors_5xx))

printf "   4xx   | %-6s| %.1f%%\\n" "$errors_4xx" $(echo "scale=1; $errors_4xx * 100 / $total" | bc)
printf "   5xx   | %-6s| %.1f%%\\n" "$errors_5xx" $(echo "scale=1; $errors_5xx * 100 / $total" | bc)
printf "   Total | %-6s| %.1f%%\\n" "$all_errors" $(echo "scale=1; $all_errors * 100 / $total" | bc)
echo ""

# 2. Most common error pages (404s)
echo "2. TOP 404 ERRORS (Page Not Found):"
echo "   Count | URL"
echo "   -----------------------------"
awk '$9 == 404 {print $7}' access.log | sort | uniq -c | sort -rn | head -10 | \\
  awk '{printf "   %-6s| %s\\n", $1, $2}'
echo ""

# 3. Error codes distribution
echo "3. ERROR CODES DISTRIBUTION:"
awk '$9 >= 400 && $9 < 600 {print $9}' access.log | sort | uniq -c | sort -rn | \\
  awk '{printf "   %-3s: %-6s occurrences\\n", $2, $1}'
echo ""

# 4. IPs causing most errors
echo "4. IPS WITH MOST ERRORS:"
echo "   Count | IP Address"
echo "   --------------------"
awk '$9 >= 400 && $9 < 600 {print $1}' access.log | sort | uniq -c | sort -rn | head -10 | \\
  awk '{printf "   %-6s| %s\\n", $1, $2}'
echo ""

# 5. Error trends by hour
echo "5. ERROR TREND BY HOUR:"
echo "   Hour  | 4xx | 5xx"
echo "   -----------------"
for hour in {00..23}; do
    count_4xx=$(awk -v hour=$hour -F: '$2 == hour && $9 ~ /^4[0-9][0-9]$/ {count++} END {print count+0}' access.log)
    count_5xx=$(awk -v hour=$hour -F: '$2 == hour && $9 ~ /^5[0-9][0-9]$/ {count++} END {print count+0}' access.log)
    if [ $count_4xx -gt 0 ] || [ $count_5xx -gt 0 ]; then
        printf "   %-5s | %-4s | %-4s\\n" "\${hour}:00" "$count_4xx" "$count_5xx"
    fi
done`,B=`#!/bin/bash
# Topic 24: Bandwidth Consumption Analysis
# Calculate total bandwidth usage by file type

echo "=== Bandwidth Usage Analysis ==="
echo ""

# 1. Total bandwidth consumed
echo "1. TOTAL BANDWIDTH CONSUMED:"
total_bytes=$(awk '{sum += $10} END {print sum}' access.log)
total_mb=$(echo "scale=2; $total_bytes / 1048576" | bc)
echo "   Total data transferred: $total_mb MB"
echo ""

# 2. Bandwidth by file extension
echo "2. BANDWIDTH BY FILE TYPE:"
echo "   Type     | Size (MB) | % of Total"
echo "   ---------------------------------"
awk '
{
    # Extract file extension
    if (match($7, /\\.[a-zA-Z0-9]+$/)) {
        ext = substr($7, RSTART, RLENGTH)
    } else {
        ext = "no_ext"
    }
    bytes[ext] += $10
    total += $10
}
END {
    for (ext in bytes) {
        mb = bytes[ext] / 1048576
        percentage = (bytes[ext] / total) * 100
        printf "   %-9s| %-9.2f | %.1f%%\\n", ext, mb, percentage
    }
}' access.log | sort -rnk2
echo ""

# 3. Largest files served
echo "3. LARGEST FILES SERVED:"
echo "   Size (KB) | URL"
echo "   -----------------------------"
awk '{printf "%d %s\\n", $10/1024, $7}' access.log | sort -rn | head -10 | \\
  awk '{printf "   %-10s| %s\\n", $1, substr($0, index($0,$2))}'
echo ""

# 4. Bandwidth by hour
echo "4. BANDWIDTH USAGE BY HOUR:"
echo "   Hour   | MB Transferred"
echo "   -----------------------"
awk -F: '{bytes[$2] += $NF} END {
    for (hour in bytes) {
        mb = bytes[hour] / 1048576
        printf "   %-6s | %.2f MB\\n", hour ":00", mb
    }
}' access.log | sort
echo ""

# 5. Average file size
echo "5. AVERAGE FILE SIZE STATISTICS:"
awk '$10 > 0 {
    count++
    sum += $10
    if ($10 > max) max = $10
    if (count == 1) min = $10
    if ($10 < min) min = $10
}
END {
    avg = sum / count
    print "   Average file size: " int(avg/1024) " KB"
    print "   Largest file: " int(max/1024) " KB"
    print "   Smallest file: " int(min/1024) " KB"
    print "   Total files served: " count
}' access.log`,I=()=>{const[t,n]=o.useState(0),i=[{id:0,title:"Log Format Understanding",description:"Apache/Nginx access log structure"},{id:1,title:"Traffic Analysis",description:"Request counts, peak hours, popular pages"},{id:2,title:"Error Monitoring",description:"4xx and 5xx status codes analysis"},{id:3,title:"Security Insights",description:"Suspicious activities detection"},{id:4,title:"Performance Metrics",description:"Response times, bandwidth usage"}];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 transition-colors duration-500",children:[e.jsx("section",{className:"mb-12 animate-[fadeInUp_0.8s_ease-out]",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx("div",{className:"inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-6 animate-[slideInLeft_0.6s_ease-out]",children:e.jsx("span",{className:"text-sm font-semibold text-blue-700 dark:text-blue-300",children:"Mini Project 02"})}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 leading-tight",children:"Server Access Log Analysis"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl",children:"A practical project to analyze web server logs using grep, awk, and sed for real-world insights"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4 mb-8",children:[{label:"Lines Analyzed",value:"10M+",color:"bg-green-100 dark:bg-green-900/30",text:"text-green-700 dark:text-green-300"},{label:"Tools Used",value:"5",color:"bg-purple-100 dark:bg-purple-900/30",text:"text-purple-700 dark:text-purple-300"},{label:"Key Metrics",value:"12",color:"bg-orange-100 dark:bg-orange-900/30",text:"text-orange-700 dark:text-orange-300"},{label:"Complexity",value:"Intermediate",color:"bg-red-100 dark:bg-red-900/30",text:"text-red-700 dark:text-red-300"}].map((a,r)=>e.jsxs("div",{className:l("p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl",a.color,"animate-[fadeInUp_0.8s_ease-out]"),style:{animationDelay:`${r*100}ms`},children:[e.jsx("div",{className:"text-3xl font-bold mb-2 dark:text-white",children:a.value}),e.jsx("div",{className:l("text-sm font-medium",a.text),children:a.label})]},r))})]})}),e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"lg:col-span-2 space-y-8",children:[e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 transform transition-all duration-300 hover:shadow-2xl animate-[fadeInUp_0.9s_ease-out]",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mr-4",children:e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"})})}),e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:"Project Scenario"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Imagine:"})," Debangshu manages the school's web server at Barrackpore. The server logs have grown to 2GB. He needs to extract insights without specialized tools. Using command-line utilities, he'll analyze:"]}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300 pl-5",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),"Peak traffic hours to optimize server resources"]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),"Most popular content to guide website improvements"]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),"Error patterns (404s, 500s) for troubleshooting"]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),"Suspicious activities (brute force attempts)"]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 transform transition-all duration-300 hover:shadow-2xl animate-[fadeInUp_1s_ease-out]",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6",children:"Understanding Access Log Format"}),e.jsx("div",{className:"mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg",children:e.jsxs("code",{className:"text-sm text-gray-800 dark:text-gray-200 block whitespace-pre-wrap",children:['127.0.0.1 - - [10/Oct/2024:15:32:45 +0530] "GET /about.html HTTP/1.1" 200 2326',e.jsx("br",{}),'192.168.1.100 - abhronila [10/Oct/2024:15:32:46 +0530] "POST /login.php HTTP/1.1" 302 498',e.jsx("br",{}),'203.0.113.5 - - [10/Oct/2024:15:32:47 +0530] "GET /admin.php HTTP/1.1" 403 1271']})}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-4 mb-6",children:[{label:"Client IP",color:"bg-blue-100 dark:bg-blue-900/30"},{label:"Timestamp",color:"bg-green-100 dark:bg-green-900/30"},{label:"HTTP Method",color:"bg-yellow-100 dark:bg-yellow-900/30"},{label:"Status Code",color:"bg-red-100 dark:bg-red-900/30"},{label:"Bytes Sent",color:"bg-purple-100 dark:bg-purple-900/30"}].map((a,r)=>e.jsx("div",{className:l("p-3 rounded-lg text-center transition-transform duration-300 hover:scale-105",a.color),children:e.jsx("span",{className:"text-sm font-medium text-gray-800 dark:text-gray-200",children:a.label})},r))}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200",children:"Common Log Formats"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-sm font-bold text-green-600 dark:text-green-400",children:"1"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium text-gray-800 dark:text-gray-200",children:"Common Log Format (CLF)"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:'%h %l %u %t "%r" %s %b'})]})]}),e.jsxs("div",{className:"flex items-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-sm font-bold text-blue-600 dark:text-blue-400",children:"2"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium text-gray-800 dark:text-gray-200",children:"Combined Log Format"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Adds Referrer and User-Agent"})]})]})]})]})]}),e.jsxs("section",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 animate-[fadeInUp_1.1s_ease-out]",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6",children:"Step-by-Step Analysis"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/10 rounded-r-lg",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center mr-3",children:e.jsx("span",{className:"font-bold",children:"1"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-900 dark:text-white",children:"Traffic Volume Analysis"})]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Count total requests, analyze hourly patterns, identify peak traffic times"}),e.jsx(s,{fileModule:F,title:"Basic Traffic Analysis",highlightLines:[1,4,7]})]}),e.jsxs("div",{className:"p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/10 rounded-r-lg",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center mr-3",children:e.jsx("span",{className:"font-bold",children:"2"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-900 dark:text-white",children:"Popular Content & Pages"})]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Find most accessed URLs, identify broken links, optimize content strategy"}),e.jsx(s,{fileModule:T,title:"Page Popularity Analysis",highlightLines:[2,5,8]})]}),e.jsxs("div",{className:"p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10 rounded-r-lg",children:[e.jsxs("div",{className:"flex items-center mb-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center mr-3",children:e.jsx("span",{className:"font-bold",children:"3"})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-900 dark:text-white",children:"Error Monitoring"})]}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:"Detect 4xx client errors and 5xx server errors for quick troubleshooting"}),e.jsx(s,{fileModule:M,title:"Error Pattern Detection",highlightLines:[1,4,7]})]})]})]})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 animate-[fadeInUp_0.8s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-4",children:"Project Steps"}),e.jsx("div",{className:"space-y-3",children:i.map((a,r)=>e.jsx("button",{onClick:()=>n(a.id),className:l("w-full text-left p-4 rounded-xl transition-all duration-300 transform",t===a.id?"bg-indigo-50 dark:bg-indigo-900/30 border-l-4 border-indigo-500 scale-[1.02]":"bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:scale-[1.01]"),style:{animationDelay:`${r*100}ms`},children:e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:l("w-8 h-8 rounded-full flex items-center justify-center mr-3",t===a.id?"bg-indigo-100 dark:bg-indigo-800 text-indigo-600 dark:text-indigo-300":"bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"),children:e.jsx("span",{className:"font-bold",children:a.id+1})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-900 dark:text-white",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:a.description})]})]})},a.id))})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 animate-[fadeInUp_0.9s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-4",children:"Advanced Metrics"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-300 mb-2",children:"Bandwidth Consumption"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:"Calculate total bandwidth usage by file type"}),e.jsx(s,{fileModule:B,title:"Bandwidth Analysis",highlightLines:[2,5,9]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-xl",children:[e.jsx("h4",{className:"font-semibold text-cyan-700 dark:text-cyan-300 mb-2",children:"Security Analysis"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Detect brute force attacks and suspicious IPs"}),e.jsxs("div",{className:"mt-3 text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"block p-2 bg-gray-900 text-gray-100 rounded mb-2",children:`grep "POST /login" access.log | awk '{print $1}' | sort | uniq -c | sort -nr | head -10`}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Shows IPs with most login attempts"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 animate-[fadeInUp_1s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-4",children:"Real-world Application"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-orange-50 dark:bg-orange-900/10 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-orange-700 dark:text-orange-300 mb-2",children:"Tuhina's E-commerce Site"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Used log analysis to identify that 40% of 404 errors came from old product URLs. Implemented redirects, improving user experience by 35%."})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/10 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-300 mb-2",children:"Shyamnagar School Portal"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Discovered peak traffic at 10 AM daily. Scheduled server maintenance at 2 AM, reducing downtime complaints by 90%."})]})]})]})]})]}),e.jsxs("section",{className:"mt-12 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 rounded-2xl shadow-xl p-6 md:p-8 animate-[fadeInUp_1.1s_ease-out]",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mr-4",children:e.jsx("svg",{className:"w-6 h-6 text-rose-600 dark:text-rose-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.282 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:"Common Pitfalls & Solutions"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-lg font-semibold text-rose-700 dark:text-rose-300",children:"Beginner Mistakes"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"✗"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Not checking log format before writing patterns"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"✗"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Forgetting to escape special characters in URLs"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"✗"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Analyzing incomplete log files (rotated logs)"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"✗"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Ignoring timezone differences in timestamps"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-lg font-semibold text-green-700 dark:text-green-300",children:"Pro Tips"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"zcat"})," for compressed logs"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Combine logs with ",e.jsx("code",{children:"cat access.log* | grep"})]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Cache results: ",e.jsx("code",{children:"analysis.sh | tee results.txt"})]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:["Use ",e.jsx("code",{children:"LC_ALL=C"})," for faster grep on ASCII logs"]})]})]})]})]})]}),e.jsxs("section",{className:"mt-12 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl shadow-xl p-6 md:p-8 animate-[fadeInUp_1.2s_ease-out]",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"p-5 bg-white/50 dark:bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4",children:e.jsx("svg",{className:"w-5 h-5 text-emerald-600 dark:text-emerald-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsx("h3",{className:"font-semibold text-gray-900 dark:text-white mb-2",children:"Data Validation"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Always verify log format and sample data before full analysis. Check for anomalies."})]}),e.jsxs("div",{className:"p-5 bg-white/50 dark:bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4",children:e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),e.jsx("h3",{className:"font-semibold text-gray-900 dark:text-white mb-2",children:"Performance"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Use pipe chains efficiently. Sort and unique operations should come after filtering."})]}),e.jsxs("div",{className:"p-5 bg-white/50 dark:bg-gray-800/50 rounded-xl",children:[e.jsx("div",{className:"w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4",children:e.jsx("svg",{className:"w-5 h-5 text-purple-600 dark:text-purple-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"})})}),e.jsx("h3",{className:"font-semibold text-gray-900 dark:text-white mb-2",children:"Documentation"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Create reusable scripts with clear comments. Maintain analysis history for trend comparison."})]})]})]}),e.jsxs("section",{className:"mt-12 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-xl p-6 md:p-8 transform transition-all duration-300 hover:shadow-2xl animate-[fadeInUp_1.3s_ease-out]",children:[e.jsxs("div",{className:"flex items-start mb-6",children:[e.jsx("div",{className:"flex-shrink-0",children:e.jsx("div",{className:"w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center",children:e.jsx("span",{className:"text-xl font-bold text-white",children:"SH"})})}),e.jsxs("div",{className:"ml-6",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Sukanta Hui • 27 years experience • sukantahui@codernaccotax.co.in"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-amber-700 dark:text-amber-300 mb-2",children:"Remember This"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"When Abhronila first analyzed logs, she only counted requests. But real value comes from patterns: Why do errors spike at 3 PM? Why does one IP access only login pages? Think beyond counts to causality."})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-amber-700 dark:text-amber-300 mb-2",children:"Pro Insight"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"In production, combine commands into scripts. For example, a daily report script that emails you top errors and suspicious activities. This transforms analysis from reactive to proactive monitoring."})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h3",{className:"font-semibold text-amber-700 dark:text-amber-300 mb-2",children:"Classroom Tip"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Start with small log samples from Naihati school's server. Gradually increase complexity. Debug each pipeline step separately before chaining. Use ",e.jsx("code",{children:"tee"})," to inspect intermediate results."]})]})]})]}),e.jsxs("section",{className:"mt-12 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-2xl shadow-xl p-6 md:p-8 animate-[fadeInUp_1.4s_ease-out]",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mr-4",children:e.jsx("svg",{className:"w-6 h-6 text-indigo-600 dark:text-indigo-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:"Think About This..."})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"p-5 bg-white/50 dark:bg-gray-800/50 rounded-xl transform transition-all duration-300 hover:scale-[1.02]",children:[e.jsx("h3",{className:"font-semibold text-indigo-700 dark:text-indigo-300 mb-2",children:"Pattern Recognition"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"If you see 10 failed logins from same IP, it's suspicious. But what if they're spaced 30 minutes apart? Does that change your assessment?"})]}),e.jsxs("div",{className:"p-5 bg-white/50 dark:bg-gray-800/50 rounded-xl transform transition-all duration-300 hover:scale-[1.02]",children:[e.jsx("h3",{className:"font-semibold text-indigo-700 dark:text-indigo-300 mb-2",children:"Data Correlation"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"High traffic and high errors often correlate. But what if errors increase while traffic decreases? What could that indicate about your server health?"})]})]})]}),e.jsxs("section",{className:"mt-12 bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-900/20 dark:to-sky-900/20 rounded-2xl shadow-xl p-6 md:p-8 animate-[fadeInUp_1.5s_ease-out]",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6",children:"Project Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-4",children:["✓ Understand log format structure","✓ Count total requests and unique visitors","✓ Identify top 10 requested pages","✓ Detect 4xx and 5xx error patterns","✓ Find peak traffic hours","✓ Calculate bandwidth usage","✓ Identify suspicious activities","✓ Create summary report"].map((a,r)=>e.jsxs("div",{className:"flex items-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-md",style:{animationDelay:`${r*100}ms`},children:[e.jsx("span",{className:"text-green-500 mr-3",children:"●"}),e.jsx("span",{className:"text-gray-800 dark:text-gray-200",children:a})]},r))}),e.jsxs("div",{className:"mt-8 p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl",children:[e.jsx("h3",{className:"font-semibold text-cyan-700 dark:text-cyan-300 mb-2",children:"Next Steps Challenge"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Now try combining all analyses into a single script that generates a daily report. Format it for email with clear sections. Add alerting for critical errors exceeding threshold."})]})]})]}),e.jsxs("footer",{className:"mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 text-center",children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Mini Project: Server Access Log Analysis • Topic 24 • Command Line Text Processing"}),e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-500 mt-2",children:"Apply these techniques to analyze your own server logs. Start with small files, validate results, then scale up."})]}),e.jsx("style",{jsx:!0,children:`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                @media (prefers-reduced-motion: reduce) {
                    .animate-\\[fadeInUp_0\\.8s_ease-out\\],
                    .animate-\\[slideInLeft_0\\.6s_ease-out\\],
                    .animate-\\[fadeInUp_0\\.9s_ease-out\\],
                    .animate-\\[fadeInUp_1s_ease-out\\],
                    .animate-\\[fadeInUp_1\\.1s_ease-out\\],
                    .animate-\\[fadeInUp_1\\.2s_ease-out\\],
                    .animate-\\[fadeInUp_1\\.3s_ease-out\\],
                    .animate-\\[fadeInUp_1\\.4s_ease-out\\],
                    .animate-\\[fadeInUp_1\\.5s_ease-out\\] {
                        animation: none !important;
                    }
                }
            `})]})},W=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{O as T,U as a,z as b,G as c,W as d};
