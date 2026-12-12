import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-01",i="ICSE Class IX Test Paper 1 — Fundamentals of Data Types, if-else, switch & Counting Loops",a="45 Minutes",s=25,o="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",r=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:`1. Which primitive data type in Java occupies 2 bytes and stores an unsigned 16-bit Unicode character?
(a) byte
(b) short
(c) char
(d) int`,answer:"**Correct Answer: (c) char**\n\n**Explanation:** In Java, `char` takes 2 bytes (16 bits) and stores unsigned Unicode values from `0` to `65535`. Both `short` (signed, -32768 to 32767) and `char` use 2 bytes, but only `char` is unsigned Unicode.",hint:"Stores Unicode symbols like 'A', '9', '@'.",marks:1},{q:`2. What is the result of the expression \`(double)(5 / 2)\` in Java?
(a) 2.5
(b) 2.0
(c) 2
(d) 3.0`,answer:"**Correct Answer: (b) 2.0**\n\n**Explanation:** Parentheses around `(5 / 2)` execute integer division first (`5 / 2 = 2`), and then `(double)` converts integer `2` to `2.0`.",hint:"Division happens inside the parentheses before the cast.",marks:1},{q:`3. Which keyword exits immediately from a \`switch\` block or enclosing loop?
(a) continue
(b) exit
(c) break
(d) stop`,answer:"**Correct Answer: (c) break**\n\n**Explanation:** `break` terminates the enclosing `switch` statement (preventing fall-through) or exits a `for`/`while`/`do-while` loop immediately.",hint:"Prevents case fall-through.",marks:1},{q:`4. What is the default value of a \`boolean\` instance variable in a Java class?
(a) true
(b) false
(c) 0
(d) null`,answer:"**Correct Answer: (b) false**\n\n**Explanation:** The default value of a `boolean` field is `false`. Note that `0` and `1` are integers in Java and cannot replace booleans.",hint:"Boolean has only two literals: true and false.",marks:1},{q:`5. How many times will the following loop execute?
\`\`\`java
for (int k = 10; k >= 2; k -= 2)
    System.out.print(k + " ");
\`\`\` 
(a) 4 times
(b) 5 times
(c) 6 times
(d) 8 times`,answer:"**Correct Answer: (b) 5 times**\n\n**Explanation:** The values of `k` are `10, 8, 6, 4, 2`. When `k` becomes `0`, `0 >= 2` is false and the loop ends. Total = 5 iterations.",hint:"List values of k starting from 10 decreasing by 2.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 5, b = 3;\nint c = ++a + b++ + a;\nSystem.out.println(a + " " + b + " " + c);\n```',answer:"**Output:** `6 4 15`\n\n**Dry Run:**\n- `++a` increments `a` to `6`, evaluates to `6`.\n- `b++` evaluates to `3`, then `b` becomes `4`.\n- `a` evaluates to `6`.\n- `c = 6 + 3 + 6 = 15`. Final values: `a = 6, b = 4, c = 15`.",hint:"Evaluate left-to-right updating variables immediately.",marks:2},{q:'2. Convert the following `if-else-if` ladder into an equivalent `switch` statement:\n```java\nif (code == 1)\n    System.out.println("Starter");\nelse if (code == 2)\n    System.out.println("Main");\nelse\n    System.out.println("Dessert");\n```',answer:`**Converted \`switch\` Statement:**
\`\`\`java
switch (code) {
    case 1:
        System.out.println("Starter");
        break;
    case 2:
        System.out.println("Main");
        break;
    default:
        System.out.println("Dessert");
}
\`\`\``,hint:"Use case 1, case 2, break statements, and default.",marks:2},{q:`3. Find the output of the following \`for\` loop:
\`\`\`java
int sum = 0;
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0)
        continue;
    sum += i;
}
System.out.println("Sum = " + sum);
\`\`\``,answer:"**Output:** `Sum = 9`\n\n**Dry Run:** Even numbers `2` and `4` trigger `continue` and are skipped. Only odd numbers `1, 3, 5` are added: `1 + 3 + 5 = 9`.",hint:"continue skips adding when i is even.",marks:2},{q:`4. Identify two errors in the code snippet below and rewrite it correctly:
\`\`\`java
double choice = 1.0;
switch (choice) {
    case 1.0: System.out.print("One"); break;
    defult: System.out.print("Other");
}
\`\`\``,answer:'**Errors:**\n1. `double` cannot be used as a `switch` selector (only `byte`, `short`, `int`, `char`, `String` are allowed).\n2. `defult` is misspelled (`default`).\n\n**Corrected Code:**\n```java\nint choice = 1;\nswitch (choice) {\n    case 1: System.out.print("One"); break;\n    default: System.out.print("Other");\n}\n```',hint:"Check switch selector data type and default spelling.",marks:2},{q:"5. Distinguish between implicit type conversion (widening) and explicit type casting (narrowing) with one example each.",answer:"**1. Implicit Conversion (Widening):** Done automatically by the Java compiler when converting a smaller data type to a larger compatible type without data loss. Example: `int x = 15; double y = x;` (`15.0`).\n**2. Explicit Type Casting (Narrowing):** Forced manually by the programmer using `(type)` when converting a larger type to a smaller one; may lose precision. Example: `double d = 9.85; int n = (int) d;` (`9`).",hint:"Widening is automatic (int -> double); narrowing uses (type).",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:`Write a Java program to input an integer \`n\` and print whether it is:
- Positive Even
- Positive Odd
- Negative Even
- Negative Odd
- Zero (using nested \`if-else\`).`,answer:`\`\`\`java
import java.util.Scanner;

public class NumberClassify {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        int n = sc.nextInt();

        if (n == 0) {
            System.out.println("Zero");
        } else if (n > 0) {
            if (n % 2 == 0)
                System.out.println("Positive Even");
            else
                System.out.println("Positive Odd");
        } else {
            if (n % 2 == 0)
                System.out.println("Negative Even");
            else
                System.out.println("Negative Odd");
        }
        sc.close();
    }
}
\`\`\``,hint:"Check n == 0 first, then branch on n > 0 vs else, and check n % 2 == 0 inside.",marks:5},{q:"Write a Java program using a loop to input an integer `N` and find the **sum of its even digits** and **product of its odd digits** separately. (Example: For `2534`, even digits sum = `2 + 4 = 6`, odd digits product = `5 * 3 = 15`).",answer:`\`\`\`java
import java.util.Scanner;

public class DigitEvenOdd {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int evenSum = 0;
        int oddProd = 1;
        boolean hasOdd = false;
        int temp = Math.abs(n);

        while (temp > 0) {
            int d = temp % 10;
            if (d % 2 == 0) {
                evenSum += d;
            } else {
                oddProd *= d;
                hasOdd = true;
            }
            temp /= 10;
        }

        System.out.println("Sum of even digits = " + evenSum);
        System.out.println("Product of odd digits = " + (hasOdd ? oddProd : 0));
        sc.close();
    }
}
\`\`\``,hint:"Extract digits with % 10 and shrink number with /= 10 in a while loop.",marks:5}]}],c={paperId:t,title:i,duration:a,totalMarks:s,prerequisites:o,instructions:r,sections:l};function v(){return n.jsx(e,{paperData:c,paperNumber:1,totalPapers:30})}export{v as default};
