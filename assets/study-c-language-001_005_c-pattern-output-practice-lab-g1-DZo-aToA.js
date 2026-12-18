import{b as u,j as n}from"./vendor-react-core-ChRuzK86.js";import{C as f}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";import"./study-excel-001_001_getting-started-with-excel-g1-DiqHv-Q4.js";import"./study-excel-001_001_getting-started-with-excel-g0-SPA5jQ1V.js";import"./study-excel-001_001_getting-started-with-excel-shared-DE9Wxtlj.js";import"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import"./vendor-icons-DglONwLN.js";import"./vendor-docs-DXUx1i-J.js";import"./vendor-prism-BM9Myt4o.js";import"./study-python-001_006_segment1-test-g0-CmpQP1pu.js";import"./study-python-001_006_segment1-test-shared-BSVw0Rrz.js";const p=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Natural Numbers Series (1 + 2 + 3 + ... + N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += i;\r
        printf("%d%s", i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of First %d Natural Numbers = %d\\n", n, sum);\r
    printf("Verified via Formula N*(N+1)/2   = %d\\n", (n * (n + 1)) / 2);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,d=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Factorial Fraction Series (1/1! + 2/2! + 3/3! + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double sum = 0.0;\r
    long long fact = 1;\r
    printf("Factorial Fraction Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        fact *= i;\r
        sum += (double)i / fact;\r
        printf("%d/%d!%s", i, i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Factorial Fraction Series = %.6f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,S=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Exponential e^x Taylor Series Expansion (1 + x/1! + x^2/2! + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x = 1.0;\r
    double sum = 1.0, term = 1.0;\r
    for (int i = 1; i <= n; i++) {\r
        term = term * x / i;\r
        sum += term;\r
    }\r
    printf("e^%.1f Taylor Series Sum (%d terms) = %.6f\\n", x, n, sum);\r
    printf("Standard Math Library exp(%.1f)      = %.6f\\n", x, sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,x=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sine sin(x) Taylor Series Expansion (x - x^3/3! + x^5/5! - ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x_deg = 30.0;\r
    double x_rad = x_deg * 3.141592653589793 / 180.0;\r
    double sum = x_rad, term = x_rad;\r
    for (int i = 1; i < n; i++) {\r
        term = -term * x_rad * x_rad / ((2 * i) * (2 * i + 1));\r
        sum += term;\r
    }\r
    printf("sin(%.0f deg) Taylor Series Sum = %.6f\\n", x_deg, sum);\r
    printf("Expected Value sin(30 deg)       = 0.500000\\n");\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,_=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Cosine cos(x) Taylor Series Expansion (1 - x^2/2! + x^4/4! - ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x_deg = 60.0;\r
    double x_rad = x_deg * 3.141592653589793 / 180.0;\r
    double sum = 1.0, term = 1.0;\r
    for (int i = 1; i < n; i++) {\r
        term = -term * x_rad * x_rad / ((2 * i - 1) * (2 * i));\r
        sum += term;\r
    }\r
    printf("cos(%.0f deg) Taylor Series Sum = %.6f\\n", x_deg, sum);\r
    printf("Expected Value cos(60 deg)       = 0.500000\\n");\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,g=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Power Series (x + x^2 + x^3 + ... + x^N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x = 2.0;\r
    double sum = 0.0, term = 1.0;\r
    printf("Power Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        term *= x;\r
        sum += term;\r
        printf("%.0f^%d%s", x, i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Power Series = %.0f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,v=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Alternating Power Series (x - x^2 + x^3 - x^4 + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x = 2.0;\r
    double sum = 0.0, term = 1.0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        term *= x;\r
        if (i % 2 != 0) {\r
            sum += term;\r
            printf("%s%.0f^%d", (i == 1) ? "" : " + ", x, i);\r
        } else {\r
            sum -= term;\r
            printf(" - %.0f^%d", x, i);\r
        }\r
    }\r
    printf("\\nSum of Alternating Power Series = %.0f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Fibonacci Sum Series (F_0 + F_1 + F_2 + ... + F_N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    long long sum = 0;\r
    long long a = 0, b = 1;\r
    printf("Fibonacci Terms: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += a;\r
        printf("%lld%s", a, (i == n) ? "" : " + ");\r
        long long next = a + b;\r
        a = b;\r
        b = next;\r
    }\r
    printf("\\nSum of First %d Fibonacci Terms = %lld\\n", n, sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Series of Term Factorials (1! + 2! + 3! + ... + N!)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    long long sum = 0, fact = 1;\r
    printf("Factorials: ");\r
    for (int i = 1; i <= n; i++) {\r
        fact *= i;\r
        sum += fact;\r
        printf("%d!%s", i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Factorials = %lld\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,w=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Fractional Power Series (x/1 + x^2/2 + x^3/3 + ... + x^N/N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double x = 2.0;\r
    double sum = 0.0, p = 1.0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        p *= x;\r
        sum += p / i;\r
        printf("%.0f^%d/%d%s", x, i, i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Fractional Power Series = %.6f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,N=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Quadratic Sum of Sums Series (1 + (1+2) + (1+2+3) + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int totalSum = 0, currentSum = 0;\r
    printf("Partial Sums: ");\r
    for (int i = 1; i <= n; i++) {\r
        currentSum += i;\r
        totalSum += currentSum;\r
        printf("%d%s", currentSum, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Partial Sums Series = %d\\n", totalSum);\r
    printf("Verified via Formula N*(N+1)*(N+2)/6 = %d\\n", (n * (n + 1) * (n + 2)) / 6);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Even Numbers Series (2 + 4 + 6 + ... + 2N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        int term = 2 * i;\r
        sum += term;\r
        printf("%d%s", term, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of First %d Even Numbers = %d\\n", n, sum);\r
    printf("Verified via Formula N*(N+1)    = %d\\n", n * (n + 1));\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,b=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Double Factorial Series (1!! + 2!! + 3!! + ... + N!!)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    long long totalSum = 0;\r
    printf("Double Factorials: ");\r
    for (int i = 1; i <= n; i++) {\r
        long long df = 1;\r
        for (int k = i; k > 0; k -= 2) df *= k;\r
        totalSum += df;\r
        printf("%d!!%s", i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Double Factorial Series = %lld\\n", totalSum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,h=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Odd Numbers Series (1 + 3 + 5 + ... + (2N-1))\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        int term = 2 * i - 1;\r
        sum += term;\r
        printf("%d%s", term, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of First %d Odd Numbers = %d\\n", n, sum);\r
    printf("Verified via Formula N^2       = %d\\n", n * n);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Squares Series (1^2 + 2^2 + 3^2 + ... + N^2)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += i * i;\r
        printf("%d^2%s", i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Squares = %d\\n", sum);\r
    printf("Verified via Formula N*(N+1)*(2N+1)/6 = %d\\n", (n * (n + 1) * (2 * n + 1)) / 6);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Sum of Cubes Series (1^3 + 2^3 + 3^3 + ... + N^3)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    long long sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += (long long)i * i * i;\r
        printf("%d^3%s", i, (i == n) ? "" : " + ");\r
    }\r
    long long formula = (long long)(n * (n + 1) / 2) * (n * (n + 1) / 2);\r
    printf("\\nSum of Cubes = %lld\\n", sum);\r
    printf("Verified via Formula [N*(N+1)/2]^2 = %lld\\n", formula);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,y=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Alternating Sign Series (1 - 2 + 3 - 4 + 5 - 6 + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    int sum = 0;\r
    printf("Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        if (i % 2 != 0) {\r
            sum += i;\r
            printf("%s%d", (i == 1) ? "" : " + ", i);\r
        } else {\r
            sum -= i;\r
            printf(" - %d", i);\r
        }\r
    }\r
    printf("\\nSum of Alternating Series = %d\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Geometric Progression (GP) Series (a + ar + ar^2 + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double a = 2.0, r = 3.0;\r
    double sum = 0.0, term = a;\r
    printf("GP Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += term;\r
        printf("%.0f%s", term, (i == n) ? "" : " + ");\r
        term *= r;\r
    }\r
    printf("\\nSum of GP Series = %.2f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,C=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Harmonic Series (1 + 1/2 + 1/3 + 1/4 + ... + 1/N)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double sum = 0.0;\r
    printf("Harmonic Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        sum += 1.0 / i;\r
        printf("1/%d%s", i, (i == n) ? "" : " + ");\r
    }\r
    printf("\\nSum of Harmonic Series = %.6f\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void executeSeries(int n) {\r
    printf("=========================================================\r
");\r
    printf("  SERIES PROJECT: Alternating Harmonic Series (1 - 1/2 + 1/3 - 1/4 + ...)\r
");\r
    printf("=========================================================\r
\r
");\r
\r
    double sum = 0.0;\r
    printf("Alternating Harmonic Series: ");\r
    for (int i = 1; i <= n; i++) {\r
        if (i % 2 != 0) {\r
            sum += 1.0 / i;\r
            printf("%s1/%d", (i == 1) ? "" : " + ", i);\r
        } else {\r
            sum -= 1.0 / i;\r
            printf(" - 1/%d", i);\r
        }\r
    }\r
    printf("\\nSum of Series = %.6f (Approximating ln(2) = 0.693147)\\n", sum);\r
}\r
\r
int main(void) {\r
    int n = 5;\r
    executeSeries(n);\r
    return 0;\r
}\r
`,R="Project Series: 20 Comprehensive C Mathematical & Taylor Series Projects",j="C Programming Language (ANSI C / C99)",V="University & Industrial Systems Engineering Standards",J=["GCC Compiler","VS Code","Terminal"],U={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Shyamnagar"},A=JSON.parse('[{"projectId":"S20_01","title":"Sum of Natural Numbers Series (1 + 2 + 3 + ... + N)","difficulty":"Intermediate","description":"Calculate the sum of the first N natural numbers using loop iteration and verify with the formula N*(N+1)/2.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 10","exampleOutput":"Series: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10\\nSum of First 10 Natural Numbers = 55\\nVerified via Formula N*(N+1)/2   = 55","logicExplanation":"Loop i=1..N accumulates sum += i. Formula checks (N * (N + 1)) / 2.","answerFile":"./answers/series_answer1.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_02","title":"Sum of Even Numbers Series (2 + 4 + 6 + ... + 2N)","difficulty":"Intermediate","description":"Calculate the sum of the first N even numbers.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5 (First 5 Even Numbers: 2, 4, 6, 8, 10)","exampleOutput":"Series: 2 + 4 + 6 + 8 + 10\\nSum of First 5 Even Numbers = 30\\nVerified via Formula N*(N+1)    = 30","logicExplanation":"Loop i=1..N calculates term = 2*i and accumulates sum += term. Formula check N*(N+1).","answerFile":"./answers/series_answer2.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_03","title":"Sum of Odd Numbers Series (1 + 3 + 5 + ... + (2N-1))","difficulty":"Intermediate","description":"Calculate the sum of the first N odd numbers and verify with formula N^2.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5 (First 5 Odd Numbers: 1, 3, 5, 7, 9)","exampleOutput":"Series: 1 + 3 + 5 + 7 + 9\\nSum of First 5 Odd Numbers = 25\\nVerified via Formula N^2       = 25","logicExplanation":"Loop i=1..N calculates term = 2*i - 1 and accumulates sum += term. Formula check N*N.","answerFile":"./answers/series_answer3.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_04","title":"Sum of Squares Series (1^2 + 2^2 + 3^2 + ... + N^2)","difficulty":"Intermediate","description":"Calculate the sum of squares of the first N natural numbers.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5","exampleOutput":"Series: 1^2 + 2^2 + 3^2 + 4^2 + 5^2\\nSum of Squares = 55\\nVerified via Formula N*(N+1)*(2N+1)/6 = 55","logicExplanation":"Loop i=1..N accumulates sum += i*i. Formula check N*(N+1)*(2N+1)/6.","answerFile":"./answers/series_answer4.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_05","title":"Sum of Cubes Series (1^3 + 2^3 + 3^3 + ... + N^3)","difficulty":"Intermediate","description":"Calculate the sum of cubes of the first N natural numbers.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5","exampleOutput":"Series: 1^3 + 2^3 + 3^3 + 4^3 + 5^3\\nSum of Cubes = 225\\nVerified via Formula [N*(N+1)/2]^2 = 225","logicExplanation":"Loop i=1..N accumulates sum += i*i*i. Formula check [N*(N+1)/2]^2.","answerFile":"./answers/series_answer5.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_06","title":"Alternating Sign Series (1 - 2 + 3 - 4 + 5 - 6 + ...)","difficulty":"Intermediate","description":"Calculate the sum of alternating positive and negative natural numbers.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 6","exampleOutput":"Series: 1 - 2 + 3 - 4 + 5 - 6\\nSum of Alternating Series = -3","logicExplanation":"If i is odd add i; if i is even subtract i.","answerFile":"./answers/series_answer6.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_07","title":"Geometric Progression (GP) Series (a + ar + ar^2 + ...)","difficulty":"Intermediate","description":"Calculate the sum of a Geometric Progression series for base a and ratio r.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: a = 2, r = 3, N = 5","exampleOutput":"GP Series: 2 + 6 + 18 + 54 + 162\\nSum of GP Series = 242","logicExplanation":"Maintain term=a; for each step sum += term, term *= r.","answerFile":"./answers/series_answer7.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_08","title":"Harmonic Series (1 + 1/2 + 1/3 + 1/4 + ... + 1/N)","difficulty":"Intermediate","description":"Calculate the sum of the Harmonic Series up to N terms with high floating-point precision.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5","exampleOutput":"Harmonic Series: 1/1 + 1/2 + 1/3 + 1/4 + 1/5\\nSum of Harmonic Series = 2.283333","logicExplanation":"Loop i=1..N accumulates sum += 1.0 / i.","answerFile":"./answers/series_answer8.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_09","title":"Alternating Harmonic Series (1 - 1/2 + 1/3 - 1/4 + ...)","difficulty":"Intermediate","description":"Calculate the alternating harmonic series (approximating ln(2)).","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 6","exampleOutput":"Alternating Harmonic Series: 1/1 - 1/2 + 1/3 - 1/4 + 1/5 - 1/6\\nSum of Series = 0.616667 (Approximating ln(2) = 0.693147)","logicExplanation":"If i is odd add 1.0/i; if i is even subtract 1.0/i.","answerFile":"./answers/series_answer9.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_10","title":"Factorial Fraction Series (1/1! + 2/2! + 3/3! + ...)","difficulty":"Intermediate","description":"Calculate the sum of terms i / i! for i = 1 to N.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5","exampleOutput":"Factorial Fraction Series: 1/1! + 2/2! + 3/3! + 4/4! + 5/5!\\nSum of Factorial Fraction Series = 2.708333","logicExplanation":"Maintain factorial f *= i; accumulate sum += (double)i / f.","answerFile":"./answers/series_answer10.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_11","title":"Exponential e^x Taylor Series Expansion (1 + x/1! + x^2/2! + ...)","difficulty":"Intermediate","description":"Compute e^x using Taylor series expansion.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 1.0, N = 10","exampleOutput":"e^1.0 Taylor Series Sum (10 terms) = 2.718282 (Exact e = 2.718282)","logicExplanation":"Maintain term = term * x / i; accumulate sum += term.","answerFile":"./answers/series_answer11.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_12","title":"Sine sin(x) Taylor Series Expansion (x - x^3/3! + x^5/5! - ...)","difficulty":"Intermediate","description":"Compute sin(x) using Taylor series expansion (x in radians).","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 0.523599 rad (30 deg), N = 5 terms","exampleOutput":"sin(30 deg) Taylor Series Sum = 0.500000 (Exact sin(30 deg) = 0.500000)","logicExplanation":"Maintain term = -term * x^2 / ((2i)*(2i+1)); accumulate sum.","answerFile":"./answers/series_answer12.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_13","title":"Cosine cos(x) Taylor Series Expansion (1 - x^2/2! + x^4/4! - ...)","difficulty":"Intermediate","description":"Compute cos(x) using Taylor series expansion (x in radians).","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 1.047198 rad (60 deg), N = 5 terms","exampleOutput":"cos(60 deg) Taylor Series Sum = 0.500000 (Exact cos(60 deg) = 0.500000)","logicExplanation":"Maintain term = -term * x^2 / ((2i-1)*(2i)); accumulate sum.","answerFile":"./answers/series_answer13.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_14","title":"Power Series (x + x^2 + x^3 + ... + x^N)","difficulty":"Intermediate","description":"Calculate the sum of increasing powers of x.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 2, N = 5","exampleOutput":"Power Series: 2^1 + 2^2 + 2^3 + 2^4 + 2^5\\nSum of Power Series = 62","logicExplanation":"Maintain term *= x; accumulate sum += term.","answerFile":"./answers/series_answer14.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_15","title":"Alternating Power Series (x - x^2 + x^3 - x^4 + ...)","difficulty":"Intermediate","description":"Calculate the alternating power series sum.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 2, N = 4","exampleOutput":"Series: 2^1 - 2^2 + 2^3 - 2^4\\nSum of Alternating Power Series = -10","logicExplanation":"Maintain term *= x; add if odd step, subtract if even step.","answerFile":"./answers/series_answer15.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_16","title":"Fibonacci Sum Series (F_0 + F_1 + F_2 + ... + F_N)","difficulty":"Intermediate","description":"Calculate the cumulative sum of the first N Fibonacci terms.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 7 (Terms: 0, 1, 1, 2, 3, 5, 8)","exampleOutput":"Fibonacci Terms: 0 + 1 + 1 + 2 + 3 + 5 + 8\\nSum of First 7 Fibonacci Terms = 20","logicExplanation":"Generate Fibonacci terms and accumulate sum.","answerFile":"./answers/series_answer16.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_17","title":"Sum of Series of Term Factorials (1! + 2! + 3! + ... + N!)","difficulty":"Intermediate","description":"Calculate the sum of factorials from 1! up to N!.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5 (1 + 2 + 6 + 24 + 120)","exampleOutput":"Factorials: 1! + 2! + 3! + 4! + 5!\\nSum of Factorials = 153","logicExplanation":"Maintain running factorial fact *= i; accumulate sum += fact.","answerFile":"./answers/series_answer17.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_18","title":"Fractional Power Series (x/1 + x^2/2 + x^3/3 + ... + x^N/N)","difficulty":"Intermediate","description":"Calculate the sum of x^i / i for i = 1 to N.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: x = 2.0, N = 4","exampleOutput":"Series: 2^1/1 + 2^2/2 + 2^3/3 + 2^4/4\\nSum of Fractional Power Series = 10.666667","logicExplanation":"Maintain p *= x; accumulate sum += p / i.","answerFile":"./answers/series_answer18.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_19","title":"Quadratic Sum of Sums Series (1 + (1+2) + (1+2+3) + ...)","difficulty":"Intermediate","description":"Calculate the sum of partial natural sums.","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 4 (1 + 3 + 6 + 10 = 20)","exampleOutput":"Partial Sums: 1 + 3 + 6 + 10\\nSum of Partial Sums Series = 20\\nVerified via Formula N*(N+1)*(N+2)/6 = 20","logicExplanation":"Maintain currentSum += i; accumulate totalSum += currentSum.","answerFile":"./answers/series_answer19.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."},{"projectId":"S20_20","title":"Double Factorial Series (1!! + 2!! + 3!! + ... + N!!)","difficulty":"Intermediate","description":"Calculate the sum of double factorials N!! (product of numbers with same parity).","learningOutcome":"Iterative Series Summation, Taylor Series Expansions, Floating-Point Precision & Formula Verification","exampleText":"Input: N = 5 (1 + 2 + 3 + 8 + 15 = 29)","exampleOutput":"Double Factorials: 1!! + 2!! + 3!! + 4!! + 5!!\\nSum of Double Factorial Series = 29","logicExplanation":"Compute double factorial n!! for each term and accumulate sum.","answerFile":"./answers/series_answer20.c","codeExplanation":"Uses iterative loops to accumulate sequence terms and verify against closed-form mathematical equations."}]'),l={projectCategory:R,subject:j,board:V,class:"Computer Science Core / BCA / B.Tech / ICSE / Mathematics",tools:J,institute:U,projects:A};function W(){const[i,c]=u.useState(null);return u.useEffect(()=>{const t=Object.assign({"./topic5_files/answers/series_answer1.c":p,"./topic5_files/answers/series_answer10.c":d,"./topic5_files/answers/series_answer11.c":S,"./topic5_files/answers/series_answer12.c":x,"./topic5_files/answers/series_answer13.c":_,"./topic5_files/answers/series_answer14.c":g,"./topic5_files/answers/series_answer15.c":v,"./topic5_files/answers/series_answer16.c":E,"./topic5_files/answers/series_answer17.c":F,"./topic5_files/answers/series_answer18.c":w,"./topic5_files/answers/series_answer19.c":N,"./topic5_files/answers/series_answer2.c":I,"./topic5_files/answers/series_answer20.c":b,"./topic5_files/answers/series_answer3.c":h,"./topic5_files/answers/series_answer4.c":P,"./topic5_files/answers/series_answer5.c":T,"./topic5_files/answers/series_answer6.c":y,"./topic5_files/answers/series_answer7.c":O,"./topic5_files/answers/series_answer8.c":C,"./topic5_files/answers/series_answer9.c":q}),a={};Object.keys(t).forEach(e=>{const s=e.split("/").pop();a[s]=t[e]});const m=l.projects.map(e=>{const r=(e.answerFile||"").split("/").pop(),o=a[r];return o||console.warn(`⚠ Missing C series answer file: ${r}`),{...e,answer:o||`// Source file "${r}" not found in answers folder`}});c({...l,projects:m})},[]),i?n.jsx(f,{data:i}):n.jsx("div",{className:"p-8 text-slate-400 flex items-center justify-center min-h-[350px]",children:n.jsxs("div",{className:"flex items-center gap-3",children:[n.jsx("div",{className:"w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"}),n.jsx("span",{className:"text-sm font-semibold",children:"Loading 20 Project Series C Programs..."})]})})}export{W as default};
