import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-12",s="ICSE Class IX Test Paper 12 — Compound Operators, Library Fine, Unit Converter switch & Perfect Number",i="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is stored in `int x;` after `int x = 10; x *= 2 + 3;`?\n(a) `23`\n(b) `50`\n(c) `26`\n(d) `15`",answer:"**Correct Answer: (b) `50`**\n\n**Explanation:** `x *= 2 + 3` means `x = x * (2 + 3) = 10 * 5 = 50` because compound assignment evaluates the entire right-hand expression first.",hint:"RHS (2 + 3) evaluates before multiplying.",marks:1},{q:"2. Which data type takes exactly `4 bytes` and stores integer values?\n(a) `short`\n(b) `int`\n(c) `long`\n(d) `float`",answer:"**Correct Answer: (b) `int`**\n\n**Explanation:** `int` is a 32-bit (4-byte) signed integer type (`float` is also 4 bytes, but stores floating-point numbers, not integer type).",hint:"32-bit integer.",marks:1},{q:"3. Which statement about `else if` ladder is true?\n(a) Multiple blocks can execute in one pass\n(b) Evaluated top-to-bottom until the first true condition matches\n(c) `else` block is mandatory\n(d) Only integers can be tested",answer:"**Correct Answer: (b) Evaluated top-to-bottom until the first true condition matches**\n\n**Explanation:** Once a condition evaluates to `true`, its block runs and the rest of the ladder is skipped.",hint:"Mutually exclusive top-down evaluation.",marks:1},{q:"4. What is the output of `System.out.println(true ? false : true);`?\n(a) `true`\n(b) `false`\n(c) Compile error\n(d) `1`",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** Since the condition is `true`, the first result branch (`false`) is selected.",hint:"Condition is true -> picks middle expression.",marks:1},{q:"5. In `for (int i = 0; i < 10; i++)`, what is the value of `i` during the last execution inside the body?\n(a) `8`\n(b) `9`\n(c) `10`\n(d) `11`",answer:"**Correct Answer: (b) `9`**\n\n**Explanation:** Condition `i < 10` stops as soon as `i` becomes `10`, so the last body pass runs with `i = 9`.",hint:"Strict inequality < 10.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int n = 5;
switch (n) {
    default: System.out.print("D ");
    case 1:  System.out.print("1 "); break;
    case 2:  System.out.print("2 ");
}
\`\`\``,answer:'**Output:** `D 1 `\n\n**Explanation:** `5` matches neither `case 1` nor `case 2`, so control jumps to `default`, prints `"D "`, falls through (no `break` in `default`) into `case 1` printing `"1 "`, and then breaks.',hint:"Notice default has no break before case 1.",marks:2},{q:'2. Convert the following `do-while` loop to a `for` loop:\n```java\nint x = 3;\ndo {\n    System.out.print(x + " ");\n    x *= 2;\n} while (x <= 24);\n```',answer:'```java\nfor (int x = 3; x <= 24; x *= 2) {\n    System.out.print(x + " ");\n}\n```\n*(Note: Output `3 6 12 24 ` matches because `x <= 24` is initially true.)*',hint:"Initial 3 <= 24 holds, so standard for loop is equivalent.",marks:2},{q:"3. Find the output:\n```java\nint a = 15, b = 4;\nSystem.out.println((double) (a / b));\nSystem.out.println((double) a / b);\n```",answer:"**Output:**\n`3.0`\n`3.75`\n\n**Explanation:** First line divides ints (`3`) then casts (`3.0`). Second casts `a` to `15.0` first, giving `15.0 / 4 = 3.75`.",hint:"Parentheses change cast timing.",marks:2},{q:`4. Trace the loop and state its final sum:
\`\`\`java
int s = 0;
for (int i = 1; i <= 6; i++) {
    if (6 % i == 0)
        s += i;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `12`\n\n**Explanation:** Divisors of `6` are `1, 2, 3, 6`. Sum = `1 + 2 + 3 + 6 = 12`.",hint:"Sums all factors of 6.",marks:2},{q:"5. Explain why `float f = 5.2;` fails to compile in Java and show two ways to fix it.",answer:"**Reason:** Decimal literal `5.2` is `double` (64-bit) by default and cannot be implicitly narrowed to 32-bit `float`.\n**Fixes:** (1) `float f = 5.2f;` or (2) `float f = (float) 5.2;`",hint:"Use f suffix or explicit (float) cast.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:'A library charges late book return fines for `d` late days:\n- First `5` days: `Rs. 1.00 / day`\n- Next `5` days (`6–10`): `Rs. 2.50 / day`\n- Next `10` days (`11–20`): `Rs. 5.00 / day`\n- Above `20` days: `Rs. 10.00 / day` + message `"Membership Suspended"`\nWrite a Java program to input late days `d` and calculate the fine.',answer:`\`\`\`java
import java.util.Scanner;

public class LibraryFine {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of late days: ");
        int d = sc.nextInt();
        double fine = 0.0;

        if (d <= 0) {
            System.out.println("No Fine.");
        } else {
            if (d <= 5) {
                fine = d * 1.0;
            } else if (d <= 10) {
                fine = 5 * 1.0 + (d - 5) * 2.5;
            } else if (d <= 20) {
                fine = 5 * 1.0 + 5 * 2.5 + (d - 10) * 5.0;
            } else {
                fine = 5 * 1.0 + 5 * 2.5 + 10 * 5.0 + (d - 20) * 10.0;
                System.out.println("Notice: Membership Suspended");
            }
            System.out.println("Total Library Fine = Rs. " + fine);
        }
        sc.close();
    }
}
\`\`\``,hint:"Accumulate tier fines step by step across 5, 10, 20 days.",marks:5},{q:"Write a Java program to input a positive integer `n` and check whether it is a **Perfect number** (sum of its proper divisors excluding itself equals `n`, e.g. `6 = 1 + 2 + 3`, `28 = 1 + 2 + 4 + 7 + 14`).",answer:`\`\`\`java
import java.util.Scanner;

public class PerfectNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int sum = 0;
        for (int i = 1; i <= n / 2; i++) {
            if (n % i == 0) {
                sum += i;
            }
        }

        if (n > 0 && sum == n)
            System.out.println(n + " is a Perfect Number.");
        else
            System.out.println(n + " is NOT a Perfect Number.");
        sc.close();
    }
}
\`\`\``,hint:"Proper divisors of n are strictly less than n (up to n/2).",marks:5}]}],u={paperId:e,title:s,duration:i,totalMarks:a,prerequisites:r,instructions:o,sections:l};function h(){return n.jsx(t,{paperData:u,paperNumber:12,totalPapers:30})}export{h as default};
