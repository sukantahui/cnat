import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-13",s="ICSE Class IX Test Paper 13 — Logical vs Bitwise Hints, Parking Tariff, Unit Switch & Spy/Neon Check",i="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which boolean expression checks whether integer `yr` is a **Leap Year**?\n(a) `yr % 4 == 0`\n(b) `(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)`\n(c) `yr % 100 == 0 && yr % 4 == 0`\n(d) `yr % 4 == 0 || yr % 100 != 0`",answer:"**Correct Answer: (b) `(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)`**\n\n**Explanation:** Century years (`1900`, `2100`) must be divisible by `400` to be leap years, not merely `4`.",hint:"Remember century rule (divisible by 400).",marks:1},{q:"2. What is the value of `char c = 65 + 32;` in Java?\n(a) `'A'`\n(b) `'a'`\n(c) `'0'`\n(d) Compile error",answer:"**Correct Answer: (b) `'a'`**\n\n**Explanation:** `65 + 32 = 97` is a compile-time constant within `char` range, representing `'a'`.",hint:"ASCII 97.",marks:1},{q:"3. Which operator negates a boolean value?\n(a) `!=`\n(b) `!`\n(c) `~`\n(d) `not`",answer:"**Correct Answer: (b) `!`**\n\n**Explanation:** Logical NOT `!` reverses `true` to `false` and `false` to `true`.",hint:"Single exclamation mark.",marks:1},{q:"4. What is printed by `int x = 0; while (x++ < 3) { System.out.print(x); }`?\n(a) `012`\n(b) `123`\n(c) `1234`\n(d) `0123`",answer:"**Correct Answer: (b) `123`**\n\n**Explanation:** Checks `0<3` -> prints `1`; checks `1<3` -> prints `2`; checks `2<3` -> prints `3`; checks `3<3` (false) -> stops.",hint:"x increments AFTER comparison in condition.",marks:1},{q:"5. Which data type would accurately store a student's exam percentage like `94.75`?\n(a) `int`\n(b) `char`\n(c) `double`\n(d) `boolean`",answer:"**Correct Answer: (c) `double`**\n\n**Explanation:** Percentage with fractional precision requires a floating-point type (`double` or `float`).",hint:"Fractional number.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 4, y = 9;
if (x < 5 && y > 10)
    System.out.println("Alpha");
else if (x < 5 || y > 10)
    System.out.println("Beta");
else
    System.out.println("Gamma");
\`\`\``,answer:'**Output:** `Beta`\n\n**Explanation:** First condition `true && false` is `false`. Second condition `true || false` is `true`, printing `"Beta"`.',hint:"AND fails, OR succeeds.",marks:2},{q:"2. Write a `switch` statement on `char unit` (`'C'` Celsius->Fahrenheit, `'F'` Fahrenheit->Celsius) given input temperature `double t`.",answer:`\`\`\`java
switch (unit) {
    case 'C': case 'c':
        System.out.println("F = " + ((t * 9.0 / 5.0) + 32));
        break;
    case 'F': case 'f':
        System.out.println("C = " + ((t - 32) * 5.0 / 9.0));
        break;
    default:
        System.out.println("Invalid scale");
}
\`\`\``,hint:"Support both uppercase and lowercase case labels.",marks:2},{q:'3. Trace the `for` loop output:\n```java\nfor (int i = 1, j = 10; i < j; i += 3, j -= 2) {\n    System.out.print(i + "-" + j + " ");\n}\n```',answer:"**Output:** `1-10 4-8 `\n\n**Dry Run:** `i=1, j=10` (runs), then `i=4, j=8` (runs), then `i=7, j=6` (`7 < 6` is false -> stops).",hint:"Track both i and j together.",marks:2},{q:`4. Find and correct the error:
\`\`\`java
int ch = 2;
switch (ch) {
    case 1: System.out.println("One"); break;
    case 1 + 1: System.out.println("Two"); break;
    case ch: System.out.println("Same");
}
\`\`\``,answer:"**Error:** `case ch:` causes a compilation error (`constant expression required`) because `ch` is a variable, not a compile-time constant (`1 + 1` is valid).\n**Fix:** Replace `case ch:` with a constant literal or `default:`.",hint:"Variables cannot appear in case labels.",marks:2},{q:"5. Define **token** in Java and name any four types of Java tokens.",answer:`**Definition:** A token is the smallest meaningful individual unit of a Java program.
**Types (any four):** Keywords, Identifiers, Literals (Constants), Operators, Punctuators/Separators.`,hint:"Smallest lexical building block.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer and check whether it is a **Spy Number** (sum of its digits equals product of its digits, e.g. `1124`: sum `1+1+2+4=8`, product `1*1*2*4=8`).",answer:`\`\`\`java
import java.util.Scanner;

public class SpyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0, prod = 1;
        while (temp > 0) {
            int d = temp % 10;
            sum += d;
            prod *= d;
            temp /= 10;
        }

        if (n > 0 && sum == prod)
            System.out.println(n + " is a Spy Number.");
        else
            System.out.println(n + " is NOT a Spy Number.");
        sc.close();
    }
}
\`\`\``,hint:"Track sum and product of digits simultaneously in one while loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to check a number `n` based on user choice:\n- Option `1`: Check **Neon Number** (sum of digits of `n²` equals `n`, e.g., `9² = 81`, `8 + 1 = 9`)\n- Option `2`: Check **Buzz Number** (either divisible by `7` or ends with digit `7`)",answer:`\`\`\`java
import java.util.Scanner;

public class NeonOrBuzz {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Check Neon Number");
        System.out.println("2. Check Buzz Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();
        System.out.print("Enter integer n: ");
        int n = sc.nextInt();

        switch (ch) {
            case 1:
                int sq = n * n, sum = 0;
                while (sq > 0) {
                    sum += sq % 10;
                    sq /= 10;
                }
                System.out.println(sum == n ? (n + " is Neon") : (n + " is NOT Neon"));
                break;
            case 2:
                if (n % 7 == 0 || Math.abs(n) % 10 == 7)
                    System.out.println(n + " is a Buzz Number.");
                else
                    System.out.println(n + " is NOT a Buzz Number.");
                break;
            default:
                System.out.println("Invalid choice.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Neon sums digits of n*n; Buzz checks n%7==0 || n%10==7.",marks:5}]}],u={paperId:t,title:s,duration:i,totalMarks:a,prerequisites:r,instructions:o,sections:c};function d(){return n.jsx(e,{paperData:u,paperNumber:13,totalPapers:30})}export{d as default};
