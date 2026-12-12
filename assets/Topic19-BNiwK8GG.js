import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-20",i="ICSE Class IX Test Paper 20 — Entry vs Exit Loop Contrast, BMI Slabs & Composite/Fibonacci Mix",r="45 Minutes",a=25,s="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the result of `(int) (Math.random() * 6) + 1`?\n(a) Always `6`\n(b) A random integer from `1` to `6`\n(c) A random double `0.0` to `6.0`\n(d) A random integer from `0` to `5`",answer:"**Correct Answer: (b) A random integer from `1` to `6`**\n\n**Explanation:** `Math.random()` returns `[0.0, 1.0)`. Multiplying by `6` gives `[0.0, 6.0)`, `(int)` yields `{0,1,2,3,4,5}`, and `+ 1` shifts to `{1,2,3,4,5,6}` (a fair die roll).",hint:"Common ICSE Math.random() die expression.",marks:1},{q:"2. Which literal is of type `char`?\n(a) `\"c\"`\n(b) `'c'`\n(c) `c`\n(d) `'abc'`",answer:"**Correct Answer: (b) `'c'`**\n\n**Explanation:** A single character inside single quotes (`'...`) denotes a `char`. Double quotes denote `String`.",hint:"Single quotes with exactly one character.",marks:1},{q:"3. Which operator combines two conditions so the result is true if AT LEAST ONE is true?\n(a) `&&`\n(b) `||`\n(c) `!=`\n(d) `==`",answer:"**Correct Answer: (b) `||`**\n\n**Explanation:** Logical OR `||` is true whenever either or both operands are `true`.",hint:"Logical OR.",marks:1},{q:'4. What is printed by `int n = 10; System.out.println(++n + " " + n++);`?\n(a) `10 11`\n(b) `11 11`\n(c) `11 12`\n(d) `12 12`',answer:"**Correct Answer: (b) `11 11`**\n\n**Explanation:** `++n` increments `n` to `11` and yields `11`. Then `n++` yields `11` and increments `n` afterwards to `12`.",hint:"Left-to-right operand evaluation.",marks:1},{q:"5. Which loop guarantees it will NOT run at all if its condition is false initially?\n(a) `while`\n(b) `do-while`\n(c) Both `while` and `do-while`\n(d) Neither",answer:"**Correct Answer: (a) `while`**\n\n**Explanation:** `while` (like `for`) checks the condition at entry before the first pass.",hint:"Entry-controlled.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 3;
switch (x * 2) {
    case 4: System.out.print("Four "); break;
    case 6: System.out.print("Six ");
    case 8: System.out.print("Eight "); break;
    default: System.out.print("Def");
}
\`\`\``,answer:'**Output:** `Six Eight `\n\n**Explanation:** `3 * 2 = 6` matches `case 6`, prints `"Six "`, lacks `break` so falls into `case 8` printing `"Eight "`, then stops.',hint:"6 matches case 6 and falls through to case 8.",marks:2},{q:"2. Rewrite using `for` loop:\n```java\nint s = 0, i = 2;\nwhile (i <= 10) {\n    s += i;\n    i += 2;\n}\n```",answer:"```java\nint s = 0;\nfor (int i = 2; i <= 10; i += 2) {\n    s += i;\n}\n```",hint:"Sums even integers 2+4+6+8+10 = 30.",marks:2},{q:'3. Trace the `do-while` loop output:\n```java\nint n = 81;\ndo {\n    System.out.print(n + " ");\n    n /= 3;\n} while (n >= 3);\n```',answer:"**Output:** `81 27 9 3 `\n\n**Dry Run:** Divides by 3 each pass: `81 -> 27 -> 9 -> 3 -> 1` (stops because `1 >= 3` is false).",hint:"Powers of 3 descending down to 3.",marks:2},{q:'4. Spot the bug in this leap year check and fix it:\n```java\nif (year % 4 == 0)\n    System.out.println("Leap Year");\nelse\n    System.out.println("Not Leap");\n```',answer:"**Bug:** Fails on century years not divisible by `400` (e.g., `1900`, `2100` are divisible by `4` but NOT leap years).\n**Fix:** `if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))`",hint:"1900 is not a leap year.",marks:2},{q:"5. Explain the purpose of `Math.abs(x)` and `Math.round(x)` with one example each.",answer:"**1. `Math.abs(x)`:** Returns the non-negative magnitude (absolute value) of `x` (e.g., `Math.abs(-12)` -> `12`).\n**2. `Math.round(x)`:** Rounds a floating-point value to the nearest integer (`long` for `double`, `int` for `float`), e.g., `Math.round(4.6)` -> `5`.",hint:"Magnitude vs nearest integer rounding.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:'Write a Java program to input weight `w` (kg) and height `h` (meters), calculate **BMI** = `w / (h * h)`, and classify category using `if-else-if`:\n- `BMI < 18.5`: `"Underweight"`\n- `18.5 <= BMI < 25.0`: `"Normal Weight"`\n- `25.0 <= BMI < 30.0`: `"Overweight"`\n- `BMI >= 30.0`: `"Obese"`',answer:`\`\`\`java
import java.util.Scanner;

public class BMICalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter weight (kg): ");
        double w = sc.nextDouble();
        System.out.print("Enter height (m): ");
        double h = sc.nextDouble();

        if (h <= 0 || w <= 0) {
            System.out.println("Invalid weight or height.");
        } else {
            double bmi = w / (h * h);
            System.out.println("BMI = " + bmi);
            if (bmi < 18.5)
                System.out.println("Category: Underweight");
            else if (bmi < 25.0)
                System.out.println("Category: Normal Weight");
            else if (bmi < 30.0)
                System.out.println("Category: Overweight");
            else
                System.out.println("Category: Obese");
        }
        sc.close();
    }
}
\`\`\``,hint:"Compute double bmi = w / (h * h) then branch ascending/descending.",marks:5},{q:"Write a Java program to input an integer `n` (`n > 0`) and print all **Prime numbers from `1` up to `n`**, along with the **total count** of prime numbers found.",answer:`\`\`\`java
import java.util.Scanner;

public class PrimesUpToN {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter upper limit N: ");
        int n = sc.nextInt();

        int count = 0;
        System.out.print("Primes up to " + n + ": ");
        for (int num = 2; num <= n; num++) {
            boolean isPrime = true;
            for (int d = 2; d * d <= num; d++) {
                if (num % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                System.out.print(num + " ");
                count++;
            }
        }
        System.out.println("\\nTotal Primes = " + count);
        sc.close();
    }
}
\`\`\``,hint:"Outer loop tests num = 2..n; inner loop checks divisors 2..sqrt(num).",marks:5}]}],u={paperId:t,title:i,duration:r,totalMarks:a,prerequisites:s,instructions:o,sections:l};function g(){return n.jsx(e,{paperData:u,paperNumber:20,totalPapers:30})}export{g as default};
