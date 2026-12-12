import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-15",i="ICSE Class IX Test Paper 15 — Overflow Wrap-Around, Insurance Premium, Shape Switch & HCF/LCM Loops",r="45 Minutes",s=25,a="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is printed by `byte b = (byte) 128; System.out.println(b);`?\n(a) `128`\n(b) `0`\n(c) `-128`\n(d) `-127`",answer:"**Correct Answer: (c) `-128`**\n\n**Explanation:** Explicit casting wraps `128` (`127 + 1`) around 8-bit 2's complement minimum `-128`.",hint:"127 + 1 wraps to minimum byte value.",marks:1},{q:"2. Which data type occupies the smallest memory size in Java?\n(a) `boolean` / `byte` (`byte` = 1 byte)\n(b) `char`\n(c) `short`\n(d) `float`",answer:"**Correct Answer: (a) `byte` (`1 byte`)**\n\n**Explanation:** `byte` uses 8 bits (1 byte); `char` and `short` take 2 bytes; `float` takes 4 bytes.",hint:"8-bit type.",marks:1},{q:"3. Which keyword skips only ONE cycle of a loop?\n(a) `break`\n(b) `continue`\n(c) `return`\n(d) `default`",answer:"**Correct Answer: (b) `continue`**\n\n**Explanation:** `continue` skips the rest of the current iteration and continues the loop.",hint:"Continues with next pass.",marks:1},{q:"4. What is the result of `15 / 4.0`?\n(a) `3`\n(b) `3.0`\n(c) `3.75`\n(d) `4.0`",answer:"**Correct Answer: (c) `3.75`**\n\n**Explanation:** Because `4.0` is `double`, `15` promotes to `15.0`, yielding `3.75`.",hint:"Mixed int / double gives double.",marks:1},{q:"5. If a `while (true)` loop has no `break` inside it, how many times will it run?\n(a) `0`\n(b) `1`\n(c) `65535`\n(d) Infinitely (until stopped)",answer:"**Correct Answer: (d) Infinitely (until stopped)**\n\n**Explanation:** Constant `true` never becomes `false`.",hint:"Loop condition never turns false.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate step by step (`int a = 2, b = 5, c = 3;`):\n```java\nint r = a++ + ++b * c--;\n```",answer:"**Answer:** `r = 20` (with `a = 3, b = 6, c = 2`)\n\n**Dry Run:** `a++` yields `2` (`a=3`). `++b` yields `6` (`b=6`). `c--` yields `3` (`c=2`). Multiplication runs before addition: `6 * 3 = 18`, `2 + 18 = 20`.",hint:"2 + (6 * 3).",marks:2},{q:"2. Write a `do-while` loop to validate user input so it keeps prompting until the user enters a mark between `0` and `100` inclusive.",answer:'```java\nint marks;\ndo {\n    System.out.print("Enter marks (0-100): ");\n    marks = sc.nextInt();\n} while (marks < 0 || marks > 100);\n```',hint:"Repeat while input is outside [0, 100].",marks:2},{q:`3. Predict the output:
\`\`\`java
int x = 18, y = 24;
while (x != y) {
    if (x > y) x -= y;
    else y -= x;
}
System.out.println(x);
\`\`\``,answer:"**Output:** `6`\n\n**Dry Run:** Subtraction Euclidean algorithm for HCF/GCD: `(18,24) -> (18,6) -> (12,6) -> (6,6)`. Prints `6`.",hint:"HCF(18, 24).",marks:2},{q:'4. Find the syntax error in:\n```java\nswitch ("OK") {\n    case 1: System.out.println("Done"); break;\n}\n```',answer:'**Error:** Type mismatch (`int` case `1` cannot be matched against a `String` selector `"OK"`).\n**Fix:** Either use `case "OK":` or switch on an `int` expression.',hint:"Selector type must match case label types.",marks:2},{q:"5. State why `System.exit(0)` or `return` differs from `break` inside a menu-driven loop.",answer:"**Difference:** `break` exits **only** the innermost loop or `switch`, allowing code after it in `main()` to run. `return` exits the current method (`main`), and `System.exit(0)` immediately terminates the entire JVM.",hint:"Scope of exit: loop vs method vs JVM.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input two positive integers `a` and `b` and find BOTH their **HCF (GCD)** and **LCM** using a loop.",answer:`\`\`\`java
import java.util.Scanner;

public class HcfLcmLoop {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two positive integers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();

        int x = a, y = b;
        while (y != 0) {
            int rem = x % y;
            x = y;
            y = rem;
        }
        int hcf = x;
        long lcm = ((long) a * b) / hcf;

        System.out.println("HCF = " + hcf);
        System.out.println("LCM = " + lcm);
        sc.close();
    }
}
\`\`\``,hint:"Compute HCF via remainder loop, then LCM = (a * b) / HCF.",marks:5},{q:"An insurance firm calculates yearly vehicle policy premium based on `type` (`1` = 2-Wheeler, `2` = Car) and engine `cc`:\n- For **2-Wheeler**: `cc <= 150` -> `Rs. 1200`; `cc > 150` -> `Rs. 2200`\n- For **Car**: `cc <= 1200` -> `Rs. 5500`; `cc > 1200` -> `Rs. 8500`\nWrite a Java program using `switch` + nested `if-else` to compute the premium.",answer:`\`\`\`java
import java.util.Scanner;

public class VehicleInsurance {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Two-Wheeler  2. Car");
        System.out.print("Enter vehicle type (1 or 2): ");
        int type = sc.nextInt();
        System.out.print("Enter engine CC: ");
        int cc = sc.nextInt();

        double premium = 0;
        switch (type) {
            case 1:
                premium = (cc <= 150) ? 1200 : 2200;
                System.out.println("Two-Wheeler Premium = Rs. " + premium);
                break;
            case 2:
                premium = (cc <= 1200) ? 5500 : 8500;
                System.out.println("Car Premium = Rs. " + premium);
                break;
            default:
                System.out.println("Invalid vehicle type.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Combine outer switch(type) with inner if/ternary on cc.",marks:5}]}],l={paperId:t,title:i,duration:r,totalMarks:s,prerequisites:a,instructions:o,sections:c};function d(){return n.jsx(e,{paperData:l,paperNumber:15,totalPapers:30})}export{d as default};
