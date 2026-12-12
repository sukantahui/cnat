import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-11",s="ICSE Class IX Test Paper 11 — Default Values, Discount Slabs, Banking Menu switch & Alternating Series",a="45 Minutes",i=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the default value of a `double` instance variable in Java?\n(a) `0`\n(b) `0.0d`\n(c) `0.0f`\n(d) `null`",answer:"**Correct Answer: (b) `0.0d`**\n\n**Explanation:** Instance fields of type `double` initialize automatically to `0.0d` (`0.0`).",hint:"Floating-point default is 0.0.",marks:1},{q:"2. Which operator exhibits **right-to-left** associativity in Java?\n(a) `+`\n(b) `==`\n(c) `=` and `?:`\n(d) `*`",answer:"**Correct Answer: (c) `=` and `?:`**\n\n**Explanation:** Assignment (`=`, `+=`, etc.) and ternary (`?:`) associate right-to-left (`a = b = 5;` assigns `5` to `b`, then to `a`).",hint:"Chained assignment evaluates right to left.",marks:1},{q:"3. What is printed by `System.out.println('Z' - 'A');`?\n(a) `25`\n(b) `26`\n(c) `Z-A`\n(d) Error",answer:"**Correct Answer: (a) `25`**\n\n**Explanation:** ASCII of `'Z'` is `90` and `'A'` is `65`. Subtracting gives integer `90 - 65 = 25`.",hint:"char subtraction yields int difference.",marks:1},{q:"4. What is the effect of two identical `case 5:` labels in a `switch` block?\n(a) Executes only the first\n(b) Executes both\n(c) Compile-time error (`duplicate case label`)\n(d) Runtime warning",answer:"**Correct Answer: (c) Compile-time error (`duplicate case label`)**\n\n**Explanation:** Every `case` constant inside the same `switch` block must be unique.",hint:"Java requires distinct case constants.",marks:1},{q:"5. How many times does `do { x++; } while (x < 0);` execute if initially `x = 10`?\n(a) 0\n(b) 1\n(c) 10\n(d) Infinite",answer:"**Correct Answer: (b) 1**\n\n**Explanation:** `do-while` runs once first (`x` becomes `11`), then checks `11 < 0` (`false`) and stops.",hint:"Body runs before condition check.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Trace the output:
\`\`\`java
int i = 1, prod = 1;
while (i <= 5) {
    if (i % 2 != 0) prod *= i;
    i++;
}
System.out.println(prod);
\`\`\``,answer:"**Output:** `15`\n\n**Dry Run:** Multiplies odd values in `1..5`: `1 * 3 * 5 = 15`.",hint:"Product of odd integers 1, 3, 5.",marks:2},{q:"2. Rewrite this `if-else-if` chain using `switch`:\n```java\nif (op == '+') res = a + b;\nelse if (op == '-') res = a - b;\nelse res = 0;\n```",answer:"```java\nswitch (op) {\n    case '+': res = a + b; break;\n    case '-': res = a - b; break;\n    default:  res = 0;\n}\n```",hint:"Switch directly on char op.",marks:2},{q:"3. Evaluate `k` for `int m = 3, n = 4;`:\n```java\nint k = ++m * n-- - m--;\n```",answer:"**Answer:** `k = 12` (final `m = 3, n = 3`)\n\n**Dry Run:** `++m` makes `m=4` (`4`), `n--` uses `4` (`n=3`), `4 * 4 = 16`, `m--` uses `4` (`m=3`). Result: `16 - 4 = 12`.",hint:"4 * 4 - 4.",marks:2},{q:"4. Correct the code intended to print multiples of `4` from `4` to `20`:\n```java\nint x = 4;\nwhile (x >= 20) {\n    System.out.println(x);\n    x += 4;\n}\n```",answer:"**Error:** Condition `x >= 20` is false at `x = 4`, so loop runs `0` times.\n**Fix:** Change `while (x >= 20)` to `while (x <= 20)`.",hint:"Check relational operator direction.",marks:2},{q:"5. State two rules that every `case` expression in a Java `switch` must satisfy.",answer:"**Rules for `case` values:**\n1. Must be a **compile-time constant** (literal or `final` constant variable — not a non-final runtime variable).\n2. Must be **unique** within the same `switch` block (no duplicates) and type-compatible with the selector.",hint:"Constants + uniqueness.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"A shopkeeper gives festival discounts based on purchase amount `amt`:\n- Up to `Rs. 2000`: `5%` discount\n- `Rs. 2001` to `Rs. 5000`: `15%` discount\n- `Rs. 5001` to `Rs. 10000`: `25%` discount\n- Above `Rs. 10000`: `35%` discount plus a flat cashback of `Rs. 500`\nWrite a Java program to input `amt` and print discount, net payable amount, and gift message.",answer:`\`\`\`java
import java.util.Scanner;

public class FestivalDiscount {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter purchase amount (Rs.): ");
        double amt = sc.nextDouble();
        double disc = 0, cashback = 0;

        if (amt <= 0) {
            System.out.println("Invalid purchase amount.");
            sc.close();
            return;
        } else if (amt <= 2000) {
            disc = amt * 0.05;
        } else if (amt <= 5000) {
            disc = amt * 0.15;
        } else if (amt <= 10000) {
            disc = amt * 0.25;
        } else {
            disc = amt * 0.35;
            cashback = 500;
        }

        double netPay = amt - disc - cashback;
        System.out.println("Discount = Rs. " + disc);
        if (cashback > 0) System.out.println("Bonus Cashback = Rs. " + cashback);
        System.out.println("Net Payable = Rs. " + netPay);
        sc.close();
    }
}
\`\`\``,hint:"Compute rate on total purchase amt per slab.",marks:5},{q:"Write a Java program to compute and display the sum of the alternating series up to `n` terms:\n`S = 1 - 2 + 3 - 4 + 5 - ... ± n` using a `for` loop.",answer:`\`\`\`java
import java.util.Scanner;

public class AlternatingSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms n: ");
        int n = sc.nextInt();

        int sum = 0;
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 1)
                sum += i;
            else
                sum -= i;
        }

        System.out.println("Sum of series = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Add odd terms, subtract even terms.",marks:5}]}],l={paperId:e,title:s,duration:a,totalMarks:i,prerequisites:r,instructions:o,sections:c};function b(){return n.jsx(t,{paperData:l,paperNumber:11,totalPapers:30})}export{b as default};
