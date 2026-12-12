import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-05",i="ICSE Class IX Test Paper 5 — Unary ++/--, Dangling else, break/continue & Digit Loops",a="45 Minutes",s=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of these is a reference (non-primitive) data type in Java?\n(a) `double`\n(b) `boolean`\n(c) `String`\n(d) `char`",answer:"**Correct Answer: (c) `String`**\n\n**Explanation:** `String` is a class in `java.lang`, making it a non-primitive / reference type. The 8 primitive types are `byte, short, int, long, float, double, char, boolean`.",hint:"Starts with a capital letter (it is a class).",marks:1},{q:"2. What is the result of `boolean b = (5 > 3) && (10 < 5);`?\n(a) `true`\n(b) `false`\n(c) `1`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `5 > 3` is `true`, `10 < 5` is `false`. Logical AND (`true && false`) evaluates to `false`.",hint:"&& requires both sides to be true.",marks:1},{q:"3. Which keyword skips the remaining statements of the current loop iteration and proceeds to the next iteration?\n(a) `break`\n(b) `return`\n(c) `continue`\n(d) `skip`",answer:"**Correct Answer: (c) `continue`**\n\n**Explanation:** `continue` skips the rest of the current loop pass and jumps to the loop update/condition step.",hint:"Jumps to next iteration without exiting loop.",marks:1},{q:`4. What is the size of \`double\` in Java?
(a) 2 bytes
(b) 4 bytes
(c) 8 bytes
(d) 16 bytes`,answer:"**Correct Answer: (c) 8 bytes**\n\n**Explanation:** `float` uses 4 bytes (32-bit IEEE 754) while `double` uses 8 bytes (64-bit IEEE 754).",hint:"Double precision = 64 bits.",marks:1},{q:`5. How many times will \`"ICSE"\` be printed?
\`\`\`java
int i = 5;
while (i <= 10) {
    if (i == 8) break;
    System.out.println("ICSE");
    i++;
}
\`\`\` 
(a) 2 times
(b) 3 times
(c) 4 times
(d) 6 times`,answer:"**Correct Answer: (b) 3 times**\n\n**Explanation:** Prints for `i = 5, 6, 7`. When `i` becomes `8`, `break` immediately terminates the loop before printing.",hint:"Count i values before i == 8.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `k` step by step:\n```java\nint m = 7, n = 2;\nint k = m++ * --n + m % 3;\nSystem.out.println("k=" + k + ", m=" + m + ", n=" + n);\n```',answer:"**Output:** `k=9, m=8, n=1`\n\n**Dry Run:**\n- `m++` gives `7`, `m` becomes `8`.\n- `--n` decrements `n` to `1`, gives `1`.\n- `7 * 1 = 7`.\n- `m % 3 = 8 % 3 = 2`.\n- `k = 7 + 2 = 9`.",hint:"7 * 1 + 8 % 3.",marks:2},{q:`2. Rewrite the following \`switch\` block using \`else-if\` statements:
\`\`\`java
switch (dir) {
    case 'N': System.out.println("North"); break;
    case 'S': System.out.println("South"); break;
    default:  System.out.println("East/West");
}
\`\`\``,answer:`**Equivalent \`else-if\` Ladder:**
\`\`\`java
if (dir == 'N') {
    System.out.println("North");
} else if (dir == 'S') {
    System.out.println("South");
} else {
    System.out.println("East/West");
}
\`\`\``,hint:"Match each case using ==.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, y = 10;
while (x < y) {
    System.out.print(x + ":" + y + " ");
    x += 2;
    y -= 2;
}
\`\`\``,answer:"**Output:** `1:10 3:8 5:6 `\n\n**Dry Run:**\n- Pass 1 (`1<10`): prints `1:10 `, `x=3, y=8`\n- Pass 2 (`3<8`): prints `3:8 `, `x=5, y=6`\n- Pass 3 (`5<6`): prints `5:6 `, `x=7, y=4` -> `7<4` false.",hint:"x increases by 2, y decreases by 2 each step.",marks:2},{q:"4. What is the difference between `=` and `==` in Java? Give an example where using `=` inside `if(...)` fails to compile.",answer:"**Difference:** `=` is the **assignment operator** (`a = 5;`), whereas `==` is the **equality comparison operator** returning `boolean` (`a == 5`).\n**Compile Error Example:** `if (a = 5)` fails to compile when `a` is an `int`, because `a = 5` evaluates to an `int` (not `boolean`) whereas `if` requires a `boolean` condition.",hint:"if conditions in Java strictly require boolean values.",marks:2},{q:"5. Write a single Java statement using the ternary operator to compute `absDiff` as the positive difference `|p - q|` between two integers `p` and `q`.",answer:"```java\nint absDiff = (p >= q) ? (p - q) : (q - p);\n```",hint:"Subtract smaller from larger.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input three sides `a, b, c` of a triangle, verify whether they form a **valid triangle**, and if valid, classify it as **Equilateral**, **Isosceles**, or **Scalene**.",answer:`\`\`\`java
import java.util.Scanner;

public class TriangleCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three sides a, b, c: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();

        if (a > 0 && b > 0 && c > 0 && (a + b > c) && (b + c > a) && (a + c > b)) {
            if (a == b && b == c) {
                System.out.println("Equilateral Triangle");
            } else if (a == b || b == c || a == c) {
                System.out.println("Isosceles Triangle");
            } else {
                System.out.println("Scalene Triangle");
            }
        } else {
            System.out.println("Invalid Triangle");
        }
        sc.close();
    }
}
\`\`\``,hint:"Triangle Inequality: sum of any two sides > third side.",marks:5},{q:"Write a Java program to input a non-negative integer `N` (`0 <= N <= 20`) and display its **factorial** (`N!`) using a `for` loop, handling negative inputs safely with an `if` statement.",answer:`\`\`\`java
import java.util.Scanner;

public class FactorialProgram {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer N (<= 20): ");
        int n = sc.nextInt();

        if (n < 0) {
            System.out.println("Factorial is undefined for negative numbers.");
        } else {
            long fact = 1L;
            for (int i = 1; i <= n; i++) {
                fact *= i;
            }
            System.out.println(n + "! = " + fact);
        }
        sc.close();
    }
}
\`\`\``,hint:"Initialize long fact = 1L and multiply by i from 1 to n.",marks:5}]}],c={paperId:t,title:i,duration:a,totalMarks:s,prerequisites:r,instructions:o,sections:l};function f(){return n.jsx(e,{paperData:c,paperNumber:5,totalPapers:30})}export{f as default};
