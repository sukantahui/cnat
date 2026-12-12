import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-23",i="ICSE Class IX Test Paper 23 — Pre-Term Revision III: Increment Chains, Train Class switch & Factorial Series",s="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is `y` after `int x = 2; int y = x++ + x++ + ++x;`?\n(a) `8`\n(b) `9`\n(c) `10`\n(d) `7`",answer:"**Correct Answer: (c) `10`**\n\n**Explanation:** `2 + 3 + 5 = 10` (values used left-to-right: first `x++` yields `2` -> `x=3`, second `x++` yields `3` -> `x=4`, third `++x` increments `x` to `5` -> yields `5`).",hint:"2 + 3 + 5.",marks:1},{q:"2. Which data type is best suited to represent a single yes/no flag?\n(a) `int`\n(b) `char`\n(c) `boolean`\n(d) `byte`",answer:"**Correct Answer: (c) `boolean`**\n\n**Explanation:** `boolean` directly represents `true` / `false` conditions.",hint:"Holds true/false.",marks:1},{q:"3. Which statement executes inside an `else` branch?\n(a) When `if` condition is true\n(b) When `if` condition is false\n(c) Always\n(d) Only inside loops",answer:"**Correct Answer: (b) When `if` condition is false**\n\n**Explanation:** `else` runs solely when the `if` condition evaluates to `false`.",hint:"Fallback path.",marks:1},{q:"4. What is the output of `System.out.println((int) 'a' - (int) 'A');`?\n(a) `0`\n(b) `-32`\n(c) `32`\n(d) `26`",answer:"**Correct Answer: (c) `32`**\n\n**Explanation:** `97 - 65 = 32`.",hint:"a is 97, A is 65.",marks:1},{q:"5. What does `for (int i = 10; i >= 10; i--)` run?\n(a) `0` times\n(b) `1` time\n(c) `10` times\n(d) Infinite",answer:"**Correct Answer: (b) `1` time**\n\n**Explanation:** Runs at `i = 10`, then `i--` makes `i = 9`, failing `9 >= 10`.",hint:"Runs once for i = 10.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 4, b = 8;\na += b -= 2;\nSystem.out.println(a + " " + b);\n```',answer:"**Output:** `10 6`\n\n**Explanation:** Right-to-left compound assignment: `b = 8 - 2 = 6`, then `a = 4 + 6 = 10`.",hint:"Compound assignments associate right-to-left.",marks:2},{q:'2. Convert the nested `if` to a single compound boolean condition:\n```java\nif (age >= 18) {\n    if (hasVoterId == true) {\n        System.out.println("Allowed");\n    }\n}\n```',answer:'```java\nif (age >= 18 && hasVoterId) {\n    System.out.println("Allowed");\n}\n```',hint:"Combine nested if checks using &&.",marks:2},{q:`3. Trace the output:
\`\`\`java
int fact = 1, sum = 0;
for (int i = 1; i <= 4; i++) {
    fact *= i;
    sum += fact;
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `33`\n\n**Dry Run:** `1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33`.",hint:"Sum of factorials 1..4.",marks:2},{q:"4. Correct the infinite loop:\n```java\nfor (int i = 1; i <= 10; i--) {\n    System.out.println(i);\n}\n```",answer:"**Error:** Decrementing `i--` from `1` keeps `i` permanently `<= 10`.\n**Fix:** Change `i--` to `i++`.",hint:"Update goes the wrong direction.",marks:2},{q:"5. Explain what happens when a `double` value `19.99` is cast to `int`: is it rounded to `20` or truncated to `19`?",answer:"**Answer:** It is **truncated to `19`**! Casting `(int) 19.99` discards the fractional digits without rounding. (Use `Math.round(19.99)` if rounding to `20` is desired.)",hint:"Type casting truncates, never rounds.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input `n` and compute the sum of the factorial series:\n`S = 1/1! + 2/2! + 3/3! + ... + n/n!` using a single loop (`O(n)` without inner factorial loop).",answer:`\`\`\`java
import java.util.Scanner;

public class FactorialSeriesSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter n: ");
        int n = sc.nextInt();

        double sum = 0.0, fact = 1.0;
        for (int i = 1; i <= n; i++) {
            fact *= i;
            sum += i / fact;
        }
        System.out.println("Sum of series = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Maintain running factorial fact *= i inside the single loop.",marks:5},{q:"Write a menu-driven Java program using `switch` to display seat coach category & fare per ticket:\n- `1`: General (`Rs. 120`)\n- `2`: Sleeper (`Rs. 450`)\n- `3`: 3AC (`Rs. 1150`)\n- `4`: 2AC (`Rs. 1700`)\nInput choice and number of passengers `p`, apply `10%` group discount if `p >= 5`, and print total fare.",answer:`\`\`\`java
import java.util.Scanner;

public class TrainBooking {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. General (120)  2. Sleeper (450)  3. 3AC (1150)  4. 2AC (1700)");
        System.out.print("Select coach (1-4): ");
        int ch = sc.nextInt();
        System.out.print("Enter number of passengers: ");
        int p = sc.nextInt();

        if (p <= 0) {
            System.out.println("Invalid passenger count.");
            sc.close();
            return;
        }

        double price;
        switch (ch) {
            case 1: price = 120; break;
            case 2: price = 450; break;
            case 3: price = 1150; break;
            case 4: price = 1700; break;
            default:
                System.out.println("Invalid coach choice.");
                sc.close();
                return;
        }

        double total = price * p;
        if (p >= 5) {
            total = total * 0.90;
            System.out.println("10% Group Discount Applied!");
        }
        System.out.println("Total Fare = Rs. " + total);
        sc.close();
    }
}
\`\`\``,hint:"Use switch for unit ticket price, then multiply and apply 10% group discount.",marks:5}]}],l={paperId:e,title:i,duration:s,totalMarks:a,prerequisites:r,instructions:o,sections:c};function f(){return n.jsx(t,{paperData:l,paperNumber:23,totalPapers:30})}export{f as default};
