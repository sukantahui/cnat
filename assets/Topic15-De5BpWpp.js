import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-16",i="ICSE Class IX Test Paper 16 — Semicolon Traps, Nested if Grading & Special (Krishnamurthy) Number",a="45 Minutes",r=25,s="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:'1. What is printed by:\n```java\nint x = 5;\nif (x > 10);\n    System.out.println("Yes");\n``` \n(a) Nothing prints\n(b) `Yes`\n(c) Syntax error\n(d) `false`',answer:'**Correct Answer: (b) `Yes`**\n\n**Explanation:** The semicolon `;` immediately after `if (x > 10)` terminates an empty `if` body. Therefore `System.out.println("Yes");` executes unconditionally!',hint:"Notice the semicolon right after if(x > 10)!",marks:1},{q:"2. Which data type takes `8 bytes` and stores integer numbers?\n(a) `int`\n(b) `double`\n(c) `long`\n(d) `float`",answer:"**Correct Answer: (c) `long`**\n\n**Explanation:** `long` is a 64-bit (`8`-byte) integer type.",hint:"8-byte integer type.",marks:1},{q:"3. What is the result of `!(5 > 3 || 2 > 10)`?\n(a) `true`\n(b) `false`\n(c) `0`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `5 > 3 || 2 > 10` is `true`; `!true` evaluates to `false`.",hint:"Negation of true.",marks:1},{q:"4. What is printed by `System.out.println(100 / 25 * 2);`?\n(a) `2`\n(b) `8`\n(c) `50`\n(d) `4`",answer:"**Correct Answer: (b) `8`**\n\n**Explanation:** `/` and `*` share precedence and evaluate left-to-right: `(100 / 25) * 2 = 4 * 2 = 8`.",hint:"Left-to-right associativity.",marks:1},{q:"5. How many times does `continue;` inside a `for` loop skip the loop update (`i++`)?\n(a) Always skips `i++`\n(b) Never skips `i++`\n(c) Skips `i++` on even numbers\n(d) Causes infinite loop always",answer:"**Correct Answer: (b) Never skips `i++`**\n\n**Explanation:** In a `for` loop, `continue` jumps straight to the **update expression (`i++`)** before re-testing the condition.",hint:"for loops run update before next condition test.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int a = 1, b = 1;
for (int i = 1; i <= 4; i++) {
    if (i == 3) continue;
    a += i;
    b *= i;
}
System.out.println(a + " " + b);
\`\`\``,answer:"**Output:** `8 8`\n\n**Dry Run:**\n- `i=1`: `a = 1 + 1 = 2`, `b = 1 * 1 = 1`\n- `i=2`: `a = 2 + 2 = 4`, `b = 1 * 2 = 2`\n- `i=3`: skipped (`continue`)\n- `i=4`: `a = 4 + 4 = 8`, `b = 2 * 4 = 8`.\nFinal output: `8 8`.",hint:"Check i=1, 2, 4 starting from a=1, b=1.",marks:2},{q:"2. Write a ternary expression to find the smallest of three integers `a`, `b`, and `c` into `int min`.",answer:"```java\nint min = (a < b) ? ((a < c) ? a : c) : ((b < c) ? b : c);\n```",hint:"Nested ternary comparing a<b, then comparing winner against c.",marks:2},{q:`3. Trace the \`while\` loop carefully:
\`\`\`java
int i = 1;
while (i <= 10) {
    if (i % 4 == 0) {
        i++;
        continue;
    }
    System.out.print(i + " ");
    i += 2;
}
\`\`\``,answer:"**Output:** `1 3 5 7 9 `\n\n**Explanation:** Since `i` starts at `1` and increments by `2`, `i` only takes odd values `1, 3, 5, 7, 9`, so `i % 4 == 0` never triggers!",hint:"Odd integers are never divisible by 4.",marks:2},{q:"4. Find the output:\n```java\ndouble x = 25;\nint y = (int) Math.sqrt(x) + 1;\nSystem.out.println(y * y);\n```",answer:"**Output:** `36`\n\n**Explanation:** `Math.sqrt(25)` is `5.0`, `(int)` gives `5`, `y = 5 + 1 = 6`, `6 * 6 = 36`.",hint:"y = 6.",marks:2},{q:"5. Write the difference between `entry-controlled` and `exit-controlled` loops with one Java keyword each.",answer:"**1. Entry-Controlled (`for`, `while`):** Tests the condition *before* entering the body. If initially false, runs `0` times.\n**2. Exit-Controlled (`do-while`):** Executes the body *at least once*, then tests the condition at the bottom.",hint:"0+ executions vs 1+ executions.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Special (Krishnamurthy / Strong) Number** (sum of factorials of its digits equals `n`, e.g., `145 = 1! + 4! + 5! = 1 + 24 + 120 = 145`).",answer:`\`\`\`java
import java.util.Scanner;

public class SpecialNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sumFact = 0;
        while (temp > 0) {
            int d = temp % 10;
            int fact = 1;
            for (int i = 1; i <= d; i++) {
                fact *= i;
            }
            sumFact += fact;
            temp /= 10;
        }

        if (n > 0 && sumFact == n)
            System.out.println(n + " is a Special (Krishnamurthy) Number.");
        else
            System.out.println(n + " is NOT a Special Number.");
        sc.close();
    }
}
\`\`\``,hint:"Extract each digit d and compute d! with an inner for loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to display:\n- Choice `1`: All even numbers from `2` to `50` and their sum\n- Choice `2`: Multiplication table of a user-entered integer `n` (`n × 1` to `n × 10`)",answer:`\`\`\`java
import java.util.Scanner;

public class LoopSwitchMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Even numbers (2..50) & sum");
        System.out.println("2. Multiplication table of N");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                int sum = 0;
                for (int i = 2; i <= 50; i += 2) {
                    System.out.print(i + " ");
                    sum += i;
                }
                System.out.println("\\nSum = " + sum);
                break;
            case 2:
                System.out.print("Enter integer N: ");
                int n = sc.nextInt();
                for (int i = 1; i <= 10; i++) {
                    System.out.println(n + " x " + i + " = " + (n * i));
                }
                break;
            default:
                System.out.println("Invalid Choice");
        }
        sc.close();
    }
}
\`\`\``,hint:"Place dedicated for loop logic inside case 1 and case 2.",marks:5}]}],l={paperId:e,title:i,duration:a,totalMarks:r,prerequisites:s,instructions:o,sections:c};function y(){return n.jsx(t,{paperData:l,paperNumber:16,totalPapers:30})}export{y as default};
