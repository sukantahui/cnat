import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-21",i="ICSE Class IX Test Paper 21 — Pre-Term Revision I: Data Types, Menu Geometry & Alternating Series",s="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which conversion may result in loss of precision?\n(a) `byte` to `int`\n(b) `int` to `double`\n(c) `double` to `int`\n(d) `short` to `long`",answer:"**Correct Answer: (c) `double` to `int`**\n\n**Explanation:** Narrowing from `double` to `int` drops the fractional part and may overflow if outside `int` range.",hint:"Floating-point -> integer truncates decimals.",marks:1},{q:"2. What is the result of `System.out.println(9 / 2 * 2.0);`?\n(a) `9.0`\n(b) `8.0`\n(c) `8`\n(d) `4.5`",answer:"**Correct Answer: (b) `8.0`**\n\n**Explanation:** Left-to-right: `9 / 2 = 4` (both `int`), then `4 * 2.0 = 8.0`.",hint:"9 / 2 evaluates as integer division first.",marks:1},{q:"3. Which statement allows multi-way branching ONLY on equality against discrete constants?\n(a) `else-if` ladder\n(b) `switch`\n(c) `while`\n(d) Nested `if`",answer:"**Correct Answer: (b) `switch`**\n\n**Explanation:** `switch` tests exact equality with compile-time constants (`int`, `char`, `byte`, `short`, `String`).",hint:"Discrete case constants.",marks:1},{q:'4. What will `int a = 3, b = 3; if (a++ == 3 && ++b == 4) System.out.print("OK");` do?\n(a) Prints `OK`\n(b) Prints nothing\n(c) Compile error\n(d) Infinite loop',answer:"**Correct Answer: (a) Prints `OK`**\n\n**Explanation:** `a++ == 3` tests `3 == 3` (`true`), then `a=4`; `++b == 4` increments `b` to `4` and tests `4 == 4` (`true`).",hint:"Both comparisons succeed.",marks:1},{q:"5. How many times does `for (int i = 1; i <= 1; i++)` execute?\n(a) `0`\n(b) `1`\n(c) `2`\n(d) Infinite",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** `1 <= 1` is `true`; after one pass `i` becomes `2` and `2 <= 1` is `false`.",hint:"Single pass at i = 1.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint x = 12, y = 5;\nSystem.out.println((x % y) + " " + (y % x));\n```',answer:"**Output:** `2 5`\n\n**Explanation:** `12 % 5 = 2` and `5 % 12 = 5`.",hint:"5 divided by 12 leaves remainder 5.",marks:2},{q:`2. Convert the \`switch\` block into an \`else-if\` ladder:
\`\`\`java
switch (code) {
    case 'R': msg = "Stop"; break;
    case 'Y': msg = "Ready"; break;
    case 'G': msg = "Go"; break;
    default:  msg = "Signal Fault";
}
\`\`\``,answer:`\`\`\`java
if (code == 'R') msg = "Stop";
else if (code == 'Y') msg = "Ready";
else if (code == 'G') msg = "Go";
else msg = "Signal Fault";
\`\`\``,hint:"Traffic light rule conversion.",marks:2},{q:`3. Trace the output:
\`\`\`java
int p = 2;
for (int i = 1; i <= 4; i++) {
    System.out.print(p + " ");
    p = p * 2 + 1;
}
\`\`\``,answer:"**Output:** `2 5 11 23 `\n\n**Dry Run:** `2` -> `2*2+1=5` -> `5*2+1=11` -> `11*2+1=23`.",hint:"Next value = double + 1.",marks:2},{q:`4. Find why this code does not compile:
\`\`\`java
final int X = 10;
int n = 10;
switch (n) {
    case X: System.out.print("Ten"); break;
    case 10: System.out.print("Also Ten");
}
\`\`\``,answer:"**Error:** Compilation fails with **`duplicate case label`** because `final int X = 10` is a compile-time constant `10`, colliding with `case 10:`.",hint:"X and 10 represent the same constant value.",marks:2},{q:"5. State two advantages of using `switch` over a long `else-if` ladder when testing a single variable against integer/char constants.",answer:`**1. Readability:** Cleaner, structured layout when checking many discrete constant values.
**2. Performance / Clarity:** Avoids repeating the variable comparison in every branch and allows controlled fall-through for shared cases.`,hint:"Cleaner syntax + shared case grouping.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a **menu-driven** Java program using `switch` to find the **perimeter/circumference** of a:\n1. Circle (`2 * Math.PI * r`)\n2. Rectangle (`2 * (length + breadth)`)\n3. Equilateral Triangle (`3 * side`)\nRepeat the menu until the user selects Option `4` (Exit) using a `do-while` loop!",answer:`\`\`\`java
import java.util.Scanner;

public class PerimeterMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int ch;
        do {
            System.out.println("\\n1. Circle  2. Rectangle  3. Equilateral Triangle  4. Exit");
            System.out.print("Enter choice: ");
            ch = sc.nextInt();
            switch (ch) {
                case 1:
                    System.out.print("Enter radius: ");
                    double r = sc.nextDouble();
                    System.out.println("Circumference = " + (2 * Math.PI * r));
                    break;
                case 2:
                    System.out.print("Enter length & breadth: ");
                    double l = sc.nextDouble(), b = sc.nextDouble();
                    System.out.println("Perimeter = " + (2 * (l + b)));
                    break;
                case 3:
                    System.out.print("Enter side: ");
                    double s = sc.nextDouble();
                    System.out.println("Perimeter = " + (3 * s));
                    break;
                case 4:
                    System.out.println("Exiting...");
                    break;
                default:
                    System.out.println("Invalid Option!");
            }
        } while (ch != 4);
        sc.close();
    }
}
\`\`\``,hint:"Wrap the switch inside do { ... } while (ch != 4);.",marks:5},{q:"Write a Java program to input `x` and `n` and compute the sum of the power series:\n`S = x/1 - x²/2 + x³/3 - x⁴/4 + ... ± xⁿ/n` using a loop.",answer:`\`\`\`java
import java.util.Scanner;

public class AltPowerSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter x and n: ");
        double x = sc.nextDouble();
        int n = sc.nextInt();

        double sum = 0.0, num = 1.0;
        for (int i = 1; i <= n; i++) {
            num *= x;
            if (i % 2 == 1)
                sum += num / i;
            else
                sum -= num / i;
        }
        System.out.println("Series Sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Accumulate x^i incrementally with num *= x inside the loop.",marks:5}]}],c={paperId:t,title:i,duration:s,totalMarks:a,prerequisites:r,instructions:o,sections:l};function b(){return n.jsx(e,{paperData:c,paperNumber:21,totalPapers:30})}export{b as default};
