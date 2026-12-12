import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-03",i="ICSE Class IX Test Paper 3 — Operators Precedence, Ternary vs if, Menu switch & while Loops",a="45 Minutes",r=25,s="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which of the following is NOT a valid Java identifier?\n(a) `_totalMarks`\n(b) `$amount`\n(c) `2ndValue`\n(d) `value_2`",answer:"**Correct Answer: (c) `2ndValue`**\n\n**Explanation:** Java identifiers cannot begin with a digit (`0-9`). Only letters, `_`, and `$` are valid starting characters.",hint:"Identifiers cannot start with a number.",marks:1},{q:'2. What will `System.out.println(10 + 20 + "Java" + 10 + 20);` print?\n(a) `30Java30`\n(b) `30Java1020`\n(c) `1020Java1020`\n(d) `1020Java30`',answer:'**Correct Answer: (b) `30Java1020`**\n\n**Explanation:** `+` evaluates left-to-right. `10 + 20` adds numerically (`30`), `"30" + "Java"` concatenates (`"30Java"`), and subsequent `+ 10` and `+ 20` perform string concatenation.',hint:"Addition happens before the string, concatenation after it.",marks:1},{q:"3. Which statement in Java can replace a simple `if-else` returning a value?\n(a) switch statement\n(b) ternary operator `? :`\n(c) break statement\n(d) continue statement",answer:"**Correct Answer: (b) ternary operator `? :`**\n\n**Explanation:** `(condition) ? expr1 : expr2` returns a value directly based on a boolean condition.",hint:"It takes three operands.",marks:1},{q:"4. What happens if `break` is omitted in a `switch` case?\n(a) Compile-time error\n(b) Program crashes\n(c) Execution falls through into subsequent cases\n(d) Switch exits automatically",answer:"**Correct Answer: (c) Execution falls through into subsequent cases**\n\n**Explanation:** Without `break`, once a case matches, execution continues straight into the statements of the next cases until a `break` or end of `switch` is reached.",hint:"Known as fall-through.",marks:1},{q:`5. What is the output of \`int x = 1; while (x > 5) { x++; } System.out.println(x);\`?
(a) 0
(b) 1
(c) 5
(d) 6`,answer:"**Correct Answer: (b) 1**\n\n**Explanation:** Since `1 > 5` is false initially, the `while` loop executes zero times, leaving `x` unchanged at `1`.",hint:"while is entry-controlled.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Evaluate `res` step by step:\n```java\nint a = 8, b = 3;\nint res = a / b * b + a % b;\nSystem.out.println(res);\n```",answer:"**Output:** `8`\n\n**Explanation:**\n- `8 / 3 = 2` (integer division)\n- `2 * 3 = 6`\n- `8 % 3 = 2`\n- `res = 6 + 2 = 8`. (Satisfies Euclid's division identity: `quotient * divisor + remainder = dividend`).",hint:"/, *, and % have higher precedence than +.",marks:2},{q:"2. Rewrite using an `if-else` statement:\n```java\ndouble discount = (bill >= 5000) ? bill * 0.15 : bill * 0.05;\n```",answer:"**`if-else` Equivalent:**\n```java\ndouble discount;\nif (bill >= 5000) {\n    discount = bill * 0.15;\n} else {\n    discount = bill * 0.05;\n}\n```",hint:"Declare discount before the if-else block.",marks:2},{q:`3. Trace the output of the loop:
\`\`\`java
int n = 456, s = 0;
while (n > 0) {
    s = s * 10 + (n % 10);
    n /= 10;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `654`\n\n**Dry Run:**\n- Pass 1: `s = 0*10 + 6 = 6`, `n = 45`\n- Pass 2: `s = 6*10 + 5 = 65`, `n = 4`\n- Pass 3: `s = 65*10 + 4 = 654`, `n = 0`. Stops.",hint:"Reverses the digits of n.",marks:2},{q:'4. Find the error in the loop and correct it:\n```java\nfor (int i = 1; i <= 5; i++);\n{\n    System.out.println("Hello");\n}\n```',answer:'**Error:** Logical error — trailing semicolon `;` immediately after `for (...)` creates an empty loop body running 5 times, so `"Hello"` prints only **once** instead of 5 times.\n\n**Fix:** Remove the semicolon after `i++)`.',hint:"Check the punctuation at the end of the for header.",marks:2},{q:"5. Differentiate between `/` and `%` operators in Java with an example using negative or positive integers.",answer:"**1. `/` (Division):** Gives the quotient (`17 / 5 = 3`). If operands are doubles, gives fractional quotient (`17.0 / 5 = 3.4`).\n**2. `%` (Modulus):** Gives the remainder (`17 % 5 = 2`, `-17 % 5 = -2`). Sign matches the dividend.",hint:"Quotient vs Remainder.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:`Write a **menu-driven** Java program using \`switch\` to accept two numbers and perform:
1. Addition
2. Subtraction
3. Multiplication
4. Integer Remainder (handle divisor = 0 safely)
Display \`"Invalid Choice"\` for any other option.`,answer:`\`\`\`java
import java.util.Scanner;

public class MenuCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Add  2. Subtract  3. Multiply  4. Remainder");
        System.out.print("Enter your choice (1-4): ");
        int ch = sc.nextInt();

        System.out.print("Enter two integers: ");
        int a = sc.nextInt();
        int b = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.println("Sum = " + (a + b));
                break;
            case 2:
                System.out.println("Difference = " + (a - b));
                break;
            case 3:
                System.out.println("Product = " + (a * b));
                break;
            case 4:
                if (b != 0)
                    System.out.println("Remainder = " + (a % b));
                else
                    System.out.println("Error: Division by zero not allowed.");
                break;
            default:
                System.out.println("Invalid Choice");
        }
        sc.close();
    }
}
\`\`\``,hint:"Read choice and two ints, then switch(ch) with break on each case.",marks:5},{q:"Write a Java program to input a positive integer and check whether it is a **Palindrome number** (reads the same forwards and backwards, e.g., `1221`, `353`).",answer:`\`\`\`java
import java.util.Scanner;

public class PalindromeNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int num = sc.nextInt();

        int temp = num;
        int rev = 0;

        while (temp > 0) {
            int d = temp % 10;
            rev = rev * 10 + d;
            temp /= 10;
        }

        if (rev == num)
            System.out.println(num + " is a Palindrome number.");
        else
            System.out.println(num + " is NOT a Palindrome number.");
        sc.close();
    }
}
\`\`\``,hint:"Preserve original num in temp before reversing digits.",marks:5}]}],l={paperId:t,title:i,duration:a,totalMarks:r,prerequisites:s,instructions:o,sections:c};function v(){return n.jsx(e,{paperData:l,paperNumber:3,totalPapers:30})}export{v as default};
