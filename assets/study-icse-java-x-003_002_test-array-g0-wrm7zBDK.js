import{b as c,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as h}from"./study-icse-java-9-test-upto-loop-shared-B6sdYkzA.js";const A="JAVA-ARRAY-CLASSX-01",q="Java Arrays – Practice Paper (Class X)",N="1 Hour",P=30,C="Basics of Java syntax, loops (for, while), conditional statements (if-else)",E=["All questions are compulsory.","Write Java code where asked. Assume proper class and main method unless specified.","Use proper indentation and meaningful variable names.","Each question carries marks as indicated."],M=[{section:"A",type:"Short Answer Questions",marksPerQuestion:2,totalQuestions:5,description:"Answer in one or two sentences.",questions:[{q:"What is an array in Java? How is it different from a normal variable?",marks:2,answer:"An array is a container object that holds a fixed number of values of a single type. Unlike a normal variable that stores a single value, an array can store multiple values under one name and allows access using an index.",hint:"Think about storing multiple marks of students."},{q:"Write the syntax to declare and initialize an integer array named 'scores' with 5 elements, all set to zero.",marks:2,answer:"```java\nint[] scores = new int[5];\n```\nOr using literal initialization:\n```java\nint[] scores = {0, 0, 0, 0, 0};\n```",hint:"Use the 'new' keyword or curly braces."},{q:"What is the index of the first element of an array? What is the index of the last element of an array 'arr'?",marks:2,answer:"The first element is at index 0. The last element is at index `arr.length - 1`.",hint:"Array indices start from 0."},{q:"What will be the output of the following code?\n```java\nint[] nums = {2, 4, 6, 8};\nSystem.out.println(nums[2]);\n```",marks:2,answer:"Output: `6`\nExplanation: The array elements are at indices 0→2, 1→4, 2→6, 3→8.",hint:"Count carefully: index 2 is the third element."},{q:"Write a Java statement to find the length of an array named 'data'.",marks:2,answer:"```java\nint len = data.length;\n```\nNote: `length` is a property, not a method.",hint:"Arrays have a 'length' field, not a method like String's length()."}]},{section:"B",type:"Programming Problems",marksPerQuestion:5,totalQuestions:4,description:"Write complete Java programs. Assume 'main' method is inside a class.",questions:[{q:"Write a program to create an integer array of 5 elements, input values from the user, and display the sum of all elements.",marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class ArraySum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] arr = new int[5];
        int sum = 0;
        
        System.out.println("Enter 5 integers:");
        for (int i = 0; i < arr.length; i++) {
            arr[i] = sc.nextInt();
            sum += arr[i];
        }
        
        System.out.println("Sum of array elements: " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Use a loop to read and add elements."},{q:"Write a program to find the largest and smallest element in an array of integers: {34, 12, 56, 78, 9, 23}.",marks:5,answer:`\`\`\`java
public class MinMaxArray {
    public static void main(String[] args) {
        int[] arr = {34, 12, 56, 78, 9, 23};
        int min = arr[0];
        int max = arr[0];
        
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < min) min = arr[i];
            if (arr[i] > max) max = arr[i];
        }
        
        System.out.println("Smallest: " + min);
        System.out.println("Largest: " + max);
    }
}
\`\`\``,hint:"Initialize min and max with the first element, then compare with others."},{q:"Write a program to print all even numbers from an array of integers: {15, 22, 8, 19, 31, 40, 7}.",marks:5,answer:`\`\`\`java
public class EvenNumbers {
    public static void main(String[] args) {
        int[] arr = {15, 22, 8, 19, 31, 40, 7};
        System.out.print("Even numbers: ");
        for (int num : arr) {
            if (num % 2 == 0) {
                System.out.print(num + " ");
            }
        }
    }
}
\`\`\`
Output: Even numbers: 22 8 40`,hint:"Use modulus operator (%) to check evenness."},{q:"Write a program that reverses an integer array in place (without using a second array). Example: {1,2,3,4,5} → {5,4,3,2,1}.",marks:5,answer:`\`\`\`java
public class ReverseArray {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        
        System.out.print("Original array: ");
        printArray(arr);
        
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        
        System.out.print("Reversed array: ");
        printArray(arr);
    }
    
    public static void printArray(int[] arr) {
        for (int num : arr) {
            System.out.print(num + " ");
        }
        System.out.println();
    }
}
\`\`\``,hint:"Swap elements from both ends moving towards the center."}]}],w={paperId:A,title:q,duration:N,totalMarks:P,prerequisites:C,instructions:E,sections:M},I=()=>{const[a,r]=c.useState(w),s={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(h,{data:a,isLoggedIn:!0,organizationDetails:s})})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),T="JAVA-ARRAY-MOD-02",W="Java Arrays – Moderate Level Practice",O="1.5 Hours",L=35,B="Loops, conditionals, basic array syntax, knowledge of searching algorithms",R=["All questions are compulsory.","Write Java code where asked. Assume proper class and main method unless specified.","Use meaningful variable names and proper indentation.","Marks are indicated against each question."],J=[{section:"A",type:"Theory & Short Answer",marksPerQuestion:2,totalQuestions:5,description:"Answer concisely (2–3 lines).",questions:[{q:"What is the difference between linear search and binary search? Under what condition is binary search preferred?",marks:2,answer:"Linear search scans each element sequentially (O(n)) and works on unsorted arrays. Binary search repeatedly divides the search interval in half (O(log n)) but requires the array to be sorted. Binary search is preferred when the array is large and sorted.",hint:"Think about time complexity and prerequisite of sorting."},{q:"Explain the memory representation of a 2D array in Java. Are rows stored contiguously?",marks:2,answer:"In Java, a 2D array is an array of arrays (reference type). Each row reference is stored contiguously, but the actual row arrays are objects stored in heap memory, not necessarily contiguous. However, each row's elements are contiguous in memory.",hint:"Java does not have true 2D arrays; it's an array of references."},{q:'What will be the output of the following witty code snippet?\n```java\nint[] arr = new int[5];\nSystem.out.println(arr[0] + ", " + arr[5]);\n```',marks:2,answer:'Output: `0, Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`\nExplanation: arr[0] is default 0, but arr[5] is out of bounds (valid indices 0–4).',hint:"Array indices start at 0 and go up to length-1."},{q:"Write a Java expression to access the element in the 3rd row and 2nd column of a 2D array named 'matrix'.",marks:2,answer:"`matrix[2][1]`  (since indices start at 0: row index 2 = third row, column index 1 = second column).",hint:"Remember zero‑based indexing."},{q:"What is the time complexity of reversing an array in‑place without using an extra array? Explain why.",marks:2,answer:"O(n) because we swap elements from both ends towards the middle, performing n/2 swaps. Each swap is constant time, so total time is proportional to the number of elements.",hint:"Consider how many swaps are needed."}]},{section:"B",type:"Programming Problems",marksPerQuestion:5,totalQuestions:5,description:"Write complete Java programs. Include necessary imports and class definition.",questions:[{q:"Write a Java program to perform linear search on an array of integers. The program should take the array and a search key as input and return the index of the first occurrence, or -1 if not found.",marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class LinearSearchDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] arr = {42, 17, 89, 23, 5, 76, 34};
        
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();
        
        int index = -1;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == key) {
                index = i;
                break;
            }
        }
        
        if (index != -1)
            System.out.println("Element found at index " + index);
        else
            System.out.println("Element not found");
        sc.close();
    }
}
\`\`\``,hint:"Use a loop and break when found."},{q:"Write a Java program to implement binary search on a sorted integer array. Assume the array is already sorted in ascending order. Return the index if found, else -1.",marks:5,answer:`\`\`\`java
public class BinarySearchDemo {
    public static void main(String[] args) {
        int[] arr = {5, 12, 23, 34, 45, 56, 67, 78, 89};
        int key = 45;
        
        int left = 0, right = arr.length - 1;
        int result = -1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == key) {
                result = mid;
                break;
            } else if (arr[mid] < key) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        if (result != -1)
            System.out.println("Element found at index " + result);
        else
            System.out.println("Element not found");
    }
}
\`\`\``,hint:"Use while(left <= right) and calculate mid to avoid overflow."},{q:"Write a program to reverse an integer array in‑place (without using a second array). Example: {10, 20, 30, 40, 50} → {50, 40, 30, 20, 10}.",marks:5,answer:`\`\`\`java
public class InPlaceReverse {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        
        System.out.print("Original: ");
        printArray(arr);
        
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        
        System.out.print("Reversed: ");
        printArray(arr);
    }
    
    public static void printArray(int[] arr) {
        for (int num : arr) {
            System.out.print(num + " ");
        }
        System.out.println();
    }
}
\`\`\``,hint:"Swap elements from both ends moving toward the centre."},{q:"Write a Java program that creates a 3×3 matrix (2D array) of integers, fills it with user input, and then prints the sum of all elements, the sum of the main diagonal, and the sum of the anti‑diagonal.",marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class MatrixOperations {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] matrix = new int[3][3];
        int totalSum = 0, diag1 = 0, diag2 = 0;
        
        System.out.println("Enter 9 integers for the 3x3 matrix:");
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                matrix[i][j] = sc.nextInt();
                totalSum += matrix[i][j];
                if (i == j) diag1 += matrix[i][j];
                if (i + j == 2) diag2 += matrix[i][j];
            }
        }
        
        System.out.println("Sum of all elements: " + totalSum);
        System.out.println("Sum of main diagonal: " + diag1);
        System.out.println("Sum of anti-diagonal: " + diag2);
        sc.close();
    }
}
\`\`\``,hint:"Main diagonal: i == j; anti‑diagonal: i + j == size-1."},{q:"**Witty Question:** What is wrong with the following code that tries to copy an array? Fix it and explain.\n```java\nint[] original = {1,2,3};\nint[] copy = original;\ncopy[0] = 99;\nSystem.out.println(original[0]);\n```",marks:5,answer:"The code does not create a true copy; it only copies the reference. Both `original` and `copy` refer to the same array object. Changing `copy[0]` also changes `original[0]`, so output is `99`. To create an actual copy, use `int[] copy = Arrays.copyOf(original, original.length);` or clone `original.clone()`. For deep copy of 2D arrays, a nested loop is needed.",hint:"Arrays are reference types in Java – assignment copies the reference, not the elements."}]}],D={paperId:T,title:W,duration:O,totalMarks:L,prerequisites:B,instructions:R,sections:J},Q=()=>{const[a,r]=c.useState(D),s={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(h,{data:a,isLoggedIn:!0,organizationDetails:s})})},he=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),$="/og-banner.png",z=a=>{if(!a)return[];if(Array.isArray(a))return a.map((r,s)=>({id:s,text:r.text||r.questionText||r.q||"Question not available",maxMarks:r.maxMarks||r.marks||0}));if(a.sections){let r=[];return a.sections.forEach(s=>{s.questions?.forEach(o=>{r.push({text:o.q||"Question not available",maxMarks:o.marks||0})})}),r}return[]},_=({questions:a,examData:r,paperTitle:s="Java Arrays – Practice Paper",organizationName:o="Coder & AccoTax"})=>{const m=z(a||r),u=m.reduce((n,t)=>n+t.maxMarks,0),[p,S]=c.useState(""),[d,g]=c.useState(m.map(()=>0)),[y,f]=c.useState(!1),v=(n,t)=>{let l=parseFloat(t);isNaN(l)&&(l=0),l=Math.min(Math.max(l,0),m[n].maxMarks);const b=[...d];b[n]=l,g(b)},k=n=>{const t=[...d];t[n]=m[n].maxMarks,g(t)},x=d.reduce((n,t)=>n+t,0),i=u?(x/u*100).toFixed(1):0,j=i>=90?"A+":i>=80?"A":i>=70?"B+":i>=60?"B":i>=50?"C":i>=40?"D":"F";return e.jsxs("div",{className:"min-h-screen bg-gray-900 p-6 flex justify-center items-start",children:[e.jsxs("div",{className:"w-full max-w-6xl bg-white rounded-xl shadow-xl overflow-hidden",children:[!y&&e.jsxs("div",{className:"p-6 bg-gray-900 text-white",children:[e.jsx("h2",{className:"text-2xl mb-4 font-bold",children:"Student Mark Entry"}),e.jsx("input",{type:"text",placeholder:"Enter Student Name",value:p,onChange:n=>S(n.target.value),className:"w-full p-3 mb-6 bg-gray-800 rounded-lg"}),e.jsx("div",{className:"space-y-4 max-h-[400px] overflow-y-auto pr-2",children:m.map((n,t)=>e.jsx("div",{className:"bg-gray-800 p-4 rounded-lg",children:e.jsxs("div",{className:"flex justify-between items-start gap-4",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-purple-400 font-semibold",children:["Q",t+1]}),e.jsx("p",{className:"text-sm mt-1",children:n.text})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:d[t],max:n.maxMarks,onChange:l=>v(t,l.target.value),className:"w-20 p-1 text-center bg-gray-700 rounded"}),e.jsx("button",{onClick:()=>k(t),className:"bg-green-600 px-2 py-1 text-xs rounded",children:"Full"}),e.jsxs("span",{children:["/ ",n.maxMarks]})]})]})},t))}),e.jsx("button",{onClick:()=>f(!0),className:"mt-6 px-6 py-2 bg-purple-600 rounded-lg",children:"Generate Marksheet"})]}),y&&e.jsx("div",{className:"print-marksheet",children:e.jsxs("div",{className:"a4-page text-black",children:[e.jsxs("div",{className:"text-center border-b pb-2 mb-2",children:[e.jsx("img",{src:$,className:"mx-auto h-10 mb-1"}),e.jsx("h2",{className:"text-lg font-bold",children:o}),e.jsx("p",{className:"text-xs",children:s})]}),e.jsxs("div",{className:"border p-2 mb-3 text-xs",children:[e.jsxs("p",{children:[e.jsx("b",{children:"Name:"})," ",p]}),e.jsxs("p",{children:[e.jsx("b",{children:"Total Marks:"})," ",u]})]}),e.jsxs("table",{className:"w-full text-xs border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"border p-1",children:"Q.No"}),e.jsx("th",{className:"border p-1",children:"Question"}),e.jsx("th",{className:"border p-1",children:"Max"}),e.jsx("th",{className:"border p-1",children:"Obtained"})]})}),e.jsxs("tbody",{children:[m.map((n,t)=>e.jsxs("tr",{children:[e.jsx("td",{className:"border p-1",children:t+1}),e.jsx("td",{className:"border p-1",children:n.text}),e.jsx("td",{className:"border p-1",children:n.maxMarks}),e.jsx("td",{className:"border p-1",children:d[t]})]},t)),e.jsxs("tr",{className:"font-bold",children:[e.jsx("td",{colSpan:"2",className:"border p-1 text-right",children:"TOTAL"}),e.jsx("td",{className:"border p-1",children:u}),e.jsx("td",{className:"border p-1",children:x})]})]})]}),e.jsxs("div",{className:"mt-3 border p-2 text-xs flex justify-between",children:[e.jsxs("span",{children:["Percentage: ",i,"%"]}),e.jsxs("span",{children:["Grade: ",j]}),e.jsxs("span",{children:["Result: ",i>=40?"PASS":"FAIL"]})]}),e.jsxs("div",{className:"mt-3 no-print",children:[e.jsx("button",{onClick:()=>window.print(),className:"mr-4 text-blue-600",children:"Print"}),e.jsx("button",{onClick:()=>f(!1),className:"text-red-600",children:"Back"})]})]})})]}),e.jsx("style",{children:`
        .a4-page {
          width: 210mm;
          min-height: 297mm;
          margin: auto;
          padding: 10mm;
          background: white;
          box-sizing: border-box;
        }

        @media print {

          @page {
            size: A4;
            margin: 0;
          }

          html, body {
            margin: 0;
            padding: 0;
            height: auto !important;
          }

          body * {
            visibility: hidden;
          }

          .print-marksheet,
          .print-marksheet * {
            visibility: visible;
          }

          .print-marksheet {
            position: absolute;
            top: 0 !important;
            left: 0;
            width: 210mm;
          }

          .a4-page {
            width: 210mm;
            height: 297mm;
            margin: 0 !important;
            padding: 10mm 10mm 5mm 10mm;
          }

          .no-print {
            display: none !important;
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th, td {
            border: 1px solid black;
            padding: 4px;
          }

          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `})]})},U=()=>e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(_,{questions:w,paperTitle:"Java Arrays – Practice Paper (Class X)"})}),pe=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),F="JAVA-1DARRAY-STRING-01",H="Java Practice Paper: 1D Arrays & String Handling",G="1.5 Hours",K=35,Y="Knowledge of basic Java syntax, loops (for, while), conditionals (if-else, switch), and the main() method.",V=["All questions are compulsory.","Write Java code where asked. Assume proper class and main method unless specified otherwise.","Use meaningful variable names and proper code indentation.","Marks are indicated against each question."],X=[{section:"A",type:"Theory & Short Answer",marksPerQuestion:2,totalQuestions:5,description:"Answer concisely (2–3 lines).",questions:[{q:"What is the difference between the `length` variable of an array and the `length()` method of a String?",marks:2,answer:"`length` is a final variable applicable to arrays that gives the total number of elements in the array. `length()` is a method applicable to String objects that returns the number of characters in the string. For example: `int size = arr.length;` vs `int len = str.length();`.",hint:"Remember: arrays have a property, Strings have a method."},{q:'State the output of the following code snippet:\n```java\nString s1 = "ICSE";\nString s2 = "icse";\nSystem.out.println(s1.equals(s2));\nSystem.out.println(s1.equalsIgnoreCase(s2));\n```',marks:2,answer:"Output:\n`false`\n`true`\nReason: `equals()` method is case-sensitive, so 'ICSE' and 'icse' are not equal. `equalsIgnoreCase()` ignores case differences, so they are considered equal.",hint:"Check the case-sensitivity of each method."},{q:"Consider a 1D array `int[] x = {15, 10, 5, 25, 20};`. After one complete pass of the **Bubble Sort** algorithm (sorting in ascending order), what will be the state of the array? Show your steps.",marks:2,answer:`After one pass of Bubble Sort, the largest element (25) 'bubbles up' to the last position. The array becomes:
\`{10, 5, 15, 20, 25}\`.

Steps:
Compare 15 & 10 → swap → {10, 15, 5, 25, 20}
Compare 15 & 5 → swap → {10, 5, 15, 25, 20}
Compare 15 & 25 → no swap
Compare 25 & 20 → swap → {10, 5, 15, 20, 25}`,hint:"Perform adjacent comparisons and swaps."},{q:"Why are String objects considered immutable in Java? Explain with a small code example.",marks:2,answer:'String objects are immutable, meaning their values cannot be changed after they are created. Any operation that appears to modify a String, like concatenation, actually creates a new String object.\n```java\nString name = "Ram";\nname.concat(" Kumar"); // returns a new String but \'name\' still refers to "Ram"\n```',hint:"Think about what happens when you try to change a String."},{q:"You are writing a search function and know your data is sorted. Why would you choose Binary Search over Linear Search? (Explain in terms of steps and efficiency.)",marks:2,answer:"Binary Search is far more efficient for large, sorted datasets. For an array of size n, Binary Search has a time complexity of O(log₂n), while Linear Search has O(n). For example, in an array of 1,000 elements, Binary Search takes at most 10 comparisons, whereas Linear Search might take up to 1,000.",hint:"Compare how quickly each algorithm narrows down the search."}]},{section:"B",type:"Programming Problems",marksPerQuestion:5,totalQuestions:5,description:"Write complete Java programs. Include necessary imports and class definition.",questions:[{q:"Write a Java program that takes a 1D integer array as input from the user, calculates, and displays the sum of all elements at **odd indices** of the array (e.g., indices 1, 3, 5...).",marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class SumOddIndices {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the size of the array: ");
        int n = sc.nextInt();
        int[] arr = new int[n];
        int sum = 0;
        
        System.out.println("Enter " + n + " integers:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            if (i % 2 != 0) {  // Check for odd index
                sum += arr[i];
            }
        }
        
        System.out.println("Sum of elements at odd indices: " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Loop through the array and use a conditional to check for odd indices (i % 2 != 0)."},{q:'Write a program to input a string from the user and print the **new string** after removing all the vowels from it. Example: Input: `"PROGRAMMING"` → Output: `"PRGRMMNG"`.',marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class RemoveVowels {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String str = sc.nextLine();
        String result = "";
        
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
            // Check if the character is a vowel (both cases)
            if (ch != 'A' && ch != 'E' && ch != 'I' && ch != 'O' && ch != 'U' &&
                ch != 'a' && ch != 'e' && ch != 'i' && ch != 'o' && ch != 'u') {
                result += ch;
            }
        }
        
        System.out.println("String after removing vowels: " + result);
        sc.close();
    }
}
\`\`\``,hint:"Loop through each character, check if it's a vowel, and concatenate non-vowels to a new String."},{q:'Write a Java program to perform **Binary Search** on a sorted integer array. Your program should prompt the user for the target value and display its position (index + 1) if found, otherwise display a "not found" message.',marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class BinarySearchDemo {
    public static void main(String[] args) {
        // Consider the array is already sorted
        int[] arr = {11, 25, 32, 47, 54, 68, 79, 85, 93};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the element to search: ");
        int key = sc.nextInt();
        
        int left = 0, right = arr.length - 1;
        int position = -1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2; // avoid overflow
            if (arr[mid] == key) {
                position = mid + 1; // +1 for human-readable position
                break;
            } else if (arr[mid] < key) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        if (position != -1)
            System.out.println("Element found at position: " + position);
        else
            System.out.println("Element not found.");
        
        sc.close();
    }
}
\`\`\``,hint:"The array must be sorted. Maintain `left` and `right` pointers, calculate `mid`, and adjust your search range accordingly."},{q:'Write a program that accepts a sentence (a `String`) from the user and prints a new string where the first character of every word is in uppercase and the rest are in lowercase. Example: Input: `"tHe sKY iS bLUe"` → Output: `"The Sky Is Blue"`.',marks:5,answer:`\`\`\`java
import java.util.Scanner;

public class CapitalizeWords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String sentence = sc.nextLine();
        String result = "";
        
        // Split the sentence into words based on spaces
        String[] words = sentence.split(" ");
        
        for (String word : words) {
            if (word.length() > 0) {
                String firstLetter = word.substring(0, 1).toUpperCase();
                String restLetters = word.substring(1).toLowerCase();
                result += firstLetter + restLetters + " ";
            }
        }
        
        // Remove the trailing space
        result = result.trim();
        System.out.println("Formatted sentence: " + result);
        sc.close();
    }
}
\`\`\``,hint:'Use `split(" ")` to break the sentence into words. Manipulate each word using `toUpperCase()` and `toLowerCase()`, then reassemble.'},{q:`**Witty Question:** Consider the following code that is intended to find the largest element in an array but has a subtle error. Find the error, explain why it occurs, and provide the corrected code.
\`\`\`java
int[] nums = {10, 42, 18, 75, 33};
int max = 0;
for (int i = 1; i <= nums.length; i++) {
    if (nums[i] > max) {
        max = nums[i];
    }
}
System.out.println("Largest number is " + max);
\`\`\``,marks:5,answer:"**Error 1: Off-by-one in loop condition.** `i <= nums.length` will cause an `ArrayIndexOutOfBoundsException` because the last valid index is `nums.length - 1`. **Error 2: Incorrect initial value for max.** Setting `max` to 0 will fail if all array elements are negative, as 0 would be incorrectly reported as the largest.\n\n**Corrected Code:**\n```java\nint[] nums = {10, 42, 18, 75, 33};\nint max = nums[0]; // Assume first element is the largest initially\nfor (int i = 1; i < nums.length; i++) { // Use '<' to stay within bounds\n    if (nums[i] > max) {\n        max = nums[i];\n    }\n}\nSystem.out.println(\"Largest number is \" + max);\n```",hint:"Check your loop's boundary condition and think about what value you should initialize the maximum variable with."}]}],Z={paperId:F,title:H,duration:G,totalMarks:K,prerequisites:Y,instructions:V,sections:X},ee=()=>{const[a,r]=c.useState(Z),s={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(h,{data:a,isLoggedIn:!0,organizationDetails:s})})},ge=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),ne="ICSE-ARRAY-PRACTICE-04",te="ICSE Board Pattern Array Question Practice",ae="1.5 Hours",re=40,se="1D & 2D Arrays, Linear Search, Binary Search, Bubble Sort, Selection Sort",ie=["All questions are compulsory.","Section A carries 10 marks (short questions & outputs).","Section B carries 30 marks (two 15-mark programming problems with variable description tables)."],oe=[{section:"A",type:"Objective & Output",marksPerQuestion:2,totalQuestions:5,description:"Answer concisely.",questions:[{q:"What is the prerequisite condition before executing Binary Search on an array?",marks:2,answer:"The elements of the array MUST be sorted in either ascending or descending order.",hint:"Array ordering requirement."},{q:"What is the maximum number of comparisons in Linear Search for an array of N elements?",marks:2,answer:"N comparisons (in the worst case when the element is at the last index or absent).",hint:"Worst case scenario."},{q:'What is the output of: int[][] m = {{1, 2}, {3, 4}}; System.out.println(m.length + "," + m[0].length);?',marks:2,answer:"Output: `2,2`.\nReason: `m.length` gives the number of rows (2), and `m[0].length` gives the number of columns in row 0 (2).",hint:"Row count vs column count."},{q:"How many elements can be stored in `double[] scores = new double[15];`?",marks:2,answer:"15 elements, indexed from 0 to 14.",hint:"Valid indices 0 to length - 1."},{q:"What is the return value of `java.util.Arrays.binarySearch(new int[]{10, 20, 30}, 25)`?",marks:2,answer:"A negative integer (`-3`), indicating the insertion point `-(insertion_point + 1)`.",hint:"Negative insertion point when absent."}]},{section:"B",type:"Programs",marksPerQuestion:15,totalQuestions:2,description:"Write complete programs with variable description tables.",questions:[{q:"Write a program to accept 15 integer elements into a 1D array. Perform **Selection Sort** to arrange them in ascending order and display the sorted array.",marks:15,answer:"Standard Selection Sort: find minimum element in unsorted subarray and swap with current index.",hint:"Find minIndex in inner loop, then swap."},{q:"Write a program to input a 3x3 square matrix. Calculate and display the sum of the **Left Diagonal** and **Right Diagonal** elements.",marks:15,answer:"Left diagonal condition: `i == j`. Right diagonal condition: `i + j == 2`.",hint:"Nested loop checking diagonal index conditions."}]}],le={paperId:ne,title:te,duration:ae,totalMarks:re,prerequisites:se,instructions:ie,sections:oe},ce=()=>{const[a]=c.useState(le),r={name:"Coder & AccoTax",address:"Barrackpore, Kolkata",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8",children:e.jsx(h,{data:a,isLoggedIn:!0,organizationDetails:r})})},ye=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));export{ue as T,he as a,pe as b,ge as c,ye as d};
