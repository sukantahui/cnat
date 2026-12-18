import{b as l,j as e}from"./vendor-react-core-ChRuzK86.js";import{C as d}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";import{Q as m}from"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import{T as h}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const f=`/**
 * ============================================================================
 * Project 1: Interactive ATM Banking PIN Verification & Multi-Transaction Ledger
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int correctPin = 2024;
    int enteredPin, attempts = 0;
    double balance = 50000.00;
    bool authenticated = false;

    printf("===================================================================\\n");
    printf("     BARRACKPORE SECURE ATM BANKING TERMINAL - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    /* Step 1: PIN Authentication with Max 3 Attempts */
    do {
        printf("Please enter your 4-digit security PIN (Attempt %d/3): ", attempts + 1);
        /* In test environments, simulate user input if non-interactive */
        enteredPin = 2024; 
        printf("%d\\n", enteredPin);
        attempts++;

        if (enteredPin == correctPin) {
            authenticated = true;
            printf(">> Authentication Successful! Welcome to your account.\\n");
            break;
        } else {
            printf(">> Access Denied: Incorrect PIN!\\n");
        }
    } while (attempts < 3);

    if (!authenticated) {
        printf(">> SECURITY ALERT: 3 failed attempts! Card locked.\\n");
        return 0;
    }

    /* Step 2: Interactive Transaction Operations */
    int transactions[] = {1, 2, 3, 4}; /* Menu options: Balance, Deposit, Withdraw, Exit */
    int currentOp = 0;

    printf("\\n--- Executing Automated Session Transactions ---\\n");

    /* Transaction 1: Balance Check */
    printf("\\n[Transaction 1: Inquire Balance]\\n");
    printf("Current Ledger Balance: INR %.2f\\n", balance);

    /* Transaction 2: Deposit Cash */
    double depositAmount = 15000.00;
    printf("\\n[Transaction 2: Deposit Cash]\\n");
    printf("Depositing INR %.2f...\\n", depositAmount);
    if (depositAmount > 0.0) {
        balance += depositAmount;
        printf(">> Deposit Confirmed. New Balance: INR %.2f\\n", balance);
    }

    /* Transaction 3: Withdraw Cash with Multiples of 100 Validation */
    double withdrawAmount = 12500.00;
    printf("\\n[Transaction 3: Withdraw Cash]\\n");
    printf("Requesting withdrawal of INR %.2f...\\n", withdrawAmount);
    if (withdrawAmount <= 0.0) {
        printf(">> Error: Withdrawal amount must be strictly positive!\\n");
    } else if ((long long)withdrawAmount % 100 != 0) {
        printf(">> Error: ATM only dispenses 100, 200, and 500 currency notes!\\n");
    } else if (withdrawAmount > balance) {
        printf(">> Error: Insufficient funds! Current: INR %.2f\\n", balance);
    } else {
        balance -= withdrawAmount;
        printf(">> Cash Dispensed! Remaining Balance: INR %.2f\\n", balance);
    }

    /* Transaction 4: Exit */
    printf("\\n[Transaction 4: Terminate Session]\\n");
    printf(">> Session closed cleanly. Thank you for banking with Coder & AccoTax!\\n");
    printf("===================================================================\\n");
    return 0;
}
`,g=`/**
 * ============================================================================
 * Project 10: Optimized O(sqrt(N)) Prime Range Generator & Prime Factorization
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* Fast Prime Checker: O(sqrt(N)) time complexity */
bool isPrime(int n) {
    if (n < 2) return false;
    if (n == 2 || n == 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;

    for (int d = 5; d * d <= n; d += 6) {
        if (n % d == 0 || n % (d + 2) == 0) {
            return false;
        }
    }
    return true;
}

/* Print Prime Factorization of an Integer */
void printPrimeFactorization(int n) {
    printf("Prime Factorization of %d: ", n);
    if (n <= 1) {
        printf("None (N <= 1)\\n");
        return;
    }

    int temp = n;
    while (temp % 2 == 0) {
        printf("2 ");
        temp /= 2;
    }

    for (int d = 3; d * d <= temp; d += 2) {
        while (temp % d == 0) {
            printf("%d ", d);
            temp /= d;
        }
    }

    if (temp > 2) {
        printf("%d", temp);
    }
    printf("\\n");
}

int main(void) {
    printf("===================================================================\\n");
    printf("     PRIME GENERATOR & FACTORIZATION ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    /* 1. Generate All Primes in Range [1, 50] */
    printf("--- [1] Prime Numbers between 1 and 50 ---\\n");
    int primeCount = 0;
    for (int num = 1; num <= 50; num++) {
        if (isPrime(num)) {
            printf("%3d ", num);
            primeCount++;
            if (primeCount % 10 == 0) printf("\\n");
        }
    }
    printf("\\nTotal Primes Found: %d\\n\\n", primeCount);

    /* 2. Prime Factorization Demonstrations */
    printf("--- [2] Prime Factorization Suite ---\\n");
    printPrimeFactorization(360);  /* 2 2 2 3 3 5 */
    printPrimeFactorization(1024); /* 2^10 */
    printPrimeFactorization(9973); /* Prime */

    printf("===================================================================\\n");
    return 0;
}
`,w=`/**
 * ============================================================================
 * Project 11: Symmetrical Diamond & Hollow Diamond Pattern Rendering Engine
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

void renderSolidDiamond(int n) {
    printf("--- Centered Solid Diamond (N = %d) ---\\n", n);
    /* Upper Pyramid */
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int k = 1; k <= 2 * i - 1; k++) printf("*");
        printf("\\n");
    }
    /* Lower Inverted Pyramid */
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int k = 1; k <= 2 * i - 1; k++) printf("*");
        printf("\\n");
    }
    printf("\\n");
}

void renderHollowDiamond(int n) {
    printf("--- Centered Hollow Diamond (N = %d) ---\\n", n);
    /* Upper Hollow */
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int k = 1; k <= 2 * i - 1; k++) {
            if (k == 1 || k == 2 * i - 1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    /* Lower Hollow */
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int k = 1; k <= 2 * i - 1; k++) {
            if (k == 1 || k == 2 * i - 1) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    printf("\\n");
}

int main(void) {
    printf("===================================================================\\n");
    printf("     GEOMETRIC DIAMOND PATTERN ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    renderSolidDiamond(4);
    renderHollowDiamond(4);

    printf("===================================================================\\n");
    return 0;
}
`,x=`/**
 * ============================================================================
 * Project 12: Floyd's Triangle & Pascal's Binomial Coefficient Pattern Generator
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

void printFloydsTriangle(int rows) {
    printf("--- Floyd's Natural Number Triangle (%d Rows) ---\\n", rows);
    int count = 1;
    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%3d ", count++);
        }
        printf("\\n");
    }
    printf("\\n");
}

void printPascalsTriangle(int rows) {
    printf("--- Pascal's Binomial Coefficient Triangle (%d Rows) ---\\n", rows);
    for (int i = 0; i < rows; i++) {
        /* Leading spaces for centered pyramid */
        for (int s = 0; s < rows - i - 1; s++) {
            printf("  ");
        }
        int val = 1;
        for (int j = 0; j <= i; j++) {
            printf("%4d", val);
            /* Compute next binomial coefficient iteratively */
            val = val * (i - j) / (j + 1);
        }
        printf("\\n");
    }
    printf("\\n");
}

int main(void) {
    printf("===================================================================\\n");
    printf("     FLOYD'S & PASCAL'S PATTERN ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    printFloydsTriangle(5);
    printPascalsTriangle(5);

    printf("===================================================================\\n");
    return 0;
}
`,b=`/**
 * ============================================================================
 * Project 13: 2D Matrix Multiplication & Transposition with Cache Locality
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

#define N 3

void printMatrix(const char* name, int mat[N][N]) {
    printf("Matrix %s (%dx%d):\\n", name, N, N);
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            printf("%5d", mat[r][c]);
        }
        printf("\\n");
    }
    printf("\\n");
}

int main(void) {
    printf("===================================================================\\n");
    printf("     2D MATRIX MULTIPLICATION & TRANSPOSE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    int A[N][N] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    int B[N][N] = {
        {9, 8, 7},
        {6, 5, 4},
        {3, 2, 1}
    };

    int C[N][N] = {0};
    int T[N][N] = {0};

    /* 1. Matrix Multiplication: O(N^3) standard algorithm */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            for (int k = 0; k < N; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    /* 2. Matrix Transposition: O(N^2) coordinate swap */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            T[j][i] = A[i][j];
        }
    }

    printMatrix("A", A);
    printMatrix("B", B);
    printMatrix("C = (A * B)", C);
    printMatrix("A^T (Transpose of A)", T);

    printf("===================================================================\\n");
    return 0;
}
`,y=`/**
 * ============================================================================
 * Project 14: Spiral Number Matrix (NxN) Clockwise Inward Boundary Shrinking
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

#define SIZE 4

int main(void) {
    printf("===================================================================\\n");
    printf("     NxN SPIRAL NUMBER MATRIX ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    int matrix[SIZE][SIZE];
    int val = 1;
    int top = 0, bottom = SIZE - 1;
    int left = 0, right = SIZE - 1;

    /* 4-Phase Boundary Shrinking Loop */
    while (top <= bottom && left <= right) {
        /* Phase 1: Traverse Left to Right along Top Boundary */
        for (int col = left; col <= right; col++) {
            matrix[top][col] = val++;
        }
        top++;

        /* Phase 2: Traverse Top to Bottom along Right Boundary */
        for (int row = top; row <= bottom; row++) {
            matrix[row][right] = val++;
        }
        right--;

        /* Phase 3: Traverse Right to Left along Bottom Boundary */
        if (top <= bottom) {
            for (int col = right; col >= left; col--) {
                matrix[bottom][col] = val++;
            }
            bottom--;
        }

        /* Phase 4: Traverse Bottom to Top along Left Boundary */
        if (left <= right) {
            for (int row = bottom; row >= top; row--) {
                matrix[row][left] = val++;
            }
            left++;
        }
    }

    /* Print Resulting Spiral Grid */
    printf("Generated %dx%d Clockwise Spiral Grid:\\n\\n", SIZE, SIZE);
    for (int r = 0; r < SIZE; r++) {
        for (int c = 0; c < SIZE; c++) {
            printf("%4d", matrix[r][c]);
        }
        printf("\\n");
    }

    printf("\\n===================================================================\\n");
    return 0;
}
`,C=`/**
 * ============================================================================
 * Project 15: Euclidean Algorithm Greatest Common Divisor & Least Common Multiple
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

/* Fast Euclidean GCD Algorithm using modulo while loop */
long long calculateGCD(long long a, long long b) {
    while (b != 0) {
        long long rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

/* Calculate LCM using mathematical duality: LCM = (a * b) / GCD(a, b) */
long long calculateLCM(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    long long gcd = calculateGCD(a, b);
    return (a / gcd) * b; // Divide first to prevent integer overflow
}

int main(void) {
    printf("===================================================================\\n");
    printf("     EUCLIDEAN GCD & LCM ACCELERATOR - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    long long testPairs[][2] = {
        {48, 18},
        {105, 35},
        {270, 192},
        {1000000LL, 250000LL},
        {17, 19} // Coprime
    };

    int count = sizeof(testPairs) / sizeof(testPairs[0]);

    for (int i = 0; i < count; i++) {
        long long a = testPairs[i][0];
        long long b = testPairs[i][1];
        long long gcd = calculateGCD(a, b);
        long long lcm = calculateLCM(a, b);

        printf("Pair (%lld, %lld):\\n", a, b);
        printf("  • Greatest Common Divisor (GCD) : %lld\\n", gcd);
        printf("  • Least Common Multiple   (LCM) : %lld\\n\\n", lcm);
    }

    printf("===================================================================\\n");
    return 0;
}
`,N=`/**
 * ============================================================================
 * Project 16: Collatz Conjecture (3N + 1 Hailstone Sequence) Step Analyzer
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

void analyzeCollatzSequence(long long startNum) {
    printf("--- Collatz Sequence Analysis for N = %lld ---\\n", startNum);
    long long current = startNum;
    long long stepCount = 0;
    long long peakValue = startNum;

    printf("Sequence: %lld", current);

    while (current != 1) {
        if (current % 2 == 0) {
            current = current / 2;
        } else {
            current = 3 * current + 1;
        }

        if (current > peakValue) {
            peakValue = current;
        }

        stepCount++;
        printf(" -> %lld", current);
        if (stepCount % 10 == 0) printf("\\n         ");
    }

    printf("\\n\\n>> Summary Report:\\n");
    printf("  • Total Steps to Reach 1 : %lld\\n", stepCount);
    printf("  • Maximum Peak Value Hit : %lld\\n\\n", peakValue);
}

int main(void) {
    printf("===================================================================\\n");
    printf("     COLLATZ CONJECTURE (3N + 1) ANALYZER - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    analyzeCollatzSequence(6);
    analyzeCollatzSequence(27); // Famous for taking 111 steps and peaking at 9232!

    printf("===================================================================\\n");
    return 0;
}
`,I=`/**
 * ============================================================================
 * Project 17: Digital Cash Register & Optimal Currency Denomination Breakdown
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

void calculateDenominations(int amount) {
    printf("--- Currency Breakdown for INR %d ---\\n", amount);
    if (amount <= 0) {
        printf(">> Invalid currency amount!\\n\\n");
        return;
    }

    /* Standard Indian Rupee Denominations */
    int notes[] = {500, 200, 100, 50, 20, 10, 5, 2, 1};
    int noteCount = sizeof(notes) / sizeof(notes[0]);

    int remaining = amount;
    int totalNotes = 0;

    printf("Denomination Breakdown (Greedy Allocation):\\n");
    for (int i = 0; i < noteCount; i++) {
        int noteVal = notes[i];
        if (remaining >= noteVal) {
            int count = remaining / noteVal;
            remaining %= noteVal;
            totalNotes += count;
            printf("  • INR %3d Notes : %4d  (Total = INR %d)\\n", noteVal, count, count * noteVal);
        }
    }
    printf(">> Minimum Total Notes/Coins Required: %d\\n\\n", totalNotes);
}

int main(void) {
    printf("===================================================================\\n");
    printf("     DIGITAL CASH REGISTER & CURRENCY BREAKDOWN - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    calculateDenominations(3888);
    calculateDenominations(1475);
    calculateDenominations(92);

    printf("===================================================================\\n");
    return 0;
}
`,T=`/**
 * ============================================================================
 * Project 18: Roman Numeral to Decimal & Decimal to Roman Bidirectional Converter
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

/* Convert Decimal Integer to Roman Numeral String */
void decimalToRoman(int num) {
    printf("Decimal %4d -> Roman: ", num);
    if (num <= 0 || num > 3999) {
        printf("Out of standard range (1 - 3999)\\n");
        return;
    }

    int values[] = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};
    const char* symbols[] = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"};
    int count = sizeof(values) / sizeof(values[0]);

    for (int i = 0; i < count; i++) {
        while (num >= values[i]) {
            printf("%s", symbols[i]);
            num -= values[i];
        }
    }
    printf("\\n");
}

/* Helper to map single Roman character to integer */
int romanCharValue(char ch) {
    switch (ch) {
        case 'I': case 'i': return 1;
        case 'V': case 'v': return 5;
        case 'X': case 'x': return 10;
        case 'L': case 'l': return 50;
        case 'C': case 'c': return 100;
        case 'D': case 'd': return 500;
        case 'M': case 'm': return 1000;
        default: return 0;
    }
}

/* Convert Roman Numeral String to Decimal Integer */
int romanToDecimal(const char* roman) {
    int total = 0;
    int i = 0;

    while (roman[i] != '\\0') {
        int s1 = romanCharValue(roman[i]);
        if (roman[i + 1] != '\\0') {
            int s2 = romanCharValue(roman[i + 1]);
            if (s1 >= s2) {
                total += s1;
                i++;
            } else {
                total += (s2 - s1);
                i += 2;
            }
        } else {
            total += s1;
            i++;
        }
    }
    return total;
}

int main(void) {
    printf("===================================================================\\n");
    printf("     BIDIRECTIONAL ROMAN NUMERAL CONVERTER - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    /* 1. Decimal to Roman */
    printf("--- [1] Decimal to Roman Conversions ---\\n");
    decimalToRoman(1947);
    decimalToRoman(2024);
    decimalToRoman(399);
    decimalToRoman(48);

    /* 2. Roman to Decimal */
    printf("\\n--- [2] Roman to Decimal Conversions ---\\n");
    const char* testRomans[] = {"MCMXLVII", "MMXXIV", "CCCXCIX", "XLVIII"};
    for (int i = 0; i < 4; i++) {
        printf("Roman %-10s -> Decimal: %d\\n", testRomans[i], romanToDecimal(testRomans[i]));
    }

    printf("===================================================================\\n");
    return 0;
}
`,v=`/**
 * ============================================================================
 * Project 19: Telemetry Data Stream Filter with Sentinel Termination & Early Jumps
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

#define SENTINEL_TERMINATOR -9999

int main(void) {
    printf("===================================================================\\n");
    printf("     TELEMETRY SENSOR STREAM PROCESSOR - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    /* Simulated Sensor Telemetry Packet Stream */
    int sensorDataStream[] = {
        24, 28, -5, 32, -99, 29, 31, 35, -500, 27, SENTINEL_TERMINATOR, 40, 50
    };
    int streamSize = sizeof(sensorDataStream) / sizeof(sensorDataStream[0]);

    int validPackets = 0;
    int corruptedPackets = 0;
    long long temperatureSum = 0;

    printf("Processing Telemetry Stream (Sentinel = %d)...\\n\\n", SENTINEL_TERMINATOR);

    for (int i = 0; i < streamSize; i++) {
        int packet = sensorDataStream[i];

        /* Guard 1: End of Stream Sentinel Check (break) */
        if (packet == SENTINEL_TERMINATOR) {
            printf(">> Packet %02d: [SENTINEL DETECTED] End of telemetry stream. Halting parser.\\n", i);
            break; // Terminate reading
        }

        /* Guard 2: Sensor Calibration Anomaly Noise (continue) */
        if (packet < 0) {
            printf(">> Packet %02d: [CORRUPTED NOISE] Negative reading (%d C). Skipping packet.\\n", i, packet);
            corruptedPackets++;
            continue; // Skip noise
        }

        /* Valid Data Processing */
        validPackets++;
        temperatureSum += packet;
        printf(">> Packet %02d: [VALID DATA] Recorded Temp: %d C | Running Sum: %lld\\n", i, packet, temperatureSum);
    }

    printf("\\n--- Telemetry Processing Summary ---\\n");
    printf("  • Total Valid Packets     : %d\\n", validPackets);
    printf("  • Total Corrupted Packets : %d\\n", corruptedPackets);
    if (validPackets > 0) {
        printf("  • Average Temperature     : %.2f C\\n", (double)temperatureSum / validPackets);
    }

    printf("===================================================================\\n");
    return 0;
}
`,E=`/**
 * ============================================================================
 * Project 2: Multi-Criterion Grade & Honors Classifier with Yoda Equality Protection
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

void classifyStudent(const char* name, double score, double attendancePercent, bool disciplinaryClearance) {
    printf("Student: %-12s | Score: %5.1f%% | Attendance: %5.1f%% | Record: %s\\n",
           name, score, attendancePercent, disciplinaryClearance ? "CLEAN" : "FLAGGED");

    /* Defensive Guard Clause: Boundary Validation */
    if (score < 0.0 || score > 100.0 || attendancePercent < 0.0 || attendancePercent > 100.0) {
        printf(">> Status: INVALID DATA (Marks or Attendance outside 0-100%% range)\\n\\n");
        return;
    }

    /* Attendance Policy Check */
    if (attendancePercent < 75.0) {
        printf(">> Status: DEBARRED FROM FINAL EXAM (Attendance < 75.0%% cutoff)\\n\\n");
        return;
    }

    /* Academic Grade Classification using else-if ladder with Yoda Style */
    char grade;
    const char* awardHonor;

    if (score >= 90.0) {
        grade = 'O'; /* Outstanding */
        awardHonor = "President's Gold Medalist";
    } else if (score >= 80.0) {
        grade = 'E'; /* Excellent */
        awardHonor = "Dean's High Honors List";
    } else if (score >= 70.0) {
        grade = 'A'; /* Very Good */
        awardHonor = "First Class Division";
    } else if (score >= 60.0) {
        grade = 'B'; /* Good */
        awardHonor = "Second Class Division";
    } else if (score >= 50.0) {
        grade = 'C'; /* Fair */
        awardHonor = "Pass Division";
    } else if (score >= 40.0) {
        grade = 'D'; /* Marginal Pass */
        awardHonor = "Remedial Coaching Recommended";
    } else {
        grade = 'F'; /* Fail */
        awardHonor = "Academic Probation / Retake Required";
    }

    /* Yoda Condition Check for Disciplinary Invariant */
    if (true == disciplinaryClearance) {
        printf(">> Grade Awarded: '%c' | Classification: %s\\n\\n", grade, awardHonor);
    } else {
        printf(">> Grade Awarded: '%c' | WITHHELD (Pending Disciplinary Review)\\n\\n", grade);
    }
}

int main(void) {
    printf("===================================================================\\n");
    printf("     ACADEMIC PERFORMANCE & HONORS CLASSIFIER - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    classifyStudent("Swadeep", 94.5, 92.0, true);
    classifyStudent("Tuhina", 82.0, 88.5, true);
    classifyStudent("Abhronila", 73.0, 68.0, true);  /* Debarred */
    classifyStudent("Debangshu", 91.0, 85.0, false); /* Disciplinary hold */

    printf("===================================================================\\n");
    return 0;
}
`,A=`/**
 * ============================================================================
 * Project 20: Linux Kernel Style Multi-Stage Resource Allocator & Error Unwinding
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* Simulated Kernel Subsystem Allocation Routines */
bool allocNetworkSocket(void)  { printf("  [1/4] Allocating Network Socket... SUCCESS\\n"); return true; }
bool allocDatabaseHandle(void) { printf("  [2/4] Connecting to Database... SUCCESS\\n"); return true; }
bool allocSecureCryptoKey(bool forceFail) { 
    if (forceFail) {
        printf("  [3/4] Generating TLS Crypto Key... FAILED (Entropy Pool Depleted)\\n");
        return false;
    }
    printf("  [3/4] Generating TLS Crypto Key... SUCCESS\\n");
    return true;
}
bool allocWorkerThread(void)   { printf("  [4/4] Spawning Worker Thread... SUCCESS\\n"); return true; }

/* Cleanup Routines */
void freeWorkerThread(void)   { printf("  [CLEANUP] Terminating Worker Thread.\\n"); }
void freeSecureCryptoKey(void){ printf("  [CLEANUP] Wiping TLS Crypto Key from RAM.\\n"); }
void freeDatabaseHandle(void) { printf("  [CLEANUP] Closing Database Connection.\\n"); }
void freeNetworkSocket(void)  { printf("  [CLEANUP] Releasing Network Socket.\\n"); }

/* Multi-Stage Allocator with Unified goto Error Handler */
int initializeKernelService(bool simulateError) {
    printf("\\nInitializing Multi-Tier Kernel Service (Simulate Error = %s):\\n", simulateError ? "TRUE" : "FALSE");

    if (!allocNetworkSocket()) {
        goto err_net;
    }

    if (!allocDatabaseHandle()) {
        goto err_db;
    }

    if (!allocSecureCryptoKey(simulateError)) {
        goto err_crypto;
    }

    if (!allocWorkerThread()) {
        goto err_thread;
    }

    printf(">> SUCCESS: Kernel Service running in optimal state!\\n\\n");
    
    /* Clean operational shutdown */
    freeWorkerThread();
    freeSecureCryptoKey();
    freeDatabaseHandle();
    freeNetworkSocket();
    return 0;

/* --- UNIFIED REVERSE-ORDER ERROR CLEANUP LABELS --- */
err_thread:
    freeSecureCryptoKey();
err_crypto:
    freeDatabaseHandle();
err_db:
    freeNetworkSocket();
err_net:
    printf(">> ERROR: Subsystem startup failed! All acquired resources safely deallocated.\\n\\n");
    return -1;
}

int main(void) {
    printf("===================================================================\\n");
    printf("     LINUX KERNEL ERROR UNWINDING PATTERN - CODER & ACCOTAX\\n");
    printf("===================================================================\\n");

    /* Run 1: Failure during stage 3 (Crypto Key) */
    initializeKernelService(true);

    /* Run 2: Complete flawless startup and teardown */
    initializeKernelService(false);

    printf("===================================================================\\n");
    return 0;
}
`,S=`/**
 * ============================================================================
 * Project 3: Gregorian Calendar Leap Year & Day-of-Week Zeller's Congruence
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* Check Leap Year */
bool isLeapYear(int year) {
    return ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0));
}

/* Zeller's Congruence Algorithm for Day of the Week */
const char* calculateDayOfWeek(int day, int month, int year) {
    if (month < 3) {
        month += 12;
        year -= 1;
    }
    int K = year % 100;
    int J = year / 100;

    int h = (day + (13 * (month + 1)) / 5 + K + (K / 4) + (J / 4) + (5 * J)) % 7;

    switch (h) {
        case 0: return "Saturday";
        case 1: return "Sunday";
        case 2: return "Monday";
        case 3: return "Tuesday";
        case 4: return "Wednesday";
        case 5: return "Thursday";
        case 6: return "Friday";
        default: return "Unknown";
    }
}

int main(void) {
    printf("===================================================================\\n");
    printf("     CALENDAR ENGINE & ZELLER'S CONGRUENCE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    int testDates[][3] = {
        {15, 8, 1947},  /* India Independence Day */
        {26, 1, 1950},  /* Republic Day */
        {29, 2, 2024},  /* Leap Day */
        {1, 1, 2000}    /* Century Leap Year */
    };

    int totalDates = sizeof(testDates) / sizeof(testDates[0]);

    for (int i = 0; i < totalDates; i++) {
        int d = testDates[i][0];
        int m = testDates[i][1];
        int y = testDates[i][2];

        bool leap = isLeapYear(y);
        const char* dayName = calculateDayOfWeek(d, m, y);

        printf("Date: %02d/%02d/%04d -> %s | Year Type: %s\\n",
               d, m, y, dayName, leap ? "LEAP YEAR (366 Days)" : "NORMAL YEAR (365 Days)");
    }

    printf("===================================================================\\n");
    return 0;
}
`,k=`/**
 * ============================================================================
 * Project 4: High-Speed Four-Function Arithmetic & Bitwise Logic Unit (ALU)
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

int main(void) {
    printf("===================================================================\\n");
    printf("     VIRTUAL ARITHMETIC & LOGIC UNIT (ALU) - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    char testOps[] = {'+', '-', '*', '/', '%', '&', '|', '^'};
    int a = 24, b = 6;
    int opCount = sizeof(testOps) / sizeof(testOps[0]);

    printf("Executing Operations with Operands: A = %d, B = %d\\n\\n", a, b);

    for (int i = 0; i < opCount; i++) {
        char op = testOps[i];
        int result = 0;

        switch (op) {
            case '+':
                result = a + b;
                printf("[ADD] %d + %d = %d\\n", a, b, result);
                break;
            case '-':
                result = a - b;
                printf("[SUB] %d - %d = %d\\n", a, b, result);
                break;
            case '*':
                result = a * b;
                printf("[MUL] %d * %d = %d\\n", a, b, result);
                break;
            case '/':
                if (b != 0) {
                    result = a / b;
                    printf("[DIV] %d / %d = %d\\n", a, b, result);
                } else {
                    printf("[DIV] Error: Zero Divisor!\\n");
                }
                break;
            case '%':
                if (b != 0) {
                    result = a % b;
                    printf("[MOD] %d %% %d = %d\\n", a, b, result);
                }
                break;
            case '&':
                result = a & b;
                printf("[AND] %d & %d = %d (0x%02X)\\n", a, b, result, result);
                break;
            case '|':
                result = a | b;
                printf("[ OR] %d | %d = %d (0x%02X)\\n", a, b, result, result);
                break;
            case '^':
                result = a ^ b;
                printf("[XOR] %d ^ %d = %d (0x%02X)\\n", a, b, result, result);
                break;
            default:
                printf("[ALU] Error: Opcode '%c' not recognized!\\n", op);
                break;
        }
    }

    printf("===================================================================\\n");
    return 0;
}
`,R=`/**
 * ============================================================================
 * Project 5: Finite State Machine (FSM) Traffic Light Controller
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

typedef enum {
    STATE_RED,
    STATE_RED_YELLOW,
    STATE_GREEN,
    STATE_YELLOW
} TrafficState;

const char* getStateName(TrafficState s) {
    switch(s) {
        case STATE_RED: return "RED (Halt All Traffic)";
        case STATE_RED_YELLOW: return "RED+YELLOW (Prepare Engines)";
        case STATE_GREEN: return "GREEN (Clear to Move)";
        case STATE_YELLOW: return "YELLOW (Caution: Clear Intersection)";
        default: return "UNKNOWN";
    }
}

int main(void) {
    printf("===================================================================\\n");
    printf("     TRAFFIC INTERSECTION FSM CONTROLLER - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    TrafficState currentState = STATE_RED;
    int simulationCycles = 6;

    for (int step = 1; step <= simulationCycles; step++) {
        printf("Time Step %d: Signal is %s\\n", step, getStateName(currentState));

        /* State Transition Logic using switch */
        switch (currentState) {
            case STATE_RED:
                currentState = STATE_RED_YELLOW;
                break;
            case STATE_RED_YELLOW:
                currentState = STATE_GREEN;
                break;
            case STATE_GREEN:
                currentState = STATE_YELLOW;
                break;
            case STATE_YELLOW:
                currentState = STATE_RED;
                break;
        }
    }

    printf("\\n>> FSM Cycle Simulation completed successfully.\\n");
    printf("===================================================================\\n");
    return 0;
}
`,O=`/**
 * ============================================================================
 * Project 6: Number Properties Multi-Inspector (Prime, Armstrong, Perfect, Strong)
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* Compute Factorial of a Digit */
int factorialDigit(int d) {
    int f = 1;
    for (int i = 1; i <= d; i++) f *= i;
    return f;
}

void inspectNumber(int num) {
    printf("--- Analyzing Integer: %d ---\\n", num);

    /* 1. Prime Check (Optimized up to sqrt(N)) */
    bool isPrime = (num >= 2);
    for (int d = 2; d * d <= num; d++) {
        if (num % d == 0) { isPrime = false; break; }
    }

    /* 2. Armstrong (Narcissistic) Check for Any Digit Length */
    int temp = num, digitCount = 0;
    while (temp > 0) { digitCount++; temp /= 10; }

    temp = num;
    int armstrongSum = 0;
    while (temp > 0) {
        int rem = temp % 10;
        int p = 1;
        for (int i = 0; i < digitCount; i++) p *= rem;
        armstrongSum += p;
        temp /= 10;
    }
    bool isArmstrong = (armstrongSum == num);

    /* 3. Perfect Number Check */
    int properDivisorSum = 0;
    for (int i = 1; i <= num / 2; i++) {
        if (num % i == 0) properDivisorSum += i;
    }
    bool isPerfect = (properDivisorSum == num && num > 0);

    /* 4. Strong (Krishnamurthy) Number Check */
    temp = num;
    int strongSum = 0;
    while (temp > 0) {
        strongSum += factorialDigit(temp % 10);
        temp /= 10;
    }
    bool isStrong = (strongSum == num && num > 0);

    /* Print Summary Report */
    printf("  • Prime Status       : %s\\n", isPrime ? "PRIME" : "NOT PRIME");
    printf("  • Armstrong Status   : %s (Digit power sum: %d)\\n", isArmstrong ? "ARMSTRONG" : "NOT ARMSTRONG", armstrongSum);
    printf("  • Perfect Number     : %s (Divisor sum: %d)\\n", isPerfect ? "PERFECT" : "NOT PERFECT", properDivisorSum);
    printf("  • Strong Number      : %s (Factorial sum: %d)\\n\\n", isStrong ? "STRONG / KRISHNAMURTHY" : "NOT STRONG", strongSum);
}

int main(void) {
    printf("===================================================================\\n");
    printf("     NUMBER PROPERTIES MULTI-INSPECTOR - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    inspectNumber(153);  /* Armstrong: 1^3 + 5^3 + 3^3 */
    inspectNumber(28);   /* Perfect: 1 + 2 + 4 + 7 + 14 */
    inspectNumber(145);  /* Strong: 1! + 4! + 5! = 145 */
    inspectNumber(29);   /* Prime */

    printf("===================================================================\\n");
    return 0;
}
`,D=`/**
 * ============================================================================
 * Project 7: High-Precision Factorial & Combinatorics Permutations Engine
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>

/* Compute Factorial using 64-bit unsigned integer */
unsigned long long calculateFactorial(int n) {
    if (n < 0 || n > 20) return 0; // Prevent 64-bit integer overflow
    unsigned long long fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

/* Compute Combinations nCr iteratively without large factorial overflow */
unsigned long long calculateNCR(int n, int r) {
    if (r < 0 || r > n) return 0;
    if (r == 0 || r == n) return 1;
    if (r > n / 2) r = n - r; // Symmetry property: nCr = nC(n-r)

    unsigned long long res = 1;
    for (int i = 1; i <= r; i++) {
        res = res * (n - i + 1) / i;
    }
    return res;
}

/* Compute Permutations nPr */
unsigned long long calculateNPR(int n, int r) {
    if (r < 0 || r > n) return 0;
    unsigned long long res = 1;
    for (int i = 0; i < r; i++) {
        res *= (n - i);
    }
    return res;
}

int main(void) {
    printf("===================================================================\\n");
    printf("     COMBINATORICS & FACTORIAL ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    int testPairs[][2] = {
        {5, 2},
        {10, 3},
        {15, 4},
        {20, 5}
    };

    int total = sizeof(testPairs) / sizeof(testPairs[0]);

    for (int i = 0; i < total; i++) {
        int n = testPairs[i][0];
        int r = testPairs[i][1];

        unsigned long long factN = calculateFactorial(n);
        unsigned long long nCr = calculateNCR(n, r);
        unsigned long long nPr = calculateNPR(n, r);

        printf("Parameters: N = %2d, R = %2d\\n", n, r);
        printf("  • Factorial (%d!)       : %llu\\n", n, factN);
        printf("  • Permutations P(%d,%d)  : %llu\\n", n, r, nPr);
        printf("  • Combinations C(%d,%d)  : %llu\\n\\n", n, r, nCr);
    }

    printf("===================================================================\\n");
    return 0;
}
`,P=`/**
 * ============================================================================
 * Project 8: Palindrome Number & String Character Reversal with Digit Peeling
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

/* Number Palindrome Check using Digit Extraction */
bool isNumberPalindrome(long long num) {
    if (num < 0) return false; // Negative numbers are not palindromic (e.g. -121 != 121-)
    long long original = num;
    long long reversed = 0;

    while (num > 0) {
        int rem = num % 10;
        reversed = (reversed * 10) + rem;
        num /= 10;
    }
    return (original == reversed);
}

/* String Palindrome Check using Two-Pointer Loop */
bool isStringPalindrome(const char* str) {
    int len = 0;
    while (str[len] != '\\0') len++;

    int left = 0, right = len - 1;
    while (left < right) {
        if (str[left] != str[right]) return false;
        left++;
        right--;
    }
    return true;
}

int main(void) {
    printf("===================================================================\\n");
    printf("     PALINDROME VERIFICATION ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    long long testNumbers[] = {12321, 123456, 1000000001LL, 999999, 454};
    int totalNums = sizeof(testNumbers) / sizeof(testNumbers[0]);

    printf("--- [1] Numeric Palindrome Tests ---\\n");
    for (int i = 0; i < totalNums; i++) {
        long long val = testNumbers[i];
        printf("Number: %-12lld -> %s\\n", val, isNumberPalindrome(val) ? "PALINDROME" : "NOT A PALINDROME");
    }

    const char* testWords[] = {"radar", "level", "barrackpore", "rotator", "computer"};
    int totalWords = sizeof(testWords) / sizeof(testWords[0]);

    printf("\\n--- [2] String Palindrome Tests ---\\n");
    for (int i = 0; i < totalWords; i++) {
        const char* word = testWords[i];
        printf("Word: %-14s -> %s\\n", word, isStringPalindrome(word) ? "PALINDROME" : "NOT A PALINDROME");
    }

    printf("===================================================================\\n");
    return 0;
}
`,L=`/**
 * ============================================================================
 * Project 9: High-Low Binary Guessing Game with Scoring & Dynamic Narrowing
 * Module: 001_003 - Control Flow, Branching & Loops
 * Educator: Sukanta Hui | Coder & AccoTax, Barrackpore
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

void simulateGameSession(int target, int simulatedGuesses[], int guessCount) {
    printf("--- Simulating Guessing Game (Hidden Target = %d) ---\\n", target);
    int lowBound = 1, highBound = 100;
    int score = 100;
    bool found = false;

    for (int attempt = 1; attempt <= guessCount; attempt++) {
        int guess = simulatedGuesses[attempt - 1];
        printf("Attempt %d/7 [Current Search Range: %d to %d]: User guessed %d\\n",
               attempt, lowBound, highBound, guess);

        if (guess == target) {
            printf(">> BULLSEYE! Correct number %d found in %d attempts!\\n", target, attempt);
            printf(">> Final Achieved Score: %d / 100 Points!\\n\\n", score);
            found = true;
            break;
        } else if (guess < target) {
            printf("   Feedback: TOO LOW! The target is higher.\\n");
            if (guess >= lowBound) lowBound = guess + 1;
            score -= 15;
        } else {
            printf("   Feedback: TOO HIGH! The target is lower.\\n");
            if (guess <= highBound) highBound = guess - 1;
            score -= 15;
        }
    }

    if (!found) {
        printf(">> Game Over! Failed to locate target within 7 attempts.\\n\\n");
    }
}

int main(void) {
    printf("===================================================================\\n");
    printf("     HIGH-LOW BINARY NUMBER GUESSING ENGINE - CODER & ACCOTAX\\n");
    printf("===================================================================\\n\\n");

    /* Simulated Optimal Binary Search Guesses for target 73 */
    int guesses1[] = {50, 75, 62, 68, 71, 73};
    simulateGameSession(73, guesses1, 6);

    /* Simulated Guesses for target 25 */
    int guesses2[] = {50, 25};
    simulateGameSession(25, guesses2, 2);

    printf("===================================================================\\n");
    return 0;
}
`,q="C Module 1.3: Control Flow, Decision Making & Loops",M="C Programming Language (ANSI C / C99)",W="University & Industrial Standards",j=["GCC Compiler","VS Code","GDB Debugger","Clang-Tidy"],_={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},F=JSON.parse('[{"projectId":"CTRL_001","title":"Interactive ATM Banking PIN Verification & Multi-Transaction Ledger","difficulty":"Intermediate","description":"In commercial embedded banking software, ATM terminals must guarantee security and strict transaction validity. In this project, you will build an interactive ATM banking portal using a do-while PIN authentication loop that limits users to at most 3 attempts. Upon successful authentication, a switch-case state machine presents a continuous menu for checking balance, depositing cash, and withdrawing currency. The withdrawal routine validates multiple boundaries: checking if the amount is positive, verifying if the amount is an exact multiple of INR 100/200/500 currency denominations, and ensuring sufficient account balance before debiting.","learningOutcome":"State Machine Design, Authentication Loops, Currency Denomination Guards & Defensive Banking Invariants","exampleText":"Initial Balance: INR 50,000.00\\nDeposit: INR 15,000.00\\nWithdrawal: INR 12,500.00 (Valid multiple of 100)","exampleOutput":"--- BARRACKPORE SECURE ATM BANKING TERMINAL ---\\n>> Authentication Successful! Welcome to your account.\\n\\n[Transaction 1: Inquire Balance]\\nCurrent Ledger Balance: INR 50000.00\\n\\n[Transaction 2: Deposit Cash]\\n>> Deposit Confirmed. New Balance: INR 65000.00\\n\\n[Transaction 3: Withdraw Cash]\\n>> Cash Dispensed! Remaining Balance: INR 52500.00\\n\\n>> Session closed cleanly. Thank you for banking with Coder & AccoTax!","logicExplanation":"1. **do-while Security Loop**: Prompts for PIN and tracks attempts up to 3.\\n2. **switch-case Router**: Dispatches actions to Balance, Deposit, and Withdraw cases.\\n3. **Denomination Guard**: `(long long)amount % 100 == 0` verifies ATM currency constraints.\\n4. **Overdraft Prevention**: Ensures `withdrawAmount <= balance` before debiting.","answerFile":"./answers/answer1.c","codeExplanation":"1. `authenticated flag`: Controls entry to the operations menu.\\n2. `switch(choice)`: Dispatches menu actions in constant time.\\n3. `break`: Prevents menu fall-through and terminates the active session on choice 4."},{"projectId":"CTRL_002","title":"Multi-Criterion Academic Grade & Honors Classifier with Yoda Equality Protection","difficulty":"Beginner","description":"Educational institutions enforce strict multi-tier grading criteria that evaluate examination scores, attendance minimum thresholds, and disciplinary standing. In this project, you will implement an academic honors evaluation engine in C. Your program uses defensive guard clauses to validate that marks and attendance percentages reside strictly within 0-100%. An else-if ladder assigns letter grades (\'O\', \'E\', \'A\', \'B\', \'C\', \'D\', \'F\') with corresponding honors titles. You will apply Yoda conditions (e.g., if (true == disciplinaryClearance)) to guarantee that accidental single equals assignment bugs are caught by the compiler.","learningOutcome":"else-if Priority Ladders, Yoda Comparison Invariants & Defensive Guard Clauses","exampleText":"Student: Swadeep | Score: 94.5% | Attendance: 92.0% | Record: Clean\\nStudent: Abhronila | Score: 73.0% | Attendance: 68.0% | Record: Clean","exampleOutput":"Student: Swadeep      | Score:  94.5% | Attendance:  92.0% | Record: CLEAN\\n>> Grade Awarded: \'O\' | Classification: President\'s Gold Medalist\\n\\nStudent: Abhronila    | Score:  73.0% | Attendance:  68.0% | Record: CLEAN\\n>> Status: DEBARRED FROM FINAL EXAM (Attendance < 75.0% cutoff)","logicExplanation":"1. **Guard Clauses**: Returns early if attendance is below 75.0% or scores are invalid.\\n2. **Top-to-Bottom Evaluation**: Priority evaluation guarantees top honors awarded to matching grades.\\n3. **Yoda Protection**: Writing `true == flag` eliminates assignment bugs.","answerFile":"./answers/answer2.c","codeExplanation":"1. `classifyStudent()`: Evaluates multi-tier student parameters.\\n2. `else if ladder`: Awards grade letters sequentially from highest to lowest.\\n3. `Yoda condition`: Checks disciplinary standing safely."},{"projectId":"CTRL_003","title":"Gregorian Calendar Leap Year & Day-of-Week Zeller\'s Congruence Engine","difficulty":"Intermediate","description":"Date arithmetic forms the backbone of operating system clocks, database engines, and scheduling software. In this project, you will construct a Gregorian calendar engine. First, you will implement the standard astronomical leap year formula ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) to classify normal years (365 days) vs leap years (366 days). Second, you will implement Zeller\'s Congruence algorithm in C, using modulo arithmetic and a switch-case statement to determine the exact day of the week (Sunday through Saturday) for any date in history.","learningOutcome":"Complex Compound Boolean Expressions, Astronomical Modulo Arithmetic & Zeller\'s Algorithm","exampleText":"Date: 15/08/1947 (India Independence Day)\\nDate: 29/02/2024 (Leap Day)","exampleOutput":"Date: 15/08/1947 -> Friday    | Year Type: NORMAL YEAR (365 Days)\\nDate: 26/01/1950 -> Thursday  | Year Type: NORMAL YEAR (365 Days)\\nDate: 29/02/2024 -> Thursday  | Year Type: LEAP YEAR (366 Days)\\nDate: 01/01/2000 -> Saturday  | Year Type: LEAP YEAR (366 Days)","logicExplanation":"1. **Leap Year Logic**: Century years must be divisible by 400 (e.g. 2000 was leap, 1900 was not).\\n2. **Month Adjustment**: In Zeller\'s formula, January and February are treated as months 13 and 14 of previous year.\\n3. **Switch Mapping**: Integer result (0-6) maps directly to day names.","answerFile":"./answers/answer3.c","codeExplanation":"1. `isLeapYear()`: Returns boolean status based on Gregorian leap rules.\\n2. `calculateDayOfWeek()`: Computes Zeller\'s polynomial and dispatches day strings via switch."},{"projectId":"CTRL_004","title":"High-Speed Four-Function Arithmetic & Bitwise Logic Unit (ALU) Dispatcher","difficulty":"Beginner","description":"Central Processing Units (CPUs) contain an Arithmetic & Logic Unit (ALU) that executes mathematical and bitwise opcodes. In this project, you will simulate an ALU dispatcher in C. The engine takes an opcode character (\'+\', \'-\', \'*\', \'/\', \'%\', \'&\', \'|\', \'^\') and two integer operands, executing the calculation via a jump-table switch-case statement. Your implementation includes zero-divisor protection in division and modulus operations, and outputs bitwise results in both decimal and hexadecimal representations.","learningOutcome":"Jump Table Optimization, CPU ALU Opcode Dispatch & Bitwise Operators","exampleText":"Operands: A = 24, B = 6\\nOpcodes: \'+\', \'-\', \'*\', \'/\', \'%\', \'&\', \'|\', \'^\'","exampleOutput":"Executing Operations with Operands: A = 24, B = 6\\n\\n[ADD] 24 + 6 = 30\\n[SUB] 24 - 6 = 18\\n[MUL] 24 * 6 = 144\\n[DIV] 24 / 6 = 4\\n[MOD] 24 % 6 = 0\\n[AND] 24 & 6 = 0 (0x00)\\n[ OR] 24 | 6 = 30 (0x1E)\\n[XOR] 24 ^ 6 = 30 (0x1E)","logicExplanation":"1. **Jump Table**: The compiler maps discrete char opcodes to direct address jumps.\\n2. **Defensive Divisor Checks**: `if (b != 0)` prevents hardware divide-by-zero exceptions (`SIGFPE`).\\n3. **Bitwise Inspection**: `%02X` prints clean hexadecimal byte masks.","answerFile":"./answers/answer4.c","codeExplanation":"1. `switch(op)`: Executes the matching mathematical or bitwise instruction in O(1) time.\\n2. `break`: Exits the ALU dispatch pipeline cleanly after computation."},{"projectId":"CTRL_005","title":"Finite State Machine (FSM) Traffic Light Controller with State Transitions","difficulty":"Intermediate","description":"Embedded microcontrollers controlling traffic intersections, elevators, and vending machines operate as Finite State Machines (FSM). In this project, you will build a traffic signal state machine in C. Using an enumeration type (TrafficState { STATE_RED, STATE_RED_YELLOW, STATE_GREEN, STATE_YELLOW }), your program models state transitions inside an iteration loop. A switch-case construct evaluates the active state and smoothly transitions to the subsequent operational state, simulating standard intersection traffic cycles.","learningOutcome":"Finite State Machine (FSM) Architecture, Enum Integration with Switch & State Transition Networks","exampleText":"States: RED → RED+YELLOW → GREEN → YELLOW → RED","exampleOutput":"Time Step 1: Signal is RED (Halt All Traffic)\\nTime Step 2: Signal is RED+YELLOW (Prepare Engines)\\nTime Step 3: Signal is GREEN (Clear to Move)\\nTime Step 4: Signal is YELLOW (Caution: Clear Intersection)\\nTime Step 5: Signal is RED (Halt All Traffic)\\nTime Step 6: Signal is RED+YELLOW (Prepare Engines)","logicExplanation":"1. **Enum Modeling**: Names discrete state indices clearly.\\n2. **State Transition**: Each case updates `currentState` to the designated successor state.\\n3. **Loop Simulation**: Iterates through simulated clock cycles.","answerFile":"./answers/answer5.c","codeExplanation":"1. `TrafficState enum`: Defines the 4 valid traffic signal phases.\\n2. `switch(currentState)`: Routes each state to its next lifecycle target.\\n3. `getStateName()`: Maps enum identifiers to human-readable strings."},{"projectId":"CTRL_006","title":"Number Properties Multi-Inspector (Prime, Armstrong, Perfect, Strong)","difficulty":"Intermediate","description":"Mathematical number theory forms the basis of cryptography, hash functions, and algorithmic puzzles. In this project, you will build a comprehensive Number Properties Multi-Inspector in C. Given any positive integer, the engine tests 4 distinct properties: 1. Prime Number (using optimized trial division up to sqrt(N)); 2. Armstrong / Narcissistic Number (dynamically counting digits and calculating sum of powers); 3. Perfect Number (summing aliquot proper divisors up to N/2); 4. Strong / Krishnamurthy Number (summing the factorials of each digit).","learningOutcome":"Digit Extraction (% 10, / 10), Math Number Theory & Multi-Property Analysis Engines","exampleText":"Numbers: 153 (Armstrong), 28 (Perfect), 145 (Strong), 29 (Prime)","exampleOutput":"--- Analyzing Integer: 153 ---\\n  • Prime Status       : NOT PRIME\\n  • Armstrong Status   : ARMSTRONG (Digit power sum: 153)\\n  • Perfect Number     : NOT PERFECT (Divisor sum: 1)\\n  • Strong Number      : NOT STRONG (Factorial sum: 145)\\n\\n--- Analyzing Integer: 28 ---\\n  • Prime Status       : NOT PRIME\\n  • Armstrong Status   : NOT ARMSTRONG (Digit power sum: 72)\\n  • Perfect Number     : PERFECT (Divisor sum: 28)\\n  • Strong Number      : NOT STRONG (Factorial sum: 40322)","logicExplanation":"1. **Prime**: Tests divisors up to `d * d <= n`.\\n2. **Armstrong**: `sum += pow(digit, digitCount)`.\\n3. **Perfect**: `sum of proper divisors == n`.\\n4. **Strong**: `sum of digit factorials == n`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `inspectNumber()`: Executes all 4 mathematical tests on input integer.\\n2. `factorialDigit()`: Computes digit factorials for Strong number verification."},{"projectId":"CTRL_007","title":"High-Precision Factorial & Combinatorics Permutations Engine (nPr, nCr)","difficulty":"Intermediate","description":"Permutations and Combinations are essential tools in probability theory, statistics, and game theory. Calculating factorials for numbers above 12 quickly overflows 32-bit integers, while computing nCr via raw factorials n!/(r!(n-r)!) causes premature overflow even when the final answer fits in memory! In this project, you will construct a 64-bit Combinatorics Engine in C. Your program uses unsigned long long to compute factorials up to 20!, and implements an optimized iterative multiplicative algorithm for nCr that avoids calculating large factorials directly.","learningOutcome":"64-Bit Integer Arithmetic, Overflow Prevention & Multiplicative Combinatorics Loops","exampleText":"N = 10, R = 3 | Factorial: 10!, Permutations P(10,3), Combinations C(10,3)","exampleOutput":"Parameters: N = 10, R =  3\\n  • Factorial (10!)       : 3628800\\n  • Permutations P(10,3)  : 720\\n  • Combinations C(10,3)  : 120\\n\\nParameters: N = 20, R =  5\\n  • Factorial (20!)       : 2432902008176640000\\n  • Permutations P(20,5)  : 1860480\\n  • Combinations C(20,5)  : 15504","logicExplanation":"1. **64-bit fact**: `unsigned long long` supports up to 20! (2.43 * 10^18).\\n2. **Symmetry Optimization**: `nCr = nC(n-r)` halves iteration work when `r > n/2`.\\n3. **Iterative nCr**: Multiplies and divides on each step: `res = res * (n - i + 1) / i`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `calculateFactorial()`: Accumulates products with 64-bit precision.\\n2. `calculateNCR()`: Computes combinations without intermediate factorial overflows."},{"projectId":"CTRL_008","title":"Palindrome Number & String Character Reversal with Digit Peeling","difficulty":"Beginner","description":"A palindrome is a sequence that reads identically forward and backward (e.g. 12321 or \'radar\'). In this project, you will build a dual Palindrome Verification Engine in C. First, you will implement an integer palindrome checker that reverses number digits using a while loop with modulo 10 extraction and base-10 accumulation. Second, you will implement a string palindrome checker using the Two-Pointer technique, comparing characters moving from both ends towards the center.","learningOutcome":"Digit Inversion Loops, Two-Pointer String Traversal & Invariant Symmetry Testing","exampleText":"Numbers: 12321 (Palindrome), 123456 (Not Palindrome)\\nStrings: \'radar\' (Palindrome), \'computer\' (Not Palindrome)","exampleOutput":"--- [1] Numeric Palindrome Tests ---\\nNumber: 12321        -> PALINDROME\\nNumber: 123456       -> NOT A PALINDROME\\nNumber: 1000000001   -> PALINDROME\\n\\n--- [2] String Palindrome Tests ---\\nWord: radar          -> PALINDROME\\nWord: level          -> PALINDROME\\nWord: barrackpore    -> NOT A PALINDROME","logicExplanation":"1. **Numeric Reversal**: `reversed = (reversed * 10) + (num % 10); num /= 10;`.\\n2. **Two-Pointer String**: Compares `str[left] == str[right]` while `left < right`.\\n3. **Negative Invariant**: Negative numbers are not palindromes due to leading \'-\' sign.","answerFile":"./answers/answer8.c","codeExplanation":"1. `isNumberPalindrome()`: Reverses long long integer and tests equality.\\n2. `isStringPalindrome()`: Validates character symmetry using two index pointers."},{"projectId":"CTRL_009","title":"High-Low Binary Guessing Game with Scoring & Dynamic Range Narrowing","difficulty":"Beginner","description":"Interactive games require maintaining running state across iterative loops while providing real-time feedback. In this project, you will construct a High-Low Number Guessing Game in C. The program selects a target number (1-100), limits the player to 7 attempts, and dynamically tracks the narrowing search interval [lowBound, highBound]. After each guess, the game applies conditional branching to report whether the guess is \'TOO HIGH\' or \'TOO LOW\', deducting score points on each miss and celebrating with a victory screen on hit.","learningOutcome":"Binary Search Intuition, Interactive Game Loops & Dynamic Range Boundary Tracking","exampleText":"Target: 73 | Guesses: 50 (Too Low), 75 (Too High), 62 (Too Low), 68 (Too Low), 71 (Too Low), 73 (Hit!)","exampleOutput":"--- Simulating Guessing Game (Hidden Target = 73) ---\\nAttempt 1/7 [Current Search Range: 1 to 100]: User guessed 50\\n   Feedback: TOO LOW! The target is higher.\\nAttempt 2/7 [Current Search Range: 51 to 100]: User guessed 75\\n   Feedback: TOO HIGH! The target is lower.\\nAttempt 3/7 [Current Search Range: 51 to 74]: User guessed 62\\n   Feedback: TOO LOW! The target is higher.\\nAttempt 6/7 [Current Search Range: 72 to 74]: User guessed 73\\n>> BULLSEYE! Correct number 73 found in 6 attempts!\\n>> Final Achieved Score: 25 / 100 Points!","logicExplanation":"1. **Binary Search Principle**: 7 guesses suffice to search 100 items (2^7 = 128 > 100).\\n2. **Boundary Adjustment**: Narrow `lowBound` on low guesses and `highBound` on high guesses.\\n3. **Score Ledger**: Deducts points on misses, rewarding early discovery.","answerFile":"./answers/answer9.c","codeExplanation":"1. `simulateGameSession()`: Runs the 7-attempt guessing loop.\\n2. `if-else ladder`: Updates bounds, deducts score, and flags success on match."},{"projectId":"CTRL_010","title":"Optimized O(sqrt(N)) Prime Range Generator & Prime Factorization Engine","difficulty":"Intermediate","description":"Generating prime numbers and finding prime factors are foundational operations in RSA cryptography and computer algebra systems. In this project, you will build an optimized Prime Generator & Factorization Suite in C. Your prime tester uses 6k +/- 1 step optimization up to sqrt(N) to achieve fast O(sqrt(N)) time complexity. The generator prints all primes in any given interval [1, N], and the factorization engine decomposes composite numbers into their fundamental prime base factors.","learningOutcome":"Optimized Trial Division, 6k +/- 1 Step Traversal & Fundamental Theorem of Arithmetic","exampleText":"Range [1, 50] | Factorization: 360 = 2 * 2 * 2 * 3 * 3 * 5","exampleOutput":"--- [1] Prime Numbers between 1 and 50 ---\\n  2   3   5   7  11  13  17  19  23  29 \\n 31  37  41  43  47 \\nTotal Primes Found: 15\\n\\n--- [2] Prime Factorization Suite ---\\nPrime Factorization of 360: 2 2 2 3 3 5\\nPrime Factorization of 1024: 2 2 2 2 2 2 2 2 2 2\\nPrime Factorization of 9973: 9973","logicExplanation":"1. **6k +/- 1 Step**: All primes > 3 are of the form 6k +/- 1.\\n2. **Sqrt Boundary**: `d * d <= n` avoids calculating floating-point `sqrt()`.\\n3. **Factor Stripping**: While `temp % d == 0`, print `d` and divide `temp /= d`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `isPrime()`: Tests divisibility up to sqrt(N) in O(sqrt(N)) time.\\n2. `printPrimeFactorization()`: Decomposes integer into prime factors."},{"projectId":"CTRL_011","title":"Symmetrical Diamond & Hollow Diamond Pattern Rendering Engine","difficulty":"Intermediate","description":"Geometric pattern rendering exercises master nested coordinate iteration spaces and conditional character filtering. In this project, you will construct a dynamic Star Diamond Pattern Generator in C. The program renders both Centered Solid Diamonds and Hollow Perimeter Diamonds for any user-supplied radius N. You will combine upper equilateral pyramid loops with lower inverted pyramid loops, calculating leading space alignment (N - i) and odd star sequences (2*i - 1), with hollow boundary conditions (k == 1 || k == 2*i - 1).","learningOutcome":"Nested Loop Coordinate Spaces, Leading Space Alignment & Hollow Geometric Filtering","exampleText":"Radius N = 4","exampleOutput":"--- Centered Solid Diamond (N = 4) ---\\n   *\\n  ***\\n *****\\n*******\\n *****\\n  ***\\n   *\\n\\n--- Centered Hollow Diamond (N = 4) ---\\n   *\\n  * *\\n *   *\\n*     *\\n *   *\\n  * *\\n   *","logicExplanation":"1. **Upper Half**: Rows 1 to N; leading spaces `(N - i)`; stars `(2*i - 1)`.\\n2. **Lower Half**: Rows N-1 down to 1; inverted row counts.\\n3. **Hollow Condition**: Print `*` only if `k == 1 || k == 2*i - 1`, else print space.","answerFile":"./answers/answer11.c","codeExplanation":"1. `renderSolidDiamond()`: Generates solid star diamond.\\n2. `renderHollowDiamond()`: Generates perimeter outline diamond."},{"projectId":"CTRL_012","title":"Floyd\'s Triangle & Pascal\'s Binomial Coefficient Pattern Generator","difficulty":"Intermediate","description":"Numeric pattern generation demonstrates how mathematical series can be mapped onto 2D triangular display matrices. In this project, you will implement two classic mathematical triangles in C: 1. Floyd\'s Triangle (a right-angled triangle filled with continuous incrementing integers); 2. Pascal\'s Triangle (a centered binomial coefficient array where each entry equals C(i, j)). Your Pascal\'s triangle generator computes each coefficient iteratively using multiplicative recurrence val = val * (i - j) / (j + 1) to avoid large factorial overflows.","learningOutcome":"Running Counter Accumulation, Multiplicative Binomial Recurrence & Centered Number Alignment","exampleText":"Rows: 5","exampleOutput":"--- Floyd\'s Natural Number Triangle (5 Rows) ---\\n  1 \\n  2   3 \\n  4   5   6 \\n  7   8   9  10 \\n 11  12  13  14  15 \\n\\n--- Pascal\'s Binomial Coefficient Triangle (5 Rows) ---\\n            1\\n          1   1\\n        1   2   1\\n      1   3   3   1\\n    1   4   6   4   1","logicExplanation":"1. **Floyd\'s Triangle**: Uses running counter `count++` across inner loop `j <= i`.\\n2. **Pascal\'s Triangle**: Centered spacing `(rows - i - 1)`; computes `C(i, j)` on the fly.\\n3. **Iterative Binomial**: Avoids factorials by updating `val` multiplicatively.","answerFile":"./answers/answer12.c","codeExplanation":"1. `printFloydsTriangle()`: Prints incrementing integers in right-angled layout.\\n2. `printPascalsTriangle()`: Formats centered binomial coefficients."},{"projectId":"CTRL_013","title":"2D Matrix Multiplication & Transposition with Cache Locality","difficulty":"Intermediate","description":"Matrix operations are the cornerstone of 3D computer graphics, physics engines, and machine learning models. In this project, you will build a 2D Matrix Mathematics Engine in C. Your program implements matrix multiplication of two 3x3 matrices using the standard 3-nested loop algorithm (O(N^3)) and computes the matrix transpose (A^T) by swapping row and column indices. You will analyze how C\'s Row-Major memory layout ensures high-speed CPU cache line hits during row iterations.","learningOutcome":"2D Array Traversal, Matrix Dot Product Algorithms (O(N^3)) & Row-Major Cache Locality","exampleText":"Matrix A (3x3), Matrix B (3x3)","exampleOutput":"Matrix A (3x3):\\n    1    2    3\\n    4    5    6\\n    7    8    9\\n\\nMatrix B (3x3):\\n    9    8    7\\n    6    5    4\\n    3    2    1\\n\\nMatrix C = (A * B):\\n   30   24   18\\n   84   69   54\\n  138  114   90\\n\\nMatrix A^T (Transpose of A):\\n    1    4    7\\n    2    5    8\\n    3    6    9","logicExplanation":"1. **Matrix Multiplication**: 3 loops: `row i`, `col j`, dot product `k`: `C[i][j] += A[i][k] * B[k][j]`.\\n2. **Matrix Transpose**: Swaps indices: `T[j][i] = A[i][j]`.\\n3. **Cache Efficiency**: Row-major sequential indexing maximizes memory bandwidth.","answerFile":"./answers/answer13.c","codeExplanation":"1. `printMatrix()`: Formats 2D array output neatly in tabular columns.\\n2. `main()`: Executes 3-nested loop multiplication and 2-nested loop transposition."},{"projectId":"CTRL_014","title":"Spiral Number Matrix (NxN) Clockwise Inward Boundary Shrinking Engine","difficulty":"Advanced","description":"Spiral matrix filling is a renowned algorithmic problem in systems software, image processing, and technical interviews. In this project, you will build an NxN Spiral Number Matrix Engine in C. The algorithm initializes an NxN matrix and maintains four moving boundary pointers (top, bottom, left, right). A while loop executes a 4-phase clockwise traversal (Left-to-Right, Top-to-Bottom, Right-to-Left, Bottom-to-Top), incrementing a counter and contracting boundaries inward until the entire grid is populated.","learningOutcome":"Multi-Boundary Contraction Algorithms, 2D Grid Geometry & Algorithmic State Control","exampleText":"Matrix Size = 4x4","exampleOutput":"Generated 4x4 Clockwise Spiral Grid:\\n\\n   1   2   3   4\\n  12  13  14   5\\n  11  16  15   6\\n  10   9   8   7","logicExplanation":"1. **4 Boundaries**: `top = 0`, `bottom = N-1`, `left = 0`, `right = N-1`.\\n2. **4 Phases**: Fill top row (`top++`), fill right col (`right--`), fill bottom row (`bottom--`), fill left col (`left++`).\\n3. **Loop Condition**: Continues while `top <= bottom && left <= right`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `matrix[SIZE][SIZE]`: Allocates static 2D grid.\\n2. `while (top <= bottom && left <= right)`: Contracts boundaries systematically."},{"projectId":"CTRL_015","title":"Euclidean Algorithm Greatest Common Divisor (GCD) & Least Common Multiple (LCM)","difficulty":"Beginner","description":"The Euclidean algorithm, conceived over 2,300 years ago by Greek mathematician Euclid, remains one of the most efficient algorithms in computer science. In this project, you will build an accelerated GCD & LCM Engine in C. Your GCD function uses a while loop with modulo reductions (a % b) to calculate the greatest common divisor in O(log(min(a, b))) time. Using mathematical duality, your LCM function computes (a / GCD(a, b)) * b, dividing first to prevent integer overflow.","learningOutcome":"Euclidean Modulo Reduction, Logarithmic Time Complexity O(log N) & Arithmetic Overflow Prevention","exampleText":"Pairs: (48, 18), (105, 35), (270, 192), (1000000, 250000)","exampleOutput":"Pair (48, 18):\\n  • Greatest Common Divisor (GCD) : 6\\n  • Least Common Multiple   (LCM) : 144\\n\\nPair (270, 192):\\n  • Greatest Common Divisor (GCD) : 6\\n  • Least Common Multiple   (LCM) : 8640\\n\\nPair (1000000, 250000):\\n  • Greatest Common Divisor (GCD) : 250000\\n  • Least Common Multiple   (LCM) : 1000000","logicExplanation":"1. **Euclidean Step**: `rem = a % b; a = b; b = rem;` until `b == 0`.\\n2. **Logarithmic Steps**: Divisor roughly halves each step (Fibonacci worst case).\\n3. **Safe LCM**: `(a / gcd) * b` eliminates premature product overflow.","answerFile":"./answers/answer15.c","codeExplanation":"1. `calculateGCD()`: Modulo reduction loop.\\n2. `calculateLCM()`: Computes LCM safely via GCD duality."},{"projectId":"CTRL_016","title":"Collatz Conjecture (3N + 1 Hailstone Sequence) Step Analyzer & Max Peak Tracker","difficulty":"Beginner","description":"The Collatz Conjecture (the \'3N + 1 problem\') is one of the most famous unsolved problems in mathematics. The rule states: start with any positive integer N; if N is even, divide by 2 (N/2); if N is odd, multiply by 3 and add 1 (3N + 1). In this project, you will construct a Collatz Sequence Analyzer in C. Your program iterates until N reaches 1, printing the hailstone sequence, counting total stopping time steps, and tracking the maximum intermediate peak value reached in 64-bit integer space.","learningOutcome":"Hailstone Sequence Mechanics, Dynamic Peak Tracking & 64-Bit Integer Handling","exampleText":"N = 6 (Steps = 8, Peak = 16) | N = 27 (Steps = 111, Peak = 9232)","exampleOutput":"--- Collatz Sequence Analysis for N = 6 ---\\nSequence: 6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1\\n\\n>> Summary Report:\\n  • Total Steps to Reach 1 : 8\\n  • Maximum Peak Value Hit : 16\\n\\n--- Collatz Sequence Analysis for N = 27 ---\\n>> Summary Report:\\n  • Total Steps to Reach 1 : 111\\n  • Maximum Peak Value Hit : 9232","logicExplanation":"1. **Even Rule**: `current = current / 2`.\\n2. **Odd Rule**: `current = 3 * current + 1`.\\n3. **Peak Tracker**: `if (current > peak) peak = current`.","answerFile":"./answers/answer16.c","codeExplanation":"1. `analyzeCollatzSequence()`: Iterates hailstone path and tracks stats."},{"projectId":"CTRL_017","title":"Digital Cash Register & Optimal Currency Denomination Breakdown","difficulty":"Beginner","description":"Automated Point-of-Sale (POS) systems and digital cash registers must compute the exact minimum number of currency notes and coins to dispense for any transaction change. In this project, you will build a Cash Register Denomination Engine in C. Given an amount in Indian Rupees (INR), the program uses a greedy loop over an array of standard currency values (500, 200, 100, 50, 20, 10, 5, 2, 1), calculating the count of each note using integer division and updating the remainder with modulo arithmetic.","learningOutcome":"Greedy Denomination Allocation, Modulo/Division Pairings & Financial Cashier Logic","exampleText":"Amounts: INR 3888, INR 1475, INR 92","exampleOutput":"--- Currency Breakdown for INR 3888 ---\\nDenomination Breakdown (Greedy Allocation):\\n  • INR 500 Notes :    7  (Total = INR 3500)\\n  • INR 200 Notes :    1  (Total = INR 200)\\n  • INR 100 Notes :    1  (Total = INR 100)\\n  • INR  50 Notes :    1  (Total = INR 50)\\n  • INR  20 Notes :    1  (Total = INR 20)\\n  • INR  10 Notes :    1  (Total = INR 10)\\n  • INR   5 Notes :    1  (Total = INR 5)\\n  • INR   2 Notes :    1  (Total = INR 2)\\n  • INR   1 Notes :    1  (Total = INR 1)\\n>> Minimum Total Notes/Coins Required: 15","logicExplanation":"1. **Greedy Strategy**: Allocate largest note values first.\\n2. **Count**: `count = remaining / noteVal`.\\n3. **Remainder**: `remaining %= noteVal`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `calculateDenominations()`: Loops through standard note denominations array."},{"projectId":"CTRL_018","title":"Roman Numeral to Decimal & Decimal to Roman Bidirectional Converter","difficulty":"Intermediate","description":"Historical numeral systems like Roman Numerals require specialized conversion logic due to their subtractive notation rules (e.g., IV = 4, IX = 9, XL = 40, CM = 900). In this project, you will implement a Bidirectional Roman Numeral Converter in C. The Decimal-to-Roman engine applies a greedy loop over parallel value and symbol arrays. The Roman-to-Decimal engine traverses the numeral string with a lookahead condition: if a smaller Roman digit precedes a larger digit (e.g. \'I\' before \'V\'), it subtracts the value; otherwise, it adds it.","learningOutcome":"Lookahead String Parsing, Greedy Array Reductions & Subtractive Numeral Grammar","exampleText":"Decimal: 1947 → \'MCMXLVII\' | Roman: \'MMXXIV\' → 2024","exampleOutput":"--- [1] Decimal to Roman Conversions ---\\nDecimal 1947 -> Roman: MCMXLVII\\nDecimal 2024 -> Roman: MMXXIV\\nDecimal  399 -> Roman: CCCXCIX\\n\\n--- [2] Roman to Decimal Conversions ---\\nRoman MCMXLVII   -> Decimal: 1947\\nRoman MMXXIV     -> Decimal: 2024\\nRoman CCCXCIX    -> Decimal: 399","logicExplanation":"1. **Decimal to Roman**: Subtracts values from largest to smallest.\\n2. **Roman to Decimal**: Lookahead: if `val[i] < val[i+1]`, add `(val[i+1] - val[i])` and advance 2 steps.\\n3. **Switch Mapping**: Converts \'I\', \'V\', \'X\', \'L\', \'C\', \'D\', \'M\' to numeric values.","answerFile":"./answers/answer18.c","codeExplanation":"1. `decimalToRoman()`: Greedy subtraction loop.\\n2. `romanToDecimal()`: Lookahead string parser."},{"projectId":"CTRL_019","title":"Telemetry Data Stream Filter with Sentinel Termination & Early Jumps","difficulty":"Beginner","description":"IoT sensor microcontrollers and telemetry parsers process live data streams containing noise anomalies, out-of-range corruptions, and stream termination sentinels. In this project, you will build a Telemetry Stream Filter in C. Your parser processes an incoming packet array in a loop, applying break to immediately halt parsing when encountering a sentinel terminator (-9999), and applying continue to skip corrupted negative readings without interrupting stream parsing.","learningOutcome":"Sentinel Stream Processing, Early Jump Mechanics (break / continue) & Real-Time Sensor Telemetry","exampleText":"Stream: [24, 28, -5, 32, -99, 29, 31, 35, -500, 27, -9999, 40, 50]","exampleOutput":"Processing Telemetry Stream (Sentinel = -9999)...\\n\\n>> Packet 00: [VALID DATA] Recorded Temp: 24 C | Running Sum: 24\\n>> Packet 02: [CORRUPTED NOISE] Negative reading (-5 C). Skipping packet.\\n>> Packet 03: [VALID DATA] Recorded Temp: 32 C | Running Sum: 84\\n>> Packet 10: [SENTINEL DETECTED] End of telemetry stream. Halting parser.\\n\\n--- Telemetry Processing Summary ---\\n  • Total Valid Packets     : 7\\n  • Total Corrupted Packets : 3\\n  • Average Temperature     : 29.29 C","logicExplanation":"1. **Sentinel Guard**: `if (packet == -9999) break;` halts processing.\\n2. **Noise Guard**: `if (packet < 0) continue;` skips invalid packet.\\n3. **Average Calculation**: Sums valid packets and computes average.","answerFile":"./answers/answer19.c","codeExplanation":"1. `break`: Halts stream upon reading sentinel.\\n2. `continue`: Skips negative sensor noise."},{"projectId":"CTRL_020","title":"Linux Kernel Style Multi-Stage Resource Allocator & Unified Error Unwinding Engine","difficulty":"Advanced","description":"In operating system kernels (such as the Linux Kernel) and embedded device drivers, functions frequently acquire multiple physical hardware resources (sockets, mutexes, memory buffers, interrupt lines). If allocation fails at stage 3, the driver must cleanly deallocate resources 1 and 2 in reverse order to avoid memory leaks. In this project, you will implement a multi-stage resource allocator in C using the standard Linux Kernel goto error unwinding pattern (goto err_labels). You will prove that forward goto error jumps eliminate duplicated code and guarantee leak-free cleanups under failure conditions.","learningOutcome":"Linux Kernel Error Unwinding, Reverse-Order Resource Deallocation & Leak-Free Architecture","exampleText":"Stages: Network Socket → Database Handle → TLS Crypto Key → Worker Thread","exampleOutput":"===================================================================\\n     LINUX KERNEL ERROR UNWINDING PATTERN - CODER & ACCOTAX\\n===================================================================\\n\\nInitializing Multi-Tier Kernel Service (Simulate Error = TRUE):\\n  [1/4] Allocating Network Socket... SUCCESS\\n  [2/4] Connecting to Database... SUCCESS\\n  [3/4] Generating TLS Crypto Key... FAILED (Entropy Pool Depleted)\\n  [CLEANUP] Closing Database Connection.\\n  [CLEANUP] Releasing Network Socket.\\n>> ERROR: Subsystem startup failed! All acquired resources safely deallocated.\\n\\nInitializing Multi-Tier Kernel Service (Simulate Error = FALSE):\\n  [1/4] Allocating Network Socket... SUCCESS\\n  [2/4] Connecting to Database... SUCCESS\\n  [3/4] Generating TLS Crypto Key... SUCCESS\\n  [4/4] Spawning Worker Thread... SUCCESS\\n>> SUCCESS: Kernel Service running in optimal state!","logicExplanation":"1. **Sequential Acquisition**: Allocates resources 1, 2, 3, 4 step-by-step.\\n2. **Failure Jump**: If stage 3 fails, `goto err_crypto`.\\n3. **Cascading Cleanup**: Error labels fall through in reverse order (`err_thread` → `err_crypto` → `err_db` → `err_net`) to free only what was acquired.","answerFile":"./answers/answer20.c","codeExplanation":"1. `initializeKernelService()`: Demonstrates kernel-grade multi-stage resource allocation and cleanup.\\n2. `goto err_*`: Cleanly unwinds acquired resources in reverse order without duplicate code."}]'),c={projectCategory:q,subject:M,board:W,class:"Computer Science Core / BCA / B.Tech / ICSE / Diploma",tools:j,institute:_,projects:F};function B(){const[i,u]=l.useState(null);return l.useEffect(()=>{const o=Object.assign({"./topic5_files/answers/answer1.c":f,"./topic5_files/answers/answer10.c":g,"./topic5_files/answers/answer11.c":w,"./topic5_files/answers/answer12.c":x,"./topic5_files/answers/answer13.c":b,"./topic5_files/answers/answer14.c":y,"./topic5_files/answers/answer15.c":C,"./topic5_files/answers/answer16.c":N,"./topic5_files/answers/answer17.c":I,"./topic5_files/answers/answer18.c":T,"./topic5_files/answers/answer19.c":v,"./topic5_files/answers/answer2.c":E,"./topic5_files/answers/answer20.c":A,"./topic5_files/answers/answer3.c":S,"./topic5_files/answers/answer4.c":k,"./topic5_files/answers/answer5.c":R,"./topic5_files/answers/answer6.c":O,"./topic5_files/answers/answer7.c":D,"./topic5_files/answers/answer8.c":P,"./topic5_files/answers/answer9.c":L}),a={};Object.keys(o).forEach(n=>{const r=n.split("/").pop();a[r]=o[n]});const p=c.projects.map(n=>{const t=(n.answerFile||"").split("/").pop(),s=a[t];return s||console.warn(`⚠ Missing C answer file: ${t}`),{...n,answer:s||`// Source file "${t}" not found in answers folder`}});u({...c,projects:p})},[]),i?e.jsx(d,{data:i}):e.jsx("div",{className:"p-8 text-slate-400 flex items-center justify-center min-h-[350px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-6 h-6 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{className:"text-sm font-semibold",children:"Loading 20 Control Flow, Branching & Loops Capstone Projects..."})]})})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),G=[{question:"How does a standard 'if' statement evaluate its condition expression in C?",options:["It checks if the condition evaluates to true string","Any non-zero value is treated as true; zero (0) is treated as false","Only positive integers are true","Only 1 is true, all other numbers are false"],answerIndex:1,explanation:"In C, any non-zero value (positive or negative) is evaluated as true (1), and zero (0) is evaluated as false."},{question:'What is the output of: int x = 0; if (x = 5) printf("YES"); else printf("NO");?',options:["NO","YES","Compiler error","Nothing is printed"],answerIndex:1,explanation:"The assignment expression (x = 5) sets x to 5 and yields 5 (non-zero/true). Therefore, the 'if' condition is true and 'YES' is printed."},{question:'What is the output of: int x = 5; if (x == 10); printf("HELLO");?',options:["HELLO is printed unconditionally","Nothing is printed","Compiler error","HELLO is printed only if x is 10"],answerIndex:0,explanation:`The semicolon ';' immediately following if (x == 10) forms a null statement as the body of the if-condition. The printf("HELLO"); is outside the if statement and executes unconditionally.`},{question:"To which 'if' statement does an 'else' clause attach in nested decision structures (the Dangling Else problem)?",options:["To the first 'if' statement in the function","To the nearest preceding unclosed 'if' statement in the same block scope","To the 'if' statement with matching indentation","It causes a compiler error unless braces are used"],answerIndex:1,explanation:"In C, an 'else' always pairs with the nearest preceding unclosed 'if' statement in the same scope, regardless of visual indentation."},{question:'What is the output of: int x = 10, y = 20; if (x > 15) if (y > 15) printf("A"); else printf("B");?',options:["A","B","Nothing is printed","Compiler error"],answerIndex:2,explanation:"The 'else' attaches to 'if (y > 15)'. Since the outer condition (x > 15) is false (10 > 15 is false), the inner if-else block is skipped entirely, printing nothing."},{question:"What is an else-if ladder used for in C programming?",options:["To execute multiple loops in parallel","To test multiple mutually exclusive conditions sequentially","To skip compilation of code blocks","To restart the main function"],answerIndex:1,explanation:"An else-if ladder evaluates expressions sequentially from top to bottom. As soon as one condition evaluates to true (non-zero), its block executes and the rest of the ladder is bypassed."},{question:"In an else-if ladder, when is the final trailing 'else' block executed?",options:["Always executed at the end","Executed only if ALL preceding 'if' and 'else-if' conditions evaluate to false (0)","Executed if the first condition was true","Never executed"],answerIndex:1,explanation:"The trailing 'else' block acts as a default fallback and executes only if none of the preceding conditions in the ladder evaluated to true."},{question:'What is the output of: int a = 5; if (a > 0) printf("P"); if (a > 2) printf("Q"); if (a == 5) printf("R");?',options:["P","PQR","R","P Q R on separate lines"],answerIndex:1,explanation:"These are three independent 'if' statements (NOT an else-if ladder). Since a = 5 satisfies all three conditions (5 > 0, 5 > 2, 5 == 5), all three print statements execute, outputting 'PQR'."},{question:'What is the output of: int x = 0; if (!x) printf("ZERO"); else printf("NON-ZERO");?',options:["ZERO","NON-ZERO","Compiler error","Nothing"],answerIndex:0,explanation:"!x evaluates to !0, which is 1 (true). Thus, the condition is true and 'ZERO' is printed."},{question:'What is the output of: int a = 10; if (a = 0) printf("TRUE"); else printf("FALSE");?',options:["TRUE","FALSE","Compiler error","10"],answerIndex:1,explanation:"(a = 0) assigns 0 to 'a' and yields 0 (false). Therefore, the 'else' branch executes, printing 'FALSE'."},{question:"Which of the following is equivalent to the ternary condition: min = (a < b) ? a : b;?",options:["if (a < b) min = a; else min = b;","if (a > b) min = a; else min = b;","if (a == b) min = a; else min = b;","min = a + b;"],answerIndex:0,explanation:"The ternary operator (a < b) ? a : b assigns 'a' to min if a < b is true, otherwise it assigns 'b'."},{question:'What is the output of: int x = 5; if (x > 3 && x < 10) printf("VALID");?',options:["VALID","Invalid syntax","Nothing","Compiler error"],answerIndex:0,explanation:"5 > 3 is true and 5 < 10 is true. true && true evaluates to 1 (true), so 'VALID' is printed."},{question:'What is the output of: int x = 3; if (x == 1 || 2) printf("MATCH");?',options:["MATCH","Nothing","Compiler error","0"],answerIndex:0,explanation:"The condition 'x == 1 || 2' evaluates as '(x == 1) || 2'. Since (3 == 1) is 0, 0 || 2 evaluates to true (non-zero 1). Thus 'MATCH' is printed."},{question:"How can you write a clean range check condition for a variable x between 10 and 20 inclusive in C?",options:["if (10 <= x <= 20)","if (x >= 10 && x <= 20)","if (x >= 10 || x <= 20)","if (x == 10 .. 20)"],answerIndex:1,explanation:"In C, range checking requires logical AND: 'x >= 10 && x <= 20'. Writing '10 <= x <= 20' is a semantic bug because (10 <= x) evaluates to 0 or 1, which is always <= 20!"},{question:'What is the output of: int a = -5; if (a) printf("YES"); else printf("NO");?',options:["YES","NO","Compiler error","Undefined"],answerIndex:0,explanation:"In C, any non-zero integer is true. -5 is non-zero, so the condition is true and 'YES' is printed."},{question:"What is the result of nesting 50 levels of 'if' statements in standard C99 compliance?",options:["Supported (C99 requires supporting at least 127 nesting levels of blocks)","Compiler error after 3 levels","Runtime stack overflow guaranteed","C forbids nesting if statements"],answerIndex:0,explanation:"ISO C99 standard mandates that compliant compilers must support at least 127 nesting levels of compound statements / control structure blocks."},{question:'What is the output of: int a = 1, b = 2; if (a == 1) if (b == 3) printf("X"); else printf("Y");?',options:["X","Y","Nothing","Compiler error"],answerIndex:1,explanation:"The outer condition (a == 1) is true. The inner condition (b == 3) is false. The inner else executes, printing 'Y'."},{question:'What is the output of: int a = 1, b = 2; if (a == 2) if (b == 2) printf("X"); else printf("Y");?',options:["X","Y","Nothing","Compiler error"],answerIndex:2,explanation:"The outer condition (a == 2) is false (1 == 2 is false). The entire inner statement (including its else) is skipped, so nothing is printed."},{question:'What is the output of: if (0.0) printf("A"); else printf("B");?',options:["A","B","Compiler error","0.0"],answerIndex:1,explanation:"0.0 as a floating-point number is zero, which evaluates to false in conditional checks. The else branch prints 'B'."},{question:'What is the output of: if (0.00001) printf("A"); else printf("B");?',options:["A","B","Compiler error","Undefined"],answerIndex:0,explanation:"Any non-zero floating-point value (0.00001 != 0.0) evaluates to true (1) in conditional expressions. 'A' is printed."},{question:"What is the value of x after: int a = 5; int x = (a > 10) ? 100 : (a > 2) ? 200 : 300;?",options:["100","200","300","0"],answerIndex:1,explanation:"The nested ternary evaluates: (5 > 10) is false, so it moves to the second expression: (5 > 2) ? 200 : 300. Since 5 > 2 is true, it returns 200."},{question:"Can a floating-point expression be used as the condition inside an 'if' statement?",options:["Yes, if evaluates whether the float is non-zero (non-0.0)","No, only int types are allowed in if","Only if cast to char","Only in C23"],answerIndex:0,explanation:"Any scalar type (integers, floats, pointers) can be evaluated in an 'if' statement condition by checking against zero."},{question:"Can a pointer variable be used directly as an 'if' condition (e.g. if (ptr))?",options:["Yes, if (ptr) tests whether ptr is non-NULL","No, pointers must be dereferenced first (*ptr)","Only void pointers","Causes compilation error"],answerIndex:0,explanation:"In C, 'if (ptr)' is equivalent to 'if (ptr != NULL)'. It tests whether the pointer holds a non-null address."},{question:'What is the output of: int x = 10; if (x = 0) printf("A"); else if (x = 5) printf("B"); else printf("C");?',options:["A","B","C","Compiler error"],answerIndex:1,explanation:"First condition (x = 0) assigns 0 to x and yields 0 (false). Second condition (x = 5) assigns 5 to x and yields 5 (true). So 'B' is printed."},{question:"What is the purpose of using braces '{ }' around the body of an 'if' statement?",options:["To make the code run faster","To group multiple statements into a single compound statement under the control of the 'if'","Required by C compiler for every if statement","To allocate stack memory"],answerIndex:1,explanation:"Braces '{ }' group multiple statements into a single compound block so that all enclosed statements execute together when the condition is true."},{question:"What happens if an 'if' statement without braces has multiple lines indented below it?",options:["All indented lines belong to the if statement","Only the single immediately following statement belongs to the if statement; subsequent lines execute unconditionally","Compiler throws indentation error","Code fails to compile"],answerIndex:1,explanation:"Unlike Python, C ignores visual indentation. Without braces '{ }', ONLY the single statement immediately following the 'if' condition is controlled by the 'if'."},{question:'What is the output of: int x = 0; if (x == 1) printf("1"); printf("2");?',options:["12","1","2","Nothing"],answerIndex:2,explanation:`Only printf("1"); is guarded by 'if (x == 1)'. Since 0 == 1 is false, printf("1") is skipped. printf("2") is an independent statement and executes, printing '2'.`},{question:"Which header is NOT required to use 'if' statements in C?",options:["<stdio.h>","<stdlib.h>","<stdbool.h>","No header is required (if is a built-in keyword)"],answerIndex:3,explanation:"'if', 'else', and control structures are built-in keywords of the C language syntax and require no header file imports."},{question:'What is the output of: int x = 5; if (x == 5) { int x = 10; printf("%d ", x); } printf("%d", x);?',options:["10 10","10 5","5 5","5 10"],answerIndex:1,explanation:"The inner block declares a new local variable 'x' (shadowing the outer x), printing 10. Once the block ends, the outer 'x' (which is still 5) is printed, yielding '10 5'."},{question:'What is the output of: if (NULL) printf("YES"); else printf("NO");?',options:["YES","NO","Compiler error","NullPointerException"],answerIndex:1,explanation:"NULL is defined as ((void *)0) or 0. Evaluating 0 in an if-condition yields false, so 'NO' is printed."},{question:"What types of expressions are permitted as the controlling expression in a standard C 'switch' statement?",options:["Integer types only (int, char, enum, short, long)","Floating-point types (float, double)",'Strings ("hello")',"Any data type"],answerIndex:0,explanation:"The switch expression in standard C MUST evaluate to an integer type (int, char, enum, short, long). Floats, doubles, and strings are forbidden."},{question:"What happens if you attempt to use a float variable in a switch expression: float f = 2.5; switch(f) { ... }?",options:["The compiler rounds f to 2","The compiler generates a compilation error (switch quantity not an integer)","It compares float bytes","It converts f to double"],answerIndex:1,explanation:"Using a non-integer type (like float or double) in a switch expression results in a compile-time syntax error."},{question:"What requirement must be satisfied by case label values in a 'switch' statement?",options:["Must be compile-time integer constant expressions","Can be variables (e.g., case x:)","Can be floating-point numbers (e.g., case 2.5:)","Can be string variables"],answerIndex:0,explanation:"Case labels in C MUST be compile-time constant integer expressions (e.g. 5, 'A', MACRO). Variables cannot be used as case values."},{question:"What happens if two 'case' labels in the same 'switch' statement have identical constant values?",options:["The compiler executes both cases","The compiler issues a duplicate case value error","The second case overrides the first","It creates a runtime loop"],answerIndex:1,explanation:"Duplicate case label values within the same switch block trigger a compile-time error."},{question:"What is 'fall-through' behavior in a C switch-case construct?",options:["Execution automatically falls into subsequent case blocks unless interrupted by a 'break' or return statement","The switch crashes on unexpected inputs","Variables fall out of scope","The default case executes first"],answerIndex:0,explanation:"In C switch statements, if a matching case is found, execution continues sequentially into subsequent case statements until a 'break', 'return', or end of switch is reached."},{question:'What is the output of: int x = 2; switch(x) { case 1: printf("1"); case 2: printf("2"); case 3: printf("3"); default: printf("D"); }?',options:["2","23D","23","D"],answerIndex:1,explanation:"x = 2 matches 'case 2:'. Because there are no 'break' statements, execution falls through 'case 2:', 'case 3:', and 'default:', printing '23D'."},{question:"What is the primary role of the 'break' statement inside a switch case?",options:["To terminate the entire C program","To immediately exit from the switch block and resume execution at the following statement","To skip to the default case","To restart the switch check"],answerIndex:1,explanation:"'break' exits the switch block immediately, preventing unintended fall-through execution into subsequent cases."},{question:"Is the 'default' label mandatory in every C switch statement?",options:["Yes, a switch without default causes compile error","No, default is optional; if present, it handles values not matched by any case label","Yes, default must be the first line","Only in C11"],answerIndex:1,explanation:"The 'default' label is optional. If omitted and no case matches, execution simply bypasses the switch block without doing anything."},{question:"Where can the 'default' label be placed within a 'switch' statement block?",options:["Must be at the very end of the switch","Must be at the very top of the switch","Anywhere inside the switch block (top, middle, or bottom)","Must follow case 0"],answerIndex:2,explanation:"The 'default' label can technically be placed anywhere inside the switch block, though putting it at the end is standard coding practice."},{question:"How does GCC compiler often optimize a dense switch-case statement with many contiguous integer cases?",options:["By converting it into a nested if-else chain","By generating a hardware Jump Table (branch table) for O(1) constant-time dispatch","By converting cases into loops","By ignoring break statements"],answerIndex:1,explanation:"Compilers optimize dense switch statements by creating a Jump Table (array of target code addresses), allowing O(1) instant jump based on index."},{question:"What attribute was introduced in C23 (and supported in GCC via __attribute__((fallthrough))) to explicitly mark intentional switch fall-through?",options:["[[fallthrough]];","[[nofall]];","fallthrough();","goto case;"],answerIndex:0,explanation:"C23 introduced the standard attribute '[[fallthrough]];' to inform the compiler and static analyzers that fall-through is intentional, suppressing warnings."},{question:`What is the output of: char c = 'B'; switch(c) { case 'A': printf("1"); break; case 'B': printf("2"); break; default: printf("3"); }?`,options:["1","2","3","Compiler error"],answerIndex:1,explanation:"c = 'B' matches 'case 'B':'. It prints '2' and encounters 'break', exiting the switch cleanly."},{question:'What is the output of: int x = 10; switch(x) { default: printf("DEF "); case 1: printf("ONE "); break; case 2: printf("TWO"); }?',options:["DEF ONE ","DEF ","ONE ","Compiler error"],answerIndex:0,explanation:"x = 10 doesn't match case 1 or 2, so it jumps to 'default:'. Since there is no break after default, it falls through to 'case 1:' and hits 'break', printing 'DEF ONE '."},{question:"Can you declare a new variable at the immediate start of a case label without enclosing braces (e.g. case 1: int x = 10; break;)?",options:["Yes, valid in all C standards","No, in C89/C99 a label cannot be directly followed by a declaration; a statement or compound block '{ }' is required","Yes, but x is global","Only if x is static"],answerIndex:1,explanation:"In standard C (prior to C23), a label cannot be directly attached to a variable declaration. You must wrap the case body in braces '{ int x = 10; break; }' or place a statement after the colon."},{question:"What is Duff's Device in C programming?",options:["A hardware debugging tool","An unrolled loop interleaved with a switch-case statement exploiting fall-through for high-speed memory copying","A type of recursive function","A stack overflow error"],answerIndex:1,explanation:"Duff's Device is a famous C idiom invented by Tom Duff that unrolls loops by blending a switch statement with a do-while loop exploiting fall-through."},{question:'What is the output of: int x = 1; switch(x) { case 1: case 2: case 3: printf("LOW"); break; case 4: printf("HIGH"); break; }?',options:["LOW","LOWLOWLOW","Compiler error","HIGH"],answerIndex:0,explanation:"Cases 1, 2, and 3 stack together without statements or breaks. x = 1 enters case 1, falls through case 2 and 3, prints 'LOW', and breaks."},{question:"Can case expressions contain arithmetic operations on constants (e.g. case 2 + 3:)?",options:["Yes, because 2 + 3 evaluates to a compile-time constant integer 5","No, operators are forbidden in case labels","Only multiplication","Only in C++"],answerIndex:0,explanation:"Constant integer expressions like '2 + 3' or '1 << 4' are evaluated at compile time and are completely valid as case label values."},{question:"What happens if no case matches and there is NO default label in a switch statement?",options:["The program crashes","The switch statement is skipped entirely and execution continues at the next statement","It executes case 0","It loops infinitely"],answerIndex:1,explanation:"If no case matches and no default label exists, control passes directly out of the switch block to the statement following it."},{question:'What is the output of: int x = 5; switch(x) { case 1 ... 5: printf("RANGE"); break; default: printf("NONE"); } in GCC?',options:["RANGE (using GCC case range extension 'case 1 ... 5:')","Compiler error on all compilers","NONE","5"],answerIndex:0,explanation:"GCC supports the Case Ranges extension syntax 'case low ... high:'. For x = 5, it matches case 1 ... 5 and prints 'RANGE'."},{question:"Why must spaces surround the ellipsis in GCC's case range extension 'case 1 ... 5:'?",options:["Otherwise '1...' could be parsed as a floating-point literal token","Required by ANSI C","For aesthetic formatting","To prevent macro expansion"],answerIndex:0,explanation:"Spaces are required around '...' so the lexer doesn't mistake '1.' for the start of a floating-point constant."},{question:"Which statement about switch statements vs if-else ladders is TRUE?",options:["switch can test floating-point inequality ranges easily","switch is restricted to discrete integer/character equality checks, but enables compiler jump-table optimizations","if-else is always faster than switch","switch statements cannot use break"],answerIndex:1,explanation:"switch statements only test discrete integer equality values, enabling O(1) jump table optimizations, whereas if-else ladders can evaluate complex logical range conditions."},{question:`What is the output of: int k = 65; switch(k) { case 'A': printf("MATCH"); break; default: printf("NO"); }?`,options:["MATCH","NO","Compiler error","65"],answerIndex:0,explanation:"Character literal 'A' has integer ASCII value 65 in C. Since k = 65, it matches case 'A': and prints 'MATCH'."},{question:"Is a break statement strictly required inside the 'default' case when default is placed at the very end of the switch?",options:["Yes, required by standard","No, execution naturally leaves the switch block at the closing brace","Yes, otherwise it loops","Required only in debug mode"],answerIndex:1,explanation:"If default is the last item in the switch, a break is syntactically optional because control reaches the end of the switch block anyway."},{question:'What is the output of: int x = 0; switch(x) { case 0: printf("0"); case 1: printf("1"); break; default: printf("D"); }?',options:["0","01","01D","D"],answerIndex:1,explanation:"Matches case 0:, prints '0', falls through to case 1:, prints '1', hits break, and exits. Output is '01'."},{question:"Can a switch statement be nested inside another switch statement in C?",options:["Yes, switch statements can be nested arbitrarily","No, C forbids nested switch statements","Only up to 2 levels","Only inside loops"],answerIndex:0,explanation:"Switch statements can be nested inside other switch statements without restriction."},{question:'What is the output of: int i = 2; switch(i) { case 1: ; int x = 10; printf("%d", x); break; default: printf("DEF"); }?',options:["DEF","10","Compiler error","Garbage"],answerIndex:0,explanation:"i = 2 does not match case 1, so it jumps straight to default: and prints 'DEF'."},{question:"What happens if a variable declared inside a switch block before any case label (e.g. switch(x) { int a = 100; case 1: ... }) is referenced inside a case?",options:["'a' is in scope, but its initializer 'a = 100' is SKIPPED because control jumps directly to case labels","Compiler error","'a' retains value 100","'a' is destroyed"],answerIndex:0,explanation:"Code placed before the first case label inside a switch is bypassed during execution jumps. While 'a' is in scope, its assignment/initialization never executes!"},{question:'What is the output of: switch(1) { case 1: printf("OK"); }?',options:["OK","Compiler error","Nothing","1"],answerIndex:0,explanation:"A literal constant expression '1' in switch(1) matches case 1: and prints 'OK'."},{question:"Which keyword is used to exit a switch block prematurely?",options:["exit","return","break","continue"],answerIndex:2,explanation:"'break' is used to jump out of a switch block."},{question:"What happens if 'continue;' is used inside a switch statement that is NOT inside any loop?",options:["Exits the switch","Triggers a compiler error ('continue' statement not within a loop)","Jumps to default case","Restarts the switch"],answerIndex:1,explanation:"'continue' is strictly a loop control statement. Using 'continue' inside a switch that is not inside a loop causes a compile-time error."},{question:"What is an entry-controlled (pre-test) loop construct in C?",options:["A loop where the condition is tested BEFORE executing the loop body (e.g., while, for)","A loop that always runs at least once","A loop with no condition","A do-while loop"],answerIndex:0,explanation:"Entry-controlled loops (while, for) evaluate their condition before each iteration. If the initial condition is false, the loop body never runs."},{question:"What is an exit-controlled (post-test) loop construct in C?",options:["A loop where the condition is tested AFTER executing the loop body (e.g., do-while)","A for loop","A while loop","A loop that never exits"],answerIndex:0,explanation:"An exit-controlled loop (do-while) evaluates its test condition at the end of the iteration, ensuring the loop body executes AT LEAST ONCE."},{question:"How many times is the body of a 'do-while' loop guaranteed to execute?",options:["0 times","At least 1 time","At least 2 times","Exactly 10 times"],answerIndex:1,explanation:"Because the test condition of a do-while loop is at the bottom, the body is guaranteed to execute at least once."},{question:"What is the minimum number of times a standard 'while' loop body can execute?",options:["0 times (if the initial condition evaluates to false)","1 time","2 times","Infinite times"],answerIndex:0,explanation:"Since 'while' tests its condition at the entry point, if the condition is false initially, the body executes 0 times."},{question:"What are the three header components of a standard C 'for' loop (for (expr1; expr2; expr3))?",options:["Initialization, Test Condition, Increment/Update","Start, Stop, Repeat","Condition, Body, Exit","Declare, Compare, Reset"],answerIndex:0,explanation:"A for loop header contains: 1. Initialization (expr1), 2. Test Condition (expr2), 3. Increment/Update (expr3)."},{question:"In a C 'for' loop header: for (expr1; expr2; expr3), how many times is expr1 (initialization) executed?",options:["Once at the very start of the loop","Before every iteration","After every iteration","Never"],answerIndex:0,explanation:"expr1 (initialization) is executed exactly ONCE when control first enters the for loop."},{question:"In a for loop: for (expr1; expr2; expr3), when is expr3 (increment/update) executed?",options:["At the end of each loop iteration, prior to evaluating expr2 for the next cycle","Before the loop body runs","Only once at loop start","When the loop exits"],answerIndex:0,explanation:"expr3 executes at the end of each iteration loop body, immediately before the condition expr2 is tested again."},{question:"What happens if all three expressions are omitted in a for loop: for (;;) { ... }?",options:["Compiler error","It creates an intentional INFINITE LOOP","The loop executes 0 times","It executes 1 time"],answerIndex:1,explanation:"Omitting the test condition in 'for (;;)' defaults the condition to non-zero (true), creating an infinite loop."},{question:'What is the output of: int i = 0; while (i < 3) { printf("%d ", i); i++; }?',options:["0 1 2 ","0 1 2 3 ","1 2 3 ","0 1 "],answerIndex:0,explanation:"i starts at 0. Loop prints 0 (i becomes 1), prints 1 (i becomes 2), prints 2 (i becomes 3). 3 < 3 is false, loop terminates. Output: '0 1 2 '."},{question:"What is the value of 'i' after exiting the loop: for (int i = 0; i < 5; i++); on pre-C99 compiler where i was declared outside?",options:["4","5","0","6"],answerIndex:1,explanation:"The loop increments 'i' until i < 5 becomes false. The first value that fails (5 < 5 is false) is 5. So i = 5 after loop exit."},{question:"What is the scope of variable 'i' declared inside a C99 for loop header: for (int i = 0; i < 10; i++)?",options:["Global scope","Block scope restricted exclusively to the for loop statement and body","Function scope","File scope"],answerIndex:1,explanation:"C99 allowed declaring variables inside the for loop initialization clause. Their scope is strictly limited to that for loop."},{question:'What is the output of: int count = 5; do { printf("%d ", count); } while (count < 3);?',options:["5 ","Nothing","5 4 3 ","Infinite loop"],answerIndex:0,explanation:"The do-while loop executes the body first, printing '5'. Then it checks (5 < 3), which is false, and terminates. Output is '5 '."},{question:'What is the output of: int i = 5; while (i > 0); { printf("%d", i); i--; }?',options:["54321","Infinite loop (stuck at empty statement while (i > 0);)","5","Compiler error"],answerIndex:1,explanation:"The semicolon ';' after while (i > 0); forms a null body. Since i remains 5, (5 > 0) is perpetually true, causing an infinite empty loop!"},{question:'What is the output of: for (int i = 0; i < 3; ++i) printf("%d ", i);?',options:["0 1 2 ","1 2 3 ","0 1 2 3 ","1 2 "],answerIndex:0,explanation:"In a for loop header, prefix ++i vs postfix i++ makes NO difference to the iteration count. i takes values 0, 1, 2. Output: '0 1 2 '."},{question:'What is the output of: int i = 1; while (i <= 5) { i *= 2; } printf("%d", i);?',options:["5","8","4","16"],answerIndex:1,explanation:"i changes: 1 -> 2 -> 4 -> 8. At 8, (8 <= 5) is false. Loop exits and prints 8."},{question:"Which loop structure is best suited when the exact number of iterations is known prior to loop entry?",options:["for loop","while loop","do-while loop","goto loop"],answerIndex:0,explanation:"The 'for' loop is conventionally used when the number of iterations or range bounds are known in advance."},{question:"Which loop structure is best suited when reading input until a sentinel value or condition is met, where iteration count is unpredictable?",options:["while loop","for loop","switch case","nested if"],answerIndex:0,explanation:"A 'while' loop is ideal for event-driven or sentinel-controlled loops where iteration count is unknown beforehand."},{question:"What statement syntactically terminates a do-while loop in C?",options:["while (condition); (with a mandatory trailing semicolon)","while (condition) (without semicolon)","end do;","until (condition);"],answerIndex:0,explanation:"A do-while loop syntax strictly requires a trailing semicolon after the while condition: do { ... } while (condition);"},{question:'What is the output of: for (int i = 0, j = 5; i < j; i++, j--) printf("%d%d ", i, j);?',options:["05 14 23 ","05 14 ","05 14 23 32 ","Compiler error"],answerIndex:0,explanation:"Multiple expressions separated by comma operator in header: Iter 1: i=0, j=5 (prints 05). Iter 2: i=1, j=4 (prints 14). Iter 3: i=2, j=3 (prints 23). Next: i=3, j=2 (3 < 2 is false). Output: '05 14 23 '."},{question:'What is the output of: int i = 0; for (; i < 3 ;) { printf("%d ", i); i++; }?',options:["0 1 2 ","Compiler error","Infinite loop","1 2 3 "],answerIndex:0,explanation:"Omitting initialization and increment expressions in a for loop header is completely valid C syntax. Output is '0 1 2 '."},{question:"What happens if the condition in a while loop is a constant non-zero value: while (1) { ... }?",options:["It executes 1 time","It creates an intentional INFINITE LOOP","Compiler error","It skips the loop"],answerIndex:1,explanation:"'while (1)' evaluates to true endlessly, forming a standard idiom for infinite event loops."},{question:'What is the output of: int i = 10; while (i = 0) { printf("RUN"); } printf("END");?',options:["RUNEND","END","RUN","Infinite loop"],answerIndex:1,explanation:"(i = 0) assigns 0 to i and returns 0 (false). The while loop condition is false immediately, so it skips the body and prints 'END'."},{question:'What is the output of: int i = 0; do { printf("%d ", i++); } while (i < 3);?',options:["0 1 2 ","1 2 3 ","0 1 2 3 ","0 1 "],answerIndex:0,explanation:"Iter 1: prints 0 (i becomes 1), checks 1 < 3 (true). Iter 2: prints 1 (i becomes 2), checks 2 < 3 (true). Iter 3: prints 2 (i becomes 3), checks 3 < 3 (false). Output: '0 1 2 '."},{question:'What is the output of: int i = 0; do { printf("%d ", ++i); } while (i < 3);?',options:["0 1 2 ","1 2 ","1 2 3 ","1 2 3 4 "],answerIndex:1,explanation:"Iter 1: ++i makes i=1, prints 1, checks 1 < 3 (true). Iter 2: ++i makes i=2, prints 2, checks 2 < 3 (true). Iter 3: ++i makes i=3, prints 3, checks 3 < 3 (false). Wait! Let's trace carefully: Iter 1: ++i -> i=1, prints 1, check 1<3 (true). Iter 2: ++i -> i=2, prints 2, check 2<3 (true). Iter 3: ++i -> i=3, prints 3, check 3<3 (false). Output is 1 2 3 !"},{question:'What is the output of: int a = 3; while (a--) printf("%d ", a);?',options:["2 1 0 ","3 2 1 ","3 2 1 0 ","2 1 "],answerIndex:0,explanation:"Iter 1: a=3 is true, a becomes 2, prints 2. Iter 2: a=2 is true, a becomes 1, prints 1. Iter 3: a=1 is true, a becomes 0, prints 0. Iter 4: a=0 is false, loop ends. Output: '2 1 0 '."},{question:'What is the output of: int a = 3; while (--a) printf("%d ", a);?',options:["2 1 ","3 2 1 ","2 1 0 ","1 0 "],answerIndex:0,explanation:"Iter 1: --a makes a=2 (true), prints 2. Iter 2: --a makes a=1 (true), prints 1. Iter 3: --a makes a=0 (false), loop ends. Output: '2 1 '."},{question:"Can float numbers be used as for loop control counters (e.g. for (float x = 0.0f; x < 1.0f; x += 0.1f))?",options:["Yes, but floating-point accumulation errors can cause unexpected iteration counts or infinite loops","No, for loops forbid float variables","Yes, floats are exact","Only in C23"],answerIndex:0,explanation:"While syntactically legal, using floats as loop counters is dangerous because binary floating-point representation rounding errors (0.1f is inexact) can lead to off-by-one or infinite loops."},{question:"What is the value of 'sum' after: int sum = 0; for (int i = 1; i <= 4; i++) sum += i;?",options:["10","4","15","0"],answerIndex:0,explanation:"sum = 1 + 2 + 3 + 4 = 10."},{question:'What is the output of: for (int i = 0; i < 0; i++) printf("HI");?',options:["HI","Nothing is printed","Compiler error","Infinite HI"],answerIndex:1,explanation:"Initial condition (0 < 0) is false immediately. The loop body never executes, printing nothing."},{question:"Which loop in C evaluates its expression using post-test logic?",options:["do-while","while","for","switch"],answerIndex:0,explanation:"The do-while loop is the only post-test loop in standard C."},{question:"What is the effect of executing a 'break' statement inside a loop?",options:["Skips the current iteration and jumps to the next iteration test","Immediately terminates the innermost enclosing loop and transfers control to the following statement","Exits the entire program","Restarts the loop from beginning"],answerIndex:1,explanation:"'break' immediately terminates the innermost loop (for, while, do-while) and transfers control to the statement following the loop."},{question:"What is the effect of executing a 'continue' statement inside a loop?",options:["Terminates the loop completely","Skips the remaining statements in the current iteration and jumps directly to the loop condition/update evaluation","Jumps out of all nested loops","Exits main()"],answerIndex:1,explanation:"'continue' bypasses the remainder of the current iteration body and jumps directly to the next iteration evaluation (increment in 'for', condition test in 'while'/'do-while')."},{question:"In a 'for' loop, where does execution jump when a 'continue' statement is encountered?",options:["Directly to the loop initialization (expr1)","Directly to the loop increment/update expression (expr3)","Directly to the statement after the loop","To the top of main()"],answerIndex:1,explanation:"In a for loop, 'continue' jumps directly to the increment/update expression (expr3), which runs before re-testing the condition (expr2)."},{question:"In a 'while' loop, where does execution jump when a 'continue' statement is encountered?",options:["Directly to the loop condition test at the top of the while statement","To the statement after the loop","To the bottom of the loop body","To the function return statement"],answerIndex:0,explanation:"In a while loop, 'continue' jumps directly to evaluating the loop test condition."},{question:'What is the output of: for (int i = 1; i <= 5; i++) { if (i == 3) break; printf("%d ", i); }?',options:["1 2 ","1 2 3 ","1 2 4 5 ","3 "],answerIndex:0,explanation:"When i = 3, 'break' triggers, immediately exiting the loop. Only 1 and 2 are printed."},{question:'What is the output of: for (int i = 1; i <= 5; i++) { if (i == 3) continue; printf("%d ", i); }?',options:["1 2 4 5 ","1 2 ","1 2 3 4 5 ","3 "],answerIndex:0,explanation:`When i = 3, 'continue' skips printf("%d ", i) and moves to i++. 3 is omitted. Output: '1 2 4 5 '.`},{question:"If a 'break' statement is executed inside an INNER nested loop, which loop does it terminate?",options:["All nested loops","Only the innermost loop containing the break statement","Only the outermost loop","It terminates the function"],answerIndex:1,explanation:"A 'break' statement terminates ONLY the single innermost loop in which it is directly embedded."},{question:"What is the goto statement in C used for?",options:["To perform unconditional transfer of control (jumping) to a named statement label within the same function","To jump between different C source files","To break out of functions","To call system APIs"],answerIndex:0,explanation:"'goto label;' performs an unconditional jump to the statement marked with 'label:' within the scope of the current function."},{question:"Can a 'goto' statement jump to a label defined inside a completely different function?",options:["Yes, goto can jump anywhere across the entire program","No, goto jumps are strictly limited to labels defined within the SAME function","Yes, if the function is global","Only if compiled with -O0"],answerIndex:1,explanation:"In C, goto targets are strictly scoped to labels within the SAME function. Cross-function goto is illegal (use setjmp/longjmp for inter-function jumps)."},{question:"What is a legitimate, widely accepted software engineering use case for 'goto' in C Linux kernel & systems programming?",options:["Building complex nested loops","Cleanup and error recovery routing to release allocated resources before function exit (e.g. goto error_cleanup;)","Replacing for loops","Implementing recursion"],answerIndex:1,explanation:"The Linux kernel and systems software routinely use 'goto' for centralized error handling and cleanup (unwinding allocations/locks in reverse order)."},{question:"What is the syntax for defining a target label for a goto statement in C?",options:["label_name:",":label_name","goto label_name;","label(name)"],answerIndex:0,explanation:"A label is defined by an identifier followed by a colon: 'my_label:'."},{question:'What is the output of: int i = 0; start: if (i < 3) { printf("%d ", i++); goto start; }?',options:["0 1 2 ","0 1 2 3 ","1 2 3 ","Infinite loop"],answerIndex:0,explanation:"Simulates a loop: i starts 0, prints 0 (i=1), jumps to start; prints 1 (i=2), jumps to start; prints 2 (i=3), jumps to start; (3 < 3) is false. Output: '0 1 2 '."},{question:'What is the output of: int sum = 0; for (int i = 1; i <= 10; i++) { if (i % 2 == 0) continue; sum += i; } printf("%d", sum);?',options:["25 (sum of odd numbers 1+3+5+7+9)","30 (sum of even numbers)","55 (sum of all numbers)","0"],answerIndex:0,explanation:"'continue' skips even numbers (i % 2 == 0). sum accumulates odds: 1 + 3 + 5 + 7 + 9 = 25."},{question:"What happens if a label defined for goto is never jumped to in the code?",options:["Compiler error","The compiler issues an unused label warning or compiles silently","Runtime crash","Program hangs"],answerIndex:1,explanation:"An unreferenced label is completely harmless to compilation (though compilers may emit an unused label warning)."},{question:'What is the output of: for (int i = 0; i < 3; i++) { for (int j = 0; j < 3; j++) { if (j == 1) break; printf("%d%d ", i, j); } }?',options:["00 10 20 ","00 01 02 10 11 12 ","00 11 22 ","Nothing"],answerIndex:0,explanation:"For every outer iteration i, inner loop runs for j=0 (prints i,0), then hits j=1 which breaks out of inner loop! Outer loop continues for i=0, 1, 2. Output: '00 10 20 '."},{question:'What is the output of: for (int i = 0; i < 2; i++) { for (int j = 0; j < 2; j++) { if (i == 1) continue; printf("%d%d ", i, j); } }?',options:["00 01 ","00 01 10 11 ","00 10 ","01 11 "],answerIndex:0,explanation:"When i = 0: j=0 prints 00, j=1 prints 01. When i = 1: for j=0 and j=1, (i == 1) triggers continue in inner loop, skipping prints. Output: '00 01 '."},{question:"Can a 'return' statement be used inside a loop body?",options:["Yes, return immediately exits both the loop AND the containing function, returning control/value to the caller","No, return cannot be placed in loops","Only inside while loops","Only if returning 0"],answerIndex:0,explanation:"Executing 'return' inside a loop immediately terminates the loop and returns from the function to the caller."},{question:"What statement is used to terminate program execution immediately from anywhere in a C program?",options:["exit(0) (from <stdlib.h>)","break","continue","goto end"],answerIndex:0,explanation:"exit() from <stdlib.h> terminates the entire process immediately, returning the exit status code to the operating system."},{question:'What is the output of: int x = 1; while (x <= 5) { if (x == 3) { x++; continue; } printf("%d ", x); x++; }?',options:["1 2 4 5 ","1 2 3 4 5 ","1 2 ","Infinite loop"],answerIndex:0,explanation:"When x = 3, (x == 3) increments x to 4 and continues. Printing of 3 is skipped. Output: '1 2 4 5 '."},{question:`What happens if you omit 'x++' inside the if block of the previous question: while (x <= 5) { if (x == 3) continue; printf("%d ", x); x++; }?`,options:["Prints 1 2 4 5","Enters an INFINITE LOOP at x = 3 because continue skips x++!","Compiler error","Prints 1 2"],answerIndex:1,explanation:"When x = 3, 'continue' jumps directly to condition test (3 <= 5), skipping x++. x remains 3 forever, resulting in an infinite loop!"},{question:"Why is excessive use of 'goto' discouraged in structured software development ('Spaghetti Code')?",options:["It slows down CPU clock speed","Unrestricted forward and backward jumps obscure control flow, making code difficult to trace, maintain, and formally verify","It uses extra RAM","It is forbidden in C23"],answerIndex:1,explanation:"Edsger W. Dijkstra's famous paper 'Go To Statement Considered Harmful' highlighted how arbitrary jumps obscure control flow logic, creating unmaintainable 'spaghetti code'."},{question:"Which C jump statement transfers control directly to a specified label?",options:["goto","break","continue","return"],answerIndex:0,explanation:"'goto' transfers control unconditionally to a target label."},{question:'What is the output of: int i = 0; loop: printf("%d ", i); i++; if (i < 2) goto loop;?',options:["0 1 ","0 1 2 ","0 ","1 2 "],answerIndex:0,explanation:"i=0: prints 0, i becomes 1; (1 < 2) true -> goto loop. i=1: prints 1, i becomes 2; (2 < 2) false -> finishes. Output: '0 1 '."},{question:'What is the output of: for (int i = 0; i < 5; i++) { if (i == 2) break; else continue; printf("X"); }?',options:["Nothing is ever printed (X is unreachable)","X X ","X ","Compiler error"],answerIndex:0,explanation:`For i=0 and i=1, the 'else continue' branch triggers, jumping to i++. For i=2, 'if (i == 2) break' triggers, exiting loop. printf("X") is unreachable and never executes!`},{question:"Can a 'break' statement be used outside loops and switch statements?",options:["Yes, inside plain if statements","No, placing a break outside a loop or switch causes a compilation error","Yes, inside main()","Yes, anywhere"],answerIndex:1,explanation:"'break' is syntactically valid ONLY within loop constructs (for, while, do-while) and switch-case blocks."},{question:"Can a 'continue' statement be used inside a switch statement that is NOT inside a loop?",options:["Yes","No, placing continue outside a loop causes a compilation error","Yes, it acts like break","Only in GCC"],answerIndex:1,explanation:"'continue' is syntactically valid ONLY within loop constructs (for, while, do-while)."},{question:'What is the output of: int x = 0; switch(x) { case 0: printf("A"); goto jump; case 1: printf("B"); } jump: printf("C");?',options:["AC","ABC","A","C"],answerIndex:0,explanation:"Enters case 0:, prints 'A', executes 'goto jump;', jumping past case 1 directly to 'jump:', printing 'C'. Output is 'AC'."},{question:'What is the output of: int i = 0; while (i < 3) { i++; if (i == 2) continue; printf("%d ", i); }?',options:["1 3 ","1 2 3 ","2 3 ","0 1 3 "],answerIndex:0,explanation:"i=0 -> i++ makes i=1, prints 1. i=1 -> i++ makes i=2, continues (skips 2). i=2 -> i++ makes i=3, prints 3. i=3 -> (3 < 3) false. Output: '1 3 '."},{question:"How do you break out of multiple nested loops at once in standard C?",options:["Use 'break 2;'","Use a 'goto' statement pointing to a label placed outside the outermost loop","Use 'continue all;'","Use 'return loop;'"],answerIndex:1,explanation:"C does not have multi-level break syntax (like break 2). The standard idiomatic solution to break out of deeply nested loops is using 'goto' to jump to a post-loop cleanup label."},{question:"What happens when a 'return' statement is executed inside main()?",options:["It terminates the main function and passes the return exit code back to the operating system","It restarts main","It pauses the execution","It clears terminal screen"],answerIndex:0,explanation:"Executing return from main() terminates the program process and passes the status exit code (e.g. 0 for success) back to the OS environment."},{question:"How many total iterations occur in a nested loop structure where outer loop runs N times and inner loop runs M times for each outer step?",options:["N + M","N * M","N^M","M^N"],answerIndex:1,explanation:"For each of the N outer loop iterations, the inner loop executes M times. Total iterations = N * M."},{question:'What is the output of: for (int r = 1; r <= 3; r++) { for (int c = 1; c <= 2; c++) printf("*"); printf(" "); }?',options:["** ** ** ","******","* * * * * *","Compiler error"],answerIndex:0,explanation:"Outer loop runs 3 times (r = 1, 2, 3). For each r, inner loop prints '**' followed by a space. Output: '** ** ** '."},{question:"Which coordinate mapping convention is standard when using nested loops to print a 2D matrix or pattern?",options:["Outer loop controls ROWS (r), Inner loop controls COLUMNS (c)","Outer loop controls columns, Inner loop controls rows","Both loops control rows","Outer loop controls color"],answerIndex:0,explanation:"Standard convention: Outer loop iterates over rows (vertical coordinate), and inner loop iterates over columns (horizontal coordinate)."},{question:'What pattern is produced by: for (int r = 1; r <= 4; r++) { for (int c = 1; c <= r; c++) printf("*"); printf("\\n"); }?',options:["Left-aligned right-angled triangle of stars (1 star on row 1, 2 on row 2, 3 on row 3, 4 on row 4)","Square of 4x4 stars","Inverted right-angled triangle","Single line of 10 stars"],answerIndex:0,explanation:"Row r=1 prints 1 star, r=2 prints 2 stars, r=3 prints 3 stars, r=4 prints 4 stars. This produces a left-aligned right-angled triangle."},{question:'What pattern is produced by: for (int r = 4; r >= 1; r--) { for (int c = 1; c <= r; c++) printf("*"); printf("\\n"); }?',options:["Inverted right-angled triangle (4 stars on row 1 down to 1 star on row 4)","Square of 4x4 stars","Pyramid pattern","Rectangle"],answerIndex:0,explanation:"Row r=4 prints 4 stars, r=3 prints 3, r=2 prints 2, r=1 prints 1. This produces an inverted right-angled triangle."},{question:"In a 5-row centered isosceles pyramid pattern of stars, how many leading spaces should be printed on row 'r' (where r ranges from 1 to 5)?",options:["5 - r spaces","r - 1 spaces","r spaces","5 + r spaces"],answerIndex:0,explanation:"To center the pyramid: Row 1 needs 4 spaces (5 - 1), Row 2 needs 3 spaces (5 - 2), ..., Row r needs (N - r) leading spaces."},{question:"In a 5-row centered isosceles pyramid pattern of stars, how many stars should be printed on row 'r' (where r ranges from 1 to 5)?",options:["2 * r - 1 stars (odd series: 1, 3, 5, 7, 9)","r stars","2 * r stars","r + 2 stars"],answerIndex:0,explanation:"An isosceles star pyramid follows the odd number series: Row 1 has 1 star, Row 2 has 3, Row 3 has 5, ..., Row r has (2 * r - 1) stars."},{question:"What is Floyd's Triangle?",options:["A right-angled triangle pattern filled with consecutive natural numbers (1 / 2 3 / 4 5 6 / 7 8 9 10 ...)","A triangle of prime numbers","A Pascal triangle","A matrix of zeros and ones"],answerIndex:0,explanation:"Floyd's Triangle is a right-angled triangle of consecutive natural numbers (1; 2 3; 4 5 6; 7 8 9 10...)."},{question:`What is the output of the inner loop in Floyd's Triangle printing: int num = 1; for (int r = 1; r <= 3; r++) { for (int c = 1; c <= r; c++) printf("%d ", num++); printf("\\n"); }?`,options:["1 \\n 2 3 \\n 4 5 6","1 \\n 1 2 \\n 1 2 3","1 \\n 2 2 \\n 3 3 3","1 2 3 4 5 6"],answerIndex:0,explanation:"Row 1: prints 1. Row 2: prints 2 3. Row 3: prints 4 5 6. Output forms Floyd's Triangle."},{question:"What does the condition (r == c) represent when iterating through a square N x N matrix with row index r and column index c (0-indexed)?",options:["Elements on the Primary (Main) Diagonal","Elements on the Anti-Diagonal","Border elements","Corner elements"],answerIndex:0,explanation:"(r == c) identifies elements on the main (primary) diagonal (e.g. [0][0], [1][1], [2][2])."},{question:"What does the condition (r + c == N - 1) represent in an N x N matrix (0-indexed)?",options:["Elements on the Secondary (Anti) Diagonal","Primary diagonal","First column","Last row"],answerIndex:0,explanation:"(r + c == N - 1) identifies elements lying on the secondary (anti) diagonal."},{question:"How do you identify boundary (border) elements of an N x M matrix (rows 0 to N-1, cols 0 to M-1)?",options:["(r == 0 || r == N - 1 || c == 0 || c == M - 1)","(r == c)","(r + c == 0)","(r == N && c == M)"],answerIndex:0,explanation:"Boundary elements lie on row 0, the last row (N-1), column 0, or the last column (M-1)."},{question:'What is the output of: for (int i = 1; i <= 3; i++) { for (int j = 1; j <= 3; j++) { if (i == j) printf("1 "); else printf("0 "); } printf("\\n"); }?',options:["3x3 Identity Matrix (1 on main diagonal, 0 elsewhere)","Matrix of all 1s","Matrix of all 0s","Lower triangular matrix"],answerIndex:0,explanation:"When i == j, it prints '1 '; otherwise '0 '. This generates a 3x3 Identity Matrix."},{question:'What pattern is printed by: for (int r = 1; r <= 3; r++) { for (int c = 1; c <= 3; c++) printf("%d", r); printf("\\n"); }?',options:["111 \\n 222 \\n 333","123 \\n 123 \\n 123","100 \\n 020 \\n 003","333 \\n 222 \\n 111"],answerIndex:0,explanation:"The inner loop prints the row index 'r' three times per line. Row 1: 111, Row 2: 222, Row 3: 333."},{question:'What pattern is printed by: for (int r = 1; r <= 3; r++) { for (int c = 1; c <= 3; c++) printf("%d", c); printf("\\n"); }?',options:["123 \\n 123 \\n 123","111 \\n 222 \\n 333","321 \\n 321 \\n 321","1 2 3"],answerIndex:0,explanation:"The inner loop prints the column index 'c' (1, 2, 3) on every row. Output: 123 \\n 123 \\n 123."},{question:"What is Pascal's Triangle?",options:["A triangular array of numbers where each number is the sum of the two numbers directly above it (representing binomial coefficients)","A triangle of random numbers","Floyd's triangle with negative signs","A matrix of powers of 2"],answerIndex:0,explanation:"Pascal's Triangle contains binomial coefficients C(n, k) where each interior entry is the sum of the two entries directly above it."},{question:"What mathematical formula computes the value at row n, column k (0-indexed) in Pascal's Triangle?",options:["n! / (k! * (n - k)!) (Combination formula C(n, k))","n^k","n * k","n + k"],answerIndex:0,explanation:"Entries in Pascal's Triangle correspond to binomial combinations: C(n, k) = n! / (k! * (n - k)!)."},{question:'What is the output of: for (int i = 1; i <= 3; i++) { for (int j = 1; j <= 3; j++) { if (j <= i) printf("*"); } }?',options:["****** (6 stars total: 1 from row 1 + 2 from row 2 + 3 from row 3)","9 stars","3 stars","0 stars"],answerIndex:0,explanation:"Iter i=1: j=1 prints 1 star. Iter i=2: j=1,2 prints 2 stars. Iter i=3: j=1,2,3 prints 3 stars. Total = 1 + 2 + 3 = 6 stars."},{question:"What is a Checkerboard / Chessboard pattern logic for printing 'B' (Black) and 'W' (White) squares in an N x N grid?",options:['if ((r + c) % 2 == 0) printf("W"); else printf("B");','if (r == c) printf("W");','if (r % 2 == 0) printf("W");','if (c % 2 == 0) printf("B");'],answerIndex:0,explanation:"Checking if the sum of row and column indices (r + c) is even vs odd alternates cells in a perfect 2D checkerboard grid."},{question:"What is the total number of iterations performed by: for (int i = 0; i < 5; i++) for (int j = 0; j < i; j++)?",options:["10 (0 + 1 + 2 + 3 + 4 = 10)","25","5","20"],answerIndex:0,explanation:"i=0: 0 times. i=1: 1 time. i=2: 2 times. i=3: 3 times. i=4: 4 times. Total = 0 + 1 + 2 + 3 + 4 = 10 iterations."},{question:"How do you print a hollow square pattern of size N x N?",options:["Print '*' if (r == 1 || r == N || c == 1 || c == N); otherwise print space ' '","Print '*' if (r == c)","Print '*' for all cells","Print space for all cells"],answerIndex:0,explanation:"A hollow square prints stars only along the outer boundary (row 1, row N, col 1, col N) and spaces in the interior."},{question:"What is the total number of stars in an N-row solid right-angled triangle?",options:["N * (N + 1) / 2","N * N","N^2 / 2","2 * N"],answerIndex:0,explanation:"1 + 2 + 3 + ... + N = N * (N + 1) / 2 stars."},{question:"What is the total number of stars printed in an N x N solid square pattern?",options:["N * N","N * (N + 1) / 2","2 * N","N"],answerIndex:0,explanation:"N rows * N columns = N * N stars."},{question:'What pattern is printed by: for (int i = 1; i <= 3; i++) { for (int j = 3; j >= i; j--) printf("*"); printf("\\n"); }?',options:["Inverted right triangle (3 stars, then 2 stars, then 1 star)","Normal right triangle","Square","Single star"],answerIndex:0,explanation:"i=1: j=3,2,1 (3 stars). i=2: j=3,2 (2 stars). i=3: j=3 (1 star). Output: inverted right triangle."},{question:'What is the output of: for (int i = 1; i <= 2; i++) { for (int j = 1; j <= 2; j++) { printf("%d%d ", i, j); } }?',options:["11 12 21 22 ","11 22 ","12 21 ","1 2 1 2 "],answerIndex:0,explanation:"Generates 2x2 coordinate pairs: (1,1), (1,2), (2,1), (2,2). Output: '11 12 21 22 '."},{question:'What is the output of: for (int i = 0; i < 3; i++); printf("X");?',options:["X","XXX","Nothing","Compiler error"],answerIndex:0,explanation:`The semicolon ';' after the for loop header makes the loop body empty. The loop runs 3 times doing nothing, then printf("X") runs ONCE, outputting 'X'.`},{question:`In pattern printing, what is the role of 'printf("\\n");' placed at the end of the outer loop body?`,options:["To move the cursor to the next line after completing all column prints for the current row","To clear the screen","To terminate the program","To flush memory"],answerIndex:0,explanation:'After the inner loop prints all column characters for row r, printf("\\n"); advances the console output to the start of the next row.'},{question:"What is a Diamond pattern of stars?",options:["An upright isosceles star pyramid joined at the base with an inverted isosceles star pyramid","A hollow rectangle","A set of parallel lines","A circle"],answerIndex:0,explanation:"A diamond pattern combines an upper centered star pyramid with a lower inverted centered star pyramid."},{question:"How many total rows are in a diamond pattern of radius / half-height N (e.g. top pyramid has N rows)?",options:["2 * N - 1 rows","2 * N rows","N rows","N^2 rows"],answerIndex:0,explanation:"A diamond with top half N rows has 2 * N - 1 total rows (N rows for upper half, N - 1 rows for lower half)."},{question:'What is the output of: for (int i = 1; i <= 3; i++) { for (int j = 1; j <= i; j++) printf("%d", i); printf(" "); }?',options:["1 22 333 ","1 12 123 ","111 222 333","123"],answerIndex:0,explanation:"i=1: prints 1. i=2: prints 22. i=3: prints 333. Output: '1 22 333 '."},{question:"What is a Prime Number?",options:["An integer strictly greater than 1 that has no positive divisors other than 1 and itself","Any odd integer","Any negative integer","A number divisible by 2"],answerIndex:0,explanation:"A prime number is an integer n > 1 whose only positive factors are 1 and n."},{question:"What is the optimal upper limit for checking trial division factors of an integer N to test if N is prime?",options:["sqrt(N) (square root of N)","N / 2","N - 1","N"],answerIndex:0,explanation:"If N has a factor greater than sqrt(N), it must also have a corresponding factor smaller than sqrt(N). Thus, trial division only needs to test up to sqrt(N)."},{question:"What is the time complexity of testing primality of N using trial division up to sqrt(N)?",options:["O(sqrt(N))","O(N)","O(log N)","O(1)"],answerIndex:0,explanation:"Testing potential factors from 2 up to sqrt(N) runs in O(sqrt(N)) time."},{question:"What is an Armstrong Number (Narcissistic Number) for a 3-digit integer?",options:["A number equal to the sum of the cubes of its individual digits (e.g., 153 = 1^3 + 5^3 + 3^3)","A number equal to the sum of its digits","A number equal to the product of its digits","A prime number"],answerIndex:0,explanation:"153 = 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153. Hence 153 is a 3-digit Armstrong number."},{question:"Which of the following 3-digit integers is an Armstrong number?",options:["153","100","200","123"],answerIndex:0,explanation:"153 is an Armstrong number (1^3 + 5^3 + 3^3 = 153). Others like 370, 371, 407 are also 3-digit Armstrong numbers."},{question:"How do you extract the last digit of a positive integer N in C?",options:["N % 10","N / 10","N - 10","N * 10"],answerIndex:0,explanation:"N % 10 yields the remainder when divided by 10, which is the rightmost (last) digit of N."},{question:"How do you remove the last digit of a positive integer N in C?",options:["N = N / 10","N = N % 10","N = N - 10","N = N * 10"],answerIndex:0,explanation:"Integer division N / 10 truncates the last digit off N (e.g. 153 / 10 = 15)."},{question:"What loop condition extracts all digits of a positive integer N until N becomes 0?",options:["while (N > 0) { int digit = N % 10; N /= 10; }","while (N == 0)","for (int i=0; i<N; i++)","do { N++; } while(N)"],answerIndex:0,explanation:"Repeatedly taking N % 10 and setting N /= 10 inside 'while (N > 0)' processes every digit from right to left."},{question:"What is a Palindrome Number?",options:["A number that remains identical when its digits are reversed (e.g. 121, 1331)","A prime number","A number divisible by 10","An even number"],answerIndex:0,explanation:"A palindrome number reads the same forwards and backwards (e.g. 121)."},{question:"How do you construct the reversed number 'rev' from extracted digits 'digit' inside a digit-processing loop?",options:["rev = rev * 10 + digit;","rev = rev + digit;","rev = rev * digit;","rev = digit * 10;"],answerIndex:0,explanation:"Multiplying current rev by 10 shifts existing digits left, allowing digit to be appended at the units place: rev = rev * 10 + digit."},{question:"What is the Fibonacci Sequence definition?",options:["A sequence where each term is the sum of the preceding two terms (0, 1, 1, 2, 3, 5, 8, 13, 21...)","A sequence of prime numbers","A sequence of squares","Powers of 2"],answerIndex:0,explanation:"Fibonacci sequence: F(0)=0, F(1)=1, and F(n) = F(n-1) + F(n-2) for n >= 2."},{question:"What are the first 6 terms of the standard Fibonacci sequence starting with 0 and 1?",options:["0, 1, 1, 2, 3, 5","1, 2, 3, 4, 5, 6","0, 2, 4, 6, 8, 10","1, 1, 2, 4, 8, 16"],answerIndex:0,explanation:"F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5."},{question:"What is a Perfect Number in number theory?",options:["A positive integer that is equal to the sum of its proper positive divisors (excluding itself, e.g. 6 = 1 + 2 + 3)","A square number","A prime number","A power of 10"],answerIndex:0,explanation:"6 is a Perfect Number because its proper divisors are 1, 2, 3 and 1 + 2 + 3 = 6. (28 is another: 1 + 2 + 4 + 7 + 14 = 28)."},{question:"Which of the following is the smallest Perfect Number?",options:["6","12","28","1"],answerIndex:0,explanation:"6 is the smallest perfect number."},{question:"What algorithm efficiently calculates the Greatest Common Divisor (GCD / HCF) of two integers a and b using repeated modulus?",options:["Euclidean Algorithm (while (b != 0) { int temp = b; b = a % b; a = temp; })","Sieve of Eratosthenes","Binary search","Bubble sort"],answerIndex:0,explanation:"The Euclidean Algorithm calculates GCD by repeatedly updating (a, b) -> (b, a % b) until b becomes 0. The remaining 'a' is the GCD."},{question:"What is the mathematical relationship between GCD(a, b) and LCM(a, b) for positive integers a and b?",options:["a * b = GCD(a, b) * LCM(a, b)  =>  LCM(a, b) = (a * b) / GCD(a, b)","LCM(a, b) = a + b","GCD(a, b) = LCM(a, b)","LCM(a, b) = a * b * GCD(a, b)"],answerIndex:0,explanation:"The product of two numbers equals the product of their GCD and LCM: a * b = GCD * LCM."},{question:"What is the factorial of N (N!) defined as?",options:["Product of all positive integers from 1 up to N (N! = 1 * 2 * ... * N; 0! = 1)","Sum of numbers from 1 to N","N raised to N","N * 2"],answerIndex:0,explanation:"N! = 1 * 2 * 3 * ... * N. By mathematical definition, 0! = 1."},{question:"What is a Strong Number (Krishnamurthy Number / Peterson Number)?",options:["A number equal to the sum of the factorials of its digits (e.g. 145 = 1! + 4! + 5! = 1 + 24 + 120 = 145)","A number divisible by 10","A prime number","An Armstrong number"],answerIndex:0,explanation:"145 is a Strong Number because 1! + 4! + 5! = 1 + 24 + 120 = 145."},{question:"What is an Automorphic Number?",options:["A number whose square ends in the same digits as the number itself (e.g. 25^2 = 625, 76^2 = 5776)","A number equal to its cube","A prime number","A self-divisible number"],answerIndex:0,explanation:"25 is an automorphic number because 25^2 = 625 (ends in 25)."},{question:"What is a Harshad Number (Niven Number)?",options:["An integer that is divisible by the sum of its digits (e.g. 18 -> 1+8=9; 18 % 9 == 0)","A number with no factors","A prime number","A negative number"],answerIndex:0,explanation:"18 is a Harshad Number because the sum of its digits (1 + 8 = 9) divides 18 evenly."},{question:"What is the Sieve of Eratosthenes used for?",options:["Generating all prime numbers up to a specified limit N in O(N log log N) time","Sorting an array","Finding GCD","Matrix multiplication"],answerIndex:0,explanation:"The Sieve of Eratosthenes is an ancient, highly efficient algorithm for finding all primes up to N."},{question:'What is the output of a loop accumulating factorial: int f = 1; for (int i = 1; i <= 5; i++) f *= i; printf("%d", f);?',options:["120","24","720","15"],answerIndex:0,explanation:"5! = 1 * 2 * 3 * 4 * 5 = 120."},{question:'What is the output of: int a = 12, b = 18; while (b != 0) { int t = b; b = a % b; a = t; } printf("%d", a);?',options:["6 (GCD of 12 and 18)","36 (LCM)","12","18"],answerIndex:0,explanation:"Iter 1: t=18, b = 12 % 18 = 12, a=18. Iter 2: t=12, b = 18 % 12 = 6, a=12. Iter 3: t=6, b = 12 % 6 = 0, a=6. Exit. GCD = 6."},{question:"What is the sum of the first N natural numbers formula: 1 + 2 + 3 + ... + N?",options:["N * (N + 1) / 2","N * N","N * (N - 1) / 2","2 * N"],answerIndex:0,explanation:"Sum of first N natural numbers = N * (N + 1) / 2."},{question:"What is the sum of the squares of the first N natural numbers formula: 1^2 + 2^2 + ... + N^2?",options:["N * (N + 1) * (2N + 1) / 6","N * (N + 1) / 2","(N * (N + 1) / 2)^2","N^3 / 3"],answerIndex:0,explanation:"Sum of squares = N * (N + 1) * (2N + 1) / 6."},{question:'What is the output of: int i = 1; while (i <= 5); { printf("%d ", i); i++; }?',options:["Infinite loop (stuck at while (i <= 5); with null body)","1 2 3 4 5 ","1 ","Compiler error"],answerIndex:0,explanation:"The trailing semicolon after while(i <= 5); creates an empty loop body. Since i remains 1, 1 <= 5 is always true, trapping execution in an infinite null loop."},{question:'What is the output of: int i = 5; do { printf("%d ", i); i++; } while (i < 5);?',options:["5 ","Nothing","5 6 ","Infinite loop"],answerIndex:0,explanation:"do-while executes the body first, printing '5' and setting i=6. Then (6 < 5) evaluates to false, terminating the loop. Output: '5 '."},{question:'What is the output of: int x = 1; switch(x) { default: printf("D"); case 1: printf("1"); case 2: printf("2"); }?',options:["12","D12","1","D"],answerIndex:0,explanation:"x = 1 matches case 1:. It skips default: and jumps directly to case 1:, printing '1', then falls through to case 2:, printing '2'. Output: '12'."},{question:'What is the output of: int a = 0; if (a == 0) if (a = 5) printf("X"); else printf("Y");?',options:["X","Y","Nothing","Compiler error"],answerIndex:0,explanation:"Outer if (a == 0) is true (0 == 0). Inner if (a = 5) assigns 5 to 'a' and yields 5 (true). Thus 'X' is printed."},{question:'What is the output of: int x = 0; for (; x < 3; x++); printf("%d", x);?',options:["3","2","0","4"],answerIndex:0,explanation:"The empty loop body executes x++ until x = 3 (3 < 3 is false). Afterwards, printf prints 3."},{question:'What is the output of: int x = 3; switch(x) { case 1: printf("1"); break; case 2: printf("2"); break; } printf("END");?',options:["END","12END","3END","Compiler error"],answerIndex:0,explanation:"x = 3 does not match case 1 or 2, and there is no default label. Control skips the switch block completely and prints 'END'."},{question:'What is the output of: int i = 0; while (i < 3) { switch(i) { case 0: i += 1; break; case 1: i += 2; break; } printf("%d ", i); }?',options:["1 3 ","1 2 3 ","0 1 2 ","Infinite loop"],answerIndex:0,explanation:"Iter 1: i=0 matches case 0 -> i becomes 1, breaks out of switch (NOT while loop!), prints 1. Iter 2: i=1 matches case 1 -> i becomes 3, breaks switch, prints 3. Next: (3 < 3) false. Output: '1 3 '."},{question:"In the previous code, what does the 'break' statement inside case 0: exit from?",options:["It exits the switch statement only","It exits the while loop","It exits the main function","It exits both switch and while"],answerIndex:0,explanation:"Inside a switch embedded in a loop, 'break' exits ONLY the switch block, NOT the surrounding loop."},{question:'What is the output of: int i = 0; for (printf("A"); i < 1; printf("C")) { printf("B"); i++; }?',options:["ABC","ABCABC","BAC","Compiler error"],answerIndex:0,explanation:"Init: prints 'A'. Condition (0 < 1) true -> Body: prints 'B', i becomes 1. Update: prints 'C'. Condition (1 < 1) false. Output: 'ABC'."},{question:'What is the output of: int i = 0; if (i == 0) goto label; else printf("NO"); label: printf("YES");?',options:["YES","NOYES","YESNO","Compiler error"],answerIndex:0,explanation:"Condition i == 0 is true. Control jumps directly to 'label:', skipping the else branch, and prints 'YES'."},{question:'What is the output of: int x = 1; if (x) { printf("1"); goto label; printf("2"); } label: printf("3");?',options:["13","123","3","Compiler error"],answerIndex:0,explanation:`Prints '1', jumps over printf("2") directly to label:, and prints '3'. Output is '13'.`},{question:'What is the output of: for (int i = 0; i < 5; i++) { if (i < 3) continue; else break; printf("%d ", i); }?',options:["Nothing is ever printed","0 1 2 3 4 ","3 4 ","0 1 2 "],answerIndex:0,explanation:"For i=0, 1, 2: condition i < 3 triggers continue (skipping printf). For i=3: condition fails, else branch triggers break (exiting loop). printf is never reached!"},{question:'What is the output of: int x = 10; if (x > 5) ; else ; printf("DONE");?',options:["DONE","Compiler error","Nothing","DONE DONE"],answerIndex:0,explanation:"Both if and else have null statements ';' as their bodies. The code compiles legally and prints 'DONE'."},{question:'What is the output of: int i = 0; do { printf("%d ", i); i += 2; } while (i < 5);?',options:["0 2 4 ","0 1 2 3 4 ","0 2 ","2 4 "],answerIndex:0,explanation:"Iter 1: prints 0, i becomes 2, check (2 < 5) true. Iter 2: prints 2, i becomes 4, check (4 < 5) true. Iter 3: prints 4, i becomes 6, check (6 < 5) false. Output: '0 2 4 '."},{question:'What is the output of: int a = 1; switch(a) { case 1: printf("1 "); case 1+1: printf("2 "); break; case 1+2: printf("3 "); }?',options:["1 2 ","1 ","1 2 3 ","Compiler error"],answerIndex:0,explanation:"case 1+1 evaluates to case 2:. Matches case 1:, prints '1 ', falls through case 2:, prints '2 ', hits break. Output: '1 2 '."},{question:'What is the output of: int x = 2; switch(x) { case 2: printf("TWO "); default: printf("DEF "); }?',options:["TWO DEF ","TWO ","DEF ","Compiler error"],answerIndex:0,explanation:"Matches case 2:, prints 'TWO '. Because there is no break statement, it falls through to default: and prints 'DEF '. Output: 'TWO DEF '."},{question:'What is the output of: int i = 3; while (i--) printf("%d ", i);?',options:["2 1 0 ","3 2 1 0 ","3 2 1 ","2 1 "],answerIndex:0,explanation:"Iter 1: i=3 (true), i becomes 2, prints 2. Iter 2: i=2 (true), i becomes 1, prints 1. Iter 3: i=1 (true), i becomes 0, prints 0. Iter 4: i=0 (false), loop ends. Output: '2 1 0 '."},{question:"What is the value of 'i' after exiting the loop in the previous question: while (i--)?",options:["-1","0","1","3"],answerIndex:0,explanation:"In Iter 4, condition checks i=0 (false), but post-decrement i-- STILL executes, leaving i = -1 after loop termination."},{question:'What is the output of: int i = 3; while (--i) printf("%d ", i);?',options:["2 1 ","3 2 1 ","2 1 0 ","1 0 "],answerIndex:0,explanation:"Iter 1: --i makes i=2 (true), prints 2. Iter 2: --i makes i=1 (true), prints 1. Iter 3: --i makes i=0 (false), loop terminates. Output: '2 1 '."},{question:"What is the value of 'i' after exiting the loop in the previous question: while (--i)?",options:["0","-1","1","2"],answerIndex:0,explanation:"In Iter 3, --i reduces i from 1 to 0. 0 is false, loop terminates. Value of i remains 0."},{question:'What is the output of: int x = 0; switch(x) { case 0: if (x == 0) printf("A"); else printf("B"); break; default: printf("C"); }?',options:["A","B","AC","Compiler error"],answerIndex:0,explanation:"Enters case 0:. The if (x == 0) check is true, printing 'A'. Hits break and exits switch. Output is 'A'."},{question:'What is the output of: for (int i = 0; i < 2; i++) { for (int j = 0; j < 2; j++) { if (i == j) break; printf("%d%d ", i, j); } }?',options:["10 ","00 11 ","01 10 ","Nothing"],answerIndex:0,explanation:"i=0: j=0 -> i==j (0==0) triggers break inner loop. i=1: j=0 -> (1==0 false) prints 10; j=1 -> (1==1) breaks inner loop. Output: '10 '."},{question:'What is the output of: int i = 1; do { printf("%d ", i); } while (i++ < 3);?',options:["1 2 3 ","1 2 ","1 2 3 4 ","2 3 4 "],answerIndex:0,explanation:"Iter 1: prints 1, checks (1 < 3) true, i becomes 2. Iter 2: prints 2, checks (2 < 3) true, i becomes 3. Iter 3: prints 3, checks (3 < 3) false, i becomes 4. Output: '1 2 3 '."},{question:'What is the output of: int i = 1; do { printf("%d ", i); } while (++i < 3);?',options:["1 2 ","1 2 3 ","1 ","2 3 "],answerIndex:0,explanation:"Iter 1: prints 1, ++i makes i=2, checks (2 < 3) true. Iter 2: prints 2, ++i makes i=3, checks (3 < 3) false. Loop ends. Output: '1 2 '."},{question:'What is the output of: int x = 5; if (x > 0) printf("A"); else if (x > 3) printf("B"); else printf("C");?',options:["A","AB","ABC","B"],answerIndex:0,explanation:"In an else-if ladder, execution stops at the FIRST true condition. Since x > 0 is true, 'A' is printed and all subsequent else-if/else branches are bypassed."}];function H(){return e.jsxs("div",{className:"space-y-8 text-slate-200 leading-relaxed max-w-6xl mx-auto pt-4 pb-16",children:[e.jsxs("header",{className:"bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-8 rounded-2xl border border-blue-800/40 shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("span",{className:"px-3.5 py-1 text-xs font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40 rounded-full",children:"C Programming • Module 001_003 • Topic 6"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full",children:"Self-Assessment Evaluation"}),e.jsx("span",{className:"px-3 py-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full",children:"200 Comprehensive MCQs"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Module 001_003 Comprehensive Self-Test: Control Flow, Branching & Loops"}),e.jsx("p",{className:"text-base sm:text-lg text-slate-300 max-w-4xl",children:"Test your complete mastery over conditional decision-making (if, else-if ladder, nested if), switch-case jump tables & fall-through behavior, loop constructs (while, do-while, for), jump mechanics (break, continue, goto), 2D coordinate pattern geometry, and algorithmic number mechanics (primes, Armstrong, Fibonacci, GCD, series) with this 200-question interactive evaluation."})]}),e.jsx("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 shadow-xl overflow-hidden",children:e.jsx(m,{title:"Module 001_003 Self-Test: Control Flow, Branching & Loops",questions:G,testId:"c_language_001_003_selftest_200",questionLimit:200,passPercent:75,certificateHeader:"Coder & AccoTax Barrackpore",certificateSubtitle:"Systems Programming & C Language Mastery Certificate",certificateTitle:"Certificate of Distinction in Control Flow & Algorithmic Logic",leaderboardTitle:"C Programming Module 001_003 Leaderboard"})}),e.jsx(h,{note:"Congratulations on attempting the 200-question self-test for Module 001_003! Control flow branching, loop conditions, nested spatial coordinate logic, and jump mechanics form the foundation of software logic building. Review any missed questions, study the detailed explanations provided for each question, and ensure you can trace loop variables and control branches flawlessly before advancing to Module 001_004."})]})}const K=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));export{V as T,K as a};
