import{j as e,a9 as a}from"./vendor-react-core-ChRuzK86.js";import{J as s}from"./study-icse-java-9-conditional-statements-g0-Dneh9KwX.js";const i=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-950 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes subtleGlow {
            0%, 100% {
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            }
            50% {
              box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.1), 0 4px 6px -2px rgba(59, 130, 246, 0.05);
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }
          
          @keyframes typeSafetyFlow {
            0% {
              stroke-dashoffset: 100;
              opacity: 0.3;
            }
            100% {
              stroke-dashoffset: 0;
              opacity: 1;
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsx("div",{className:"inline-block px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:"Java Generics Series • Topic 1"}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Introduction to Generics in Java"}),e.jsx("p",{className:"text-xl text-blue-100 dark:text-blue-200 max-w-3xl leading-relaxed",children:"Type safety, code reusability, and eliminating ClassCastException - The pillars of robust Java programming"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-2xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 800 200",className:"w-full h-auto","aria-label":"Visual representation of generics concept",children:[e.jsx("rect",{x:"50",y:"50",width:"200",height:"100",rx:"10",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeDasharray:"5,5",className:"text-white/40",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1.5s",begin:"0.5s",fill:"freeze"})}),e.jsx("path",{d:"M250,100 L350,100 L350,80",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeDasharray:"10,5",className:"text-green-400",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",begin:"1s",fill:"freeze"})}),e.jsxs("circle",{cx:"250",cy:"100",r:"8",fill:"#4ADE80",className:"hover:animate-[float_1s_ease-in-out_infinite] transition-all duration-300 hover:r-10 cursor-pointer",children:[e.jsx("title",{children:"Input Type"}),e.jsx("animate",{attributeName:"fill-opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite"})]}),e.jsxs("circle",{cx:"350",cy:"80",r:"8",fill:"#F59E0B",className:"hover:animate-[float_1s_ease-in-out_infinite] transition-all duration-300 hover:r-10 cursor-pointer",children:[e.jsx("title",{children:"Output Type"}),e.jsx("animate",{attributeName:"fill-opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})]}),e.jsx("rect",{x:"400",y:"40",width:"350",height:"120",rx:"15",fill:"none",stroke:"currentColor",strokeWidth:"3",className:"text-white group hover:stroke-4 transition-all duration-300",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,800;400,400;0,800",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"575",y:"85",textAnchor:"middle",className:"text-2xl font-bold fill-current",fontSize:"20",children:"<T>"}),e.jsx("text",{x:"575",y:"115",textAnchor:"middle",className:"fill-current text-blue-200",fontSize:"16",children:"Type Parameter"}),e.jsxs("g",{className:"motion-safe:animate-[typeSafetyFlow_2s_ease-in-out_infinite]",children:[e.jsx("path",{d:"M500,160 Q525,140 550,160",fill:"none",stroke:"#60A5FA",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("path",{d:"M575,160 Q600,140 625,160",fill:"none",stroke:"#60A5FA",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("path",{d:"M650,160 Q675,140 700,160",fill:"none",stroke:"#60A5FA",strokeWidth:"2",markerEnd:"url(#arrowhead)"})]}),e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300 cursor-pointer",children:[e.jsx("rect",{x:"480",y:"165",width:"40",height:"30",rx:"5",fill:"#3B82F6",className:"hover:fill-blue-400"}),e.jsx("text",{x:"500",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:"String"})]}),e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300 cursor-pointer",children:[e.jsx("rect",{x:"555",y:"165",width:"40",height:"30",rx:"5",fill:"#10B981",className:"hover:fill-emerald-400"}),e.jsx("text",{x:"575",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:"Integer"})]}),e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300 cursor-pointer",children:[e.jsx("rect",{x:"630",y:"165",width:"40",height:"30",rx:"5",fill:"#8B5CF6",className:"hover:fill-violet-400"}),e.jsx("text",{x:"650",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:"Double"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#60A5FA"})})})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-blue-600 dark:text-blue-300",children:"📚"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"What are Generics?"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{children:"Generics"})," are a powerful feature in Java that allow you to write code that can work with different data types while maintaining ",e.jsx("strong",{children:"type safety"})," at compile time. Think of them as ",e.jsx("strong",{children:"parameterized types"})," - you can create classes, interfaces, and methods that operate on types specified as parameters."]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-blue-800 dark:text-blue-200 italic",children:[e.jsx("strong",{children:"Analogy:"}),' Imagine a container at Barrackpore Railway Station that can store any item. Without labels, you might accidentally mix food with chemicals! Generics are like putting clear labels: "Container<Food>" or "Container<Chemicals>", preventing dangerous mix-ups.']})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Core Concept"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"Without Generics"}),e.jsxs("ul",{className:"space-y-2 text-green-800 dark:text-green-200",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"✗"}),e.jsx("span",{children:"Type casting required"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"✗"}),e.jsx("span",{children:"Runtime ClassCastException"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"✗"}),e.jsx("span",{children:"No compile-time type checking"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"With Generics"}),e.jsxs("ul",{className:"space-y-2 text-blue-800 dark:text-blue-200",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsx("span",{children:"Stronger type checking at compile time"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsx("span",{children:"Elimination of explicit type casting"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-green-500 mr-2",children:"✓"}),e.jsx("span",{children:"Code reusability with type safety"})]})]})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-gray-50 to-slate-100 dark:from-gray-800 dark:to-slate-900 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-300 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-orange-600 dark:text-orange-300",children:"🌍"})}),"Real-World Scenario"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina is building a student database system for Naihati High School. She needs containers for:"]}),e.jsxs("div",{className:"grid sm:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-800",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:"Student Names"}),e.jsx("div",{className:"text-sm text-purple-600 dark:text-purple-400",children:"String type"})]}),e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/30 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800",children:[e.jsx("div",{className:"font-bold text-emerald-700 dark:text-emerald-300",children:"Student Ages"}),e.jsx("div",{className:"text-sm text-emerald-600 dark:text-emerald-400",children:"Integer type"})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800",children:[e.jsx("div",{className:"font-bold text-amber-700 dark:text-amber-300",children:"Student Grades"}),e.jsx("div",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Double type"})]})]}),e.jsx("p",{className:"mb-4",children:"Without generics, she would need separate container classes for each type. With generics, she can create one flexible container that works for all!"})]}),e.jsx(s,{code:`// BEFORE GENERICS - Problematic approach
class StudentNameList {
    private Object[] names;
    
    public void add(Object name) {
        // Need to cast every time we retrieve
    }
}

class StudentAgeList {
    private Object[] ages;
    // Same pattern repeated...
}

// AFTER GENERICS - Elegant solution
class StudentContainer&lt;T&gt; {
    private T[] items;
    
    public void add(T item) {
        // Type safe - no casting needed
    }
    
    public T get(int index) {
        // Returns the correct type automatically
        return items[index];
    }
}

// Usage
StudentContainer<String> nameList = new StudentContainer&lt;&gt;();
StudentContainer<Integer> ageList = new StudentContainer&lt;&gt;();
StudentContainer<Double> gradeList = new StudentContainer&lt;&gt;();`,language:"java",showLineNumbers:!0})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Why Generics Were Introduced?"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 hover:border-red-400 dark:hover:border-red-600 transition-all duration-300",children:[e.jsxs("h4",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-4 flex items-center",children:[e.jsx("span",{className:"mr-2",children:"⚠️"})," The ClassCastException Problem"]}),e.jsx(s,{code:`import java.util.ArrayList;
import java.util.List;

public class WithoutGenericsExample {
    public static void main(String[] args) {
        // Create a list that can hold ANY object
        List list = new ArrayList();
        
        // Adding different types - compiler doesn't complain
        list.add("Swadeep");
        list.add(25);  // Integer, not String!
        list.add("Debangshu");
        
        // Problem occurs at RUNTIME when retrieving
        for (int i = 0; i < list.size(); i++) {
            String student = (String) list.get(i); // ClassCastException at index 1!
            System.out.println(student.toUpperCase());
        }
    }
}`,language:"java",showLineNumbers:!0}),e.jsx("div",{className:"mt-4 p-4 bg-red-100 dark:bg-red-900/40 rounded-lg",children:e.jsxs("p",{className:"text-red-800 dark:text-red-300",children:[e.jsx("strong",{children:"Output:"})," ",e.jsx("code",{children:'Exception in thread "main" java.lang.ClassCastException: java.lang.Integer cannot be cast to java.lang.String'})]})})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 hover:border-green-400 dark:hover:border-green-600 transition-all duration-300",children:[e.jsxs("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4 flex items-center",children:[e.jsx("span",{className:"mr-2",children:"✅"})," Generics Solution"]}),e.jsx(s,{code:`import java.util.ArrayList;
import java.util.List;

public class WithGenericsExample {
    public static void main(String[] args) {
        // Create a type-safe list
        List<String> studentNames = new ArrayList&lt;&gt;();
        
        // Now compiler ensures only Strings are added
        studentNames.add("Swadeep");
        studentNames.add("Tuhina");
        studentNames.add("Abhronila");
        studentNames.add("Debangshu");
        
        // studentNames.add(25); // COMPILE-TIME ERROR! Can't add Integer
        
        // No casting needed - type is guaranteed
        for (String name : studentNames) {
            System.out.println(name.toUpperCase()); // Safe!
        }
        
        // Also works with custom types
        List<Student> studentsFromBarrackpore = new ArrayList&lt;&gt;();
        studentsFromBarrackpore.add(new Student("Raj", 22));
        // studentsFromBarrackpore.add("String error"); // Compile-time error
    }
}`,language:"java",showLineNumbers:!0})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Key Benefits of Generics"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-6",children:[{icon:"🔒",title:"Type Safety",desc:"Catches invalid types at compile time, preventing ClassCastException at runtime",color:"blue"},{icon:"♻️",title:"Code Reusability",desc:"Write once, use with multiple types - no need for duplicate code",color:"green"},{icon:"🧹",title:"Cleaner Code",desc:"Eliminates explicit casting, making code more readable and maintainable",color:"purple"},{icon:"⚡",title:"Better Performance",desc:"Reduces runtime checks and casting overhead",color:"orange"},{icon:"📖",title:"Self-Documenting",desc:"Code clearly shows what types are expected and returned",color:"pink"},{icon:"🔧",title:"IDE Support",desc:"Better autocomplete, refactoring, and error detection",color:"teal"}].map((t,r)=>e.jsxs("div",{className:a("bg-white dark:bg-gray-800 p-6 rounded-xl border hover:scale-105 transition-all duration-300 cursor-pointer",`border-${t.color}-200 dark:border-${t.color}-800`,`hover:border-${t.color}-400 dark:hover:border-${t.color}-600`),style:{animationDelay:`${1.3+r*.1}s`},children:[e.jsx("div",{className:"text-3xl mb-4",children:t.icon}),e.jsx("h4",{className:"text-lg font-bold mb-2 text-gray-800 dark:text-white",children:t.title}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:t.desc})]},r))})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-yellow-200 dark:border-yellow-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300",children:"⚠️"})}),"Common Pitfalls for Beginners"]}),e.jsx("div",{className:"space-y-6",children:[{title:"Using Raw Types",desc:"Forgetting to specify type parameters leads to compiler warnings and loses type safety",example:"List list = new ArrayList(); // Should be List<String>",fix:"Always specify type parameters: List<String> list = new ArrayList&lt;&gt;();"},{title:"Type Erasure Confusion",desc:"Generics information is removed at runtime (type erasure), so you can't use instanceof with generic types",example:"if (list instanceof List<String>) // Compile error!",fix:"Use raw type for runtime checks: if (list instanceof List)"},{title:"Incompatible Type Arguments",desc:"Trying to assign generic types with incompatible type arguments",example:"List&lt;Number&gt; numbers = new ArrayList<Integer>(); // Error!",fix:"Use wildcards: List<? extends Number> numbers = new ArrayList<Integer>();"},{title:"Creating Generic Arrays",desc:"Direct creation of generic arrays is not allowed in Java",example:"T[] array = new T[10]; // Compile error!",fix:"Use collections or create Object[] and cast: (T[]) new Object[10];"}].map((t,r)=>e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800 rounded-lg p-5 hover:bg-red-100 dark:hover:bg-red-900/20 transition-all duration-300",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:t.title}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-3",children:t.desc}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex",children:[e.jsx("span",{className:"font-semibold text-red-600 dark:text-red-400 mr-2",children:"Wrong:"}),e.jsx("code",{className:"text-sm bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded",children:t.example})]}),e.jsxs("div",{className:"flex",children:[e.jsx("span",{className:"font-semibold text-green-600 dark:text-green-400 mr-2",children:"Correct:"}),e.jsx("code",{className:"text-sm bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded",children:t.fix})]})]})]},r))})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-emerald-200 dark:border-emerald-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Best Practices"}),e.jsx("div",{className:"grid gap-6",children:[{practice:"Use Descriptive Type Parameter Names",details:"Use single uppercase letters (T, E, K, V, N) or descriptive names in angle brackets",code:"class Container<ITEM_TYPE> { } // or class Box&lt;T&gt; { }"},{practice:"Always Use Diamond Operator &lt;&gt;",details:"Let the compiler infer type arguments from the context",code:"List<String> names = new ArrayList&lt;&gt;(); // Not new ArrayList<String>();"},{practice:"Avoid Raw Types in New Code",details:"Raw types exist only for backward compatibility",code:`// Always specify type parameters
Map<String, Integer> map = new HashMap&lt;&gt;();`},{practice:"Use Bounded Type Parameters When Needed",details:"Restrict types that can be used as type arguments",code:`class Calculator<T extends Number> { }
// Only Number subclasses allowed`}].map((t,r)=>e.jsx("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl border border-emerald-300 dark:border-emerald-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-8 h-8 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center mr-4 flex-shrink-0",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-300",children:"✓"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-1 text-gray-800 dark:text-white",children:t.practice}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-3",children:t.details}),e.jsx("code",{className:"text-sm bg-emerald-50 dark:bg-emerald-900/30 px-3 py-2 rounded block font-mono",children:t.code})]})]})},r))})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"Key Insight for Beginners:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["Think of generics as ",e.jsx("strong",{children:"templates"})," or ",e.jsx("strong",{children:"blueprints"}),`. When Swadeep from Shyamnagar creates a "Box<T>", he's not creating a specific box yet. He's creating a blueprint that says: "When someone uses this, they'll tell me what type T should be, and I'll make a type-safe box for that specific type."`]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"💡 Pro Tip"}),e.jsx("p",{className:"text-sm",children:"Always write generic code even when you think you only need one type today. Tomorrow, when Abhronila needs the same logic for a different type, your code will be ready!"})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"🎯 Remember"}),e.jsxs("p",{className:"text-sm",children:["Generics provide ",e.jsx("strong",{children:"compile-time"})," type safety. The type information is erased at runtime (called type erasure), but the compiler has already done all the checking."]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Contact:"})," sukantahui@codernaccotax.co.in • 7003756860"]}),e.jsx("div",{className:"text-xs",children:"Expert in: Programming Language, RDBMS, Operating System, Web Development"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_2.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Observation Challenge:"})," Look at the code examples where Debangshu uses generics. What happens if he tries to add an ",e.jsx("code",{children:"Integer"})," to a ",e.jsx("code",{children:"List<String>"}),"?"]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Hint:"})," The error appears at compile time, not runtime. Try to spot the exact moment when your IDE (Eclipse/IntelliJ) shows the red underline."]}),e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Try changing this:"})," Create a generic method that works for both",e.jsx("code",{children:" String"})," and ",e.jsx("code",{children:"Integer"}),". What type parameter would you use?"]})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Debugging Mindset"}),e.jsx("p",{className:"text-sm",children:`When you see "unchecked cast" warning, don't ignore it! It means you're losing type safety. Investigate and fix it properly.`})]}),e.jsxs("div",{className:"p-4 bg-violet-50 dark:bg-violet-900/20 rounded-lg border border-violet-200 dark:border-violet-800",children:[e.jsx("h5",{className:"font-bold text-violet-700 dark:text-violet-300 mb-2",children:"🧪 Experiment"}),e.jsxs("p",{className:"text-sm",children:["Try creating a generic class ",e.jsx("code",{children:"Pair<T, U>"})," that can hold two different types. What real-world scenario from Ichapur could this represent?"]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_2.3s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"What You Should Remember"}),e.jsx("div",{className:"grid gap-4",children:["Generics provide type safety at compile time, preventing ClassCastException","Use angle brackets &lt;&gt; to specify type parameters","Common type parameter names: T (Type), E (Element), K (Key), V (Value)","Generics eliminate the need for explicit type casting","Type information is erased at runtime (type erasure)","Always use the diamond operator &lt;&gt; for type inference","Avoid raw types in new code","Generics make code more reusable and maintainable"].map((t,r)=>e.jsxs("div",{className:"flex items-center p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300",children:[e.jsx("div",{className:"w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:r+1})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:t})]},r))}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["In the next lesson, we'll explore ",e.jsx("strong",{children:'"Need for Generics in Java"'})," - understanding the real problems that generics solve in enterprise applications."]})]}),e.jsx("div",{className:"px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg font-semibold",children:"Topic 1/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Built with Tailwind CSS & React 19"}),e.jsx("p",{className:"text-sm",children:"All examples use student names from: Barrackpore, Shyamnagar, Ichapur, Naihati"})]})]}),m=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),n=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-amber-50 dark:from-gray-900 dark:to-amber-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes problemPulse {
            0%, 100% {
              box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.1);
            }
            50% {
              box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.3);
            }
          }
          
          @keyframes solutionGlow {
            0%, 100% {
              box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.1);
            }
            50% {
              box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3);
            }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
          
          @keyframes typeFlow {
            0% {
              stroke-dashoffset: 100;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 dark:from-amber-800 dark:via-orange-800 dark:to-red-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 2"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Why Java Needed Generics"}),e.jsx("p",{className:"text-xl text-amber-100 dark:text-amber-200 max-w-3xl leading-relaxed",children:"Understanding the real problems that made generics essential - Type safety crises and the evolution of Java collections"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-4xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 800 220",className:"w-full h-auto","aria-label":"Evolution timeline showing Java's need for generics",children:[e.jsx("line",{x1:"50",y1:"120",x2:"750",y2:"120",stroke:"currentColor",strokeWidth:"3",strokeDasharray:"5,5",className:"text-white/40",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",fill:"freeze"})}),e.jsxs("g",{className:"group cursor-pointer hover:animate-[shake_0.5s_ease-in-out]",children:[e.jsx("circle",{cx:"150",cy:"120",r:"25",fill:"none",stroke:"#EF4444",strokeWidth:"3",className:"group-hover:stroke-4 transition-all duration-300",children:e.jsx("animate",{attributeName:"r",values:"25;30;25",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"150",y:"120",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"JDK 1.0-1.4"}),e.jsx("text",{x:"150",y:"170",textAnchor:"middle",fill:"#FCA5A5",fontSize:"12",children:"Collections = Object[]"}),e.jsxs("g",{children:[e.jsx("path",{d:"M130,80 L150,60 L170,80",fill:"#EF4444",opacity:"0.8"}),e.jsx("text",{x:"150",y:"50",textAnchor:"middle",fill:"white",fontSize:"10",children:"Type Unsafe"})]})]}),e.jsx("path",{d:"M200,120 L250,120",fill:"none",stroke:"currentColor",strokeWidth:"2",markerEnd:"url(#arrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"3s",repeatCount:"indefinite"})}),e.jsxs("g",{className:"group cursor-pointer",children:[e.jsx("circle",{cx:"350",cy:"120",r:"30",fill:"#DC2626",className:"group-hover:fill-red-500 transition-all duration-300",children:e.jsx("animate",{attributeName:"fill-opacity",values:"0.7;1;0.7",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"350",y:"120",textAnchor:"middle",fill:"white",fontSize:"16",fontWeight:"bold",children:"!"}),e.jsx("text",{x:"350",y:"170",textAnchor:"middle",fill:"#FCA5A5",fontSize:"12",children:"ClassCastException"}),e.jsxs("g",{className:"opacity-0 group-hover:opacity-100 transition-opacity duration-300",children:[e.jsx("line",{x1:"350",y1:"90",x2:"350",y2:"60",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"320",y1:"120",x2:"290",y2:"120",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"380",y1:"120",x2:"410",y2:"120",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"335",y1:"105",x2:"310",y2:"85",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"365",y1:"105",x2:"390",y2:"85",stroke:"#EF4444",strokeWidth:"2"})]})]}),e.jsx("path",{d:"M400,120 L450,120",fill:"none",stroke:"#10B981",strokeWidth:"2",strokeDasharray:"10,5",markerEnd:"url(#greenArrow)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"1s",repeatCount:"indefinite"})}),e.jsxs("g",{className:"group cursor-pointer hover:scale-110 transition-transform duration-300",children:[e.jsx("circle",{cx:"550",cy:"120",r:"25",fill:"none",stroke:"#10B981",strokeWidth:"3",className:"group-hover:stroke-4"}),e.jsx("text",{x:"550",y:"120",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"JDK 5+"}),e.jsx("text",{x:"550",y:"170",textAnchor:"middle",fill:"#A7F3D0",fontSize:"12",children:"Collections<T>"}),e.jsxs("g",{className:"motion-safe:animate-[typeFlow_2s_ease-in-out_infinite]",children:[e.jsx("path",{d:"M520,80 Q550,60 580,80",fill:"none",stroke:"#10B981",strokeWidth:"2",strokeDasharray:"10,5"}),e.jsx("circle",{cx:"520",cy:"80",r:"5",fill:"#10B981"}),e.jsx("circle",{cx:"580",cy:"80",r:"5",fill:"#10B981"})]})]}),e.jsx("path",{d:"M600,120 L650,120",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeDasharray:"5,5",opacity:"0.5"}),e.jsxs("g",{className:"opacity-50 group hover:opacity-100 transition-opacity duration-300",children:[e.jsx("rect",{x:"700",y:"95",width:"50",height:"50",rx:"10",fill:"none",stroke:"currentColor",strokeWidth:"2",className:"group-hover:stroke-amber-400"}),e.jsx("text",{x:"725",y:"120",textAnchor:"middle",fill:"currentColor",fontSize:"10",className:"group-hover:fill-amber-300",children:"Modern"}),e.jsx("text",{x:"725",y:"135",textAnchor:"middle",fill:"currentColor",fontSize:"10",className:"group-hover:fill-amber-300",children:"Java"})]}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"currentColor"})}),e.jsx("marker",{id:"greenArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10B981"})})]})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-amber-600 dark:text-amber-300",children:"⏳"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"The Pre-Generics Era (JDK 1.0 - 1.4)"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:["Before JDK 5 (released in 2004), Java collections could only work with ",e.jsx("code",{children:"Object"})," references. This meant ",e.jsx("strong",{children:"everything was stored as Object"})," and needed explicit casting when retrieved. This approach had fundamental flaws that affected real-world applications."]}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-amber-800 dark:text-amber-200 italic",children:[e.jsx("strong",{children:"Real Analogy:"})," Imagine a library in Barrackpore where all books (Novels, Science, Cookbooks) are stored in unlabeled boxes. Every time Swadeep needs a book, he must open each box, check the content, and hope it's the right type. This is exactly how Java collections worked before generics!"]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Core Problem Architecture"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800 hover:border-red-400 dark:hover:border-red-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-3",children:"1. Everything is Object"}),e.jsxs("ul",{className:"space-y-2 text-red-800 dark:text-red-200 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsxs("span",{children:["Collections stored ",e.jsx("code",{children:"Object"})," references"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"No type information preserved"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"String, Integer, Customer - all treated equally"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 p-6 rounded-xl border border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-orange-700 dark:text-orange-300 mb-3",children:"2. Manual Casting Required"}),e.jsxs("ul",{className:"space-y-2 text-orange-800 dark:text-orange-200 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-orange-500 mr-2",children:"•"}),e.jsx("span",{children:"Every retrieval needed explicit cast"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-orange-500 mr-2",children:"•"}),e.jsxs("span",{children:["Code cluttered with ",e.jsx("code",{children:"(String)"}),", ",e.jsx("code",{children:"(Integer)"})]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-orange-500 mr-2",children:"•"}),e.jsx("span",{children:"Easy to cast to wrong type"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-rose-50 to-fuchsia-50 dark:from-rose-900/20 dark:to-fuchsia-900/20 p-6 rounded-xl border border-rose-200 dark:border-rose-800 hover:border-rose-400 dark:hover:border-rose-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-rose-700 dark:text-rose-300 mb-3",children:"3. Runtime Explosions"}),e.jsxs("ul",{className:"space-y-2 text-rose-800 dark:text-rose-200 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsxs("span",{children:[e.jsx("code",{children:"ClassCastException"})," at runtime"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"No compile-time protection"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"Production crashes common"})]})]})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/10 dark:to-rose-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-red-300 dark:border-red-800 motion-safe:animate-[problemPulse_2s_ease-in-out_infinite]",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-red-600 dark:text-red-300",children:"💥"})}),"The ClassCastException Crisis"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Scenario:"})," Tuhina is building a student management system for Naihati College. She needs to store student data, but without generics, here's what happens:"]}),e.jsx(s,{code:`import java.util.ArrayList;
import java.util.List;

public class StudentManagerPreGenerics {
    
    public static void main(String[] args) {
        // Create a list for student names
        List studentNames = new ArrayList();
        
        // Adding student names (Strings)
        studentNames.add("Swadeep");
        studentNames.add("Tuhina");
        studentNames.add("Abhronila");
        studentNames.add("Debangshu");
        
        // ERROR PRONE: Developer accidentally adds an Integer
        // This compiles without error!
        studentNames.add(123); // Integer instead of String
        
        // Later in the code, when processing...
        for (int i = 0; i < studentNames.size(); i++) {
            try {
                // This cast will fail for the Integer at runtime
                String name = (String) studentNames.get(i);
                System.out.println("Processing: " + name.toUpperCase());
            } catch (ClassCastException e) {
                // CRASH at runtime!
                System.err.println("ERROR: Expected String but found: " + 
                                  studentNames.get(i).getClass().getName());
                System.err.println("System crashes at 2 AM in production!");
            }
        }
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-4 p-4 bg-red-100 dark:bg-red-900/40 rounded-lg border border-red-300 dark:border-red-700",children:[e.jsxs("div",{className:"flex items-center mb-2",children:[e.jsx("div",{className:"w-3 h-3 bg-red-500 rounded-full animate-pulse mr-2"}),e.jsx("strong",{className:"text-red-800 dark:text-red-300",children:"Runtime Output:"})]}),e.jsx("pre",{className:"text-red-800 dark:text-red-300 text-sm",children:`Processing: SWADEEP
Processing: TUHINA
Processing: ABHRONILA
Processing: DEBANGSHU
ERROR: Expected String but found: java.lang.Integer
System crashes at 2 AM in production!`})]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"Why This Was a MAJOR Problem"}),e.jsxs("ul",{className:"space-y-2 text-red-800 dark:text-red-300 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"Compiles successfully - gives false confidence"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"Fails at runtime - worst possible time"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"Difficult to debug - stack trace shows error, not cause"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-500 mr-2",children:"•"}),e.jsx("span",{children:"Production outages common"})]})]})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-amber-700 dark:text-amber-300 mb-3",children:"Real-World Impact"}),e.jsxs("ul",{className:"space-y-2 text-amber-800 dark:text-amber-300 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-amber-500 mr-2",children:"•"}),e.jsx("span",{children:"Banks: Wrong transaction types causing calculation errors"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-amber-500 mr-2",children:"•"}),e.jsx("span",{children:"E-commerce: Product prices stored as Strings causing billing failures"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-amber-500 mr-2",children:"•"}),e.jsx("span",{children:"Hospital systems: Patient age stored as String causing treatment errors"})]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"The Casting Overhead Problem"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 border border-orange-200 dark:border-orange-800 rounded-xl p-6",children:[e.jsx("h4",{className:"text-xl font-bold text-orange-700 dark:text-orange-300 mb-4",children:"Code Clutter Before Generics"}),e.jsx(s,{code:`// WITHOUT GENERICS - Enterprise application example
public class InventorySystem {
    
    // Method to process items - works with ANY type (dangerous!)
    public void processItems(List items) {
        // Manual type checking and casting EVERYWHERE
        for (Object item : items) {
            if (item instanceof String) {
                String productName = (String) item;
                // Process product...
                System.out.println("Product: " + productName.toUpperCase());
            } else if (item instanceof Integer) {
                Integer quantity = (Integer) item;
                // Process quantity...
                System.out.println("Quantity: " + (quantity * 2));
            } else if (item instanceof Double) {
                Double price = (Double) item;
                // Process price...
                System.out.println("Price with tax: " + (price * 1.18));
            } else {
                // Handle unexpected types
                throw new ClassCastException("Unexpected type: " + item.getClass());
            }
        }
    }
    
    // Another example: Student record processing
    public void processStudentRecords(List records) {
        // EVERY retrieval needs explicit casting
        String name = (String) records.get(0);
        Integer age = (Integer) records.get(1);
        Double grade = (Double) records.get(2);
        
        // What if indices are wrong? Runtime exception!
        // What if types are wrong? Runtime exception!
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-4 p-4 bg-orange-100 dark:bg-orange-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-orange-800 dark:text-orange-300 mb-2",children:"Problems with this approach:"}),e.jsxs("div",{className:"grid grid-cols-1 gap-3 text-sm",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold text-red-600",children:"❌ Boilerplate:"}),e.jsx("p",{children:"Excessive instanceof checks and casts"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold text-red-600",children:"❌ Error-prone:"}),e.jsx("p",{children:"Easy to forget a cast or check"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold text-red-600",children:"❌ Unreadable:"}),e.jsx("p",{children:"Business logic hidden in type checks"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold text-red-600",children:"❌ Inefficient:"}),e.jsx("p",{children:"Runtime type checking overhead"})]})]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 p-6 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-4",children:"Developer Pain Points"}),e.jsx("div",{className:"space-y-3",children:["Had to remember what type was stored where","No IDE support for type checking","Refactoring was dangerous","Team communication gaps caused type mismatches","Testing couldn't catch all type issues","Documentation had to explicitly state types"].map((t,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 text-sm",children:"!"})}),e.jsx("span",{className:"text-red-800 dark:text-red-300",children:t})]},r))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-4",children:"Business Impact"}),e.jsx("div",{className:"space-y-3",children:["Frequent production outages","High maintenance costs","Long debugging cycles","Customer data corruption risks","Compliance violations (wrong data types)","Loss of customer trust"].map((t,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 text-sm",children:"$"})}),e.jsx("span",{className:"text-blue-800 dark:text-blue-300",children:t})]},r))})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-green-300 dark:border-green-800 motion-safe:animate-[solutionGlow_3s_ease-in-out_infinite]",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"How Generics Solved These Problems"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4",children:"Same Problem, Generics Solution"}),e.jsx(s,{code:`// WITH GENERICS - Type safety guaranteed
import java.util.ArrayList;
import java.util.List;

public class StudentManagerWithGenerics {
    
    public static void main(String[] args) {
        // Type-safe list - compiler enforces String only
        List<String> studentNames = new ArrayList&lt;&gt;();
        
        // Adding student names
        studentNames.add("Swadeep");
        studentNames.add("Tuhina");
        studentNames.add("Abhronila");
        studentNames.add("Debangshu");
        
        // COMPILE-TIME ERROR if wrong type is added
        // studentNames.add(123); // ERROR: incompatible types
        
        // Clean processing - no casting needed
        for (String name : studentNames) {
            System.out.println("Processing: " + name.toUpperCase());
        }
        
        // Example with custom types
        List<Student> ichapurStudents = new ArrayList&lt;&gt;();
        ichapurStudents.add(new Student("Raj", 22));
        ichapurStudents.add(new Student("Mita", 21));
        
        // Type-safe operations
        for (Student student : ichapurStudents) {
            System.out.println(student.getName() + " - " + student.getAge());
        }
    }
    
    static class Student {
        private String name;
        private int age;
        
        public Student(String name, int age) {
            this.name = name;
            this.age = age;
        }
        
        public String getName() { return name; }
        public int getAge() { return age; }
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-green-100 dark:bg-green-900/20 p-5 rounded-xl border border-green-200 dark:border-green-700",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-3",children:"Key Improvements"}),e.jsx("div",{className:"space-y-3",children:[{feature:"Compile-Time Type Checking",benefit:"Catches errors during development, not in production"},{feature:"Eliminated Casting",benefit:"Cleaner, more readable code"},{feature:"Self-Documenting Code",benefit:"List<String> clearly shows expected type"},{feature:"IDE Support",benefit:"Autocomplete, refactoring, and error highlighting"},{feature:"Reusable Code",benefit:"Single implementation works for multiple types"},{feature:"Performance",benefit:"No runtime type checking overhead"}].map((t,r)=>e.jsxs("div",{className:"p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsxs("div",{className:"font-semibold text-green-700 dark:text-green-400",children:["✓ ",t.feature]}),e.jsx("div",{className:"text-sm text-green-800/70 dark:text-green-300/70",children:t.benefit})]},r))})]}),e.jsxs("div",{className:"bg-emerald-100 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h5",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-3",children:"Before → After Comparison"}),e.jsxs("div",{className:"space-y-2 text-sm",children:[e.jsxs("div",{className:"flex justify-between items-center p-2 bg-red-50 dark:bg-red-900/30 rounded",children:[e.jsx("span",{className:"text-red-700 dark:text-red-300",children:"Before: Object[] items"}),e.jsx("span",{className:"text-red-500",children:"→"}),e.jsx("span",{className:"text-green-700 dark:text-green-300",children:"After: List&lt;T&gt;"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-red-50 dark:bg-red-900/30 rounded",children:[e.jsx("span",{className:"text-red-700 dark:text-red-300",children:"Before: (String) items.get(i)"}),e.jsx("span",{className:"text-red-500",children:"→"}),e.jsx("span",{className:"text-green-700 dark:text-green-300",children:"After: items.get(i)"})]}),e.jsxs("div",{className:"flex justify-between items-center p-2 bg-red-50 dark:bg-red-900/30 rounded",children:[e.jsx("span",{className:"text-red-700 dark:text-red-300",children:"Before: Runtime ClassCastException"}),e.jsx("span",{className:"text-red-500",children:"→"}),e.jsx("span",{className:"text-green-700 dark:text-green-300",children:"After: Compile-time error"})]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/10 dark:to-violet-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-purple-200 dark:border-purple-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-300",children:"🏢"})}),"Enterprise Migration Story: Barrackpore University"]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"👨‍💻"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-gray-800 dark:text-white",children:"Project: Student Information System"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Legacy system built in 2000, migrated in 2005"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("div",{className:"text-sm font-semibold text-red-700 dark:text-red-300 mb-1",children:"Before Migration"}),e.jsxs("ul",{className:"text-xs text-red-800 dark:text-red-400 space-y-1",children:[e.jsx("li",{children:"3-4 production crashes monthly"}),e.jsx("li",{children:"Avg. 8 hours debugging per crash"}),e.jsx("li",{children:"Student data corruption incidents"}),e.jsx("li",{children:"Manual type validation in UI layer"})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg",children:[e.jsx("div",{className:"text-sm font-semibold text-yellow-700 dark:text-yellow-300 mb-1",children:"Migration Process"}),e.jsxs("ul",{className:"text-xs text-yellow-800 dark:text-yellow-400 space-y-1",children:[e.jsx("li",{children:"6 months migration to JDK 5"}),e.jsx("li",{children:"Gradual generics introduction"}),e.jsx("li",{children:"Team training on type safety"}),e.jsx("li",{children:"IDE-assisted refactoring"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsx("div",{className:"text-sm font-semibold text-green-700 dark:text-green-300 mb-1",children:"After Migration"}),e.jsxs("ul",{className:"text-xs text-green-800 dark:text-green-400 space-y-1",children:[e.jsx("li",{children:"Zero ClassCastException crashes"}),e.jsx("li",{children:"40% reduction in bug reports"}),e.jsx("li",{children:"Code 30% more maintainable"}),e.jsx("li",{children:"New developer onboarding easier"})]})]})]}),e.jsx(s,{code:`// LEGACY CODE (pre-generics)
public class LegacyStudentSystem {
    private Vector allStudents; // Raw type - stores Objects
    
    public void addStudent(Object student) {
        allStudents.add(student);
    }
    
    public void processRecords() {
        for (int i = 0; i < allStudents.size(); i++) {
            // Danger: Need to remember what type is stored
            Student s = (Student) allStudents.get(i); // Runtime risk!
            System.out.println(s.getName());
        }
    }
}

// MIGRATED CODE (with generics)
public class ModernStudentSystem {
    private Vector<Student> allStudents; // Type-safe
    
    public void addStudent(Student student) {
        allStudents.add(student);
    }
    
    public void processRecords() {
        for (Student s : allStudents) { // No casting needed
            System.out.println(s.getName());
        }
    }
    
    // Additional benefit: Generic methods
    public &lt;T&gt; List&lt;T&gt; filterStudents(List&lt;T&gt; students, Filter&lt;T&gt; filter) {
        List&lt;T&gt; result = new ArrayList&lt;&gt;();
        for (T student : students) {
            if (filter.accept(student)) {
                result.add(student);
            }
        }
        return result;
    }
}`,language:"java",showLineNumbers:!0})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300",children:"❓"})}),"Common Misconceptions About the Need for Generics"]}),e.jsx("div",{className:"space-y-6",children:[{myth:"Generics are just syntactic sugar",truth:"No! They provide real compile-time type safety that prevents runtime crashes",example:"Without generics: Runtime ClassCastException → With generics: Compile-time error"},{myth:"We can just use careful programming instead",truth:"Human error is inevitable. Generics automate type safety",example:"Even experienced developers like Abhronila make type mistakes under pressure"},{myth:"Type casting isn't that bad",truth:"Each cast is a potential runtime failure point",example:"In a 10,000 line system, hundreds of casts = hundreds of failure points"},{myth:"Generics are only for collections",truth:"They're for ANY code that needs type safety and reusability",example:"Custom algorithms, data structures, utility classes all benefit"},{myth:"Object-oriented programming solves type safety",truth:"OOP alone doesn't prevent wrong type assignments to collections",example:"ArrayList still needed casting before generics"}].map((t,r)=>e.jsx("div",{className:"bg-gradient-to-r from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-yellow-300 dark:hover:border-yellow-700 transition-all duration-300",children:e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mr-4 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300",children:"✗"})}),e.jsxs("div",{className:"flex-grow",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-1",children:t.myth}),e.jsxs("div",{className:"flex items-center my-2",children:[e.jsx("div",{className:"h-px bg-gray-300 dark:bg-gray-700 flex-grow"}),e.jsx("div",{className:"mx-2 text-gray-500",children:"→"}),e.jsx("div",{className:"h-px bg-gray-300 dark:bg-gray-700 flex-grow"})]}),e.jsxs("div",{className:"flex items-start mt-2",children:[e.jsx("div",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-4 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✓"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-1",children:"The Truth"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 mb-2",children:t.truth}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 italic",children:t.example})]})]})]})]})},r))})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"Historical Insight:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["I've seen the transition from pre-generics Java to modern Java. In 2002, I worked on a banking system in Kolkata where we had ",e.jsx("strong",{children:"weekly production crashes"})," due to ClassCastException. When JDK 5 arrived in 2004 with generics, it wasn't just a feature - it was a ",e.jsx("strong",{children:"revolution"}),"."]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"💡 Critical Understanding"}),e.jsxs("p",{className:"text-sm",children:["Generics move type checking from ",e.jsx("strong",{children:"runtime"})," to ",e.jsx("strong",{children:"compile-time"}),". This is the single most important concept. Debugging a compile-time error takes minutes; debugging a runtime ClassCastException in production takes hours."]})]}),e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"⚠️ Warning for Beginners"}),e.jsxs("p",{className:"text-sm",children:[`Don't think "I'll just use Object and cast". That's exactly how systems fail. Every time Debangshu from Shyamnagar ignores generics, he's creating a future bug.`,e.jsx("strong",{children:" Type safety is non-negotiable in professional code."})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Real Experience:"})," Managed 50+ enterprise Java migrations"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Observation Challenge:"})," Look at legacy code from Ichapur Municipal's old system. How many explicit casts can you find? Each one represents a ",e.jsx("strong",{children:"potential runtime failure"}),"."]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Hint:"})," Try to rewrite a small legacy method using generics. Count how many:"]}),e.jsxs("ul",{className:"list-disc pl-5 text-blue-700 dark:text-blue-400 text-sm",children:[e.jsx("li",{children:"instanceof checks you eliminate"}),e.jsx("li",{children:"explicit casts you remove"}),e.jsx("li",{children:"potential ClassCastException points you fix"})]})]}),e.jsxs("div",{className:"mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:"🧪 Experiment"}),e.jsx("p",{className:"text-sm text-purple-800 dark:text-purple-400",children:"Create two versions of a Student Grade Calculator: one with raw types and casting, one with generics. Intentionally introduce a type error in both. Notice when the error is caught (compile-time vs runtime)."})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Debugging Mindset"}),e.jsx("p",{className:"text-sm",children:'When you see "unchecked" warnings in legacy code, treat them as bugs. Each warning represents a potential production crash waiting to happen.'})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Business Impact"}),e.jsx("p",{className:"text-sm",children:"Calculate: If a ClassCastException causes 4 hours of downtime, and you have 10 such bugs, that's 40 hours of lost productivity. Generics prevent this cost."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_2.1s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Key Takeaways: Why Generics Were Needed"}),e.jsx("div",{className:"grid gap-4",children:["ClassCastException was the #1 runtime error in Java applications pre-JDK5","Every explicit cast was a potential runtime failure point","Code was cluttered with instanceof checks and type casting","No compile-time type safety for collections","Refactoring was dangerous and error-prone","IDE couldn't provide proper type checking assistance","Team collaboration suffered due to unclear type expectations","Production outages were common and expensive to fix","Generics moved type checking from runtime to compile-time","Eliminated entire categories of bugs at their source"].map((t,r)=>e.jsxs("div",{className:a("flex items-center p-4 rounded-lg border transition-all duration-300",r<5?"bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800 hover:border-red-400":"bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800 hover:border-green-400"),children:[e.jsx("div",{className:a("w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0",r<5?"bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300":"bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300"),children:r<5?"!":"✓"}),e.jsx("span",{className:a(r<5?"text-red-800 dark:text-red-300":"text-green-800 dark:text-green-300"),children:t})]},r))}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll dive into ",e.jsx("strong",{children:'"Problems Without Generics (Type Casting and ClassCastException)"'})," - a detailed look at specific failure patterns and their real-world consequences."]})]}),e.jsx("div",{className:"px-4 py-2 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-lg font-semibold",children:"Topic 2/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Understanding the Evolution"}),e.jsx("p",{className:"text-sm",children:"Historical examples from: Barrackpore, Shyamnagar, Ichapur, Naihati education systems"})]})]}),h=Object.freeze(Object.defineProperty({__proto__:null,default:n},Symbol.toStringTag,{value:"Module"})),l=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-rose-50 dark:from-gray-900 dark:to-rose-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes castError {
            0% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
            }
            70% {
              transform: scale(1.05);
              box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
            }
            100% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
            }
          }
          
          @keyframes unsafeCast {
            0% {
              stroke-dashoffset: 100;
              opacity: 0.3;
            }
            50% {
              opacity: 1;
            }
            100% {
              stroke-dashoffset: 0;
              opacity: 0.3;
            }
          }
          
          @keyframes warningPulse {
            0%, 100% {
              opacity: 0.7;
            }
            50% {
              opacity: 1;
            }
          }
          
          @keyframes stackTraceFlow {
            0% {
              transform: translateY(0);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 1;
            }
            100% {
              transform: translateY(100px);
              opacity: 0;
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-rose-600 via-red-600 to-orange-600 dark:from-rose-800 dark:via-red-800 dark:to-orange-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 3"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Problems Without Generics"}),e.jsx("p",{className:"text-xl text-rose-100 dark:text-rose-200 max-w-3xl leading-relaxed",children:"Type Casting Nightmares & ClassCastException - Understanding the exact failure points in pre-generics Java"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-4xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 800 250",className:"w-full h-auto","aria-label":"Visualization of type casting problems and ClassCastException",children:[e.jsxs("g",{children:[e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300 cursor-pointer",children:[e.jsx("rect",{x:"50",y:"50",width:"120",height:"60",rx:"8",fill:"#3B82F6",className:"hover:fill-blue-400"}),e.jsx("text",{x:"110",y:"80",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Developer"}),e.jsx("text",{x:"110",y:"95",textAnchor:"middle",fill:"#BFDBFE",fontSize:"10",children:"Writes Code"})]}),e.jsx("path",{d:"M180,80 L230,80",fill:"none",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#castArrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"205",y:"70",textAnchor:"middle",fill:"#F59E0B",fontSize:"12",children:"(String)"}),e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300 cursor-pointer",children:[e.jsx("rect",{x:"250",y:"50",width:"120",height:"60",rx:"8",fill:"#10B981",className:"hover:fill-emerald-400"}),e.jsx("text",{x:"310",y:"80",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Compiler"}),e.jsx("text",{x:"310",y:"95",textAnchor:"middle",fill:"#A7F3D0",fontSize:"10",children:"Accepts Cast"})]}),e.jsx("path",{d:"M380,80 L430,80 L430,120",fill:"none",stroke:"#6B7280",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsxs("g",{className:"group cursor-pointer motion-safe:animate-[castError_2s_ease-in-out_infinite]",children:[e.jsx("circle",{cx:"480",cy:"120",r:"40",fill:"#EF4444",className:"group-hover:fill-red-500"}),e.jsx("text",{x:"480",y:"120",textAnchor:"middle",fill:"white",fontSize:"20",fontWeight:"bold",children:"💥"}),e.jsx("text",{x:"480",y:"170",textAnchor:"middle",fill:"#FCA5A5",fontSize:"12",children:"Runtime Crash"}),e.jsxs("g",{className:"opacity-0 group-hover:opacity-100 transition-opacity duration-300",children:[e.jsx("line",{x1:"480",y1:"80",x2:"480",y2:"40",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"450",y1:"110",x2:"420",y2:"90",stroke:"#EF4444",strokeWidth:"2"}),e.jsx("line",{x1:"510",y1:"110",x2:"540",y2:"90",stroke:"#EF4444",strokeWidth:"2"})]})]}),e.jsxs("g",{className:"opacity-70 hover:opacity-100 transition-opacity duration-300",children:[e.jsx("rect",{x:"530",y:"90",width:"240",height:"60",rx:"5",fill:"#991B1B",className:"hover:fill-red-900"}),e.jsx("text",{x:"650",y:"115",textAnchor:"middle",fill:"white",fontSize:"10",fontWeight:"bold",children:"ClassCastException"}),e.jsx("text",{x:"650",y:"130",textAnchor:"middle",fill:"#FCA5A5",fontSize:"8",children:"Integer cannot be cast to String"})]})]}),e.jsxs("g",{className:"motion-safe:animate-[stackTraceFlow_3s_ease-in_outfinite]",children:[e.jsx("rect",{x:"100",y:"180",width:"600",height:"40",rx:"5",fill:"#1F2937"}),e.jsx("text",{x:"400",y:"200",textAnchor:"middle",fill:"#F3F4F6",fontSize:"8",children:"at com.example.StudentSystem.processStudent(StudentSystem.java:45)"}),e.jsx("text",{x:"400",y:"210",textAnchor:"middle",fill:"#9CA3AF",fontSize:"7",children:"at com.example.Main.main(Main.java:23)"})]}),e.jsxs("g",{className:"motion-safe:animate-[unsafeCast_3s_linear_infinite]",children:[e.jsx("path",{d:"M100,200 Q150,220 200,200",fill:"none",stroke:"#F59E0B",strokeWidth:"2",strokeDasharray:"10,5"}),e.jsx("path",{d:"M250,200 Q300,180 350,200",fill:"none",stroke:"#F59E0B",strokeWidth:"2",strokeDasharray:"10,5"}),e.jsx("path",{d:"M400,200 Q450,220 500,200",fill:"none",stroke:"#F59E0B",strokeWidth:"2",strokeDasharray:"10,5"}),e.jsx("path",{d:"M550,200 Q600,180 650,200",fill:"none",stroke:"#F59E0B",strokeWidth:"2",strokeDasharray:"10,5"}),e.jsxs("g",{children:[e.jsx("circle",{cx:"100",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"200",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"250",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"350",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"400",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"500",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"550",cy:"200",r:"5",fill:"#F59E0B"}),e.jsx("circle",{cx:"650",cy:"200",r:"5",fill:"#F59E0B"})]}),e.jsx("text",{x:"100",y:"190",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Cast 1"}),e.jsx("text",{x:"200",y:"190",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Cast 2"}),e.jsx("text",{x:"350",y:"190",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Cast 3"}),e.jsx("text",{x:"500",y:"190",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Cast 4"}),e.jsx("text",{x:"650",y:"190",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Cast 5"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"castArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-amber-600 dark:text-amber-300",children:"🔧"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"Type Casting: The Silent Killer"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:["Before generics, ",e.jsx("strong",{children:"every single retrieval from a collection required explicit type casting"}),". Each cast was a potential failure point that would only reveal itself at runtime, often in production."]}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-amber-800 dark:text-amber-200 italic",children:[e.jsx("strong",{children:"Real Analogy:"})," Imagine Tuhina at Naihati Hospital pharmacy. Without labels, she must",e.jsx("strong",{children:"guess and check"})," each medicine. She might give penicillin instead of paracetamol because both are in similar-looking bottles. That's exactly what type casting without generics does!"]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Casting Pattern That Failed"}),e.jsx(s,{code:`// TYPICAL PRE-GENERICS PATTERN - Everywhere in legacy code
public class StudentProcessor {
    
    public void processStudentList(List studentList) {
        // Pattern 1: Direct casting (most dangerous)
        for (int i = 0; i < studentList.size(); i++) {
            // This WILL compile, but might fail at runtime
            Student student = (Student) studentList.get(i);
            System.out.println("Processing: " + student.getName());
        }
        
        // Pattern 2: Casting with instanceof (better but verbose)
        for (Object obj : studentList) {
            if (obj instanceof Student) {
                Student student = (Student) obj;
                processStudent(student);
            } else {
                // Handle error - but this is runtime handling!
                System.err.println("Unexpected type: " + obj.getClass());
                throw new ClassCastException("Expected Student, got " + obj.getClass());
            }
        }
    }
    
    // Pattern 3: Multiple type handling (extremely error-prone)
    public void processMixedList(List mixedList) {
        for (Object obj : mixedList) {
            if (obj instanceof String) {
                String name = (String) obj;
                // Process name...
            } else if (obj instanceof Integer) {
                Integer age = (Integer) obj;
                // Process age...
            } else if (obj instanceof Double) {
                Double grade = (Double) obj;
                // Process grade...
            } else {
                // What about other types? What about null?
                throw new RuntimeException("Unsupported type");
            }
        }
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"Problem 1: Silent Compilation"}),e.jsx("p",{className:"text-red-800 dark:text-red-300 text-sm",children:"Code compiles fine even with wrong casts. The error only appears when that specific line executes."})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 p-5 rounded-xl border border-orange-200 dark:border-orange-800",children:[e.jsx("h4",{className:"font-bold text-orange-700 dark:text-orange-300 mb-3",children:"Problem 2: Verbose Code"}),e.jsx("p",{className:"text-orange-800 dark:text-orange-300 text-sm",children:"Business logic buried under type checking and casting. 30% of code was just type management."})]}),e.jsxs("div",{className:"bg-rose-50 dark:bg-rose-900/20 p-5 rounded-xl border border-rose-200 dark:border-rose-800",children:[e.jsx("h4",{className:"font-bold text-rose-700 dark:text-rose-300 mb-3",children:"Problem 3: Performance Hit"}),e.jsx("p",{className:"text-rose-800 dark:text-rose-300 text-sm",children:"Each instanceof check and cast has runtime overhead. In loops, this adds significant performance cost."})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/10 dark:to-rose-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-red-300 dark:border-red-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-red-600 dark:text-red-300",children:"💣"})}),"ClassCastException: Runtime Time Bomb"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("div",{className:"mb-6",children:[e.jsx("h4",{className:"text-xl font-bold mb-3 text-gray-800 dark:text-white",children:"How ClassCastException Sneaks In"}),e.jsx(s,{code:`// REAL-WORLD SCENARIO: Shyamnagar College Student System
public class EnrollmentSystem {
    private List studentRecords;
    
    public EnrollmentSystem() {
        studentRecords = new ArrayList();
    }
    
    // Method 1: Adding students (works fine)
    public void enrollStudent(Student student) {
        studentRecords.add(student);
    }
    
    // Method 2: Adding student ID (problem!)
    public void addStudentId(Integer id) {
        // Developer thinks: "I'll just add it, retrieve it later"
        studentRecords.add(id); // COMPILES WITHOUT ERROR!
    }
    
    // Method 3: Processing (DISASTER!)
    public void processAllStudents() {
        for (int i = 0; i < studentRecords.size(); i++) {
            // Assume everything is Student - WRONG!
            Student student = (Student) studentRecords.get(i);
            
            // This works for actual Students...
            String email = generateEmail(student.getName());
            
            // ...but CRASHES on the Integer!
            // ClassCastException: Integer cannot be cast to Student
        }
    }
    
    // The worst part: This might work in testing!
    public void testScenario() {
        enrollStudent(new Student("Swadeep", 22));
        enrollStudent(new Student("Tuhina", 21));
        processAllStudents(); // Works fine!
        
        // Later, another developer adds:
        addStudentId(1001); // Seems harmless
        
        // Much later, in production:
        processAllStudents(); // 💥 BOOM! ClassCastException
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-red-100 dark:bg-red-900/30 p-5 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-red-800 dark:text-red-300 mb-3",children:"Why This is So Dangerous"}),e.jsxs("ul",{className:"space-y-2 text-red-800 dark:text-red-300 text-sm",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-600 mr-2",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Separated cause and effect:"})," Bug introduced in one method, crashes in another"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-600 mr-2",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Time-delayed failure:"})," Code works for months, then suddenly crashes"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-600 mr-2",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Testing misses it:"})," If test doesn't call addStudentId(), bug goes undetected"]})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-red-600 mr-2",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Stack trace misleading:"})," Points to casting line, not where wrong type was added"]})]})]})]}),e.jsxs("div",{className:"bg-orange-100 dark:bg-orange-900/30 p-5 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-orange-800 dark:text-orange-300 mb-3",children:"Real Production Impact"}),e.jsxs("div",{className:"space-y-3 text-sm",children:[e.jsxs("div",{className:"p-3 bg-orange-50 dark:bg-orange-900/50 rounded",children:[e.jsx("div",{className:"font-semibold text-orange-700 dark:text-orange-300",children:"Barrackpore Hospital System (2003)"}),e.jsx("div",{className:"text-orange-800/70 dark:text-orange-300/70 text-xs",children:"Patient age stored as String by new developer. System crashed during midnight batch processing. Emergency patients delayed for 4 hours."})]}),e.jsxs("div",{className:"p-3 bg-orange-50 dark:bg-orange-900/50 rounded",children:[e.jsx("div",{className:"font-semibold text-orange-700 dark:text-orange-300",children:"Ichapur Bank (2002)"}),e.jsx("div",{className:"text-orange-800/70 dark:text-orange-300/70 text-xs",children:"Transaction amount stored as Double instead of BigDecimal. Cast to BigDecimal failed during interest calculation. Financial discrepancy discovered weeks later."})]})]})]})]})]}),e.jsxs("div",{className:"bg-gray-900 text-gray-100 p-6 rounded-xl font-mono text-sm",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-3 h-3 bg-red-500 rounded-full mr-2"}),e.jsx("div",{className:"w-3 h-3 bg-yellow-500 rounded-full mr-2"}),e.jsx("div",{className:"w-3 h-3 bg-green-500 rounded-full mr-2"}),e.jsx("span",{className:"text-gray-400 ml-auto",children:"Terminal - Production Error Log"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-red-400",children:'Exception in thread "main" java.lang.ClassCastException: java.lang.Integer cannot be cast to com.example.Student'}),e.jsx("div",{className:"text-gray-400 ml-4",children:"at com.example.EnrollmentSystem.processAllStudents(EnrollmentSystem.java:45)"}),e.jsx("div",{className:"text-gray-400 ml-8",children:"at com.example.EnrollmentSystem.testScenario(EnrollmentSystem.java:78)"}),e.jsx("div",{className:"text-gray-400 ml-12",children:"at com.example.Main.main(Main.java:12)"}),e.jsx("div",{className:"mt-4 text-yellow-300",children:"// Debugging this requires:"}),e.jsx("div",{className:"text-gray-300 ml-4",children:"1. Find line 45 (casting line) - Easy"}),e.jsx("div",{className:"text-gray-300 ml-4",children:"2. Trace back WHERE the Integer came from - Hard!"}),e.jsx("div",{className:"text-gray-300 ml-4",children:"3. Could be added anywhere in the codebase"}),e.jsx("div",{className:"text-gray-300 ml-4",children:"4. Could be added months ago by different developer"}),e.jsx("div",{className:"mt-4 text-red-300",children:"// Meanwhile, production system is DOWN"})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Common Failure Patterns Without Generics"}),e.jsx("div",{className:"space-y-8",children:[{title:"The Accidental Polymorphism Bug",scenario:"Swadeep stores different subclasses in same list without instanceof checks",code:`List shapes = new ArrayList();
shapes.add(new Circle()); // Circle extends Shape
shapes.add(new Rectangle()); // Rectangle extends Shape
shapes.add("Square"); // Oops! String not Shape

// Later...
Shape s = (Shape) shapes.get(2); // ClassCastException!`,impact:"Assumption that all items extend same base class fails",fix:"Generics enforce: List<Shape> shapes = new ArrayList&lt;&gt;();"},{title:"The Null Casting Problem",scenario:"Abhronila retrieves null from list, casts it blindly",code:`List items = new ArrayList();
items.add(null); // Null allowed
items.add("Hello");

// Processing without null check
String item = (String) items.get(0); // NullPointerException!
// Wait, it's null, not wrong type, but still crashes!`,impact:"Two different exceptions from same pattern",fix:"Generics don't prevent null, but make type expectations clear"},{title:"The Collection-of-Collections Trap",scenario:"Debangshu creates list of lists, loses track of inner types",code:`List listOfLists = new ArrayList();
List<String> names = Arrays.asList("A", "B");
List<Integer> ages = Arrays.asList(20, 21);

listOfLists.add(names);
listOfLists.add(ages); // Mixed types!

// Processing...
List<String> firstList = (List<String>) listOfLists.get(0); // OK
List<String> secondList = (List<String>) listOfLists.get(1); // ClassCastException!`,impact:"Complex nested structures become type nightmares",fix:"Generics allow: List<List<String>> for homogeneous nesting"},{title:"The API Boundary Failure",scenario:"Library returns raw types, calling code makes wrong assumptions",code:`// Library method (pre-generics)
public List getStudents() {
    return Arrays.asList("Alice", 25, "Bob"); // Mixed types!
}

// Client code
List students = library.getStudents();
for (Object obj : students) {
    Student s = (Student) obj; // CRASH! Not Student objects
}`,impact:"Third-party libraries become reliability hazards",fix:"Generics in APIs: public List<Student> getStudents()"}].map((t,r)=>e.jsxs("div",{className:a("bg-gradient-to-r p-6 rounded-xl border hover:scale-[1.02] transition-all duration-300",r%2===0?"from-red-50 to-orange-50 dark:from-red-900/10 dark:to-orange-900/10 border-red-200 dark:border-red-800 hover:border-red-400":"from-rose-50 to-pink-50 dark:from-rose-900/10 dark:to-pink-900/10 border-rose-200 dark:border-rose-800 hover:border-rose-400"),children:[e.jsxs("div",{className:"flex items-start mb-4",children:[e.jsx("div",{className:a("w-10 h-10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0",r%2===0?"bg-red-100 dark:bg-red-900":"bg-rose-100 dark:bg-rose-900"),children:e.jsxs("span",{className:a("font-bold",r%2===0?"text-red-600 dark:text-red-300":"text-rose-600 dark:text-rose-300"),children:["#",r+1]})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-2 text-gray-800 dark:text-white",children:t.title}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-3",children:t.scenario})]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Problem Code:"}),e.jsx("div",{className:"bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono overflow-x-auto",children:t.code})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-red-600 dark:text-red-400 mb-1",children:"Impact:"}),e.jsx("div",{className:"text-gray-700 dark:text-gray-300",children:t.impact})]}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-green-600 dark:text-green-400 mb-1",children:"Generics Solution:"}),e.jsx("div",{className:"text-gray-700 dark:text-gray-300",children:t.fix})]})]})]})]},r))})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-300 dark:border-blue-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Compile-Time vs Runtime: The Critical Difference"}),e.jsxs("div",{className:"grid lg:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl text-green-600 dark:text-green-300",children:"✅"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"With Generics: Compile-Time Error"}),e.jsx("p",{className:"text-green-600 dark:text-green-400",children:"Error caught during development"})]})]}),e.jsx(s,{code:`import java.util.ArrayList;
import java.util.List;

public class SafeSystemWithGenerics {
    public static void main(String[] args) {
        // Type-safe declaration
        List<String> studentNames = new ArrayList&lt;&gt;();
        
        // ✅ Correct usage
        studentNames.add("Swadeep");
        studentNames.add("Tuhina");
        
        // ❌ COMPILE-TIME ERROR
        // The following line WON'T COMPILE
        studentNames.add(123); // Error: incompatible types
        
        // Error message appears IMMEDIATELY in IDE:
        // "incompatible types: int cannot be converted to String"
        
        // Developer fixes it immediately:
        studentNames.add("Abhronila"); // Fixed!
        
        // Clean processing - no casting needed
        for (String name : studentNames) {
            System.out.println(name.toUpperCase()); // Safe!
        }
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-4 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Benefits:"}),e.jsxs("ul",{className:"space-y-1 text-green-800 dark:text-green-300 text-sm",children:[e.jsx("li",{children:"• Error caught when writing code (immediate feedback)"}),e.jsx("li",{children:"• IDE shows red underline instantly"}),e.jsx("li",{children:"• Developer fixes before committing code"}),e.jsx("li",{children:"• Never reaches testing or production"}),e.jsx("li",{children:"• Zero runtime cost for type safety"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-red-100 dark:bg-red-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl text-red-600 dark:text-red-300",children:"💥"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"Without Generics: Runtime Failure"}),e.jsx("p",{className:"text-red-600 dark:text-red-400",children:"Error appears in production"})]})]}),e.jsx(s,{code:`import java.util.ArrayList;
import java.util.List;

public class UnsafeSystemPreGenerics {
    public static void main(String[] args) {
        // Raw type - accepts anything
        List studentNames = new ArrayList();
        
        // Adding names (works fine)
        studentNames.add("Swadeep");
        studentNames.add("Tuhina");
        
        // ❌ BUG INTRODUCED - COMPILES FINE!
        // Developer accidentally adds Integer
        studentNames.add(123); // No compile error!
        
        // Code passes code review (looks fine)
        // Code passes unit tests (might not test this path)
        // Code deployed to production...
        
        // Weeks later, during critical operation:
        for (int i = 0; i < studentNames.size(); i++) {
            // 💥 RUNTIME ClassCastException!
            String name = (String) studentNames.get(i);
            System.out.println(name.toUpperCase());
        }
        
        // Production system crashes at 2 AM
        // Emergency call to developer
        // Hours spent debugging
        // Business impact: High
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-4 p-4 bg-red-100 dark:bg-red-900/30 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-red-800 dark:text-red-300 mb-2",children:"Costs:"}),e.jsxs("ul",{className:"space-y-1 text-red-800 dark:text-red-300 text-sm",children:[e.jsx("li",{children:"• Error appears weeks/months after coding"}),e.jsx("li",{children:"• Debugging requires production access"}),e.jsx("li",{children:"• Business operations disrupted"}),e.jsx("li",{children:"• Emergency fixes under pressure"}),e.jsx("li",{children:"• Loss of customer trust"}),e.jsx("li",{children:"• Financial impact from downtime"})]})]})]})]}),e.jsxs("div",{className:"mt-8 p-6 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white text-center",children:"The Economic Impact"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 text-center",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-red-600 dark:text-red-400",children:"$10,000+"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Average cost of 4-hour production outage"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-red-600 dark:text-red-400",children:"8 hours"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Average debug time for ClassCastException"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-3xl font-bold text-green-600 dark:text-green-400",children:"2 minutes"}),e.jsx("div",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Fix time for compile-time type error"})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300",children:"⚠️"})}),"The instanceof Anti-Pattern & Why It Failed"]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg mb-6",children:["Many developers tried to work around type safety issues using ",e.jsx("code",{children:"instanceof"})," checks. While better than blind casting, this approach had major flaws that generics solve elegantly."]}),e.jsx(s,{code:`// THE instanceof ANTI-PATTERN - Pre-generics "solution"
public class StudentProcessor {
    
    public void processStudentData(List data) {
        for (Object item : data) {
            if (item instanceof String) {
                // Process student name
                String name = (String) item;
                System.out.println("Student: " + name);
                
            } else if (item instanceof Integer) {
                // Process student age
                Integer age = (Integer) item;
                if (age < 0 || age > 150) {
                    throw new IllegalArgumentException("Invalid age");
                }
                System.out.println("Age: " + age);
                
            } else if (item instanceof Double) {
                // Process student grade
                Double grade = (Double) item;
                System.out.println("Grade: " + grade);
                
            } else if (item instanceof List) {
                // Nested list - recursive processing needed
                processStudentData((List) item);
                
            } else if (item == null) {
                // Handle null case
                System.out.println("Null data encountered");
                
            } else {
                // Unexpected type - runtime error
                throw new ClassCastException("Unexpected type: " + 
                    item.getClass().getName());
            }
        }
    }
    
    // Problems with this approach:
    // 1. Verbose - business logic buried in type checks
    // 2. Incomplete - what about new types added later?
    // 3. Performance - instanceof has runtime cost
    // 4. Maintenance - adding new type requires modifying this method
    // 5. Error-prone - easy to forget a type check
}`,language:"java",showLineNumbers:!0}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-xl border border-yellow-200 dark:border-yellow-800",children:[e.jsx("h4",{className:"text-xl font-bold text-yellow-700 dark:text-yellow-300 mb-4",children:"Why instanceof Wasn't Enough"}),e.jsx("div",{className:"space-y-4",children:[{issue:"Runtime Overhead",detail:"Each instanceof check executes at runtime, adding performance cost"},{issue:"Not Extensible",detail:"Adding new types requires modifying all instanceof chains"},{issue:"Breaks OCP",detail:"Open/Closed Principle violated - code not closed for modification"},{issue:"No Compile-Time Safety",detail:"Forgotten instanceof check still leads to ClassCastException"},{issue:"Code Duplication",detail:"Same type checks repeated across codebase"}].map((t,r)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300 text-sm",children:"!"})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-yellow-800 dark:text-yellow-300",children:t.issue}),e.jsx("div",{className:"text-sm text-yellow-700/70 dark:text-yellow-400/70",children:t.detail})]})]},r))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4",children:"How Generics Solve This"}),e.jsx("div",{className:"space-y-4",children:[{solution:"Compile-Time Resolution",detail:"Type checking happens during compilation, zero runtime cost"},{solution:"Type Parameters",detail:"Methods declare type constraints: <T extends Student>"},{solution:"Code Reuse",detail:"Single implementation works for multiple compatible types"},{solution:"IDE Support",detail:"Autocomplete and error detection based on type parameters"},{solution:"Self-Documenting",detail:"Method signatures clearly show type expectations"}].map((t,r)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 text-sm",children:"✓"})}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-green-800 dark:text-green-300",children:t.solution}),e.jsx("div",{className:"text-sm text-green-700/70 dark:text-green-400/70",children:t.detail})]})]},r))})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"Debugging War Story:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["In 2001, I spent ",e.jsx("strong",{children:"three consecutive nights"})," debugging a ClassCastException in a Kolkata banking system. The error occurred only during month-end processing. We had to:"]}),e.jsxs("ol",{className:"list-decimal pl-5 space-y-2 text-gray-700 dark:text-gray-300 mb-4",children:[e.jsx("li",{children:"Reproduce the error in production-like environment (took 6 hours)"}),e.jsx("li",{children:"Add debug logs throughout the codebase (added 200+ lines)"}),e.jsx("li",{children:"Trace through execution to find where wrong type was added (found after 18 hours)"}),e.jsxs("li",{children:["The culprit? A developer from Ichapur branch had added a transaction ID as Integer instead of String to a customer list, ",e.jsx("strong",{children:"6 months earlier!"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-red-50 dark:bg-red-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"💡 Critical Insight"}),e.jsxs("p",{className:"text-sm",children:["Every explicit cast in your code is a ",e.jsx("strong",{children:"liability"}),". Count them in legacy systems - you'll find hundreds. Each one can fail in production."]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"🎯 Teaching Moment"}),e.jsxs("p",{className:"text-sm",children:[`When Swadeep asks "Why can't I just use Object and cast?", show him this cost analysis.`,e.jsx("strong",{children:" Prevention is 100x cheaper than debugging."})]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Experience:"})," Debugged 200+ ClassCastException cases pre-generics"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Code Analysis Challenge:"})," Take a legacy system from Barrackpore College (pre-2005). Calculate the ",e.jsx("strong",{children:"type safety risk score"}),":"]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg mb-4",children:[e.jsx("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:e.jsx("strong",{children:"Risk Score Formula:"})}),e.jsxs("div",{className:"text-sm text-blue-700 dark:text-blue-400 space-y-1",children:[e.jsx("div",{children:"1. Count all explicit casts in codebase"}),e.jsx("div",{children:"2. Multiply by probability of wrong type (estimate 0.01%)"}),e.jsx("div",{children:"3. Multiply by cost per failure ($10,000)"}),e.jsx("div",{children:"4. Divide by time between deployments (days)"})]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:"🧪 Experiment"}),e.jsx("p",{className:"text-sm text-purple-800 dark:text-purple-400",children:"Write a small program with 10 explicit casts. Intentionally introduce one type error. Run it 1000 times. Notice: The error only appears when that specific code path executes. This demonstrates why testing often misses these bugs."})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Debugging Mindset"}),e.jsx("p",{className:"text-sm",children:`When you see a ClassCastException, don't just fix the cast. Ask: "Why was the wrong type here? How can I prevent this entire category of error?"`})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Business Perspective"}),e.jsx("p",{className:"text-sm",children:"Calculate downtime cost for your organization. Then calculate: How many ClassCastExceptions would generics prevent? That's your ROI for migrating to generics."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Key Problems Without Generics"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"text-xl font-bold text-red-600 dark:text-red-400 mb-4",children:"Type Casting Issues"}),["Every collection retrieval required explicit casting","Casts compiled successfully even when wrong","Runtime ClassCastException was common","Debugging required tracing back to source of wrong type","Null handling mixed with type casting created confusion","Complex nested structures became type nightmares","API boundaries lost type information","Refactoring was dangerous due to hidden type dependencies"].map((t,r)=>e.jsxs("div",{className:"flex items-start p-3 bg-red-50 dark:bg-red-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 text-sm",children:"!"})}),e.jsx("span",{className:"text-red-800 dark:text-red-300",children:t})]},r))]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h4",{className:"text-xl font-bold text-green-600 dark:text-green-400 mb-4",children:"Why Generics Solve These"}),["Compile-time type checking catches errors early","Eliminates explicit casting completely","Self-documenting code shows type expectations","IDE provides type-aware autocomplete and refactoring","Type parameters enforce constraints at declaration","Generic methods work with multiple types safely","Collection types preserved through API boundaries","Null handling separate from type safety concerns"].map((t,r)=>e.jsxs("div",{className:"flex items-start p-3 bg-green-50 dark:bg-green-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 text-sm",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},r))]})]}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll explore ",e.jsx("strong",{children:'"Generic Classes"'})," - learning how to create your own type-safe containers and data structures using Java generics."]})]}),e.jsx("div",{className:"px-4 py-2 bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-300 rounded-lg font-semibold",children:"Topic 3/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Understanding Failure Patterns"}),e.jsx("p",{className:"text-sm",children:"Based on real case studies from: Barrackpore, Shyamnagar, Ichapur, Naihati systems"})]})]}),g=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-gray-900 dark:to-emerald-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes blueprintGlow {
            0%, 100% {
              box-shadow: 0 4px 6px -1px rgba(34, 197, 94, 0.1);
            }
            50% {
              box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3);
            }
          }
          
          @keyframes typeParameterFlow {
            0% {
              stroke-dashoffset: 100;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
          
          @keyframes instanceCreation {
            0% {
              transform: scale(0.8);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          @keyframes templatePulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 dark:from-emerald-800 dark:via-green-800 dark:to-teal-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 4"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Generic Classes"}),e.jsx("p",{className:"text-xl text-emerald-100 dark:text-emerald-200 max-w-3xl leading-relaxed",children:"Creating Type-Safe Containers - Blueprints that adapt to any data type"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-4xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 800 250",className:"w-full h-auto","aria-label":"Visualization of generic class concept",children:[e.jsxs("g",{className:"group cursor-pointer",children:[e.jsx("rect",{x:"50",y:"50",width:"300",height:"150",rx:"15",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeDasharray:"10,5",className:"text-emerald-400 group-hover:stroke-4 transition-all duration-300",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"10,5;20,5;10,5",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"200",y:"90",textAnchor:"middle",fill:"currentColor",fontSize:"20",fontWeight:"bold",children:"Generic Blueprint"}),e.jsxs("g",{className:"motion-safe:animate-[typeParameterFlow_2s_ease-in-out_infinite]",children:[e.jsx("rect",{x:"180",y:"110",width:"40",height:"30",rx:"5",fill:"#10B981",className:"group-hover:fill-emerald-400"}),e.jsx("text",{x:"200",y:"130",textAnchor:"middle",fill:"white",fontSize:"16",fontWeight:"bold",children:"<T>"}),e.jsx("text",{x:"200",y:"150",textAnchor:"middle",fill:"#A7F3D0",fontSize:"10",children:"Type Parameter"})]}),e.jsxs("text",{x:"200",y:"185",textAnchor:"middle",fill:"currentColor",fontSize:"14",children:["class Box<T> ","{ ... }"]})]}),e.jsxs("g",{children:[e.jsx("path",{d:"M370,125 L430,125",fill:"none",stroke:"currentColor",strokeWidth:"2",markerEnd:"url(#createArrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"400",y:"115",textAnchor:"middle",fill:"currentColor",fontSize:"12",children:"new Box<>()"})]}),e.jsxs("g",{className:"motion-safe:animate-[instanceCreation_1s_ease-out_0.5s_both]",children:[e.jsxs("g",{className:"group hover:animate-[templatePulse_1s_ease-in-out] cursor-pointer",children:[e.jsx("rect",{x:"470",y:"30",width:"100",height:"70",rx:"10",fill:"#3B82F6",className:"group-hover:fill-blue-400 transition-colors duration-300"}),e.jsx("text",{x:"520",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Box<String>"}),e.jsx("rect",{x:"495",y:"60",width:"50",height:"30",rx:"5",fill:"#1D4ED8"}),e.jsx("text",{x:"520",y:"78",textAnchor:"middle",fill:"white",fontSize:"12",children:'"Hello"'})]}),e.jsxs("g",{className:"group hover:animate-[templatePulse_1s_ease-in-out] cursor-pointer",style:{animationDelay:"0.2s"},children:[e.jsx("rect",{x:"470",y:"110",width:"100",height:"70",rx:"10",fill:"#EF4444",className:"group-hover:fill-red-400 transition-colors duration-300"}),e.jsx("text",{x:"520",y:"130",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Box<Integer>"}),e.jsx("rect",{x:"495",y:"140",width:"50",height:"30",rx:"5",fill:"#DC2626"}),e.jsx("text",{x:"520",y:"158",textAnchor:"middle",fill:"white",fontSize:"12",children:"42"})]}),e.jsxs("g",{className:"group hover:animate-[templatePulse_1s_ease-in-out] cursor-pointer",style:{animationDelay:"0.4s"},children:[e.jsx("rect",{x:"470",y:"190",width:"100",height:"70",rx:"10",fill:"#8B5CF6",className:"group-hover:fill-violet-400 transition-colors duration-300"}),e.jsx("text",{x:"520",y:"210",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Box<Double>"}),e.jsx("rect",{x:"495",y:"220",width:"50",height:"30",rx:"5",fill:"#7C3AED"}),e.jsx("text",{x:"520",y:"238",textAnchor:"middle",fill:"white",fontSize:"12",children:"3.14"})]}),e.jsxs("g",{className:"group hover:animate-[templatePulse_1s_ease-in-out] cursor-pointer",style:{animationDelay:"0.6s"},children:[e.jsx("rect",{x:"590",y:"70",width:"150",height:"110",rx:"10",fill:"#F59E0B",className:"group-hover:fill-amber-400 transition-colors duration-300"}),e.jsx("text",{x:"665",y:"90",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Box<Student>"}),e.jsx("rect",{x:"615",y:"105",width:"100",height:"60",rx:"5",fill:"#D97706"}),e.jsx("text",{x:"665",y:"125",textAnchor:"middle",fill:"white",fontSize:"10",children:"Student Object"}),e.jsx("text",{x:"665",y:"140",textAnchor:"middle",fill:"#FDE68A",fontSize:"8",children:'name: "Swadeep"'}),e.jsx("text",{x:"665",y:"150",textAnchor:"middle",fill:"#FDE68A",fontSize:"8",children:"age: 22"})]})]}),e.jsxs("g",{className:"opacity-50",children:[e.jsx("line",{x1:"200",y1:"200",x2:"520",y2:"95",stroke:"#10B981",strokeWidth:"1",strokeDasharray:"5,5"}),e.jsx("line",{x1:"200",y1:"200",x2:"520",y2:"175",stroke:"#10B981",strokeWidth:"1",strokeDasharray:"5,5"}),e.jsx("line",{x1:"200",y1:"200",x2:"520",y2:"255",stroke:"#10B981",strokeWidth:"1",strokeDasharray:"5,5"}),e.jsx("line",{x1:"200",y1:"200",x2:"665",y2:"125",stroke:"#10B981",strokeWidth:"1",strokeDasharray:"5,5"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"createArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"currentColor"})})})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700 motion-safe:animate-[blueprintGlow_3s_ease-in-out_infinite]",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-emerald-600 dark:text-emerald-300",children:"🏗️"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"What Are Generic Classes?"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:["A ",e.jsx("strong",{children:"Generic Class"})," is a class that can work with any data type while maintaining",e.jsx("strong",{children:" compile-time type safety"}),". It's like a blueprint for creating type-safe containers where the actual type is specified when the class is instantiated."]}),e.jsx("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-emerald-800 dark:text-emerald-200 italic",children:[e.jsx("strong",{children:"Analogy:"})," Think of a ",e.jsx("strong",{children:"mold"})," in a Barrackpore sweet factory. The mold (generic class) can create rosogolla (String), sandesh (Integer), or mishti doi (Double) based on the ingredients (type parameter) you pour into it. One mold, many specific sweets!"]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Core Concept"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-6 rounded-xl border border-emerald-200 dark:border-emerald-800 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-3",children:"Class Definition (Blueprint)"}),e.jsx(s,{code:`// Generic Class Blueprint
// T is a Type Parameter - placeholder for actual type
public class Box&lt;T&gt; {
    private T content;  // T can be String, Integer, Student, etc.
    
    public void setContent(T content) {
        this.content = content;
    }
    
    public T getContent() {
        return content;  // Returns the specific type T
    }
    
    // Other methods can use T as well
    public boolean isEmpty() {
        return content == null;
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("p",{className:"text-emerald-800 dark:text-emerald-300 mt-4 text-sm",children:["The ",e.jsx("code",{children:"Box<T>"})," class is a ",e.jsx("strong",{children:"template"}),". ",e.jsx("code",{children:"T"})," is a placeholder that gets replaced with actual types."]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"Class Usage (Instances)"}),e.jsx(s,{code:`// Creating SPECIFIC instances from the blueprint
public class Main {
    public static void main(String[] args) {
        // String Box - T becomes String
        Box<String> stringBox = new Box&lt;&gt;();
        stringBox.setContent("Hello from Barrackpore!");
        String message = stringBox.getContent(); // No casting!
        
        // Integer Box - T becomes Integer
        Box<Integer> ageBox = new Box&lt;&gt;();
        ageBox.setContent(22);
        int age = ageBox.getContent(); // Auto-unboxing works
        
        // Custom type Box - T becomes Student
        Box<Student> studentBox = new Box&lt;&gt;();
        studentBox.setContent(new Student("Swadeep", "Computer Science"));
        Student student = studentBox.getContent(); // Type safe!
        
        // COMPILE-TIME TYPE SAFETY
        // stringBox.setContent(123); // ERROR: incompatible types
        // studentBox.setContent("Tuhina"); // ERROR: String not Student
    }
}`,language:"java",showLineNumbers:!0}),e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mt-4 text-sm",children:["Each instance is ",e.jsx("strong",{children:"type-specific"}),". The compiler enforces type consistency."]})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/10 dark:to-violet-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-purple-300 dark:border-purple-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-300",children:"🔬"})}),"Anatomy of a Generic Class"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Class Declaration"}),e.jsx("div",{className:"space-y-6",children:[{component:"Type Parameter",syntax:"&lt;T&gt;",purpose:"Placeholder for actual type",example:"class Container&lt;T&gt;"},{component:"Multiple Parameters",syntax:"<K, V>",purpose:"Multiple type placeholders",example:"class Pair<K, V>"},{component:"Type Variable",syntax:"T item",purpose:"Field using type parameter",example:"private T content;"},{component:"Generic Method Parameter",syntax:"(T param)",purpose:"Method accepting type T",example:"public void add(T item)"},{component:"Return Type",syntax:"T get()",purpose:"Method returning type T",example:"public T getContent()"}].map((t,r)=>e.jsxs("div",{className:"p-4 bg-gradient-to-r from-purple-100 to-violet-100 dark:from-purple-900/30 dark:to-violet-900/30 rounded-lg border border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:t.component}),e.jsx("code",{className:"text-sm bg-purple-200 dark:bg-purple-800 px-2 py-1 rounded",children:t.syntax})]}),e.jsx("div",{className:"text-xs text-purple-600 dark:text-purple-400 bg-white/50 dark:bg-gray-800/50 px-2 py-1 rounded",children:t.example})]}),e.jsx("p",{className:"text-sm text-purple-800 dark:text-purple-400",children:t.purpose})]},r))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Complete Example"}),e.jsx(s,{code:`// Generic Pair Class - Two different types
public class Pair<K, V> {
    // Fields using type parameters
    private K key;
    private V value;
    
    // Constructor using type parameters
    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }
    
    // Getters with exact return types
    public K getKey() {
        return key;  // Returns type K
    }
    
    public V getValue() {
        return value; // Returns type V
    }
    
    // Setters enforcing type safety
    public void setKey(K key) {
        this.key = key;
    }
    
    public void setValue(V value) {
        this.value = value;
    }
    
    // Utility method using both types
    public String toString() {
        return "Pair: " + key + " → " + value;
    }
    
    // Generic method inside generic class
    public <U> Pair<K, U> transformValue(Function<V, U> transformer) {
        U newValue = transformer.apply(value);
        return new Pair&lt;&gt;(key, newValue);
    }
}

// Usage example from Ichapur College
Pair<String, Integer> studentGrade = new Pair&lt;&gt;("Swadeep", 85);
String name = studentGrade.getKey();      // String
int grade = studentGrade.getValue();      // Integer

Pair<Integer, String> productInfo = new Pair&lt;&gt;(101, "Laptop");
int productId = productInfo.getKey();     // Integer
String productName = productInfo.getValue(); // String`,language:"java",showLineNumbers:!0})]})]})}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20 p-6 rounded-xl border border-emerald-300 dark:border-emerald-700",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Type Parameter Naming Conventions"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-4",children:[{letter:"T",meaning:"Type",example:"Box&lt;T&gt;"},{letter:"E",meaning:"Element",example:"List&lt;E&gt;"},{letter:"K",meaning:"Key",example:"Map<K, V>"},{letter:"V",meaning:"Value",example:"Map<K, V>"},{letter:"N",meaning:"Number",example:"Calculator&lt;N&gt;"}].map((t,r)=>e.jsxs("div",{className:"text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-emerald-200 dark:border-emerald-800 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-300",children:[e.jsx("div",{className:"text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-2",children:t.letter}),e.jsx("div",{className:"font-semibold text-emerald-800 dark:text-emerald-300",children:t.meaning}),e.jsx("div",{className:"text-xs text-emerald-700/70 dark:text-emerald-400/70 mt-1",children:t.example})]},r))}),e.jsxs("p",{className:"text-sm text-emerald-800 dark:text-emerald-400 mt-4",children:[e.jsx("strong",{children:"Pro Tip:"})," Use descriptive names for complex scenarios:",e.jsx("code",{children:" <ITEM_TYPE>, <RESULT_TYPE>, <KEY_TYPE, VALUE_TYPE>"})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Practical Generic Class Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 p-6 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"📦"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"1. Generic Container Class"}),e.jsx("p",{className:"text-blue-600 dark:text-blue-400",children:"Naihati College Library System"})]})]}),e.jsx(s,{code:`// Generic Container for Library Items
public class LibraryContainer&lt;T&gt; {
    private T[] items;
    private int size;
    private int capacity;
    
    @SuppressWarnings("unchecked")
    public LibraryContainer(int capacity) {
        this.capacity = capacity;
        this.items = (T[]) new Object[capacity]; // Generic array creation
        this.size = 0;
    }
    
    // Type-safe addition
    public void addItem(T item) {
        if (size >= capacity) {
            throw new IllegalStateException("Container is full");
        }
        items[size++] = item;
    }
    
    // Type-safe retrieval
    public T getItem(int index) {
        if (index < 0 || index >= size) {
            throw new IndexOutOfBoundsException("Invalid index: " + index);
        }
        return items[index]; // No casting needed!
    }
    
    // Type-safe search
    public boolean contains(T item) {
        for (int i = 0; i < size; i++) {
            if (items[i].equals(item)) {
                return true;
            }
        }
        return false;
    }
    
    // Usage in Shyamnagar Library
    public static void main(String[] args) {
        // Container for Books (String titles)
        LibraryContainer<String> bookTitles = new LibraryContainer&lt;&gt;(100);
        bookTitles.addItem("Java Programming");
        bookTitles.addItem("Data Structures");
        String book = bookTitles.getItem(0); // Type: String
        
        // Container for Student IDs (Integer)
        LibraryContainer<Integer> studentIds = new LibraryContainer&lt;&gt;(500);
        studentIds.addItem(1001);
        studentIds.addItem(1002);
        int id = studentIds.getItem(0); // Type: Integer
        
        // Container for Custom Objects
        LibraryContainer<Student> students = new LibraryContainer&lt;&gt;(50);
        students.addItem(new Student("Tuhina", 21));
        Student student = students.getItem(0); // Type: Student
        
        // TYPE SAFETY ENFORCED:
        // bookTitles.addItem(123); // COMPILE ERROR
        // studentIds.addItem("Abhronila"); // COMPILE ERROR
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"📄"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"2. Generic Response Wrapper"}),e.jsx("p",{className:"text-green-600 dark:text-green-400",children:"Barrackpore University API System"})]})]}),e.jsx(s,{code:`// Generic API Response Wrapper
public class ApiResponse&lt;T&gt; {
    private boolean success;
    private String message;
    private T data;  // Generic data payload
    private long timestamp;
    
    // Constructor for successful responses
    public static &lt;T&gt; ApiResponse&lt;T&gt; success(T data) {
        ApiResponse&lt;T&gt; response = new ApiResponse&lt;&gt;();
        response.success = true;
        response.message = "Operation successful";
        response.data = data;
        response.timestamp = System.currentTimeMillis();
        return response;
    }
    
    // Constructor for error responses
    public static &lt;T&gt; ApiResponse&lt;T&gt; error(String message) {
        ApiResponse&lt;T&gt; response = new ApiResponse&lt;&gt;();
        response.success = false;
        response.message = message;
        response.data = null;
        response.timestamp = System.currentTimeMillis();
        return response;
    }
    
    // Getters
    public boolean isSuccess() { return success; }
    public String getMessage() { return message; }
    public T getData() { return data; }  // Returns specific type T
    public long getTimestamp() { return timestamp; }
    
    // Usage in University System
    public class StudentService {
        public ApiResponse<Student> getStudentById(int id) {
            try {
                Student student = database.findStudent(id);
                return ApiResponse.success(student);  // Student type inferred
            } catch (Exception e) {
                return ApiResponse.error("Student not found");
            }
        }
        
        public ApiResponse<List<Student>> getAllStudents() {
            try {
                List<Student> students = database.getAllStudents();
                return ApiResponse.success(students); // List<Student> type
            } catch (Exception e) {
                return ApiResponse.error("Database error");
            }
        }
        
        public ApiResponse<Integer> getStudentCount() {
            try {
                int count = database.getCount();
                return ApiResponse.success(count);    // Integer type
            } catch (Exception e) {
                return ApiResponse.error("Count failed");
            }
        }
    }
    
    // Client code - Type safe!
    ApiResponse<Student> response1 = service.getStudentById(101);
    if (response1.isSuccess()) {
        Student student = response1.getData();  // Type: Student
        System.out.println(student.getName());
    }
    
    ApiResponse<List<Student>> response2 = service.getAllStudents();
    if (response2.isSuccess()) {
        List<Student> students = response2.getData(); // Type: List<Student>
        students.forEach(s → System.out.println(s.getName()));
    }
}`,language:"java",showLineNumbers:!0})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-orange-300 dark:border-orange-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Multiple Type Parameters"}),e.jsxs("div",{className:"grid lg:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Generic Pair Class"}),e.jsx(s,{code:`// Generic Pair with TWO type parameters
public class Pair<FirstType, SecondType> {
    private FirstType first;
    private SecondType second;
    
    public Pair(FirstType first, SecondType second) {
        this.first = first;
        this.second = second;
    }
    
    public FirstType getFirst() {
        return first;
    }
    
    public SecondType getSecond() {
        return second;
    }
    
    public void setFirst(FirstType first) {
        this.first = first;
    }
    
    public void setSecond(SecondType second) {
        this.second = second;
    }
    
    // Swap the pair
    public Pair<SecondType, FirstType> swap() {
        return new Pair&lt;&gt;(second, first);
    }
    
    // Check if both elements are equal
    public boolean bothEqual(Object obj) {
        return first.equals(obj) && second.equals(obj);
    }
    
    @Override
    public String toString() {
        return "(" + first + ", " + second + ")";
    }
}

// Ichapur College Usage Examples
public class CollegeSystem {
    public static void main(String[] args) {
        // Student-Name Pair
        Pair<Integer, String> studentRecord = 
            new Pair&lt;&gt;(101, "Swadeep");
        int id = studentRecord.getFirst();      // Integer
        String name = studentRecord.getSecond(); // String
        
        // Course-Grade Pair
        Pair<String, Double> courseGrade = 
            new Pair&lt;&gt;("Java Programming", 85.5);
        String course = courseGrade.getFirst();  // String
        double grade = courseGrade.getSecond();  // Double
        
        // Complex: Pair of Lists
        Pair<List<String>, List<Integer>> studentData = 
            new Pair&lt;&gt;(
                Arrays.asList("Swadeep", "Tuhina"),
                Arrays.asList(22, 21)
            );
        
        // Type-safe operations
        Pair<String, Integer> swapped = studentRecord.swap();
        // swapped is Pair<String, Integer> ("Swadeep", 101)
        
        // COMPILE-TIME TYPE SAFETY
        // studentRecord.setFirst("Invalid"); // ERROR: String not Integer
        // courseGrade.setSecond("A");        // ERROR: String not Double
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/20 dark:to-amber-900/20 p-6 rounded-xl border border-orange-200 dark:border-orange-700",children:[e.jsx("h4",{className:"text-xl font-bold text-orange-800 dark:text-orange-300 mb-4",children:"Real-World Use Cases"}),e.jsx("div",{className:"space-y-4",children:[{title:"Database Records",desc:"Map primary key to entity: Pair<Long, Student>",example:"studentId → Student object"},{title:"Key-Value Stores",desc:"Generic configuration: Pair<String, Object>",example:'"timeout" → 30'},{title:"Graph Edges",desc:"Connect vertices: Pair<Vertex, Vertex>",example:"Barrackpore → Shyamnagar"},{title:"API Requests",desc:"Parameter-value pairs: Pair<String, String>",example:'"name" → "Debangshu"'},{title:"Coordinate Systems",desc:"2D/3D coordinates: Pair<Double, Double>",example:"(x, y) coordinates"}].map((t,r)=>e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300",children:[e.jsx("div",{className:"font-bold text-orange-700 dark:text-orange-300 mb-1",children:t.title}),e.jsx("div",{className:"text-sm text-orange-800/70 dark:text-orange-400/70 mb-2",children:t.desc}),e.jsx("div",{className:"text-xs text-orange-600 dark:text-orange-500 bg-orange-50 dark:bg-orange-900/30 px-2 py-1 rounded inline-block",children:t.example})]},r))})]}),e.jsxs("div",{className:"bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-xl border border-red-200 dark:border-red-700",children:[e.jsx("h4",{className:"text-xl font-bold text-red-800 dark:text-red-300 mb-4",children:"Common Mistakes to Avoid"}),e.jsx("div",{className:"space-y-3",children:["Using raw types: Pair instead of Pair<String, Integer>","Forgetting diamond operator: new Pair&lt;&gt;(), not new Pair()","Mixing type parameters: Pair<String, String> vs Pair<String, Integer>","Creating arrays of generic types: Pair<String, Integer>[]","Using instanceof with generic types: obj instanceof Pair<String, Integer>"].map((t,r)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 text-sm",children:"✗"})}),e.jsx("span",{className:"text-red-800 dark:text-red-300 text-sm",children:t})]},r))})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"⚖️"})}),"Generic Class vs Regular Class: Comparison"]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",children:[e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800",children:"Aspect"}),e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800 text-red-600 dark:text-red-400",children:"Regular Class"}),e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800 text-green-600 dark:text-green-400",children:"Generic Class"})]})}),e.jsx("tbody",{children:[{aspect:"Type Safety",regular:"Runtime checking (ClassCastException)",generic:"Compile-time checking",regularBadge:"❌ Risky",genericBadge:"✅ Safe"},{aspect:"Code Reusability",regular:"Separate classes for each type",generic:"Single class for all types",regularBadge:"Duplicated",genericBadge:"Reusable"},{aspect:"Casting Required",regular:"Explicit casting everywhere",generic:"No casting needed",regularBadge:"Verbose",genericBadge:"Clean"},{aspect:"API Clarity",regular:"Object parameters/returns",generic:"Specific type parameters/returns",regularBadge:"Vague",genericBadge:"Clear"},{aspect:"Maintenance",regular:"Change affects all duplicate classes",generic:"Change in one place",regularBadge:"Difficult",genericBadge:"Easy"},{aspect:"Performance",regular:"Runtime type checking overhead",generic:"Compile-time resolution",regularBadge:"Slower",genericBadge:"Faster"},{aspect:"IDE Support",regular:"Limited type inference",generic:"Full type-aware features",regularBadge:"Basic",genericBadge:"Advanced"}].map((t,r)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-300",children:[e.jsx("td",{className:"p-4 font-semibold text-gray-800 dark:text-white",children:t.aspect}),e.jsxs("td",{className:"p-4",children:[e.jsx("div",{className:"text-red-800 dark:text-red-300",children:t.regular}),e.jsx("div",{className:"text-xs px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded inline-block mt-1",children:t.regularBadge})]}),e.jsxs("td",{className:"p-4",children:[e.jsx("div",{className:"text-green-800 dark:text-green-300",children:t.generic}),e.jsx("div",{className:"text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded inline-block mt-1",children:t.genericBadge})]})]},r))})]})}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"Before: Multiple Specific Classes"}),e.jsx(s,{code:`// Duplicate classes for each type
class StringBox {
    private String content;
    public void setContent(String content) { ... }
    public String getContent() { ... }
}

class IntegerBox {
    private Integer content;
    public void setContent(Integer content) { ... }
    public Integer getContent() { ... }
}

class StudentBox {
    private Student content;
    public void setContent(Student content) { ... }
    public Student getContent() { ... }
}

// Maintenance nightmare!
// Need to update ALL classes for any change`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 p-5 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-3",children:"After: Single Generic Class"}),e.jsx(s,{code:`// One class handles all types
class Box&lt;T&gt; {
    private T content;
    public void setContent(T content) { ... }
    public T getContent() { ... }
}

// Usage with any type
Box<String> stringBox = new Box&lt;&gt;();
Box<Integer> integerBox = new Box&lt;&gt;();
Box<Student> studentBox = new Box&lt;&gt;();

// Single point of maintenance
// All types benefit from improvements`,language:"java",showLineNumbers:!0})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/10 dark:to-cyan-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-teal-300 dark:border-teal-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Best Practices for Generic Classes"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-5 rounded-xl border border-teal-200 dark:border-teal-800",children:[e.jsx("h4",{className:"text-lg font-bold text-teal-700 dark:text-teal-300 mb-3",children:"Design Guidelines"}),e.jsx("div",{className:"space-y-4",children:["Start generic from the beginning - don't retrofit","Use descriptive type parameter names for complex scenarios","Keep generic classes focused on single responsibility","Document type parameter constraints clearly","Consider making generic classes immutable when possible","Use bounded type parameters to restrict valid types","Avoid raw types in new code - always specify type arguments"].map((t,r)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-teal-100 dark:bg-teal-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-teal-600 dark:text-teal-300 text-sm",children:r+1})}),e.jsx("span",{className:"text-teal-800 dark:text-teal-300",children:t})]},r))})]}),e.jsxs("div",{className:"bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"text-lg font-bold text-amber-700 dark:text-amber-300 mb-3",children:"Performance Tips"}),e.jsx("div",{className:"space-y-3",children:["Generic classes have zero runtime overhead","Type erasure happens at compile time","No instanceof checks needed in generic code","Avoid creating arrays of generic types","Use collections instead of arrays for generic types","Consider type tokens for runtime type information"].map((t,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-5 h-5 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-300 text-xs",children:"⚡"})}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300 text-sm",children:t})]},r))})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-lg font-bold mb-4 text-gray-800 dark:text-white",children:"Professional Example"}),e.jsx(s,{code:`// Professional-grade Generic Cache Class
// Used in Barrackpore University's Student Portal
public class GenericCache<KEY_TYPE, VALUE_TYPE> {
    private final Map<KEY_TYPE, CacheEntry<VALUE_TYPE>> cache;
    private final long defaultTtl; // Time-to-live in milliseconds
    
    // Static nested generic class
    private static class CacheEntry<VALUE_TYPE> {
        private final VALUE_TYPE value;
        private final long expiryTime;
        
        public CacheEntry(VALUE_TYPE value, long ttl) {
            this.value = value;
            this.expiryTime = System.currentTimeMillis() + ttl;
        }
        
        public boolean isExpired() {
            return System.currentTimeMillis() > expiryTime;
        }
        
        public VALUE_TYPE getValue() {
            return value;
        }
    }
    
    public GenericCache(long defaultTtl) {
        this.cache = new ConcurrentHashMap&lt;&gt;();
        this.defaultTtl = defaultTtl;
    }
    
    // Type-safe put method
    public void put(KEY_TYPE key, VALUE_TYPE value) {
        put(key, value, defaultTtl);
    }
    
    public void put(KEY_TYPE key, VALUE_TYPE value, long ttl) {
        cache.put(key, new CacheEntry&lt;&gt;(value, ttl));
    }
    
    // Type-safe get method
    public Optional<VALUE_TYPE> get(KEY_TYPE key) {
        CacheEntry<VALUE_TYPE> entry = cache.get(key);
        if (entry == null || entry.isExpired()) {
            cache.remove(key);
            return Optional.empty();
        }
        return Optional.of(entry.getValue());
    }
    
    // Generic method with wildcard
    public void putAll(Map<? extends KEY_TYPE, ? extends VALUE_TYPE> map) {
        map.forEach(this::put);
    }
    
    // Clear expired entries
    public void cleanup() {
        cache.entrySet().removeIf(entry → entry.getValue().isExpired());
    }
}

// Usage in Student System
GenericCache<Integer, Student> studentCache = 
    new GenericCache&lt;&gt;(30 * 60 * 1000); // 30 minute TTL

// Cache student objects
studentCache.put(101, new Student("Swadeep", "CS"));
studentCache.put(102, new Student("Tuhina", "Math"));

// Type-safe retrieval
Optional<Student> student = studentCache.get(101);
if (student.isPresent()) {
    Student s = student.get(); // Type: Student
    System.out.println(s.getName());
}`,language:"java",showLineNumbers:!0})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"The Blueprint Mindset:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["When I first taught generics at Barrackpore College in 2005, I used this analogy: A generic class is like an ",e.jsx("strong",{children:"architect's blueprint"})," for a house. The blueprint (generic class) shows where walls, doors, and windows go, but doesn't specify the exact materials. When you build (instantiate), you choose: brick house (Box<String>), wooden house (Box<Integer>), or concrete house (Box<Student>). One blueprint, many specific houses!"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"💡 Pro Tip for Beginners"}),e.jsxs("p",{className:"text-sm",children:["Start by identifying ",e.jsx("strong",{children:"data containers"})," in your code. If Debangshu from Shyamnagar has separate classes for StringList, IntegerList, StudentList - that's a perfect candidate for a generic class."]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"🎯 Real-World Application"}),e.jsxs("p",{className:"text-sm",children:["In Ichapur's hospital system, we created ",e.jsx("code",{children:"MedicalRecord<T>"}),"that could store lab reports (String), patient vitals (Map), or scan images (Byte[]). One class reduced code duplication by ",e.jsx("strong",{children:"70%"}),"."]})]})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Experience:"})," Designed 50+ generic classes for enterprise systems"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Design Challenge:"})," Tuhina needs a system for Naihati College that stores:"]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:"Student Grades"}),e.jsx("div",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Map<String, Double>"})]}),e.jsxs("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-green-700 dark:text-green-300",children:"Course Attendance"}),e.jsx("div",{className:"text-sm text-green-600 dark:text-green-400",children:"Map<String, List<Date>>"})]}),e.jsxs("div",{className:"p-4 bg-amber-100 dark:bg-amber-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-amber-700 dark:text-amber-300",children:"Exam Results"}),e.jsx("div",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Map<String, Map<String, Integer>>"})]})]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Question:"})," Should she create separate container classes for each, or one generic class? What would the generic class look like?"]}),e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Try designing:"})," Create a ",e.jsx("code",{children:"CollegeContainer<K, V>"}),"that can handle all three scenarios. What methods would it need?"]})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Debugging Exercise"}),e.jsx("p",{className:"text-sm",children:"Take a non-generic class from a legacy system. Add type parameters. How many compiler errors appear? Each error shows a type safety issue that was previously hidden."})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Scalability Thinking"}),e.jsx("p",{className:"text-sm",children:'If Abhronila adds a new data type tomorrow (Faculty records), does your system need new container classes? With generics, the answer should be "no".'})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_2.1s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"What You've Learned About Generic Classes"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-emerald-600 dark:text-emerald-400",children:"Key Concepts"}),["Generic classes are blueprints for type-safe containers","Type parameters (&lt;T&gt;) are placeholders for actual types","Each instance specifies concrete type arguments","Compiler enforces type consistency across all operations","Generic classes eliminate code duplication","Multiple type parameters allow complex data structures","Type erasure removes generic info at runtime (but keeps type safety)","Generic classes work with any type - built-in or custom"].map((t,r)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-300",children:r+1})}),e.jsx("span",{className:"text-emerald-800 dark:text-emerald-300",children:t})]},r))]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-blue-600 dark:text-blue-400",children:"Syntax Essentials"}),["Declaration: class ClassName&lt;T&gt; { ... }","Multiple params: class Pair<K, V> { ... }","Type variables: private T content;","Generic methods: public T getContent() { ... }","Constructor: public Box(T content) { ... }","Instantiation: Box<String> box = new Box&lt;&gt;();","Diamond operator: new Box&lt;&gt;() infers type","Bounded types: class Box<T extends Number> (later topic)"].map((t,r)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"#"})}),e.jsx("code",{className:"text-blue-800 dark:text-blue-300 font-mono text-sm",children:t})]},r))]})]}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll dive into ",e.jsx("strong",{children:'"Defining and Using Generic Classes"'})," - hands-on examples of creating and working with generic classes in real scenarios."]})]}),e.jsx("div",{className:"px-4 py-2 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-lg font-semibold",children:"Topic 4/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Building Type-Safe Containers"}),e.jsx("p",{className:"text-sm",children:"Examples from: Barrackpore University, Naihati College, Shyamnagar Library, Ichapur Hospital"})]})]}),p=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),o=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-gray-900 dark:to-indigo-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes codeFlow {
            0% {
              transform: translateX(-10px);
              opacity: 0.8;
            }
            50% {
              transform: translateX(0);
              opacity: 1;
            }
            100% {
              transform: translateX(-10px);
              opacity: 0.8;
            }
          }
          
          @keyframes syntaxHighlight {
            0%, 100% {
              background-color: rgba(99, 102, 241, 0.1);
            }
            50% {
              background-color: rgba(99, 102, 241, 0.3);
            }
          }
          
          @keyframes compileCheck {
            0% {
              transform: scale(0.9);
              opacity: 0;
            }
            70% {
              transform: scale(1.1);
              opacity: 1;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          @keyframes errorPulse {
            0%, 100% {
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
            }
            70% {
              box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 dark:from-indigo-800 dark:via-blue-800 dark:to-violet-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 5"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Defining & Using Generic Classes"}),e.jsx("p",{className:"text-xl text-indigo-100 dark:text-indigo-200 max-w-3xl leading-relaxed",children:"From Theory to Practice - Step-by-step creation and usage of type-safe containers"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-5xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 900 220",className:"w-full h-auto","aria-label":"Development flow from generic class definition to usage",children:[e.jsxs("g",{children:[e.jsxs("g",{className:"group cursor-pointer motion-safe:animate-[codeFlow_3s_ease-in-out_infinite]",children:[e.jsx("rect",{x:"50",y:"30",width:"180",height:"80",rx:"10",fill:"#4F46E5",className:"group-hover:fill-indigo-400 transition-colors duration-300"}),e.jsx("text",{x:"140",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Step 1: Define"}),e.jsx("rect",{x:"70",y:"65",width:"120",height:"30",rx:"5",fill:"#3730A3"}),e.jsx("text",{x:"130",y:"85",textAnchor:"middle",fill:"#A5B4FC",fontSize:"12",fontFamily:"monospace",children:"class Box<T>"})]}),e.jsx("path",{d:"M240,70 L290,70",fill:"none",stroke:"white",strokeWidth:"2",markerEnd:"url(#arrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite"})}),e.jsxs("g",{className:"group cursor-pointer",style:{animationDelay:"0.3s"},children:[e.jsx("rect",{x:"310",y:"30",width:"180",height:"80",rx:"10",fill:"#7C3AED",className:"group-hover:fill-violet-400 transition-colors duration-300"}),e.jsx("text",{x:"400",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Step 2: Implement"}),e.jsx("rect",{x:"330",y:"65",width:"140",height:"30",rx:"5",fill:"#5B21B6"}),e.jsx("text",{x:"400",y:"85",textAnchor:"middle",fill:"#DDD6FE",fontSize:"10",fontFamily:"monospace",children:"private T item;"})]}),e.jsx("path",{d:"M500,70 L550,70",fill:"none",stroke:"white",strokeWidth:"2",markerEnd:"url(#arrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsxs("g",{className:"group cursor-pointer motion-safe:animate-[compileCheck_2s_ease-in-out_infinite]",children:[e.jsx("rect",{x:"570",y:"30",width:"120",height:"80",rx:"10",fill:"#10B981",className:"group-hover:fill-emerald-400 transition-colors duration-300"}),e.jsx("text",{x:"630",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Step 3: Compile"}),e.jsx("circle",{cx:"630",cy:"80",r:"20",fill:"#059669"}),e.jsx("text",{x:"630",y:"85",textAnchor:"middle",fill:"white",fontSize:"20",children:"✓"})]}),e.jsx("path",{d:"M700,70 L750,70",fill:"none",stroke:"white",strokeWidth:"2",markerEnd:"url(#arrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite",begin:"1s"})}),e.jsxs("g",{className:"group cursor-pointer",children:[e.jsx("rect",{x:"770",y:"30",width:"120",height:"80",rx:"10",fill:"#F59E0B",className:"group-hover:fill-amber-400 transition-colors duration-300"}),e.jsx("text",{x:"830",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Step 4: Use"}),e.jsx("rect",{x:"785",y:"65",width:"90",height:"30",rx:"5",fill:"#D97706"}),e.jsx("text",{x:"830",y:"85",textAnchor:"middle",fill:"white",fontSize:"10",fontFamily:"monospace",children:"Box<String>"})]})]}),e.jsxs("g",{children:[e.jsxs("g",{className:"opacity-70 hover:opacity-100 transition-opacity duration-300",children:[e.jsx("path",{d:"M100,140 L800,140",stroke:"#10B981",strokeWidth:"3",strokeDasharray:"5,5"}),[100,250,400,550,700,850].map((t,r)=>e.jsxs("g",{children:[e.jsx("circle",{cx:t,cy:"140",r:"8",fill:"#10B981"}),e.jsxs("text",{x:t,y:"130",textAnchor:"middle",fill:"#10B981",fontSize:"8",children:["Check ",r+1]})]},r))]}),e.jsxs("g",{className:"motion-safe:animate-[errorPulse_2s_ease-in-out_infinite]",style:{animationDelay:"1.5s"},children:[e.jsx("rect",{x:"350",y:"170",width:"200",height:"30",rx:"5",fill:"#EF4444"}),e.jsx("text",{x:"450",y:"190",textAnchor:"middle",fill:"white",fontSize:"10",children:"Compile-time Type Error"}),e.jsx("line",{x1:"450",y1:"170",x2:"450",y2:"140",stroke:"#EF4444",strokeWidth:"2",strokeDasharray:"3,3"})]})]}),e.jsxs("g",{className:"opacity-80 hover:opacity-100 transition-opacity duration-300",children:[e.jsx("rect",{x:"100",y:"180",width:"80",height:"30",rx:"5",fill:"#3B82F6"}),e.jsx("text",{x:"140",y:"200",textAnchor:"middle",fill:"white",fontSize:"10",children:"String"}),e.jsx("rect",{x:"250",y:"180",width:"80",height:"30",rx:"5",fill:"#EF4444"}),e.jsx("text",{x:"290",y:"200",textAnchor:"middle",fill:"white",fontSize:"10",children:"Integer"}),e.jsx("rect",{x:"400",y:"180",width:"80",height:"30",rx:"5",fill:"#8B5CF6"}),e.jsx("text",{x:"440",y:"200",textAnchor:"middle",fill:"white",fontSize:"10",children:"Double"}),e.jsx("rect",{x:"550",y:"180",width:"80",height:"30",rx:"5",fill:"#10B981"}),e.jsx("text",{x:"590",y:"200",textAnchor:"middle",fill:"white",fontSize:"10",children:"Student"}),e.jsx("rect",{x:"700",y:"180",width:"80",height:"30",rx:"5",fill:"#F59E0B"}),e.jsx("text",{x:"740",y:"200",textAnchor:"middle",fill:"white",fontSize:"10",children:"List<T>"})]}),e.jsx("defs",{children:e.jsx("marker",{id:"arrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"white"})})})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-indigo-600 dark:text-indigo-300",children:"📝"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"Step 1: Defining Generic Classes"})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:["Defining a generic class involves specifying ",e.jsx("strong",{children:"type parameters"})," in angle brackets after the class name. These parameters act as placeholders that get replaced with actual types when the class is instantiated."]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-indigo-800 dark:text-indigo-200 italic",children:[e.jsx("strong",{children:"Think Like a Developer:"})," When Abhronila from Shyamnagar defines",e.jsx("code",{children:" class Container<ITEM_TYPE>"}),`, she's saying: "This container can hold`,e.jsx("strong",{children:" any single type"}),` of item. You tell me what type when you create it, and I'll ensure it only holds that type."`]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"Basic Definition Syntax"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-3",children:"Simple Generic Class"}),e.jsx(s,{code:`// Basic generic class with one type parameter
public class Box&lt;T&gt; {
    // Field using type parameter
    private T content;
    
    // Constructor using type parameter
    public Box(T content) {
        this.content = content;
    }
    
    // Getter returns type T
    public T getContent() {
        return content;
    }
    
    // Setter accepts type T
    public void setContent(T content) {
        this.content = content;
    }
    
    // Method using type parameter
    public boolean isEmpty() {
        return content == null;
    }
    
    // Static method (note: cannot use T here!)
    public static <U> Box<U> createEmpty() {
        return new Box&lt;&gt;(null);
    }
}`,language:"java",showLineNumbers:!0}),e.jsx("div",{className:"mt-4 p-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg",children:e.jsxs("p",{className:"text-indigo-800 dark:text-indigo-300 text-sm",children:[e.jsx("strong",{children:"Key Points:"}),"Type parameter ",e.jsx("code",{children:"T"})," can be used in fields, constructors, method parameters, and return types."]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-purple-700 dark:text-purple-300 mb-3",children:"Multiple Type Parameters"}),e.jsx(s,{code:`// Generic class with multiple type parameters
public class KeyValuePair<KEY_TYPE, VALUE_TYPE> {
    // Fields using different type parameters
    private KEY_TYPE key;
    private VALUE_TYPE value;
    
    // Constructor with multiple type parameters
    public KeyValuePair(KEY_TYPE key, VALUE_TYPE value) {
        this.key = key;
        this.value = value;
    }
    
    // Getters with specific return types
    public KEY_TYPE getKey() {
        return key;
    }
    
    public VALUE_TYPE getValue() {
        return value;
    }
    
    // Setters enforcing type safety
    public void setKey(KEY_TYPE key) {
        this.key = key;
    }
    
    public void setValue(VALUE_TYPE value) {
        this.value = value;
    }
    
    // Method using both types
    public String describe() {
        return "Key: " + key + ", Value: " + value;
    }
    
    // Swap key and value (returns new pair)
    public KeyValuePair<VALUE_TYPE, KEY_TYPE> swap() {
        return new KeyValuePair&lt;&gt;(value, key);
    }
}`,language:"java",showLineNumbers:!0}),e.jsx("div",{className:"mt-4 p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:e.jsxs("p",{className:"text-purple-800 dark:text-purple-300 text-sm",children:[e.jsx("strong",{children:"Note:"})," Multiple type parameters allow creating complex data structures like pairs, tuples, or maps."]})})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-300 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Common Generic Class Patterns"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:[{name:"Container/Wrapper",desc:"Holds single item of any type",example:"Box&lt;T&gt;, Container&lt;T&gt;, Wrapper&lt;T&gt;",useCase:"Data encapsulation"},{name:"Pair/Tuple",desc:"Holds two related items of possibly different types",example:"Pair<K,V>, Tuple2<T,U>",useCase:"Key-value storage"},{name:"Node/Link",desc:"Linked data structure nodes",example:"Node&lt;T&gt;, LinkedListNode&lt;T&gt;",useCase:"Data structures"},{name:"Result/Response",desc:"Wraps result with status/metadata",example:"Result&lt;T&gt;, ApiResponse&lt;T&gt;",useCase:"API responses"},{name:"Factory/Builder",desc:"Creates instances of type T",example:"Factory&lt;T&gt;, Builder&lt;T&gt;",useCase:"Object creation"},{name:"Repository/DAO",desc:"Data access for type T",example:"Repository&lt;T&gt;, Dao&lt;T&gt;",useCase:"Database access"}].map((t,r)=>e.jsxs("div",{className:"bg-white/70 dark:bg-gray-800/70 p-4 rounded-lg border border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300",children:[e.jsx("div",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:t.name}),e.jsx("p",{className:"text-sm text-blue-800/70 dark:text-blue-400/70 mb-2",children:t.desc}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900/50 px-2 py-1 rounded block mb-2",children:t.example}),e.jsx("div",{className:"text-xs text-blue-600 dark:text-blue-500",children:t.useCase})]},r))})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-emerald-300 dark:border-emerald-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-300",children:"⚙️"})}),"Step 2: Implementation Details & Internal Mechanics"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:e.jsxs("div",{className:"grid lg:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Field & Constructor Implementation"}),e.jsx(s,{code:`// Complete Generic Stack Implementation
// Used in Barrackpore University's algorithm course
public class GenericStack&lt;T&gt; {
    // Generic array - note the workaround
    private T[] elements;
    private int top;
    private final int capacity;
    
    // Constructor with generic array creation
    @SuppressWarnings("unchecked")
    public GenericStack(int capacity) {
        this.capacity = capacity;
        // Cannot do: new T[capacity]
        // Workaround: Create Object array and cast
        this.elements = (T[]) new Object[capacity];
        this.top = -1;
    }
    
    // Type-safe push operation
    public void push(T item) {
        if (isFull()) {
            throw new IllegalStateException("Stack is full");
        }
        elements[++top] = item; // Type safety maintained
    }
    
    // Type-safe pop operation
    public T pop() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack is empty");
        }
        T item = elements[top];
        elements[top--] = null; // Avoid memory leak
        return item; // Returns type T - no casting!
    }
    
    // Type-safe peek
    public T peek() {
        if (isEmpty()) {
            throw new IllegalStateException("Stack is empty");
        }
        return elements[top];
    }
    
    public boolean isEmpty() {
        return top == -1;
    }
    
    public boolean isFull() {
        return top == capacity - 1;
    }
    
    public int size() {
        return top + 1;
    }
    
    // Generic method inside generic class
    public <U> GenericStack<U> transform(Function<T, U> transformer) {
        GenericStack<U> result = new GenericStack&lt;&gt;(this.capacity);
        for (int i = 0; i <= top; i++) {
            result.push(transformer.apply(elements[i]));
        }
        return result;
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-emerald-100 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-700",children:[e.jsx("h5",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-3",children:"Implementation Challenges & Solutions"}),e.jsx("div",{className:"space-y-4",children:[{challenge:"Generic Array Creation",solution:"Create Object[] and cast: (T[]) new Object[size]",warning:'@SuppressWarnings("unchecked") needed'},{challenge:"Static Fields",solution:"Cannot use T in static context - use separate generic method",warning:"static T field; // Compile error"},{challenge:"Instanceof with Generics",solution:"Use raw types: obj instanceof GenericStack",warning:"obj instanceof GenericStack<String> // Error"},{challenge:"Primitive Types",solution:"Use wrapper classes: Integer, Double, etc.",warning:"GenericStack<int> // Error, use GenericStack<Integer>"}].map((t,r)=>e.jsxs("div",{className:"p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-emerald-700 dark:text-emerald-400",children:t.challenge}),e.jsxs("div",{className:"text-sm text-emerald-800/70 dark:text-emerald-400/70 mt-1",children:[e.jsx("strong",{children:"Solution:"})," ",t.solution]}),e.jsx("div",{className:"text-xs text-amber-700 dark:text-amber-400 mt-1",children:t.warning})]},r))})]}),e.jsxs("div",{className:"bg-blue-100 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-200 dark:border-blue-700",children:[e.jsx("h5",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3",children:"Memory & Performance Considerations"}),e.jsx("div",{className:"space-y-3",children:["Type erasure: Generic info removed at runtime","No runtime overhead for type safety","Cast operations eliminated at compile time","Array creation workaround has minimal overhead","Collections preferred over arrays for complex types"].map((t,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-5 h-5 bg-blue-200 dark:bg-blue-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300 text-xs",children:"⚡"})}),e.jsx("span",{className:"text-blue-800 dark:text-blue-300 text-sm",children:t})]},r))})]})]})]})}),e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-6 rounded-xl border border-amber-300 dark:border-amber-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Understanding Type Erasure"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-amber-700 dark:text-amber-300 mb-2",children:"Source Code (Compile Time)"}),e.jsxs("div",{className:"bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg font-mono text-sm",children:[e.jsx("div",{className:"text-amber-800 dark:text-amber-300",children:"// Generic class definition"}),e.jsxs("div",{className:"text-amber-800 dark:text-amber-300",children:["public class Container<T> ","{"]}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:"private T item;"}),e.jsxs("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:["public T getItem() ","{"]}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-8",children:"return item;"}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:"}"}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300",children:"}"})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-amber-700 dark:text-amber-300 mb-2",children:"After Type Erasure (Runtime)"}),e.jsxs("div",{className:"bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg font-mono text-sm",children:[e.jsx("div",{className:"text-amber-800 dark:text-amber-300",children:"// Type T replaced with Object"}),e.jsxs("div",{className:"text-amber-800 dark:text-amber-300",children:["public class Container ","{"]}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:"private Object item;"}),e.jsxs("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:["public Object getItem() ","{"]}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-8",children:"return item;"}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300 ml-4",children:"}"}),e.jsx("div",{className:"text-amber-800 dark:text-amber-300",children:"}"})]})]})]}),e.jsxs("p",{className:"text-sm text-amber-800 dark:text-amber-400 mt-4",children:[e.jsx("strong",{children:"Key Insight:"})," Type erasure happens at compile time. The compiler inserts necessary casts in client code, so runtime still maintains type safety."]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"🔍"})}),"Step 3: Compilation Process & Type Checking"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 p-6 rounded-xl border border-green-300 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"How the Compiler Checks Generic Classes"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6",children:[e.jsx("h5",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Compile-Time Type Checking"}),e.jsx(s,{code:`// Compiler analyzes generic usage
public class CompilationExample {
    public static void main(String[] args) {
        // Create specific instances
        Box<String> stringBox = new Box&lt;&gt;("Hello");
        Box<Integer> integerBox = new Box&lt;&gt;(42);
        
        // ✅ VALID: Type matches
        String text = stringBox.getContent();
        Integer number = integerBox.getContent();
        
        // ❌ COMPILE-TIME ERRORS:
        // 1. Wrong type assignment
        // Integer wrong1 = stringBox.getContent(); 
        // Error: String cannot be converted to Integer
        
        // 2. Wrong type passed to method
        // stringBox.setContent(123);
        // Error: int cannot be converted to String
        
        // 3. Raw type warning
        Box rawBox = new Box("Raw"); // Warning: raw type
        // Object obj = rawBox.getContent(); // OK but unsafe
        
        // 4. Type inference with diamond operator
        Box<String> inferredBox = new Box&lt;&gt;();
        // Compiler infers Box<String> from variable type
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("h6",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Compiler's Job:"}),e.jsxs("ul",{className:"text-sm text-green-800 dark:text-green-300 space-y-1",children:[e.jsx("li",{children:"• Verify type arguments match type parameters"}),e.jsx("li",{children:"• Insert necessary casts (invisible to developer)"}),e.jsx("li",{children:"• Check generic method invocations"}),e.jsx("li",{children:"• Ensure type consistency throughout usage"})]})]})]}),e.jsx("div",{children:e.jsxs("div",{className:"mb-6",children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"Error Messages & How to Fix Them"}),e.jsx("div",{className:"space-y-4",children:[{error:"incompatible types",cause:"Assigning wrong type to generic variable",fix:"Check type arguments match",example:"Box<String> box = new Box<Integer>();"},{error:"unchecked conversion",cause:"Using raw types without warnings",fix:"Specify type arguments",example:"Box box = new Box(); → Box<String> box = new Box&lt;&gt;();"},{error:"type parameter cannot be instantiated",cause:"Trying to create instance of type parameter",fix:"Use reflection or factory pattern",example:"new T(); // Error"},{error:"generic array creation",cause:"Creating array of generic type",fix:"Use collection or Object[] with cast",example:"T[] array = new T[10]; // Error"}].map((t,r)=>e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800",children:[e.jsx("div",{className:"font-bold text-red-700 dark:text-red-300",children:t.error}),e.jsxs("div",{className:"text-sm text-red-800/70 dark:text-red-400/70 mt-1",children:[e.jsx("strong",{children:"Cause:"})," ",t.cause]}),e.jsxs("div",{className:"text-sm text-green-700 dark:text-green-400 mt-1",children:[e.jsx("strong",{children:"Fix:"})," ",t.fix]}),e.jsx("code",{className:"text-xs bg-red-100 dark:bg-red-900/50 px-2 py-1 rounded block mt-2",children:t.example})]},r))})]})})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-300 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"IDE Support for Generic Classes"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-800/70 p-4 rounded-lg text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"✨"}),e.jsx("div",{className:"font-bold text-blue-700 dark:text-blue-300",children:"Type Inference"}),e.jsx("div",{className:"text-sm text-blue-800/70 dark:text-blue-400/70 mt-2",children:"IDE suggests type arguments based on context"})]}),e.jsxs("div",{className:"bg-white/70 dark:bg-gray-800/70 p-4 rounded-lg text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"🔧"}),e.jsx("div",{className:"font-bold text-blue-700 dark:text-blue-300",children:"Quick Fixes"}),e.jsx("div",{className:"text-sm text-blue-800/70 dark:text-blue-400/70 mt-2",children:"Automatic fixes for generic-related errors"})]}),e.jsxs("div",{className:"bg-white/70 dark:bg-gray-800/70 p-4 rounded-lg text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"📖"}),e.jsx("div",{className:"font-bold text-blue-700 dark:text-blue-300",children:"Documentation"}),e.jsx("div",{className:"text-sm text-blue-800/70 dark:text-blue-400/70 mt-2",children:"Shows type parameters in tooltips"})]})]}),e.jsxs("div",{className:"mt-6 bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm",children:[e.jsxs("div",{className:"flex items-center mb-2",children:[e.jsx("div",{className:"w-3 h-3 bg-red-500 rounded-full mr-2"}),e.jsx("div",{className:"w-3 h-3 bg-yellow-500 rounded-full mr-2"}),e.jsx("div",{className:"w-3 h-3 bg-green-500 rounded-full mr-2"}),e.jsx("span",{className:"text-gray-400",children:"IDE - IntelliJ/Eclipse"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-green-400",children:"Box<String>"})," box = ",e.jsx("span",{className:"text-yellow-300",children:"new Box<>"}),'("Hello");']}),e.jsx("div",{className:"text-gray-500",children:'// ^ IDE infers Box<String> from "Hello"'}),e.jsxs("div",{className:"mt-2",children:[e.jsx("span",{className:"text-blue-300",children:"box.setContent"}),"(",e.jsx("span",{className:"text-red-400",children:"123"}),");"]}),e.jsx("div",{className:"text-red-400",children:'// ^ IDE shows red underline: "setContent(java.lang.String)"'})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-orange-300 dark:border-orange-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Step 4: Using Generic Classes in Practice"}),e.jsxs("div",{className:"grid lg:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Basic Usage Patterns"}),e.jsx(s,{code:`// Practical Usage Examples from Naihati College
public class GenericClassUsage {
    
    public static void main(String[] args) {
        // 1. Simple Box usage
        Box<String> messageBox = new Box&lt;&gt;("Welcome to Barrackpore");
        String message = messageBox.getContent(); // Type: String
        messageBox.setContent("Updated message");
        
        // 2. Stack usage (from earlier example)
        GenericStack<Integer> numberStack = new GenericStack&lt;&gt;(10);
        numberStack.push(10);
        numberStack.push(20);
        numberStack.push(30);
        
        int topNumber = numberStack.peek(); // Type: Integer
        int popped = numberStack.pop();     // Type: Integer
        
        // 3. Pair usage with different types
        Pair<String, Integer> studentGrade = 
            new Pair&lt;&gt;("Swadeep", 85);
        String studentName = studentGrade.getFirst();
        int grade = studentGrade.getValue();
        
        // 4. Complex: Stack of Pairs
        GenericStack<Pair<String, Double>> gradeStack = 
            new GenericStack&lt;&gt;(50);
        gradeStack.push(new Pair&lt;&gt;("Math", 92.5));
        gradeStack.push(new Pair&lt;&gt;("Science", 88.0));
        
        // 5. Type inference with methods
        Box<String> inferredBox = createBox("Inferred type");
        
        // 6. Wildcard usage (advanced - next topic)
        List<Box<String>> stringBoxes = new ArrayList&lt;&gt;();
        processBoxes(stringBoxes);
    }
    
    // Generic method creating Box instances
    public static &lt;T&gt; Box&lt;T&gt; createBox(T content) {
        return new Box&lt;&gt;(content);
    }
    
    // Method using wildcards
    public static void processBoxes(List<? extends Box<?>> boxes) {
        // Process any Box of any type
    }
    
    // Real-world scenario: Student Record System
    public static class StudentRecordSystem {
        private Map<Integer, Box<Student>> studentRecords;
        
        public void addStudentRecord(int id, Student student) {
            Box<Student> record = new Box&lt;&gt;(student);
            studentRecords.put(id, record);
        }
        
        public Student getStudent(int id) {
            Box<Student> record = studentRecords.get(id);
            return record != null ? record.getContent() : null;
        }
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/20 dark:to-amber-900/20 p-6 rounded-xl border border-orange-200 dark:border-orange-700",children:[e.jsx("h5",{className:"font-bold text-orange-800 dark:text-orange-300 mb-4",children:"Real-World Application: School System"}),e.jsx("div",{className:"space-y-4",children:[{component:"GradeBook&lt;T&gt;",purpose:"Store grades of any type (Double, String, Enum)",example:"GradeBook<Double> mathGrades"},{component:"AttendanceRecord<D, S>",purpose:"Map dates to student attendance",example:"AttendanceRecord<LocalDate, Boolean>"},{component:"ResourcePool&lt;R&gt;",purpose:"Manage reusable resources",example:"ResourcePool<DatabaseConnection>"},{component:"Validator&lt;T&gt;",purpose:"Validate objects of type T",example:"Validator<Student> studentValidator"},{component:"Transformer<I, O>",purpose:"Convert between types",example:"Transformer<String, Integer> parser"}].map((t,r)=>e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 transition-all duration-300",children:[e.jsx("div",{className:"font-bold text-orange-700 dark:text-orange-300 mb-1",children:t.component}),e.jsx("div",{className:"text-sm text-orange-800/70 dark:text-orange-400/70 mb-2",children:t.purpose}),e.jsx("code",{className:"text-xs bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded",children:t.example})]},r))})]}),e.jsxs("div",{className:"bg-gradient-to-r from-rose-100 to-pink-100 dark:from-rose-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-rose-200 dark:border-rose-700",children:[e.jsx("h5",{className:"font-bold text-rose-800 dark:text-rose-300 mb-4",children:"Common Usage Mistakes & Fixes"}),e.jsx("div",{className:"space-y-3",children:["Mistake: Using raw types instead of specifying type arguments","Fix: Always use Box<String> instead of Box","Mistake: Forgetting diamond operator &lt;&gt;","Fix: Use new Box&lt;&gt;() not new Box<String>()","Mistake: Trying to create generic array","Fix: Use ArrayList<Box<String>> instead of Box<String>[]","Mistake: Using instanceof with parameterized type","Fix: Use raw type: obj instanceof Box","Mistake: Ignoring compiler warnings","Fix: Address all unchecked warnings"].map((t,r)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:a("w-6 h-6 rounded-full flex items-center justify-center mr-3 flex-shrink-0",r%2===0?"bg-rose-100 dark:bg-rose-800":"bg-green-100 dark:bg-green-800"),children:e.jsx("span",{className:a(r%2===0?"text-rose-600 dark:text-rose-300":"text-green-600 dark:text-green-300","text-sm"),children:r%2===0?"✗":"✓"})}),e.jsx("span",{className:a(r%2===0?"text-rose-800 dark:text-rose-300":"text-green-800 dark:text-green-300","text-sm"),children:t})]},r))})]})]})]}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 p-6 rounded-xl border border-violet-300 dark:border-violet-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Advanced Usage Patterns"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsx("div",{children:e.jsx(s,{code:`// 1. Nested Generics
List<Box<String>> listOfBoxes = new ArrayList&lt;&gt;();
listOfBoxes.add(new Box&lt;&gt;("Item 1"));
listOfBoxes.add(new Box&lt;&gt;("Item 2"));

// Type-safe processing
for (Box<String> box : listOfBoxes) {
    String content = box.getContent(); // Type: String
}

// 2. Generic Class as Type Parameter
Map<String, Box<Integer>> studentScores = new HashMap&lt;&gt;();
studentScores.put("Swadeep", new Box&lt;&gt;(85));
studentScores.put("Tuhina", new Box&lt;&gt;(92));

// 3. Method Chaining with Generics
ApiResponse<List<Student>> response = studentService
    .getAllStudents()
    .filter(Student::isActive)
    .transformToList();

// 4. Factory Pattern with Generics
StudentFactory<Undergraduate> undergradFactory = 
    new StudentFactory&lt;&gt;(Undergraduate.class);
Undergraduate student = undergradFactory.create("Abhronila");

// 5. Builder Pattern with Generics
QueryBuilder<Student> builder = new QueryBuilder<Student>()
    .where("age", ">", 18)
    .orderBy("name")
    .limit(100);
List<Student> students = builder.execute();`,language:"java",showLineNumbers:!0})}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h6",{className:"font-bold text-violet-700 dark:text-violet-300 mb-2",children:"Design Patterns with Generics"}),e.jsxs("ul",{className:"text-sm text-violet-800 dark:text-violet-400 space-y-2",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Factory Pattern:"})," ",e.jsx("code",{children:"Factory<T>"})," creates instances of T"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Builder Pattern:"})," ",e.jsx("code",{children:"Builder<T>"})," constructs complex T objects"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Repository Pattern:"})," ",e.jsx("code",{children:"Repository<T>"})," handles persistence of T"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Strategy Pattern:"})," ",e.jsx("code",{children:"Strategy<T>"})," implements algorithms for T"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Observer Pattern:"})," ",e.jsx("code",{children:"Observer<T>"})," observes events of type T"]})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h6",{className:"font-bold text-violet-700 dark:text-violet-300 mb-2",children:"Performance Benefits"}),e.jsxs("div",{className:"text-sm text-violet-800 dark:text-violet-400 space-y-1",children:[e.jsx("div",{children:"• Eliminates runtime type checking"}),e.jsx("div",{children:"• Reduces explicit casting overhead"}),e.jsx("div",{children:"• Enables better JIT optimization"}),e.jsx("div",{children:"• Reduces memory footprint for type information"})]})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"The Development Workflow Mindset:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["When I train developers at Barrackpore Tech Park, I emphasize this workflow:",e.jsx("strong",{children:" Define → Implement → Compile → Use"}),". Each step has specific goals:"]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-blue-600 dark:text-blue-400 mb-2",children:"Define Phase (Planning)"}),e.jsxs("ul",{className:"text-sm text-gray-700 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:'• Ask: "What types will this work with?"'}),e.jsx("li",{children:"• Choose meaningful type parameter names"}),e.jsx("li",{children:"• Consider future extensibility"}),e.jsxs("li",{children:["• Example: Debangshu needs ",e.jsx("code",{children:"GradeContainer<GRADE_TYPE>"})]})]})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-green-600 dark:text-green-400 mb-2",children:"Compile Phase (Verification)"}),e.jsxs("ul",{className:"text-sm text-gray-700 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"• Treat warnings as errors"}),e.jsx("li",{children:"• Verify type consistency"}),e.jsx("li",{children:"• Test with different type arguments"}),e.jsxs("li",{children:["• Example: Does ",e.jsx("code",{children:"GradeContainer<String>"}),' work with "A+"?']})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"💡 Classroom Exercise"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-400",children:"Take Swadeep's student management system. Identify 3 container classes that should be generic. For each, write the class definition, implement it, compile it, and write usage examples. Notice how many type safety issues the compiler catches!"})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Real Project:"})," Led generic class migration for Ichapur Hospital (2006)"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Development Challenge:"})," Tuhina is building a library system for Naihati College. She needs containers for:"]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:"Books"}),e.jsx("div",{className:"text-sm text-purple-600 dark:text-purple-400",children:"String titles, ISBN, Author"})]}),e.jsxs("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-green-700 dark:text-green-300",children:"Members"}),e.jsx("div",{className:"text-sm text-green-600 dark:text-green-400",children:"Student/Faculty objects"})]}),e.jsxs("div",{className:"p-4 bg-amber-100 dark:bg-amber-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-amber-700 dark:text-amber-300",children:"Transactions"}),e.jsx("div",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Book + Member + Date"})]})]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Question:"})," Should she create separate container classes or generic ones? Design a generic ",e.jsx("code",{children:"LibraryContainer<ITEM_TYPE>"})," that can handle all three."]}),e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Consider:"})," What methods would work for all types? What type-specific methods would need to be in subclasses or use different approaches?"]})]}),e.jsxs("div",{className:"mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"🧪 Compilation Test"}),e.jsxs("p",{className:"text-sm text-emerald-800 dark:text-emerald-400",children:["Write your generic class. Then try to use it incorrectly:",e.jsx("code",{children:" LibraryContainer<String> container = new LibraryContainer<Integer>();"}),"Watch the compiler catch the error. This is type safety in action!"]})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Code Review Exercise"}),e.jsx("p",{className:"text-sm",children:"Review a colleague's non-generic container class. Identify all explicit casts. Each cast represents a potential runtime error. Propose a generic version."})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Refactoring Practice"}),e.jsx("p",{className:"text-sm",children:"Take an existing class that uses Object and casting. Refactor it to be generic. Count how many compiler warnings disappear. Each warning eliminated improves reliability."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Defining & Using Generic Classes: Checklist"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400",children:"Definition Phase"}),["Choose appropriate type parameter names (T, E, K, V, etc.)","Specify type parameters in class declaration: class Name&lt;T&gt;","Use type parameters in fields, constructors, and methods","Consider multiple type parameters for complex structures","Handle generic array creation properly","Add necessary @SuppressWarnings annotations","Consider bounded type parameters if needed","Make class immutable when possible"].map((t,r)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-indigo-50 dark:bg-indigo-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-indigo-600 dark:text-indigo-300",children:r+1})}),e.jsx("span",{className:"text-indigo-800 dark:text-indigo-300",children:t})]},r))]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-green-600 dark:text-green-400",children:"Usage Phase"}),["Always specify type arguments when instantiating","Use diamond operator &lt;&gt; for type inference","Avoid raw types in new code","Let IDE infer types when possible","Test with different type arguments","Handle compiler warnings immediately","Use nested generics carefully","Consider performance implications of complex generic structures","Document type parameter constraints","Use generic classes in collections and APIs"].map((t,r)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:r+1})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},r))]})]}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll explore ",e.jsx("strong",{children:'"Generic Methods"'})," - methods that can operate on different types independently of their class's type parameters."]})]}),e.jsx("div",{className:"px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg font-semibold",children:"Topic 5/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Practical Implementation Guide"}),e.jsx("p",{className:"text-sm",children:"Development workflows from: Barrackpore Tech Park, Naihati College, Shyamnagar Library Systems"})]})]}),u=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"}));export{m as T,h as a,g as b,p as c,u as d};
