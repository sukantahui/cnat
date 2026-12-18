import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{T as l,F as c}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const d=`// DynamicMethodDispatchDemo.java\r
class Animal {\r
    void sound() {\r
        System.out.println("Animal makes a sound");\r
    }\r
}\r
\r
class Dog extends Animal {\r
    @Override\r
    void sound() {\r
        System.out.println("Dog barks: Woof Woof!");\r
    }\r
}\r
\r
class Cat extends Animal {\r
    @Override\r
    void sound() {\r
        System.out.println("Cat meows: Meow Meow!");\r
    }\r
}\r
\r
public class DynamicMethodDispatchDemo {\r
    public static void main(String[] args) {\r
        Animal myAnimal;   // reference of type Animal\r
        \r
        myAnimal = new Dog();\r
        myAnimal.sound();  // Output: Dog barks: Woof Woof!\r
        \r
        myAnimal = new Cat();\r
        myAnimal.sound();  // Output: Cat meows: Meow Meow!\r
        \r
        // Real-world: Swadeep uses a single reference to handle different animals\r
    }\r
}`,h=`// UpcastingDemo.java\r
class Teacher {\r
    void introduce() {\r
        System.out.println("I am a teacher");\r
    }\r
}\r
\r
class MathTeacher extends Teacher {\r
    @Override\r
    void introduce() {\r
        System.out.println("I am a Math teacher, I love numbers");\r
    }\r
    \r
    void teachAlgebra() {\r
        System.out.println("Teaching algebra...");\r
    }\r
}\r
\r
public class UpcastingDemo {\r
    public static void main(String[] args) {\r
        // Upcasting: subclass object assigned to superclass reference\r
        Teacher t = new MathTeacher();   // implicit upcasting\r
        t.introduce();   // dynamic dispatch calls MathTeacher's introduce()\r
        \r
        // t.teachAlgebra(); // ERROR! Reference type Teacher doesn't know teachAlgebra()\r
        \r
        // But the object is still a MathTeacher – dynamic dispatch works for overridden methods only.\r
        \r
        // Downcasting (with care)\r
        if (t instanceof MathTeacher) {\r
            MathTeacher mt = (MathTeacher) t;\r
            mt.teachAlgebra(); // Now it's safe\r
        }\r
    }\r
}`,m=`// RuntimePolymorphismDemo.java\r
// Demonstrating runtime polymorphism with an array of superclass references\r
class Student {\r
    void study() {\r
        System.out.println("Student studies general subjects");\r
    }\r
}\r
\r
class ArtStudent extends Student {\r
    @Override\r
    void study() {\r
        System.out.println("ArtStudent paints and draws");\r
    }\r
}\r
\r
class ScienceStudent extends Student {\r
    @Override\r
    void study() {\r
        System.out.println("ScienceStudent does experiments");\r
    }\r
}\r
\r
class CommerceStudent extends Student {\r
    @Override\r
    void study() {\r
        System.out.println("CommerceStudent learns accounting");\r
    }\r
}\r
\r
public class RuntimePolymorphismDemo {\r
    public static void main(String[] args) {\r
        // Array of superclass references\r
        Student[] students = {\r
            new ArtStudent(),\r
            new ScienceStudent(),\r
            new CommerceStudent(),\r
            new Student()\r
        };\r
        \r
        // Dynamic dispatch in a loop – each object's own study() is called\r
        for (Student s : students) {\r
            s.study();   // Which version runs? Depends on actual object type!\r
        }\r
        \r
        // Output:\r
        // ArtStudent paints and draws\r
        // ScienceStudent does experiments\r
        // CommerceStudent learns accounting\r
        // Student studies general subjects\r
        \r
        // Real-world: Tuhina's school can manage all students uniformly\r
        // while each behaves according to their specialization.\r
    }\r
}`,p=[{question:"What is dynamic method dispatch in Java?",shortAnswer:"Runtime mechanism where an overridden method is called based on the actual object type, not the reference type.",explanation:"It's also known as runtime polymorphism. The JVM decides at runtime which method implementation to execute when a superclass reference points to a subclass object.",hint:"Think of a remote control (reference) operating different devices (actual objects).",level:"basic",codeExample:"Animal a = new Dog(); a.sound(); // Dog's sound() runs"},{question:"What is the difference between compile-time polymorphism and runtime polymorphism?",shortAnswer:"Compile-time (method overloading) is resolved at compile time; runtime (method overriding & dynamic dispatch) is resolved at runtime.",explanation:"Overloaded methods are chosen based on reference type and arguments; overridden methods are chosen based on actual object type.",hint:"Overloading = same name different parameters; Overriding = same signature in subclass.",level:"intermediate",codeExample:`// Overloading: compile-time
void print(int a) {}
void print(String s) {}
// Overriding: runtime
class Parent { void show() {} }
class Child extends Parent { void show() {} }`},{question:"Can static methods be dynamically dispatched?",shortAnswer:"No. Static methods are resolved at compile time based on the reference type, not the actual object.",explanation:"Static methods belong to the class, not instances. So even if you use a subclass reference, the parent's static method runs if called via superclass reference.",hint:"Try calling a static method using a superclass reference pointing to a subclass object – you'll see the parent's version.",level:"basic",codeExample:`class Parent { static void test() { System.out.println("Parent"); } }
class Child extends Parent { static void test() { System.out.println("Child"); } }
Parent p = new Child(); p.test(); // prints Parent`},{question:"What is upcasting?",shortAnswer:"Assigning a subclass object to a superclass reference variable.",explanation:"Upcasting is always safe and implicit. It allows dynamic dispatch to work.",hint:"Upcasting = going up the inheritance hierarchy.",level:"basic",codeExample:"Dog d = new Dog(); Animal a = d; // upcasting"},{question:"What is downcasting? Why is it risky?",shortAnswer:"Assigning a superclass reference back to a subclass reference. Risky because it can throw ClassCastException if the actual object is not of that subclass.",explanation:"Downcasting requires explicit casting and should be preceded by instanceof check.",hint:"Only downcast if you are sure of the actual object type.",level:"intermediate",codeExample:`Animal a = new Dog(); Dog d = (Dog) a; // safe
Cat c = (Cat) a; // ClassCastException`},{question:`What will be the output? class A { void m() { System.out.print("A"); } }
class B extends A { void m() { System.out.print("B"); } }
public class Test { public static void main(String[] args) { A a = new B(); a.m(); } }`,shortAnswer:"B",explanation:"Dynamic dispatch calls B's m() because the actual object is B.",hint:"Reference type is A, but object is B.",level:"basic",codeExample:"Output: B"},{question:"What is the role of the JVM in dynamic method dispatch?",shortAnswer:"The JVM uses the actual object's class to look up the method at runtime via the virtual method table (vtable).",explanation:"Each class has a vtable mapping method signatures to actual code. The JVM follows the vtable of the runtime object.",hint:"Behind the scenes, each object carries a pointer to its class's method table.",level:"advanced",codeExample:"No code, but think of method lookup as a table lookup."},{question:"Can we achieve dynamic dispatch with fields (instance variables)?",shortAnswer:"No. Fields are not polymorphic – they are accessed based on reference type, not actual object type.",explanation:"Only methods are subject to dynamic dispatch. Field access is resolved at compile time.",hint:"Try accessing a field through a superclass reference – you'll get the superclass field value, even if subclass hides it.",level:"intermediate",codeExample:`class Parent { int x = 10; }
class Child extends Parent { int x = 20; }
Parent p = new Child(); System.out.println(p.x); // prints 10`},{question:"What is the difference between method hiding and method overriding?",shortAnswer:"Static methods are hidden (compile-time), instance methods are overridden (runtime).",explanation:"Hiding occurs with static methods – which method runs depends on reference type. Overriding is dynamic dispatch.",hint:"Static methods belong to class, not object.",level:"advanced",codeExample:`class Parent { static void show() { System.out.println("Parent"); } }
class Child extends Parent { static void show() { System.out.println("Child"); } }
Parent p = new Child(); p.show(); // Parent (hiding)
// vs instance method overriding`},{question:"Why can't private methods be overridden?",shortAnswer:"Private methods are not visible to subclasses, so they cannot be overridden. They are bound at compile time.",explanation:"If a subclass defines a method with the same signature, it's a new method, not an override.",hint:"Access modifiers matter. Private is class-private.",level:"basic",codeExample:`class Parent { private void secret() {} }
class Child extends Parent { private void secret() {} } // not overriding`},{question:`What is the output? class Parent { void print() { System.out.println("Parent"); } }
class Child extends Parent { void print() { System.out.println("Child"); } }
public class Main { public static void main(String[] args) { Parent p = new Child(); p.print(); } }`,shortAnswer:"Child",explanation:"Dynamic dispatch ensures Child's print() runs.",hint:"Actual object is Child.",level:"basic",codeExample:"Output: Child"},{question:"Can constructors be dynamically dispatched?",shortAnswer:"No. Constructors are not inherited and are always called in a chain (super() first). No polymorphism there.",explanation:"Constructors have a fixed call order and are resolved at compile time.",hint:"Think about new keyword and constructor chaining.",level:"basic",codeExample:"// Constructors run from parent to child, no dynamic choice."},{question:"What is a virtual method in Java?",shortAnswer:"All non-static, non-private, non-final methods are virtual by default – they support dynamic dispatch.",explanation:"Java does not have an explicit 'virtual' keyword like C++; all instance methods are virtual unless made final or private.",hint:"If you can override it, it's virtual.",level:"intermediate",codeExample:`void regularMethod() {} // virtual
final void finalMethod() {} // not virtual
private void privateMethod() {} // not virtual`},{question:"How does dynamic dispatch work with multiple levels of inheritance?",shortAnswer:"The JVM starts from the actual object's class and looks up the method. If not found, it goes up the parent chain.",explanation:"It always finds the most specific overriding version in the actual object's class hierarchy.",hint:"Search starts at the bottom (most specific) and goes up until a matching method is found.",level:"intermediate",codeExample:`class GrandParent { void m() { } }
class Parent extends GrandParent { void m() { } }
class Child extends Parent { }
GrandParent ref = new Child(); ref.m(); // calls Parent's m() (closest override above Child)`},{question:"What happens if you call a method that exists only in the subclass using a superclass reference?",shortAnswer:"Compilation error. The superclass reference only knows methods declared in the superclass.",explanation:"You must downcast to the subclass type to access subclass-specific methods.",hint:"The compiler checks the reference type, not the object.",level:"basic",codeExample:`class Animal { }
class Dog extends Animal { void bark() { } }
Animal a = new Dog();
a.bark(); // ERROR – Animal doesn't have bark()`},{question:"Can we achieve dynamic dispatch with interfaces?",shortAnswer:"Yes. Interface references pointing to implementing class objects also use dynamic dispatch.",explanation:"When you call an interface method, the actual object's implementation is invoked at runtime.",hint:"Interfaces are supertypes too.",level:"intermediate",codeExample:`interface Playable { void play(); }
class Guitar implements Playable { public void play() { System.out.println("Strum"); } }
Playable p = new Guitar(); p.play(); // dynamic dispatch`},{question:"What is the performance impact of dynamic dispatch?",shortAnswer:"Very minimal. JVM optimizations like inline caching make it almost as fast as static dispatch.",explanation:"Modern JVMs use virtual call optimizations (e.g., CHA, inline caching) to reduce overhead.",hint:"Don't worry about performance – worry about design.",level:"expert",codeExample:"// Not a code issue; rely on JIT compiler optimizations."},{question:`What will be the output? class A { void m1() { System.out.print("A1 "); m2(); } void m2() { System.out.print("A2 "); } }
class B extends A { void m2() { System.out.print("B2 "); } }
public class Test { public static void main(String[] args) { A a = new B(); a.m1(); } }`,shortAnswer:"A1 B2",explanation:"m1() is called from A (not overridden), but inside m1(), this.m2() is dynamically dispatched to B's m2().",hint:"The method call inside the parent class uses the actual object's version of m2().",level:"advanced",codeExample:"Output: A1 B2"},{question:"Is it possible to change the return type of an overridden method?",shortAnswer:"Yes, covariant return types allow a subclass to return a more specific type (subclass of original return type).",explanation:"Java 5+ supports covariant returns. The overriding method's return type must be a subtype of the overridden method's return type.",hint:"You can return a Dog where the parent returns Animal.",level:"intermediate",codeExample:`class Parent { Animal get() { return new Animal(); } }
class Child extends Parent { @Override Dog get() { return new Dog(); } } // allowed`},{question:"What is the difference between method overloading and dynamic dispatch?",shortAnswer:"Overloading is compile-time (static), dynamic dispatch is runtime (based on actual object).",explanation:"Overloaded methods are chosen by the compiler based on reference type and arguments. Overridden methods are chosen at runtime.",hint:"Overloading = same name, different parameters; Overriding = same signature, different implementation.",level:"intermediate",codeExample:`// Overloading: compiler decides
class Test { void print(String s) {} void print(int i) {} }
// Overriding + dynamic dispatch: runtime decides`},{question:"What is the purpose of the @Override annotation?",shortAnswer:"It tells the compiler that the method is intended to override a superclass method. It helps catch errors.",explanation:"If you misspell the method name or signature, the compiler will complain, preventing accidental overloading instead of overriding.",hint:"Always use @Override – it's a safety net.",level:"basic",codeExample:`@Override
void sound() { } // compiler checks if superclass has sound()`},{question:"Can a final method be dynamically dispatched?",shortAnswer:"No. Final methods cannot be overridden, so they are bound at compile time (static binding).",explanation:"Since there's no overriding, the method to call is known at compile time.",hint:"final = no change allowed.",level:"basic",codeExample:`class Parent { final void show() {} }
class Child extends Parent { // cannot override show() }`},{question:`What is the output? class Parent { void display() { System.out.println("Parent"); } }
class Child extends Parent { void display() { System.out.println("Child"); } }
public class Main { public static void main(String[] args) { Parent p = new Parent(); p.display(); } }`,shortAnswer:"Parent",explanation:"No polymorphism here – reference and actual object are both Parent.",hint:"Dynamic dispatch only when actual object is subclass.",level:"basic",codeExample:"Output: Parent"},{question:"How does dynamic dispatch work with abstract classes?",shortAnswer:"The same as with concrete classes – the actual object's method is called at runtime.",explanation:"Abstract classes can have concrete methods; those can be overridden. The reference can be abstract class type pointing to subclass object.",hint:"Abstract classes are just incomplete parents.",level:"intermediate",codeExample:`abstract class Vehicle { abstract void start(); }
class Car extends Vehicle { void start() { System.out.println("Car start"); } }
Vehicle v = new Car(); v.start(); // Car's start`},{question:"What is the 'method table' (vtable) in Java?",shortAnswer:"A per-class structure that stores pointers to the actual method implementations for dynamic dispatch.",explanation:"Each object has a pointer to its class's vtable. When a method is called, the JVM follows the pointer to the correct implementation.",hint:"Think of it as a function pointer array.",level:"expert",codeExample:"// Internal JVM detail – not directly accessible in Java code."},{question:`What will be the output? class A { void m() { System.out.println("A"); } }
class B extends A { void m() { System.out.println("B"); } }
class C extends B { void m() { System.out.println("C"); } }
public class Test { public static void main(String[] args) { A a = new C(); a.m(); } }`,shortAnswer:"C",explanation:"Dynamic dispatch finds the most specific override in the actual object's class (C).",hint:"The chain is A <- B <- C, C's m() is called.",level:"basic",codeExample:"Output: C"},{question:"Can we use dynamic dispatch with arrays?",shortAnswer:"Yes, if the array element type is a superclass/interface and elements are subclass objects.",explanation:"When you iterate and call a method, dynamic dispatch works per element.",hint:"Polymorphic arrays are common in collections.",level:"intermediate",codeExample:`Animal[] zoo = { new Dog(), new Cat() };
for(Animal a : zoo) a.sound(); // each calls its own sound()`},{question:"What is the difference between early binding and late binding?",shortAnswer:"Early binding (static) occurs at compile time; late binding (dynamic) occurs at runtime via dynamic dispatch.",explanation:"Private, static, final methods are early bound. Instance methods are late bound.",hint:"Which methods can be overridden? Those are late bound.",level:"intermediate",codeExample:`// Early: static methods, private, final
// Late: normal instance methods`},{question:"What happens if a subclass overrides a method but reduces its visibility?",shortAnswer:"Compilation error. You cannot reduce the visibility of an overridden method (e.g., public → protected).",explanation:"Liskov substitution principle – a subclass must be at least as accessible as the superclass.",hint:"You can increase visibility (protected → public) but not decrease.",level:"advanced",codeExample:`class Parent { public void show() {} }
class Child extends Parent { protected void show() {} } // ERROR`},{question:`What is the output? class Parent { void m() { System.out.println("Parent m"); } }
class Child extends Parent { void m() { System.out.println("Child m"); } }
public class Main { public static void main(String[] args) { Parent p = null; p.m(); } }`,shortAnswer:"NullPointerException at runtime, not dynamic dispatch issue.",explanation:"The reference is null, so method call throws NPE before any dispatch happens.",hint:"Dynamic dispatch requires an actual object.",level:"basic",codeExample:'Exception in thread "main" java.lang.NullPointerException'}],u=()=>{const[t,r]=a.useState(!0);a.useEffect(()=>{t?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[t]);const i=()=>r(!t);return e.jsxs("div",{className:"bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300",children:[e.jsx("div",{className:"fixed top-4 right-4 z-50",children:e.jsx("button",{onClick:i,className:"p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-105 transition-all duration-300 shadow-md","aria-label":"Toggle dark mode",children:t?"☀️":"🌙"})}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-12 space-y-16",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",children:"Dynamic Method Dispatch"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"Runtime polymorphism: How Java decides which overridden method to call based on the actual object type, not the reference variable."})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-blue-500 pl-4",children:"What is Dynamic Method Dispatch?"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.5s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400",children:"Prototype / Signature"}),e.jsx("pre",{className:"bg-gray-900 text-green-300 p-3 rounded-md text-sm overflow-x-auto mt-2",children:`ParentClass ref;
ref = new ChildClass();
ref.overriddenMethod(); // calls Child's version`}),e.jsxs("p",{className:"mt-3",children:[e.jsx("strong",{children:"Return type:"})," Depends on the method (same as overridden method)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Purpose:"})," Enable runtime polymorphism – decide which method implementation to execute based on actual object type."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"When used:"})," Whenever a superclass reference refers to a subclass object and an overridden method is called."]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400",children:"Key Concept: Virtual Method Invocation"}),e.jsxs("p",{className:"mt-2",children:["Java uses ",e.jsx("strong",{children:"late binding"})," – the method to execute is determined at runtime, not compile time."]}),e.jsxs("div",{className:"mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg",children:["💡 ",e.jsx("strong",{children:"Real-world analogy:"}),' A "Play" button on a media player – pressing it on a MusicPlayer plays music, on a VideoPlayer plays video. The reference is "MediaPlayer", but the actual object decides the behavior.']})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/50 p-6 rounded-2xl",children:[e.jsx("h3",{className:"text-2xl font-semibold text-center mb-6",children:"How Java Resolves the Method Call"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{width:"700",height:"280",viewBox:"0 0 700 280",className:"w-full max-w-3xl",children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"arrowBlue",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#3b82f6"})}),e.jsx("marker",{id:"arrowGreen",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#10b981"})})]}),e.jsx("rect",{x:"30",y:"20",width:"160",height:"50",rx:"8",fill:"#1e3a8a",className:"dark:fill-blue-800"}),e.jsx("text",{x:"110",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",children:"Animal ref"}),e.jsx("line",{x1:"190",y1:"45",x2:"290",y2:"45",stroke:"#3b82f6",strokeWidth:"3",markerEnd:"url(#arrowBlue)"}),e.jsx("text",{x:"240",y:"35",textAnchor:"middle",fill:"#3b82f6",fontSize:"12",children:"= new Dog()"}),e.jsx("rect",{x:"300",y:"20",width:"140",height:"50",rx:"8",fill:"#047857",className:"dark:fill-green-800"}),e.jsx("text",{x:"370",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",children:"Dog object"}),e.jsx("path",{d:"M370 70 L370 120 L200 120 L200 160",stroke:"#f97316",strokeWidth:"2",fill:"none",markerEnd:"url(#arrowBlue)",strokeDasharray:"6",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"20",dur:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"280",y:"115",textAnchor:"middle",fill:"#f97316",fontSize:"12",children:"ref.sound()"}),e.jsx("polygon",{points:"200,170 260,210 200,250 140,210",fill:"#d97706",className:"dark:fill-yellow-700"}),e.jsx("text",{x:"200",y:"215",textAnchor:"middle",fill:"white",fontSize:"12",children:"Which sound()?"}),e.jsx("line",{x1:"140",y1:"210",x2:"60",y2:"210",stroke:"#ef4444",strokeWidth:"2",markerEnd:"url(#arrowBlue)"}),e.jsx("text",{x:"100",y:"200",textAnchor:"middle",fill:"#ef4444",fontSize:"12",children:"Compile-time: Animal"}),e.jsx("rect",{x:"10",y:"225",width:"100",height:"40",rx:"6",fill:"#ef4444"}),e.jsx("text",{x:"60",y:"250",textAnchor:"middle",fill:"white",fontSize:"11",children:"Animal.sound()"}),e.jsx("line",{x1:"260",y1:"210",x2:"340",y2:"210",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowGreen)"}),e.jsx("text",{x:"300",y:"200",textAnchor:"middle",fill:"#10b981",fontSize:"12",children:"Runtime: Dog"}),e.jsx("rect",{x:"290",y:"225",width:"100",height:"40",rx:"6",fill:"#10b981"}),e.jsx("text",{x:"340",y:"250",textAnchor:"middle",fill:"white",fontSize:"11",children:"Dog.sound() ✓"}),e.jsx("animateTransform",{attributeName:"transform",type:"scale",values:"1;1.02;1",dur:"2s",repeatCount:"indefinite",xlinkHref:"#decision"})]})}),e.jsxs("p",{className:"text-center text-gray-600 dark:text-gray-400 mt-4",children:["The method to execute is determined by the ",e.jsx("strong",{children:"actual object type (Dog)"}),", not the reference type (Animal)."]})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-green-500 pl-4",children:"Java Examples"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(n,{fileModule:d,title:"DynamicMethodDispatchDemo.java",highlightLines:[]}),e.jsx(n,{fileModule:h,title:"UpcastingDemo.java",highlightLines:[]}),e.jsx(n,{fileModule:m,title:"RuntimePolymorphismDemo.java",highlightLines:[]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-red-600 dark:text-red-400",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsx("li",{children:"Expecting compile-time binding for overridden methods – methods are always virtual in Java (except static, private, final)."}),e.jsxs("li",{children:["Forgetting that static methods are ",e.jsx("strong",{children:"not"})," dynamically dispatched – they are resolved at compile time based on reference type."]}),e.jsx("li",{children:"Confusing overloaded methods (compile-time) with overridden methods (runtime)."}),e.jsx("li",{children:"Assuming private methods can be overridden – they are not visible to subclasses."}),e.jsxs("li",{children:["Using downcasting without ",e.jsx("code",{children:"instanceof"})," check → risk of ClassCastException."]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-green-600 dark:text-green-400",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsx("li",{children:"Use superclass references for flexibility – program to an interface/superclass, not implementation."}),e.jsxs("li",{children:["Always annotate overridden methods with ",e.jsx("code",{children:"@Override"})," to avoid mistakes."]}),e.jsxs("li",{children:["Remember: dynamic dispatch only works for ",e.jsx("strong",{children:"instance methods"})," (non-static, non-private, non-final)."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"instanceof"})," before downcasting to ensure type safety."]}),e.jsx("li",{children:"Design inheritance hierarchies with clear “is-a” relationships for meaningful polymorphism."})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-blue-700 dark:text-blue-300",children:"💡 Pro Tips & Hints"}),e.jsxs("p",{className:"mt-2",children:[e.jsx("strong",{children:"Think about:"})," What would happen if the method in the parent class were declared ",e.jsx("code",{children:"final"}),"?"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Observe carefully:"})," In the output, which class's method is printed – the reference type or the actual object type?"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Try changing this:"})," Make the method ",e.jsx("code",{children:"static"})," in both parent and child – then call it using a superclass reference pointing to subclass object. What changes?"]}),e.jsxs("p",{className:"mt-3 italic",children:["Professional insight: Dynamic dispatch is the foundation of the ",e.jsx("strong",{children:"Strategy Pattern"})," and many other OOP design patterns."]})]}),e.jsxs("div",{className:"border-2 border-dashed border-gray-400 p-5 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-center",children:"📋 Student Checklist"}),e.jsx("div",{className:"grid grid-cols-2 gap-2 mt-4",children:["I understand that dynamic dispatch = runtime polymorphism.","I know that method resolution depends on actual object type, not reference.","I can differentiate between overloading (compile-time) and overriding (runtime).","I know that static, private, and final methods are not dynamically dispatched.","I can use upcasting to write flexible, reusable code.","I use instanceof before downcasting to avoid ClassCastException."].map((s,o)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"✓"})," ",s]},o))})]}),e.jsx(l,{note:"Dynamic method dispatch is the magic behind polymorphism. Remember: 'What you see (reference) is not always what you get (object)'. Always test with small examples to see which method actually runs. Use @Override religiously!"}),e.jsx(c,{title:"Dynamic Method Dispatch - FAQs",questions:p})]})]})},k=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),x=`// EmployeeHierarchy.java - Single + Multilevel Inheritance\r
// Scenario: Barrackpore IT Solutions employee management\r
\r
class Employee {\r
    protected String name;\r
    protected int id;\r
    \r
    Employee(String name, int id) {\r
        this.name = name;\r
        this.id = id;\r
        System.out.println("Employee constructor: " + name);\r
    }\r
    \r
    void work() {\r
        System.out.println(name + " is working.");\r
    }\r
    \r
    double calculateSalary() {\r
        return 30000; // base salary\r
    }\r
    \r
    void displayInfo() {\r
        System.out.println("ID: " + id + ", Name: " + name);\r
    }\r
}\r
\r
class Manager extends Employee {\r
    private int teamSize;\r
    \r
    Manager(String name, int id, int teamSize) {\r
        super(name, id);\r
        this.teamSize = teamSize;\r
        System.out.println("Manager constructor: team size = " + teamSize);\r
    }\r
    \r
    @Override\r
    void work() {\r
        System.out.println(name + " is managing a team of " + teamSize);\r
    }\r
    \r
    @Override\r
    double calculateSalary() {\r
        return super.calculateSalary() + 20000; // bonus\r
    }\r
    \r
    void conductMeeting() {\r
        System.out.println(name + " is conducting a meeting.");\r
    }\r
}\r
\r
class Developer extends Employee {\r
    private String programmingLanguage;\r
    \r
    Developer(String name, int id, String language) {\r
        super(name, id);\r
        this.programmingLanguage = language;\r
    }\r
    \r
    @Override\r
    void work() {\r
        System.out.println(name + " is coding in " + programmingLanguage);\r
    }\r
    \r
    @Override\r
    double calculateSalary() {\r
        return super.calculateSalary() + 15000;\r
    }\r
}\r
\r
class Intern extends Employee {\r
    private int durationMonths;\r
    \r
    Intern(String name, int id, int months) {\r
        super(name, id);\r
        this.durationMonths = months;\r
    }\r
    \r
    @Override\r
    void work() {\r
        System.out.println(name + " is learning and assisting (internship).");\r
    }\r
    \r
    @Override\r
    double calculateSalary() {\r
        return 15000; // fixed stipend\r
    }\r
}\r
\r
public class EmployeeHierarchy {\r
    public static void main(String[] args) {\r
        // Polymorphic array\r
        Employee[] employees = {\r
            new Manager("Swadeep", 101, 5),\r
            new Developer("Tuhina", 102, "Java"),\r
            new Intern("Abhronila", 103, 6)\r
        };\r
        \r
        System.out.println("\\n--- Work & Salary Report ---");\r
        for (Employee emp : employees) {\r
            emp.work();\r
            System.out.println("Salary: ₹" + emp.calculateSalary());\r
            emp.displayInfo();\r
            System.out.println();\r
        }\r
        \r
        // Downcasting example\r
        if (employees[0] instanceof Manager) {\r
            Manager mgr = (Manager) employees[0];\r
            mgr.conductMeeting();\r
        }\r
    }\r
}`,y=`// ShapeHierarchy.java - Hierarchical Inheritance with Abstract Class\r
// Real-world: Geometry calculator for Ichapur school project\r
\r
abstract class Shape {\r
    protected String color;\r
    \r
    Shape(String color) {\r
        this.color = color;\r
        System.out.println("Shape constructor: color = " + color);\r
    }\r
    \r
    abstract double area();\r
    abstract double perimeter();\r
    \r
    void displayColor() {\r
        System.out.println("Color: " + color);\r
    }\r
}\r
\r
class Circle extends Shape {\r
    private double radius;\r
    \r
    Circle(String color, double radius) {\r
        super(color);\r
        this.radius = radius;\r
    }\r
    \r
    @Override\r
    double area() {\r
        return Math.PI * radius * radius;\r
    }\r
    \r
    @Override\r
    double perimeter() {\r
        return 2 * Math.PI * radius;\r
    }\r
}\r
\r
class Rectangle extends Shape {\r
    private double length, width;\r
    \r
    Rectangle(String color, double length, double width) {\r
        super(color);\r
        this.length = length;\r
        this.width = width;\r
    }\r
    \r
    @Override\r
    double area() {\r
        return length * width;\r
    }\r
    \r
    @Override\r
    double perimeter() {\r
        return 2 * (length + width);\r
    }\r
}\r
\r
class Triangle extends Shape {\r
    private double side1, side2, side3;\r
    \r
    Triangle(String color, double s1, double s2, double s3) {\r
        super(color);\r
        this.side1 = s1;\r
        this.side2 = s2;\r
        this.side3 = s3;\r
    }\r
    \r
    @Override\r
    double area() {\r
        // Heron's formula\r
        double s = (side1 + side2 + side3) / 2;\r
        return Math.sqrt(s * (s - side1) * (s - side2) * (s - side3));\r
    }\r
    \r
    @Override\r
    double perimeter() {\r
        return side1 + side2 + side3;\r
    }\r
}\r
\r
public class ShapeHierarchy {\r
    public static void main(String[] args) {\r
        Shape[] shapes = {\r
            new Circle("Red", 5.0),\r
            new Rectangle("Blue", 4.0, 6.0),\r
            new Triangle("Green", 3.0, 4.0, 5.0)\r
        };\r
        \r
        System.out.println("\\n--- Shape Area & Perimeter ---");\r
        for (Shape s : shapes) {\r
            s.displayColor();\r
            System.out.printf("Area: %.2f\\n", s.area());\r
            System.out.printf("Perimeter: %.2f\\n\\n", s.perimeter());\r
        }\r
    }\r
}`,b=`// VehiclePolymorphism.java - Dynamic Dispatch & Method Overriding\r
// Story: Debangshu's garage in Shyamnagar\r
\r
class Vehicle {\r
    protected String brand;\r
    \r
    Vehicle(String brand) {\r
        this.brand = brand;\r
    }\r
    \r
    void start() {\r
        System.out.println(brand + " vehicle is starting.");\r
    }\r
    \r
    void stop() {\r
        System.out.println(brand + " vehicle is stopping.");\r
    }\r
}\r
\r
class Car extends Vehicle {\r
    private int numberOfDoors;\r
    \r
    Car(String brand, int doors) {\r
        super(brand);\r
        this.numberOfDoors = doors;\r
    }\r
    \r
    @Override\r
    void start() {\r
        System.out.println(brand + " car starts with ignition key.");\r
    }\r
    \r
    void openSunroof() {\r
        System.out.println(brand + " sunroof opened.");\r
    }\r
}\r
\r
class Bike extends Vehicle {\r
    private boolean hasGear;\r
    \r
    Bike(String brand, boolean gear) {\r
        super(brand);\r
        this.hasGear = gear;\r
    }\r
    \r
    @Override\r
    void start() {\r
        System.out.println(brand + " bike starts with kick or self-start.");\r
    }\r
    \r
    void wheelie() {\r
        System.out.println(brand + " bike does a wheelie!");\r
    }\r
}\r
\r
class ElectricCar extends Car {\r
    private int batteryCapacity;\r
    \r
    ElectricCar(String brand, int doors, int battery) {\r
        super(brand, doors);\r
        this.batteryCapacity = battery;\r
    }\r
    \r
    @Override\r
    void start() {\r
        System.out.println(brand + " electric car starts silently.");\r
    }\r
    \r
    void charge() {\r
        System.out.println(brand + " is charging with " + batteryCapacity + "kWh battery.");\r
    }\r
}\r
\r
public class VehiclePolymorphism {\r
    public static void main(String[] args) {\r
        Vehicle v1 = new Car("Toyota", 4);\r
        Vehicle v2 = new Bike("Yamaha", true);\r
        Vehicle v3 = new ElectricCar("Tesla", 4, 75);\r
        \r
        Vehicle[] fleet = {v1, v2, v3};\r
        \r
        System.out.println("--- Starting all vehicles ---");\r
        for (Vehicle v : fleet) {\r
            v.start();   // dynamic dispatch in action!\r
        }\r
        \r
        System.out.println("\\n--- Stopping all vehicles ---");\r
        for (Vehicle v : fleet) {\r
            v.stop();\r
        }\r
        \r
        // Accessing subclass-specific methods requires downcasting\r
        if (v3 instanceof ElectricCar) {\r
            ((ElectricCar) v3).charge();\r
        }\r
    }\r
}`,g=`// BankInheritance.java - Real-world banking system with inheritance\r
// Locations: Naihati, Barrackpore branches\r
\r
class BankAccount {\r
    protected String accountHolder;\r
    protected double balance;\r
    \r
    BankAccount(String holder, double initialBalance) {\r
        this.accountHolder = holder;\r
        this.balance = initialBalance;\r
        System.out.println("Account created for " + holder);\r
    }\r
    \r
    void deposit(double amount) {\r
        balance += amount;\r
        System.out.println("Deposited ₹" + amount + ". New balance: ₹" + balance);\r
    }\r
    \r
    void withdraw(double amount) {\r
        if (amount <= balance) {\r
            balance -= amount;\r
            System.out.println("Withdrew ₹" + amount + ". Remaining: ₹" + balance);\r
        } else {\r
            System.out.println("Insufficient balance!");\r
        }\r
    }\r
    \r
    void displayBalance() {\r
        System.out.println(accountHolder + " balance: ₹" + balance);\r
    }\r
}\r
\r
class SavingsAccount extends BankAccount {\r
    private double interestRate;\r
    \r
    SavingsAccount(String holder, double initial, double rate) {\r
        super(holder, initial);\r
        this.interestRate = rate;\r
    }\r
    \r
    void addInterest() {\r
        double interest = balance * interestRate / 100;\r
        balance += interest;\r
        System.out.println("Interest ₹" + interest + " added. New balance: ₹" + balance);\r
    }\r
    \r
    @Override\r
    void withdraw(double amount) {\r
        if (balance - amount >= 1000) { // minimum balance requirement\r
            super.withdraw(amount);\r
        } else {\r
            System.out.println("Cannot withdraw: minimum balance ₹1000 required.");\r
        }\r
    }\r
}\r
\r
class CurrentAccount extends BankAccount {\r
    private double overdraftLimit;\r
    \r
    CurrentAccount(String holder, double initial, double limit) {\r
        super(holder, initial);\r
        this.overdraftLimit = limit;\r
    }\r
    \r
    @Override\r
    void withdraw(double amount) {\r
        if (amount <= balance + overdraftLimit) {\r
            balance -= amount;\r
            System.out.println("Withdrew ₹" + amount + " (overdraft allowed). New balance: ₹" + balance);\r
        } else {\r
            System.out.println("Overdraft limit exceeded!");\r
        }\r
    }\r
}\r
\r
public class BankInheritance {\r
    public static void main(String[] args) {\r
        BankAccount acc1 = new SavingsAccount("Tuhina", 5000, 4.5);\r
        BankAccount acc2 = new CurrentAccount("Swadeep", 10000, 5000);\r
        \r
        acc1.deposit(2000);\r
        ((SavingsAccount) acc1).addInterest();\r
        acc1.withdraw(6000);  // Savings restriction applies\r
        \r
        acc2.withdraw(12000); // Uses overdraft\r
        acc2.withdraw(5000);  // Should exceed limit\r
        \r
        acc1.displayBalance();\r
        acc2.displayBalance();\r
    }\r
}`,v=[{question:"In the EmployeeHierarchy program, why does Manager's work() method print a different message than Employee's work()?",shortAnswer:"Because Manager overrides work() and dynamic dispatch calls the overridden version.",explanation:"Even though the reference is Employee, the actual object is Manager, so Manager's work() runs.",hint:"Think about the array type vs the object stored.",level:"intermediate",codeExample:"Employee e = new Manager(...); e.work(); // Manager's work()"},{question:"What would happen if we removed the @Override annotation from Manager's calculateSalary() but kept the method signature the same?",shortAnswer:"It would still override correctly; @Override is optional but recommended for safety.",explanation:"The annotation just tells the compiler to check – it doesn't change runtime behavior.",hint:"@Override is a safety net, not a requirement.",level:"basic",codeExample:"// Works without @Override, but risky"},{question:"In ShapeHierarchy, why is Shape declared abstract?",shortAnswer:"Because we cannot have a generic Shape object – area() and perimeter() don't make sense without a specific shape.",explanation:"Abstract classes prevent instantiation and force subclasses to provide implementations.",hint:"What would Shape.area() return?",level:"basic",codeExample:'Shape s = new Shape("red"); // ERROR – Shape is abstract'},{question:"What is the output when we call start() on the ElectricCar object through a Vehicle reference in VehiclePolymorphism?",shortAnswer:"It prints 'Tesla electric car starts silently.'",explanation:"Dynamic dispatch finds the most specific override (ElectricCar's start()).",hint:"The actual object is ElectricCar, even though reference is Vehicle.",level:"intermediate",codeExample:"Output: Tesla electric car starts silently."},{question:"In BankInheritance, why does SavingsAccount's withdraw() method call super.withdraw(amount)?",shortAnswer:"To reuse the parent's withdrawal logic after checking the minimum balance condition.",explanation:"This is an example of extending behavior – add a new rule, then delegate to parent.",hint:"Don't rewrite the same logic; reuse it.",level:"advanced",codeExample:"if (balance - amount >= 1000) { super.withdraw(amount); }"},{question:"What is the purpose of the displayInfo() method in EmployeeHierarchy?",shortAnswer:"To show common information (ID and name) for all employees without repeating code.",explanation:"Inheritance promotes code reuse – the parent method is inherited and can be used by all subclasses.",hint:"No need to write displayInfo() in each subclass.",level:"basic",codeExample:"emp.displayInfo(); // works for Manager, Developer, Intern"},{question:"How would you modify ShapeHierarchy to add a new shape, say Square, without changing existing code?",shortAnswer:"Create a Square class that extends Shape and implements area() and perimeter().",explanation:"The existing array and loop will work automatically because of polymorphism.",hint:"Open/Closed Principle – open for extension, closed for modification.",level:"intermediate",codeExample:"class Square extends Shape { ... }"},{question:"In VehiclePolymorphism, why can't we call openSunroof() on a Vehicle reference that points to a Car object?",shortAnswer:"Because the compiler only knows the reference type (Vehicle), which doesn't have openSunroof().",explanation:"To call subclass-specific methods, you must downcast.",hint:"Reference type determines which methods are visible.",level:"basic",codeExample:"((Car) v1).openSunroof(); // explicit cast"},{question:"What is the output of the EmployeeHierarchy main method?",shortAnswer:"It prints work messages and salaries for Manager, Developer, Intern, each according to their overridden methods.",explanation:"The array loop demonstrates polymorphism – each employee's own work() and calculateSalary() are called.",hint:"Look at the @Override annotations to see which methods are specialized.",level:"intermediate",codeExample:"Manager: managing team of 5, Salary: ₹50000, etc."},{question:"In BankInheritance, what happens if a SavingsAccount tries to withdraw below the minimum balance?",shortAnswer:"It prints 'Cannot withdraw: minimum balance ₹1000 required.' and does not change the balance.",explanation:"The overridden withdraw() checks the condition first and only calls super.withdraw() if satisfied.",hint:"The condition prevents the withdrawal.",level:"basic",codeExample:"Output: Cannot withdraw: minimum balance ₹1000 required."},{question:"Why does the ShapeHierarchy use an abstract method instead of a default implementation?",shortAnswer:"Because there is no reasonable default for area() – each shape calculates differently.",explanation:"Abstract methods force subclasses to provide specific implementations, preventing incomplete subclasses.",hint:"What would a generic Shape's area be?",level:"basic",codeExample:"abstract double area(); // no body"},{question:"In EmployeeHierarchy, what is the purpose of the super(name, id) call in Manager's constructor?",shortAnswer:"To initialize the inherited fields (name and id) from Employee.",explanation:"The subclass constructor must call the superclass constructor first to set up the parent part of the object.",hint:"Superclass fields are private? Actually protected, but still need initialization.",level:"basic",codeExample:"super(name, id); // calls Employee(name, id)"},{question:"What would happen if we tried to instantiate Shape in ShapeHierarchy?",shortAnswer:"Compilation error: 'Shape is abstract; cannot be instantiated'.",explanation:"Abstract classes cannot be instantiated directly – they are incomplete.",hint:'Try it: new Shape("red");',level:"basic",codeExample:"// error: Shape is abstract"},{question:"In VehiclePolymorphism, why is the ElectricCar class useful even though it adds only one new method?",shortAnswer:"It demonstrates multilevel inheritance and specialized behavior (silent start, charging).",explanation:"Inheritance allows gradual specialization without modifying existing code.",hint:"It extends Car, which already extends Vehicle.",level:"intermediate",codeExample:"ElectricCar is a Car, which is a Vehicle."},{question:"How would you modify BankInheritance to add a new account type, FixedDepositAccount, with a lock-in period?",shortAnswer:"Extend BankAccount, add a tenure field, and override withdraw() to prevent withdrawal before maturity.",explanation:"Use inheritance to add new behavior while reusing deposit() and displayBalance().",hint:"Override withdraw() to check maturity date.",level:"advanced",codeExample:"class FixedDepositAccount extends BankAccount { ... }"},{question:"What is the advantage of using an array of Employee (superclass) instead of separate arrays for Manager, Developer, etc.?",shortAnswer:"Uniform processing – you can loop through all employees and call common methods without knowing the exact type.",explanation:"Polymorphism allows you to treat different subclasses uniformly.",hint:"Less code duplication, more flexibility.",level:"basic",codeExample:"for(Employee e : employees) { e.work(); }"},{question:"In ShapeHierarchy, why is the color field stored in Shape instead of each subclass?",shortAnswer:"Because all shapes have a color – it's common property, so it's inherited.",explanation:"Inheritance promotes code reuse by pulling common fields/methods up the hierarchy.",hint:"DRY (Don't Repeat Yourself) principle.",level:"basic",codeExample:"protected String color; // defined once"},{question:"What is the output if we call start() on a Bike object through a Vehicle reference?",shortAnswer:"The Bike's start() method runs (dynamic dispatch).",explanation:"The JVM looks at the actual object (Bike) and calls its version.",hint:"Actual object type wins.",level:"basic",codeExample:`Vehicle v = new Bike("Yamaha", true); v.start(); // Bike's start`},{question:"In EmployeeHierarchy, what is the difference between Manager's work() and conductMeeting()?",shortAnswer:"work() is overridden from Employee and called polymorphically; conductMeeting() is specific to Manager and requires downcasting.",explanation:"Only overridden methods participate in dynamic dispatch. Subclass-specific methods need explicit casting.",hint:"Which method is in the superclass?",level:"intermediate",codeExample:"((Manager) emp).conductMeeting();"},{question:"Why does BankAccount have a constructor even though it's not abstract?",shortAnswer:"To initialize accountHolder and balance when a new account is created (for both Savings and Current).",explanation:"Constructors are used to set up object state, even for non-abstract classes.",hint:"Subclasses call super(holder, initial).",level:"basic",codeExample:"BankAccount(String holder, double balance) { ... }"},{question:"What is the purpose of the displayColor() method in Shape?",shortAnswer:"To demonstrate that a concrete method can be inherited and used by all subclasses without overriding.",explanation:"Not all methods need to be abstract; some can provide common functionality.",hint:"It's not overridden in any subclass.",level:"basic",codeExample:"s.displayColor(); // works for all shapes"},{question:"In VehiclePolymorphism, what would happen if we removed the @Override from Car's start() but kept the method?",shortAnswer:"It would still override correctly, but the compiler wouldn't check that you meant to override.",explanation:"@Override is optional but highly recommended to catch typos.",hint:"If you misspelled 'start' as 'starts', without @Override you'd have a new method, not an override.",level:"intermediate",codeExample:"// safer with @Override"},{question:"How does dynamic dispatch work in the Employee array loop?",shortAnswer:"For each element, the JVM calls the actual object's version of work() and calculateSalary().",explanation:"The compiler sees Employee methods, but the runtime uses the object's vtable.",hint:"It's the same mechanism as single reference examples.",level:"advanced",codeExample:"emp.work(); // polymorphic call"},{question:"In BankInheritance, why does SavingsAccount not override deposit()?",shortAnswer:"Because the parent's deposit() works fine – no special behavior needed.",explanation:"Override only when you need to change or extend behavior.",hint:"Don't override unnecessarily.",level:"basic",codeExample:"// deposit() is inherited as-is"},{question:"What is the output of the ShapeHierarchy main method?",shortAnswer:"It prints area and perimeter for Circle, Rectangle, Triangle with their colors.",explanation:"The abstract methods are implemented in each subclass, and the loop calls them polymorphically.",hint:"Run the code to see numeric values.",level:"basic",codeExample:"Area: 78.54, Perimeter: 31.42 (for circle)"},{question:"Why does ElectricCar need to call super(brand, doors) in its constructor?",shortAnswer:"Because Car's constructor requires brand and doors, and Car's constructor calls Vehicle's constructor.",explanation:"The chain of constructors must be maintained: ElectricCar → Car → Vehicle.",hint:"Every class must call its direct superclass constructor.",level:"intermediate",codeExample:"ElectricCar(...) { super(brand, doors); ... }"},{question:"In EmployeeHierarchy, what is the salary of an Intern?",shortAnswer:"₹15000 (stipend), as defined in Intern's calculateSalary().",explanation:"It overrides the parent's method to return a fixed amount.",hint:"The parent's calculateSalary() returns 30000, but Intern overrides.",level:"basic",codeExample:"return 15000;"},{question:"How would you add a new method to Shape that all shapes must implement, say 'void draw()'?",shortAnswer:"Add abstract void draw(); to the Shape class, then implement in Circle, Rectangle, Triangle.",explanation:"Adding an abstract method forces all existing subclasses to provide an implementation, or they become abstract too.",hint:"It's a contract change – all subclasses must adapt.",level:"advanced",codeExample:"abstract void draw();"},{question:"What is the benefit of using an abstract class (Shape) over an interface in this scenario?",shortAnswer:"Shape can hold state (color) and provide concrete methods (displayColor), which an interface cannot.",explanation:"Abstract classes are used when there is common code and state; interfaces are for pure contracts.",hint:"Interfaces cannot have instance fields (before Java 8+ defaults, still no state).",level:"expert",codeExample:"protected String color; // not possible in interface"},{question:"In VehiclePolymorphism, what happens if we call v3.charge() without downcasting?",shortAnswer:"Compilation error – Vehicle reference doesn't know about charge().",explanation:"The compiler only allows methods declared in the reference type.",hint:"You must cast: ((ElectricCar) v3).charge()",level:"basic",codeExample:"v3.charge(); // ERROR"}],f=()=>{const[t,r]=a.useState(!0);a.useEffect(()=>{t?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[t]);const i=()=>r(!t);return e.jsxs("div",{className:"bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300",children:[e.jsx("div",{className:"fixed top-4 right-4 z-50",children:e.jsx("button",{onClick:i,className:"p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-105 transition-all duration-300 shadow-md","aria-label":"Toggle dark mode",children:t?"☀️":"🌙"})}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-12 space-y-16",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",children:"Practical Programs on Inheritance"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"Putting theory into practice: real‑world inheritance hierarchies, code reusability, and polymorphic behaviour."})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-blue-500 pl-4",children:"Why Practical Programs Matter"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.5s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400",children:"Learning by Doing"}),e.jsxs("p",{className:"mt-2",children:["Writing complete programs that use inheritance forces you to think about",e.jsx("strong",{children:" “is‑a” relationships"}),", constructor chaining, method overriding, and dynamic dispatch – all working together."]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg",children:["🎯 ",e.jsx("strong",{children:"Goal:"})," Build reusable, extensible, and maintainable code like professional developers do."]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400",children:"Common Use Cases"}),e.jsxs("ul",{className:"list-disc pl-5 mt-2 space-y-1",children:[e.jsx("li",{children:"Employee management systems (Manager, Developer, Intern)"}),e.jsx("li",{children:"Geometric shapes (Circle, Rectangle, Triangle)"}),e.jsx("li",{children:"Vehicles (Car, Bike, Truck)"}),e.jsx("li",{children:"Bank accounts (Savings, Current, FixedDeposit)"}),e.jsx("li",{children:"UI components (Button, TextField, Checkbox)"})]})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/50 p-6 rounded-2xl",children:[e.jsx("h3",{className:"text-2xl font-semibold text-center mb-6",children:"Program Flow: Employee Hierarchy"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{width:"700",height:"300",viewBox:"0 0 700 300",className:"w-full max-w-3xl",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrowBlue",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#3b82f6"})})}),e.jsx("rect",{x:"280",y:"20",width:"140",height:"45",rx:"8",fill:"#1e3a8a",className:"dark:fill-blue-800"}),e.jsx("text",{x:"350",y:"48",textAnchor:"middle",fill:"white",fontSize:"14",children:"Employee"}),e.jsx("rect",{x:"80",y:"110",width:"130",height:"45",rx:"8",fill:"#047857",className:"dark:fill-green-800"}),e.jsx("text",{x:"145",y:"138",textAnchor:"middle",fill:"white",fontSize:"13",children:"Manager"}),e.jsx("rect",{x:"285",y:"110",width:"130",height:"45",rx:"8",fill:"#b45309",className:"dark:fill-orange-700"}),e.jsx("text",{x:"350",y:"138",textAnchor:"middle",fill:"white",fontSize:"13",children:"Developer"}),e.jsx("rect",{x:"490",y:"110",width:"130",height:"45",rx:"8",fill:"#6d28d9",className:"dark:fill-purple-800"}),e.jsx("text",{x:"555",y:"138",textAnchor:"middle",fill:"white",fontSize:"13",children:"Intern"}),e.jsx("line",{x1:"350",y1:"65",x2:"145",y2:"110",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowBlue)"}),e.jsx("line",{x1:"350",y1:"65",x2:"350",y2:"110",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowBlue)"}),e.jsx("line",{x1:"350",y1:"65",x2:"555",y2:"110",stroke:"#3b82f6",strokeWidth:"2",markerEnd:"url(#arrowBlue)"}),e.jsx("circle",{cx:"350",cy:"180",r:"15",fill:"#ef4444",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"350",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:"1"}),e.jsx("text",{x:"380",y:"185",fill:"#ef4444",children:"new Manager()"}),e.jsx("circle",{cx:"145",cy:"220",r:"15",fill:"#10b981",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1.5s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"145",y:"225",textAnchor:"middle",fill:"white",fontSize:"12",children:"2"}),e.jsx("text",{x:"175",y:"225",fill:"#10b981",children:"super(name, id)"}),e.jsx("circle",{cx:"350",cy:"260",r:"15",fill:"#f59e0b",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1.5s",begin:"1s",repeatCount:"indefinite"})}),e.jsx("text",{x:"350",y:"265",textAnchor:"middle",fill:"white",fontSize:"12",children:"3"}),e.jsx("text",{x:"380",y:"265",fill:"#f59e0b",children:"work() → dynamic dispatch"})]})}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mt-4",children:"Each program demonstrates a different inheritance pattern and polymorphism in action."})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-green-500 pl-4",children:"Complete Java Programs"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(n,{fileModule:x,title:"EmployeeHierarchy.java",highlightLines:[]}),e.jsx(n,{fileModule:y,title:"ShapeHierarchy.java",highlightLines:[]}),e.jsx(n,{fileModule:b,title:"VehiclePolymorphism.java",highlightLines:[]}),e.jsx(n,{fileModule:g,title:"BankInheritance.java",highlightLines:[]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-red-600 dark:text-red-400",children:"⚠️ Common Pitfalls in Practical Programs"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsx("li",{children:"Creating unnecessarily deep hierarchies when composition would be better."}),e.jsx("li",{children:"Forgetting to call super() in subclass constructors, causing hidden bugs."}),e.jsx("li",{children:"Overriding methods but not using @Override – typos lead to accidental overloading."}),e.jsx("li",{children:"Using inheritance for “has‑a” relationships instead of “is‑a”."}),e.jsx("li",{children:"Not designing for polymorphism – using concrete types everywhere."})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-green-600 dark:text-green-400",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsxs("li",{children:["Favor ",e.jsx("strong",{children:"composition over inheritance"})," when behavior can be shared without a strict “is‑a”."]}),e.jsx("li",{children:"Keep hierarchies shallow (max 3‑4 levels)."}),e.jsx("li",{children:"Use abstract classes or interfaces to define contracts."}),e.jsx("li",{children:"Write small, focused programs that test one inheritance concept at a time."}),e.jsxs("li",{children:["Always include a ",e.jsx("code",{children:"main()"})," method that demonstrates polymorphism."]})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-blue-700 dark:text-blue-300",children:"💡 Pro Tips & Hints"}),e.jsxs("p",{className:"mt-2",children:[e.jsx("strong",{children:"Think about:"})," In the Employee program, why does ",e.jsx("code",{children:"Manager"})," have a ",e.jsx("code",{children:"teamSize"})," but ",e.jsx("code",{children:"Intern"})," doesn’t?"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Observe carefully:"})," The ",e.jsx("code",{children:"calculateSalary()"})," method is overridden in each subclass – see how dynamic dispatch picks the right version when using an array of ",e.jsx("code",{children:"Employee"})," references."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Try changing:"})," Add a new subclass ",e.jsx("code",{children:"Freelancer"})," that extends ",e.jsx("code",{children:"Employee"}),". What methods must you implement? Does the existing array code work without changes?"]}),e.jsx("p",{className:"mt-3 italic",children:"Professional insight: Real projects often start with one concrete class and refactor into inheritance hierarchies when duplication appears – YAGNI (You Aren’t Gonna Need It) principle."})]}),e.jsxs("div",{className:"border-2 border-dashed border-gray-400 p-5 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-center",children:"📋 Student Checklist"}),e.jsx("div",{className:"grid grid-cols-2 gap-2 mt-4",children:["I can write a complete inheritance hierarchy with 3+ classes.","I use super() correctly in subclass constructors.","I override methods and use @Override annotation.","I can create an array of superclass references and call overridden methods.","I understand when to use inheritance vs composition.","I can debug common inheritance errors (missing super constructor, etc.)."].map((s,o)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"✓"})," ",s]},o))})]}),e.jsx(l,{note:"Practical programming is where theory solidifies. Run these examples, modify them, break them, and fix them. Pay special attention to the constructor chain and how dynamic dispatch works with arrays. The best way to master inheritance is to write small programs from scratch – start with a simple Person → Student → GradStudent hierarchy and expand."}),e.jsx(c,{title:"Practical Inheritance Programs - FAQs",questions:v})]})]})},A=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{k as T,A as a};
