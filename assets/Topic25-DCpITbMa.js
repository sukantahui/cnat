import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-26",i="ICSE Class IX Test Paper 26 — Challenge I: Precision Tracing, Utility Bill & Decimal-to-Binary Loop",r="45 Minutes",a=25,s="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the result of `5 / 2.0 + 5 / 2`?\n(a) `5.0`\n(b) `4.5`\n(c) `4`\n(d) `5`",answer:"**Correct Answer: (b) `4.5`**\n\n**Explanation:** `2.5 + 2 = 4.5`.",hint:"2.5 + 2.",marks:1},{q:"2. Which loop header below runs **zero** times?\n(a) `for (int i = 0; i <= 0; i++)`\n(b) `for (int i = 5; i < 5; i++)`\n(c) `do { } while (false);`\n(d) `while (true)`",answer:"**Correct Answer: (b) `for (int i = 5; i < 5; i++)`**\n\n**Explanation:** `5 < 5` is `false` on initial check; `do-while` runs once; `0 <= 0` runs once.",hint:"Check condition 5 < 5.",marks:1},{q:"3. Which statement skips printing when `i == 5` inside a `for` loop?\n(a) `break;`\n(b) `continue;`\n(c) `default;`\n(d) `exit;`",answer:"**Correct Answer: (b) `continue;`**\n\n**Explanation:** Skips the rest of pass `i == 5` and proceeds to `i == 6`.",hint:"Skips single iteration.",marks:1},{q:"4. What is `boolean res = ('B' > 'A') && (10 != 10);`?\n(a) `true`\n(b) `false`\n(c) `1`\n(d) Compile error",answer:"**Correct Answer: (b) `false`**\n\n**Explanation:** `true && false` evaluates to `false`.",hint:"10 != 10 is false.",marks:1},{q:"5. Which data type is used for `sc.next().charAt(0)` return value?\n(a) `String`\n(b) `char`\n(c) `byte`\n(d) `int`",answer:"**Correct Answer: (b) `char`**\n\n**Explanation:** `charAt(0)` returns the single `char` at index 0.",hint:"Returns a single character.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Evaluate `r` step by step (`int p = 6, q = 3;`):\n```java\nint r = --p / 2 + q++ * 4;\nSystem.out.println(r + " " + p + " " + q);\n```',answer:"**Output:** `14 5 4`\n\n**Dry Run:** `--p` sets `p=5`; `5 / 2 = 2` (int division). `q++` returns `3` (`q=4`), `3 * 4 = 12`. Total `2 + 12 = 14`.",hint:"5 / 2 evaluates to 2 (integer division).",marks:2},{q:'2. Convert the following `while` loop into a `for` loop:\n```java\nint c = 97;\nwhile (c <= 100) {\n    System.out.print((char) c + " ");\n    c++;\n}\n```',answer:'```java\nfor (int c = 97; c <= 100; c++) {\n    System.out.print((char) c + " ");\n}\n```\n*(Prints: `a b c d `)*',hint:"ASCII 97..100 prints a b c d.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, y = 1;
while (x < 4) {
    y = y * x;
    x++;
}
System.out.println(x + " " + y);
\`\`\``,answer:"**Output:** `4 6`\n\n**Dry Run:** `x=1 -> y=1`; `x=2 -> y=2`; `x=3 -> y=6`, then `x` becomes `4` (`4 < 4` false).",hint:"Computes 3! = 6, stopping when x reaches 4.",marks:2},{q:"4. Find why `if (a == 1 || 2)` fails in Java and fix it.",answer:"**Error:** `2` is an `int`, not a `boolean`, so `|| 2` causes a type mismatch compile error.\n**Fix:** Repeat variable comparison: `if (a == 1 || a == 2)`.",hint:"Each side of || must be a boolean expression.",marks:2},{q:"5. Differentiate between **implicit casting** and **explicit casting** using `char` and `int`.",answer:"**Implicit (`char -> int`):** `int code = 'Z';` (`90`, no cast needed).\n**Explicit (`int -> char`):** `char ch = (char) 90;` (`'Z'`, `(char)` cast required because `int` is wider than `char`).",hint:"char fits in int, int may not fit in char.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive decimal integer `n` and display its **Binary equivalent** using a `while` loop (without using `Integer.toBinaryString()`). Also count the number of `1`-bits in it.",answer:`\`\`\`java
import java.util.Scanner;

public class DecimalToBinary {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer: ");
        int n = sc.nextInt();

        if (n == 0) {
            System.out.println("Binary = 0, Count of 1-bits = 0");
        } else {
            int temp = n, ones = 0;
            String bin = "";
            while (temp > 0) {
                int bit = temp % 2;
                if (bit == 1) ones++;
                bin = bit + bin;
                temp /= 2;
            }
            System.out.println("Binary of " + n + " = " + bin);
            System.out.println("Number of 1-bits = " + ones);
        }
        sc.close();
    }
}
\`\`\``,hint:"Prepend temp % 2 before existing binary string and divide temp by 2.",marks:5},{q:"A water supply board bills monthly usage `litres` (`if-else-if`):\n- First `5000` litres: `Rs. 150` (fixed)\n- Next `5000` litres (`5001–10000`): `Rs. 0.05 / litre` extra\n- Above `10000` litres: `Rs. 0.08 / litre` extra\nAdd `5%` municipal surcharge if bill exceeds `Rs. 500`. Write the complete Java program.",answer:`\`\`\`java
import java.util.Scanner;

public class WaterBoardBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter water consumed (litres): ");
        int l = sc.nextInt();

        double bill;
        if (l <= 5000) {
            bill = 150.0;
        } else if (l <= 10000) {
            bill = 150.0 + (l - 5000) * 0.05;
        } else {
            bill = 150.0 + (5000 * 0.05) + (l - 10000) * 0.08;
        }

        if (bill > 500.0) {
            bill += bill * 0.05;
        }
        System.out.println("Total Water Bill = Rs. " + bill);
        sc.close();
    }
}
\`\`\``,hint:"Check > 500 surcharge AFTER computing tiered usage bill.",marks:5}]}],c={paperId:t,title:i,duration:r,totalMarks:a,prerequisites:s,instructions:o,sections:l};function d(){return n.jsx(e,{paperData:c,paperNumber:26,totalPapers:30})}export{d as default};
