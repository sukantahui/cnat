import{j as e,b as x,a9 as m}from"./vendor-react-core-ChRuzK86.js";import{J as g}from"./study-icse-java-9-conditional-statements-g0-Dneh9KwX.js";import{J as B}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{M}from"./study-java-core-006_001_generics-fundamentals-and-generic-classes-shared-COGsTRYd.js";const L=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-violet-50 dark:from-gray-900 dark:to-violet-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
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
          
          @keyframes methodFlow {
            0% {
              stroke-dashoffset: 100;
              opacity: 0.5;
            }
            100% {
              stroke-dashoffset: 0;
              opacity: 1;
            }
          }
          
          @keyframes typeParameterPulse {
            0%, 100% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.4);
            }
            50% {
              transform: scale(1.1);
              box-shadow: 0 0 0 5px rgba(139, 92, 246, 0);
            }
          }
          
          @keyframes inferenceGlow {
            0%, 100% {
              filter: drop-shadow(0 0 2px rgba(34, 197, 94, 0.3));
            }
            50% {
              filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.6));
            }
          }
          
          @keyframes utilitySpin {
            0% {
              transform: rotate(0deg) scale(1);
            }
            100% {
              transform: rotate(360deg) scale(1);
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 dark:from-violet-800 dark:via-purple-800 dark:to-fuchsia-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 6"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Generic Methods"}),e.jsx("p",{className:"text-xl text-violet-100 dark:text-violet-200 max-w-3xl leading-relaxed",children:"Methods with their own Type Parameters - Flexible, reusable operations independent of class types"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-5xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 900 240",className:"w-full h-auto","aria-label":"Visualization of generic method concept and type inference",children:[e.jsxs("g",{children:[e.jsx("rect",{x:"50",y:"50",width:"120",height:"60",rx:"8",fill:"#8B5CF6",className:"hover:fill-violet-400 transition-colors duration-300"}),e.jsx("text",{x:"110",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Method"}),e.jsx("text",{x:"110",y:"90",textAnchor:"middle",fill:"#DDD6FE",fontSize:"10",children:"Declaration"}),e.jsxs("g",{className:"motion-safe:animate-[typeParameterPulse_2s_ease-in-out_infinite]",children:[e.jsx("rect",{x:"190",y:"50",width:"80",height:"60",rx:"8",fill:"#7C3AED"}),e.jsx("text",{x:"230",y:"75",textAnchor:"middle",fill:"white",fontSize:"16",fontWeight:"bold",children:"<T>"}),e.jsx("text",{x:"230",y:"90",textAnchor:"middle",fill:"#C4B5FD",fontSize:"8",children:"Type Param"})]}),e.jsx("rect",{x:"290",y:"50",width:"100",height:"60",rx:"8",fill:"#10B981",className:"hover:fill-emerald-400 transition-colors duration-300"}),e.jsx("text",{x:"340",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"T"}),e.jsx("text",{x:"340",y:"90",textAnchor:"middle",fill:"#A7F3D0",fontSize:"10",children:"Return Type"}),e.jsx("rect",{x:"410",y:"50",width:"120",height:"60",rx:"8",fill:"#3B82F6",className:"hover:fill-blue-400 transition-colors duration-300"}),e.jsx("text",{x:"470",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"utility"}),e.jsx("text",{x:"470",y:"90",textAnchor:"middle",fill:"#BFDBFE",fontSize:"10",children:"Method Name"}),e.jsx("rect",{x:"550",y:"50",width:"150",height:"60",rx:"8",fill:"#F59E0B",className:"hover:fill-amber-400 transition-colors duration-300"}),e.jsx("text",{x:"625",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"(T param)"}),e.jsx("text",{x:"625",y:"90",textAnchor:"middle",fill:"#FDE68A",fontSize:"10",children:"Parameters"}),e.jsx("rect",{x:"720",y:"50",width:"130",height:"60",rx:"8",fill:"#EF4444",className:"hover:fill-red-400 transition-colors duration-300"}),e.jsx("text",{x:"785",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:" { ... } "}),e.jsx("text",{x:"785",y:"90",textAnchor:"middle",fill:"#FCA5A5",fontSize:"10",children:"Implementation"})]}),e.jsxs("g",{className:"motion-safe:animate-[methodFlow_3s_ease-in-out_infinite]",children:[e.jsx("path",{d:"M170,80 L190,80",fill:"none",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("path",{d:"M270,80 L290,80",fill:"none",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("path",{d:"M390,80 L410,80",fill:"none",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("path",{d:"M530,80 L550,80",fill:"none",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#arrow1)"}),e.jsx("path",{d:"M700,80 L720,80",fill:"none",stroke:"#8B5CF6",strokeWidth:"2",markerEnd:"url(#arrow1)"})]}),e.jsx("text",{x:"450",y:"135",textAnchor:"middle",fill:"white",fontSize:"16",fontFamily:"monospace",children:"<T> T utility(T param)"}),e.jsxs("g",{children:[e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300",children:[e.jsx("rect",{x:"100",y:"160",width:"80",height:"40",rx:"5",fill:"#3B82F6"}),e.jsx("text",{x:"140",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:'"Hello"'}),e.jsx("text",{x:"140",y:"200",textAnchor:"middle",fill:"#BFDBFE",fontSize:"8",children:"String"})]}),e.jsxs("g",{className:"motion-safe:animate-[inferenceGlow_2s_ease-in-out_infinite]",children:[e.jsx("path",{d:"M190,180 L240,180",fill:"none",stroke:"#10B981",strokeWidth:"3",markerEnd:"url(#greenArrow)"}),e.jsx("text",{x:"215",y:"175",textAnchor:"middle",fill:"#10B981",fontSize:"10",children:"Inference"})]}),e.jsx("rect",{x:"260",y:"160",width:"180",height:"40",rx:"5",fill:"#8B5CF6"}),e.jsx("text",{x:"350",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",fontFamily:"monospace",children:'utility("Hello")'}),e.jsxs("g",{className:"hover:scale-110 transition-transform duration-300",children:[e.jsx("rect",{x:"460",y:"160",width:"80",height:"40",rx:"5",fill:"#3B82F6"}),e.jsx("text",{x:"500",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:'"Hello"'}),e.jsx("text",{x:"500",y:"200",textAnchor:"middle",fill:"#BFDBFE",fontSize:"8",children:"String"})]}),e.jsxs("g",{className:"opacity-80 hover:opacity-100 transition-opacity duration-300",children:[e.jsx("rect",{x:"100",y:"210",width:"80",height:"40",rx:"5",fill:"#EF4444"}),e.jsx("text",{x:"140",y:"235",textAnchor:"middle",fill:"white",fontSize:"12",children:"42"}),e.jsx("text",{x:"140",y:"250",textAnchor:"middle",fill:"#FCA5A5",fontSize:"8",children:"Integer"}),e.jsx("path",{d:"M190,230 L240,230",fill:"none",stroke:"#10B981",strokeWidth:"3",strokeDasharray:"5,5"}),e.jsx("rect",{x:"260",y:"210",width:"180",height:"40",rx:"5",fill:"#8B5CF6"}),e.jsx("text",{x:"350",y:"235",textAnchor:"middle",fill:"white",fontSize:"12",fontFamily:"monospace",children:"utility(42)"}),e.jsx("rect",{x:"460",y:"210",width:"80",height:"40",rx:"5",fill:"#EF4444"}),e.jsx("text",{x:"500",y:"235",textAnchor:"middle",fill:"white",fontSize:"12",children:"42"}),e.jsx("text",{x:"500",y:"250",textAnchor:"middle",fill:"#FCA5A5",fontSize:"8",children:"Integer"})]})]}),e.jsxs("g",{className:"motion-safe:animate-[utilitySpin_4s_linear_infinite] opacity-50",children:[e.jsx("circle",{cx:"750",cy:"180",r:"30",fill:"none",stroke:"white",strokeWidth:"2"}),e.jsx("path",{d:"M740,165 L760,165 L760,185 L740,185 Z",fill:"white"}),e.jsx("path",{d:"M735,195 L765,195",stroke:"white",strokeWidth:"3"}),e.jsx("circle",{cx:"750",cy:"180",r:"5",fill:"#8B5CF6"})]}),e.jsxs("defs",{children:[e.jsx("marker",{id:"arrow1",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#8B5CF6"})}),e.jsx("marker",{id:"greenArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10B981"})})]})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-violet-100 dark:bg-violet-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-violet-600 dark:text-violet-300",children:"⚙️"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"What Are Generic Methods?"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{children:"Generic methods"})," are methods that introduce their own type parameters. They can be declared in generic classes, non-generic classes, or even in interfaces. Unlike generic classes where type parameters are specified at class level, generic methods allow type parameters at the method level."]}),e.jsx("div",{className:"bg-violet-50 dark:bg-violet-900/20 border-l-4 border-violet-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-violet-800 dark:text-violet-200 italic",children:[e.jsx("strong",{children:"Analogy:"})," Imagine a Swiss Army knife (non-generic class) with different tools. Each tool (generic method) can work with different materials: scissors cut paper (String), screwdriver turns screws (Integer), knife slices fruits (Student). The knife itself doesn't change, but each tool adapts to its task!"]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Core Concept"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 p-6 rounded-xl border border-violet-200 dark:border-violet-800 hover:border-violet-400 dark:hover:border-violet-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-violet-700 dark:text-violet-300 mb-3",children:"Key Characteristics"}),e.jsxs("ul",{className:"space-y-3 text-violet-800 dark:text-violet-300",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-violet-500 mr-2",children:"•"}),e.jsx("span",{children:"Have their own type parameters (declared before return type)"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-violet-500 mr-2",children:"•"}),e.jsx("span",{children:"Can be static or non-static"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-violet-500 mr-2",children:"•"}),e.jsx("span",{children:"Type inference often eliminates explicit type arguments"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-violet-500 mr-2",children:"•"}),e.jsx("span",{children:"Can be used in both generic and non-generic classes"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-violet-500 mr-2",children:"•"}),e.jsx("span",{children:"Provide type-safe operations without class-level generics"})]})]}),e.jsx("div",{className:"mt-4 p-4 bg-violet-100 dark:bg-violet-900/30 rounded-lg",children:e.jsxs("p",{className:"text-violet-800 dark:text-violet-300 text-sm",children:[e.jsx("strong",{children:"Syntax:"})," ",e.jsx("code",{children:"<T> returnType methodName(T parameter)"})]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-blue-700 dark:text-blue-300 mb-3",children:"Basic Example"}),e.jsx(g,{code:`// Simple generic method in a non-generic class
public class UtilityClass {
    
    // Generic method declaration
    // &lt;T&gt; declares the type parameter
    // T is the return type
    // T item is the parameter
    public static &lt;T&gt; T identity(T item) {
        return item; // Returns the same type as input
    }
    
    // Generic method with multiple parameters
    public static &lt;T&gt; boolean areEqual(T first, T second) {
        if (first == null) {
            return second == null;
        }
        return first.equals(second);
    }
    
    // Generic method returning different type
    public static <T, R> R transform(T item, Function<T, R> transformer) {
        return transformer.apply(item);
    }
}

// Usage with type inference
public class Main {
    public static void main(String[] args) {
        // Type inferred from argument - String
        String result1 = UtilityClass.identity("Hello Barrackpore");
        
        // Type inferred from argument - Integer
        Integer result2 = UtilityClass.identity(42);
        
        // Type inferred - Boolean
        boolean equal = UtilityClass.areEqual("Swadeep", "Tuhina");
        
        // Explicit type specification (rarely needed)
        String explicit = UtilityClass.<String>identity("Explicit");
    }
}`,language:"java",showLineNumbers:!0})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-purple-900/10 dark:to-fuchsia-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-purple-300 dark:border-purple-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-purple-600 dark:text-purple-300",children:"📖"})}),"Syntax Deep Dive: Anatomy of Generic Methods"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Method Declaration Breakdown"}),e.jsx("div",{className:"space-y-6",children:[{part:"Type Parameter Declaration",syntax:"&lt;T&gt;",position:"Before return type",purpose:"Declares type parameter(s) for the method"},{part:"Return Type",syntax:"T",position:"After type parameters",purpose:"Can use declared type parameters"},{part:"Method Name",syntax:"methodName",position:"After return type",purpose:"Regular method naming rules apply"},{part:"Parameters",syntax:"(T param)",position:"After method name",purpose:"Can use declared type parameters"},{part:"Type Bounds",syntax:"<T extends Comparable&lt;T&gt;>",position:"In type parameter declaration",purpose:"Restricts allowed types"}].map((t,l)=>e.jsxs("div",{className:"p-4 bg-gradient-to-r from-purple-100 to-fuchsia-100 dark:from-purple-900/30 dark:to-fuchsia-900/30 rounded-lg border border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:t.part}),e.jsx("code",{className:"text-sm bg-purple-200 dark:bg-purple-800 px-2 py-1 rounded mt-1",children:t.syntax})]}),e.jsx("div",{className:"text-xs text-purple-600 dark:text-purple-400 bg-white/50 dark:bg-gray-800/50 px-2 py-1 rounded",children:t.position})]}),e.jsx("p",{className:"text-sm text-purple-800 dark:text-purple-400",children:t.purpose})]},l))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Complete Examples"}),e.jsx(g,{code:`// Example 1: Single type parameter
public &lt;T&gt; void processItem(T item) {
    System.out.println("Processing: " + item.toString());
}

// Example 2: Multiple type parameters
public <K, V> Map<K, V> createMap(K key, V value) {
    Map<K, V> map = new HashMap&lt;&gt;();
    map.put(key, value);
    return map;
}

// Example 3: Bounded type parameter
public <T extends Number> double square(T number) {
    return number.doubleValue() * number.doubleValue();
}

// Example 4: Generic method in generic class
public class Container&lt;T&gt; {
    private T value;
    
    // Class-level T is different from method-level U
    public <U> Container<U> transform(Function<T, U> function) {
        U newValue = function.apply(value);
        return new Container&lt;&gt;(newValue);
    }
}

// Example 5: Static generic method
public static &lt;T&gt; List&lt;T&gt; createList(T... items) {
    List&lt;T&gt; list = new ArrayList&lt;&gt;();
    for (T item : items) {
        list.add(item);
    }
    return list;
}

// Example 6: Returning wildcard types (advanced)
public static &lt;T&gt; List<? extends T> filterList(
    List&lt;T&gt; list, Predicate&lt;T&gt; predicate) {
    return list.stream()
               .filter(predicate)
               .collect(Collectors.toList());
}`,language:"java",showLineNumbers:!0})]})]})}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-300 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Type Parameter Scope & Visibility"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2",children:"Method Scope"}),e.jsx("p",{className:"text-sm text-blue-800/70 dark:text-blue-400/70",children:"Type parameters are visible only within the method"}),e.jsx("code",{className:"text-xs mt-2 block",children:"public <T> void method()"})]}),e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2",children:"Different from Class"}),e.jsx("p",{className:"text-sm text-purple-800/70 dark:text-purple-400/70",children:"Method type parameters hide class type parameters"}),e.jsx("code",{className:"text-xs mt-2 block",children:"class C<T> { <U> void m() }"})]}),e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-2",children:"Static Methods"}),e.jsx("p",{className:"text-sm text-green-800/70 dark:text-green-400/70",children:"Cannot use class type parameters, must declare their own"}),e.jsx("code",{className:"text-xs mt-2 block",children:"static <T> void method()"})]})]}),e.jsx("div",{className:"mt-6",children:e.jsx(g,{code:`// Scope demonstration
public class ScopeExample&lt;T&gt; {  // Class-level T
    private T classValue;
    
    // Method-level T hides class-level T
    // This is confusing - avoid same names!
    public &lt;T&gt; void confusingMethod(T methodValue) {
        // methodValue is method-level T
        // this.classValue is class-level T
        // They can be DIFFERENT types!
    }
    
    // Better: Use different names
    public <U> void clearMethod(U methodValue) {
        // U is method type parameter
        // T is class type parameter
        // No confusion!
    }
    
    // Static method: MUST declare its own type parameters
    public static &lt;V&gt; V staticMethod(V value) {
        return value;
        // Cannot use class T here!
    }
}`,language:"java",showLineNumbers:!0})})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"🔮"})}),"Type Inference: The Compiler's Magic"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"grid lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4",children:"How Type Inference Works"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"The Inference Process"}),e.jsxs("ol",{className:"text-sm text-green-800 dark:text-green-400 space-y-2 list-decimal pl-5",children:[e.jsx("li",{children:"Compiler examines method arguments"}),e.jsx("li",{children:"Infers the most specific type that works"}),e.jsx("li",{children:"Validates type constraints"}),e.jsx("li",{children:"Substitutes inferred type in method body"}),e.jsx("li",{children:"Checks return type compatibility"})]})]}),e.jsxs("div",{className:"p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-2",children:"Inference Rules"}),e.jsxs("ul",{className:"text-sm text-green-800 dark:text-green-400 space-y-2",children:[e.jsx("li",{children:"• Types inferred from method arguments"}),e.jsx("li",{children:"• Return type can help inference"}),e.jsx("li",{children:"• Context (assignment) provides hints"}),e.jsx("li",{children:"• Most specific common type chosen"}),e.jsx("li",{children:"• Explicit type arguments override inference"})]})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-emerald-800 dark:text-emerald-300 mb-2",children:"💡 Pro Tip"}),e.jsxs("p",{className:"text-sm text-emerald-800 dark:text-emerald-400",children:["Let the compiler infer types whenever possible. Explicit type arguments (",e.jsx("code",{children:"ClassName.<String>method()"}),") are rarely needed and make code harder to read."]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Inference Examples"}),e.jsx(g,{code:`// Naihati College Utility Class
public class InferenceExamples {
    
    // Simple generic method
    public static &lt;T&gt; T getFirst(List&lt;T&gt; list) {
        return list.isEmpty() ? null : list.get(0);
    }
    
    // Multiple type parameters
    public static <K, V> V getValue(Map<K, V> map, K key) {
        return map.get(key);
    }
    
    // Bounded type inference
    public static <T extends Comparable&lt;T&gt;> T max(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }
    
    // Usage examples showing inference
    public static void main(String[] args) {
        // Example 1: List inference
        List<String> names = Arrays.asList("Swadeep", "Tuhina");
        String first = getFirst(names); // T inferred as String
        
        // Example 2: Map inference
        Map<Integer, String> studentMap = new HashMap&lt;&gt;();
        studentMap.put(101, "Abhronila");
        String student = getValue(studentMap, 101); // K=Integer, V=String
        
        // Example 3: Comparable inference
        Integer larger = max(10, 20);        // T inferred as Integer
        String longer = max("A", "B");        // T inferred as String
        
        // Example 4: Chain inference
        List<Integer> numbers = getFirst(
            Arrays.asList(
                Arrays.asList(1, 2),
                Arrays.asList(3, 4)
            )
        ); // T inferred as List<Integer>
        
        // Example 5: Explicit type (rarely needed)
        String explicit = InferenceExamples.<String>getFirst(names);
    }
    
    // Complex inference scenario
    public static &lt;T&gt; List&lt;T&gt; mergeLists(List&lt;T&gt; list1, List&lt;T&gt; list2) {
        List&lt;T&gt; merged = new ArrayList&lt;&gt;(list1);
        merged.addAll(list2);
        return merged;
    }
    
    // What happens here?
    List<String> strings = Arrays.asList("A", "B");
    List<Integer> numbers = Arrays.asList(1, 2);
    // List<Object> merged = mergeLists(strings, numbers); // ERROR!
    // Inference fails - no common type between String and Integer
}`,language:"java",showLineNumbers:!0})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-xl border border-red-300 dark:border-red-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"When Inference Fails"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"Common Inference Problems"}),e.jsx("div",{className:"space-y-4",children:[{problem:"Ambiguous Types",example:"utility(null)",solution:"Add explicit type: utility.<String>method(null)"},{problem:"No Common Type",example:"merge(List<String>, List<Integer>)",solution:"Use wildcards or change design"},{problem:"Chained Methods",example:"transform(filter(list))",solution:"Break into separate statements"},{problem:"Varargs Confusion",example:"Arrays.asList(1, 2.0)",solution:"Use explicit type or separate arrays"}].map((t,l)=>e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/30 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-red-800 dark:text-red-300",children:t.problem}),e.jsx("code",{className:"text-xs bg-red-100 dark:bg-red-900/50 px-2 py-1 rounded block mt-1 mb-1",children:t.example}),e.jsxs("div",{className:"text-sm text-green-700 dark:text-green-400",children:[e.jsx("strong",{children:"Fix:"})," ",t.solution]})]},l))})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"Debugging Inference Issues"}),e.jsx(g,{code:`// Common inference debugging scenarios
public class InferenceDebugging {
    
    // Problem: Ambiguous null
    public static &lt;T&gt; void process(T item) {
        System.out.println(item);
    }
    
    // Usage causing problems:
    public static void problematicCalls() {
        // Which T? Compiler can't decide!
        // process(null); // ERROR: reference to process is ambiguous
        
        // Solution 1: Explicit type
        InferenceDebugging.<String>process(null);
        
        // Solution 2: Cast null
        process((String) null);
        
        // Solution 3: Pass to variable first
        String text = null;
        process(text);
    }
    
    // Problem: Chained generic methods
    public static &lt;T&gt; List&lt;T&gt; filter(List&lt;T&gt; list) {
        return list;
    }
    
    public static &lt;T&gt; List&lt;T&gt; transform(List&lt;T&gt; list) {
        return list;
    }
    
    public static void chainedProblem() {
        List<String> names = Arrays.asList("A", "B");
        
        // Sometimes fails:
        // List<String> result = transform(filter(names));
        
        // Better: Step by step
        List<String> filtered = filter(names);
        List<String> transformed = transform(filtered);
    }
}`,language:"java",showLineNumbers:!0})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-amber-300 dark:border-amber-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Practical Generic Method Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"📚"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"1. Collection Utility Methods"}),e.jsx("p",{className:"text-blue-600 dark:text-blue-400",children:"Barrackpore University Library System"})]})]}),e.jsx(g,{code:`// Generic utility methods for collections
public class CollectionUtils {
    
    // Find maximum element in collection
    public static <T extends Comparable&lt;T&gt;> T findMax(Collection&lt;T&gt; collection) {
        if (collection.isEmpty()) {
            throw new IllegalArgumentException("Collection is empty");
        }
        
        T max = null;
        for (T item : collection) {
            if (max == null || item.compareTo(max) > 0) {
                max = item;
            }
        }
        return max;
    }
    
    // Convert collection to array (type-safe)
    public static &lt;T&gt; T[] toArray(Collection&lt;T&gt; collection, Class&lt;T&gt; type) {
        @SuppressWarnings("unchecked")
        T[] array = (T[]) Array.newInstance(type, collection.size());
        return collection.toArray(array);
    }
    
    // Merge multiple collections
    @SafeVarargs
    public static &lt;T&gt; List&lt;T&gt; mergeCollections(Collection&lt;T&gt;... collections) {
        List&lt;T&gt; merged = new ArrayList&lt;&gt;();
        for (Collection&lt;T&gt; collection : collections) {
            merged.addAll(collection);
        }
        return merged;
    }
    
    // Filter collection based on predicate
    public static &lt;T&gt; List&lt;T&gt; filter(Collection&lt;T&gt; collection, Predicate&lt;T&gt; predicate) {
        List&lt;T&gt; filtered = new ArrayList&lt;&gt;();
        for (T item : collection) {
            if (predicate.test(item)) {
                filtered.add(item);
            }
        }
        return filtered;
    }
    
    // Transform collection elements
    public static <T, R> List&lt;R&gt; transform(
        Collection&lt;T&gt; collection, 
        Function<T, R> transformer) {
        List&lt;R&gt; transformed = new ArrayList&lt;&gt;();
        for (T item : collection) {
            transformed.add(transformer.apply(item));
        }
        return transformed;
    }
    
    // Usage in Shyamnagar College system
    public class StudentSystem {
        public void processGrades() {
            List<Integer> grades = Arrays.asList(85, 92, 78, 95, 88);
            
            // Type inference: T is Integer
            Integer highestGrade = CollectionUtils.findMax(grades);
            
            // Filter students with grade > 90
            List<Integer> excellentGrades = CollectionUtils.filter(
                grades, grade → grade > 90);
            
            // Transform grades to letter grades
            List<String> letterGrades = CollectionUtils.transform(
                grades, grade → {
                    if (grade >= 90) return "A";
                    if (grade >= 80) return "B";
                    return "C";
                });
        }
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✅"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"2. Generic Validation Framework"}),e.jsx("p",{className:"text-green-600 dark:text-green-400",children:"Ichapur Hospital Patient System"})]})]}),e.jsx(g,{code:`// Generic validation methods
public class ValidationUtils {
    
    // Validate not null
    public static &lt;T&gt; T requireNonNull(T obj, String message) {
        if (obj == null) {
            throw new IllegalArgumentException(message);
        }
        return obj;
    }
    
    // Validate with custom predicate
    public static &lt;T&gt; T validate(T obj, Predicate&lt;T&gt; validator, String message) {
        if (!validator.test(obj)) {
            throw new IllegalArgumentException(message);
        }
        return obj;
    }
    
    // Validate collection elements
    public static &lt;T&gt; Collection&lt;T&gt; validateAll(
        Collection&lt;T&gt; collection, 
        Predicate&lt;T&gt; validator,
        String message) {
        for (T item : collection) {
            if (!validator.test(item)) {
                throw new IllegalArgumentException(message + ": " + item);
            }
        }
        return collection;
    }
    
    // Chain validations
    public static &lt;T&gt; T chainValidate(T obj, Validation&lt;T&gt;... validations) {
        for (Validation&lt;T&gt; validation : validations) {
            validation.validate(obj);
        }
        return obj;
    }
    
    // Generic validation interface
    public interface Validation&lt;T&gt; {
        void validate(T obj) throws IllegalArgumentException;
    }
    
    // Usage in hospital system
    public class PatientSystem {
        public void admitPatient(Patient patient) {
            // Validate patient using generic methods
            ValidationUtils.requireNonNull(patient, "Patient cannot be null");
            
            ValidationUtils.validate(patient, 
                p → p.getAge() >= 0 && p.getAge() <= 150,
                "Invalid age");
                
            ValidationUtils.validate(patient,
                p → p.getName() != null && !p.getName().trim().isEmpty(),
                "Patient name required");
            
            // Validate medications list
            List<Medication> medications = patient.getMedications();
            ValidationUtils.validateAll(medications,
                med → med.getDosage() > 0,
                "Invalid medication dosage");
        }
        
        // Generic validation method in service class
        public &lt;T&gt; void validateEntity(T entity, Validator&lt;T&gt; validator) {
            validator.validate(entity);
        }
    }
    
    // Generic validator interface
    public interface Validator&lt;T&gt; {
        boolean isValid(T entity);
        String getErrorMessage();
    }
}`,language:"java",showLineNumbers:!0})]})]}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-purple-100 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20 p-6 rounded-xl border border-purple-300 dark:border-purple-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Common Generic Method Patterns"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-6",children:[{pattern:"Factory Methods",example:"createInstance(Class&lt;T&gt; type)",useCase:"Object creation with type safety"},{pattern:"Mapper/Transformer",example:"map(List<S>, Function<S, T>)",useCase:"Data transformation between types"},{pattern:"Comparator",example:"compare(T a, T b, Comparator&lt;T&gt;)",useCase:"Generic comparison operations"},{pattern:"Predicate Filter",example:"filter(Collection&lt;T&gt;, Predicate&lt;T&gt;)",useCase:"Type-safe filtering"},{pattern:"Converter",example:"convert(T source, Class&lt;R&gt; targetType)",useCase:"Type conversion utilities"},{pattern:"Cache Getter",example:"getCached(String key, Class&lt;T&gt; type)",useCase:"Type-safe cache retrieval"}].map((t,l)=>e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg border border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:t.pattern}),e.jsx("code",{className:"text-xs bg-purple-100 dark:bg-purple-900/50 px-2 py-1 rounded block mb-2",children:t.example}),e.jsx("div",{className:"text-sm text-purple-800/70 dark:text-purple-400/70",children:t.useCase})]},l))})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"⚖️"})}),"Generic Methods vs Generic Classes: When to Use What?"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",children:[e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800",children:"Aspect"}),e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800 text-purple-600 dark:text-purple-400",children:"Generic Methods"}),e.jsx("th",{className:"p-4 text-left border-b border-blue-200 dark:border-blue-800 text-green-600 dark:text-green-400",children:"Generic Classes"})]})}),e.jsx("tbody",{children:[{aspect:"Scope",method:"Method-level only",class:"Class-level (affects all methods)",methodBadge:"Local",classBadge:"Global"},{aspect:"Best For",method:"Utility operations, algorithms",class:"Data containers, data structures",methodBadge:"Operations",classBadge:"Containers"},{aspect:"Type Parameters",method:"Declared per method",class:"Declared once for class",methodBadge:"Flexible",classBadge:"Consistent"},{aspect:"Static Methods",method:"Can have own type params",class:"Cannot use class type params",methodBadge:"Yes",classBadge:"No"},{aspect:"When to Use",method:"When operation is type-agnostic",class:"When entire class works with type T",methodBadge:"Single operation",classBadge:"Whole class"},{aspect:"Example",method:"Collections.sort(), Arrays.asList()",class:"ArrayList&lt;T&gt;, HashMap<K,V>",methodBadge:"Utilities",classBadge:"Collections"},{aspect:"Complexity",method:"Simpler, focused",class:"More complex, comprehensive",methodBadge:"Simple",classBadge:"Complex"}].map((t,l)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-300",children:[e.jsx("td",{className:"p-4 font-semibold text-gray-800 dark:text-white",children:t.aspect}),e.jsxs("td",{className:"p-4",children:[e.jsx("div",{className:"text-purple-800 dark:text-purple-300",children:t.method}),e.jsx("div",{className:"text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded inline-block mt-1",children:t.methodBadge})]}),e.jsxs("td",{className:"p-4",children:[e.jsx("div",{className:"text-green-800 dark:text-green-300",children:t.class}),e.jsx("div",{className:"text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded inline-block mt-1",children:t.classBadge})]})]},l))})]})}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/10 p-6 rounded-xl border border-purple-200 dark:border-purple-800",children:[e.jsx("h4",{className:"text-xl font-bold text-purple-700 dark:text-purple-300 mb-4",children:"When to Use Generic Methods"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx(g,{code:`// GOOD USE CASES for Generic Methods

// 1. Utility classes (static methods)
public class MathUtils {
    public static <T extends Number> double average(Collection&lt;T&gt; numbers) {
        // Generic method in non-generic class
    }
}

// 2. Algorithms that work on multiple types
public class SearchUtils {
    public static &lt;T&gt; int binarySearch(List&lt;T&gt; list, T key, Comparator&lt;T&gt; comp) {
        // Generic search algorithm
    }
}

// 3. Factory methods
public class ObjectFactory {
    public static &lt;T&gt; T createInstance(Class&lt;T&gt; type) {
        // Creates instance of any type
    }
}

// 4. Type conversion utilities
public class Converter {
    public static <T, R> R convert(T source, Function<T, R> converter) {
        return converter.apply(source);
    }
}`,language:"java",showLineNumbers:!0}),e.jsx("div",{className:"p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:e.jsxs("p",{className:"text-purple-800 dark:text-purple-300 text-sm",children:[e.jsx("strong",{children:"Rule of thumb:"})," Use generic methods when you have operations that should work with multiple types but don't need to store type-specific state."]})})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 p-6 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4",children:"When to Use Generic Classes"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx(g,{code:`// GOOD USE CASES for Generic Classes

// 1. Data containers
public class Container&lt;T&gt; {
    private T value;
    // All methods work with T
}

// 2. Data structures
public class BinaryTree<T extends Comparable&lt;T&gt;> {
    private Node&lt;T&gt; root;
    // Entire tree works with type T
}

// 3. Repository/DAO patterns
public interface Repository<T, ID> {
    T findById(ID id);
    List&lt;T&gt; findAll();
    T save(T entity);
}

// 4. Builder patterns
public class QueryBuilder&lt;T&gt; {
    private Class&lt;T&gt; entityType;
    private List<Predicate&lt;T&gt;> predicates;
    // Builds queries for type T
}

// 5. Wrapper/Decorator patterns
public class LoggingWrapper&lt;T&gt; {
    private T wrapped;
    // Wraps any type with logging
}`,language:"java",showLineNumbers:!0}),e.jsx("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:e.jsxs("p",{className:"text-green-800 dark:text-green-300 text-sm",children:[e.jsx("strong",{children:"Rule of thumb:"})," Use generic classes when the entire class needs to work consistently with one or more type parameters."]})})]})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/10 dark:to-rose-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-red-300 dark:border-red-800",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Common Mistakes & Best Practices"}),e.jsxs("div",{className:"grid lg:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-5 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-4",children:"Common Mistakes with Generic Methods"}),e.jsx("div",{className:"space-y-4",children:[{mistake:"Using class type parameter in static method",wrong:"class C&lt;T&gt; { static void m(T t) }",right:"class C&lt;T&gt; { static <U> void m(U u) }"},{mistake:"Unnecessary type parameters",wrong:"&lt;T&gt; void print(String s)",right:"void print(String s)"},{mistake:"Confusing method and class type parameters",wrong:"class C&lt;T&gt; { &lt;T&gt; void m(T t) }",right:"class C&lt;T&gt; { <U> void m(U u) }"},{mistake:"Ignoring @SuppressWarnings",wrong:"T[] array = new T[10];",right:'@SuppressWarnings("unchecked") T[] array = (T[]) new Object[10];'},{mistake:"Overusing explicit type arguments",wrong:'Util.<String>process("text");',right:'Util.process("text");'}].map((t,l)=>e.jsxs("div",{className:"p-3 bg-red-50 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-800",children:[e.jsx("div",{className:"font-bold text-red-800 dark:text-red-300 mb-1",children:t.mistake}),e.jsxs("div",{className:"flex items-start text-sm mb-2",children:[e.jsx("span",{className:"text-red-600 dark:text-red-400 mr-2",children:"✗"}),e.jsx("code",{className:"flex-1 bg-red-100 dark:bg-red-900/50 px-2 py-1 rounded",children:t.wrong})]}),e.jsxs("div",{className:"flex items-start text-sm",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400 mr-2",children:"✓"}),e.jsx("code",{className:"flex-1 bg-green-100 dark:bg-green-900/50 px-2 py-1 rounded",children:t.right})]})]},l))})]}),e.jsxs("div",{className:"bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"text-lg font-bold text-amber-700 dark:text-amber-300 mb-3",children:"Performance Considerations"}),e.jsx("div",{className:"space-y-3",children:["Generic methods have zero runtime overhead","Type erasure happens at compile time","No performance difference between generic and non-generic methods","Avoid creating arrays of generic types in performance-critical code","Use primitive specializations for performance-critical numeric operations"].map((t,l)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-5 h-5 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0",children:e.jsx("span",{className:"text-amber-600 dark:text-amber-300 text-xs",children:"⚡"})}),e.jsx("span",{className:"text-amber-800 dark:text-amber-300 text-sm",children:t})]},l))})]})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 p-5 rounded-xl border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4",children:"Best Practices"}),e.jsx("div",{className:"space-y-4",children:["Use descriptive type parameter names in complex methods","Document type parameter constraints in javadoc","Prefer type inference over explicit type arguments","Use @SafeVarargs for varargs generic methods","Consider bounded wildcards for maximum flexibility","Test generic methods with different type arguments","Keep generic methods focused on single responsibility","Use utility classes for related generic methods"].map((t,l)=>e.jsxs("div",{className:"flex items-start p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},l))})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-5 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-lg font-bold mb-4 text-gray-800 dark:text-white",children:"Professional Example: Generic Builder"}),e.jsx(g,{code:`// Professional-grade generic builder pattern
public class GenericBuilder&lt;T&gt; {
    private final Supplier&lt;T&gt; constructor;
    private final List<Consumer&lt;T&gt;> modifiers = new ArrayList&lt;&gt;();
    
    private GenericBuilder(Supplier&lt;T&gt; constructor) {
        this.constructor = constructor;
    }
    
    public static &lt;T&gt; GenericBuilder&lt;T&gt; of(Supplier&lt;T&gt; constructor) {
        return new GenericBuilder&lt;&gt;(constructor);
    }
    
    public <U> GenericBuilder&lt;T&gt; with(BiConsumer<T, U> consumer, U value) {
        Consumer&lt;T&gt; modifier = instance → consumer.accept(instance, value);
        modifiers.add(modifier);
        return this;
    }
    
    public T build() {
        T instance = constructor.get();
        modifiers.forEach(modifier → modifier.accept(instance));
        modifiers.clear();
        return instance;
    }
}

// Usage in Naihati College system
public class StudentBuilderExample {
    public Student createStudent() {
        return GenericBuilder.of(Student::new)
            .with(Student::setName, "Swadeep")
            .with(Student::setAge, 22)
            .with(Student::setCourse, "Computer Science")
            .build();
    }
    
    public Course createCourse() {
        return GenericBuilder.of(Course::new)
            .with(Course::setCode, "CS101")
            .with(Course::setTitle, "Java Programming")
            .with(Course::setCredits, 4)
            .build();
    }
}`,language:"java",showLineNumbers:!0})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"The Art of Generic Methods:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:['When I was training developers at Barrackpore Tech Park in 2010, we had a rule: "If you write the same logic three times for different types, it needs a generic method." Generic methods are about ',e.jsx("strong",{children:"eliminating duplication while maintaining type safety"}),"."]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:"💡 Classroom Story"}),e.jsxs("p",{className:"text-sm",children:["Tuhina from Naihati College had three validation methods:",e.jsx("code",{children:" validateString()"}),", ",e.jsx("code",{children:"validateInteger()"}),", ",e.jsx("code",{children:"validateStudent()"}),". After learning generic methods, she created one ",e.jsx("code",{children:"validate()"})," method. Her code reduced from 150 lines to 30, with better type safety!"]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"🎯 Debugging Tip"}),e.jsx("p",{className:"text-sm",children:"When generic method inference fails, don't immediately add explicit type arguments. First, check if your method design is correct. Often, inference fails because the method is trying to do too much or has conflicting type constraints."})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"🏆 Expert Insight"}),e.jsx("p",{className:"text-sm text-green-800 dark:text-green-400",children:"The best generic methods are the ones you don't notice. They work so seamlessly with type inference that developers use them without thinking about generics. That's the goal: type safety that feels natural."})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Real Project:"})," Implemented 50+ generic methods for Ichapur Hospital's validation system"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Design Challenge:"})," Swadeep is building a grading system for Barrackpore University. He needs methods that can:"]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:"Calculate Average"}),e.jsx("div",{className:"text-sm text-purple-600 dark:text-purple-400",children:"Works with Integer, Double, BigDecimal"})]}),e.jsxs("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-green-700 dark:text-green-300",children:"Find Top Student"}),e.jsx("div",{className:"text-sm text-green-600 dark:text-green-400",children:"Works with any Comparable type"})]}),e.jsxs("div",{className:"p-4 bg-amber-100 dark:bg-amber-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-amber-700 dark:text-amber-300",children:"Convert Grades"}),e.jsx("div",{className:"text-sm text-amber-600 dark:text-amber-400",children:"Integer → String, Double → Letter"})]})]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Question:"})," Should these be generic methods? If so, what would their signatures be?"]}),e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Try designing:"})," Write the method signatures for all three operations. Consider bounded type parameters for the average calculation and Comparable constraint."]})]}),e.jsxs("div",{className:"mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"🧪 Type Inference Exercise"}),e.jsx("p",{className:"text-sm text-emerald-800 dark:text-emerald-400",children:'Create a generic method that takes two parameters of the same type and returns a List of that type. Call it with: (1, 2), ("A", "B"), (student1, student2). Watch how type inference works differently for each call.'})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Code Review Practice"}),e.jsx("p",{className:"text-sm",children:'Review a codebase for duplicate logic. Each time you find similar methods for different types, ask: "Could this be a generic method?" Count how many lines of code you could eliminate.'})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Performance Test"}),e.jsx("p",{className:"text-sm",children:"Create a generic method and its non-generic equivalent. Use JMH to benchmark them. You'll find they have identical performance - proving generic methods have zero runtime overhead."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_2.1s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Generic Methods: Key Takeaways"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-violet-600 dark:text-violet-400",children:"What You've Learned"}),["Generic methods declare type parameters before return type","Type inference eliminates need for explicit type arguments","Can be static or non-static, in generic or non-generic classes","Method type parameters have method-level scope","Provide type-safe operations without class-level generics","Common patterns: utilities, algorithms, factories, converters","Use @SafeVarargs for varargs generic methods","Performance identical to non-generic methods (type erasure)"].map((t,l)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-violet-50 dark:bg-violet-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-violet-100 dark:bg-violet-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-violet-600 dark:text-violet-300",children:l+1})}),e.jsx("span",{className:"text-violet-800 dark:text-violet-300",children:t})]},l))]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-green-600 dark:text-green-400",children:"When to Use Generic Methods"}),["When you have duplicate logic for different types","For utility/helper methods in non-generic classes","When operation doesn't need to store type-specific state","For algorithms that work with multiple data types","When you need type-safe operations without generic classes","For factory methods that create different types","When you want compile-time type checking for operations","For data transformation/conversion utilities"].map((t,l)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},l))]})]}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll explore ",e.jsx("strong",{children:'"Generic Constructors (Overview)"'})," - how constructors can also have type parameters and the special considerations they require."]})]}),e.jsx("div",{className:"px-4 py-2 bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 rounded-lg font-semibold",children:"Topic 6/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Type-Safe Operations with Generic Methods"}),e.jsx("p",{className:"text-sm",children:"Examples from: Barrackpore University, Naihati College, Shyamnagar Library, Ichapur Hospital"})]})]}),W=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})),E=()=>e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-rose-50 dark:from-gray-900 dark:to-rose-950/20 text-gray-800 dark:text-gray-200 transition-colors duration-500",children:[e.jsx("style",{children:`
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
          
          @keyframes constructorBuild {
            0% {
              transform: scale(0.8);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          
          @keyframes typeInstantiation {
            0% {
              stroke-dashoffset: 100;
              opacity: 0.3;
            }
            100% {
              stroke-dashoffset: 0;
              opacity: 1;
            }
          }
          
          @keyframes objectCreationFlow {
            0% {
              transform: translateX(-20px);
              opacity: 0;
            }
            100% {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          @keyframes factoryPulse {
            0%, 100% {
              transform: scale(1);
              box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.2);
            }
            50% {
              transform: scale(1.05);
              box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.4);
            }
          }
        `}),e.jsx("header",{className:"relative overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 dark:from-rose-800 dark:via-pink-800 dark:to-red-800 text-white pt-12 pb-16 px-6",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsxs("div",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsxs("div",{className:"inline-flex items-center px-4 py-2 mb-4 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium",children:[e.jsx("span",{className:"w-2 h-2 bg-pink-400 rounded-full mr-2 animate-pulse"}),"Java Generics Series • Topic 7"]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 leading-tight",children:"Generic Constructors"}),e.jsx("p",{className:"text-xl text-rose-100 dark:text-rose-200 max-w-3xl leading-relaxed",children:"Building Type-Safe Objects - Constructors with their own Type Parameters"})]}),e.jsx("div",{className:"mt-10 motion-safe:animate-[fadeSlideUp_1s_ease-out_0.3s_both]",children:e.jsx("div",{className:"max-w-5xl mx-auto",children:e.jsxs("svg",{viewBox:"0 0 900 240",className:"w-full h-auto","aria-label":"Visualization of generic constructor concept and object creation",children:[e.jsxs("g",{children:[e.jsxs("g",{className:"group cursor-pointer",children:[e.jsx("rect",{x:"50",y:"50",width:"200",height:"80",rx:"10",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeDasharray:"5,5",className:"text-pink-400 group-hover:stroke-4 transition-all duration-300",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"5,5;20,5;5,5",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"150",y:"75",textAnchor:"middle",fill:"currentColor",fontSize:"16",fontWeight:"bold",children:"Class Definition"}),e.jsx("text",{x:"150",y:"95",textAnchor:"middle",fill:"#F9A8D4",fontSize:"12",fontFamily:"monospace",children:"class Container<T>"})]}),e.jsx("path",{d:"M270,90 L320,90",fill:"none",stroke:"currentColor",strokeWidth:"2",markerEnd:"url(#constrArrow)",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite"})}),e.jsxs("g",{className:"motion-safe:animate-[typeInstantiation_2s_ease-in-out_infinite]",children:[e.jsx("rect",{x:"340",y:"30",width:"220",height:"120",rx:"10",fill:"#EC4899",className:"hover:fill-pink-400 transition-colors duration-300"}),e.jsx("text",{x:"450",y:"60",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Generic Constructor"}),e.jsx("rect",{x:"360",y:"75",width:"180",height:"60",rx:"5",fill:"#DB2777"}),e.jsx("text",{x:"450",y:"100",textAnchor:"middle",fill:"white",fontSize:"12",fontFamily:"monospace",children:"<U> Container(U item)"}),e.jsx("text",{x:"450",y:"115",textAnchor:"middle",fill:"#FBCFE8",fontSize:"10",children:"Type parameter U ≠ class parameter T"})]}),e.jsxs("g",{className:"group cursor-pointer",children:[e.jsx("rect",{x:"590",y:"50",width:"160",height:"80",rx:"10",fill:"#EF4444",className:"group-hover:fill-red-400 transition-colors duration-300"}),e.jsx("text",{x:"670",y:"75",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Object Creation"}),e.jsx("rect",{x:"610",y:"85",width:"120",height:"30",rx:"5",fill:"#DC2626"}),e.jsx("text",{x:"670",y:"105",textAnchor:"middle",fill:"white",fontSize:"12",fontFamily:"monospace",children:"new Container<>(value)"})]}),e.jsx("path",{d:"M760,90 L810,90",fill:"none",stroke:"#10B981",strokeWidth:"2",markerEnd:"url(#instanceArrow)"}),e.jsxs("g",{className:"motion-safe:animate-[constructorBuild_1s_ease-out_0.5s_both]",children:[e.jsx("rect",{x:"830",y:"30",width:"120",height:"120",rx:"10",fill:"#10B981",className:"hover:fill-emerald-400 transition-colors duration-300"}),e.jsx("text",{x:"890",y:"60",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Instance"}),e.jsx("rect",{x:"850",y:"75",width:"80",height:"40",rx:"5",fill:"#059669"}),e.jsx("text",{x:"890",y:"95",textAnchor:"middle",fill:"white",fontSize:"12",children:"Container<String>"}),e.jsx("rect",{x:"850",y:"120",width:"80",height:"20",rx:"3",fill:"#047857"}),e.jsx("text",{x:"890",y:"135",textAnchor:"middle",fill:"#A7F3D0",fontSize:"8",children:"Type-safe!"})]})]}),e.jsxs("g",{className:"motion-safe:animate-[objectCreationFlow_3s_ease-in-out_infinite]",children:[e.jsxs("g",{children:[e.jsx("circle",{cx:"450",cy:"180",r:"15",fill:"#3B82F6"}),e.jsx("text",{x:"450",y:"180",textAnchor:"middle",fill:"white",fontSize:"10",children:"String"}),e.jsx("text",{x:"450",y:"200",textAnchor:"middle",fill:"#93C5FD",fontSize:"8",children:"Input Type"})]}),e.jsx("path",{d:"M470,180 L520,180",fill:"none",stroke:"#3B82F6",strokeWidth:"2",strokeDasharray:"5,5"}),e.jsx("rect",{x:"530",y:"165",width:"80",height:"30",rx:"5",fill:"#8B5CF6"}),e.jsx("text",{x:"570",y:"185",textAnchor:"middle",fill:"white",fontSize:"10",children:"Constructor"}),e.jsx("path",{d:"M615,180 L665,180",fill:"none",stroke:"#F59E0B",strokeWidth:"2",children:e.jsx("animate",{attributeName:"stroke-dasharray",values:"0,100;50,50;0,100",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"640",y:"175",textAnchor:"middle",fill:"#F59E0B",fontSize:"8",children:"Type Inference"}),e.jsx("rect",{x:"675",y:"165",width:"60",height:"30",rx:"5",fill:"#EC4899"}),e.jsx("text",{x:"705",y:"185",textAnchor:"middle",fill:"white",fontSize:"10",children:"T = String"}),e.jsx("path",{d:"M740,180 L790,180",fill:"none",stroke:"#10B981",strokeWidth:"2"}),e.jsx("rect",{x:"800",y:"165",width:"70",height:"30",rx:"5",fill:"#10B981"}),e.jsx("text",{x:"835",y:"185",textAnchor:"middle",fill:"white",fontSize:"10",children:"Container<String>"})]}),e.jsxs("defs",{children:[e.jsx("marker",{id:"constrArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"currentColor"})}),e.jsx("marker",{id:"instanceArrow",markerWidth:"10",markerHeight:"7",refX:"9",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10B981"})})]})]})})})]})}),e.jsxs("main",{className:"max-w-6xl mx-auto px-6 py-12",children:[e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.5s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 hover:scale-[1.01] border border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-12 h-12 bg-rose-100 dark:bg-rose-900 rounded-xl flex items-center justify-center mr-4",children:e.jsx("span",{className:"text-2xl font-bold text-rose-600 dark:text-rose-300",children:"🔨"})}),e.jsx("h2",{className:"text-3xl font-bold text-gray-800 dark:text-white",children:"What Are Generic Constructors?"})]}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"prose prose-lg dark:prose-invert max-w-none",children:[e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("strong",{children:"Generic constructors"})," are constructors that declare their own type parameters, independent of the class's type parameters. They allow creating instances with different type arguments than those specified at the class level, providing additional flexibility during object construction."]}),e.jsx("div",{className:"bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500 pl-6 py-4 my-6 rounded-r-lg",children:e.jsxs("p",{className:"text-rose-800 dark:text-rose-200 italic",children:[e.jsx("strong",{children:"Analogy:"})," Think of a Barrackpore furniture factory (generic class) that normally makes chairs (type T). A generic constructor is like a special assembly line that can also make tables (type U) when needed. Same factory, different products!"]})}),e.jsx("h3",{className:"text-2xl font-semibold mt-8 mb-4 text-gray-800 dark:text-white",children:"The Core Concept"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8 my-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-rose-200 dark:border-rose-800 hover:border-rose-400 dark:hover:border-rose-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-rose-700 dark:text-rose-300 mb-3",children:"Key Characteristics"}),e.jsxs("ul",{className:"space-y-3 text-rose-800 dark:text-rose-300",children:[e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"Can be declared in both generic and non-generic classes"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"Type parameters declared before constructor name"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"Independent of class type parameters"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsx("span",{children:"Useful for factory methods and flexible initialization"})]}),e.jsxs("li",{className:"flex items-start",children:[e.jsx("span",{className:"text-rose-500 mr-2",children:"•"}),e.jsxs("span",{children:["Type inference works with ",e.jsx("code",{children:"new"})," expressions"]})]})]}),e.jsx("div",{className:"mt-4 p-4 bg-rose-100 dark:bg-rose-900/30 rounded-lg",children:e.jsxs("p",{className:"text-rose-800 dark:text-rose-300 text-sm",children:[e.jsx("strong",{children:"Syntax:"})," ",e.jsx("code",{children:"<T> ClassName(T parameter)"})]})})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800 hover:border-red-400 dark:hover:border-red-600 transition-all duration-300",children:[e.jsx("h4",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-3",children:"Basic Example"}),e.jsx(g,{code:`// Generic constructor in a non-generic class
public class Container {
    private Object value;
    
    // Generic constructor - declares its own type parameter
    // &lt;T&gt; is NOT related to class type parameters (class has none)
    public &lt;T&gt; Container(T value) {
        this.value = value;
    }
    
    // Regular method using the stored value
    public Object getValue() {
        return value;
    }
}

// Usage with type inference
public class Main {
    public static void main(String[] args) {
        // Type inferred from argument - String
        Container stringContainer = new Container("Hello from Barrackpore");
        
        // Type inferred from argument - Integer
        Container intContainer = new Container(42);
        
        // Type inferred - Student object
        Container studentContainer = new Container(new Student("Swadeep", 22));
        
        // Explicit type specification (rarely needed)
        Container explicit = new <String>Container("Explicit type");
        
        // What type is stored? Need to cast when retrieving!
        // This shows limitation - better with generic class
    }
}

// Generic constructor in generic class
public class Box&lt;T&gt; {
    private T value;
    
    // Regular constructor using class type parameter
    public Box(T value) {
        this.value = value;
    }
    
    // Generic constructor with different type parameter
    // <U> is different from class &lt;T&gt;
    public <U> Box(U otherValue, Class&lt;T&gt; targetType) {
        // Convert U to T (requires conversion logic)
        this.value = convert(otherValue, targetType);
    }
    
    private T convert(U value, Class&lt;T&gt; type) {
        // Conversion logic here
        return type.cast(value);
    }
}`,language:"java",showLineNumbers:!0})]})]})]})})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/10 dark:to-rose-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-pink-300 dark:border-pink-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-pink-600 dark:text-pink-300",children:"📝"})}),"Syntax & Declaration Patterns"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Declaration Syntax"}),e.jsx("div",{className:"space-y-6",children:[{pattern:"Basic Generic Constructor",syntax:"public &lt;T&gt; ClassName(T param)",desc:"Single type parameter constructor",example:"public &lt;T&gt; Box(T item)"},{pattern:"Multiple Type Parameters",syntax:"public <K, V> Pair(K key, V value)",desc:"Constructor with multiple type params",example:"public <K, V> Entry(K k, V v)"},{pattern:"Bounded Type Parameter",syntax:"public <T extends Number> Calculator(T num)",desc:"Constructor with type bounds",example:"public <T extends Comparable> Container(T item)"},{pattern:"In Generic Class",syntax:"class C&lt;T&gt; { public <U> C(U param) }",desc:"Different type params from class",example:"class Box&lt;T&gt; { public <U> Box(U item) }"},{pattern:"Static Factory Constructor",syntax:"public static &lt;T&gt; T create(Class&lt;T&gt; type)",desc:"Static method acting as constructor",example:"public static &lt;T&gt; Container&lt;T&gt; of(T value)"}].map((t,l)=>e.jsxs("div",{className:"p-4 bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 rounded-lg border border-pink-200 dark:border-pink-800 hover:border-pink-400 dark:hover:border-pink-600 transition-all duration-300",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-pink-700 dark:text-pink-300",children:t.pattern}),e.jsx("code",{className:"text-sm bg-pink-200 dark:bg-pink-800 px-2 py-1 rounded mt-1",children:t.syntax})]}),e.jsx("div",{className:"text-xs text-pink-600 dark:text-pink-400 bg-white/50 dark:bg-gray-800/50 px-2 py-1 rounded",children:t.example})]}),e.jsx("p",{className:"text-sm text-pink-800 dark:text-pink-400",children:t.desc})]},l))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Complete Examples"}),e.jsx(g,{code:`// Example 1: Generic constructor in non-generic class
public class FlexibleContainer {
    private Object content;
    
    // Generic constructor allows any type
    public &lt;T&gt; FlexibleContainer(T content) {
        this.content = content;
    }
    
    // Get with casting - type safety lost!
    @SuppressWarnings("unchecked")
    public &lt;T&gt; T getContent(Class&lt;T&gt; type) {
        return type.cast(content);
    }
}

// Example 2: Multiple constructors with different type parameters
public class MultiConstructorBox {
    private Object value;
    
    // Regular constructor
    public MultiConstructorBox(Object value) {
        this.value = value;
    }
    
    // Generic constructor
    public &lt;T&gt; MultiConstructorBox(T value) {
        this.value = value;
    }
    
    // Generic constructor with bounds
    public <T extends Number> MultiConstructorBox(T number) {
        this.value = number.doubleValue();
    }
}

// Example 3: Generic class with generic constructor
public class GenericBox&lt;T&gt; {
    private T value;
    
    // Regular constructor using class T
    public GenericBox(T value) {
        this.value = value;
    }
    
    // Generic constructor with different type U
    // Can initialize with different type, then convert
    public <U> GenericBox(U otherValue, Function<U, T> converter) {
        this.value = converter.apply(otherValue);
    }
    
    // Another generic constructor example
    public <U extends T> GenericBox(U value) {
        this.value = value;  // U must be subclass of T
    }
}

// Example 4: Static factory method (alternative to constructor)
public class ContainerFactory {
    // Static generic method acting as constructor
    public static &lt;T&gt; Container&lt;T&gt; createContainer(T value) {
        return new Container&lt;&gt;(value);
    }
    
    // With bounded type parameter
    public static <T extends Comparable&lt;T&gt;> SortedContainer&lt;T&gt; 
        createSortedContainer(T value) {
        return new SortedContainer&lt;&gt;(value);
    }
}`,language:"java",showLineNumbers:!0})]})]})}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-300 dark:border-blue-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Scope & Visibility Rules"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2",children:"Constructor Scope"}),e.jsx("p",{className:"text-sm text-blue-800/70 dark:text-blue-400/70",children:"Type parameters visible only within constructor"}),e.jsx("code",{className:"text-xs mt-2 block",children:"public <T> Class(T param)"})]}),e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2",children:"Different from Class"}),e.jsx("p",{className:"text-sm text-purple-800/70 dark:text-purple-400/70",children:"Constructor T ≠ Class T when both exist"}),e.jsx("code",{className:"text-xs mt-2 block",children:"class C&lt;T&gt; { &lt;U&gt; C(U u) }"})]}),e.jsxs("div",{className:"text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-2",children:"Cannot Be Static"}),e.jsx("p",{className:"text-sm text-green-800/70 dark:text-green-400/70",children:"Constructors are never static by definition"}),e.jsx("code",{className:"text-xs mt-2 block",children:"// No static constructors!"})]})]}),e.jsx("div",{className:"mt-6",children:e.jsx(g,{code:`// Scope demonstration with confusing naming
public class ScopeExample&lt;T&gt; {  // Class-level T
    private T classValue;
    
    // Constructor-level T hides class-level T
    // This is CONFUSING - avoid same names!
    public &lt;T&gt; ScopeExample(T constructorValue) {
        // constructorValue is constructor-level T
        // this.classValue is class-level T
        // They can be DIFFERENT types!
        this.classValue = null;  // Can't assign constructorValue!
    }
    
    // Better: Use different names
    public <U> ScopeExample(U constructorValue, Class&lt;T&gt; targetType) {
        // U is constructor type parameter
        // T is class type parameter
        // Need to convert U to T
        this.classValue = convert(constructorValue, targetType);
    }
    
    // Another example: constructor using class T
    public ScopeExample(T classValue) {
        // This uses class T, not constructor T
        this.classValue = classValue;
    }
    
    private T convert(U value, Class&lt;T&gt; type) {
        // Conversion logic
        return type.cast(value);
    }
}

// Usage showing the confusion
public class Main {
    public static void main(String[] args) {
        // Class T is String
        ScopeExample<String> example1 = 
            new ScopeExample&lt;&gt;("Class type");
        
        // Constructor T is Integer, class T is String
        ScopeExample<String> example2 = 
            new <Integer>ScopeExample<String>(42, String.class);
        
        // VERY confusing: same name, different meanings!
    }
}`,language:"java",showLineNumbers:!0})})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_0.9s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-orange-600 dark:text-orange-300",children:"🏭"})}),"Practical Use Cases & Real-World Examples"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 p-6 rounded-xl border border-orange-300 dark:border-orange-800 motion-safe:animate-[factoryPulse_3s_ease-in-out_infinite]",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-orange-600 dark:text-orange-300",children:"🏗️"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"1. Flexible Factory Pattern"}),e.jsx("p",{className:"text-orange-600 dark:text-orange-400",children:"Barrackpore University Object Factory"})]})]}),e.jsx(g,{code:`// Generic constructor for flexible object creation
// Used in university system for creating different entity types

public class EntityFactory {
    
    // Generic constructor allowing creation with any initial data
    public &lt;T&gt; EntityContainer&lt;T&gt; createContainer(T initialData) {
        return new EntityContainer&lt;&gt;(initialData);
    }
    
    // Generic constructor with validation
    public &lt;T&gt; ValidatedContainer&lt;T&gt; createValidatedContainer(
            T data, Validator&lt;T&gt; validator) {
        if (!validator.isValid(data)) {
            throw new IllegalArgumentException("Invalid data");
        }
        return new ValidatedContainer&lt;&gt;(data);
    }
    
    // Generic constructor with conversion
    public <S, T> ConvertedContainer&lt;T&gt; createConvertedContainer(
            S sourceData, Function<S, T> converter) {
        T convertedData = converter.apply(sourceData);
        return new ConvertedContainer&lt;&gt;(convertedData);
    }
}

// Supporting classes
public class EntityContainer&lt;T&gt; {
    private final T data;
    
    // Generic constructor
    public <U> EntityContainer(U initialData) {
        // In real scenario, might convert U to T
        this.data = (T) initialData;  // Requires careful design
    }
}

public class ValidatedContainer&lt;T&gt; {
    private final T data;
    
    public ValidatedContainer(T data) {
        this.data = data;
    }
}

public class ConvertedContainer&lt;T&gt; {
    private final T data;
    
    public ConvertedContainer(T data) {
        this.data = data;
    }
}

// Usage in university system
public class UniversitySystem {
    public void setupSystem() {
        EntityFactory factory = new EntityFactory();
        
        // Create student container
        Student student = new Student("Swadeep", "CS");
        EntityContainer<Student> studentContainer = 
            factory.createContainer(student);
        
        // Create course container with validation
        Course course = new Course("Java 101", 4);
        Validator<Course> courseValidator = c → c.getCredits() > 0;
        ValidatedContainer<Course> courseContainer = 
            factory.createValidatedContainer(course, courseValidator);
        
        // Create grade container with conversion
        Integer rawGrade = 85;
        ConvertedContainer<String> gradeContainer = 
            factory.createConvertedContainer(
                rawGrade, 
                grade → grade >= 90 ? "A" : "B"
            );
        
        // Generic constructor allows type-safe creation
        // without knowing exact types in advance
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 p-6 rounded-xl border border-emerald-300 dark:border-emerald-800",children:[e.jsxs("div",{className:"flex items-center mb-4",children:[e.jsx("div",{className:"w-10 h-10 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-emerald-600 dark:text-emerald-300",children:"🔧"})}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold text-gray-800 dark:text-white",children:"2. Builder Pattern with Generic Constructors"}),e.jsx("p",{className:"text-emerald-600 dark:text-emerald-400",children:"Ichapur Hospital Patient Record System"})]})]}),e.jsx(g,{code:`// Generic constructor in builder pattern
// Allows building different types of medical records

public class MedicalRecordBuilder {
    
    // Generic constructor for creating typed builders
    public <T extends MedicalRecord> TypedBuilder&lt;T&gt; forType(Class&lt;T&gt; recordType) {
        return new TypedBuilder&lt;&gt;(recordType);
    }
    
    // Static generic factory method (alternative to constructor)
    public static <T extends MedicalRecord> TypedBuilder&lt;T&gt; createBuilder(
            Class&lt;T&gt; recordType) {
        return new TypedBuilder&lt;&gt;(recordType);
    }
}

// Typed builder with generic constructor
public class TypedBuilder<T extends MedicalRecord> {
    private final Class&lt;T&gt; recordType;
    private Map<String, Object> data = new HashMap&lt;&gt;();
    
    // Generic constructor
    public <U> TypedBuilder(Class&lt;T&gt; recordType) {
        this.recordType = recordType;
    }
    
    // Method with generic parameter
    public &lt;V&gt; TypedBuilder&lt;T&gt; withData(String key, V value) {
        data.put(key, value);
        return this;
    }
    
    // Build method using reflection
    public T build() {
        try {
            T record = recordType.newInstance();
            // Apply data to record using reflection
            applyData(record, data);
            return record;
        } catch (Exception e) {
            throw new RuntimeException("Failed to build record", e);
        }
    }
    
    private void applyData(T record, Map<String, Object> data) {
        // Reflection-based data application
        // Implementation omitted for brevity
    }
}

// Record types
public abstract class MedicalRecord {
    protected String patientId;
    protected LocalDate date;
    // Common medical record fields
}

public class LabReport extends MedicalRecord {
    private String testName;
    private Double result;
    private String unit;
    // Lab-specific fields
}

public class Prescription extends MedicalRecord {
    private String medication;
    private String dosage;
    private String frequency;
    // Prescription-specific fields
}

// Usage in hospital system
public class HospitalSystem {
    public void createMedicalRecords() {
        MedicalRecordBuilder builder = new MedicalRecordBuilder();
        
        // Create lab report using generic constructor
        LabReport labReport = builder.forType(LabReport.class)
            .withData("testName", "Blood Glucose")
            .withData("result", 95.0)
            .withData("unit", "mg/dL")
            .withData("patientId", "P12345")
            .build();
        
        // Create prescription using static factory
        Prescription prescription = MedicalRecordBuilder
            .createBuilder(Prescription.class)
            .withData("medication", "Amoxicillin")
            .withData("dosage", "500mg")
            .withData("frequency", "Every 8 hours")
            .withData("patientId", "P12345")
            .build();
        
        // Type safety: Can't mix types
        // LabReport wrong = builder.forType(Prescription.class)... // Compile error
        
        // Generic constructors enable type-safe builder creation
        // without knowing exact type at compile time
    }
}`,language:"java",showLineNumbers:!0})]})]}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 p-6 rounded-xl border border-violet-300 dark:border-violet-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Common Generic Constructor Patterns"}),e.jsx("div",{className:"grid md:grid-cols-3 gap-6",children:[{pattern:"Flexible Initialization",desc:"Constructor accepts different types, converts internally",example:"public <U> Container(U data, Converter<U,T> conv)"},{pattern:"Factory Method",desc:"Static methods acting as typed constructors",example:"public static &lt;T&gt; Box&lt;T&gt; of(T value)"},{pattern:"Builder Starter",desc:"Generic constructor starts builder chain",example:"public &lt;T&gt; Builder&lt;T&gt; forType(Class&lt;T&gt; type)"},{pattern:"Conversion Constructor",desc:"Constructs from different type with conversion",example:"public <U> Target(U source, Function<U,Target> fn)"},{pattern:"Validation Constructor",desc:"Constructor with type-safe validation",example:"public &lt;T&gt; Validated(T data, Validator&lt;T&gt; validator)"},{pattern:"Adapter Pattern",desc:"Adapts different types to common interface",example:"public <U> Adapter(U adaptee, Adapter<U,T> adapter)"}].map((t,l)=>e.jsxs("div",{className:"p-4 bg-white/70 dark:bg-gray-800/70 rounded-lg border border-violet-200 dark:border-violet-800 hover:border-violet-400 dark:hover:border-violet-600 transition-all duration-300",children:[e.jsx("div",{className:"font-bold text-violet-700 dark:text-violet-300 mb-2",children:t.pattern}),e.jsx("p",{className:"text-sm text-violet-800/70 dark:text-violet-400/70 mb-2",children:t.desc}),e.jsx("code",{className:"text-xs bg-violet-100 dark:bg-violet-900/50 px-2 py-1 rounded block",children:t.example})]},l))})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.1s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-300 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:["Type Inference with ",e.jsx("code",{children:"new"})," Expressions"]}),e.jsxs("div",{className:"grid lg:grid-cols-1 gap-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-900 p-6 rounded-xl shadow-inner",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"How Type Inference Works"}),e.jsx(g,{code:`// Type inference with generic constructors
public class InferenceExample {
    
    // Generic constructor
    public &lt;T&gt; InferenceExample(T value) {
        System.out.println("Created with: " + value.getClass());
    }
    
    // Multiple type parameters
    public <K, V> InferenceExample(K key, V value) {
        System.out.println("Key: " + key + ", Value: " + value);
    }
    
    // Bounded type parameter
    public <T extends Number> InferenceExample(T number) {
        System.out.println("Number: " + number.doubleValue());
    }
}

// Usage showing type inference
public class Main {
    public static void main(String[] args) {
        // Inference from argument type
        InferenceExample ex1 = new InferenceExample("Hello");
        // T inferred as String
        
        InferenceExample ex2 = new InferenceExample(42);
        // T inferred as Integer
        
        // Multiple parameters - both inferred
        InferenceExample ex3 = new InferenceExample("Name", 25);
        // K inferred as String, V as Integer
        
        // Bounded type inference
        InferenceExample ex4 = new InferenceExample(3.14);
        // T inferred as Double (extends Number)
        
        // InferenceExample ex5 = new InferenceExample("Not a number");
        // ERROR: String does not extend Number
        
        // Explicit type arguments (rarely needed)
        InferenceExample ex6 = new <String>InferenceExample("Explicit");
        
        // Diamond operator with generic constructors
        Box<String> box1 = new Box&lt;&gt;("Content");
        // Diamond operator infers Box<String>
        
        // Without diamond operator (redundant)
        Box<String> box2 = new Box<String>("Content");
        
        // Complex inference scenario
        List<String> names = Arrays.asList("A", "B");
        Container<List<String>> container = new Container&lt;&gt;(names);
        // Nested generic type inference
    }
}

// Generic class example
public class Box&lt;T&gt; {
    private T content;
    
    public Box(T content) {
        this.content = content;
    }
}

public class Container&lt;T&gt; {
    private T item;
    
    public Container(T item) {
        this.item = item;
    }
}`,language:"java",showLineNumbers:!0})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-blue-100 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-200 dark:border-blue-700",children:[e.jsx("h5",{className:"font-bold text-blue-800 dark:text-blue-300 mb-3",children:"Inference Rules for Constructors"}),e.jsx("div",{className:"space-y-4",children:[{rule:"Argument Type Inference",desc:"Types inferred from constructor arguments",example:'new Box("text") → Box<String>'},{rule:"Assignment Context",desc:"Variable type provides inference hints",example:"Box<String> box = new Box&lt;&gt;(...) → Box<String>"},{rule:"Diamond Operator &lt;&gt;",desc:"Infers type from context, avoids redundancy",example:"new Box&lt;&gt;() instead of new Box<String>()"},{rule:"Chained Constructor Calls",desc:"Inference flows through constructor chain",example:'new Container(new Box&lt;&gt;("text"))'},{rule:"Explicit Type Arguments",desc:"Override inference when needed",example:'new <String>Box("text")'}].map((t,l)=>e.jsxs("div",{className:"p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-blue-700 dark:text-blue-400",children:t.rule}),e.jsx("div",{className:"text-sm text-blue-800/70 dark:text-blue-400/70 mt-1",children:t.desc}),e.jsxs("div",{className:"text-xs text-blue-600 dark:text-blue-500 mt-1",children:["Example: ",e.jsx("code",{children:t.example})]})]},l))})]}),e.jsxs("div",{className:"bg-red-100 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-700",children:[e.jsx("h5",{className:"font-bold text-red-800 dark:text-red-300 mb-3",children:"Common Inference Problems"}),e.jsx("div",{className:"space-y-3",children:["Ambiguous null: new Box(null) - which type?","Raw types break inference: new Box() instead of new Box&lt;&gt;()","Nested generics can confuse inference","Chained method calls may lose type information","Varargs with generics can cause warnings"].map((t,l)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-5 h-5 bg-red-200 dark:bg-red-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 text-xs",children:"!"})}),e.jsx("span",{className:"text-red-800 dark:text-red-300 text-sm",children:t})]},l))})]}),e.jsxs("div",{className:"bg-green-100 dark:bg-green-900/20 p-5 rounded-xl border border-green-200 dark:border-green-700",children:[e.jsx("h5",{className:"font-bold text-green-800 dark:text-green-300 mb-3",children:"Best Practices"}),e.jsx("div",{className:"space-y-3",children:["Always use diamond operator &lt;&gt; with new","Avoid raw types in new expressions","Use explicit types only when inference fails","Test constructor inference with different argument types","Consider static factory methods for complex construction"].map((t,l)=>e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"w-5 h-5 bg-green-200 dark:bg-green-800 rounded-full flex items-center justify-center mr-2 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300 text-xs",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300 text-sm",children:t})]},l))})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.3s_both] mb-16",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 flex items-center text-gray-800 dark:text-white",children:[e.jsx("span",{className:"w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300",children:"⚠️"})}),"Limitations & Important Considerations"]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/10 dark:to-amber-900/10 p-6 rounded-xl border border-yellow-300 dark:border-yellow-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"Key Limitations of Generic Constructors"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-yellow-700 dark:text-yellow-300 mb-3",children:"Design Limitations"}),e.jsx("div",{className:"space-y-4",children:[{limitation:"Type Erasure in Fields",impact:"Constructor type params can't be stored in fields",solution:"Convert to class type params or use Object"},{limitation:"No Static Constructors",impact:"Can't have static generic constructors",solution:"Use static factory methods instead"},{limitation:"Confusing Type Shadows",impact:"Constructor T can shadow class T",solution:"Use different type parameter names"},{limitation:"Limited Usefulness",impact:"Often better to use generic classes",solution:"Evaluate if generic class is better fit"}].map((t,l)=>e.jsxs("div",{className:"p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg",children:[e.jsx("div",{className:"font-semibold text-yellow-800 dark:text-yellow-300",children:t.limitation}),e.jsxs("div",{className:"text-sm text-yellow-800/70 dark:text-yellow-400/70 mt-1",children:[e.jsx("strong",{children:"Impact:"})," ",t.impact]}),e.jsxs("div",{className:"text-sm text-green-700 dark:text-green-400 mt-1",children:[e.jsx("strong",{children:"Solution:"})," ",t.solution]})]},l))})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-yellow-700 dark:text-yellow-300 mb-3",children:"Practical Considerations"}),e.jsx(g,{code:`// Common pitfalls with generic constructors

// 1. Type erasure prevents storing constructor type
public class ProblematicContainer&lt;T&gt; {
    private T value;  // Class T
    
    // Constructor U cannot be stored directly
    public <U> ProblematicContainer(U initialValue) {
        // this.value = initialValue; // ERROR: U cannot be converted to T
        
        // Workaround: unsafe cast
        this.value = (T) initialValue;  // Unsafe!
    }
}

// 2. Better approach: Convert or use different design
public class BetterContainer&lt;T&gt; {
    private T value;
    
    // Constructor with conversion
    public <U> BetterContainer(U initialValue, Function<U, T> converter) {
        this.value = converter.apply(initialValue);  // Type-safe
    }
    
    // Alternative: Use class T in constructor
    public BetterContainer(T value) {
        this.value = value;  // Simple and type-safe
    }
}

// 3. When to use generic constructors vs generic classes
public class DecisionExample {
    // Use generic constructor when:
    // - Need flexibility during construction only
    // - Conversion from different type needed
    // - Temporary type variance during initialization
    
    // Use generic class when:
    // - Type consistency needed throughout object lifetime
    // - Multiple methods use the same type parameter
    // - Type needs to be part of object's identity
}

// 4. Static factory alternative
public class ContainerFactory {
    // Often better than generic constructor
    public static &lt;T&gt; Container&lt;T&gt; create(T value) {
        return new Container&lt;&gt;(value);
    }
    
    public static <U, T> Container&lt;T&gt; createFrom(
            U source, Function<U, T> converter) {
        return new Container&lt;&gt;(converter.apply(source));
    }
}`,language:"java",showLineNumbers:!0})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-300 dark:border-green-800",children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-gray-800 dark:text-white",children:"When to Use Generic Constructors"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-green-700 dark:text-green-300 mb-3",children:"✅ Good Use Cases"}),e.jsx("div",{className:"space-y-3",children:["Factory methods that create typed instances","Adaptors converting between types","Builders with flexible type parameters","Wrapper classes with type conversion","Initialization with validation/conversion","When type variance is needed only during construction"].map((t,l)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-green-200 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},l))})]}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-bold text-red-700 dark:text-red-300 mb-3",children:"❌ Poor Use Cases"}),e.jsx("div",{className:"space-y-3",children:["When type consistency is needed after construction","When constructor T shadows class T confusingly","When static factory methods would be clearer","When type erasure causes unsafe casts","When simple generic class would suffice","When beginners might misunderstand the design"].map((t,l)=>e.jsxs("div",{className:"flex items-start",children:[e.jsx("div",{className:"w-6 h-6 bg-red-200 dark:bg-red-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300",children:"✗"})}),e.jsx("span",{className:"text-red-800 dark:text-red-300",children:t})]},l))})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:[e.jsx("h6",{className:"font-bold text-blue-800 dark:text-blue-300 mb-2",children:"Decision Flow"}),e.jsx("p",{className:"text-sm text-blue-800 dark:text-blue-400",children:`Ask: "Does the object need to remember the constructor's type parameter after construction?" If yes, use generic class. If no, generic constructor might be appropriate.`})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.5s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border-2 border-amber-300 dark:border-amber-700 group",children:[e.jsxs("div",{className:"flex items-center mb-6",children:[e.jsx("div",{className:"w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300",children:e.jsx("span",{className:"text-2xl",children:"👨‍🏫"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-white",children:"Teacher's Note"}),e.jsx("p",{className:"text-amber-700 dark:text-amber-300",children:"Sukanta Hui • 27 Years Experience"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-bold text-lg mb-3 text-gray-800 dark:text-white",children:"The Constructor's Dilemma:"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 mb-4",children:["When I first encountered generic constructors in 2005 while working on the Shyamnagar Hospital system, I was excited but soon realized their limitations. Generic constructors are like",e.jsx("strong",{children:' "one-night stands" for types'})," - they provide flexibility during creation but don't commit to remembering the type afterward."]}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-6",children:[e.jsxs("div",{className:"p-4 bg-rose-50 dark:bg-rose-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-rose-700 dark:text-rose-300 mb-2",children:"💡 Classroom Story"}),e.jsxs("p",{className:"text-sm",children:["Tuhina from Naihati College once created a ",e.jsx("code",{children:"DataParser<U>"})," constructor that could parse any type, but then couldn't store the parsed data type. She learned: ",e.jsx("strong",{children:"construction-time flexibility ≠ runtime type safety"}),"."]})]}),e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"🎯 Professional Advice"}),e.jsx("p",{className:"text-sm",children:"In 95% of cases, you want a generic class, not a generic constructor. Generic constructors are for the remaining 5% where you need construction-time type variance. When in doubt, use static factory methods - they're clearer."})]})]}),e.jsxs("div",{className:"mt-6 p-4 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"🏆 Real-World Example"}),e.jsxs("p",{className:"text-sm text-green-800 dark:text-green-400",children:["At Ichapur Bank, we used generic constructors in the ",e.jsx("code",{children:"TransactionBuilder"}),"to accept different input types (String, JSON, XML) and convert them to internal",e.jsx("code",{children:" Transaction"})," objects. The constructor's type parameter was ",e.jsx("code",{children:"<U>"}),", but the class stored ",e.jsx("code",{children:"Transaction"})," - perfect use case!"]})]})]}),e.jsxs("div",{className:"flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mt-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-semibold",children:"Experience:"})," Used generic constructors in 3 major enterprise systems"]}),e.jsx("div",{className:"text-xs",children:"Contact: sukantahui@codernaccotax.co.in • 7003756860"})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.7s_both] mb-16",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center",children:[e.jsx("span",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3",children:e.jsx("span",{className:"text-blue-600 dark:text-blue-300",children:"💭"})}),"Think About This..."]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white/70 dark:bg-gray-900/70 p-5 rounded-xl border border-blue-200 dark:border-blue-800",children:[e.jsxs("p",{className:"text-lg mb-4",children:[e.jsx("strong",{children:"Design Challenge:"})," Swadeep is building a data import system for Barrackpore University. He needs to create ",e.jsx("code",{children:"StudentRecord"})," objects from:"]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-purple-700 dark:text-purple-300",children:"CSV Strings"}),e.jsx("div",{className:"text-sm text-purple-600 dark:text-purple-400",children:'"John,22,CS" → StudentRecord'})]}),e.jsxs("div",{className:"p-4 bg-green-100 dark:bg-green-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-green-700 dark:text-green-300",children:"JSON Objects"}),e.jsxs("div",{className:"text-sm text-green-600 dark:text-green-400",children:['{"name":"John","age":22}'," → StudentRecord"]})]}),e.jsxs("div",{className:"p-4 bg-amber-100 dark:bg-amber-900/30 rounded-lg",children:[e.jsx("div",{className:"font-bold text-amber-700 dark:text-amber-300",children:"Database Rows"}),e.jsx("div",{className:"text-sm text-amber-600 dark:text-amber-400",children:"ResultSet → StudentRecord"})]})]}),e.jsxs("div",{className:"bg-blue-100/50 dark:bg-blue-900/30 p-4 rounded-lg",children:[e.jsxs("p",{className:"text-blue-800 dark:text-blue-300 mb-2",children:[e.jsx("strong",{children:"Question:"})," Should he use a generic constructor, generic class, or static factory method?"]}),e.jsxs("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:[e.jsx("strong",{children:"Design Exercise:"})," Create a ",e.jsx("code",{children:"StudentRecordImporter"})," class with three different construction approaches. Which is cleanest? Which provides best type safety?"]})]}),e.jsxs("div",{className:"mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg",children:[e.jsx("h5",{className:"font-bold text-emerald-700 dark:text-emerald-300 mb-2",children:"🧪 Type Inference Test"}),e.jsx("p",{className:"text-sm text-emerald-800 dark:text-emerald-400",children:"Create a class with both a generic constructor and a generic class parameter. Try creating instances with and without explicit type arguments. Notice when the compiler gets confused by type shadowing."})]})]}),e.jsxs("div",{className:"grid sm:grid-cols-1 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h5",{className:"font-bold text-indigo-700 dark:text-indigo-300 mb-2",children:"🔍 Code Review Practice"}),e.jsx("p",{className:"text-sm",children:"Find a class with a generic constructor in an open-source project. Analyze: Does it store the constructor's type parameter? If not, could it be replaced with a non-generic constructor?"})]}),e.jsxs("div",{className:"p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800",children:[e.jsx("h5",{className:"font-bold text-teal-700 dark:text-teal-300 mb-2",children:"📈 Refactoring Exercise"}),e.jsx("p",{className:"text-sm",children:"Take a class with Object parameters and casting in constructor. Refactor it to use a generic constructor. Then refactor it to a generic class. Compare the three designs for clarity and type safety."})]})]})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out_1.9s_both]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-500 border border-gray-200 dark:border-gray-700",children:[e.jsx("h3",{className:"text-2xl font-bold mb-8 text-gray-800 dark:text-white",children:"Generic Constructors: Key Takeaways"}),e.jsxs("div",{className:"grid md:grid-cols-1 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-rose-600 dark:text-rose-400",children:"What You've Learned"}),["Generic constructors declare type parameters before constructor name","Constructor type parameters are independent of class type parameters","Can be used in both generic and non-generic classes","Type inference works with new expressions and diamond operator","Constructor type parameters have constructor-level scope only","Useful for flexible initialization and factory patterns","Cannot store constructor type parameters in fields (type erasure)","Often better to use static factory methods for clarity"].map((t,l)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-rose-50 dark:bg-rose-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-rose-100 dark:bg-rose-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-rose-600 dark:text-rose-300",children:l+1})}),e.jsx("span",{className:"text-rose-800 dark:text-rose-300",children:t})]},l))]}),e.jsxs("div",{children:[e.jsx("h4",{className:"text-xl font-bold mb-4 text-green-600 dark:text-green-400",children:"Best Practices"}),["Use different type parameter names from class parameters","Prefer static factory methods over generic constructors","Use generic constructors only for construction-time flexibility","Always use diamond operator &lt;&gt; with new expressions","Document when constructor type differs from class type","Consider if a generic class would be better suited","Test type inference with various argument types","Avoid unsafe casts from constructor type to class type","Use @SuppressWarningsunchecked judiciously","Consider builder pattern for complex construction"].map((t,l)=>e.jsxs("div",{className:"flex items-start mb-3 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mr-3 flex-shrink-0",children:e.jsx("span",{className:"text-green-600 dark:text-green-300",children:"✓"})}),e.jsx("span",{className:"text-green-800 dark:text-green-300",children:t})]},l))]})]}),e.jsx("div",{className:"mt-8 pt-6 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-bold text-lg mb-2 text-gray-800 dark:text-white",children:"Next Topic Preview"}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400",children:["Next, we'll explore ",e.jsx("strong",{children:'"Type Parameters (T, E, K, V, N)"'})," - understanding naming conventions and choosing appropriate type parameter names."]})]}),e.jsx("div",{className:"px-4 py-2 bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-300 rounded-lg font-semibold",children:"Topic 7/24"})]})})]})})]}),e.jsxs("footer",{className:"mt-16 py-8 px-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",children:[e.jsx("p",{className:"mb-2",children:"© 2024 Java Generics Masterclass • Flexible Object Construction with Generic Constructors"}),e.jsx("p",{className:"text-sm",children:"Examples from: Barrackpore University, Naihati College, Shyamnagar Hospital, Ichapur Bank"})]})]}),z=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),S=({code:t="",highlightLines:l=[],title:v="Java Code (BlueJ)"})=>{const[b,o]=x.useState([]),[k,p]=x.useState(!1),[d,f]=x.useState(!1),u=x.useRef(null);x.useEffect(()=>{const i=(a=>{const r=["public","private","protected","class","interface","extends","implements","static","final","void","return","new","import","package","this","super","if","else","for","while","do","switch","case","break","continue","try","catch","finally","throw","throws","instanceof","synchronized","volatile","transient","native","strictfp","enum","assert","boolean","byte","char","short","int","long","float","double","null","true","false"];let s=a;return r.forEach(n=>{const c=new RegExp(`\\b${n}\\b`,"g");s=s.replace(c,`<span class="text-purple-400 font-semibold">${n}</span>`)}),s=s.replace(/"[^"]*"/g,'<span class="text-green-400">$&</span>'),s=s.replace(/\/\/.*$/gm,'<span class="text-gray-500 italic">$&</span>'),s=s.replace(/\/\*[\s\S]*?\*\//g,'<span class="text-gray-500 italic">$&</span>'),s=s.replace(/\b\d+\b/g,'<span class="text-yellow-400">$&</span>'),s=s.replace(/&lt;[^&]+&gt;/g,'<span class="text-blue-400">$&</span>'),s})(t.replace(/</g,"&lt;").replace(/>/g,"&gt;"));o(i.split(`
`))},[t]);function N(){navigator.clipboard.writeText(t),p(!0),setTimeout(()=>p(!1),1500)}async function w(){f(!0),await new Promise(j=>setTimeout(j,300));const h=document.createElement("canvas"),i=h.getContext("2d"),a=t.split(`
`),r=24,s=40,n=800,c=s*2+a.length*r+100;h.width=n,h.height=c,i.fillStyle="#0f172a",i.fillRect(0,0,n,c),i.fillStyle="#1e293b",i.fillRect(0,0,n,50),i.fillStyle="#38bdf8",i.font="bold 16px sans-serif",i.fillText(`☕ ${v}`,20,30),i.font="14px monospace",i.fillStyle="#e2e8f0",a.forEach((j,T)=>{i.fillText(j,s,s+70+T*r)}),i.fillStyle="#475569",i.font="12px sans-serif",i.fillText("Generated from Coder & AccoTax - Barrackpore",20,c-20);const y=document.createElement("a");y.download="java-code.png",y.href=h.toDataURL("image/png"),y.click(),setTimeout(()=>f(!1),2e3)}return e.jsxs("div",{ref:u,className:"my-6 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black border border-sky-500/20 shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all duration-500",children:[e.jsxs("div",{className:"flex items-center justify-between px-5 py-3 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700/50 text-sm font-semibold text-slate-300 tracking-wide",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors duration-300"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors duration-300"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors duration-300"})]}),e.jsxs("span",{className:"ml-3 text-sky-400 font-mono",children:["☕ ",v]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:N,className:"px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-slate-800 to-slate-700 hover:from-sky-600 hover:to-blue-600 transition-all duration-300 active:scale-95 flex items-center gap-2",children:k?e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),"Copied!"]}):e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"})}),"Copy Code"]})}),e.jsx("button",{onClick:w,className:"px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-600 hover:to-green-500 transition-all duration-300 active:scale-95 flex items-center gap-2",disabled:d,children:d?e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4 animate-spin",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Generating..."]}):e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})}),"Save JPG"]})})]})]}),e.jsxs("div",{className:"flex text-sm leading-7 font-mono overflow-auto max-h-[500px]",children:[e.jsx("div",{className:"px-4 py-5 text-right select-none text-slate-600 border-r border-slate-800 bg-slate-950/80 sticky left-0",children:b.map((h,i)=>e.jsx("div",{className:"pr-2",children:i+1},i))}),e.jsx("div",{className:"flex-1 px-4 py-5 overflow-auto",children:e.jsx("pre",{className:"whitespace-pre",children:e.jsx("code",{children:b.map((h,i)=>e.jsx("div",{className:m("pl-3 transition-colors duration-200 hover:bg-slate-800/50 rounded",l.includes(i+1)&&"bg-yellow-400/10 border-l-2 border-yellow-400 pl-3 hover:bg-yellow-400/20"),dangerouslySetInnerHTML:{__html:h||"&nbsp;"}},i))})})})]}),d&&e.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-black/80 z-10",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})})}),e.jsx("p",{className:"text-white text-lg font-semibold",children:"Generating Image with QR Code..."}),e.jsx("p",{className:"text-slate-400 text-sm mt-2",children:"Download will start automatically"})]})})]})},R=()=>{const[t,l]=x.useState(!0),[v,b]=x.useState(null),[o,k]=x.useState({}),p=x.useRef({});x.useEffect(()=>{if(typeof window>"u")return;const a=window.matchMedia("(prefers-reduced-motion: reduce)");l(a.matches);const r=n=>l(n.matches);a.addEventListener("change",r);const s=new IntersectionObserver(n=>{n.forEach(c=>{if(c.isIntersecting){const y=c.target.id;k(j=>({...j,[y]:!0}))}})},{threshold:.1,rootMargin:"0px 0px -100px 0px"});return Object.keys(p.current).forEach(n=>{p.current[n]&&s.observe(p.current[n])}),()=>{a.removeEventListener("change",r),s.disconnect()}},[]);const d=(a,r)=>{p.current[a]=r},f=[{letter:"T",title:"Type",example:"Box&lt;T&gt;, List&lt;T&gt;",color:"blue",description:"Most commonly used for general types",useCase:"When creating generic classes or methods"},{letter:"E",title:"Element",example:"List&lt;E&gt;, Set&lt;E&gt;",color:"green",description:"Used for elements in collections",useCase:"Collection interfaces and implementations"},{letter:"K",title:"Key",example:"Map<K, V>",color:"yellow",description:"Represents keys in key-value pairs",useCase:"Map interfaces and implementations"},{letter:"V",title:"Value",example:"Map<K, V>",color:"purple",description:"Represents values in key-value pairs",useCase:"Map interfaces and implementations"},{letter:"N",title:"Number",example:"Calculator&lt;N&gt;",color:"red",description:"Used for numeric types",useCase:"Mathematical operations, bounded types"},{letter:"R",title:"Result/Return",example:"Function<T, R>",color:"indigo",description:"Represents return type",useCase:"Functional interfaces, methods with returns"}],u=[{title:"Using Non-Standard Names",description:"Using A, B, X instead of T, E, K, V breaks conventions",example:"❌ Container&lt;Item&gt;  ✅ Container&lt;T&gt;",impact:"Reduces code readability and maintainability"},{title:"Mixing Conventions",description:"Using T for Map keys instead of K",example:"❌ Map<T, V>  ✅ Map<K, V>",impact:"Confuses other developers reading your code"},{title:"Overly Descriptive Names",description:"Using long names defeats the purpose of conventions",example:"❌ Container<ElementType>  ✅ Container&lt;E&gt;",impact:"Makes generic declarations verbose"},{title:"Ignoring Context",description:"Not using appropriate parameter for the context",example:"❌ List&lt;K&gt; for student list  ✅ List&lt;E&gt; or List&lt;T&gt;",impact:"Loss of semantic meaning"}],N=["Always use single uppercase letters","Follow Java Collections Framework conventions","Be consistent throughout your codebase","Use T for general types, E for collections","Use K, V together for key-value pairs","Document any deviation from conventions"];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 transition-colors duration-300",children:[e.jsx("style",{children:`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes subtlePulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.9; }
          }
          
          .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
          }
          
          .animate-subtle-pulse {
            animation: subtlePulse 3s ease-in-out infinite;
          }
          
          .hover-lift:hover {
            transform: translateY(-4px);
          }
        `}),e.jsxs("div",{className:"container mx-auto px-4 py-10 max-w-6xl",children:[e.jsxs("header",{className:"mb-12",ref:a=>d("header",a),children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:`w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center ${t?"":"animate-fade-in-up"}`,style:{animationDelay:"0.1s"},children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",children:"Type Parameters in Java Generics"}),e.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-300 text-lg leading-relaxed",children:"Master the naming conventions and best practices for generic type parameters"})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 mt-4",children:[e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm",children:"Convention"}),e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm",children:"Best Practices"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm",children:"Real Examples"}),e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-full text-sm",children:"Professional Tips"})]})]}),e.jsxs("section",{ref:a=>d("intro",a),className:m("mb-12 p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:shadow-2xl",(o.intro||t)&&"animate-fade-in-up"),style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center",children:e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})})}),"What are Type Parameters?"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Type parameters are ",e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"placeholders"})," for actual types that you specify when using generic classes, interfaces, or methods. They are defined within angle brackets ",e.jsx("code",{className:"px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded font-mono",children:"<>"})," and follow specific naming conventions that make code more readable and maintainable."]}),e.jsx("div",{className:"bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border-l-4 border-blue-500",children:e.jsxs("p",{className:"italic text-gray-600 dark:text-gray-300",children:[e.jsx("strong",{children:"Real-world analogy:"})," Think of type parameters like labeled shelves in Barrackpore's library - the label (T, E, K) tells librarians (Java compiler) exactly where to find and organize books (data types)."]})}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Just like Swadeep uses different colored markers for different subjects (blue for Math, red for Physics), type parameters help Java understand what kind of data it's working with at ",e.jsx("strong",{children:"compile time"}),", preventing type mismatches."]})]})]}),e.jsxs("section",{ref:a=>d("naming",a),className:"mb-12",children:[e.jsxs("h2",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center",children:e.jsx("svg",{className:"w-5 h-5 text-blue-600 dark:text-blue-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z",clipRule:"evenodd"})})}),"Standard Naming Conventions"]}),e.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:f.map((a,r)=>e.jsx("div",{ref:s=>d(`card-${r}`,s),className:m("bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border transition-all duration-500 hover-lift cursor-pointer",a.color==="blue"&&"border-blue-200 dark:border-blue-800 hover:border-blue-300",a.color==="green"&&"border-green-200 dark:border-green-800 hover:border-green-300",a.color==="yellow"&&"border-yellow-200 dark:border-yellow-800 hover:border-yellow-300",a.color==="purple"&&"border-purple-200 dark:border-purple-800 hover:border-purple-300",a.color==="red"&&"border-red-200 dark:border-red-800 hover:border-red-300",a.color==="indigo"&&"border-indigo-200 dark:border-indigo-800 hover:border-indigo-300",(o[`card-${r}`]||t)&&"animate-fade-in-up"),style:{animationDelay:`${.3+r*.1}s`},onMouseEnter:()=>b(a.letter),onMouseLeave:()=>b(null),children:e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0
                    ${a.color==="blue"?"bg-blue-100 dark:bg-blue-900":""}
                    ${a.color==="green"?"bg-green-100 dark:bg-green-900":""}
                    ${a.color==="yellow"?"bg-yellow-100 dark:bg-yellow-900":""}
                    ${a.color==="purple"?"bg-purple-100 dark:bg-purple-900":""}
                    ${a.color==="red"?"bg-red-100 dark:bg-red-900":""}
                    ${a.color==="indigo"?"bg-indigo-100 dark:bg-indigo-900":""}
                    ${v===a.letter?"scale-110":""}
                    transition-transform duration-300`,children:e.jsx("span",{className:`text-3xl font-bold
                      ${a.color==="blue"?"text-blue-600 dark:text-blue-300":""}
                      ${a.color==="green"?"text-green-600 dark:text-green-300":""}
                      ${a.color==="yellow"?"text-yellow-600 dark:text-yellow-300":""}
                      ${a.color==="purple"?"text-purple-600 dark:text-purple-300":""}
                      ${a.color==="red"?"text-red-600 dark:text-red-300":""}
                      ${a.color==="indigo"?"text-indigo-600 dark:text-indigo-300":""}`,children:a.letter})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-bold text-lg mb-1 text-gray-800 dark:text-gray-200",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.description}),e.jsx("div",{className:"text-xs font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded inline-block",children:a.example}),e.jsxs("p",{className:"text-xs text-gray-500 dark:text-gray-500 mt-3",children:[e.jsx("strong",{children:"Use:"})," ",a.useCase]})]})]})},a.letter))})]}),e.jsx("section",{ref:a=>d("examples",a),className:m("mb-12 space-y-8",(o.examples||t)&&"animate-fade-in-up"),style:{animationDelay:"0.4s"},children:e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6",children:"Practical Code Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-green-600 dark:text-green-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}),"Custom Generic Class with Multiple Parameters"]}),e.jsx(S,{code:`// Student record using multiple type parameters
public class StudentRecord<K, V, T> {
    private K rollNumber;      // K for Key
    private V studentName;     // V for Value
    private T marks;           // T for Type (could be Double, Integer)
    
    public StudentRecord(K roll, V name, T marks) {
        this.rollNumber = roll;
        this.studentName = name;
        this.marks = marks;
    }
    
    public K getRollNumber() { return rollNumber; }
    public V getStudentName() { return studentName; }
    public T getMarks() { return marks; }
}

// Usage in Shyamnagar College System
public class Main {
    public static void main(String[] args) {
        StudentRecord<Integer, String, Double> tuhina = 
            new StudentRecord<>(101, "Tuhina", 92.5);
        StudentRecord<String, String, Integer> abhronila = 
            new StudentRecord<>("CS101", "Abhronila", 95);
            
        System.out.println("Tuhina's marks: " + tuhina.getMarks());
        System.out.println("Abhronila's roll: " + abhronila.getRollNumber());
    }
}`,title:"StudentRecord.java",highlightLines:[1,2,3,4,7,13,14,15]})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z",clipRule:"evenodd"})}),"Collection Framework Examples"]}),e.jsx(S,{code:`import java.util.*;

public class ClassroomManager {
    // Using standard conventions consistently
    private List<String> studentNames = new ArrayList<>();     // E = String
    private Map<Integer, Double> studentMarks = new HashMap<>(); // K=Integer, V=Double
    private Set<String> uniqueSubjects = new HashSet<>();      // E = String
    
    // Generic method with T parameter
    public &lt;T&gt; void printAll(List&lt;T&gt; items) {
        for (T item : items) {
            System.out.println(item);
        }
    }
    
    // Generic method with multiple parameters
    public <K, V> void updateRecord(Map<K, V> records, K key, V value) {
        records.put(key, value);
    }
    
    public static void main(String[] args) {
        ClassroomManager manager = new ClassroomManager();
        
        // Adding student data
        manager.studentNames.add("Debangshu");
        manager.studentNames.add("Swadeep");
        manager.studentMarks.put(101, 88.5);
        manager.studentMarks.put(102, 92.0);
        manager.uniqueSubjects.add("Java");
        manager.uniqueSubjects.add("Data Structures");
        
        // Using generic methods
        manager.printAll(manager.studentNames);
        manager.updateRecord(manager.studentMarks, 103, 95.5);
    }
}`,title:"ClassroomManager.java",highlightLines:[5,6,7,11,16,20,21]})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z",clipRule:"evenodd"})}),"Generic Methods with Different Type Parameters"]}),e.jsx(S,{code:`// Generic methods with different type parameters
public class GenericExamples {
    
    // Method with T parameter
    public &lt;T&gt; void display(T element) {
        System.out.println("Element: " + element);
        System.out.println("Type: " + element.getClass().getName());
    }
    
    // Method with E parameter (for collections)
    public &lt;E&gt; void addToCollection(List&lt;E&gt; collection, E element) {
        collection.add(element);
        System.out.println("Added " + element + " to collection");
    }
    
    // Method with K and V parameters (for maps)
    public <K, V> void addToMap(Map<K, V> map, K key, V value) {
        map.put(key, value);
        System.out.println("Added key-value pair: " + key + "=" + value);
    }
    
    // Method with N parameter (for numbers)
    public <N extends Number> double calculateAverage(List&lt;N&gt; numbers) {
        double sum = 0.0;
        for (N num : numbers) {
            sum += num.doubleValue();
        }
        return sum / numbers.size();
    }
    
    // Method with R return type
    public <T, R> R processItem(T item, Function<T, R> processor) {
        return processor.apply(item);
    }
}`,title:"GenericExamples.java",highlightLines:[4,9,14,19,25]})]})]})]})}),e.jsxs("section",{ref:a=>d("visual",a),className:m("mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-lg",(o.visual||t)&&"animate-fade-in-up"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6",children:"How Type Parameters Work"}),e.jsx("div",{className:"relative",children:e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto",onMouseEnter:()=>b("visual"),onMouseLeave:()=>b(null),children:[e.jsx("rect",{x:"50",y:"50",width:"300",height:"100",rx:"15",fill:"white",stroke:"#3B82F6",strokeWidth:"2",className:"dark:fill-gray-800 transition-all duration-500"}),e.jsx("text",{x:"200",y:"90",textAnchor:"middle",className:"text-lg font-bold dark:fill-gray-200",fill:"#1F2937",fontSize:"20",fontWeight:"bold",children:"Generic Class Definition"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fill:"#4B5563",fontSize:"18",className:"dark:fill-gray-300",children:"public class Container<T>"}),e.jsxs("g",{children:[e.jsx("line",{x1:"370",y1:"100",x2:"430",y2:"100",stroke:"#3B82F6",strokeWidth:"3",strokeDasharray:"8,8",children:!t&&e.jsx("animate",{attributeName:"stroke-dashoffset",from:"16",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"430,100 440,95 440,105",fill:"#3B82F6"})]}),e.jsx("rect",{x:"450",y:"50",width:"300",height:"100",rx:"15",fill:"#FEF3C7",stroke:"#F59E0B",strokeWidth:"2",className:"dark:fill-yellow-900 transition-all duration-500",children:!t&&e.jsx("animate",{attributeName:"opacity",values:"1;0.9;1",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"600",y:"90",textAnchor:"middle",fill:"#92400E",fontSize:"20",fontWeight:"bold",className:"dark:fill-yellow-200",children:"Type Substitution"}),e.jsx("text",{x:"600",y:"125",textAnchor:"middle",fill:"#92400E",fontSize:"18",className:"dark:fill-yellow-300",children:"Container<String> container = new Container<>();"}),e.jsx("circle",{cx:"200",cy:"220",r:"70",fill:"#DBEAFE",stroke:"#3B82F6",strokeWidth:"3",className:"dark:fill-blue-900",children:!t&&e.jsx("animate",{attributeName:"r",values:"70;75;70",dur:"4s",repeatCount:"indefinite"})}),e.jsx("text",{x:"200",y:"220",textAnchor:"middle",fill:"#1E40AF",fontSize:"20",fontWeight:"bold",className:"dark:fill-blue-200",children:"T (Type Parameter)"}),e.jsxs("g",{children:[e.jsx("line",{x1:"200",y1:"290",x2:"200",y2:"330",stroke:"#3B82F6",strokeWidth:"2",children:!t&&e.jsx("animate",{attributeName:"stroke-dashoffset",from:"40",to:"0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"200,330 195,320 205,320",fill:"#3B82F6"})]}),[{x:150,y:380,text:"String",color:"#10B981"},{x:350,y:380,text:"Integer",color:"#6366F1"},{x:550,y:380,text:"Student",color:"#EC4899"}].map((a,r)=>e.jsxs("g",{children:[e.jsx("rect",{x:a.x-60,y:a.y-30,width:"120",height:"60",rx:"10",fill:a.color+"20",stroke:a.color,strokeWidth:"2",className:"transition-all duration-300 hover:stroke-width-3",children:!t&&e.jsx("animate",{attributeName:"y",values:`${a.y-30};${a.y-35};${a.y-30}`,dur:"2s",repeatCount:"indefinite",begin:`${r*.5}s`})}),e.jsx("text",{x:a.x,y:a.y+5,textAnchor:"middle",fill:a.color,fontSize:"18",fontWeight:"bold",className:"dark:fill-gray-200",children:a.text})]},a.text)),e.jsx("text",{x:"200",y:"40",textAnchor:"middle",fill:"#6B7280",fontSize:"16",fontWeight:"bold",className:"dark:fill-gray-400",children:"Compile Time"}),e.jsx("text",{x:"600",y:"40",textAnchor:"middle",fill:"#6B7280",fontSize:"16",fontWeight:"bold",className:"dark:fill-gray-400",children:"Runtime"})]})}),e.jsx("div",{className:"mt-8 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700",children:e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-300 italic",children:"Think of type parameters like labeled boxes in Ichapur's post office: The label (T) tells postal workers what kind of items (String, Integer) should go inside. During compilation, Java replaces T with actual types for type safety."})})]}),e.jsxs("section",{ref:a=>d("mistakes",a),className:m("mb-12",(o.mistakes||t)&&"animate-fade-in-up"),style:{animationDelay:"0.6s"},children:[e.jsxs("h2",{className:"text-2xl font-bold text-red-600 dark:text-red-400 mb-6 flex items-center gap-3",children:[e.jsx("svg",{className:"w-6 h-6",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),"Common Mistakes & Pitfalls"]}),e.jsx("div",{className:"grid md:grid-cols-2 gap-6",children:u.map((a,r)=>e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800",children:[e.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[e.jsx("div",{className:"w-8 h-8 bg-red-100 dark:bg-red-800 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 font-bold",children:"!"})}),e.jsx("h3",{className:"font-bold text-lg text-red-700 dark:text-red-300",children:a.title})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 mb-3",children:a.description}),e.jsx("div",{className:"font-mono text-sm bg-gray-900 text-gray-100 p-3 rounded-lg mb-3",children:a.example}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:[e.jsx("strong",{children:"Impact:"})," ",a.impact]})]},r))})]}),e.jsxs("section",{ref:a=>d("practices",a),className:m("mb-12",(o.practices||t)&&"animate-fade-in-up"),style:{animationDelay:"0.7s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-6",children:"Best Practices"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800",children:[e.jsxs("h3",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}),"Do This"]}),e.jsx("ul",{className:"space-y-3",children:N.map((a,r)=>e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:a})]},r))})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800",children:[e.jsxs("h3",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})}),"Avoid This"]}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Using lowercase letters (t, e, k, v)"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Mixing conventions in same project"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Creating overly complex generic hierarchies"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Ignoring IDE warnings about raw types"})]})]})]})]})]}),e.jsxs("section",{ref:a=>d("hint",a),className:m("mb-12 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800",(o.hint||t)&&"animate-fade-in-up"),style:{animationDelay:"0.8s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-purple-600 dark:text-purple-400 mb-6",children:"💭 Critical Thinking Zone"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:'"Why do you think Java uses single uppercase letters (T, E, K, V) instead of descriptive names for type parameters?"'}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:"Hint: Consider compilation speed, type erasure, and the trade-off between brevity and clarity."})})]}),e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsxs("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:['"Observe the Map interface method signatures. What makes ',e.jsx("code",{children:"put(K key, V value)"})," more readable than ",e.jsx("code",{children:"put(T key, T value)"}),'?"']}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:"Hint: Semantic meaning and self-documenting code."})})]}),e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:`"Try creating a generic class for Naihati College's library system. Which type parameters would you use for Book, Shelf, and LibraryCard?"`}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:["Hint: Consider ",e.jsx("code",{children:"Library<T>"}),", ",e.jsx("code",{children:"Shelf<E>"}),", ",e.jsx("code",{children:"Card<K, V>"})," based on context."]})})]})]})]}),e.jsxs("section",{ref:a=>d("checklist",a),className:m("mb-12 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700",(o.checklist||t)&&"animate-fade-in-up"),style:{animationDelay:"0.9s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6",children:"📋 Quick Reference Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:["Use T for general types","Use E for collection elements","Use K, V for key-value pairs","Use N for numeric types","Use R for return types","Always uppercase single letters","Follow Java Collections conventions","Be consistent in your codebase","Avoid non-standard names","Document deviations clearly","Respect established conventions","Test generic code thoroughly"].map((a,r)=>e.jsxs("div",{className:"flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 rounded-xl border border-blue-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-blue-600 dark:text-blue-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300 text-sm",children:a})]},r))})]}),e.jsx("section",{ref:a=>d("teacher",a),className:m("bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8 border border-amber-200 dark:border-amber-800 hover:shadow-2xl transition-all duration-500",(o.teacher||t)&&"animate-fade-in-up hover-lift"),style:{animationDelay:"1s"},children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-8",children:[e.jsxs("div",{className:"flex-shrink-0",children:[e.jsx("div",{className:"w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg",children:e.jsx("span",{className:"text-white text-3xl font-bold",children:"SH"})}),e.jsx("div",{className:"mt-4 space-y-2",children:e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"font-bold text-amber-800 dark:text-amber-300",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-amber-600 dark:text-amber-400",children:"27 Years Experience"})]})})]}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("h3",{className:"text-2xl font-bold text-amber-800 dark:text-amber-300",children:"Teacher's Note"}),e.jsx("div",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 text-sm font-bold rounded-full",children:"Professional Insight"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Remember:"})," Type parameter conventions are the unwritten rules of professional Java development. In my 27 years of teaching at colleges across Barrackpore and Shyamnagar, I've seen that students who master these conventions write code that's immediately understandable to any Java developer worldwide."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-xl p-5 border border-amber-200 dark:border-amber-700",children:[e.jsxs("h4",{className:"font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z",clipRule:"evenodd"})}),"Pro Tip for Students:"]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-300",children:[`When teaching at Naihati College, I use this simple rule: "If you're storing elements in a list, use `,e.jsx("code",{children:"E"}),". If you're mapping keys to values, use ",e.jsx("code",{children:"K, V"}),". For everything else, start with ",e.jsx("code",{children:"T"}),'." This mental model helps avoid confusion and makes your code self-documenting.']})]}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsxs("a",{href:"mailto:sukantahui@codernaccotax.co.in",className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-700 transition-colors duration-300 flex items-center gap-2",children:[e.jsxs("svg",{className:"w-4 h-4",fill:"currentColor",viewBox:"0 0 20 20",children:[e.jsx("path",{d:"M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"}),e.jsx("path",{d:"M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"})]}),"Email: sukantahui@codernaccotax.co.in"]}),e.jsxs("div",{className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg flex items-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{d:"M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"})}),"Mobile: 7003756860"]}),e.jsx("div",{className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg",children:"Skills: Java, RDBMS, Web Development"})]})]})]})]})})]})]})},_=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),C=({code:t="",highlightLines:l=[],title:v="Java Code (BlueJ)"})=>{const[b,o]=x.useState([]),[k,p]=x.useState(!1),[d,f]=x.useState(!1),u=x.useRef(null);x.useEffect(()=>{const i=(a=>{const r=["public","private","protected","class","interface","extends","implements","static","final","void","return","new","import","package","this","super","if","else","for","while","do","switch","case","break","continue","try","catch","finally","throw","throws","instanceof","synchronized","volatile","transient","native","strictfp","enum","assert","boolean","byte","char","short","int","long","float","double","null","true","false"];let s=a;return r.forEach(n=>{const c=new RegExp(`\\b${n}\\b`,"g");s=s.replace(c,`<span class="text-purple-400 font-semibold">${n}</span>`)}),s=s.replace(/"[^"]*"/g,'<span class="text-green-400">$&</span>'),s=s.replace(/\/\/.*$/gm,'<span class="text-gray-500 italic">$&</span>'),s=s.replace(/\/\*[\s\S]*?\*\//g,'<span class="text-gray-500 italic">$&</span>'),s=s.replace(/\b\d+\b/g,'<span class="text-yellow-400">$&</span>'),s=s.replace(/&lt;[^&]+&gt;/g,n=>n.replace(/(extends|super)/g,'<span class="text-blue-400 font-bold">$1</span>')),s=s.replace(/\b(Number|Comparable|Runnable|Thread)\b/g,'<span class="text-cyan-400">$&</span>'),s})(t.replace(/</g,"&lt;").replace(/>/g,"&gt;"));o(i.split(`
`))},[t]);function N(){navigator.clipboard.writeText(t),p(!0),setTimeout(()=>p(!1),1500)}async function w(){f(!0),await new Promise(j=>setTimeout(j,300));const h=document.createElement("canvas"),i=h.getContext("2d"),a=t.split(`
`),r=24,s=40,n=800,c=s*2+a.length*r+100;h.width=n,h.height=c,i.fillStyle="#0f172a",i.fillRect(0,0,n,c),i.fillStyle="#1e293b",i.fillRect(0,0,n,50),i.fillStyle="#38bdf8",i.font="bold 16px sans-serif",i.fillText(`☕ ${v}`,20,30),i.font="14px monospace",i.fillStyle="#e2e8f0",a.forEach((j,T)=>{i.fillText(j,s,s+70+T*r)}),i.fillStyle="#475569",i.font="12px sans-serif",i.fillText("Generated from Coder & AccoTax - Barrackpore",20,c-20);const y=document.createElement("a");y.download="java-code.png",y.href=h.toDataURL("image/png"),y.click(),setTimeout(()=>f(!1),2e3)}return e.jsxs("div",{ref:u,className:"my-6 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black border border-sky-500/20 shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all duration-500",children:[e.jsxs("div",{className:"flex items-center justify-between px-5 py-3 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700/50 text-sm font-semibold text-slate-300 tracking-wide",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors duration-300"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors duration-300"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors duration-300"})]}),e.jsxs("span",{className:"ml-3 text-sky-400 font-mono",children:["☕ ",v]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:N,className:"px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-slate-800 to-slate-700 hover:from-sky-600 hover:to-blue-600 transition-all duration-300 active:scale-95 flex items-center gap-2",children:k?e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),"Copied!"]}):e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"})}),"Copy Code"]})}),e.jsx("button",{onClick:w,className:"px-4 py-2 rounded-lg text-sm bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-600 hover:to-green-500 transition-all duration-300 active:scale-95 flex items-center gap-2",disabled:d,children:d?e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4 animate-spin",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"})}),"Generating..."]}):e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})}),"Save JPG"]})})]})]}),e.jsxs("div",{className:"flex text-sm leading-7 font-mono overflow-auto max-h-[500px]",children:[e.jsx("div",{className:"px-4 py-5 text-right select-none text-slate-600 border-r border-slate-800 bg-slate-950/80 sticky left-0",children:b.map((h,i)=>e.jsx("div",{className:"pr-2",children:i+1},i))}),e.jsx("div",{className:"flex-1 px-4 py-5 overflow-auto",children:e.jsx("pre",{className:"whitespace-pre",children:e.jsx("code",{children:b.map((h,i)=>e.jsx("div",{className:m("pl-3 transition-colors duration-200 hover:bg-slate-800/50 rounded",l.includes(i+1)&&"bg-yellow-400/10 border-l-2 border-yellow-400 pl-3 hover:bg-yellow-400/20"),dangerouslySetInnerHTML:{__html:h||"&nbsp;"}},i))})})})]}),d&&e.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-black/80 z-10",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse",children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})})}),e.jsx("p",{className:"text-white text-lg font-semibold",children:"Generating Image with QR Code..."}),e.jsx("p",{className:"text-slate-400 text-sm mt-2",children:"Download will start automatically"})]})})]})},A=()=>{const[t,l]=x.useState(!0),[v,b]=x.useState(null),[o,k]=x.useState({}),[p,d]=x.useState("upper"),f=x.useRef({});x.useEffect(()=>{if(typeof window>"u")return;const r=window.matchMedia("(prefers-reduced-motion: reduce)");l(r.matches);const s=c=>l(c.matches);r.addEventListener("change",s);const n=new IntersectionObserver(c=>{c.forEach(y=>{if(y.isIntersecting){const j=y.target.id;k(T=>({...T,[j]:!0}))}})},{threshold:.1,rootMargin:"0px 0px -100px 0px"});return Object.keys(f.current).forEach(c=>{f.current[c]&&n.observe(f.current[c])}),()=>{r.removeEventListener("change",s),n.disconnect()}},[]);const u=(r,s)=>{f.current[r]=s};return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 transition-colors duration-300",children:[e.jsx("style",{children:`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes highlightGlow {
            0%, 100% { box-shadow: 0 0 0px 0px rgba(59, 130, 246, 0); }
            50% { box-shadow: 0 0 20px 5px rgba(59, 130, 246, 0.3); }
          }
          
          .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
          }
          
          .animate-slide-in-left {
            animation: slideInLeft 0.6s ease-out forwards;
          }
          
          .hover-lift:hover {
            transform: translateY(-4px);
          }
          
          .highlight-glow {
            animation: highlightGlow 2s ease-in-out infinite;
          }
        `}),e.jsxs("div",{className:"container mx-auto px-4 py-10 max-w-6xl",children:[e.jsxs("header",{className:"mb-12",ref:r=>u("header",r),children:[e.jsxs("div",{className:"flex items-center gap-4 mb-6",children:[e.jsx("div",{className:`w-14 h-14 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center ${t?"":"animate-fade-in-up"}`,style:{animationDelay:"0.1s"},children:e.jsx("svg",{className:"w-8 h-8 text-white",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent",children:"Bounded Type Parameters in Java Generics"}),e.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-300 text-lg leading-relaxed",children:"Restricting type parameters with bounds for type safety and method access"})]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 mt-4",children:[e.jsx("span",{className:"px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm",children:"Type Safety"}),e.jsx("span",{className:"px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm",children:"Upper Bounds"}),e.jsx("span",{className:"px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm",children:"Method Access"}),e.jsx("span",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-full text-sm",children:"Real Examples"})]})]}),e.jsxs("section",{ref:r=>u("intro",r),className:m("mb-12 p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:shadow-2xl",(o.intro||t)&&"animate-fade-in-up"),style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-4 flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center",children:e.jsx("svg",{className:"w-5 h-5 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",clipRule:"evenodd"})})}),"What are Bounded Type Parameters?"]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Bounded type parameters ",e.jsx("strong",{className:"text-green-600 dark:text-green-400",children:"restrict"})," the types that can be used as type arguments in a generic class or method. They use the ",e.jsx("code",{className:"px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded font-mono",children:"extends"})," keyword to specify that a type parameter must be a subtype of some boundary class or interface."]}),e.jsx("div",{className:"bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg border-l-4 border-green-500",children:e.jsxs("p",{className:"italic text-gray-600 dark:text-gray-300",children:[e.jsx("strong",{children:"Real-world analogy:"})," Think of bounded type parameters like age restrictions in Barrackpore's public library - you can only borrow certain books (use certain methods) if you're above a certain age (meet the type bound). The ",e.jsx("code",{children:"extends"})," keyword acts as the librarian checking your ID."]})}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["In Java, when you declare ",e.jsx("code",{className:"px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded font-mono",children:"<T extends Number>"}),`, you're telling the compiler: "T can be any type, but it must be a subclass of Number." This allows you to safely call Number methods like `,e.jsx("code",{children:"doubleValue()"})," or ",e.jsx("code",{children:"intValue()"})," on instances of T."]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mt-6",children:[e.jsxs("div",{className:"p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"Why Use Bounds?"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"• Access specific methods safely"}),e.jsx("li",{children:"• Enforce type constraints at compile time"}),e.jsx("li",{children:"• Prevent invalid type arguments"}),e.jsx("li",{children:"• Enable polymorphic behavior"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-bold text-blue-700 dark:text-blue-300 mb-2",children:"Key Benefits"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"• Compile-time type checking"}),e.jsx("li",{children:"• Eliminates casting"}),e.jsx("li",{children:"• Improves code readability"}),e.jsx("li",{children:"• Enables method calls on generic types"})]})]}),e.jsxs("div",{className:"p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800",children:[e.jsx("h4",{className:"font-bold text-purple-700 dark:text-purple-300 mb-2",children:"Common Use Cases"}),e.jsxs("ul",{className:"text-sm text-gray-600 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"• Number operations (math utilities)"}),e.jsx("li",{children:"• Comparable types (sorting)"}),e.jsx("li",{children:"• Collection restrictions"}),e.jsx("li",{children:"• Framework constraints"})]})]})]})]})]}),e.jsxs("section",{ref:r=>u("bounds",r),className:"mb-12",children:[e.jsxs("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-6 flex items-center gap-3",children:[e.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 rounded-lg flex items-center justify-center",children:e.jsx("svg",{className:"w-5 h-5 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z",clipRule:"evenodd"})})}),"Types of Bounds"]}),e.jsxs("div",{className:"mb-8",children:[e.jsx("div",{className:"flex space-x-2 mb-6 overflow-x-auto",children:["upper","multiple","interface"].map(r=>e.jsxs("button",{onClick:()=>d(r),className:m("px-6 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap",p===r?"bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="upper"&&"Upper Bounds (T extends Class)",r==="multiple"&&"Multiple Bounds",r==="interface"&&"Interface Bounds"]},r))}),e.jsxs("div",{className:m("bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border transition-all duration-500",p==="upper"&&"border-green-200 dark:border-green-800",p==="multiple"&&"border-blue-200 dark:border-blue-800",p==="interface"&&"border-purple-200 dark:border-purple-800"),children:[p==="upper"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-green-600 dark:text-green-400",children:"Upper Bounds"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Specifies that T must be a ",e.jsx("strong",{children:"subtype"})," of a given class or interface. This is the most common type of bound."]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-4 rounded-lg",children:[e.jsxs("code",{className:"text-green-600 dark:text-green-300 font-mono",children:["public class Container<T extends Number> ","{"," ... ","}"]}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Accepts: Integer, Double, Float, Long, etc.",e.jsx("br",{}),"Rejects: String, Boolean, Object (unless they extend Number)"]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-300",children:[e.jsx("strong",{children:"Example:"})," In Shyamnagar's student database, we want a marks container that only accepts numeric types to calculate averages."]})]}),p==="multiple"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400",children:"Multiple Bounds"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Specifies that T must satisfy ",e.jsx("strong",{children:"multiple"})," constraints. Class must come first, then interfaces."]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-4 rounded-lg",children:[e.jsxs("code",{className:"text-blue-600 dark:text-blue-300 font-mono",children:["public class Container<T extends Number & Comparable<T>> ","{"," ... ","}"]}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Accepts types that: extend Number AND implement Comparable",e.jsx("br",{}),"Example: Integer, Double (both extend Number and implement Comparable)"]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-300",children:[e.jsx("strong",{children:"Example:"})," In Naihati College, we need student records that can be both stored as numbers and compared for ranking."]})]}),p==="interface"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400",children:"Interface Bounds"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Specifies that T must ",e.jsx("strong",{children:"implement"})," a given interface. Uses ",e.jsx("code",{children:"extends"})," keyword even for interfaces."]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-900 p-4 rounded-lg",children:[e.jsxs("code",{className:"text-purple-600 dark:text-purple-300 font-mono",children:["public class Container<T extends Comparable<T>> ","{"," ... ","}"]}),e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400 mt-2",children:["Accepts: Integer, String, Date (all implement Comparable)",e.jsx("br",{}),"Rejects: types that don't implement Comparable"]})]}),e.jsxs("div",{className:"text-sm text-gray-600 dark:text-gray-300",children:[e.jsx("strong",{children:"Example:"})," In Barrackpore's library system, we want items that can be compared for sorting (books by title, students by name)."]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg",children:[e.jsx("h3",{className:"text-lg font-bold text-gray-700 dark:text-gray-300 mb-4",children:"Type Hierarchy with Bounds"}),e.jsxs("svg",{viewBox:"0 0 800 400",className:"w-full h-auto",onMouseEnter:()=>b("hierarchy"),onMouseLeave:()=>b(null),children:[e.jsx("rect",{x:"350",y:"50",width:"200",height:"80",rx:"10",fill:"#DBEAFE",stroke:"#3B82F6",strokeWidth:"3",className:"dark:fill-blue-900 transition-all duration-500"}),e.jsx("text",{x:"450",y:"95",textAnchor:"middle",fill:"#1E40AF",fontSize:"20",fontWeight:"bold",className:"dark:fill-blue-200",children:"Number"}),e.jsxs("g",{children:[e.jsx("line",{x1:"450",y1:"130",x2:"450",y2:"180",stroke:"#3B82F6",strokeWidth:"2",children:!t&&e.jsx("animate",{attributeName:"stroke-dashoffset",from:"50",to:"0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"450,180 445,170 455,170",fill:"#3B82F6"})]}),e.jsx("rect",{x:"320",y:"185",width:"260",height:"50",rx:"8",fill:"#FEF3C7",stroke:"#F59E0B",strokeWidth:"2",className:"dark:fill-yellow-900",children:!t&&e.jsx("animate",{attributeName:"opacity",values:"1;0.9;1",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"450",y:"218",textAnchor:"middle",fill:"#92400E",fontSize:"18",fontWeight:"bold",className:"dark:fill-yellow-200",children:"<T extends Number>"}),e.jsxs("g",{children:[e.jsx("line",{x1:"450",y1:"235",x2:"450",y2:"280",stroke:"#3B82F6",strokeWidth:"2",children:!t&&e.jsx("animate",{attributeName:"stroke-dashoffset",from:"45",to:"0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("polygon",{points:"450,280 445,270 455,270",fill:"#3B82F6"})]}),e.jsx("g",{children:[{x:150,y:320,text:"Integer",color:"#10B981"},{x:350,y:320,text:"Double",color:"#6366F1"},{x:550,y:320,text:"Float",color:"#EC4899"},{x:750,y:320,text:"Long",color:"#F59E0B"}].map((r,s)=>e.jsxs("g",{children:[e.jsx("rect",{x:r.x-50,y:r.y-30,width:"100",height:"60",rx:"10",fill:r.color+"30",stroke:r.color,strokeWidth:"2",className:"transition-all duration-300 hover:stroke-width-3",children:!t&&e.jsx("animate",{attributeName:"y",values:`${r.y-30};${r.y-35};${r.y-30}`,dur:"2s",repeatCount:"indefinite",begin:`${s*.3}s`})}),e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",fill:r.color,fontSize:"18",fontWeight:"bold",className:"dark:fill-gray-200",children:r.text}),e.jsx("circle",{cx:r.x-30,cy:r.y-10,r:"8",fill:"#10B981",children:!t&&e.jsx("animate",{attributeName:"r",values:"8;10;8",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:r.x-30,y:r.y-7,textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"✓"})]},r.text))}),e.jsx("g",{children:[{x:150,y:420,text:"String",color:"#DC2626"},{x:350,y:420,text:"Boolean",color:"#DC2626"},{x:550,y:420,text:"Object",color:"#DC2626"}].map((r,s)=>e.jsxs("g",{children:[e.jsx("rect",{x:r.x-50,y:r.y-30,width:"100",height:"60",rx:"10",fill:"#FEE2E2",stroke:"#DC2626",strokeWidth:"2",strokeDasharray:"5,5",className:"dark:fill-red-900/30",children:!t&&e.jsx("animate",{attributeName:"opacity",values:"0.5;0.8;0.5",dur:"2s",repeatCount:"indefinite",begin:`${s*.4}s`})}),e.jsx("text",{x:r.x,y:r.y+5,textAnchor:"middle",fill:"#DC2626",fontSize:"18",fontWeight:"bold",className:"dark:fill-red-300",children:r.text}),e.jsx("circle",{cx:r.x-30,cy:r.y-10,r:"8",fill:"#DC2626",children:!t&&e.jsx("animate",{attributeName:"r",values:"8;9;8",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:r.x-30,y:r.y-7,textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"✗"})]},r.text))}),e.jsx("text",{x:"450",y:"40",textAnchor:"middle",fill:"#6B7280",fontSize:"16",fontWeight:"bold",className:"dark:fill-gray-400",children:"Bound Definition"}),e.jsx("text",{x:"450",y:"305",textAnchor:"middle",fill:"#6B7280",fontSize:"16",fontWeight:"bold",className:"dark:fill-gray-400",children:"Allowed Types"}),e.jsx("text",{x:"450",y:"405",textAnchor:"middle",fill:"#6B7280",fontSize:"16",fontWeight:"bold",className:"dark:fill-gray-400",children:"Rejected Types"})]}),e.jsx("p",{className:"mt-6 text-center text-gray-600 dark:text-gray-300 italic",children:"Just like a librarian in Ichapur only allows certain age groups for different book sections, bounded type parameters restrict which types can be used, ensuring type safety at compile time."})]})]}),e.jsx("section",{ref:r=>u("examples",r),className:m("mb-12 space-y-8",(o.examples||t)&&"animate-fade-in-up"),style:{animationDelay:"0.4s"},children:e.jsxs("div",{children:[e.jsx("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-6",children:"Practical Code Examples"}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-green-600 dark:text-green-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}),"Upper Bounded Class Example"]}),e.jsx(C,{code:`// Upper Bounded Type Parameter
public class NumberContainer<T extends Number> {
    private T number;
    
    public NumberContainer(T number) {
        this.number = number;
    }
    
    // Can safely call Number methods
    public double getDoubleValue() {
        return number.doubleValue();
    }
    
    public int getIntValue() {
        return number.intValue();
    }
}

// Usage in Shyamnagar Student Marks System
public class Main {
    public static void main(String[] args) {
        // ✅ Allowed - Integer extends Number
        NumberContainer<Integer> intBox = new NumberContainer<>(95);
        System.out.println("Marks: " + intBox.getDoubleValue());
        
        // ✅ Allowed - Double extends Number
        NumberContainer<Double> doubleBox = new NumberContainer<>(92.5);
        System.out.println("Percentage: " + doubleBox.getDoubleValue());
        
        // ❌ Compilation Error - String does NOT extend Number
        // NumberContainer<String> stringBox = new NumberContainer<>("Tuhina");
    }
}`,title:"NumberContainer.java",highlightLines:[2,4,11,12,17,20,26]})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z",clipRule:"evenodd"})}),"Multiple Bounds Example"]}),e.jsx(C,{code:`// Multiple Bounds with Interfaces
public class ComparableContainer<T extends Number & Comparable&lt;T&gt;> {
    private T value1;
    private T value2;
    
    public ComparableContainer(T value1, T value2) {
        this.value1 = value1;
        this.value2 = value2;
    }
    
    // Can use both Number and Comparable methods
    public T getMax() {
        return value1.compareTo(value2) >= 0 ? value1 : value2;
    }
    
    public double getSum() {
        return value1.doubleValue() + value2.doubleValue();
    }
}

// Real-world: Barrackpore Student Comparison System
public class StudentMarks {
    public static void main(String[] args) {
        // ✅ Allowed - Integer extends Number AND implements Comparable
        ComparableContainer<Integer> marks1 = new ComparableContainer<>(88, 95);
        System.out.println("Higher marks: " + marks1.getMax());
        
        // ✅ Allowed - Double extends Number AND implements Comparable
        ComparableContainer<Double> marks2 = new ComparableContainer<>(92.5, 89.0);
        System.out.println("Total marks: " + marks2.getSum());
        
        // Real scenario - Finding topper between Swadeep and Abhronila
        ComparableContainer<Double> swadeep = new ComparableContainer<>(92.5, 88.0);
        ComparableContainer<Double> abhronila = new ComparableContainer<>(95.0, 92.0);
        
        System.out.println("Swadeep's best: " + swadeep.getMax());
        System.out.println("Abhronila's total: " + abhronila.getSum());
    }
}`,title:"ComparableContainer.java",highlightLines:[2,3,4,11,12,20,21,28,29]})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z",clipRule:"evenodd"})}),"Interface Bound Example"]}),e.jsx(C,{code:`// Interface as Bound
public class PrintableContainer<T extends Printable> {
    private T item;
    
    public PrintableContainer(T item) {
        this.item = item;
    }
    
    public void printDetails() {
        item.print();  // Can safely call print() method
    }
}

// Interface definition
interface Printable {
    void print();
}

// Concrete implementations
class Student implements Printable {
    private String name;
    private int marks;
    
    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }
    
    @Override
    public void print() {
        System.out.println("Student: " + name + ", Marks: " + marks);
    }
}

class Book implements Printable {
    private String title;
    private String author;
    
    public Book(String title, String author) {
        this.title = title;
        this.author = author;
    }
    
    @Override
    public void print() {
        System.out.println("Book: " + title + " by " + author);
    }
}

// Usage in Naihati College Library
public class LibrarySystem {
    public static void main(String[] args) {
        PrintableContainer<Student> studentRecord = 
            new PrintableContainer<>(new Student("Debangshu", 91));
        studentRecord.printDetails();
        
        PrintableContainer<Book> bookRecord = 
            new PrintableContainer<>(new Book("Java Generics", "S. Hui"));
        bookRecord.printDetails();
    }
}`,title:"PrintableContainer.java",highlightLines:[2,4,8,13,18,19,31,32,37,38]})]}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z",clipRule:"evenodd"})}),"Bounded Type Methods"]}),e.jsx(C,{code:`// Bounded Type Parameters in Generic Methods
public class StatisticsCalculator {
    
    // Method with upper bound
    public static <T extends Number> double calculateAverage(T[] numbers) {
        double sum = 0.0;
        for (T num : numbers) {
            sum += num.doubleValue();  // Safe because T extends Number
        }
        return sum / numbers.length;
    }
    
    // Method with multiple bounds
    public static <T extends Comparable&lt;T&gt; & Number> T findMax(T[] array) {
        if (array == null || array.length == 0) return null;
        
        T max = array[0];
        for (T item : array) {
            if (item.compareTo(max) > 0) {
                max = item;
            }
        }
        return max;
    }
    
    // Real-world: Ichapur School Marks Analysis
    public static void main(String[] args) {
        // Student marks analysis
        Integer[] marks = {88, 92, 85, 95, 90};
        Double[] percentages = {92.5, 88.0, 95.5, 91.0, 89.5};
        
        System.out.println("Average marks: " + calculateAverage(marks));
        System.out.println("Highest percentage: " + findMax(percentages));
        
        // Can also use with custom Number types
        Long[] attendance = {95L, 88L, 92L, 90L, 87L};
        System.out.println("Max attendance: " + findMax(attendance));
        
        // ❌ Won't compile - String doesn't extend Number
        // String[] names = {"Swadeep", "Tuhina"};
        // calculateAverage(names);  // Compilation Error
    }
}`,title:"StatisticsCalculator.java",highlightLines:[4,5,11,12,13,22,23,29,30]})]})]})]})}),e.jsxs("section",{ref:r=>u("mistakes",r),className:m("mb-12",(o.mistakes||t)&&"animate-fade-in-up"),style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-2xl font-bold text-red-600 dark:text-red-400 mb-6 flex items-center gap-3",children:[e.jsx("svg",{className:"w-6 h-6",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",clipRule:"evenodd"})}),"Common Mistakes & Pitfalls"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800",children:[e.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[e.jsx("div",{className:"w-8 h-8 bg-red-100 dark:bg-red-800 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-red-600 dark:text-red-300 font-bold",children:"1"})}),e.jsx("h3",{className:"font-bold text-lg text-red-700 dark:text-red-300",children:'Using "implements" instead of "extends"'})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-300 mb-3",children:["For interfaces, you still use the ",e.jsx("code",{children:"extends"})," keyword, not ",e.jsx("code",{children:"implements"}),"."]}),e.jsxs("div",{className:"font-mono text-sm bg-gray-900 text-gray-100 p-3 rounded-lg",children:["❌ <T implements Comparable>",e.jsx("br",{}),"✅ <T extends Comparable>"]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800",children:[e.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[e.jsx("div",{className:"w-8 h-8 bg-yellow-100 dark:bg-yellow-800 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-yellow-600 dark:text-yellow-300 font-bold",children:"2"})}),e.jsx("h3",{className:"font-bold text-lg text-yellow-700 dark:text-yellow-300",children:"Wrong order in multiple bounds"})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 mb-3",children:"Class must come first, then interfaces. You can have only one class bound."}),e.jsxs("div",{className:"font-mono text-sm bg-gray-900 text-gray-100 p-3 rounded-lg",children:["❌ <T extends Runnable & String>",e.jsx("br",{}),"✅ <T extends String & Runnable>"]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-6 border border-orange-200 dark:border-orange-800",children:[e.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[e.jsx("div",{className:"w-8 h-8 bg-orange-100 dark:bg-orange-800 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-orange-600 dark:text-orange-300 font-bold",children:"3"})}),e.jsx("h3",{className:"font-bold text-lg text-orange-700 dark:text-orange-300",children:"Using primitive types with bounds"})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 mb-3",children:"Bounds only work with reference types. Use wrapper classes instead of primitives."}),e.jsxs("div",{className:"font-mono text-sm bg-gray-900 text-gray-100 p-3 rounded-lg",children:["❌ process(10)  // primitive int",e.jsx("br",{}),"✅ process(new Integer(10))  // wrapper"]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 rounded-xl p-6 border border-pink-200 dark:border-pink-800",children:[e.jsxs("div",{className:"flex items-start gap-3 mb-3",children:[e.jsx("div",{className:"w-8 h-8 bg-pink-100 dark:bg-pink-800 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("span",{className:"text-pink-600 dark:text-pink-300 font-bold",children:"4"})}),e.jsx("h3",{className:"font-bold text-lg text-pink-700 dark:text-pink-300",children:"Overly restrictive bounds"})]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300 mb-3",children:"Too many bounds make the class unusable. Keep bounds minimal and meaningful."}),e.jsxs("div",{className:"font-mono text-sm bg-gray-900 text-gray-100 p-3 rounded-lg",children:["❌ <T extends A & B & C & D>",e.jsx("br",{}),"✅ <T extends A & B>  // Keep it simple"]})]})]}),e.jsxs("div",{className:"mt-6",children:[e.jsx("h3",{className:"text-lg font-bold text-red-600 dark:text-red-400 mb-4",children:"Complete Mistake Example"}),e.jsx(C,{code:`// ❌ COMMON MISTAKES - Bounded Type Parameters

// Mistake 1: Wrong bound syntax
public class WrongSyntax1<T implements Comparable&lt;T&gt;> {  // ❌ WRONG
    // Should use 'extends' for interfaces too
}

// ✅ CORRECT
public class CorrectSyntax1<T extends Comparable&lt;T&gt;> {  // ✅ CORRECT
    // This is the right way
}

// Mistake 2: Using class after interface in multiple bounds
public class WrongSyntax2<T extends Runnable & String> {  // ❌ WRONG
    // Class must come first, then interfaces
}

// ✅ CORRECT
public class CorrectSyntax2<T extends String & Runnable> {  // ✅ CORRECT (if String was not final)
    // Actually, String is final, so this wouldn't work anyway
}

// Mistake 3: Real example - trying to use bounds with primitive types
public class Mistake3 {
    public static <T extends Number> void process(T num) {
        // Code here
    }
    
    public static void main(String[] args) {
        process(10);     // ❌ Wrong - primitive int
        process(new Integer(10));  // ✅ Correct - wrapper class
    }
}

// Mistake 4: Overly restrictive bounds
public class Library<T extends Book & Printable & Comparable&lt;T&gt; & Cloneable> {
    // ❌ Too many bounds - makes class hard to use
    // Very few types will satisfy all these constraints
}

// ✅ Better approach
public class Library<T extends Book & Printable> {
    // Reasonable constraints that many classes can satisfy
}`,title:"CommonMistakes.java",highlightLines:[3,8,13,19,25,27,30,35]})]})]}),e.jsxs("section",{ref:r=>u("practices",r),className:m("mb-12",(o.practices||t)&&"animate-fade-in-up"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-6",children:"Best Practices & Professional Tips"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800",children:[e.jsxs("h3",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})}),"Do This"]}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use bounds when you need to call specific methods"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Start with the least restrictive bound needed"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Use wildcards for maximum flexibility in APIs"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Document why bounds are needed in complex cases"})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800",children:[e.jsxs("h3",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})}),"Avoid This"]}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:'Adding bounds "just in case" - be intentional'})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Using final classes as bounds (they have no subclasses)"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Creating overly complex inheritance chains"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1",children:e.jsx("svg",{className:"w-3 h-3 text-red-600 dark:text-red-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"Forgetting about autoboxing with primitive wrappers"})]})]})]})]}),e.jsxs("div",{className:"mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800",children:[e.jsxs("h3",{className:"text-lg font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z",clipRule:"evenodd"})}),"Professional Tips from Industry"]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-green-600 dark:text-green-400 mb-2",children:"Performance Tip"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"Use bounded type parameters instead of casting. The compiler can optimize bounded types better than runtime casts."})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-purple-600 dark:text-purple-400 mb-2",children:"API Design"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"When designing libraries, prefer wildcards over bounded parameters for method parameters to increase flexibility."})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-amber-600 dark:text-amber-400 mb-2",children:"Debugging"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:'If you get "incompatible types" errors, check your bounds. They might be too restrictive or in wrong order.'})]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg",children:[e.jsx("h4",{className:"font-bold text-red-600 dark:text-red-400 mb-2",children:"Testing"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-300",children:"Always test with boundary cases: types that just meet the bound and types that should fail compilation."})]})]})]})]}),e.jsxs("section",{ref:r=>u("hint",r),className:m("mb-12 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800",(o.hint||t)&&"animate-fade-in-up"),style:{animationDelay:"0.7s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-purple-600 dark:text-purple-400 mb-6",children:"💭 Critical Thinking Zone"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:`"Why does Java use 'extends' for both classes and interfaces in bounds, instead of 'implements' for interfaces?"`}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:"Hint: Think about type theory, PECS (Producer Extends Consumer Super), and consistency in the type system."})})]}),e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsx("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:`"Design a generic class for Barrackpore College's student ranking system. What bounds would you use and why?"`}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsxs("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:["Hint: Consider ",e.jsx("code",{children:"Comparable"})," for ranking, ",e.jsx("code",{children:"Number"})," for marks, and maybe custom interfaces."]})})]}),e.jsxs("div",{className:"bg-white/60 dark:bg-gray-800/60 rounded-xl p-5 border border-purple-100 dark:border-purple-800",children:[e.jsxs("p",{className:"italic text-gray-700 dark:text-gray-300 mb-3",children:['"What happens if you try to use a bounded type parameter with a wildcard? Try: ',e.jsx("code",{children:"List<? extends Number>"}),'"']}),e.jsx("div",{className:"pl-4 border-l-2 border-purple-300 dark:border-purple-600",children:e.jsx("p",{className:"text-sm text-gray-500 dark:text-gray-400",children:"Hint: Wildcards provide flexibility but have restrictions on what you can add to the collection."})})]})]})]}),e.jsxs("section",{ref:r=>u("checklist",r),className:m("mb-12 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700",(o.checklist||t)&&"animate-fade-in-up"),style:{animationDelay:"0.8s"},children:[e.jsx("h2",{className:"text-2xl font-bold text-green-600 dark:text-green-400 mb-6",children:"📋 Quick Reference Checklist"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:["Use extends for both classes and interfaces","Class first, then interfaces in multiple bounds","Only one class allowed in bounds","Use wildcards for method parameters when possible","Bounds enable method calls on generic types","Compile-time type safety with bounds","Avoid overly restrictive bounds","Use wrapper classes, not primitives","Document bounds purpose in complex code","Test with boundary cases","Consider performance implications","Follow PECS principle in collections"].map((r,s)=>e.jsxs("div",{className:"flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800 rounded-xl border border-green-100 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600 transition-all duration-300",children:[e.jsx("div",{className:"w-6 h-6 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0",children:e.jsx("svg",{className:"w-3 h-3 text-green-600 dark:text-green-300",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",clipRule:"evenodd"})})}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300 text-sm",children:r})]},s))})]}),e.jsx("section",{ref:r=>u("teacher",r),className:m("bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-8 border border-amber-200 dark:border-amber-800 hover:shadow-2xl transition-all duration-500",(o.teacher||t)&&"animate-fade-in-up hover-lift"),style:{animationDelay:"0.9s"},children:e.jsxs("div",{className:"flex flex-col md:flex-row gap-8",children:[e.jsxs("div",{className:"flex-shrink-0",children:[e.jsx("div",{className:"w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg",children:e.jsx("span",{className:"text-white text-3xl font-bold",children:"SH"})}),e.jsx("div",{className:"mt-4 space-y-2",children:e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"font-bold text-amber-800 dark:text-amber-300",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-amber-600 dark:text-amber-400",children:"27 Years Experience"})]})})]}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx("h3",{className:"text-2xl font-bold text-amber-800 dark:text-amber-300",children:"Teacher's Note"}),e.jsx("div",{className:"px-3 py-1 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 text-sm font-bold rounded-full",children:"Professional Insight"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{children:"Remember:"})," Bounded type parameters are like setting rules for a game. In my 27 years teaching at Naihati College, I've seen students struggle when they add too many rules (bounds) or the wrong rules. Start simple: only add bounds when you absolutely need to call specific methods on the generic type."]}),e.jsxs("div",{className:"bg-white/50 dark:bg-gray-800/50 rounded-xl p-5 border border-amber-200 dark:border-amber-700",children:[e.jsxs("h4",{className:"font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2",children:[e.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{fillRule:"evenodd",d:"M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z",clipRule:"evenodd"})}),"Pro Tip for Students:"]}),e.jsx("p",{className:"text-gray-600 dark:text-gray-300",children:`When teaching at Shyamnagar College, I use this analogy: "Bounds are like ID checks at Barrackpore's library - they ensure only qualified types (students with library cards) can access certain methods (borrow certain books). Don't make the ID check too strict, or no one will get in!"`})]}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsxs("a",{href:"mailto:sukantahui@codernaccotax.co.in",className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-700 transition-colors duration-300 flex items-center gap-2",children:[e.jsxs("svg",{className:"w-4 h-4",fill:"currentColor",viewBox:"0 0 20 20",children:[e.jsx("path",{d:"M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"}),e.jsx("path",{d:"M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"})]}),"Email: sukantahui@codernaccotax.co.in"]}),e.jsxs("div",{className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg flex items-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"currentColor",viewBox:"0 0 20 20",children:e.jsx("path",{d:"M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"})}),"Mobile: 7003756860"]}),e.jsx("div",{className:"px-4 py-2 bg-amber-100 dark:bg-amber-800 text-amber-800 dark:text-amber-200 rounded-lg",children:"Skills: Java, RDBMS, Web Development"})]})]})]})]})})]})]})},P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));function U(){return e.jsxs("div",{className:"p-6",children:[e.jsx("h1",{className:"text-2xl font-bold mb-4",children:"Java Examples"}),e.jsx(B,{fileModule:M,title:"Main.java",highlightLines:[]})]})}const G=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{W as T,z as a,_ as b,P as c,G as d};
