import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-09",a="ICSE Class IX Test Paper 9 — Escape Sequences, Income/Bonus Slabs, Grade switch & Digit Loops",i="45 Minutes",s=25,o="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",r=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:'1. What is printed by `System.out.println("C:\\\\Java\\\\Code");`?\n(a) `C:\\\\Java\\\\Code`\n(b) `C:\\Java\\Code`\n(c) `C:/Java/Code`\n(d) Compile error',answer:"**Correct Answer: (b) `C:\\Java\\Code`**\n\n**Explanation:** Each `\\\\` escape sequence produces one literal backslash `\\` in the output.",hint:"\\\\ escapes to a single \\.",marks:1},{q:"2. Which primitive type cannot store negative numbers?\n(a) `byte`\n(b) `short`\n(c) `char`\n(d) `int`",answer:"**Correct Answer: (c) `char`**\n\n**Explanation:** `char` is the ONLY unsigned numeric primitive type in Java (`0` to `65535`).",hint:"Unicode code points are always >= 0.",marks:1},{q:"3. What does `(marks >= 90) ? 'A' : (marks >= 75) ? 'B' : 'C'` return if `marks = 75`?\n(a) `A`\n(b) `B`\n(c) `C`\n(d) `75`",answer:"**Correct Answer: (b) `B`**\n\n**Explanation:** `75 >= 90` is false; `75 >= 75` is true, so `'B'` is returned.",hint:"Note the >= operator.",marks:1},{q:"4. What is `int x = (int) 9.99 + (int) 1.99;`?\n(a) `11`\n(b) `12`\n(c) `10`\n(d) `11.98`",answer:"**Correct Answer: (c) `10`**\n\n**Explanation:** Casting to `(int)` truncates decimals (does NOT round): `9 + 1 = 10`.",hint:"Type cast truncates fractional part.",marks:1},{q:"5. If a `for` loop has no condition (`for(int i=1; ; i++)`) and no `break`, what occurs?\n(a) Syntax error\n(b) Runs 0 times\n(c) Runs once\n(d) Infinite loop",answer:"**Correct Answer: (d) Infinite loop**\n\n**Explanation:** An omitted condition in a `for` loop defaults to `true`, producing an infinite loop unless stopped via `break` or `return`.",hint:"Empty condition = true.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `x` and `y`:\n```java\nint x = 20;\nint y = (x++ > 20) ? 100 : 200;\nSystem.out.println(x + " " + y);\n```',answer:"**Output:** `21 200`\n\n**Explanation:** Postfix `x++` returns `20` for comparison (`20 > 20` is `false`), then increments `x` to `21`. Hence `y = 200`.",hint:"Compare 20 > 20 before x increments.",marks:2},{q:"2. Convert this `switch` into an `if-else-if` ladder:\n```java\nswitch (rating) {\n    case 5: bonus = 5000; break;\n    case 4: bonus = 3000; break;\n    case 3: bonus = 1500; break;\n    default: bonus = 0;\n}\n```",answer:`\`\`\`java
if (rating == 5) {
    bonus = 5000;
} else if (rating == 4) {
    bonus = 3000;
} else if (rating == 3) {
    bonus = 1500;
} else {
    bonus = 0;
}
\`\`\``,hint:"Direct equality checks with if / else if.",marks:2},{q:`3. Trace the output of:
\`\`\`java
int count = 0;
for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0 || i % 5 == 0)
        count++;
}
System.out.println(count);
\`\`\``,answer:"**Output:** `7`\n\n**Explanation:** Numbers in `1..15` divisible by `3` or `5` are: `3, 5, 6, 9, 10, 12, 15` -> total `7` values.",hint:"Count multiples of 3 or 5 up to 15 (do not double count 15!).",marks:2},{q:"4. Find why this `do-while` loop never terminates for `n = 10` and fix it:\n```java\nint n = 10;\ndo {\n    System.out.println(n);\n} while (n > 0);\n```",answer:"**Reason:** Loop variable `n` is never modified inside the loop body, so `10 > 0` remains `true` forever (infinite loop).\n**Fix:** Add `n--;` (or decrement step) inside the loop body.",hint:"Check loop update variable.",marks:2},{q:"5. Define a **constant** (`final` variable) in Java and write a declaration for gravitational acceleration `G = 9.8`.",answer:"**Definition:** A constant is a variable whose value cannot be changed after initialization, declared with the `final` keyword.\n**Example:** `final double G = 9.8;`",hint:"Use final keyword.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"An IT firm awards annual employee bonus using salary `sal` and years of service `yrs`:\n- If `yrs >= 10`: `20%` of salary\n- If `5 <= yrs < 10`: `12%` of salary\n- If `2 <= yrs < 5`: `7%` of salary\n- Otherwise (`yrs < 2`): `Rs. 1000` flat joining bonus\nWrite a Java program to input salary and years, then print bonus and total payout.",answer:`\`\`\`java
import java.util.Scanner;

public class EmployeeBonus {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter annual salary (Rs.): ");
        double sal = sc.nextDouble();
        System.out.print("Enter years of service: ");
        int yrs = sc.nextInt();

        double bonus;
        if (yrs >= 10) {
            bonus = sal * 0.20;
        } else if (yrs >= 5) {
            bonus = sal * 0.12;
        } else if (yrs >= 2) {
            bonus = sal * 0.07;
        } else {
            bonus = 1000.0;
        }

        System.out.println("Bonus = Rs. " + bonus);
        System.out.println("Total Payout = Rs. " + (sal + bonus));
        sc.close();
    }
}
\`\`\``,hint:"Check highest slab (>= 10) first in the else-if ladder.",marks:5},{q:"Write a Java program using a `while` loop to input an integer and count its **total number of digits** as well as the **largest single digit** present in it. (Example: `58291` -> `Digits = 5`, `Max digit = 9`).",answer:`\`\`\`java
import java.util.Scanner;

public class DigitCountAndMax {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        int n = sc.nextInt();
        int temp = Math.abs(n);

        int count = 0, maxDigit = 0;
        if (temp == 0) {
            count = 1;
            maxDigit = 0;
        } else {
            while (temp > 0) {
                int d = temp % 10;
                count++;
                if (d > maxDigit) {
                    maxDigit = d;
                }
                temp /= 10;
            }
        }

        System.out.println("Total Digits = " + count);
        System.out.println("Largest Digit = " + maxDigit);
        sc.close();
    }
}
\`\`\``,hint:"Handle 0 as 1 digit cleanly, then loop with % 10 and /= 10.",marks:5}]}],c={paperId:e,title:a,duration:i,totalMarks:s,prerequisites:o,instructions:r,sections:l};function f(){return n.jsx(t,{paperData:c,paperNumber:9,totalPapers:30})}export{f as default};
