import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-28",i="ICSE Class IX Test Paper 28 — Challenge III: Ternary Chains, Loop Jumps, Courier switch & Prime Factors",r="45 Minutes",a=25,s="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of the following stores the largest decimal precision?\n(a) `float`\n(b) `long`\n(c) `double`\n(d) `short`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** `double` offers ~15–16 decimal digits of precision.",hint:"64-bit IEEE 754.",marks:1},{q:"2. What is the output of `System.out.println(2 + 3 * 4 / 2 - 1);`?\n(a) `9`\n(b) `7`\n(c) `5`\n(d) `1`",answer:"**Correct Answer: (b) `7`**\n\n**Explanation:** `3 * 4 = 12`, `12 / 2 = 6`, `2 + 6 - 1 = 7`.",hint:"2 + 6 - 1.",marks:1},{q:"3. Which statement is INVALID inside a `switch (char ch)` block?\n(a) `case 'x':`\n(b) `case 120:`\n(c) `case ch == 'x':`\n(d) `default:`",answer:"**Correct Answer: (c) `case ch == 'x':`**\n\n**Explanation:** `case` labels take constant values, never boolean expressions.",hint:"Boolean condition is invalid in a char case label.",marks:1},{q:"4. What is printed by:\n```java\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) break;\n    System.out.print(i);\n}\n``` \n(a) `135`\n(b) `1`\n(c) `12`\n(d) `24`",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** Prints `1`; on `i = 2`, `2 % 2 == 0` triggers `break` and exits immediately.",hint:"break exits at i = 2.",marks:1},{q:"5. If `int a = 5;`, what does `System.out.print(a == 5);` display?\n(a) `5`\n(b) `1`\n(c) `true`\n(d) `a == 5`",answer:"**Correct Answer: (c) `true`**\n\n**Explanation:** Equality check evaluates to boolean `true`.",hint:"Boolean literal.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Predict the output:\n```java\nint a = 1, b = 2, c = 3;\nint r = (a > b) ? a : ((b > c) ? b : c);\nSystem.out.println(r);\n```",answer:"**Output:** `3`\n\n**Explanation:** `1 > 2` false -> evaluates `2 > 3` (false) -> selects `c = 3` (largest of 3 numbers).",hint:"Finds maximum of a, b, c.",marks:2},{q:'2. Convert the `while` loop into a `do-while` loop:\n```java\nint i = 2;\nwhile (i <= 8) {\n    System.out.print(i + " ");\n    i += 2;\n}\n```',answer:'```java\nint i = 2;\ndo {\n    System.out.print(i + " ");\n    i += 2;\n} while (i <= 8);\n```',hint:"Prints 2 4 6 8.",marks:2},{q:`3. Trace the output:
\`\`\`java
int count = 0;
for (int i = 10; i <= 30; i += 5) {
    if (i == 20) continue;
    count += i;
}
System.out.println(count);
\`\`\``,answer:"**Output:** `80`\n\n**Dry Run:** `10 + 15 + (skip 20) + 25 + 30 = 80`.",hint:"10 + 15 + 25 + 30.",marks:2},{q:`4. Spot the bug in:
\`\`\`java
char ch = 'a';
if (ch >= 'A' || ch <= 'Z') {
    System.out.println("Uppercase!");
}
\`\`\``,answer:"**Bug:** Using `||` instead of `&&` makes `(ch >= 'A' || ch <= 'Z')` true for EVERY character (since `'a' >= 'A'` is `true`!).\n**Fix:** Change `||` to `&&`: `if (ch >= 'A' && ch <= 'Z')`.",hint:"Ranges require &&, not ||.",marks:2},{q:"5. List the four integer primitive types in Java in increasing order of bit size.",answer:"**Order:** `byte` (8 bits / 1 byte) → `short` (16 bits / 2 bytes) → `int` (32 bits / 4 bytes) → `long` (64 bits / 8 bytes).",hint:"1, 2, 4, 8 bytes.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` (`n > 1`) and print all its **prime factors** using a `for` / `while` loop. (Example: `36` -> `2 2 3 3` or unique factors `2 3` — clearly print repeated prime factorization `2 × 2 × 3 × 3`).",answer:`\`\`\`java
import java.util.Scanner;

public class PrimeFactors {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer (> 1): ");
        int n = sc.nextInt();

        if (n <= 1) {
            System.out.println("No prime factors.");
        } else {
            int temp = n;
            System.out.print("Prime factors of " + n + ": ");
            for (int d = 2; d <= temp; d++) {
                while (temp % d == 0) {
                    System.out.print(d + " ");
                    temp /= d;
                }
            }
            System.out.println();
        }
        sc.close();
    }
}
\`\`\``,hint:"Divide out each factor d completely with while (temp % d == 0).",marks:5},{q:"An international shipping app prices deliveries using region code (`1` = Asia `Rs. 400/kg`, `2` = Europe `Rs. 750/kg`, `3` = Americas `Rs. 900/kg`) and parcel weight `w` (`kg`). If `w > 10 kg`, apply a `12%` bulk freight discount. Write a Java program using `switch` + `if`.",answer:`\`\`\`java
import java.util.Scanner;

public class InternationalCourier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Regions: 1. Asia  2. Europe  3. Americas");
        System.out.print("Enter region code: ");
        int region = sc.nextInt();
        System.out.print("Enter parcel weight (kg): ");
        double w = sc.nextDouble();

        double rate;
        switch (region) {
            case 1: rate = 400.0; break;
            case 2: rate = 750.0; break;
            case 3: rate = 900.0; break;
            default:
                System.out.println("Invalid region code.");
                sc.close();
                return;
        }

        double total = w * rate;
        if (w > 10.0) {
            total *= 0.88;
            System.out.println("12% Bulk Freight Discount applied!");
        }
        System.out.println("Total Shipping Charge = Rs. " + total);
        sc.close();
    }
}
\`\`\``,hint:"Use switch for rate per kg, then check w > 10 for 12% discount.",marks:5}]}],l={paperId:e,title:i,duration:r,totalMarks:a,prerequisites:s,instructions:o,sections:c};function b(){return n.jsx(t,{paperData:l,paperNumber:28,totalPapers:30})}export{b as default};
