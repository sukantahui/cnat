import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{Q as n}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const i="ICSE-IX-UTL-07",t="ICSE Class IX Test Paper 7 — Floating Precision vs int Division, Electricity Slabs & Prime Checking",s="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which data type is most appropriate for storing the population of a country (`~1.4 billion`)?\n(a) `byte`\n(b) `short`\n(c) `int` or `long`\n(d) `boolean`",answer:"**Correct Answer: (c) `int` or `long`**\n\n**Explanation:** `int` handles up to ~2.14 billion (`2,147,483,647`), and `long` handles larger populations comfortably (whereas `short` maxes out at `32,767`).",hint:"short holds up to 32,767.",marks:1},{q:"2. What is the output of `System.out.println(7.0 / 2 + 7 / 2);`?\n(a) `7.0`\n(b) `6.5`\n(c) `6`\n(d) `7.5`",answer:"**Correct Answer: (b) `6.5`**\n\n**Explanation:** `7.0 / 2 = 3.5`, and `7 / 2 = 3` (integer division). `3.5 + 3 = 6.5`.",hint:"3.5 + 3.",marks:1},{q:`3. What does \`if (x > 0 && x % 5 == 0)\` check?
(a) x is negative and multiple of 5
(b) x is a positive multiple of 5
(c) x ends in 1
(d) x is either positive or divisible by 5`,answer:"**Correct Answer: (b) x is a positive multiple of 5**\n\n**Explanation:** Both `x > 0` (positive) and `x % 5 == 0` (divisible by 5) must be true.",hint:"Both conditions joined with AND.",marks:1},{q:"4. Which case label is INVALID inside `switch(ch)` where `char ch;`?\n(a) `case 'A':`\n(b) `case 65:`\n(c) `case \"A\":`\n(d) `default:`",answer:'**Correct Answer: (c) `case "A":`**\n\n**Explanation:** `"A"` with double quotes is a `String`, which is incompatible with a `char` selector.',hint:"Single quotes vs double quotes.",marks:1},{q:"5. A loop executes with `i = 1, 3, 5, 7, 9`. Which update expression produces this sequence?\n(a) `i++`\n(b) `i += 2`\n(c) `i *= 2`\n(d) `i -= 2`",answer:"**Correct Answer: (b) `i += 2`**\n\n**Explanation:** Increasing by a constant step of `2` from `1` yields `1, 3, 5, 7, 9`.",hint:"Common difference is 2.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `ans`:\n```java\nint a = 10, b = 5, c = 2;\nboolean ans = (a > b) && (b++ > 5) || (++c == 3);\nSystem.out.println(ans + " b=" + b + " c=" + c);\n```',answer:"**Output:** `true b=6 c=3`\n\n**Explanation:** `a > b` (`10 > 5`) is `true`. Next `b++ > 5` tests `5 > 5` (`false`), then `b` becomes `6`. Left side of `||` (`true && false`) is `false`, so `++c == 3` executes: `c` becomes `3`, `3 == 3` is `true`, final `ans = true`.",hint:"&& binds tighter than ||; trace short-circuit carefully.",marks:2},{q:`2. Rewrite using \`if-else\` statements:
\`\`\`java
switch (day) {
    case 1: case 7:
        System.out.println("Weekend"); break;
    case 2: case 3: case 4: case 5: case 6:
        System.out.println("Weekday"); break;
    default:
        System.out.println("Invalid Day");
}
\`\`\``,answer:`**Equivalent \`if-else-if\`:**
\`\`\`java
if (day == 1 || day == 7) {
    System.out.println("Weekend");
} else if (day >= 2 && day <= 6) {
    System.out.println("Weekday");
} else {
    System.out.println("Invalid Day");
}
\`\`\``,hint:"Stacked cases share the same branch using ||.",marks:2},{q:`3. Trace the output:
\`\`\`java
int n = 12;
for (int i = 1; i <= n; i++) {
    if (n % i == 0)
        System.out.print(i + " ");
}
\`\`\``,answer:"**Output:** `1 2 3 4 6 12 `\n\n**Explanation:** Prints all positive divisors (factors) of `12` in ascending order.",hint:"Check which integers divide 12 evenly.",marks:2},{q:`4. Find the logical error in this Prime-checking snippet and fix it:
\`\`\`java
boolean isPrime = true;
for (int i = 2; i < n; i++) {
    if (n % i == 0) isPrime = false;
    else isPrime = true;
}
\`\`\``,answer:"**Error:** Writing `else isPrime = true;` overwrites earlier divisor discoveries! For example, when `n = 9`, `i = 3` sets `false`, but `i = 4` sets it back to `true`.\n\n**Fix:** Remove the `else isPrime = true;` line (and handle `n <= 1` as `false`). Adding `break;` after `isPrime = false;` also speeds it up.",hint:"Once a divisor is found, it can never become prime again.",marks:2},{q:"5. State the difference in memory size and precision between `float` and `double`.",answer:"**1. `float`:** `4 bytes` (32 bits), single precision (~6–7 significant decimal digits), requires `f` suffix on literals.\n**2. `double`:** `8 bytes` (64 bits), double precision (~15 significant decimal digits), default type for decimal literals in Java.",hint:"32-bit vs 64-bit IEEE 754.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to compute an electricity bill for `u` units consumed based on the following ICSE tariff table:\n- First `100` units: `Rs. 2.00 / unit`\n- Next `200` units (`101–300`): `Rs. 3.50 / unit`\n- Beyond `300` units: `Rs. 5.00 / unit`\nAdd a fixed meter rent of `Rs. 150` to every bill.",answer:`\`\`\`java
import java.util.Scanner;

public class ElectricityBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter electricity units consumed: ");
        int u = sc.nextInt();
        double amt = 0;

        if (u < 0) {
            System.out.println("Invalid units.");
            sc.close();
            return;
        } else if (u <= 100) {
            amt = u * 2.0;
        } else if (u <= 300) {
            amt = 100 * 2.0 + (u - 100) * 3.5;
        } else {
            amt = 100 * 2.0 + 200 * 3.5 + (u - 300) * 5.0;
        }

        double totalBill = amt + 150.0;
        System.out.println("Total Electricity Bill = Rs. " + totalBill);
        sc.close();
    }
}
\`\`\``,hint:"Remember the fixed Rs. 150 meter rent at the end.",marks:5},{q:'Write a Java program to input a positive integer `n` and check whether it is a **Prime number** or a **Composite number** (also handle `n <= 1` as `"Neither Prime nor Composite"`).',answer:`\`\`\`java
import java.util.Scanner;

public class PrimeCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        if (n <= 1) {
            System.out.println(n + " is Neither Prime nor Composite.");
        } else {
            boolean isPrime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime)
                System.out.println(n + " is a Prime number.");
            else
                System.out.println(n + " is a Composite number.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check divisors up to sqrt(n) and break once found.",marks:5}]}],c={paperId:i,title:t,duration:s,totalMarks:a,prerequisites:r,instructions:o,sections:l};function b(){return e.jsx(n,{paperData:c,paperNumber:7,totalPapers:30})}export{b as default};
