import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-18",i="ICSE Class IX Test Paper 18 — Postfix Assignment Nuances, Movie Ticket Slabs & Pronic Number",o="45 Minutes",s=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",a=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the output of `int x = 5; x = x++; System.out.println(x);`?\n(a) `6`\n(b) `5`\n(c) `7`\n(d) Compile error",answer:"**Correct Answer: (b) `5`**\n\n**Explanation:** `x++` saves old value `5`, increments `x` to `6`, and then assignment `x = ...` overwrites `x` back with `5`!",hint:"Classic Java postfix self-assignment trap.",marks:1},{q:"2. Which type can store `3.141592653589793` without losing 15 digits of precision?\n(a) `float`\n(b) `int`\n(c) `double`\n(d) `long`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** `double` provides ~15 decimal digits of precision (`float` provides ~7).",hint:"64-bit floating point.",marks:1},{q:"3. Which keyword jumps back to the condition check of a `while` loop?\n(a) `break`\n(b) `continue`\n(c) `switch`\n(d) `goto`",answer:"**Correct Answer: (b) `continue`**\n\n**Explanation:** `continue` immediately jumps to the `while` condition check (or `for` update).",hint:"Also watch for infinite loops if update was placed after continue!",marks:1},{q:"4. What is the output of `System.out.println('A' == 65);`?\n(a) `false`\n(b) `true`\n(c) `65`\n(d) Compile error",answer:"**Correct Answer: (b) `true`**\n\n**Explanation:** Java promotes `char 'A'` to `int` (`65`), and `65 == 65` evaluates to `true`.",hint:"Char widens to ASCII int during comparison.",marks:1},{q:"5. What will `for (int i = 5; i >= 1; i--) System.out.print(i);` print?\n(a) `12345`\n(b) `5432`\n(c) `54321`\n(d) `543210`",answer:"**Correct Answer: (c) `54321`**\n\n**Explanation:** Counts backwards from `5` down to `1` inclusive.",hint:"Condition is i >= 1.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int a = 10;
if (a > 5)
    if (a < 8)
        System.out.print("X");
    else
        System.out.print("Y");
else
    System.out.print("Z");
\`\`\``,answer:'**Output:** `Y`\n\n**Explanation:** `10 > 5` is `true`, enters outer `if`. Inner `10 < 8` is `false`, so inner `else` prints `"Y"`.',hint:"Both if statements have matching else clauses.",marks:2},{q:"2. Rewrite the `for` loop as a `do-while` loop:\n```java\nfor (int k = 10; k <= 30; k += 10) {\n    System.out.println(k);\n}\n```",answer:"```java\nint k = 10;\ndo {\n    System.out.println(k);\n    k += 10;\n} while (k <= 30);\n```",hint:"10 <= 30 holds on start, so do-while matches.",marks:2},{q:`3. Find the output of:
\`\`\`java
int sum = 0;
for (int i = 1; i <= 4; i++) {
    sum += (i * (i + 1));
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `40`\n\n**Dry Run:** `1*2 + 2*3 + 3*4 + 4*5 = 2 + 6 + 12 + 20 = 40`.",hint:"2 + 6 + 12 + 20.",marks:2},{q:`4. Correct the two errors in this snippet:
\`\`\`java
int grade = 2;
switch (grade) {
    case 1: System.out.println("Gold"); break
    case 2: System.out.println("Silver"); break;
    default System.out.println("Bronze");
}
\`\`\``,answer:"**Errors & Fixes:**\n1. Missing semicolon after `break` in `case 1` -> `break;`.\n2. Missing colon after `default` -> `default:`.",hint:"Check punctuation on break and default.",marks:2},{q:"5. Define **type coercion** and contrast it briefly with explicit type casting.",answer:"**Type Coercion (Implicit Promotion):** Automatic conversion by Java during mixed-mode arithmetic or assignment from narrower to wider type (e.g., `int + double -> double`).\n**Explicit Casting:** Manual `(targetType)` syntax written by the programmer to convert incompatible or narrower types (e.g., `(int) 4.9`).",hint:"Automatic promotion vs programmer-specified (type).",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to check whether a given integer `n` is a **Pronic Number** (product of two consecutive integers: `n = k * (k + 1)`, e.g., `6 = 2 * 3`, `12 = 3 * 4`, `42 = 6 * 7`).",answer:`\`\`\`java
import java.util.Scanner;

public class PronicNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer: ");
        int n = sc.nextInt();

        boolean isPronic = false;
        for (int k = 0; k * (k + 1) <= n; k++) {
            if (k * (k + 1) == n) {
                isPronic = true;
                System.out.println(n + " = " + k + " * " + (k + 1) + " (Pronic Number)");
                break;
            }
        }

        if (!isPronic)
            System.out.println(n + " is NOT a Pronic Number.");
        sc.close();
    }
}
\`\`\``,hint:"Loop k from 0 upward until k*(k+1) > n.",marks:5},{q:"A multiplex sells movie tickets at base price `Rs. 250` per ticket (`qty` tickets). Discounts apply on total bill before tax:\n- `1–2` tickets: `0%` discount\n- `3–5` tickets: `10%` discount\n- `6` or more tickets: `20%` discount\nThen add `18% GST` on the discounted amount. Write a Java program to input `qty` and display ticket total, discount, GST, and final amount.",answer:`\`\`\`java
import java.util.Scanner;

public class MovieTickets {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of tickets: ");
        int qty = sc.nextInt();

        if (qty <= 0) {
            System.out.println("Invalid ticket quantity.");
            sc.close();
            return;
        }

        double baseTotal = qty * 250.0;
        double discRate = (qty >= 6) ? 0.20 : (qty >= 3) ? 0.10 : 0.0;
        double discount = baseTotal * discRate;
        double afterDisc = baseTotal - discount;
        double gst = afterDisc * 0.18;
        double net = afterDisc + gst;

        System.out.println("Base Amount = Rs. " + baseTotal);
        System.out.println("Discount = Rs. " + discount);
        System.out.println("GST (18%) = Rs. " + gst);
        System.out.println("Final Payable = Rs. " + net);
        sc.close();
    }
}
\`\`\``,hint:"Compute GST on the discounted price, not base price.",marks:5}]}],u={paperId:e,title:i,duration:o,totalMarks:s,prerequisites:r,instructions:a,sections:c};function k(){return n.jsx(t,{paperData:u,paperNumber:18,totalPapers:30})}export{k as default};
