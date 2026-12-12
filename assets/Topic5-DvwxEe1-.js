import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-06",i="ICSE Class IX Test Paper 6 — Mixed Expressions, Switch Shapes, Power Loops & Multipliers",a="45 Minutes",s=25,o="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",r=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],l=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the data type of the expression `5 + 3.5f + 2L` in Java?\n(a) `int`\n(b) `long`\n(c) `float`\n(d) `double`",answer:"**Correct Answer: (c) `float`**\n\n**Explanation:** Under Java binary numeric promotion, `int` (`5`) and `long` (`2L`) promote to `float` when combined with `float` (`3.5f`).",hint:"No double is present; float is highest precision here.",marks:1},{q:"2. Which escape sequence moves the cursor to the next horizontal tab stop?\n(a) `\\n`\n(b) `\\t`\n(c) `\\b`\n(d) `\\r`",answer:"**Correct Answer: (b) `\\t`**\n\n**Explanation:** `\\t` inserts a horizontal tab, while `\\n` inserts a newline.",hint:"First letter of Tab.",marks:1},{q:'3. If `int a = 5;`, what is printed by `System.out.println(a > 5 ? "Hi" : "Bye");`?\n(a) `Hi`\n(b) `Bye`\n(c) `true`\n(d) Error',answer:'**Correct Answer: (b) `Bye`**\n\n**Explanation:** `5 > 5` is `false`, so the false branch `"Bye"` is selected.',hint:"5 is not strictly greater than 5.",marks:1},{q:"4. What is the initial value of a local variable declared as `int count;` inside `main()` before assignment?\n(a) `0`\n(b) `null`\n(c) Uninitialized (compile error if read)\n(d) `-1`",answer:`**Correct Answer: (c) Uninitialized (compile error if read)**

**Explanation:** Java does NOT give default values to local variables inside methods; reading them before assignment causes a compilation error.`,hint:"Local variables have no default value.",marks:1},{q:"5. Which loop executes while condition holds AND checks it before every pass?\n(a) `do-while`\n(b) `while`\n(c) `switch`\n(d) `if-else`",answer:"**Correct Answer: (b) `while`**\n\n**Explanation:** `while` is an entry-controlled loop that checks the boolean condition before entering each iteration.",hint:"Checks at entry.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Find the output:\n```java\nint x = 3, y = 2;\ndouble z = x / y + (double) x / y;\nSystem.out.println(z);\n```",answer:"**Output:** `2.5`\n\n**Explanation:** `x / y` is `3 / 2 = 1` (integer division). `(double) x / y` casts `x` to `3.0`, so `3.0 / 2 = 1.5`. Total: `1 + 1.5 = 2.5`.",hint:"1 + 1.5.",marks:2},{q:'2. Rewrite the following loop using `for` loop:\n```java\nint num = 100;\nwhile (num >= 20) {\n    System.out.print(num + " ");\n    num -= 20;\n}\n```',answer:'**Equivalent `for` Loop:**\n```java\nfor (int num = 100; num >= 20; num -= 20) {\n    System.out.print(num + " ");\n}\n```',hint:"Place initialization, condition, and update inside for( ; ; ).",marks:2},{q:`3. Predict the output of:
\`\`\`java
int a = 1;
switch (a + 1) {
    case 1: System.out.print("P"); break;
    case 2: System.out.print("Q"); break;
    case 3: System.out.print("R"); break;
    default: System.out.print("S");
}
\`\`\``,answer:"**Output:** `Q`\n\n**Explanation:** `a + 1` evaluates to `1 + 1 = 2`, matching `case 2`, printing `Q`, and breaking out.",hint:"Evaluate switch expression a + 1.",marks:2},{q:`4. Find the output of the loop:
\`\`\`java
int p = 1;
for (int i = 1; i <= 4; i++) {
    p = p * i;
}
System.out.println(p);
\`\`\``,answer:"**Output:** `24`\n\n**Dry Run:** `1 * 1 = 1` -> `1 * 2 = 2` -> `2 * 3 = 6` -> `6 * 4 = 24` (`4!`).",hint:"Computes 4 factorial.",marks:2},{q:"5. Explain why `short s = 5; s = s + 2;` gives a compilation error while `s += 2;` compiles cleanly.",answer:"**Explanation:** In `s + 2`, Java promotes `short s` to `int`, so `s + 2` has type `int`, which cannot be assigned back to `short` without an explicit cast (`s = (short)(s + 2);`). The compound assignment operator `s += 2;` implicitly inserts the cast `(short)(s + 2)`.",hint:"Arithmetic promotion vs compound assignment auto-cast.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a menu-driven Java program using `switch` to calculate the area of a:\n1. Circle (`πr²`, use `Math.PI * r * r`)\n2. Square (`side * side`)\n3. Right-angled Triangle (`0.5 * base * height`)",answer:`\`\`\`java
import java.util.Scanner;

public class AreaSwitch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Circle  2. Square  3. Right Triangle");
        System.out.print("Choose option (1-3): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter radius: ");
                double r = sc.nextDouble();
                System.out.println("Area of Circle = " + (Math.PI * r * r));
                break;
            case 2:
                System.out.print("Enter side: ");
                double s = sc.nextDouble();
                System.out.println("Area of Square = " + (s * s));
                break;
            case 3:
                System.out.print("Enter base and height: ");
                double b = sc.nextDouble();
                double h = sc.nextDouble();
                System.out.println("Area of Triangle = " + (0.5 * b * h));
                break;
            default:
                System.out.println("Invalid Option");
        }
        sc.close();
    }
}
\`\`\``,hint:"Input respective dimensions inside each case.",marks:5},{q:"Write a Java program to input base `x` and non-negative integer exponent `n` and compute `x^n` using a loop (**without using `Math.pow()`**).",answer:`\`\`\`java
import java.util.Scanner;

public class PowerLoop {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter base x: ");
        double x = sc.nextDouble();
        System.out.print("Enter non-negative integer exponent n: ");
        int n = sc.nextInt();

        if (n < 0) {
            System.out.println("Exponent must be non-negative.");
        } else {
            double result = 1.0;
            for (int i = 1; i <= n; i++) {
                result *= x;
            }
            System.out.println(x + " ^ " + n + " = " + result);
        }
        sc.close();
    }
}
\`\`\``,hint:"Multiply result by x exactly n times (handles n = 0 naturally -> 1.0).",marks:5}]}],c={paperId:t,title:i,duration:a,totalMarks:s,prerequisites:o,instructions:r,sections:l};function b(){return n.jsx(e,{paperData:c,paperNumber:6,totalPapers:30})}export{b as default};
