import{a9 as n,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as i,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=[{question:"What are the different ways to concatenate strings in Java?",shortAnswer:"+ operator, concat() method, StringBuilder/StringBuffer, String.join(), String.format().",explanation:"Each has different use cases: + for readability, concat() for two strings, StringBuilder for loops, join() for delimiters.",hint:"Choose based on number of strings and performance needs.",level:"basic",codeExample:`String a = "Hello" + " World";
String b = "Hello".concat(" World");
StringBuilder sb = new StringBuilder().append("Hello").append(" World");`},{question:"Is using + for string concatenation efficient?",shortAnswer:"Yes for a few fixed strings (compiler optimizes), but not in loops.",explanation:"The compiler translates + into StringBuilder for simple cases. But in loops, each iteration creates a new StringBuilder and intermediate strings.",hint:"Use + for 2-5 strings, StringBuilder for loops.",level:"intermediate",codeExample:`// Good: String s = "a" + "b" + "c";
// Bad: for(...) s += i;`},{question:"What is the difference between StringBuilder and StringBuffer?",shortAnswer:"StringBuilder is not thread-safe (faster); StringBuffer is thread-safe (slower due to synchronization).",explanation:"Use StringBuilder in single-threaded code. Use StringBuffer only when sharing across threads.",hint:"99% of the time, StringBuilder is the right choice.",level:"intermediate",codeExample:`StringBuilder sb = new StringBuilder(); // preferred
StringBuffer sbf = new StringBuffer(); // legacy`},{question:"Why is using + in a loop bad for performance?",shortAnswer:"Each iteration creates a new StringBuilder and a new String object, leading to O(n²) complexity.",explanation:"s += x is roughly s = new StringBuilder(s).append(x).toString(). So each iteration copies the entire accumulated string.",hint:"For 10,000 iterations, it creates ~10,000 intermediate strings.",level:"basic",codeExample:`// Bad
String s = "";
for(int i=0;i<10000;i++) s += i;`},{question:"How does the compiler optimize the + operator?",shortAnswer:"It replaces simple concatenations with a single StringBuilder or with StringConcatFactory (Java 9+).",explanation:"For constant expressions (e.g., 'a' + 'b' + 'c'), it folds at compile time. For non-constants, it uses invokedynamic or StringBuilder.",hint:"You don't need to manually use StringBuilder for a few strings.",level:"expert",codeExample:`// Compiles to single string: "abc"
String s = "a" + "b" + "c";`},{question:"What is the return type of concat()?",shortAnswer:"String (a new string).",explanation:"concat() returns a new String object; original unchanged.",hint:"Like all String methods, it returns a new string.",level:"basic",codeExample:'String result = "Hello".concat(" World");'},{question:"Can concat() handle null?",shortAnswer:"No, it throws NullPointerException.",explanation:'If you call concat(null), you get NPE. Use + which handles null by converting to "null".',hint:"+ is more null-friendly.",level:"basic",codeExample:`String s = "Hi";
s.concat(null); // NPE`},{question:"What is the purpose of String.join()?",shortAnswer:"To join multiple strings with a delimiter.",explanation:"Convenient for creating CSV, paths, or any delimited list. Handles null elements gracefully.",hint:"Introduced in Java 8.",level:"intermediate",codeExample:'String joined = String.join(", ", "apple", "banana", "cherry");'},{question:"How to concatenate many strings with a separator efficiently?",shortAnswer:"Use StringBuilder with a loop, or String.join() for collections.",explanation:"StringBuilder.append() is efficient. For arrays/iterables, String.join() is cleaner.",hint:"Avoid manual separator handling with if statements.",level:"intermediate",codeExample:`StringBuilder sb = new StringBuilder();
for(String s : list) sb.append(s).append(", ");
String result = sb.toString();`},{question:"What is the difference between String.format() and concatenation?",shortAnswer:"format() uses placeholders; more readable for complex messages, but slightly slower.",explanation:"format() is great for logs, error messages with multiple variables. It's clearer than many + operators.",hint:"Use format() when you have 3+ variables.",level:"intermediate",codeExample:'String msg = String.format("Student %s from %s scored %d", name, city, score);'},{question:"What is the default capacity of StringBuilder?",shortAnswer:"16 characters.",explanation:"When you create new StringBuilder(), it allocates an internal char array of size 16. It grows as needed.",hint:"Pre-size if you know the final length to avoid resizing.",level:"intermediate",codeExample:"StringBuilder sb = new StringBuilder(1000); // pre-sized"},{question:"How to convert StringBuilder to String?",shortAnswer:"Using toString() method.",explanation:"toString() returns a new String object containing the characters from the StringBuilder.",hint:"Don't forget this step.",level:"basic",codeExample:"String result = sb.toString();"},{question:"Is String.concat() faster than + for two strings?",shortAnswer:"Slightly, because it avoids StringBuilder overhead.",explanation:"For exactly two strings, concat() creates a new char array of the right size and copies directly. + may create a StringBuilder.",hint:"But the difference is negligible; readability matters more.",level:"advanced",codeExample:`// concat can be a tiny bit faster
String s = a.concat(b);`},{question:"What happens when you use + with a non-string?",shortAnswer:"Java converts the non-string to string using String.valueOf().",explanation:`For primitives, it's automatic. For objects, toString() is called. If the object is null, "null" is used.`,hint:"Convenient but be aware of null behavior.",level:"basic",codeExample:'String s = "Value: " + 123; // "Value: 123"'},{question:"How to efficiently concatenate strings from a list?",shortAnswer:"Use String.join() or StringBuilder.",explanation:"String.join(delimiter, list) is simplest. For custom logic, use StringBuilder loop.",hint:"Java 8+ streams: list.stream().collect(Collectors.joining(delimiter)).",level:"intermediate",codeExample:`String result = String.join(", ", list);
// or using streams
String result = list.stream().collect(Collectors.joining(", "));`},{question:"Why is StringBuilder mutable?",shortAnswer:"So you can modify the same object without creating new ones, improving performance.",explanation:"StringBuilder's append(), insert(), delete() change the internal char array instead of creating new objects.",hint:"That's why it's efficient for loops.",level:"basic",codeExample:`StringBuilder sb = new StringBuilder("Hi");
sb.append("!"); // same object`},{question:"What is the time complexity of StringBuilder.append()?",shortAnswer:"Amortized O(1) per append (occasional O(n) when resizing).",explanation:"Appending is usually constant time. When internal array is full, it doubles in size (copying all characters), which is O(n) but rare.",hint:"Pre-sizing reduces resizing overhead.",level:"advanced",codeExample:`// Pre-size to avoid resizes
new StringBuilder(estimatedLength);`},{question:"Can you chain StringBuilder methods?",shortAnswer:"Yes, because append() returns the same StringBuilder instance.",explanation:'Method chaining allows fluent style: sb.append("a").append("b").append("c");',hint:"Improves readability.",level:"basic",codeExample:'sb.append("Hello").append(" ").append("World");'},{question:"What is the difference between StringBuilder and String?",shortAnswer:"String is immutable; StringBuilder is mutable.",explanation:"String creates new object for each change; StringBuilder modifies in place.",hint:"Use StringBuilder for building strings dynamically.",level:"basic",codeExample:`String s = "a"; s += "b"; // new object
StringBuilder sb = new StringBuilder("a"); sb.append("b"); // same object`},{question:"How to concatenate a char to a string?",shortAnswer:"Using + operator or StringBuilder.append().",explanation:"char is automatically promoted to String when using +. Or sb.append('c').",hint:"Both work fine.",level:"basic",codeExample:`String s = "Hello" + '!';
StringBuilder sb = new StringBuilder("Hello").append('!');`},{question:"What is the performance impact of using StringBuffer vs StringBuilder?",shortAnswer:"StringBuffer is slower due to synchronization overhead (2-3x slower in benchmarks).",explanation:"Each method in StringBuffer is synchronized. In single-threaded code, this is unnecessary overhead.",hint:"Never use StringBuffer unless you need thread-safety.",level:"intermediate",codeExample:"// Use StringBuilder unless shared across threads"},{question:"What is string concatenation via '+' compiled to in Java 9+?",shortAnswer:"invokedynamic with StringConcatFactory (not always StringBuilder).",explanation:"Java 9 introduced a more flexible approach using invokedynamic, which can choose optimal strategies at runtime.",hint:"Still, avoid + in loops.",level:"expert",codeExample:"// Under the hood is more sophisticated now"},{question:"How to repeat a string multiple times efficiently?",shortAnswer:"Use repeat() (Java 11+) or StringBuilder with a loop.",explanation:"repeat(n) is built-in and efficient. For older Java, use StringBuilder with append in a loop.",hint:"repeat() is the best.",level:"intermediate",codeExample:`String repeated = "abc".repeat(5); // Java 11+
// or
StringBuilder sb = new StringBuilder(); for(int i=0;i<5;i++) sb.append("abc");`},{question:'What is the output of: String s = null; s = s + "test";?',shortAnswer:'"nulltest"',explanation:'When using + with null, it is converted to the string "null" before concatenation.',hint:"Be careful: this may not be what you expect.",level:"intermediate",codeExample:`String s = null;
System.out.println(s + "test"); // "nulltest"`},{question:"Can you use += with StringBuilder?",shortAnswer:"No, StringBuilder doesn't support +=. Use append().",explanation:"+= is defined for String, not for StringBuilder.",hint:"Remember: StringBuilder is not a String.",level:"basic",codeExample:`StringBuilder sb = new StringBuilder();
sb += "text"; // compile error`},{question:"How to efficiently build a string with conditional parts?",shortAnswer:"Use StringBuilder and append conditionally.",explanation:"Avoid creating intermediate strings with if-else inside concatenation. Just append inside conditions.",hint:"StringBuilder allows building piece by piece.",level:"intermediate",codeExample:`StringBuilder sb = new StringBuilder();
if(includeName) sb.append(name);
if(includeCity) sb.append(", ").append(city);`},{question:"What is the capacity method in StringBuilder?",shortAnswer:"Returns the current capacity (size of internal array).",explanation:"Capacity is not the length; it's how many characters can be stored without resizing.",hint:"Useful for debugging performance.",level:"advanced",codeExample:`StringBuilder sb = new StringBuilder();
System.out.println(sb.capacity()); // 16`},{question:"Is String.join() efficient for large lists?",shortAnswer:"Yes, it uses StringBuilder internally.",explanation:"String.join() is implemented with StringBuilder, so it's as efficient as manual StringBuilder code.",hint:"Prefer join() for readability.",level:"intermediate",codeExample:`// join is efficient
String result = String.join(", ", largeList);`},{question:"How to concatenate strings with a newline?",shortAnswer:'Use System.lineSeparator() or "\\n" with StringBuilder.',explanation:"Platform-independent: System.lineSeparator(). Or use %n in String.format().",hint:"Avoid hardcoding \\n unless you know the platform.",level:"basic",codeExample:`StringBuilder sb = new StringBuilder();
sb.append("line1").append(System.lineSeparator()).append("line2");`},{question:"What is the difference between concat() and + when one operand is null?",shortAnswer:'+ handles null (converts to "null"); concat() throws NPE.',explanation:`Be cautious: using + with null may produce "null" unexpectedly. Always check for null if that's not desired.`,hint:"Prefer explicit null checks.",level:"intermediate",codeExample:`String s = null;
String a = s + "text"; // "nulltext"
String b = s.concat("text"); // NPE`}],l=`// topic5_files/ConcatMethodsDemo.java\r
public class ConcatMethodsDemo {\r
    public static void main(String[] args) {\r
        String firstName = "Swadeep";\r
        String lastName = "Mukherjee";\r
        String city = "Barrackpore";\r
        \r
        // Method 1: + operator (most common)\r
        String result1 = firstName + " " + lastName + " from " + city;\r
        System.out.println("+ operator: " + result1);\r
        \r
        // Method 2: concat() method\r
        String result2 = firstName.concat(" ").concat(lastName).concat(" from ").concat(city);\r
        System.out.println("concat(): " + result2);\r
        \r
        // Method 3: StringBuilder\r
        StringBuilder sb = new StringBuilder();\r
        sb.append(firstName).append(" ").append(lastName).append(" from ").append(city);\r
        String result3 = sb.toString();\r
        System.out.println("StringBuilder: " + result3);\r
        \r
        // Method 4: String.join (Java 8+)\r
        String result4 = String.join(" ", firstName, lastName, "from", city);\r
        System.out.println("String.join(): " + result4);\r
        \r
        // Method 5: String.format\r
        String result5 = String.format("%s %s from %s", firstName, lastName, city);\r
        System.out.println("String.format(): " + result5);\r
        \r
        // Bonus: mixing types\r
        int age = 20;\r
        String info = "Name: " + firstName + ", Age: " + age;\r
        System.out.println("Mixed types: " + info);\r
    }\r
}`,o=`// topic5_files/LoopConcatenation.java\r
public class LoopConcatenation {\r
    public static void main(String[] args) {\r
        int iterations = 10000;\r
        \r
        // BAD: Using + in a loop\r
        long start = System.nanoTime();\r
        String result = "";\r
        for (int i = 0; i < iterations; i++) {\r
            result += i; // Creates many intermediate strings\r
        }\r
        long end = System.nanoTime();\r
        System.out.println("Using + in loop: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // GOOD: Using StringBuilder\r
        start = System.nanoTime();\r
        StringBuilder sb = new StringBuilder(iterations * 5); // Pre-sized\r
        for (int i = 0; i < iterations; i++) {\r
            sb.append(i);\r
        }\r
        String sbResult = sb.toString();\r
        end = System.nanoTime();\r
        System.out.println("Using StringBuilder: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // Demonstrate the difference in object creation\r
        System.out.println("\\nWith +, each iteration creates a new String object.");\r
        System.out.println("With StringBuilder, one object is reused.");\r
        \r
        // Example: building a comma-separated list\r
        String[] students = {"Swadeep", "Tuhina", "Abhronila", "Debangshu"};\r
        StringBuilder list = new StringBuilder();\r
        for (int i = 0; i < students.length; i++) {\r
            list.append(students[i]);\r
            if (i < students.length - 1) {\r
                list.append(", ");\r
            }\r
        }\r
        System.out.println("\\nStudent list: " + list.toString());\r
        \r
        // Simpler with String.join()\r
        String joined = String.join(", ", students);\r
        System.out.println("Using String.join(): " + joined);\r
    }\r
}`,d=`// topic5_files/StringBuilderVsString.java\r
public class StringBuilderVsString {\r
    public static void main(String[] args) {\r
        // Scenario: building a large string dynamically\r
        \r
        // Using String (bad)\r
        long start = System.currentTimeMillis();\r
        String str = "";\r
        for (int i = 0; i < 50000; i++) {\r
            str += "x";\r
        }\r
        long end = System.currentTimeMillis();\r
        System.out.println("String time: " + (end - start) + " ms");\r
        \r
        // Using StringBuilder (good)\r
        start = System.currentTimeMillis();\r
        StringBuilder sb = new StringBuilder(50000);\r
        for (int i = 0; i < 50000; i++) {\r
            sb.append("x");\r
        }\r
        String result = sb.toString();\r
        end = System.currentTimeMillis();\r
        System.out.println("StringBuilder time: " + (end - start) + " ms");\r
        \r
        // Demonstrating capacity growth\r
        StringBuilder sb2 = new StringBuilder(); // default capacity 16\r
        System.out.println("\\nInitial capacity: " + sb2.capacity());\r
        for (int i = 0; i < 20; i++) {\r
            sb2.append("a");\r
        }\r
        System.out.println("After 20 appends, capacity: " + sb2.capacity()); // grows\r
        \r
        // Pre-sizing to avoid resizing\r
        StringBuilder sb3 = new StringBuilder(1000);\r
        System.out.println("Pre-sized capacity: " + sb3.capacity());\r
        \r
        // StringBuilder methods\r
        StringBuilder sb4 = new StringBuilder("Hello");\r
        sb4.append(" World");\r
        sb4.insert(5, " Beautiful");\r
        System.out.println("\\nAfter insert: " + sb4);\r
        sb4.delete(5, 15);\r
        System.out.println("After delete: " + sb4);\r
        sb4.reverse();\r
        System.out.println("After reverse: " + sb4);\r
    }\r
}`,c=()=>{const t=n("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.01]","border border-gray-100 dark:border-gray-700");return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.6s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-slide-up { animation: none; opacity: 1; transform: none; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8 space-y-8",children:[e.jsxs("div",{className:"animate-fade-slide-up text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"String Concatenation Techniques"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",children:"Combining strings is one of the most common operations. Java offers several ways, each with different performance characteristics. Choose the right tool for the job."})]}),e.jsxs("div",{className:`${t} animate-fade-slide-up`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🔧"})," Four Ways to Concatenate Strings"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"1. + Operator"}),e.jsx("code",{className:"block text-sm mt-1",children:'String s = "Hello" + " " + "World";'}),e.jsx("p",{className:"text-xs mt-1",children:"Most readable, compiler optimizes simple cases."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"2. concat() Method"}),e.jsx("code",{className:"block text-sm mt-1",children:'String s = "Hello".concat(" World");'}),e.jsx("p",{className:"text-xs mt-1",children:"Only accepts String arguments, slightly more efficient than + for two strings."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"3. StringBuilder (or StringBuffer)"}),e.jsx("code",{className:"block text-sm mt-1",children:'new StringBuilder().append("Hello").append(" World").toString();'}),e.jsx("p",{className:"text-xs mt-1",children:"Best for loops or many concatenations; mutable."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"4. String.join() / String.format()"}),e.jsx("code",{className:"block text-sm mt-1",children:'String.join(", ", "apple", "banana");'}),e.jsx("p",{className:"text-xs mt-1",children:"Convenient for delimiters or formatted strings."})]})]})]}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"➕ The + Operator"}),e.jsxs("p",{className:"leading-relaxed mb-3",children:["The ",e.jsx("code",{children:"+"})," operator is the most intuitive way to concatenate strings. For simple concatenations (a few fixed strings), the Java compiler optimizes it into a single ",e.jsx("code",{children:"StringBuilder"})," under the hood."]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-700 p-3 rounded font-mono text-sm",children:["// What you write:",e.jsx("br",{}),'String message = "Student: " + name + ", City: " + city;',e.jsx("br",{}),e.jsx("br",{}),"// Compiler roughly translates to:",e.jsx("br",{}),'String message = new StringBuilder().append("Student: ").append(name).append(", City: ").append(city).toString();']}),e.jsxs("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg",children:[e.jsxs("p",{className:"text-sm",children:["✅ ",e.jsx("strong",{children:"When to use:"})," 2-5 string concatenations, especially with literals. Readable and efficient enough."]}),e.jsxs("p",{className:"text-sm",children:["⚠️ ",e.jsx("strong",{children:"When NOT to use:"})," Inside loops or concatenating many strings (dozens/hundreds) – creates many intermediate objects."]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔗 The concat() Method"}),e.jsxs("p",{className:"leading-relaxed mb-2",children:[e.jsx("code",{children:"public String concat(String str)"})," – returns a new string that is the concatenation of this string and the argument."]}),e.jsxs("ul",{className:"list-disc pl-6 space-y-1 text-sm",children:[e.jsxs("li",{children:["Only works with ",e.jsx("code",{children:"String"})," arguments (unlike + which handles any type)."]}),e.jsxs("li",{children:["Slightly more efficient than ",e.jsx("code",{children:"+"})," for exactly two strings because it avoids StringBuilder overhead."]}),e.jsx("li",{children:"If the argument is empty, returns the original string (no new object)."})]}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-sm",children:'String full = "Swadeep".concat(" from ").concat("Barrackpore");'}),e.jsx("div",{className:"mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded",children:e.jsxs("p",{className:"text-xs",children:["💡 Most developers prefer ",e.jsx("code",{children:"+"})," for readability; ",e.jsx("code",{children:"concat()"})," is rarely used except in performance-sensitive spots."]})})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🏗️ StringBuilder – Mutable Concatenation"}),e.jsxs("p",{className:"leading-relaxed mb-3",children:[e.jsx("code",{children:"StringBuilder"})," (and its thread-safe cousin ",e.jsx("code",{children:"StringBuffer"}),") is a mutable sequence of characters. It's the go-to solution for building strings dynamically, especially in loops."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold",children:"Key Methods:"}),e.jsxs("ul",{className:"list-disc pl-5 text-sm space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"append(String s)"})," – adds at the end"]}),e.jsxs("li",{children:[e.jsx("code",{children:"insert(int offset, String s)"})," – inserts at position"]}),e.jsx("li",{children:e.jsx("code",{children:"delete(int start, int end)"})}),e.jsx("li",{children:e.jsx("code",{children:"reverse()"})}),e.jsxs("li",{children:[e.jsx("code",{children:"toString()"})," – converts to immutable String"]})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold",children:"Example:"}),e.jsx("code",{className:"block bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs whitespace-pre",children:`StringBuilder sb = new StringBuilder();
                sb.append("Students: ");
                for (String name : names) {
                    sb.append(name).append(", ");
                }
                String result = sb.toString();`})]})]}),e.jsx("div",{className:"mt-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["🎯 ",e.jsx("strong",{children:"Pro Tip:"})," Pre-size StringBuilder if you know the final length: ",e.jsx("code",{children:"new StringBuilder(capacity)"})," to avoid internal array resizing."]})})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📊 Visual: Performance in a Loop"}),e.jsx("div",{className:"flex justify-center py-4",children:e.jsx(h,{})}),e.jsxs("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Using ",e.jsx("code",{children:"+"})," in a loop creates O(n²) intermediate objects; StringBuilder is O(n)."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"💻 Live Code Demonstrations"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(r,{fileModule:l,title:"ConcatMethodsDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:o,title:"LoopConcatenation.java",highlightLines:[]}),e.jsx(r,{fileModule:d,title:"StringBuilderVsString.java",highlightLines:[]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["🧠 ",e.jsx("strong",{children:"Try changing this:"})," Increase the loop count to 100,000 and observe the massive time difference between ",e.jsx("code",{children:"+"})," and ",e.jsx("code",{children:"StringBuilder"}),"."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📦 Convenience Methods: join() and format()"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-green-600",children:"String.join()"}),e.jsx("code",{className:"block text-sm",children:"String.join(delimiter, elements...)"}),e.jsx("p",{className:"text-sm mt-1",children:"Perfect for CSV, list formatting."}),e.jsxs("code",{className:"block mt-1 bg-gray-100 dark:bg-gray-700 p-1 rounded text-xs",children:['String csv = String.join(", ", "Swadeep", "Tuhina", "Abhronila");',e.jsx("br",{}),'// "Swadeep, Tuhina, Abhronila"']})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-purple-600",children:"String.format()"}),e.jsx("code",{className:"block text-sm",children:"String.format(format, args...)"}),e.jsx("p",{className:"text-sm mt-1",children:"C-style formatting, great for logs and messages."}),e.jsxs("code",{className:"block mt-1 bg-gray-100 dark:bg-gray-700 p-1 rounded text-xs",children:['String msg = String.format("Student %s from %s", "Debangshu", "Shyamnagar");',e.jsx("br",{}),'// "Student Debangshu from Shyamnagar"']})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"⚠️ Common Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using + in loops"})," – Creates thousands of intermediate strings, kills performance."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to call toString() on StringBuilder"})," – Using StringBuilder where a String is expected."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using StringBuffer unnecessarily"})," – It's synchronized (slower); use StringBuilder unless you need thread-safety."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not pre-sizing StringBuilder"})," – Causes multiple internal array copies."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using concat() with null"})," – Throws NullPointerException."]})]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Use + for 2-5 fixed strings"})," – Readable and compiler-optimized."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use StringBuilder for loops or many appends"})," – Always."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Pre-size StringBuilder when you know capacity"})," – e.g., ",e.jsx("code",{children:"new StringBuilder(1000)"}),"."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use String.join() for delimited lists"})," – Cleaner than manual loops."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Use String.format() for complex messages"})," – Improves readability."]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.9s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📝 Student Checklist – Concatenation"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-5",children:[e.jsx("li",{children:"✅ I know four ways to concatenate strings: +, concat(), StringBuilder, join()."}),e.jsx("li",{children:"✅ I understand that + creates new String objects (except when optimized)."}),e.jsx("li",{children:"✅ I never use + inside loops – I use StringBuilder instead."}),e.jsx("li",{children:"✅ I can choose the right method based on context."}),e.jsx("li",{children:"✅ I know StringBuilder is mutable and more efficient for many concatenations."}),e.jsx("li",{children:"✅ I can use String.join() to create comma-separated lists."})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"1.0s"},children:e.jsx(i,{title:"String Concatenation – FAQs",questions:a})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"1.1s"},children:e.jsx(s,{note:"Demonstrate the performance difference with a loop of 10,000 concatenations using + vs StringBuilder. Students will be shocked by the time difference. Emphasize that + is fine for a few strings but scales horribly. Show them how to profile with System.nanoTime(). Also explain that the compiler optimizes simple + expressions, but not loops."})})]})]})},h=()=>e.jsx("div",{className:"inline-block p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 hover:shadow-lg",children:e.jsxs("svg",{width:"550",height:"220",viewBox:"0 0 550 220",xmlns:"http://www.w3.org/2000/svg",className:"max-w-full",children:[e.jsx("text",{x:"275",y:"25",textAnchor:"middle",fontSize:"13",fontWeight:"bold",fill:"#374151",children:"Time to concatenate 10,000 strings"}),e.jsx("rect",{x:"60",y:"150",width:"120",height:"40",rx:"4",fill:"#EF4444"}),e.jsx("text",{x:"120",y:"135",textAnchor:"middle",fontSize:"11",fill:"#EF4444",fontWeight:"bold",children:"~500-1000 ms"}),e.jsx("text",{x:"120",y:"175",textAnchor:"middle",fontSize:"12",fill:"white",children:"+ in loop"}),e.jsx("rect",{x:"260",y:"180",width:"120",height:"10",rx:"4",fill:"#10B981"}),e.jsx("text",{x:"320",y:"165",textAnchor:"middle",fontSize:"11",fill:"#10B981",fontWeight:"bold",children:"~1-2 ms"}),e.jsx("text",{x:"320",y:"205",textAnchor:"middle",fontSize:"12",fill:"#374151",children:"StringBuilder"}),e.jsx("text",{x:"50",y:"220",fontSize:"10",fill:"#6B7280",children:"Faster →"}),e.jsx("text",{x:"500",y:"220",fontSize:"10",fill:"#6B7280",children:"Slower →"}),e.jsx("line",{x1:"60",y1:"195",x2:"500",y2:"195",stroke:"#D1D5DB",strokeWidth:"1"})]})}),L=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),m=[{question:"How do you reverse a string in Java?",shortAnswer:"Using StringBuilder's reverse() method: new StringBuilder(str).reverse().toString()",explanation:"StringBuilder has a built-in reverse() method that reverses the character sequence efficiently.",hint:"Simplest and fastest way.",level:"basic",codeExample:'String reversed = new StringBuilder("hello").reverse().toString(); // "olleh"'},{question:"How to reverse a string without using StringBuilder?",shortAnswer:"Convert to char array and swap characters from both ends.",explanation:"Use toCharArray(), then loop from start to end swapping characters. Then create a new String from the array.",hint:"Two-pointer technique.",level:"intermediate",codeExample:`char[] arr = str.toCharArray();
for(int i=0,j=arr.length-1; i<j; i++,j--) {
    char t=arr[i]; arr[i]=arr[j]; arr[j]=t;
}
return new String(arr);`},{question:"What is a palindrome?",shortAnswer:"A word, phrase, or sequence that reads the same forwards and backwards (e.g., 'radar', 'level').",explanation:"Palindromes ignore case, spaces, and punctuation in real-world checks. Examples: 'A man, a plan, a canal: Panama'.",hint:"Compare first and last characters moving inward.",level:"basic",codeExample:"boolean isPalindrome = str.equals(new StringBuilder(str).reverse().toString());"},{question:"How to check if a string is a palindrome ignoring case and non-alphanumeric?",shortAnswer:"Normalize the string: remove non-alphanumeric, convert to lowercase, then compare with reverse.",explanation:'Use replaceAll("[^a-zA-Z0-9]", "") to keep only letters/digits, then toLowerCase().',hint:"Clean the string first.",level:"intermediate",codeExample:`String clean = str.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
return clean.equals(new StringBuilder(clean).reverse().toString());`},{question:"How to count words in a string?",shortAnswer:'Use split("\\\\s+") on trimmed string, then count array length.',explanation:'trim() removes leading/trailing spaces; split("\\\\s+") splits on one or more whitespace characters.',hint:"Handle empty string specially.",level:"basic",codeExample:`if(str == null || str.trim().isEmpty()) return 0;
return str.trim().split("\\\\s+").length;`},{question:'Why not use split(" ") for word count?',shortAnswer:"It fails with multiple spaces, tabs, or newlines, creating empty strings in the array.",explanation:'split(" ") only splits on single space. For robust word counting, use regex \\\\s+.',hint:"\\\\s matches any whitespace.",level:"intermediate",codeExample:'"Hello  world".split(" ") → ["Hello", "", "world"] (incorrect count)'},{question:"How to count frequency of each character in a string?",shortAnswer:"Use a HashMap<Character, Integer> and iterate over characters.",explanation:"For each char, get current count, increment, and put back. Or use getOrDefault.",hint:"Alternatively, use int[256] for ASCII only.",level:"intermediate",codeExample:`Map<Character, Integer> map = new HashMap<>();
for(char c : str.toCharArray()) {
    map.put(c, map.getOrDefault(c, 0) + 1);
}`},{question:"What is the time complexity of reversing a string with StringBuilder?",shortAnswer:"O(n) where n is the length of the string.",explanation:"reverse() iterates over half the characters, swapping them.",hint:"Linear time, constant extra space.",level:"intermediate",codeExample:"// O(n) time, O(n) space for the new string"},{question:"How to find the first non-repeated character in a string?",shortAnswer:"Build frequency map, then iterate again to find first character with count 1.",explanation:"First pass: count frequencies. Second pass: check each character's frequency.",hint:"LinkedHashMap preserves insertion order.",level:"advanced",codeExample:`Map<Character, Integer> freq = new LinkedHashMap<>();
for(char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c,0)+1);
for(Map.Entry<Character,Integer> e : freq.entrySet()) if(e.getValue()==1) return e.getKey();`},{question:"How to check if two strings are anagrams?",shortAnswer:"Sort both strings and compare, or count character frequencies and compare maps.",explanation:"Anagrams have same characters with same counts. Sort: O(n log n). Frequency map: O(n).",hint:"Ignore case and spaces first.",level:"intermediate",codeExample:`char[] a = s1.toCharArray(); char[] b = s2.toCharArray();
Arrays.sort(a); Arrays.sort(b);
return Arrays.equals(a, b);`},{question:"How to remove duplicate characters from a string?",shortAnswer:"Use LinkedHashSet to preserve order, then join.",explanation:"Add each character to a Set; duplicates are automatically ignored. LinkedHashSet maintains insertion order.",hint:"Alternatively, use StringBuilder and track seen characters.",level:"intermediate",codeExample:`StringBuilder sb = new StringBuilder();
Set<Character> set = new LinkedHashSet<>();
for(char c : str.toCharArray()) set.add(c);
for(char c : set) sb.append(c);
return sb.toString();`},{question:"How to check if a string contains only digits?",shortAnswer:'Use str.matches("\\\\d+") or loop with Character.isDigit().',explanation:"Regular expression \\\\d+ matches one or more digits. For empty string, handle separately.",hint:"Also str.chars().allMatch(Character::isDigit).",level:"basic",codeExample:'boolean isNumeric = str != null && str.matches("\\\\d+");'},{question:"How to capitalize the first letter of each word?",shortAnswer:"Split by spaces, capitalize first char of each word, then join.",explanation:"Use Character.toUpperCase(word.charAt(0)) + word.substring(1).toLowerCase() for rest.",hint:"Handle single-letter words and edge cases.",level:"intermediate",codeExample:`String[] words = str.split("\\\\s+");
StringBuilder sb = new StringBuilder();
for(String w : words) {
    sb.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1).toLowerCase()).append(" ");
}
return sb.toString().trim();`},{question:"What is the most efficient way to reverse a string in Java?",shortAnswer:"Using StringBuilder.reverse() – it's optimized and uses native code in some JVMs.",explanation:"Manual char array swapping is also O(n) but more code. StringBuilder is preferred for readability and performance.",hint:"Let the library do the work.",level:"basic",codeExample:"// Best: new StringBuilder(str).reverse().toString()"},{question:"How to find all substrings of a string?",shortAnswer:"Use nested loops: for start from 0 to n, for end from start+1 to n, substring(start, end).",explanation:"Number of substrings = n*(n+1)/2. Complexity O(n²).",hint:"Only for small strings.",level:"advanced",codeExample:`for(int i=0; i<str.length(); i++) {
    for(int j=i+1; j<=str.length(); j++) {
        System.out.println(str.substring(i, j));
    }
}`},{question:"How to check if a string is a rotation of another string?",shortAnswer:"Check if (a.length() == b.length()) && (a + a).contains(b).",explanation:"If b is a rotation of a, then b will be a substring of a concatenated with itself.",hint:"Works for all rotations.",level:"advanced",codeExample:"return (a.length() == b.length()) && (a + a).contains(b);"},{question:"How to count vowels and consonants in a string?",shortAnswer:"Loop through characters and check against vowel set.",explanation:"Define vowels 'a','e','i','o','u' (both cases). Count vowels; consonants are letters that are not vowels.",hint:"Ignore non-letters.",level:"basic",codeExample:`int vowels = 0, consonants = 0;
String lower = str.toLowerCase();
for(char c : lower.toCharArray()) {
    if(c>='a' && c<='z') {
        if("aeiou".indexOf(c) != -1) vowels++;
        else consonants++;
    }
}`},{question:"How to find the longest palindrome substring?",shortAnswer:"Expand around center for each character and between characters.",explanation:"Classic O(n²) algorithm. For each center (2n-1 possibilities), expand outward while characters match.",hint:"Manacher's algorithm gives O(n) but is complex.",level:"expert",codeExample:"// Expand around center technique"},{question:"How to reverse words in a sentence (order of words reversed, not characters)?",shortAnswer:"Split by spaces, reverse the array of words, then join.",explanation:"Example: 'Hello world' → ['Hello','world'] → reverse → ['world','Hello'] → join with space.",hint:'Use String.join(" ", reversedArray).',level:"intermediate",codeExample:`String[] words = str.split(" ");
Collections.reverse(Arrays.asList(words));
return String.join(" ", words);`},{question:"How to find the most frequent character in a string?",shortAnswer:"Build frequency map, track max count and corresponding character.",explanation:"Iterate map entries to find maximum value.",hint:"If tie, return first occurring.",level:"intermediate",codeExample:`Map<Character, Integer> freq = new HashMap<>();
char most = '\\0';
int max = 0;
for(char c : str.toCharArray()) {
    int count = freq.getOrDefault(c,0)+1;
    freq.put(c, count);
    if(count > max) { max = count; most = c; }
}
return most;`},{question:"How to remove all whitespace from a string?",shortAnswer:'Use str.replaceAll("\\\\s+", "") or str.replace(" ", "") if only spaces.',explanation:"replaceAll with regex \\\\s removes all whitespace (spaces, tabs, newlines).",hint:'Also str = str.replace(" ", ""); for spaces only.',level:"basic",codeExample:'String noSpaces = str.replaceAll("\\\\s+", "");'},{question:"What is the difference between reversing a string and reversing words?",shortAnswer:"Reverse string flips character order; reverse words flips word order while preserving characters within words.",explanation:"Example: 'Hello World' reversed string: 'dlroW olleH'; reversed words: 'World Hello'.",hint:"Different problems, different solutions.",level:"basic",codeExample:`// reverse string: new StringBuilder(s).reverse()
// reverse words: split, reverse array, join`},{question:"How to check if a string is a valid number (integer)?",shortAnswer:"Try parsing with Integer.parseInt() and catch NumberFormatException.",explanation:'Also use regex: str.matches("-?\\\\d+") for optional sign and digits.',hint:"Be careful with large numbers.",level:"basic",codeExample:"try { Integer.parseInt(str); return true; } catch(NumberFormatException e) { return false; }"},{question:"How to find the first repeated character in a string?",shortAnswer:"Use a Set, add characters, first one that already exists is the answer.",explanation:"Iterate, if char already in set, return it; else add to set.",hint:"O(n) time, O(n) space.",level:"intermediate",codeExample:`Set<Character> seen = new HashSet<>();
for(char c : str.toCharArray()) {
    if(seen.contains(c)) return c;
    seen.add(c);
}
return null;`},{question:"How to convert a string to a character array and back?",shortAnswer:"Use toCharArray() to get array, new String(array) to convert back.",explanation:"This is common for mutable character manipulations.",hint:"Remember arrays are mutable.",level:"basic",codeExample:`char[] chars = str.toCharArray();
// modify chars
String newStr = new String(chars);`},{question:"How to check if two strings are permutations of each other?",shortAnswer:"Same as anagram: sort and compare or use frequency map.",explanation:"Permutation means same characters with same frequencies.",hint:"Length must be equal first.",level:"intermediate",codeExample:`if(s1.length() != s2.length()) return false;
int[] count = new int[256];
for(char c : s1.toCharArray()) count[c]++;
for(char c : s2.toCharArray()) if(--count[c] < 0) return false;
return true;`},{question:"How to find the longest common prefix among an array of strings?",shortAnswer:"Compare characters of first string with others, stop at first mismatch.",explanation:"Take first string as reference; for each index, check all strings have same char; if not, return prefix up to previous index.",hint:"Edge case: empty array returns empty string.",level:"advanced",codeExample:`if(strs.length == 0) return "";
String prefix = strs[0];
for(int i=1; i<strs.length; i++) {
    while(strs[i].indexOf(prefix) != 0) {
        prefix = prefix.substring(0, prefix.length()-1);
        if(prefix.isEmpty()) return "";
    }
}
return prefix;`},{question:"How to generate all permutations of a string?",shortAnswer:"Use recursion: fix first character and permute the rest, or use backtracking.",explanation:"Number of permutations is n! (factorial), so only for small strings.",hint:"Consider using Heap's algorithm.",level:"expert",codeExample:`// Recursive backtracking
public void permute(String str, int l, int r) {
    if(l == r) System.out.println(str);
    else for(int i=l; i<=r; i++) {
        str = swap(str, l, i);
        permute(str, l+1, r);
        str = swap(str, l, i);
    }
}`},{question:"How to count the number of times a substring appears in a string?",shortAnswer:"Use indexOf in a loop: int count=0, index=0; while((index=str.indexOf(sub, index))!=-1) { count++; index+=sub.length(); }",explanation:"Handles non-overlapping occurrences. For overlapping, increment by 1 instead of sub.length().",hint:"indexOf with fromIndex.",level:"intermediate",codeExample:`int count = 0, idx = 0;
while((idx = str.indexOf(sub, idx)) != -1) {
    count++;
    idx += sub.length();
}`},{question:"How to convert a string to title case (first letter of each word uppercase, rest lowercase)?",shortAnswer:"Split, capitalize first char, lowercase rest, then join.",explanation:"Use Character.toUpperCase() and Character.toLowerCase() or substring.",hint:"Watch for single-character words.",level:"intermediate",codeExample:`String[] words = str.split("\\\\s+");
StringBuilder sb = new StringBuilder();
for(String w : words) {
    if(w.length() > 0) {
        sb.append(Character.toUpperCase(w.charAt(0)));
        if(w.length() > 1) sb.append(w.substring(1).toLowerCase());
    }
    sb.append(" ");
}
return sb.toString().trim();`}],g=`// topic6_files/ReverseStringDemo.java\r
public class ReverseStringDemo {\r
    public static void main(String[] args) {\r
        String original = "Swadeep";\r
        \r
        // Method 1: StringBuilder\r
        String reversed1 = new StringBuilder(original).reverse().toString();\r
        System.out.println("Using StringBuilder: " + reversed1);\r
        \r
        // Method 2: char array\r
        char[] chars = original.toCharArray();\r
        for (int i = 0, j = chars.length - 1; i < j; i++, j--) {\r
            char temp = chars[i];\r
            chars[i] = chars[j];\r
            chars[j] = temp;\r
        }\r
        String reversed2 = new String(chars);\r
        System.out.println("Using char array: " + reversed2);\r
        \r
        // Method 3: recursion (for learning)\r
        System.out.println("Using recursion: " + reverseRecursive(original));\r
        \r
        // Edge cases\r
        System.out.println("Empty string: '" + reverseString("") + "'");\r
        System.out.println("Null string: " + reverseString(null));\r
        System.out.println("Single char: '" + reverseString("A") + "'");\r
    }\r
    \r
    public static String reverseString(String str) {\r
        if (str == null) return null;\r
        return new StringBuilder(str).reverse().toString();\r
    }\r
    \r
    public static String reverseRecursive(String str) {\r
        if (str == null || str.length() <= 1) return str;\r
        return reverseRecursive(str.substring(1)) + str.charAt(0);\r
    }\r
}`,u=`// topic6_files/PalindromeDemo.java\r
public class PalindromeDemo {\r
    public static void main(String[] args) {\r
        String[] testCases = {\r
            "radar",\r
            "level",\r
            "A man, a plan, a canal: Panama",\r
            "race a car",\r
            "hello",\r
            "12321",\r
            ""\r
        };\r
        \r
        for (String test : testCases) {\r
            System.out.println("\\"" + test + "\\" is palindrome? " + isPalindrome(test));\r
            System.out.println("   (ignoring case & non-alphanumeric): " + isPalindromeNormalized(test));\r
        }\r
        \r
        // Two-pointer technique demonstration\r
        String str = "madam";\r
        System.out.println("\\nTwo-pointer check on \\"" + str + "\\": " + isPalindromeTwoPointer(str));\r
    }\r
    \r
    // Simple: compare with reverse\r
    public static boolean isPalindrome(String str) {\r
        if (str == null) return false;\r
        String reversed = new StringBuilder(str).reverse().toString();\r
        return str.equals(reversed);\r
    }\r
    \r
    // Normalized: ignore case and non-letters/digits\r
    public static boolean isPalindromeNormalized(String str) {\r
        if (str == null) return false;\r
        String clean = str.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();\r
        return clean.equals(new StringBuilder(clean).reverse().toString());\r
    }\r
    \r
    // Two-pointer (in-place, no extra string for reversed)\r
    public static boolean isPalindromeTwoPointer(String str) {\r
        if (str == null) return false;\r
        int left = 0, right = str.length() - 1;\r
        while (left < right) {\r
            if (str.charAt(left) != str.charAt(right)) {\r
                return false;\r
            }\r
            left++;\r
            right--;\r
        }\r
        return true;\r
    }\r
}`,p=`// topic6_files/WordCountDemo.java\r
public class WordCountDemo {\r
    public static void main(String[] args) {\r
        String[] sentences = {\r
            "The quick brown fox jumps over the lazy dog",\r
            "  Hello   world  ",\r
            "One",\r
            "",\r
            "   ",\r
            "Java is fun, isn't it?",\r
            null\r
        };\r
        \r
        for (String sentence : sentences) {\r
            System.out.println("Words in \\"" + sentence + "\\": " + countWords(sentence));\r
        }\r
        \r
        // More robust: handling punctuation as word separators\r
        String text = "Hello, world! How are you?";\r
        System.out.println("\\nOriginal: \\"" + text + "\\"");\r
        System.out.println("Word count (split on whitespace): " + countWords(text));\r
        System.out.println("Word count (split on non-letters): " + countWordsAdvanced(text));\r
    }\r
    \r
    // Basic: split on whitespace\r
    public static int countWords(String str) {\r
        if (str == null || str.trim().isEmpty()) return 0;\r
        return str.trim().split("\\\\s+").length;\r
    }\r
    \r
    // Advanced: split on any non-letter/digit (punctuation as delimiters)\r
    public static int countWordsAdvanced(String str) {\r
        if (str == null || str.trim().isEmpty()) return 0;\r
        String[] words = str.split("[^a-zA-Z0-9']+"); // keeps apostrophes\r
        int count = 0;\r
        for (String w : words) {\r
            if (!w.isEmpty()) count++;\r
        }\r
        return count;\r
    }\r
}`,f=`// topic6_files/CharFrequencyDemo.java\r
import java.util.HashMap;\r
import java.util.Map;\r
import java.util.LinkedHashMap;\r
import java.util.stream.Collectors;\r
\r
public class CharFrequencyDemo {\r
    public static void main(String[] args) {\r
        String text = "Swadeep Mukherjee";\r
        \r
        System.out.println("Character frequency for: " + text);\r
        Map<Character, Integer> freq = getFrequency(text);\r
        for (Map.Entry<Character, Integer> entry : freq.entrySet()) {\r
            System.out.println("'" + entry.getKey() + "' : " + entry.getValue());\r
        }\r
        \r
        // Using int array for ASCII (more efficient)\r
        System.out.println("\\nUsing int[] for ASCII:");\r
        int[] asciiFreq = getFrequencyAscii(text);\r
        for (int i = 0; i < asciiFreq.length; i++) {\r
            if (asciiFreq[i] > 0) {\r
                System.out.println("'" + (char) i + "' : " + asciiFreq[i]);\r
            }\r
        }\r
        \r
        // Java 8 streams\r
        System.out.println("\\nUsing Java 8 streams:");\r
        Map<Character, Long> streamFreq = text.chars()\r
                .mapToObj(c -> (char) c)\r
                .collect(Collectors.groupingBy(c -> c, Collectors.counting()));\r
        streamFreq.forEach((k, v) -> System.out.println("'" + k + "' : " + v));\r
        \r
        // Find most frequent character\r
        char mostFrequent = getMostFrequentChar(text);\r
        System.out.println("\\nMost frequent character: '" + mostFrequent + "'");\r
    }\r
    \r
    // Using HashMap (supports all Unicode)\r
    public static Map<Character, Integer> getFrequency(String str) {\r
        if (str == null) return new HashMap<>();\r
        Map<Character, Integer> freq = new LinkedHashMap<>(); // LinkedHashMap preserves order\r
        for (char c : str.toCharArray()) {\r
            freq.put(c, freq.getOrDefault(c, 0) + 1);\r
        }\r
        return freq;\r
    }\r
    \r
    // Using int[] for ASCII (0-255) - faster\r
    public static int[] getFrequencyAscii(String str) {\r
        if (str == null) return new int[256];\r
        int[] freq = new int[256];\r
        for (char c : str.toCharArray()) {\r
            if (c < 256) freq[c]++;\r
        }\r
        return freq;\r
    }\r
    \r
    // Find most frequent character\r
    public static char getMostFrequentChar(String str) {\r
        if (str == null || str.isEmpty()) return '\\0';\r
        Map<Character, Integer> freq = getFrequency(str);\r
        char maxChar = '\\0';\r
        int maxCount = 0;\r
        for (Map.Entry<Character, Integer> entry : freq.entrySet()) {\r
            if (entry.getValue() > maxCount) {\r
                maxCount = entry.getValue();\r
                maxChar = entry.getKey();\r
            }\r
        }\r
        return maxChar;\r
    }\r
}`,x=()=>{const t=n("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.01]","border border-gray-100 dark:border-gray-700");return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.6s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-slide-up { animation: none; opacity: 1; transform: none; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8 space-y-8",children:[e.jsxs("div",{className:"animate-fade-slide-up text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"String Manipulation Programs"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",children:"Applying String methods to solve real problems: reversing text, checking palindromes, counting words, and analyzing character frequency."})]}),e.jsxs("div",{className:`${t} animate-fade-slide-up`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"💡"})," Why These Programs Matter"]}),e.jsx("p",{className:"leading-relaxed mb-3",children:"These classic string manipulation problems appear frequently in coding interviews, homework, and real-world applications:"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"🔄 Reverse String"}),e.jsx("p",{className:"text-sm",children:"Used in text editors, undo features, encryption, and data transformation."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"🔄 Palindrome Checker"}),e.jsx("p",{className:"text-sm",children:"Used in DNA sequence analysis, word games, and data validation."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"📊 Word Count"}),e.jsx("p",{className:"text-sm",children:"Used in text editors, word processors, SEO tools, and document analysis."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"🔢 Character Frequency"}),e.jsx("p",{className:"text-sm",children:"Used in cryptography, data compression, and text analysis (e.g., anagrams)."})]})]})]}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📊 Visual: Common String Manipulation Flow"}),e.jsx("div",{className:"flex justify-center py-4",children:e.jsx(b,{})}),e.jsxs("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Most string manipulation follows a pattern: input → process → output, using methods like ",e.jsx("code",{children:"charAt()"}),", ",e.jsx("code",{children:"substring()"}),", ",e.jsx("code",{children:"toCharArray()"}),"."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔄 1. Reverse a String"}),e.jsx("p",{className:"leading-relaxed mb-3",children:"Reversing a string is a fundamental operation. There are multiple approaches:"}),e.jsxs("ul",{className:"list-disc pl-6 space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using StringBuilder.reverse()"})," – Simplest and most efficient."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using char array"})," – Manual loop, good for learning."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using recursion"})," – Academic exercise, not for production."]})]}),e.jsx("div",{className:"mt-3 bg-gray-100 dark:bg-gray-700 p-3 rounded font-mono text-sm whitespace-pre",children:`// Method 1: StringBuilder
                String reversed = new StringBuilder(original).reverse().toString();

                // Method 2: char array
                char[] chars = original.toCharArray();
                for(int i=0, j=chars.length-1; i<j; i++, j--) {
                    char temp = chars[i]; chars[i] = chars[j]; chars[j] = temp;
                }
                String reversed2 = new String(chars);`})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔄 2. Palindrome Checker"}),e.jsx("p",{className:"leading-relaxed mb-3",children:'A palindrome reads the same forwards and backwards (e.g., "radar", "level", "A man, a plan, a canal: Panama" ignoring case and non-letters).'}),e.jsxs("ul",{className:"list-disc pl-6 space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Simple check"})," – Compare string with its reverse."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Two-pointer technique"})," – Compare first and last characters moving inward."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Alphanumeric only"})," – Ignore spaces, punctuation, and case for real palindromes."]})]}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-sm",children:"boolean isPalindrome = str.equals(new StringBuilder(str).reverse().toString());"}),e.jsx("div",{className:"mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/30 rounded",children:e.jsxs("p",{className:"text-xs",children:["💡 For case-insensitive alphanumeric: use ",e.jsx("code",{children:'replaceAll("[^a-zA-Z0-9]", "").toLowerCase()'})," first."]})})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📊 3. Count Words in a String"}),e.jsx("p",{className:"leading-relaxed mb-3",children:"Word counting is common in text processing. Edge cases include multiple spaces, leading/trailing spaces, punctuation."}),e.jsxs("ul",{className:"list-disc pl-6 space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using split()"})," – ",e.jsx("code",{children:'str.trim().split("\\\\s+")'})," handles multiple spaces."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Manual loop"})," – Count transitions from non-space to space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Handling punctuation"})," – Replace non-letter/digit with spaces before splitting."]})]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-sm",children:['String[] words = str.trim().split("\\\\s+");',e.jsx("br",{}),"int wordCount = (str.trim().isEmpty()) ? 0 : words.length;"]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔢 4. Frequency of Each Character"}),e.jsx("p",{className:"leading-relaxed mb-3",children:"Count how many times each character appears. Useful for anagrams, text analysis, and cryptography."}),e.jsxs("ul",{className:"list-disc pl-6 space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using HashMap"})," – Stores character → count."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using int[256] array"})," – For ASCII characters (more efficient)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using Java 8 streams"})," – Functional style with"," ",e.jsx("code",{children:"Collectors.groupingBy"}),"."]})]}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-sm whitespace-pre",children:`Map<Character, Integer> freq = new HashMap&lt;&gt;();
              for(char c : str.toCharArray()) {
                  freq.put(c, freq.getOrDefault(c, 0) + 1);
              }`})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"💻 Live Code Demonstrations"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(r,{fileModule:g,title:"ReverseStringDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:u,title:"PalindromeDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:p,title:"WordCountDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:f,title:"CharFrequencyDemo.java",highlightLines:[]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["🧠 ",e.jsx("strong",{children:"Try changing this:"})," Modify the input strings and observe how each algorithm handles edge cases like empty strings, spaces, punctuation."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"🎯 Tips & Tricks"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Reverse:"})," Use ",e.jsx("code",{children:"new StringBuilder(s).reverse()"})," – don't reinvent the wheel."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Palindrome:"})," Two-pointer technique avoids creating new strings."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Word count:"})," ",e.jsx("code",{children:'split("\\\\s+")'})," handles multiple spaces, but also consider punctuation."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Frequency:"})," For ASCII, ",e.jsx("code",{children:"int[256]"})," is faster than HashMap."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Edge cases:"})," Always test with empty, null, single character, and all-same-character strings."]})]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"⚠️ Common Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting to trim before word count"})," – Leading/trailing spaces cause empty words."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:'split(" ")'})," instead of regex"]})," – Doesn't handle multiple spaces."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Palindrome: not ignoring case or non-letters"}),' – "A man, a plan, a canal: Panama" is a palindrome.']}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Reversing with ",e.jsx("code",{children:"charAt"})," in loop"]})," – Inefficient; use ",e.jsx("code",{children:"toCharArray()"})," or StringBuilder."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Null checks"})," – All these programs should handle null input gracefully."]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.9s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"✅ Best Practices & Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-green-600 dark:text-green-400 mb-2",children:"Professional Habits"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-sm",children:[e.jsx("li",{children:"Write helper methods for each manipulation (reusable)."}),e.jsx("li",{children:"Handle null and empty inputs explicitly."}),e.jsx("li",{children:"Use StringBuilder for performance-critical manipulations."}),e.jsxs("li",{children:["Prefer built-in methods (",e.jsx("code",{children:"reverse()"}),", ",e.jsx("code",{children:"split()"}),") over manual loops unless teaching."]}),e.jsx("li",{children:"Add comments explaining edge case handling."})]})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-blue-600 dark:text-blue-400 mb-2",children:"Student Checklist"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-1 text-sm",children:[e.jsx("li",{children:"✅ I can reverse a string using StringBuilder and manually."}),e.jsx("li",{children:"✅ I can check if a string is a palindrome (including case-insensitive)."}),e.jsx("li",{children:"✅ I can count words correctly handling multiple spaces."}),e.jsx("li",{children:"✅ I can compute character frequency using HashMap."}),e.jsx("li",{children:"✅ I test my programs with edge cases (empty, null, single char)."})]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"1.0s"},children:e.jsx(i,{title:"String Manipulation Programs – FAQs",questions:m})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"1.1s"},children:e.jsx(s,{note:"These problems are excellent for developing algorithmic thinking. Start with reverse (easy), then palindrome (slightly harder with normalization), then word count (edge cases), and finally frequency (data structures). Have students implement each in at least two ways. Emphasize testing with weird inputs: empty string, all spaces, punctuation. Relate to real-world: counting words in an essay, checking palindromes in DNA, frequency analysis in cryptograms."})})]})]})},b=()=>e.jsx("div",{className:"inline-block p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 hover:shadow-lg",children:e.jsxs("svg",{width:"550",height:"180",viewBox:"0 0 550 180",xmlns:"http://www.w3.org/2000/svg",className:"max-w-full",children:[e.jsx("rect",{x:"30",y:"20",width:"100",height:"40",rx:"6",fill:"#DBEAFE",stroke:"#3B82F6",strokeWidth:"1.5"}),e.jsx("text",{x:"80",y:"44",textAnchor:"middle",fontSize:"12",fill:"#1E3A8A",children:"Input String"}),e.jsx("path",{d:"M130 40 L170 40",stroke:"#F59E0B",strokeWidth:"2",markerEnd:"url(#flowArrow)"}),e.jsx("rect",{x:"175",y:"15",width:"100",height:"50",rx:"6",fill:"#FEF3C7",stroke:"#F59E0B",strokeWidth:"1.5"}),e.jsx("text",{x:"225",y:"35",textAnchor:"middle",fontSize:"11",fontWeight:"bold",fill:"#92400E",children:"Process"}),e.jsx("text",{x:"225",y:"52",textAnchor:"middle",fontSize:"10",fill:"#92400E",children:"(loop / split / map)"}),e.jsx("path",{d:"M275 40 L315 40",stroke:"#10B981",strokeWidth:"2",markerEnd:"url(#flowArrowGreen)"}),e.jsx("rect",{x:"320",y:"20",width:"100",height:"40",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"1.5"}),e.jsx("text",{x:"370",y:"44",textAnchor:"middle",fontSize:"12",fill:"#064E3B",children:"Output"}),e.jsx("text",{x:"225",y:"100",textAnchor:"middle",fontSize:"11",fill:"#6B7280",children:"Examples:"}),e.jsx("text",{x:"225",y:"118",textAnchor:"middle",fontSize:"10",fill:"#6B7280",children:'Reverse → "olleH"'}),e.jsx("text",{x:"225",y:"136",textAnchor:"middle",fontSize:"10",fill:"#6B7280",children:"Palindrome → true/false"}),e.jsx("text",{x:"225",y:"154",textAnchor:"middle",fontSize:"10",fill:"#6B7280",children:"Word Count → 5"}),e.jsxs("text",{x:"225",y:"172",textAnchor:"middle",fontSize:"10",fill:"#6B7280",children:["  Frequency → ","{a:2, b:1}"]}),e.jsxs("defs",{children:[e.jsx("marker",{id:"flowArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#F59E0B"})}),e.jsx("marker",{id:"flowArrowGreen",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#10B981"})})]})]})}),O=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=[{question:"What is StringBuffer in Java?",shortAnswer:"A mutable, thread-safe sequence of characters.",explanation:"StringBuffer allows modification without creating new objects. It is part of java.lang and is synchronized.",hint:"Think of it as a mutable version of String.",level:"basic",codeExample:`StringBuffer sb = new StringBuffer("Hello");
sb.append(" World");`},{question:"How is StringBuffer different from String?",shortAnswer:"String is immutable; StringBuffer is mutable.",explanation:"Operations on String create new objects; StringBuffer modifies the same object.",hint:"StringBuffer is efficient for many changes.",level:"basic",codeExample:`String s = "Hi"; s += "!"; // new object
StringBuffer sb = new StringBuffer("Hi"); sb.append("!"); // same object`},{question:"Is StringBuffer thread-safe?",shortAnswer:"Yes, all its public methods are synchronized.",explanation:"This makes it safe to use in multi-threaded environments, but adds performance overhead.",hint:"For single-threaded, use StringBuilder.",level:"intermediate",codeExample:`// Safe to share across threads
StringBuffer sb = new StringBuffer();
// multiple threads can call sb.append()`},{question:"What is the default initial capacity of StringBuffer?",shortAnswer:"16 characters.",explanation:"When you create a StringBuffer with no-arg constructor, it allocates internal char array of size 16.",hint:"Capacity grows automatically when needed.",level:"basic",codeExample:`StringBuffer sb = new StringBuffer();
System.out.println(sb.capacity()); // 16`},{question:"What is the difference between length() and capacity()?",shortAnswer:"length() is number of characters; capacity() is size of internal array.",explanation:"length <= capacity always. Capacity grows automatically when length exceeds it.",hint:"Pre‑sizing capacity avoids resizing overhead.",level:"intermediate",codeExample:`StringBuffer sb = new StringBuffer(5);
sb.append("abc"); // length=3, capacity=5`},{question:"How to convert a StringBuffer to a String?",shortAnswer:"Using toString() method.",explanation:"toString() returns a new String object containing the characters from the buffer.",hint:"Don't forget to call toString() when a String is needed.",level:"basic",codeExample:`StringBuffer sb = new StringBuffer("Hello");
String str = sb.toString();`},{question:"What does the append() method do?",shortAnswer:"Adds the specified string (or other type) to the end of the buffer.",explanation:"Append returns the same StringBuffer object, allowing chaining.",hint:"It modifies the buffer, returns this.",level:"basic",codeExample:'sb.append("Hello").append(" ").append("World");'},{question:"How to insert a string at a specific position?",shortAnswer:"Use insert(int offset, String str).",explanation:"Inserts the string at the specified offset, shifting subsequent characters.",hint:"Offset must be between 0 and length().",level:"basic",codeExample:`StringBuffer sb = new StringBuffer("HelloWorld");
sb.insert(5, " "); // "Hello World"`},{question:"How to delete characters from a StringBuffer?",shortAnswer:"Use delete(int start, int end) or deleteCharAt(int index).",explanation:"delete removes characters from start (inclusive) to end (exclusive).",hint:"deleteCharAt removes a single character.",level:"basic",codeExample:"sb.delete(2, 5); // removes indices 2-4"},{question:"What does reverse() do on StringBuffer?",shortAnswer:"Reverses the sequence of characters in the buffer.",explanation:"Modifies the buffer in place and returns the same object.",hint:"Useful for palindromes or string reversal.",level:"basic",codeExample:`StringBuffer sb = new StringBuffer("abc");
sb.reverse(); // "cba"`},{question:"Can you chain methods on StringBuffer?",shortAnswer:"Yes, because most methods return the same StringBuffer instance.",explanation:'Chaining allows concise code: sb.append("a").append("b").reverse();',hint:"Fluent interface style.",level:"basic",codeExample:'sb.append("Hello").insert(5, " ").reverse();'},{question:"What happens if you exceed the capacity of a StringBuffer?",shortAnswer:"The capacity automatically increases (usually doubles, plus some).",explanation:"A new larger internal array is allocated and characters are copied.",hint:"Pre‑sizing reduces these expensive copies.",level:"intermediate",codeExample:`StringBuffer sb = new StringBuffer(2);
sb.append("abc"); // capacity increases`},{question:"How to ensure a minimum capacity?",shortAnswer:"Use ensureCapacity(int minimumCapacity).",explanation:"If current capacity is less than minimum, it increases capacity.",hint:"Call this before a large append to avoid multiple resizes.",level:"intermediate",codeExample:"sb.ensureCapacity(1000); // now can append 1000 chars efficiently"},{question:"What is the difference between StringBuffer and StringBuilder?",shortAnswer:"StringBuffer is thread-safe (synchronized); StringBuilder is not.",explanation:"StringBuilder is faster but not safe for multi-threaded use.",hint:"Use StringBuilder for single-threaded code.",level:"intermediate",codeExample:"StringBuilder sb = new StringBuilder(); // preferred in single thread"},{question:"Is StringBuffer obsolete?",shortAnswer:"No, but StringBuilder is preferred for new single-threaded code.",explanation:"StringBuffer is still used in legacy code and when thread-safety is required.",hint:"New projects should use StringBuilder unless sharing across threads.",level:"intermediate",codeExample:"// Legacy code may still use StringBuffer"},{question:"Can StringBuffer be used as a key in HashMap?",shortAnswer:"Not recommended because it is mutable and hashcode may change.",explanation:"If you modify the buffer after adding it to a map, the key becomes lost.",hint:"Use String instead for map keys.",level:"expert",codeExample:`// Bad: mutable keys
Map<StringBuffer, String> map = new HashMap<>();`},{question:"What is the return type of substring() on StringBuffer?",shortAnswer:"String (immutable), not StringBuffer.",explanation:"substring() returns a new String object, not a mutable buffer.",hint:"If you need mutable substring, create a new StringBuffer from it.",level:"intermediate",codeExample:"String sub = sb.substring(2, 5); // returns String"},{question:"How to replace a portion of a StringBuffer?",shortAnswer:"Using replace(int start, int end, String str).",explanation:"Replaces characters from start to end-1 with the given string.",hint:"The replacement string can be of different length.",level:"intermediate",codeExample:'sb.replace(0, 5, "Hello"); // replaces first 5 chars'},{question:"What is the time complexity of append()?",shortAnswer:"Amortized O(1) – constant time on average.",explanation:"Occasional O(n) when capacity increases and array is copied.",hint:"Pre‑sizing reduces those O(n) resizes.",level:"advanced",codeExample:"// Most appends are fast"},{question:"Can StringBuffer handle null?",shortAnswer:'append(null) converts null to the string "null". insert(null) also works.',explanation:'Similar to String concatenation, null becomes "null".',hint:'Be careful – you might get "null" unexpectedly.',level:"intermediate",codeExample:`StringBuffer sb = new StringBuffer();
sb.append(null); // "null"`},{question:"How to get the character at a specific index?",shortAnswer:"Using charAt(int index).",explanation:"Returns the char at the given position (0-based).",hint:"Throws IndexOutOfBoundsException if invalid.",level:"basic",codeExample:"char ch = sb.charAt(0);"},{question:"How to set a character at a specific index?",shortAnswer:"Using setCharAt(int index, char ch).",explanation:"Replaces the character at the specified index.",hint:"Void method – does not return the buffer.",level:"basic",codeExample:"sb.setCharAt(0, 'H');"},{question:"What is the indexOf() method in StringBuffer?",shortAnswer:"Returns the index of the first occurrence of a substring.",explanation:"Similar to String.indexOf(). Returns -1 if not found.",hint:"Also lastIndexOf() for last occurrence.",level:"intermediate",codeExample:'int pos = sb.indexOf("World");'},{question:"Can you compare two StringBuffer objects?",shortAnswer:"Use toString().equals() because StringBuffer doesn't override equals().",explanation:"StringBuffer inherits Object.equals(), which compares references, not content.",hint:"Convert to String first for content comparison.",level:"intermediate",codeExample:"if(sb1.toString().equals(sb2.toString())) { ... }"},{question:"What is the performance impact of synchronization in StringBuffer?",shortAnswer:"Slower than StringBuilder (typically 2-3x in benchmarks).",explanation:"Each method acquires a lock, causing overhead even when not needed.",hint:"Avoid in performance-critical single-threaded code.",level:"advanced",codeExample:"// StringBuilder is much faster"},{question:"How to clear a StringBuffer?",shortAnswer:"sb.setLength(0); or sb.delete(0, sb.length());",explanation:"setLength(0) is more efficient as it just resets the length counter.",hint:"Both reuse the same internal array.",level:"intermediate",codeExample:"sb.setLength(0); // clears content"},{question:"What is the difference between delete and deleteCharAt?",shortAnswer:"delete removes a range; deleteCharAt removes a single character.",explanation:"delete is more flexible; deleteCharAt is convenient for single index.",hint:"delete(0, sb.length()) clears everything.",level:"basic",codeExample:"sb.deleteCharAt(5); // removes 6th character"},{question:"Can StringBuffer be used with try-with-resources?",shortAnswer:"No, it does not implement AutoCloseable.",explanation:"StringBuffer doesn't hold system resources that need closing.",hint:"No need to close it.",level:"basic",codeExample:"// Not applicable"},{question:"What is the purpose of getChars() in StringBuffer?",shortAnswer:"Copies characters from the buffer into a destination char array.",explanation:"Useful when you need to extract a portion into an existing array.",hint:"More efficient than repeated charAt() calls.",level:"advanced",codeExample:`char[] dst = new char[5];
sb.getChars(0, 5, dst, 0);`},{question:"How to create a StringBuffer from a CharSequence?",shortAnswer:"Use new StringBuffer(CharSequence cs).",explanation:"Accepts any CharSequence (String, StringBuilder, etc.).",hint:"Allows conversion from other mutable sequences.",level:"intermediate",codeExample:`StringBuilder sb = new StringBuilder("Hi");
StringBuffer sbf = new StringBuffer(sb);`}],S=`// topic7_files/StringBufferBasics.java\r
public class StringBufferBasics {\r
    public static void main(String[] args) {\r
        // Different constructors\r
        StringBuffer empty = new StringBuffer();\r
        System.out.println("Empty buffer capacity: " + empty.capacity()); // 16\r
        \r
        StringBuffer withCapacity = new StringBuffer(50);\r
        System.out.println("Custom capacity: " + withCapacity.capacity()); // 50\r
        \r
        StringBuffer withString = new StringBuffer("Swadeep");\r
        System.out.println("Buffer with string: " + withString);\r
        System.out.println("Length: " + withString.length());\r
        System.out.println("Capacity: " + withString.capacity()); // length + 16\r
        \r
        // Appending\r
        withString.append(" from Barrackpore");\r
        System.out.println("\\nAfter append: " + withString);\r
        \r
        // Inserting\r
        withString.insert(0, "Student: ");\r
        System.out.println("After insert: " + withString);\r
        \r
        // Deleting\r
        withString.delete(0, 9); // remove "Student: "\r
        System.out.println("After delete: " + withString);\r
        \r
        // Reversing\r
        withString.reverse();\r
        System.out.println("After reverse: " + withString);\r
        withString.reverse(); // back to original\r
        \r
        // Convert to String\r
        String immutable = withString.toString();\r
        System.out.println("As String: " + immutable);\r
    }\r
}`,j=`// topic7_files/StringBufferMethods.java\r
public class StringBufferMethods {\r
    public static void main(String[] args) {\r
        StringBuffer sb = new StringBuffer("Hello World");\r
        \r
        // length() and capacity()\r
        System.out.println("Original: " + sb);\r
        System.out.println("length: " + sb.length());\r
        System.out.println("capacity: " + sb.capacity());\r
        \r
        // charAt() and setCharAt()\r
        System.out.println("charAt(0): " + sb.charAt(0));\r
        sb.setCharAt(0, 'h');\r
        System.out.println("After setCharAt(0,'h'): " + sb);\r
        \r
        // substring()\r
        String sub = sb.substring(6); // from index 6 to end\r
        System.out.println("substring(6): " + sub);\r
        String subRange = sb.substring(0, 5);\r
        System.out.println("substring(0,5): " + subRange);\r
        \r
        // replace()\r
        sb.replace(0, 5, "Hi");\r
        System.out.println("After replace(0,5,'Hi'): " + sb);\r
        \r
        // delete() and deleteCharAt()\r
        sb.delete(2, 5); // delete indices 2-4\r
        System.out.println("After delete(2,5): " + sb);\r
        sb.deleteCharAt(0);\r
        System.out.println("After deleteCharAt(0): " + sb);\r
        \r
        // ensureCapacity()\r
        System.out.println("\\nBefore ensureCapacity, capacity: " + sb.capacity());\r
        sb.ensureCapacity(100);\r
        System.out.println("After ensureCapacity(100): " + sb.capacity());\r
        \r
        // indexOf()\r
        sb = new StringBuffer("Java is fun, Java is powerful");\r
        int firstJava = sb.indexOf("Java");\r
        int secondJava = sb.indexOf("Java", firstJava + 1);\r
        System.out.println("\\nFirst 'Java' at: " + firstJava);\r
        System.out.println("Second 'Java' at: " + secondJava);\r
        \r
        // lastIndexOf()\r
        int lastJava = sb.lastIndexOf("Java");\r
        System.out.println("Last 'Java' at: " + lastJava);\r
        \r
        // getChars()\r
        char[] dest = new char[4];\r
        sb.getChars(0, 4, dest, 0);\r
        System.out.print("getChars(0,4): ");\r
        for(char c : dest) System.out.print(c);\r
        System.out.println();\r
    }\r
}`,w=`// topic7_files/StringBufferVsString.java\r
public class StringBufferVsString {\r
    public static void main(String[] args) {\r
        // Performance comparison for 100,000 concatenations\r
        int iterations = 100000;\r
        \r
        // String (bad)\r
        long start = System.nanoTime();\r
        String str = "";\r
        for (int i = 0; i < iterations; i++) {\r
            str += "a";\r
        }\r
        long end = System.nanoTime();\r
        System.out.println("String time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // StringBuffer (good)\r
        start = System.nanoTime();\r
        StringBuffer sb = new StringBuffer(iterations);\r
        for (int i = 0; i < iterations; i++) {\r
            sb.append("a");\r
        }\r
        String result = sb.toString();\r
        end = System.nanoTime();\r
        System.out.println("StringBuffer time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // StringBuffer with pre-sizing\r
        start = System.nanoTime();\r
        StringBuffer sbPre = new StringBuffer(iterations);\r
        for (int i = 0; i < iterations; i++) {\r
            sbPre.append("a");\r
        }\r
        String resultPre = sbPre.toString();\r
        end = System.nanoTime();\r
        System.out.println("StringBuffer (pre-sized) time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // Memory demonstration: String creates many objects\r
        System.out.println("\\nString creates " + iterations + " intermediate objects.");\r
        System.out.println("StringBuffer creates 1 object (plus occasional array resizes).");\r
        \r
        // Real-world example: building a log message from multiple sources\r
        StringBuffer log = new StringBuffer();\r
        log.append("[INFO] ").append("User ").append("Swadeep").append(" logged in at ");\r
        log.append(java.time.LocalTime.now());\r
        System.out.println("\\nLog entry: " + log);\r
        \r
        // Thread-safety demonstration (conceptual)\r
        System.out.println("\\nStringBuffer is safe to share across threads.");\r
        System.out.println("String is immutable and also thread-safe.");\r
        System.out.println("StringBuilder is NOT thread-safe.");\r
    }\r
}`,v=()=>{const t=n("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.01]","border border-gray-100 dark:border-gray-700");return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.6s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-slide-up { animation: none; opacity: 1; transform: none; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8 space-y-8",children:[e.jsxs("div",{className:"animate-fade-slide-up text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"StringBuffer Class and Its Features"}),e.jsxs("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",children:[e.jsx("code",{children:"StringBuffer"})," is a mutable, thread-safe alternative to ",e.jsx("code",{children:"String"}),". It allows efficient string manipulation without creating new objects."]})]}),e.jsxs("div",{className:`${t} animate-fade-slide-up`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🧵"})," What is StringBuffer?"]}),e.jsxs("p",{className:"leading-relaxed mb-4",children:[e.jsx("code",{children:"StringBuffer"})," is a mutable sequence of characters. Unlike ",e.jsx("code",{children:"String"}),", which is immutable and creates a new object for every modification,",e.jsx("code",{children:"StringBuffer"})," allows you to modify the same object without allocating new memory. It is part of the ",e.jsx("code",{children:"java.lang"})," package and is ",e.jsx("strong",{children:"thread-safe"}),"(all its public methods are synchronized)."]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl",children:[e.jsxs("code",{className:"block text-sm",children:['StringBuffer sb = new StringBuffer("Hello");',e.jsx("br",{}),'sb.append(" World");  // modifies sb itself',e.jsx("br",{}),'System.out.println(sb); // "Hello World"']}),e.jsx("p",{className:"text-sm mt-2",children:"✅ The original object is changed – no new object is created."})]}),e.jsx("div",{className:"mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Think about:"})," If you need to build a string in a multi‑threaded environment (e.g., logging from multiple threads), ",e.jsx("code",{children:"StringBuffer"})," is safe but slower. For single‑threaded code, ",e.jsx("code",{children:"StringBuilder"})," is faster."]})})]}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🏗️ Constructors and Initial Capacity"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-3",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"StringBuffer()"}),e.jsxs("p",{className:"text-sm",children:["Creates empty buffer with initial capacity ",e.jsx("strong",{children:"16"})," characters."]}),e.jsx("code",{className:"block text-xs mt-1",children:"StringBuffer sb = new StringBuffer();"})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"StringBuffer(int capacity)"}),e.jsx("p",{className:"text-sm",children:"Creates empty buffer with specified initial capacity."}),e.jsx("code",{className:"block text-xs mt-1",children:"StringBuffer sb = new StringBuffer(100);"})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"StringBuffer(String str)"}),e.jsx("p",{className:"text-sm",children:"Creates buffer with content of str, capacity = str.length() + 16."}),e.jsx("code",{className:"block text-xs mt-1",children:'StringBuffer sb = new StringBuffer("Hello");'})]})]}),e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["🎯 ",e.jsx("strong",{children:"Pro Tip:"})," Pre‑size the buffer if you know the final length to avoid multiple internal array resizes."]})})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"👁️ Visual: StringBuffer Mutability"}),e.jsx("div",{className:"flex justify-center py-4",children:e.jsx(B,{})}),e.jsxs("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:[e.jsx("code",{children:"StringBuffer"})," modifies the same object; ",e.jsx("code",{children:"String"})," creates a new object for each change."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔧 Important Methods of StringBuffer"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-100 dark:bg-gray-700",children:[e.jsx("th",{className:"p-2 text-left",children:"Method"}),e.jsx("th",{className:"p-2 text-left",children:"Return Type"}),e.jsx("th",{className:"p-2 text-left",children:"Description"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"append(String s)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Adds string to the end"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"insert(int offset, String s)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Inserts string at position"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"delete(int start, int end)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Removes characters from start to end-1"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"deleteCharAt(int index)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Removes character at index"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"reverse()"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Reverses the sequence"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"replace(int start, int end, String str)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Replaces characters with new string"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"substring(int start)"})}),e.jsx("td",{className:"p-2",children:"String"}),e.jsx("td",{className:"p-2",children:"Returns substring (immutable)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"capacity()"})}),e.jsx("td",{className:"p-2",children:"int"}),e.jsx("td",{className:"p-2",children:"Returns current capacity"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"ensureCapacity(int min)"})}),e.jsx("td",{className:"p-2",children:"void"}),e.jsx("td",{className:"p-2",children:"Ensures capacity at least min"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"length()"})}),e.jsx("td",{className:"p-2",children:"int"}),e.jsx("td",{className:"p-2",children:"Returns number of characters"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"charAt(int index)"})}),e.jsx("td",{className:"p-2",children:"char"}),e.jsx("td",{className:"p-2",children:"Returns character at index"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"setCharAt(int index, char ch)"})}),e.jsx("td",{className:"p-2",children:"void"}),e.jsx("td",{className:"p-2",children:"Replaces character at index"})]})]})]})}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Note: Most methods return the same ",e.jsx("code",{children:"StringBuffer"})," object, allowing method chaining."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"💻 Live Code Demonstrations"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(r,{fileModule:S,title:"StringBufferBasics.java",highlightLines:[]}),e.jsx(r,{fileModule:j,title:"StringBufferMethods.java",highlightLines:[]}),e.jsx(r,{fileModule:w,title:"StringBufferVsString.java",highlightLines:[]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["🧠 ",e.jsx("strong",{children:"Try changing this:"})," Modify the buffer size and watch how ",e.jsx("code",{children:"capacity()"})," grows automatically."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔒 Thread-Safety in StringBuffer"}),e.jsxs("p",{className:"leading-relaxed mb-3",children:["All public methods of ",e.jsx("code",{children:"StringBuffer"})," are ",e.jsx("strong",{children:"synchronized"}),", meaning only one thread can execute a method on the same instance at a time. This makes it safe to use in multi‑threaded environments (e.g., multiple threads appending to the same log buffer). However, synchronization comes with a performance cost."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"✅ When to Use StringBuffer"}),e.jsxs("ul",{className:"list-disc pl-4 text-sm mt-1",children:[e.jsx("li",{children:"Shared across multiple threads"}),e.jsx("li",{children:"Legacy code that expects StringBuffer"}),e.jsx("li",{children:"When thread‑safety is a requirement"})]})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"⚠️ When to Avoid StringBuffer"}),e.jsxs("ul",{className:"list-disc pl-4 text-sm mt-1",children:[e.jsx("li",{children:"Single‑threaded code (use StringBuilder)"}),e.jsx("li",{children:"Performance‑critical sections"}),e.jsx("li",{children:"New development without thread‑sharing"})]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"⚠️ Common Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Using StringBuffer when StringBuilder is sufficient"})," – paying unnecessary synchronization cost."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Forgetting to call ",e.jsx("code",{children:"toString()"})]})," when a String is required."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not pre‑sizing the buffer"})," – causing multiple resizes and copying."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Assuming ",e.jsx("code",{children:"substring()"})," returns a mutable sequence"]})," – it returns a String (immutable)."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:"capacity()"})," as the length"]})," – capacity is not the same as length."]})]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Pre‑size StringBuffer"})," when you know the final length."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"StringBuilder"})," for single‑threaded code"]})," – it's faster."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Chain methods"})," for cleaner code: ",e.jsx("code",{children:'sb.append("a").append("b")'}),"."]}),e.jsx("li",{children:e.jsxs("strong",{children:["Call ",e.jsx("code",{children:"toString()"})," only when you need an immutable String."]})}),e.jsx("li",{children:e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"ensureCapacity()"})," to avoid repeated resizing."]})})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📝 Student Checklist – StringBuffer"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-5",children:[e.jsxs("li",{children:["✅ I know ",e.jsx("code",{children:"StringBuffer"})," is mutable and thread‑safe."]}),e.jsxs("li",{children:["✅ I can create a ",e.jsx("code",{children:"StringBuffer"})," with default or custom capacity."]}),e.jsxs("li",{children:["✅ I can append, insert, delete, and reverse using ",e.jsx("code",{children:"StringBuffer"})," methods."]}),e.jsxs("li",{children:["✅ I understand the difference between ",e.jsx("code",{children:"length()"})," and ",e.jsx("code",{children:"capacity()"}),"."]}),e.jsxs("li",{children:["✅ I know when to use ",e.jsx("code",{children:"StringBuffer"})," vs ",e.jsx("code",{children:"StringBuilder"}),"."]}),e.jsxs("li",{children:["✅ I can convert a ",e.jsx("code",{children:"StringBuffer"})," to ",e.jsx("code",{children:"String"})," using ",e.jsx("code",{children:"toString()"}),"."]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.9s"},children:e.jsx(i,{title:"StringBuffer – FAQs",questions:y})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"1.0s"},children:e.jsx(s,{note:"Emphasize the mutability difference by comparing String and StringBuffer side‑by‑side. Show the performance impact in a loop. Clarify that thread‑safety is rarely needed for beginners, but it's the key distinction from StringBuilder. Use real‑world example: building a log message from multiple threads (e.g., a chat server). Also demonstrate capacity growth and why pre‑sizing matters."})})]})]})},B=()=>e.jsx("div",{className:"inline-block p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 hover:shadow-lg",children:e.jsxs("svg",{width:"650",height:"260",viewBox:"0 0 650 260",xmlns:"http://www.w3.org/2000/svg",className:"max-w-full",children:[e.jsx("text",{x:"170",y:"30",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"#EF4444",children:"String (Immutable)"}),e.jsx("rect",{x:"70",y:"45",width:"100",height:"40",rx:"6",fill:"#FEE2E2",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"120",y:"69",textAnchor:"middle",fontSize:"12",fill:"#991B1B",children:'"Hi"'}),e.jsx("path",{d:"M170 65 L210 65",stroke:"#EF4444",strokeWidth:"2",markerEnd:"url(#redArrow)"}),e.jsx("rect",{x:"215",y:"45",width:"100",height:"40",rx:"6",fill:"#FEE2E2",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"265",y:"69",textAnchor:"middle",fontSize:"12",fill:"#991B1B",children:'"Hi!"'}),e.jsx("text",{x:"120",y:"105",textAnchor:"middle",fontSize:"10",fill:"#EF4444",children:"original"}),e.jsx("text",{x:"265",y:"105",textAnchor:"middle",fontSize:"10",fill:"#EF4444",children:"new object"}),e.jsx("text",{x:"170",y:"160",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"#10B981",children:"StringBuffer (Mutable)"}),e.jsx("rect",{x:"70",y:"175",width:"100",height:"40",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"2"}),e.jsx("text",{x:"120",y:"199",textAnchor:"middle",fontSize:"12",fill:"#064E3B",children:'"Hi"'}),e.jsx("path",{d:"M170 195 L200 195",stroke:"#10B981",strokeWidth:"2",markerEnd:"url(#greenArrow)"}),e.jsx("rect",{x:"205",y:"175",width:"100",height:"40",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"2",strokeDasharray:"4"}),e.jsx("text",{x:"255",y:"199",textAnchor:"middle",fontSize:"12",fill:"#064E3B",children:'"Hi!"'}),e.jsx("text",{x:"120",y:"235",textAnchor:"middle",fontSize:"10",fill:"#10B981",children:"same object"}),e.jsx("text",{x:"255",y:"235",textAnchor:"middle",fontSize:"10",fill:"#10B981",children:"(modified in place)"}),e.jsxs("defs",{children:[e.jsx("marker",{id:"redArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#EF4444"})}),e.jsx("marker",{id:"greenArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#10B981"})})]})]})}),P=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),N=[{question:"What does it mean for a string to be immutable?",shortAnswer:"Once created, the content cannot be changed.",explanation:"Any method that appears to modify the string actually creates a new string object.",hint:"The original object stays the same forever.",level:"basic",codeExample:'String s = "Hi"; s.toUpperCase(); // s is still "Hi"'},{question:"What does it mean for a string to be mutable?",shortAnswer:"The content can be changed after creation.",explanation:"Methods like append, insert, delete modify the same object without creating new ones.",hint:"You can edit the string in place.",level:"basic",codeExample:'StringBuilder sb = new StringBuilder("Hi"); sb.append("!"); // sb becomes "Hi!"'},{question:"What are the mutable string classes in Java?",shortAnswer:"StringBuilder and StringBuffer.",explanation:"Both provide methods to modify the character sequence without creating new objects.",hint:"StringBuilder is faster; StringBuffer is thread‑safe.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); StringBuffer sbf = new StringBuffer();"},{question:"Why is String immutable in Java?",shortAnswer:"For security, String Pool caching, hashcode caching, and thread‑safety.",explanation:"Immutability allows strings to be shared safely and used as reliable map keys.",hint:"Many benefits come from this design decision.",level:"intermediate",codeExample:"// Immutable strings can be shared without defensive copying"},{question:"When should I use StringBuilder instead of String?",shortAnswer:"When you need to modify the string many times (e.g., inside loops).",explanation:"StringBuilder avoids creating many intermediate objects, improving performance.",hint:"For a few concatenations, String is fine.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); for(int i=0;i<1000;i++) sb.append(i);"},{question:"What is the performance difference between String and StringBuilder?",shortAnswer:"StringBuilder is much faster for many concatenations (O(n) vs O(n²)).",explanation:"String creates a new object each time; StringBuilder modifies the same object.",hint:"The difference grows with the number of operations.",level:"intermediate",codeExample:"// 10,000 concatenations: String ~500ms, StringBuilder ~2ms"},{question:"Can a mutable string be used as a HashMap key?",shortAnswer:"Not recommended. If the key changes, the entry becomes lost.",explanation:"HashCode of a mutable object can change, breaking hash‑based collections.",hint:"Use String (immutable) for map keys.",level:"intermediate",codeExample:'// Bad: StringBuilder key = new StringBuilder("a"); map.put(key, 1); key.append("b"); // now lost'},{question:"Is StringBuilder thread‑safe?",shortAnswer:"No, it is not synchronized.",explanation:"Use StringBuffer if you need thread‑safety; otherwise StringBuilder is faster.",hint:"Don't share StringBuilder across threads without external synchronization.",level:"basic",codeExample:"// Not safe: two threads calling append on same StringBuilder"},{question:"Is String thread‑safe?",shortAnswer:"Yes, because it is immutable.",explanation:"Since the content cannot change, multiple threads can read the same string safely.",hint:"No synchronization needed for reading.",level:"basic",codeExample:"// Safe to share String across threads"},{question:"What happens when you append to a StringBuilder?",shortAnswer:"The internal char array is modified (or expanded if needed).",explanation:"No new StringBuilder object is created; the same object is updated.",hint:"That's why it's efficient.",level:"basic",codeExample:'StringBuilder sb = new StringBuilder("a"); sb.append("b"); // same sb object'},{question:"How does the compiler optimize string concatenation with +?",shortAnswer:"For simple concatenations, it uses StringBuilder under the hood.",explanation:'String s = "a" + "b" + "c"; becomes new StringBuilder().append(...).toString();',hint:"But in loops, it creates a new StringBuilder each iteration.",level:"intermediate",codeExample:"// Compiler translates: String s = a + b + c; to StringBuilder"},{question:"Why is StringBuffer slower than StringBuilder?",shortAnswer:"Because its methods are synchronized (thread‑safe overhead).",explanation:"Each method acquires a lock, which adds overhead even in single‑threaded code.",hint:"Use StringBuilder unless you need thread‑safety.",level:"intermediate",codeExample:"// StringBuilder is ~2-3x faster in benchmarks"},{question:"Can I convert a StringBuilder to a String?",shortAnswer:"Yes, using toString().",explanation:"toString() creates a new immutable String from the mutable buffer.",hint:"After conversion, changes to StringBuilder don't affect the String.",level:"basic",codeExample:"String result = sb.toString();"},{question:"Can I convert a String to a StringBuilder?",shortAnswer:"Yes, using new StringBuilder(String).",explanation:"Creates a mutable copy of the immutable string.",hint:"Useful when you need to modify an existing string.",level:"basic",codeExample:'StringBuilder sb = new StringBuilder("Hello");'},{question:"What is the default capacity of StringBuilder?",shortAnswer:"16 characters.",explanation:"When you create StringBuilder() without arguments, it allocates an internal array of size 16.",hint:"Pre‑size to avoid resizing.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); // capacity 16"},{question:"Does immutability guarantee thread‑safety?",shortAnswer:"Yes, for the object's state (since it never changes).",explanation:"Multiple threads can read an immutable object without synchronization.",hint:"But the variable reference can still be changed by threads.",level:"intermediate",codeExample:"// String is safe to share; the reference variable may need synchronization"},{question:"Why does StringBuilder return itself from append()?",shortAnswer:"To allow method chaining (fluent interface).",explanation:'Returning this lets you write sb.append("a").append("b").append("c");',hint:"Improves readability.",level:"basic",codeExample:'sb.append("Hello").append(" ").append("World");'},{question:"What is the difference between length() and capacity() in StringBuilder?",shortAnswer:"length() is the number of characters used; capacity() is the size of internal array.",explanation:"length <= capacity always. Capacity grows automatically when needed.",hint:"Pre‑sizing capacity avoids costly resizes.",level:"intermediate",codeExample:"StringBuilder sb = new StringBuilder(100); // capacity 100, length 0"},{question:"How to clear a StringBuilder?",shortAnswer:"sb.setLength(0); or sb.delete(0, sb.length());",explanation:"setLength(0) is more efficient; it just resets the length counter.",hint:"The internal array is reused.",level:"intermediate",codeExample:"sb.setLength(0); // clears content"},{question:"Can I use StringBuilder with try‑with‑resources?",shortAnswer:"No, it doesn't implement AutoCloseable.",explanation:"StringBuilder doesn't hold system resources that need closing.",hint:"No need to close it.",level:"basic",codeExample:"// Not applicable"},{question:'What is the output of: String s = "abc"; s.concat("def"); System.out.println(s);',shortAnswer:"abc",explanation:"concat() returns a new string but is not assigned, so s unchanged.",hint:"Immutable – original unaffected.",level:"basic",codeExample:"// Output: abc"},{question:'What is the output of: StringBuilder sb = new StringBuilder("abc"); sb.append("def"); System.out.println(sb);',shortAnswer:"abcdef",explanation:"append() modifies the same StringBuilder object.",hint:"Mutable – content changed.",level:"basic",codeExample:"// Output: abcdef"},{question:"Can we make a custom class immutable?",shortAnswer:"Yes, by making fields final, not providing setters, and ensuring no method can modify internal state.",explanation:"Also make the class final to prevent subclassing that could add mutability.",hint:"Follow the same pattern as String.",level:"advanced",codeExample:"public final class ImmutablePoint { private final int x, y; ... }"},{question:"What is the memory impact of using String vs StringBuilder?",shortAnswer:"String creates more objects, leading to higher GC pressure.",explanation:"Each String concatenation creates a new object; StringBuilder reuses the same object.",hint:"For many operations, StringBuilder reduces memory churn.",level:"intermediate",codeExample:"// String: many short‑lived objects; StringBuilder: few long‑lived"},{question:"Is there a performance difference between StringBuilder and StringBuffer in single‑threaded code?",shortAnswer:"Yes, StringBuilder is significantly faster.",explanation:"StringBuffer's synchronization adds overhead even when not needed.",hint:"Prefer StringBuilder for single‑threaded.",level:"intermediate",codeExample:"// StringBuilder is the default choice"},{question:"What happens if I call reverse() on an empty StringBuilder?",shortAnswer:"Nothing – it remains empty.",explanation:"reverse() on an empty or single‑character buffer returns the same buffer.",hint:"No error.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); sb.reverse(); // still empty"},{question:"Can I use a StringBuilder as a return value from a method?",shortAnswer:"Yes, but it breaks encapsulation (caller can modify internal state).",explanation:"Better to return a String (defensive copy) unless the caller needs mutability.",hint:"Returning StringBuilder is like giving out the keys to your house.",level:"advanced",codeExample:"// Return sb.toString() instead of sb"},{question:"What is the difference between String and char[]?",shortAnswer:"String is immutable, has many built‑in methods, and is a class. char[] is mutable, low‑level, and has no methods.",explanation:"Use String for text; use char[] only for low‑level operations or when mutability is required.",hint:"String is almost always better for text.",level:"intermediate",codeExample:"char[] arr = {'a','b'}; arr[0] = 'z'; // allowed"},{question:"How to efficiently build a string from a list of strings?",shortAnswer:"Use StringBuilder and append each element.",explanation:"For delimited strings, use String.join() which internally uses StringBuilder.",hint:"Avoid using += in a loop.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); for(String s : list) sb.append(s);"},{question:"What is the advantage of immutability in functional programming?",shortAnswer:"Eliminates side effects, making code easier to reason about.",explanation:"Immutable data ensures that functions don't accidentally modify inputs.",hint:"Works well with streams and lambdas.",level:"expert",codeExample:"// Immutable strings are naturally functional"}],A=`// topic8_files/MutableVsImmutableDemo.java\r
public class MutableVsImmutableDemo {\r
    public static void main(String[] args) {\r
        // Immutable: String\r
        String str = "Hello";\r
        System.out.println("Original String: " + str);\r
        str.concat(" World");   // returns new string, ignored\r
        System.out.println("After concat without assignment: " + str);\r
        str = str.concat(" World"); // assign result\r
        System.out.println("After concat with assignment: " + str);\r
        \r
        // Mutable: StringBuilder\r
        StringBuilder sb = new StringBuilder("Hello");\r
        System.out.println("\\nOriginal StringBuilder: " + sb);\r
        sb.append(" World");    // modifies same object\r
        System.out.println("After append: " + sb);\r
        \r
        // Mutable: StringBuffer (thread‑safe)\r
        StringBuffer sbf = new StringBuffer("Hello");\r
        sbf.append(" World");\r
        System.out.println("\\nStringBuffer: " + sbf);\r
        \r
        // Show object identity\r
        System.out.println("\\n=== Object Identity ===");\r
        String a = "Hi";\r
        String b = a;\r
        System.out.println("Before change: a == b? " + (a == b));\r
        a = a + "!";\r
        System.out.println("After change: a = " + a + ", b = " + b);\r
        System.out.println("a == b? " + (a == b) + " (different objects)");\r
        \r
        StringBuilder sb1 = new StringBuilder("Hi");\r
        StringBuilder sb2 = sb1;\r
        System.out.println("\\nBefore change: sb1 == sb2? " + (sb1 == sb2));\r
        sb1.append("!");\r
        System.out.println("After change: sb1 = " + sb1 + ", sb2 = " + sb2);\r
        System.out.println("sb1 == sb2? " + (sb1 == sb2) + " (same object)");\r
    }\r
}`,k=`// topic8_files/PerformanceComparison.java\r
public class PerformanceComparison {\r
    public static void main(String[] args) {\r
        int iterations = 50000;\r
        \r
        // Immutable String concatenation\r
        long start = System.nanoTime();\r
        String result = "";\r
        for (int i = 0; i < iterations; i++) {\r
            result += "a";\r
        }\r
        long end = System.nanoTime();\r
        System.out.println("String time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // Mutable StringBuilder (default capacity)\r
        start = System.nanoTime();\r
        StringBuilder sb = new StringBuilder();\r
        for (int i = 0; i < iterations; i++) {\r
            sb.append("a");\r
        }\r
        String sbResult = sb.toString();\r
        end = System.nanoTime();\r
        System.out.println("StringBuilder (default capacity) time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // Mutable StringBuilder (pre‑sized)\r
        start = System.nanoTime();\r
        StringBuilder sbPre = new StringBuilder(iterations);\r
        for (int i = 0; i < iterations; i++) {\r
            sbPre.append("a");\r
        }\r
        String preResult = sbPre.toString();\r
        end = System.nanoTime();\r
        System.out.println("StringBuilder (pre‑sized) time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        // StringBuffer (thread‑safe)\r
        start = System.nanoTime();\r
        StringBuffer sbf = new StringBuffer(iterations);\r
        for (int i = 0; i < iterations; i++) {\r
            sbf.append("a");\r
        }\r
        String sbfResult = sbf.toString();\r
        end = System.nanoTime();\r
        System.out.println("StringBuffer time: " + (end - start) / 1_000_000 + " ms");\r
        \r
        System.out.println("\\nNote: String is much slower because it creates many intermediate objects.");\r
        System.out.println("StringBuilder with pre‑sizing is the fastest.");\r
        System.out.println("StringBuffer is slightly slower than StringBuilder due to synchronization.");\r
    }\r
}`,C=`// topic8_files/WhenToUseWhat.java\r
public class WhenToUseWhat {\r
    public static void main(String[] args) {\r
        // Scenario 1: Fixed text (use String)\r
        String greeting = "Welcome to Barrackpore!";\r
        String name = "Swadeep";\r
        System.out.println(greeting + " " + name);  // fine for few concatenations\r
        \r
        // Scenario 2: Building a string in a loop (use StringBuilder)\r
        StringBuilder csv = new StringBuilder();\r
        String[] students = {"Swadeep", "Tuhina", "Abhronila", "Debangshu"};\r
        for (int i = 0; i < students.length; i++) {\r
            csv.append(students[i]);\r
            if (i < students.length - 1) csv.append(", ");\r
        }\r
        System.out.println("CSV: " + csv);\r
        \r
        // Scenario 3: Multi‑threaded logging (use StringBuffer)\r
        // (Conceptual – would need multiple threads)\r
        StringBuffer log = new StringBuffer();\r
        // Imagine multiple threads calling log.append(...)\r
        log.append("[INFO] Application started\\n");\r
        log.append("[WARN] Low memory\\n");\r
        System.out.println("Log buffer: " + log);\r
        \r
        // Scenario 4: HashMap key (use String)\r
        String key = "user:123";\r
        java.util.HashMap<String, String> map = new java.util.HashMap<>();\r
        map.put(key, "Swadeep Mukherjee");\r
        System.out.println("Value: " + map.get("user:123"));\r
        \r
        // BAD: Using StringBuilder as key\r
        StringBuilder badKey = new StringBuilder("user");\r
        map.put(badKey.toString(), "This works if you convert to String");\r
        // But don't use mutable objects as keys directly\r
        \r
        // Scenario 5: Returning a string (return String, not StringBuilder)\r
        String processed = processText("  Hello World  ");\r
        System.out.println("Processed: '" + processed + "'");\r
    }\r
    \r
    // Good practice: return immutable String\r
    public static String processText(String input) {\r
        if (input == null) return "";\r
        // Use StringBuilder internally for efficiency\r
        StringBuilder sb = new StringBuilder(input.trim());\r
        sb.reverse();\r
        return sb.toString();  // return String\r
    }\r
}`,E=()=>{const t=n("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.01]","border border-gray-100 dark:border-gray-700");return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.6s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-slide-up { animation: none; opacity: 1; transform: none; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8 space-y-8",children:[e.jsxs("div",{className:"animate-fade-slide-up text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"Mutable vs Immutable Strings"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",children:"Understanding the fundamental difference between mutable and immutable strings is key to writing efficient and bug‑free Java code."})]}),e.jsxs("div",{className:`${t} animate-fade-slide-up`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"⚡"})," What Does Mutable / Immutable Mean?"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-xl",children:[e.jsx("h3",{className:"font-bold text-red-700 dark:text-red-300 text-lg",children:"🔒 Immutable (String)"}),e.jsxs("p",{className:"mt-2 text-sm",children:["Once created, the content ",e.jsx("strong",{children:"cannot be changed"}),". Any operation that seems to modify the string creates a ",e.jsx("strong",{children:"new object"}),"."]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:['String s = "Hello";',e.jsx("br",{}),"s.toUpperCase();   // new object",e.jsx("br",{}),'System.out.println(s); // still "Hello"']})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-xl",children:[e.jsx("h3",{className:"font-bold text-green-700 dark:text-green-300 text-lg",children:"✏️ Mutable (StringBuffer / StringBuilder)"}),e.jsxs("p",{className:"mt-2 text-sm",children:["The content ",e.jsx("strong",{children:"can be changed"})," after creation. Methods modify the same object."]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:['StringBuilder sb = new StringBuilder("Hello");',e.jsx("br",{}),'sb.append(" World");   // modifies sb',e.jsx("br",{}),'System.out.println(sb); // "Hello World"']})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg",children:e.jsxs("p",{className:"text-sm",children:["💡 ",e.jsx("strong",{children:"Think about:"})," Immutable = read‑only document. Mutable = editable whiteboard. Choose based on whether you need to change it often."]})})]}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"👁️ Visual: How Each Behaves"}),e.jsx("div",{className:"flex justify-center py-4",children:e.jsx(q,{})}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Immutable strings create new objects; mutable strings modify the existing object."})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📊 Immutable (String) vs Mutable (StringBuilder / StringBuffer)"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-100 dark:bg-gray-700",children:[e.jsx("th",{className:"p-2 text-left",children:"Feature"}),e.jsx("th",{className:"p-2 text-left",children:"Immutable (String)"}),e.jsx("th",{className:"p-2 text-left",children:"Mutable (StringBuilder/StringBuffer)"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Can change content"}),e.jsx("td",{className:"p-2",children:"❌ No"}),e.jsx("td",{className:"p-2",children:"✅ Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"New object on modification"}),e.jsx("td",{className:"p-2",children:"✅ Yes (every time)"}),e.jsx("td",{className:"p-2",children:"❌ No (modifies in place)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Memory efficiency for many changes"}),e.jsx("td",{className:"p-2",children:"Poor (many objects)"}),e.jsx("td",{className:"p-2",children:"Good (reuses same object)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Thread‑safe"}),e.jsx("td",{className:"p-2",children:"✅ Yes (by immutability)"}),e.jsx("td",{className:"p-2",children:"StringBuffer: ✅; StringBuilder: ❌"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Can be used as HashMap key"}),e.jsx("td",{className:"p-2",children:"✅ Yes (safe)"}),e.jsx("td",{className:"p-2",children:"❌ No (mutable keys break hashing)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Performance for single modifications"}),e.jsx("td",{className:"p-2",children:"Good (compiler optimizes)"}),e.jsx("td",{className:"p-2",children:"Slightly slower due to object overhead"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:"Performance for many modifications"}),e.jsx("td",{className:"p-2",children:"Poor (O(n²) in loops)"}),e.jsx("td",{className:"p-2",children:"Excellent (O(n))"})]})]})]})})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"💻 Live Code Demonstrations"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(r,{fileModule:A,title:"MutableVsImmutableDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:k,title:"PerformanceComparison.java",highlightLines:[]}),e.jsx(r,{fileModule:C,title:"WhenToUseWhat.java",highlightLines:[]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["🧠 ",e.jsx("strong",{children:"Try changing this:"})," Increase the loop count to 50,000 and see the dramatic time difference between String and StringBuilder."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🌍 Real‑World Scenarios"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"Immutable (String)"}),e.jsxs("ul",{className:"list-disc pl-4 text-sm mt-1",children:[e.jsx("li",{children:"Configuration keys, constants"}),e.jsx("li",{children:"HashMap keys"}),e.jsx("li",{children:"Thread‑shared data (e.g., log messages)"}),e.jsx("li",{children:"Return values from methods (safety)"}),e.jsx("li",{children:"Passwords / sensitive data (immutable reduces risk)"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-3 rounded-lg",children:[e.jsx("h3",{className:"font-bold",children:"Mutable (StringBuilder)"}),e.jsxs("ul",{className:"list-disc pl-4 text-sm mt-1",children:[e.jsx("li",{children:"Building strings in loops"}),e.jsx("li",{children:"Parsing and processing large text"}),e.jsx("li",{children:"SQL query construction"}),e.jsx("li",{children:"JSON/XML generation"}),e.jsx("li",{children:"Reading large files line by line"})]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"⚠️ Common Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:"String"})," in loops"]})," – Creates thousands of intermediate objects."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Assuming ",e.jsx("code",{children:"StringBuilder"})," is always faster"]})," – For a few concatenations, ",e.jsx("code",{children:"String"})," is fine (compiler optimizes)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using mutable strings as map keys"})," – After modification, the key becomes lost."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Returning ",e.jsx("code",{children:"StringBuilder"})," from a method"]})," – Breaks encapsulation (caller can modify internal state)."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Using ",e.jsx("code",{children:"StringBuffer"})," when not needed"]})," – Pays synchronization cost unnecessarily."]})]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsx("li",{children:e.jsxs("strong",{children:["Prefer ",e.jsx("code",{children:"String"})," for fixed, unchanging text."]})}),e.jsx("li",{children:e.jsxs("strong",{children:["Prefer ",e.jsx("code",{children:"StringBuilder"})," for building strings dynamically."]})}),e.jsx("li",{children:e.jsxs("strong",{children:["Return ",e.jsx("code",{children:"String"})," from methods, not ",e.jsx("code",{children:"StringBuilder"}),"."]})}),e.jsx("li",{children:e.jsxs("strong",{children:["Pre‑size ",e.jsx("code",{children:"StringBuilder"})," when you know the final length."]})}),e.jsx("li",{children:e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"StringBuffer"})," only when sharing across threads."]})})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📝 Student Checklist – Mutable vs Immutable"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-5",children:[e.jsxs("li",{children:["✅ I understand that ",e.jsx("code",{children:"String"})," is immutable (content never changes)."]}),e.jsxs("li",{children:["✅ I understand that ",e.jsx("code",{children:"StringBuilder"})," / ",e.jsx("code",{children:"StringBuffer"})," are mutable."]}),e.jsx("li",{children:"✅ I can explain why immutability is useful for security and caching."}),e.jsxs("li",{children:["✅ I know when to use ",e.jsx("code",{children:"String"})," vs ",e.jsx("code",{children:"StringBuilder"}),"."]}),e.jsxs("li",{children:["✅ I never use ",e.jsx("code",{children:"String"})," for heavy concatenation inside loops."]}),e.jsx("li",{children:"✅ I can identify the performance trade‑offs between mutable and immutable."})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsx(i,{title:"Mutable vs Immutable Strings – FAQs",questions:N})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.9s"},children:e.jsx(s,{note:"Use a whiteboard to draw memory diagrams. Show that String concatenation in a loop creates many objects, while StringBuilder reuses one. Then run the performance comparison live – students will see the difference. Emphasize that immutability is not a bug; it's a design choice for safety. Ask: 'Would you want your bank account balance string to change unexpectedly?' No – that's why immutable is good for values."})})]})]})},q=()=>e.jsx("div",{className:"inline-block p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 hover:shadow-lg",children:e.jsxs("svg",{width:"650",height:"280",viewBox:"0 0 650 280",xmlns:"http://www.w3.org/2000/svg",className:"max-w-full",children:[e.jsx("text",{x:"160",y:"30",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"#EF4444",children:"Immutable (String)"}),e.jsx("rect",{x:"60",y:"50",width:"100",height:"40",rx:"6",fill:"#FEE2E2",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"110",y:"74",textAnchor:"middle",fontSize:"12",fill:"#991B1B",children:'"Hi"'}),e.jsx("path",{d:"M160 70 L200 70",stroke:"#EF4444",strokeWidth:"2",markerEnd:"url(#redArrow)"}),e.jsx("rect",{x:"205",y:"50",width:"100",height:"40",rx:"6",fill:"#FEE2E2",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"255",y:"74",textAnchor:"middle",fontSize:"12",fill:"#991B1B",children:'"Hi!"'}),e.jsx("text",{x:"110",y:"115",textAnchor:"middle",fontSize:"10",fill:"#EF4444",children:"original"}),e.jsx("text",{x:"255",y:"115",textAnchor:"middle",fontSize:"10",fill:"#EF4444",children:"new object"}),e.jsx("text",{x:"490",y:"30",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"#10B981",children:"Mutable (StringBuilder)"}),e.jsx("rect",{x:"390",y:"50",width:"100",height:"40",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"2"}),e.jsx("text",{x:"440",y:"74",textAnchor:"middle",fontSize:"12",fill:"#064E3B",children:'"Hi"'}),e.jsx("path",{d:"M490 70 L520 70",stroke:"#10B981",strokeWidth:"2",markerEnd:"url(#greenArrow)"}),e.jsx("rect",{x:"525",y:"50",width:"100",height:"40",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"2",strokeDasharray:"4"}),e.jsx("text",{x:"575",y:"74",textAnchor:"middle",fontSize:"12",fill:"#064E3B",children:'"Hi!"'}),e.jsx("text",{x:"440",y:"115",textAnchor:"middle",fontSize:"10",fill:"#10B981",children:"same object"}),e.jsx("text",{x:"575",y:"115",textAnchor:"middle",fontSize:"10",fill:"#10B981",children:"(modified)"}),e.jsx("rect",{x:"60",y:"150",width:"520",height:"100",rx:"8",fill:"#F3F4F6",stroke:"#D1D5DB",strokeWidth:"1",className:"dark:fill-gray-700 dark:stroke-gray-600"}),e.jsx("text",{x:"80",y:"175",fontSize:"12",fontWeight:"bold",fill:"#374151",children:"Key Takeaways:"}),e.jsx("text",{x:"80",y:"195",fontSize:"11",fill:"#4B5563",children:"• Immutable: each change creates a new object – safe but memory‑heavy for many changes."}),e.jsx("text",{x:"80",y:"215",fontSize:"11",fill:"#4B5563",children:"• Mutable: changes happen in place – efficient for repeated modifications."}),e.jsx("text",{x:"80",y:"235",fontSize:"11",fill:"#4B5563",children:"• Choose based on how often you modify the string and whether thread‑safety is needed."}),e.jsxs("defs",{children:[e.jsx("marker",{id:"redArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#EF4444"})}),e.jsx("marker",{id:"greenArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#10B981"})})]})]})}),R=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),W=[{question:"What does the append() method do in StringBuffer?",shortAnswer:"Adds data to the end of the buffer.",explanation:"append() is overloaded for all primitive types, String, char[], and Object. It returns the same StringBuffer for chaining.",hint:"It modifies the existing buffer.",level:"basic",codeExample:'StringBuffer sb = new StringBuffer("Hello"); sb.append(" World"); // "Hello World"'},{question:"How to insert text at a specific position in StringBuffer?",shortAnswer:"Using insert(int offset, data).",explanation:"Inserts data at the specified offset; existing characters shift right.",hint:"Offset must be between 0 and length().",level:"basic",codeExample:'sb.insert(5, " beautiful ");'},{question:"What is the difference between delete() and deleteCharAt()?",shortAnswer:"delete() removes a range; deleteCharAt() removes a single character.",explanation:"delete(start,end) removes indices start to end-1. deleteCharAt(index) removes one character.",hint:"Use deleteCharAt for single index.",level:"basic",codeExample:"sb.delete(2,5); sb.deleteCharAt(0);"},{question:"What does reverse() do to a StringBuffer?",shortAnswer:"Reverses the character sequence in place.",explanation:"The buffer itself is modified; no new object is created.",hint:"Useful for palindromes.",level:"basic",codeExample:'StringBuffer sb = new StringBuffer("abc"); sb.reverse(); // "cba"'},{question:"What is the difference between length() and capacity()?",shortAnswer:"length() is number of characters used; capacity() is size of internal array.",explanation:"length ≤ capacity always. Capacity grows automatically when needed.",hint:"Pre‑sizing capacity avoids resizing.",level:"basic",codeExample:"StringBuffer sb = new StringBuffer(50); // capacity 50, length 0"},{question:"How to increase the capacity of a StringBuffer?",shortAnswer:"Using ensureCapacity(int minCapacity).",explanation:"If current capacity is less than minCapacity, it increases capacity (usually doubled plus some).",hint:"Call before many appends to avoid repeated resizing.",level:"intermediate",codeExample:"sb.ensureCapacity(1000);"},{question:"Can we set the length of a StringBuffer manually?",shortAnswer:"Yes, using setLength(int newLength).",explanation:"If newLength < current length, truncates; if greater, pads with null characters ('\\0').",hint:"Use setLength(0) to clear the buffer.",level:"intermediate",codeExample:"sb.setLength(5); // keeps first 5 chars"},{question:"What is the return type of append()?",shortAnswer:"StringBuffer (the same object).",explanation:"Returning this allows method chaining.",hint:`That's why you can write sb.append("a").append("b").`,level:"basic",codeExample:'StringBuffer sb = new StringBuffer().append("Hello").append(" World");'},{question:"What happens if you append null to a StringBuffer?",shortAnswer:'It appends the string "null".',explanation:'append(null) calls String.valueOf(null) which returns "null".',hint:'Be careful: you might get literal "null" in your output.',level:"intermediate",codeExample:'sb.append(null); // sb becomes "null"'},{question:"What exception does insert() throw for invalid offset?",shortAnswer:"StringIndexOutOfBoundsException.",explanation:"If offset < 0 or offset > length(), exception is thrown.",hint:"Valid range: 0 to length() inclusive.",level:"basic",codeExample:'sb.insert(100, "x"); // exception if length < 100'},{question:"How to replace a portion of a StringBuffer?",shortAnswer:"Using replace(int start, int end, String str).",explanation:"Replaces characters from start (inclusive) to end (exclusive) with the given string.",hint:"The replacement can be of different length.",level:"intermediate",codeExample:'sb.replace(0, 5, "Hello");'},{question:"What is the effect of reverse() on an empty buffer?",shortAnswer:"Nothing; buffer remains empty.",explanation:"Reverse on empty or single‑character buffer has no effect.",hint:"No error.",level:"basic",codeExample:"StringBuffer sb = new StringBuffer(); sb.reverse(); // still empty"},{question:"Can we use append() with integer?",shortAnswer:"Yes, append(int i) converts the integer to string and appends.",explanation:"All primitive types are supported.",hint:"No need to convert manually.",level:"basic",codeExample:'sb.append(123); // appends "123"'},{question:"How to get a substring from a StringBuffer?",shortAnswer:"Use substring(int start) or substring(int start, int end).",explanation:"Returns a new String (immutable), not a StringBuffer.",hint:"Does not modify the buffer.",level:"basic",codeExample:"String sub = sb.substring(2, 5);"},{question:"What is the default capacity of a StringBuffer created with new StringBuffer()?",shortAnswer:"16 characters.",explanation:"The no‑arg constructor allocates an internal char array of size 16.",hint:"Capacity grows automatically.",level:"basic",codeExample:"StringBuffer sb = new StringBuffer(); // capacity 16"},{question:"How to clear a StringBuffer efficiently?",shortAnswer:"sb.setLength(0);",explanation:"Resets length to 0; the internal array is reused, avoiding new allocation.",hint:"Better than sb = new StringBuffer();",level:"intermediate",codeExample:"sb.setLength(0);"},{question:'What is the output: sb.append("Hello").insert(5, " ").reverse(); if sb starts empty?',shortAnswer:'"olleH " (note trailing space after reversal)',explanation:'Steps: "Hello" → insert space at index 5 → "Hello " → reverse → " olleH".',hint:"Reverse flips everything including spaces.",level:"intermediate",codeExample:'// Output: " olleH" (space then olleH)'},{question:"Can we chain delete() and append()?",shortAnswer:"Yes, because delete() returns the StringBuffer itself.",explanation:"All methods that return StringBuffer support chaining.",hint:'sb.delete(0,2).append("Hi");',level:"basic",codeExample:'sb.delete(2,5).append("abc").reverse();'},{question:"What is the time complexity of append() on average?",shortAnswer:"Amortized O(1).",explanation:"Most appends are constant time; occasional resizing copies all characters (O(n)).",hint:"Pre‑sizing reduces the O(n) resizes.",level:"advanced",codeExample:"// Average case is fast"},{question:"How does ensureCapacity() help performance?",shortAnswer:"It reduces the number of internal array resizes and copies.",explanation:"If you know you'll append many characters, pre‑allocating avoids multiple growth cycles.",hint:"Call it once before a large loop.",level:"intermediate",codeExample:"sb.ensureCapacity(10000); for(...) sb.append(...);"},{question:"What is the difference between setLength() and delete()?",shortAnswer:"setLength() truncates or pads; delete() removes a range.",explanation:"setLength(0) clears; delete(0, length()) also clears but setLength is more efficient.",hint:"Use setLength for clearing.",level:"intermediate",codeExample:"sb.setLength(0); // clear"},{question:"What happens if we delete with start == end?",shortAnswer:"Nothing; no characters are removed.",explanation:"delete(start, start) is a no‑op.",hint:"Valid but pointless.",level:"basic",codeExample:"sb.delete(2,2); // no change"},{question:"Can we insert a char array into StringBuffer?",shortAnswer:"Yes, insert(int offset, char[] str).",explanation:"Inserts the entire char array at the specified offset.",hint:"Also insert(offset, char[], offset2, len).",level:"intermediate",codeExample:"char[] arr = {'a','b'}; sb.insert(0, arr);"},{question:"What is the return type of deleteCharAt()?",shortAnswer:"StringBuffer.",explanation:"Returns the same buffer to allow chaining.",hint:"You can chain deleteCharAt with other methods.",level:"basic",codeExample:'sb.deleteCharAt(0).append("X");'},{question:"How to get the character at a specific index without converting to String?",shortAnswer:"Use charAt(int index).",explanation:"Returns the char at the given position (0‑based).",hint:"Similar to String.charAt().",level:"basic",codeExample:"char ch = sb.charAt(3);"},{question:"Can we use StringBuffer in a for‑each loop?",shortAnswer:"No, because it does not implement Iterable.",explanation:"You can convert to String or char array, or use traditional for loop.",hint:"for(int i=0; i<sb.length(); i++) { char c = sb.charAt(i); }",level:"basic",codeExample:"for(int i=0; i<sb.length(); i++) { ... }"},{question:"What is the difference between StringBuffer and StringBuilder for these methods?",shortAnswer:"Method signatures are identical; only thread‑safety differs.",explanation:"StringBuilder has the same append, insert, delete, reverse, capacity methods but is not synchronized.",hint:"Use StringBuilder in single‑threaded code.",level:"basic",codeExample:"StringBuilder sb = new StringBuilder(); // same methods"},{question:"How to find the index of a substring in StringBuffer?",shortAnswer:"Use indexOf(String str) or lastIndexOf().",explanation:"Returns the first/last occurrence index, or -1 if not found.",hint:"Works like String.indexOf().",level:"intermediate",codeExample:'int pos = sb.indexOf("World");'},{question:'What is the output of: sb = new StringBuffer(5); sb.append("abcdefgh"); System.out.println(sb.capacity());',shortAnswer:"At least 5, but likely larger (e.g., 12 or 18) after growth.",explanation:"When initial capacity is exceeded, JVM increases capacity (often doubles +2).",hint:"Capacity grows automatically.",level:"intermediate",codeExample:"// Exact value depends on JVM, but >5"},{question:"Can we use reverse() to create a palindrome checker?",shortAnswer:"Yes, but you must copy the buffer first to preserve original.",explanation:"StringBuffer reversed = new StringBuffer(original).reverse(); then compare with original.toString().",hint:"Don't reverse the original if you need it later.",level:"intermediate",codeExample:"boolean isPal = new StringBuffer(str).reverse().toString().equals(str);"}],H=`// topic9_files/AppendDemo.java\r
public class AppendDemo {\r
    public static void main(String[] args) {\r
        StringBuffer sb = new StringBuffer();\r
        \r
        // Append different types\r
        sb.append("Hello");           // String\r
        sb.append(' ');               // char\r
        sb.append(123);               // int\r
        sb.append(" ");               \r
        sb.append(45.67);             // double\r
        sb.append(" ");\r
        sb.append(true);              // boolean\r
        \r
        System.out.println("After appends: " + sb);\r
        \r
        // Chaining appends\r
        StringBuffer chained = new StringBuffer()\r
            .append("Student: ")\r
            .append("Swadeep")\r
            .append(", City: ")\r
            .append("Barrackpore");\r
        System.out.println("Chained: " + chained);\r
        \r
        // Appending null\r
        StringBuffer nullTest = new StringBuffer("Value: ");\r
        nullTest.append(null);\r
        System.out.println("Append null: " + nullTest); // "Value: null"\r
        \r
        // Appending object (calls toString)\r
        Object obj = new Object() {\r
            public String toString() { return "CustomObject"; }\r
        };\r
        sb.append(obj);\r
        System.out.println("After object: " + sb);\r
        \r
        // Pre-sizing to improve performance\r
        StringBuffer large = new StringBuffer(1000);\r
        long start = System.nanoTime();\r
        for (int i = 0; i < 10000; i++) {\r
            large.append("a");\r
        }\r
        long end = System.nanoTime();\r
        System.out.println("Pre-sized append time: " + (end - start) / 1_000_000 + " ms");\r
    }\r
}`,z=`// topic9_files/InsertDeleteDemo.java\r
public class InsertDeleteDemo {\r
    public static void main(String[] args) {\r
        StringBuffer sb = new StringBuffer("HelloWorld");\r
        System.out.println("Original: " + sb);\r
        \r
        // Insert at position 5\r
        sb.insert(5, " ");\r
        System.out.println("After insert(5,' '): " + sb);\r
        \r
        // Insert multiple characters\r
        sb.insert(6, "beautiful ");\r
        System.out.println("After insert(6,'beautiful '): " + sb);\r
        \r
        // Insert at beginning\r
        sb.insert(0, "Greeting: ");\r
        System.out.println("After insert(0,'Greeting: '): " + sb);\r
        \r
        // Delete a range\r
        sb.delete(0, 10); // remove "Greeting: "\r
        System.out.println("After delete(0,10): " + sb);\r
        \r
        // Delete single character\r
        sb.deleteCharAt(5); // remove space after "Hello"\r
        System.out.println("After deleteCharAt(5): " + sb);\r
        \r
        // Replace a range\r
        sb.replace(0, 5, "Hi");\r
        System.out.println("After replace(0,5,'Hi'): " + sb);\r
        \r
        // Real-world: building an HTML tag\r
        StringBuffer html = new StringBuffer();\r
        html.append("<div>").append("Content").append("</div>");\r
        html.insert(html.indexOf(">") + 1, "Inserted ");\r
        System.out.println("HTML: " + html);\r
        \r
        // Clear buffer using setLength\r
        sb.setLength(0);\r
        System.out.println("After clear, length: " + sb.length());\r
    }\r
}`,M=`// topic9_files/ReverseCapacityDemo.java\r
public class ReverseCapacityDemo {\r
    public static void main(String[] args) {\r
        // Reverse demonstration\r
        StringBuffer sb = new StringBuffer("StringBuffer");\r
        System.out.println("Original: " + sb);\r
        sb.reverse();\r
        System.out.println("Reversed: " + sb);\r
        sb.reverse(); // back to original\r
        System.out.println("Reversed again: " + sb);\r
        \r
        // Palindrome check using reverse\r
        String word = "radar";\r
        StringBuffer test = new StringBuffer(word);\r
        boolean isPalindrome = test.reverse().toString().equals(word);\r
        System.out.println("\\n'" + word + "' is palindrome? " + isPalindrome);\r
        \r
        // Capacity and length\r
        StringBuffer sb2 = new StringBuffer(); // default capacity 16\r
        System.out.println("\\nDefault capacity: " + sb2.capacity());\r
        System.out.println("Length: " + sb2.length());\r
        \r
        sb2.append("Hello");\r
        System.out.println("After append 'Hello': length=" + sb2.length() + ", capacity=" + sb2.capacity());\r
        \r
        sb2.append("ThisIsALongStringThatExceeds16Characters");\r
        System.out.println("After large append: length=" + sb2.length() + ", capacity=" + sb2.capacity());\r
        \r
        // ensureCapacity\r
        StringBuffer sb3 = new StringBuffer();\r
        System.out.println("\\nInitial capacity: " + sb3.capacity());\r
        sb3.ensureCapacity(100);\r
        System.out.println("After ensureCapacity(100): " + sb3.capacity());\r
        \r
        // setLength\r
        sb3.append("abcdefghij");\r
        System.out.println("Buffer: " + sb3);\r
        sb3.setLength(5);\r
        System.out.println("After setLength(5): " + sb3);\r
        sb3.setLength(10);\r
        System.out.println("After setLength(10): " + sb3 + " (padded with null chars)");\r
        \r
        // Performance tip: pre-sizing avoids resizes\r
        int iterations = 100000;\r
        StringBuffer sb4 = new StringBuffer(iterations); // pre-sized\r
        long start = System.nanoTime();\r
        for (int i = 0; i < iterations; i++) {\r
            sb4.append('a');\r
        }\r
        long end = System.nanoTime();\r
        System.out.println("\\nPre-sized append time: " + (end - start) / 1_000_000 + " ms");\r
    }\r
}`,I=()=>{const t=n("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.01]","border border-gray-100 dark:border-gray-700");return e.jsxs("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.6s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-slide-up { animation: none; opacity: 1; transform: none; }
        }
      `}),e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8 space-y-8",children:[e.jsxs("div",{className:"animate-fade-slide-up text-center space-y-4",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400",children:"Key Methods of StringBuffer"}),e.jsxs("p",{className:"text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",children:["Master the essential methods: ",e.jsx("code",{children:"append()"}),", ",e.jsx("code",{children:"insert()"}),", ",e.jsx("code",{children:"delete()"}),", ",e.jsx("code",{children:"reverse()"}),", and ",e.jsx("code",{children:"capacity()"})," to manipulate mutable strings efficiently."]})]}),e.jsxs("div",{className:`${t} animate-fade-slide-up`,style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📚"})," Core Methods at a Glance"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"min-w-full text-sm border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gray-100 dark:bg-gray-700",children:[e.jsx("th",{className:"p-2 text-left",children:"Method"}),e.jsx("th",{className:"p-2 text-left",children:"Return Type"}),e.jsx("th",{className:"p-2 text-left",children:"Description"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"append(data)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Adds data (String, int, char, etc.) to the end"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"insert(offset, data)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Inserts data at specified position"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"delete(start, end)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Removes characters from start (inclusive) to end (exclusive)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"deleteCharAt(index)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Removes character at given index"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"reverse()"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Reverses the character sequence"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"capacity()"})}),e.jsx("td",{className:"p-2",children:"int"}),e.jsx("td",{className:"p-2",children:"Returns current capacity (size of internal buffer)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"length()"})}),e.jsx("td",{className:"p-2",children:"int"}),e.jsx("td",{className:"p-2",children:"Returns number of characters currently in buffer"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"setLength(newLength)"})}),e.jsx("td",{className:"p-2",children:"void"}),e.jsx("td",{className:"p-2",children:"Truncates or pads with null characters"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"ensureCapacity(min)"})}),e.jsx("td",{className:"p-2",children:"void"}),e.jsx("td",{className:"p-2",children:"Ensures capacity at least minimum"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2",children:e.jsx("code",{children:"replace(start, end, str)"})}),e.jsx("td",{className:"p-2",children:"StringBuffer"}),e.jsx("td",{className:"p-2",children:"Replaces characters with given string"})]})]})]})}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:["All methods that return ",e.jsx("code",{children:"StringBuffer"})," allow method chaining."]})]}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.2s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🔗 Visual: Chaining Methods"}),e.jsx("div",{className:"flex justify-center py-4",children:e.jsx(D,{})}),e.jsxs("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Methods like ",e.jsx("code",{children:"append()"}),", ",e.jsx("code",{children:"insert()"}),", ",e.jsx("code",{children:"delete()"}),", ",e.jsx("code",{children:"reverse()"})," return the same object, enabling fluent chaining."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.3s"},children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"➕ append()"}),e.jsx("p",{className:"text-sm",children:"Adds data to the end. Overloaded for all primitives, String, char[], Object (calls toString)."}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:'sb.append("Hello").append(" ").append(123);'}),e.jsx("div",{className:"mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded",children:e.jsxs("p",{className:"text-xs",children:["💡 ",e.jsx("strong",{children:"Tip:"}),' append(null) appends "null".']})})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"📌 insert()"}),e.jsx("p",{className:"text-sm",children:"Inserts data at the specified offset. Existing characters shift right."}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:'sb.insert(5, " beautiful "); // inserts at index 5'}),e.jsx("div",{className:"mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded",children:e.jsxs("p",{className:"text-xs",children:["⚠️ Throws ",e.jsx("code",{children:"StringIndexOutOfBoundsException"})," if offset invalid."]})})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"✂️ delete() & deleteCharAt()"}),e.jsxs("p",{className:"text-sm",children:["Removes characters. ",e.jsx("code",{children:"delete(start,end)"})," removes range; ",e.jsx("code",{children:"deleteCharAt(index)"})," removes single character."]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:["sb.delete(2, 5);    // removes indices 2-4",e.jsx("br",{}),"sb.deleteCharAt(0); // removes first char"]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"🔄 reverse()"}),e.jsx("p",{className:"text-sm",children:"Reverses the character sequence in place. Useful for palindromes or data transformation."}),e.jsx("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:'sb.reverse(); // "Hello" → "olleH"'}),e.jsx("div",{className:"mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded",children:e.jsx("p",{className:"text-xs",children:"💡 Works on the same object – no new allocation."})})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"📏 capacity() & length()"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"capacity()"})," returns internal buffer size; ",e.jsx("code",{children:"length()"})," returns current character count."]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:['System.out.println("Capacity: " + sb.capacity());',e.jsx("br",{}),'System.out.println("Length: " + sb.length());']}),e.jsx("div",{className:"mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded",children:e.jsx("p",{className:"text-xs",children:"✅ Always length ≤ capacity."})})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-2 flex items-center gap-2",children:"⚙️ ensureCapacity() & setLength()"}),e.jsxs("p",{className:"text-sm",children:[e.jsx("code",{children:"ensureCapacity()"})," pre‑allocates; ",e.jsx("code",{children:"setLength()"})," truncates or pads."]}),e.jsxs("code",{className:"block mt-2 bg-gray-100 dark:bg-gray-700 p-2 rounded text-xs",children:["sb.ensureCapacity(100); // avoids resizing",e.jsx("br",{}),"sb.setLength(5);        // truncates to 5 chars"]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.4s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"💻 Live Code Demonstrations"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(r,{fileModule:H,title:"AppendDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:z,title:"InsertDeleteDemo.java",highlightLines:[]}),e.jsx(r,{fileModule:M,title:"ReverseCapacityDemo.java",highlightLines:[]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["🧠 ",e.jsx("strong",{children:"Try changing this:"})," Experiment with different data types in ",e.jsx("code",{children:"append()"})," and watch how ",e.jsx("code",{children:"capacity()"})," grows automatically."]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.5s"},children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"⚠️ Common Mistakes"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing length() with capacity()"})," – length is used characters, capacity is allocated size."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming insert() replaces characters"})," – it shifts existing characters right."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting that delete end index is exclusive"})," – delete(2,5) deletes indices 2,3,4."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Calling reverse() when you need a new String"})," – reverse modifies the buffer; use new StringBuilder(sb).reverse().toString() if original must stay."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not checking capacity before many appends"})," – can cause repeated resizing."]})]})]}),e.jsxs("div",{className:n(t,"h-full"),children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 space-y-2 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Chain methods for readability"})," – ",e.jsx("code",{children:"sb.append(x).append(y).reverse()"}),"."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Pre‑size with ",e.jsx("code",{children:"ensureCapacity()"})," or constructor"]})," to avoid resizing."]}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Use ",e.jsx("code",{children:"setLength(0)"})," to clear and reuse buffer"]})," – more efficient than creating new object."]}),e.jsx("li",{children:e.jsxs("strong",{children:["Call ",e.jsx("code",{children:"toString()"})," only when an immutable String is needed."]})}),e.jsxs("li",{children:[e.jsxs("strong",{children:["Prefer ",e.jsx("code",{children:"StringBuilder"})," in single‑threaded code"]})," – same methods, faster."]})]})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.6s"},children:e.jsxs("div",{className:t,children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📝 Student Checklist – StringBuffer Methods"}),e.jsxs("ul",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-5",children:[e.jsx("li",{children:"✅ I can append different data types to a StringBuffer."}),e.jsx("li",{children:"✅ I can insert text at any position using insert()."}),e.jsx("li",{children:"✅ I can delete characters using delete() and deleteCharAt()."}),e.jsx("li",{children:"✅ I can reverse a StringBuffer in place."}),e.jsx("li",{children:"✅ I understand the difference between length() and capacity()."}),e.jsx("li",{children:"✅ I can pre‑size a buffer to improve performance."}),e.jsx("li",{children:"✅ I can clear a buffer using setLength(0)."})]})]})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.7s"},children:e.jsx(i,{title:"StringBuffer Methods – FAQs",questions:W})}),e.jsx("div",{className:"animate-fade-slide-up",style:{animationDelay:"0.8s"},children:e.jsx(s,{note:"Demonstrate each method live with a visualizer (e.g., print buffer after each step). Emphasize that append and insert are overloaded for all types. Show capacity growth by appending more characters than the initial capacity. Have students write a small program that builds a comma‑separated list using append, then inserts a header, then reverses the result. Relate to real tasks: building SQL queries, JSON strings, or log entries."})})]})]})},D=()=>e.jsx("div",{className:"inline-block p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 hover:shadow-lg",children:e.jsxs("svg",{width:"550",height:"140",viewBox:"0 0 550 140",xmlns:"http://www.w3.org/2000/svg",className:"max-w-full",children:[e.jsx("rect",{x:"20",y:"20",width:"80",height:"40",rx:"6",fill:"#DBEAFE",stroke:"#3B82F6",strokeWidth:"1.5"}),e.jsx("text",{x:"60",y:"44",textAnchor:"middle",fontSize:"11",fill:"#1E3A8A",children:'"Hello"'}),e.jsx("path",{d:"M100 40 L130 40",stroke:"#F59E0B",strokeWidth:"2",markerEnd:"url(#chainArrow)"}),e.jsx("rect",{x:"135",y:"15",width:"70",height:"50",rx:"6",fill:"#FEF3C7",stroke:"#F59E0B",strokeWidth:"1.5"}),e.jsx("text",{x:"170",y:"34",textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#92400E",children:".append"}),e.jsx("text",{x:"170",y:"50",textAnchor:"middle",fontSize:"9",fill:"#92400E",children:'(" World")'}),e.jsx("path",{d:"M205 40 L235 40",stroke:"#10B981",strokeWidth:"2",markerEnd:"url(#chainArrowGreen)"}),e.jsx("rect",{x:"240",y:"15",width:"70",height:"50",rx:"6",fill:"#D1FAE5",stroke:"#10B981",strokeWidth:"1.5"}),e.jsx("text",{x:"275",y:"34",textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#064E3B",children:".insert"}),e.jsx("text",{x:"275",y:"50",textAnchor:"middle",fontSize:"9",fill:"#064E3B",children:'(5,"  ")'}),e.jsx("path",{d:"M310 40 L340 40",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#chainArrowPurple)"}),e.jsx("rect",{x:"345",y:"15",width:"70",height:"50",rx:"6",fill:"#EDE9FE",stroke:"#8B5CF6",strokeWidth:"1.5"}),e.jsx("text",{x:"380",y:"34",textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#5B21B6",children:".reverse"}),e.jsx("text",{x:"380",y:"50",textAnchor:"middle",fontSize:"9",fill:"#5B21B6",children:"()"}),e.jsx("path",{d:"M415 40 L445 40",stroke:"#EF4444",strokeWidth:"2",markerEnd:"url(#chainArrowRed)"}),e.jsx("rect",{x:"450",y:"20",width:"80",height:"40",rx:"6",fill:"#FEE2E2",stroke:"#EF4444",strokeWidth:"1.5"}),e.jsx("text",{x:"490",y:"44",textAnchor:"middle",fontSize:"11",fill:"#991B1B",children:"Result"}),e.jsx("text",{x:"275",y:"100",textAnchor:"middle",fontSize:"10",fill:"#6B7280",children:'sb.append(" World").insert(5," ").reverse();'}),e.jsxs("defs",{children:[e.jsx("marker",{id:"chainArrow",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#F59E0B"})}),e.jsx("marker",{id:"chainArrowGreen",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#10B981"})}),e.jsx("marker",{id:"chainArrowPurple",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#8B5CF6"})}),e.jsx("marker",{id:"chainArrowRed",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#EF4444"})})]})]})}),_=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{L as T,O as a,P as b,R as c,_ as d};
