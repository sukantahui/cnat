import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-27",i="ICSE Class IX Test Paper 27 — Challenge II: Fall-Through Traces, Scholarship Rules & Magic Number",a="45 Minutes",s=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of these has the highest storage capacity?\n(a) `int`\n(b) `short`\n(c) `long`\n(d) `byte`",answer:"**Correct Answer: (c) `long`**\n\n**Explanation:** `long` uses 64 bits (`8 bytes`), storing integers up to `~9.22 × 10^18`.",hint:"64-bit integer type.",marks:1},{q:"2. What does `Math.floor(4.9) + Math.ceil(4.1)` evaluate to?\n(a) `8.0`\n(b) `9.0`\n(c) `10.0`\n(d) `9`",answer:"**Correct Answer: (b) `9.0`**\n\n**Explanation:** `Math.floor(4.9) = 4.0` and `Math.ceil(4.1) = 5.0`. `4.0 + 5.0 = 9.0`.",hint:"4.0 + 5.0.",marks:1},{q:"3. Which `switch` label executes ONLY if no previous `case` matched (assuming breaks are present)?\n(a) `case 0:`\n(b) `else:`\n(c) `default:`\n(d) `break:`",answer:"**Correct Answer: (c) `default:`**\n\n**Explanation:** `default` catches all non-matching selector values.",hint:"Fallback switch label.",marks:1},{q:"4. What is printed by `int x = 1; for ( ; x < 4; ) x++; System.out.print(x);`?\n(a) `1`\n(b) `3`\n(c) `4`\n(d) Compile error",answer:"**Correct Answer: (c) `4`**\n\n**Explanation:** Initialization and update expressions in a `for` loop may be omitted while keeping semicolons `;`. Loop ends when `x` hits `4`.",hint:"Omitting init/update in for header is legal.",marks:1},{q:"5. Which expression determines if integer `n` is a **3-digit positive integer**?\n(a) `n >= 100 || n <= 999`\n(b) `n >= 100 && n <= 999`\n(c) `n > 99 && n < 10000`\n(d) `n % 100 == 0`",answer:"**Correct Answer: (b) `n >= 100 && n <= 999`**\n\n**Explanation:** Smallest 3-digit positive integer is `100` and largest is `999`.",hint:"Closed interval [100, 999].",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output of this \`switch\` snippet:
\`\`\`java
int k = 1;
switch (k) {
    case 1: k += 2;
    case 3: k *= 2;
    case 5: k -= 1; break;
    default: k = 0;
}
System.out.println(k);
\`\`\``,answer:"**Output:** `5`\n\n**Dry Run:** Matches `case 1`: `k = 1 + 2 = 3`. Falls through `case 3`: `k = 3 * 2 = 6`. Falls through `case 5`: `k = 6 - 1 = 5`, then hits `break`.",hint:"Track fall-through step-by-step down to break.",marks:2},{q:'2. Rewrite using `switch`:\n```java\nif (day == 1) System.out.println("Monday");\nelse if (day == 2) System.out.println("Tuesday");\nelse System.out.println("Other");\n```',answer:'```java\nswitch (day) {\n    case 1: System.out.println("Monday"); break;\n    case 2: System.out.println("Tuesday"); break;\n    default: System.out.println("Other");\n}\n```',hint:"Direct case 1 / case 2 / default.",marks:2},{q:"3. Trace the `while` loop:\n```java\nint n = 98, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\nSystem.out.println(sum);\n```",answer:"**Output:** `17`\n\n**Dry Run:** `8 + 9 = 17`.",hint:"Sum of digits of 98.",marks:2},{q:"4. Correct the logic error in this factorial loop:\n```java\nint n = 5, f = 0;\nfor (int i = 1; i <= n; i++) {\n    f *= i;\n}\n```",answer:"**Error:** `f` is initialized to `0`, so `0 * i` stays `0` forever!\n**Fix:** Initialize `int f = 1;` (multiplicative identity).",hint:"Multiplication accumulator must start at 1.",marks:2},{q:"5. Define **Unicode** in Java and give the byte size of a Java `char`.",answer:"**Unicode:** A standardized 16-bit character encoding supporting characters from virtually all world languages and symbols (`\\u0000` to `\\uFFFF`). A `char` in Java takes **2 bytes (16 bits)**.",hint:"2 bytes / 16 bits.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Magic Number** (repeatedly sum the digits until a single digit remains; if that final digit is `1`, it is Magic! Example: `19 -> 1+9=10 -> 1+0=1` -> Magic!).",answer:`\`\`\`java
import java.util.Scanner;

public class MagicNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int num = n;
        while (num > 9) {
            int sum = 0;
            while (num > 0) {
                sum += num % 10;
                num /= 10;
            }
            num = sum;
        }

        if (num == 1)
            System.out.println(n + " is a Magic Number!");
        else
            System.out.println(n + " is NOT a Magic Number.");
        sc.close();
    }
}
\`\`\``,hint:"Outer loop continues while num > 9; inner loop sums digits.",marks:5},{q:'A university awards scholarships using `marks` (`0–100`) and annual family `income` (`Rs.`):\n- If `marks >= 90` and `income <= 300000`: `"100% Merit-cum-Means Scholarship"`\n- Else if `marks >= 90`: `"50% Merit Scholarship"`\n- Else if `marks >= 75` and `income <= 250000`: `"40% Support Grant"`\n- Else: `"Not Eligible"`\nWrite a Java program with input validation.',answer:`\`\`\`java
import java.util.Scanner;

public class ScholarshipCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter percentage marks (0-100): ");
        double marks = sc.nextDouble();
        System.out.print("Enter annual family income (Rs.): ");
        double income = sc.nextDouble();

        if (marks < 0 || marks > 100 || income < 0) {
            System.out.println("Invalid marks or income entered.");
        } else if (marks >= 90 && income <= 300000) {
            System.out.println("Award: 100% Merit-cum-Means Scholarship");
        } else if (marks >= 90) {
            System.out.println("Award: 50% Merit Scholarship");
        } else if (marks >= 75 && income <= 250000) {
            System.out.println("Award: 40% Support Grant");
        } else {
            System.out.println("Not Eligible");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check strictest condition (marks >= 90 && income <= 300000) first!",marks:5}]}],c={paperId:t,title:i,duration:a,totalMarks:s,prerequisites:r,instructions:o,sections:l};function g(){return n.jsx(e,{paperData:c,paperNumber:27,totalPapers:30})}export{g as default};
