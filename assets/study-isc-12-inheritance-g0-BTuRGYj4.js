import{b as d,j as e,a9 as o}from"./vendor-react-core-ChRuzK86.js";import{F as h,T as c}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const u=`// Basic Inheritance Example - Demonstrating simple inheritance\r
class Employee {\r
    String name;\r
    int id;\r
    \r
    public void work() {\r
        System.out.println(name + " (ID: " + id + ") is working");\r
    }\r
    \r
    public void displayInfo() {\r
        System.out.println("Employee Name: " + name);\r
        System.out.println("Employee ID: " + id);\r
    }\r
}\r
\r
class Developer extends Employee {\r
    String programmingLanguage;\r
    \r
    public void writeCode() {\r
        System.out.println(name + " is writing " + programmingLanguage + " code");\r
    }\r
    \r
    public void debug() {\r
        System.out.println(name + " is debugging the application");\r
    }\r
}\r
\r
public class InheritanceExample1 {\r
    public static void main(String[] args) {\r
        // Creating a Developer object\r
        Developer dev = new Developer();\r
        \r
        // Setting inherited properties\r
        dev.name = "Swadeep";\r
        dev.id = 101;\r
        dev.programmingLanguage = "Java";\r
        \r
        // Calling inherited method\r
        dev.displayInfo();\r
        \r
        // Calling own methods\r
        dev.writeCode();\r
        dev.debug();\r
        \r
        // Calling inherited work method\r
        dev.work();\r
    }\r
}\r
\r
/* OUTPUT:\r
Employee Name: Swadeep\r
Employee ID: 101\r
Swadeep is writing Java code\r
Swadeep is debugging the application\r
Swadeep (ID: 101) is working\r
*/`,p=`// Real-world School Management System Example\r
class Person {\r
    String name;\r
    int age;\r
    String address;\r
    \r
    public void introduce() {\r
        System.out.println("Hi, I'm " + name + " from " + address);\r
    }\r
    \r
    public void celebrateBirthday() {\r
        age++;\r
        System.out.println(name + " is now " + age + " years old!");\r
    }\r
}\r
\r
class Student extends Person {\r
    int rollNumber;\r
    String grade;\r
    String[] subjects = {"Math", "Science", "English"};\r
    \r
    public void study() {\r
        System.out.println(name + " is studying for " + grade + " grade");\r
    }\r
    \r
    public void attendClass() {\r
        System.out.println("Student " + name + " (Roll No: " + rollNumber + ") is attending class");\r
    }\r
    \r
    public void showSubjects() {\r
        System.out.print(name + "'s subjects: ");\r
        for(String subject : subjects) {\r
            System.out.print(subject + " ");\r
        }\r
        System.out.println();\r
    }\r
}\r
\r
class Teacher extends Person {\r
    String employeeId;\r
    String subject;\r
    \r
    public void teach() {\r
        System.out.println("Teacher " + name + " is teaching " + subject);\r
    }\r
    \r
    public void gradePapers() {\r
        System.out.println(name + " is grading " + subject + " papers");\r
    }\r
}\r
\r
public class InheritanceExample2 {\r
    public static void main(String[] args) {\r
        System.out.println("=== School Management System ===\\n");\r
        \r
        // Creating a Student from Barrackpore\r
        Student student = new Student();\r
        student.name = "Tuhina";\r
        student.age = 15;\r
        student.address = "Barrackpore";\r
        student.rollNumber = 25;\r
        student.grade = "10th";\r
        \r
        student.introduce();\r
        student.study();\r
        student.attendClass();\r
        student.showSubjects();\r
        student.celebrateBirthday();\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Creating a Teacher from Shyamnagar\r
        Teacher teacher = new Teacher();\r
        teacher.name = "Abhronila";\r
        teacher.age = 32;\r
        teacher.address = "Shyamnagar";\r
        teacher.employeeId = "TCH-789";\r
        teacher.subject = "Computer Science";\r
        \r
        teacher.introduce();\r
        teacher.teach();\r
        teacher.gradePapers();\r
        teacher.celebrateBirthday();\r
    }\r
}\r
\r
/* OUTPUT:\r
=== School Management System ===\r
\r
Hi, I'm Tuhina from Barrackpore\r
Tuhina is studying for 10th grade\r
Student Tuhina (Roll No: 25) is attending class\r
Tuhina's subjects: Math Science English \r
Tuhina is now 16 years old!\r
\r
--- --- ---\r
\r
Hi, I'm Abhronila from Shyamnagar\r
Teacher Abhronila is teaching Computer Science\r
Abhronila is grading Computer Science papers\r
Abhronila is now 33 years old!\r
*/`,x=`// Multi-level Inheritance with Different Access Modifiers\r
class GrandParent {\r
    public String publicInfo = "Everyone can see this";\r
    protected String protectedInfo = "Family can see this";\r
    private String privateInfo = "Only grandparent knows this";\r
    String defaultInfo = "Package level access";\r
    \r
    public void showAccessModifiers() {\r
        System.out.println("Inside GrandParent:");\r
        System.out.println("  - Can access privateInfo: " + privateInfo);\r
        System.out.println("  - Can access protectedInfo: " + protectedInfo);\r
        System.out.println("  - Can access publicInfo: " + publicInfo);\r
        System.out.println("  - Can access defaultInfo: " + defaultInfo);\r
    }\r
    \r
    protected void familyTradition() {\r
        System.out.println("Family tradition passed down generations!");\r
    }\r
}\r
\r
class Parent extends GrandParent {\r
    String familyName = "Chatterjee";\r
    String location = "Ichapur";\r
    \r
    public void showWhatInherited() {\r
        System.out.println("\\nInside Parent (from Ichapur):");\r
        System.out.println("  - Can access publicInfo: " + publicInfo);\r
        System.out.println("  - Can access protectedInfo: " + protectedInfo);\r
        // System.out.println(privateInfo); // ERROR! Cannot access private member\r
        System.out.println("  - Can access defaultInfo: " + defaultInfo);\r
        System.out.println("  - Family Name: " + familyName);\r
    }\r
    \r
    public void modifyFamilyInfo() {\r
        protectedInfo = "Modified by Parent from " + location;\r
        System.out.println("Parent modified protectedInfo: " + protectedInfo);\r
    }\r
}\r
\r
class Child extends Parent {\r
    String schoolName = "Naihati High School";\r
    int standard = 8;\r
    \r
    public void showAllAccess() {\r
        System.out.println("\\nInside Child (studying at " + schoolName + "):");\r
        System.out.println("  - Can access publicInfo: " + publicInfo);\r
        System.out.println("  - Can access protectedInfo: " + protectedInfo);\r
        System.out.println("  - Can access defaultInfo: " + defaultInfo);\r
        System.out.println("  - Family Name: " + familyName);\r
        System.out.println("  - Location: " + location);\r
        System.out.println("  - Standard: " + standard);\r
    }\r
    \r
    public void practiceTradition() {\r
        familyTradition(); // Can call protected method from GrandParent\r
        System.out.println("Child " + familyName + " continues the tradition in " + location);\r
    }\r
}\r
\r
public class InheritanceExample3 {\r
    public static void main(String[] args) {\r
        System.out.println("=== Multi-level Inheritance Demo ===\\n");\r
        \r
        // Creating objects at different levels\r
        GrandParent gp = new GrandParent();\r
        Parent parent = new Parent();\r
        Child child = new Child();\r
        \r
        // Demonstrate inheritance chain\r
        System.out.println("--- GrandParent Level ---");\r
        gp.showAccessModifiers();\r
        \r
        System.out.println("\\n--- Parent Level (extends GrandParent) ---");\r
        parent.showWhatInherited();\r
        parent.modifyFamilyInfo();\r
        \r
        System.out.println("\\n--- Child Level (extends Parent) ---");\r
        child.showAllAccess();\r
        child.practiceTradition();\r
        \r
        // Demonstrate protected member modification across chain\r
        System.out.println("\\n--- Protected Member Across Chain ---");\r
        System.out.println("Original protectedInfo in GrandParent: " + gp.protectedInfo);\r
        System.out.println("After Parent modification: " + parent.protectedInfo);\r
        System.out.println("Child sees modified value: " + child.protectedInfo);\r
        \r
        // Demonstrating inheritance of methods\r
        System.out.println("\\n--- Method Inheritance ---");\r
        child.familyTradition(); // Inherited from GrandParent\r
        child.modifyFamilyInfo(); // Inherited from Parent\r
    }\r
}\r
\r
/* OUTPUT HIGHLIGHTS:\r
- Demonstrates what members are inherited (public, protected, default)\r
- Shows that private members are NOT inherited\r
- Multi-level inheritance: Child → Parent → GrandParent\r
- Protected members accessible throughout inheritance chain\r
- Shows real locations: Ichapur, Naihati\r
*/`,g=[{question:"What is inheritance in object-oriented programming?",shortAnswer:"Inheritance allows a class to acquire properties and methods from another class.",explanation:"Inheritance is a mechanism where a new class (child/subclass) inherits fields and methods from an existing class (parent/superclass). It represents an 'is-a' relationship and promotes code reusability.",hint:"Think of a child inheriting traits from parents.",level:"basic",codeExample:"class Parent { } class Child extends Parent { }"},{question:"Which keyword is used to implement inheritance in Java?",shortAnswer:"extends",explanation:"The 'extends' keyword is used to create a subclass that inherits from a superclass.",hint:"It's the same word used for extending functionality.",level:"basic"},{question:"What type of relationship does inheritance represent?",shortAnswer:"is-a relationship",explanation:"Inheritance models an 'is-a' relationship, meaning a child class is a specialized version of the parent class (e.g., Car is a Vehicle).",hint:"Like 'Dog is an Animal'.",level:"basic"},{question:"What is the main benefit of using inheritance?",shortAnswer:"Code reusability",explanation:"Inheritance allows child classes to reuse code from parent classes, reducing duplication and making maintenance easier.",hint:"Don't repeat yourself (DRY).",level:"basic"},{question:"Can a Java class inherit from more than one parent class directly?",shortAnswer:"No",explanation:"Java does not support multiple inheritance with classes to avoid ambiguity (the diamond problem). A class can only extend one parent class.",hint:"Single inheritance only for classes.",level:"basic"},{question:"What is the parent class of all Java classes?",shortAnswer:"Object class",explanation:"Every class in Java implicitly extends the Object class, which provides basic methods like toString(), equals(), and hashCode().",hint:"The root of the class hierarchy.",level:"basic"},{question:"Are private members of a parent class inherited by the child class?",shortAnswer:"No",explanation:"Private fields and methods are not inherited. They can only be accessed within the class they are declared. Child classes cannot directly access private members of the parent.",hint:"Private means only the owner can see it.",level:"basic"},{question:"What is the difference between inheritance and composition?",shortAnswer:"Inheritance is 'is-a', composition is 'has-a'.",explanation:"Inheritance creates a parent-child relationship where the child is a specialized version of the parent. Composition means a class contains objects of other classes (e.g., a Car has an Engine).",hint:"'Has-a' vs 'is-a'.",level:"basic"},{question:"Can a class be both a parent and a child at the same time?",shortAnswer:"Yes",explanation:"A class can extend another class (making it a child) and also be extended by other classes (making it a parent). This creates a multilevel inheritance chain.",hint:"Example: A extends B, B extends C → B is both child and parent.",level:"basic",codeExample:"class GrandParent { } class Parent extends GrandParent { } class Child extends Parent { }"},{question:"What happens if you don't specify 'extends' for a class?",shortAnswer:"It implicitly extends Object.",explanation:"If no parent class is specified, Java automatically makes the class a direct child of the Object class.",hint:"Object is the default parent.",level:"basic"},{question:"Why should inheritance be used only for 'is-a' relationships?",shortAnswer:"To maintain logical design and avoid misuse.",explanation:"Using inheritance for non 'is-a' relationships (e.g., a Car inheriting from Engine) leads to confusing, fragile code. Composition is better for 'has-a' relationships.",hint:"If it doesn't feel natural (e.g., 'Manager is an Employee' works, but 'Manager is a Salary' does not).",level:"intermediate"},{question:"What is the Liskov Substitution Principle?",shortAnswer:"Child objects must be substitutable for parent objects.",explanation:"The principle states that if a class is a subclass, it should be usable wherever the parent class is expected without breaking the program. This ensures proper inheritance design.",hint:"A Developer should be able to replace an Employee without issues.",level:"intermediate"},{question:"What is method overriding?",shortAnswer:"Redefining a parent class method in the child class.",explanation:"When a child class provides its own implementation of a method already defined in the parent, it overrides the parent's version. This enables runtime polymorphism.",hint:"Child can change the behavior.",level:"intermediate",codeExample:'class Animal { void sound() { System.out.println("Some sound"); } } class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }'},{question:"Can a child class add new methods not present in the parent?",shortAnswer:"Yes",explanation:"Inheritance allows the child class to extend the parent by adding new fields and methods. This is how specialization works.",hint:"Child can have extra features.",level:"intermediate"},{question:"What is the 'super' keyword used for in inheritance?",shortAnswer:"To refer to the parent class.",explanation:"'super' is used to access parent class methods, variables, or constructors, especially when they are hidden or overridden by the child class.",hint:"Think of 'super' as calling the parent version.",level:"intermediate"},{question:"What is constructor chaining in inheritance?",shortAnswer:"Calling parent constructors from child constructors.",explanation:"Every child constructor implicitly calls the parent's no-argument constructor (super()) as the first statement. If the parent lacks a no-arg constructor, the child must explicitly call a parameterized parent constructor.",hint:"The chain always starts from the top (Object) down to the child.",level:"intermediate"},{question:"Why does Java allow multilevel inheritance but not multiple inheritance with classes?",shortAnswer:"To avoid ambiguity and the diamond problem.",explanation:"Multilevel inheritance (A→B→C) is linear and safe. Multiple inheritance (A inherits from B and C) can cause conflicts if B and C have methods with the same signature. Java uses interfaces to provide multiple inheritance of type without ambiguity.",hint:"Two parents may disagree on the same method.",level:"intermediate"},{question:"What is the difference between method overriding and method overloading?",shortAnswer:"Overriding changes parent method in child; overloading adds same-name methods with different parameters.",explanation:"Overriding occurs in inheritance with same method signature; overloading is within the same class or between classes with different parameter lists. Overriding is runtime polymorphism; overloading is compile-time.",hint:"Override = same name, same parameters, different class. Overload = same name, different parameters.",level:"intermediate"},{question:"Can a final class be inherited?",shortAnswer:"No",explanation:"A class declared as 'final' cannot be extended. This is used to prevent inheritance, often for security or immutability reasons (e.g., String class is final).",hint:"Final stops extension.",level:"intermediate"},{question:"What is the default superclass of an interface?",shortAnswer:"None; interfaces do not extend Object.",explanation:"Interfaces do not have a parent class, but any class implementing an interface still extends Object. However, interface methods implicitly inherit from Object if not declared.",hint:"Interfaces are purely abstract types.",level:"intermediate"},{question:"How does the JVM locate a method when called on a subclass object?",shortAnswer:"Dynamic method dispatch (runtime polymorphism).",explanation:"The JVM uses the actual object's class (not the reference type) to determine which method version to execute. This is why overriding works. The method table of the object is consulted at runtime.",hint:"The object knows who it really is.",level:"expert"},{question:"What is the diamond problem in inheritance?",shortAnswer:"Ambiguity when a class inherits from two classes that have a common ancestor.",explanation:"If classes B and C inherit from A, and D inherits from both B and C, then D would have two paths to A's method, causing conflict. Java prevents this by disallowing multiple class inheritance.",hint:"Shape of a diamond: A at top, B and C in middle, D at bottom.",level:"expert",codeExample:"// Not allowed in Java: class D extends B, C { }"},{question:"How does Java solve the diamond problem for interfaces (default methods)?",shortAnswer:"Explicit resolution using super keyword and precedence rules.",explanation:"If a class implements two interfaces with the same default method, the class must override it or specify which interface's version to use using InterfaceName.super.methodName(). If one interface extends another, the child interface's method wins.",hint:"Java 8+ default methods need resolution.",level:"expert"},{question:"What is the 'protected' access modifier's role in inheritance?",shortAnswer:"It allows access within the same package and by subclasses (even in different packages).",explanation:"Protected members are inherited and can be accessed directly in subclasses. This is more permissive than default (package-private) but more restrictive than public.",hint:"Use protected for methods meant to be overridden but not exposed to all.",level:"expert"},{question:"How does inheritance affect memory layout of an object?",shortAnswer:"The child object contains a complete copy of parent object's fields.",explanation:"When a child object is created, memory is allocated for its own fields plus all inherited fields from all ancestors. The object's layout includes a contiguous block containing all fields, from Object down to the child.",hint:"No separate parent object exists; it's one combined object.",level:"expert"},{question:"What is the 'instanceof' operator and how does it relate to inheritance?",shortAnswer:"It checks whether an object is an instance of a particular class or interface.",explanation:"'instanceof' returns true if the object is of the specified type or any subtype (due to inheritance/implementation). It's used for safe casting and type checking.",hint:"Checks 'is-a' relationship at runtime.",level:"expert",codeExample:"if (obj instanceof Employee) { Employee e = (Employee) obj; }"},{question:"Can you override a static method?",shortAnswer:"No, static methods are hidden, not overridden.",explanation:"Static methods belong to the class, not the instance. If a child class defines a static method with the same signature, it hides the parent's static method, but the version called depends on the reference type, not the object type.",hint:"Static methods are resolved at compile-time, not runtime.",level:"expert"},{question:"What is the 'covariant return type' in method overriding?",shortAnswer:"The overriding method can return a subclass of the original return type.",explanation:"Since Java 5, when overriding a method, you may return a more specific type (subclass) than the parent method's return type. This is called covariant return type and is safe because the child object is still compatible with the parent return type.",hint:"Example: Parent method returns Animal; child can return Dog.",level:"expert",codeExample:"class Parent { Number getValue() { return 0; } } class Child extends Parent { @Override Integer getValue() { return 10; } }"},{question:"What are the design trade-offs between inheritance and composition?",shortAnswer:"Inheritance couples classes tightly; composition offers more flexibility and encapsulation.",explanation:"Inheritance exposes parent implementation to child (fragile base class problem) and is fixed at compile time. Composition allows runtime behavior changes, better testing, and adheres to 'favor composition over inheritance' principle. However, inheritance can be simpler for clear 'is-a' hierarchies.",hint:"Composition = has-a, more modular; inheritance = is-a, more direct.",level:"expert"},{question:"What is the 'sealed' class feature introduced in Java 17?",shortAnswer:"Sealed classes restrict which classes can extend them.",explanation:"A sealed class permits only a specified set of subclasses, giving the author control over the inheritance hierarchy. This is useful for domain modeling and pattern matching.",hint:"You decide who can inherit.",level:"expert",codeExample:"sealed class Shape permits Circle, Rectangle { } final class Circle extends Shape { } final class Rectangle extends Shape { }"}],b=()=>{const[r,l]=d.useState(1);return e.jsxs("div",{className:"w-full max-w-6xl mx-auto px-4 py-8 space-y-8 dark:bg-gray-900 bg-gray-50 transition-colors duration-300",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out] motion-safe:animate-[fadeSlideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-500 pl-4",children:"Concept of Inheritance"}),e.jsxs("p",{className:"text-lg text-gray-700 dark:text-gray-300 leading-relaxed",children:["Inheritance is a fundamental concept in Object-Oriented Programming (OOP) that allows a class to inherit properties and methods from another class. It represents an ",e.jsx("span",{className:"font-semibold text-blue-600 dark:text-blue-400",children:'"is-a"'})," relationship, promoting code reusability and establishing a natural hierarchy."]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.1s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-blue-500 text-3xl",children:"🧬"})," What is Inheritance?"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-4",children:["In object-oriented programming, ",e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"inheritance"})," enables a new class (called the ",e.jsx("strong",{children:"child"})," or ",e.jsx("strong",{children:"subclass"}),") to acquire the fields and methods of an existing class (called the ",e.jsx("strong",{children:"parent"})," or ",e.jsx("strong",{children:"superclass"}),"). The child class can also add new features or override existing ones."]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["Think of it like a family tree: children inherit traits from their parents but can also develop unique characteristics. In programming, this means you can create a general class (like ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded",children:"Vehicle"}),") and then create more specific classes (like ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded",children:"Car"}),", ",e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded",children:"Bike"}),") that reuse and extend the general functionality."]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.2s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.2s] [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"🌍 Real-World Analogy"}),e.jsxs("div",{className:"flex flex-col md:flex-row gap-6 items-center justify-between",children:[e.jsx("div",{className:"flex-1 text-center",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:scale-105 transition-transform duration-300",children:[e.jsxs("svg",{viewBox:"0 0 200 180",className:"w-48 h-48 mx-auto",children:[e.jsx("rect",{x:"50",y:"20",width:"100",height:"60",rx:"8",fill:"#3B82F6",stroke:"#2563EB",strokeWidth:"2"}),e.jsx("text",{x:"100",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Employee"}),e.jsx("text",{x:"100",y:"70",textAnchor:"middle",fill:"white",fontSize:"10",children:"(Parent)"}),e.jsx("line",{x1:"100",y1:"80",x2:"100",y2:"100",stroke:"#F59E0B",strokeWidth:"2",markerEnd:"url(#arrowhead)"}),e.jsx("rect",{x:"30",y:"105",width:"65",height:"55",rx:"6",fill:"#10B981",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"62",y:"130",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Developer"}),e.jsx("text",{x:"62",y:"145",textAnchor:"middle",fill:"white",fontSize:"9",children:"(Child)"}),e.jsx("rect",{x:"105",y:"105",width:"65",height:"55",rx:"6",fill:"#10B981",stroke:"#059669",strokeWidth:"2"}),e.jsx("text",{x:"137",y:"130",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Manager"}),e.jsx("text",{x:"137",y:"145",textAnchor:"middle",fill:"white",fontSize:"9",children:"(Child)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Inheritance Hierarchy"})]})}),e.jsxs("div",{className:"flex-1 space-y-3",children:[e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:["In a school management system, a general class ",e.jsx("strong",{className:"text-blue-600",children:"Employee"})," has properties like ",e.jsx("code",{children:"name"}),", ",e.jsx("code",{children:"id"}),", and methods like ",e.jsx("code",{children:"work()"}),". Specific employee types like ",e.jsx("strong",{className:"text-green-600",children:"Developer"})," and ",e.jsx("strong",{className:"text-green-600",children:"Manager"})," ",e.jsx("span",{className:"font-semibold",children:"inherit"})," these common attributes while adding their own unique features."]}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border-l-4 border-yellow-500",children:e.jsxs("p",{className:"text-sm text-yellow-800 dark:text-yellow-200",children:["💡 ",e.jsx("strong",{children:"Think about:"})," How does inheritance help avoid writing duplicate code for ",e.jsx("code",{children:"name"})," and ",e.jsx("code",{children:"id"})," in both Developer and Manager?"]})})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.3s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.3s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-3",children:"📝 Java Syntax for Inheritance"}),e.jsx("div",{className:"bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-200 overflow-x-auto",children:e.jsx("pre",{className:"whitespace-pre-wrap",children:`// Parent class (Superclass)
public class Employee {
    String name;
    int id;
    
    public void work() {
        System.out.println(name + " is working");
    }
}

// Child class (Subclass) using 'extends' keyword
public class Developer extends Employee {
    String programmingLanguage;
    
    public void writeCode() {
        System.out.println(name + " is writing " + programmingLanguage + " code");
    }
}`})}),e.jsxs("div",{className:"mt-4 grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg",children:[e.jsxs("p",{className:"font-semibold text-gray-900 dark:text-white",children:["🔑 Keyword: ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-600 px-1 rounded",children:"extends"})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Used to declare inheritance. Java supports single inheritance (one parent only)."})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg",children:[e.jsx("p",{className:"font-semibold text-gray-900 dark:text-white",children:"⚙️ Return Type: N/A (class declaration)"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Purpose: Create a hierarchical relationship and enable code reuse."})]})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]  [animation-fill-mode:forwards]",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:u,title:"BasicInheritance.java",highlightLines:[8,14]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800",children:e.jsxs("p",{className:"text-blue-800 dark:text-blue-200 text-sm",children:["🔍 ",e.jsx("strong",{children:"Observe carefully:"})," The Developer class doesn't declare ",e.jsx("code",{children:"name"})," or ",e.jsx("code",{children:"id"}),", but it can access them! Try creating a ",e.jsx("code",{children:"Manager"})," class that extends ",e.jsx("code",{children:"Employee"}),"."]})})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]  [animation-fill-mode:forwards]",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💻 Code Examples 2"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:p,title:"BasicInheritance.java 2",highlightLines:[]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800",children:e.jsx("p",{className:"text-blue-800 dark:text-blue-200 text-sm"})})]})]}),e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]  [animation-fill-mode:forwards]",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💻 Code Examples 3"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:x,title:"BasicInheritance.java 3",highlightLines:[]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800",children:e.jsx("p",{className:"text-blue-800 dark:text-blue-200 text-sm"})})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.5s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.5s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💡 Pro Tips & Industry Habits"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:'Use inheritance for "is-a" relationships only'})," — If a ",e.jsx("code",{children:"Car"})," ",e.jsx("strong",{children:"is a"})," ",e.jsx("code",{children:"Vehicle"}),`, inheritance is appropriate. If it's "has-a" (like `,e.jsx("code",{children:"Car"})," has an ",e.jsx("code",{children:"Engine"}),"), use composition instead."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Keep parent classes generic"})," — The parent should contain common, reusable code. Specific behavior belongs in child classes."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:'Think of inheritance as "specialization"'})," — Each child class becomes a more specific version of the parent."]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.6s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.6s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 rounded-xl shadow-md p-6 border-l-4 border-red-500",children:[e.jsxs("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-red-500 text-2xl",children:"⚠️"})," Common Pitfalls"]}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Using inheritance when composition is better"})," — Many beginners overuse inheritance, leading to rigid designs."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Forgetting that Java doesn't support multiple inheritance"})," — A class cannot extend more than one parent class."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Accessing private members directly"})," — Private fields/methods are NOT inherited. Use protected or public if needed."]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.7s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.7s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 rounded-xl shadow-md p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"✅ Best Practices Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-green-500 rounded-full"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Follow the Liskov Substitution Principle"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-green-500 rounded-full"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Use meaningful class names"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-green-500 rounded-full"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Document inheritance relationships"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-4 h-4 bg-green-500 rounded-full"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Prefer composition over inheritance when uncertain"})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.8s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.8s]  [animation-fill-mode:forwards]",children:e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/10 rounded-xl shadow-md p-6",children:[e.jsx("h2",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-3",children:"📋 Student Checklist"}),e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{className:"flex items-center gap-2 text-gray-700 dark:text-gray-300",children:"□ I understand what inheritance is and why it's used"}),e.jsxs("li",{className:"flex items-center gap-2 text-gray-700 dark:text-gray-300",children:["□ I know the syntax: ",e.jsx("code",{children:"class Child extends Parent"})]}),e.jsx("li",{className:"flex items-center gap-2 text-gray-700 dark:text-gray-300",children:'□ I can identify "is-a" relationships in real-world scenarios'}),e.jsx("li",{className:"flex items-center gap-2 text-gray-700 dark:text-gray-300",children:"□ I understand that private members are not inherited"})]})]})}),e.jsx(h,{title:"Inheritance FAQs",questions:g}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.9s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.9s]  [animation-fill-mode:forwards]",children:e.jsx(c,{note:"Inheritance is a powerful tool, but it's often misunderstood. Emphasize the 'is-a' relationship vs 'has-a'. Use analogies like 'Student (Swadeep) is a Person' or 'Tuhina is a Learner'. Point out that while inheritance promotes reusability, overuse can lead to brittle hierarchies. Always ask: 'Does the child truly need ALL parent behaviors?' If not, composition might be better. Show students how inheritance appears in Java's own libraries — every class extends Object!"})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700",children:e.jsxs("p",{children:["💭 ",e.jsx("strong",{children:"Hint:"})," Before moving to the next topic, try creating a ",e.jsx("code",{children:"Student"})," class that extends ",e.jsx("code",{children:"Person"}),". Add properties like ",e.jsx("code",{children:"grade"})," and ",e.jsx("code",{children:"rollNumber"}),"."]})}),e.jsx("style",{jsx:!0,children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`// Single Inheritance Example\r
class Student {\r
    String name;\r
    int rollNumber;\r
    \r
    public void study() {\r
        System.out.println(name + " is studying");\r
    }\r
    \r
    public void displayInfo() {\r
        System.out.println("Student: " + name + ", Roll No: " + rollNumber);\r
    }\r
}\r
\r
class CollegeStudent extends Student {\r
    String collegeName;\r
    String major;\r
    \r
    public void attendLecture() {\r
        System.out.println(name + " is attending " + major + " lecture at " + collegeName);\r
    }\r
    \r
    public void submitAssignment() {\r
        System.out.println(name + " submitted assignment in " + major);\r
    }\r
}\r
\r
public class SingleInheritance {\r
    public static void main(String[] args) {\r
        // Creating object of child class\r
        CollegeStudent student = new CollegeStudent();\r
        \r
        // Setting inherited properties\r
        student.name = "Swadeep";\r
        student.rollNumber = 42;\r
        student.collegeName = "Barrackpore Engineering College";\r
        student.major = "Computer Science";\r
        \r
        // Calling inherited method\r
        student.displayInfo();\r
        student.study();\r
        \r
        // Calling child-specific methods\r
        student.attendLecture();\r
        student.submitAssignment();\r
    }\r
}`,f=`// Multilevel Inheritance Example\r
class Person {\r
    String name;\r
    int age;\r
    String address;\r
    \r
    public void introduce() {\r
        System.out.println("Hi, I'm " + name + " from " + address);\r
    }\r
    \r
    public void celebrateBirthday() {\r
        age++;\r
        System.out.println(name + " is now " + age + " years old!");\r
    }\r
}\r
\r
class Employee extends Person {\r
    int employeeId;\r
    String department;\r
    double salary;\r
    \r
    public void work() {\r
        System.out.println(name + " is working in " + department + " department");\r
    }\r
    \r
    public void attendMeeting() {\r
        System.out.println(name + " is attending department meeting");\r
    }\r
    \r
    public void getSalary() {\r
        System.out.println(name + " received salary: ₹" + salary);\r
    }\r
}\r
\r
class Manager extends Employee {\r
    int teamSize;\r
    String projectName;\r
    \r
    public void conductReview() {\r
        System.out.println(name + " is conducting performance review for " + teamSize + " team members");\r
    }\r
    \r
    public void manageProject() {\r
        System.out.println(name + " is managing project: " + projectName);\r
    }\r
    \r
    public void assignTasks() {\r
        System.out.println(name + " assigned tasks to the team");\r
    }\r
    \r
    @Override\r
    public void work() {\r
        System.out.println(name + " is managing and guiding the team on " + projectName);\r
    }\r
}\r
\r
public class MultilevelInheritance {\r
    public static void main(String[] args) {\r
        System.out.println("=== Multilevel Inheritance Demo ===\\n");\r
        \r
        // Creating Manager object (Bottom of chain)\r
        Manager manager = new Manager();\r
        \r
        // Setting properties from all levels\r
        manager.name = "Abhronila";\r
        manager.age = 35;\r
        manager.address = "Shyamnagar";\r
        manager.employeeId = 1001;\r
        manager.department = "Software Development";\r
        manager.salary = 85000;\r
        manager.teamSize = 8;\r
        manager.projectName = "School Management System";\r
        \r
        // Methods from Person level\r
        manager.introduce();\r
        manager.celebrateBirthday();\r
        \r
        // Methods from Employee level\r
        manager.attendMeeting();\r
        manager.getSalary();\r
        \r
        // Overridden method\r
        manager.work();\r
        \r
        // Methods from Manager level\r
        manager.conductReview();\r
        manager.manageProject();\r
        manager.assignTasks();\r
        \r
        System.out.println("\\n--- Inheritance Chain ---");\r
        System.out.println("Manager → Employee → Person");\r
        System.out.println("Manager inherits from Employee which inherits from Person");\r
    }\r
}`,v=`// Hierarchical Inheritance Example\r
class Shape {\r
    String color;\r
    String name;\r
    \r
    public void displayColor() {\r
        System.out.println("This " + name + " is " + color + " in color");\r
    }\r
    \r
    public void draw() {\r
        System.out.println("Drawing " + name);\r
    }\r
}\r
\r
class Circle extends Shape {\r
    double radius;\r
    \r
    public double calculateArea() {\r
        return Math.PI * radius * radius;\r
    }\r
    \r
    public double calculateCircumference() {\r
        return 2 * Math.PI * radius;\r
    }\r
    \r
    @Override\r
    public void draw() {\r
        System.out.println("Drawing a circle with radius " + radius);\r
    }\r
}\r
\r
class Rectangle extends Shape {\r
    double length;\r
    double width;\r
    \r
    public double calculateArea() {\r
        return length * width;\r
    }\r
    \r
    public double calculatePerimeter() {\r
        return 2 * (length + width);\r
    }\r
    \r
    @Override\r
    public void draw() {\r
        System.out.println("Drawing a rectangle of size " + length + " x " + width);\r
    }\r
}\r
\r
class Triangle extends Shape {\r
    double base;\r
    double height;\r
    \r
    public double calculateArea() {\r
        return 0.5 * base * height;\r
    }\r
    \r
    public void displayType() {\r
        System.out.println("This is a triangle shape");\r
    }\r
    \r
    @Override\r
    public void draw() {\r
        System.out.println("Drawing a triangle with base " + base + " and height " + height);\r
    }\r
}\r
\r
public class HierarchicalInheritance {\r
    public static void main(String[] args) {\r
        System.out.println("=== Hierarchical Inheritance Demo ===\\n");\r
        \r
        // Creating Circle object\r
        Circle circle = new Circle();\r
        circle.name = "Circle";\r
        circle.color = "Red";\r
        circle.radius = 5.0;\r
        circle.displayColor();\r
        circle.draw();\r
        System.out.println("Area: " + circle.calculateArea());\r
        System.out.println("Circumference: " + circle.calculateCircumference());\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Creating Rectangle object\r
        Rectangle rectangle = new Rectangle();\r
        rectangle.name = "Rectangle";\r
        rectangle.color = "Blue";\r
        rectangle.length = 10.0;\r
        rectangle.width = 6.0;\r
        rectangle.displayColor();\r
        rectangle.draw();\r
        System.out.println("Area: " + rectangle.calculateArea());\r
        System.out.println("Perimeter: " + rectangle.calculatePerimeter());\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Creating Triangle object\r
        Triangle triangle = new Triangle();\r
        triangle.name = "Triangle";\r
        triangle.color = "Green";\r
        triangle.base = 8.0;\r
        triangle.height = 5.0;\r
        triangle.displayColor();\r
        triangle.draw();\r
        System.out.println("Area: " + triangle.calculateArea());\r
        triangle.displayType();\r
        \r
        System.out.println("\\n--- Inheritance Relationship ---");\r
        System.out.println("Circle, Rectangle, and Triangle all inherit from Shape");\r
        System.out.println("Each has its own specialized methods while sharing common ones");\r
    }\r
}`,w=`// Complete Real-World School System Example\r
class Person {\r
    String name;\r
    int age;\r
    String phoneNumber;\r
    String email;\r
    \r
    public Person() {\r
        System.out.println("Creating a new person...");\r
    }\r
    \r
    public void introduce() {\r
        System.out.println("Hello! I'm " + name + ", age " + age);\r
    }\r
    \r
    public void contact() {\r
        System.out.println("Contact " + name + " at: " + phoneNumber + " or " + email);\r
    }\r
}\r
\r
// Single Inheritance: Student extends Person\r
class Student extends Person {\r
    int rollNumber;\r
    String grade;\r
    double[] marks = new double[5];\r
    \r
    public void study() {\r
        System.out.println(name + " is studying for " + grade + " grade");\r
    }\r
    \r
    public void takeExam() {\r
        System.out.println(name + " is taking final exams");\r
    }\r
    \r
    public double calculatePercentage() {\r
        double total = 0;\r
        for(double mark : marks) {\r
            total += mark;\r
        }\r
        return total / marks.length;\r
    }\r
}\r
\r
// Multilevel Inheritance: CollegeStudent extends Student\r
class CollegeStudent extends Student {\r
    String collegeName;\r
    String major;\r
    int semester;\r
    \r
    public void attendSeminar() {\r
        System.out.println(name + " attending " + major + " seminar at " + collegeName);\r
    }\r
    \r
    public void submitThesis() {\r
        System.out.println(name + " submitting thesis proposal");\r
    }\r
    \r
    @Override\r
    public void study() {\r
        System.out.println(name + " is studying " + major + " subjects for semester " + semester);\r
    }\r
}\r
\r
// Hierarchical Inheritance: Teacher extends Person\r
class Teacher extends Person {\r
    String employeeId;\r
    String subject;\r
    double salary;\r
    \r
    public void teach() {\r
        System.out.println("Teacher " + name + " is teaching " + subject);\r
    }\r
    \r
    public void gradePapers() {\r
        System.out.println(name + " is grading " + subject + " papers");\r
    }\r
    \r
    public void takeAttendance() {\r
        System.out.println(name + " taking attendance for " + subject + " class");\r
    }\r
}\r
\r
// Hierarchical Inheritance: Staff extends Person\r
class Staff extends Person {\r
    String staffId;\r
    String role;\r
    String shift;\r
    \r
    public void performDuty() {\r
        System.out.println(name + " performing " + role + " duties during " + shift + " shift");\r
    }\r
    \r
    public void manageFacilities() {\r
        System.out.println(name + " is managing school facilities");\r
    }\r
}\r
\r
public class RealWorldInheritance {\r
    public static void main(String[] args) {\r
        System.out.println("=== Real-World School System ===\\n");\r
        \r
        // Hierarchical: Teacher from Shyamnagar\r
        Teacher teacher = new Teacher();\r
        teacher.name = "Abhronila";\r
        teacher.age = 32;\r
        teacher.phoneNumber = "9876543210";\r
        teacher.email = "abhronila@school.edu";\r
        teacher.employeeId = "TCH101";\r
        teacher.subject = "Computer Science";\r
        teacher.salary = 65000;\r
        \r
        teacher.introduce();\r
        teacher.teach();\r
        teacher.gradePapers();\r
        teacher.contact();\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Single Inheritance: Student from Barrackpore\r
        Student student = new Student();\r
        student.name = "Swadeep";\r
        student.age = 16;\r
        student.phoneNumber = "9876543211";\r
        student.email = "swadeep@student.edu";\r
        student.rollNumber = 25;\r
        student.grade = "10th";\r
        student.marks = new double[]{85, 90, 88, 92, 87};\r
        \r
        student.introduce();\r
        student.study();\r
        student.takeExam();\r
        System.out.println("Percentage: " + student.calculatePercentage() + "%");\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Multilevel Inheritance: CollegeStudent from Naihati\r
        CollegeStudent collegeStudent = new CollegeStudent();\r
        collegeStudent.name = "Tuhina";\r
        collegeStudent.age = 19;\r
        collegeStudent.phoneNumber = "9876543212";\r
        collegeStudent.email = "tuhina@university.edu";\r
        collegeStudent.rollNumber = 101;\r
        collegeStudent.grade = "College";\r
        collegeStudent.collegeName = "Naihati University";\r
        collegeStudent.major = "Computer Science";\r
        collegeStudent.semester = 3;\r
        \r
        collegeStudent.introduce();\r
        collegeStudent.study();\r
        collegeStudent.attendSeminar();\r
        collegeStudent.submitThesis();\r
        collegeStudent.contact();\r
        \r
        System.out.println("\\n--- --- ---\\n");\r
        \r
        // Hierarchical: Staff from Ichapur\r
        Staff staff = new Staff();\r
        staff.name = "Debangshu";\r
        staff.age = 28;\r
        staff.phoneNumber = "9876543213";\r
        staff.email = "debangshu@school.edu";\r
        staff.staffId = "STF202";\r
        staff.role = "Librarian";\r
        staff.shift = "Morning";\r
        \r
        staff.introduce();\r
        staff.performDuty();\r
        staff.manageFacilities();\r
        \r
        System.out.println("\\n=== Inheritance Types Summary ===");\r
        System.out.println("1. Single: Student → CollegeStudent");\r
        System.out.println("2. Multilevel: Person → Student → CollegeStudent");\r
        System.out.println("3. Hierarchical: Person → Teacher, Person → Staff, Person → Student");\r
        System.out.println("\\nNote: Java supports Single, Multilevel, and Hierarchical only!");\r
    }\r
}`,j=[{question:"What is single inheritance?",shortAnswer:"One child inherits from one parent.",explanation:"In single inheritance, a class extends only one parent class and inherits its properties and methods.",hint:"One parent → one child",level:"basic",codeExample:"class Parent { } class Child extends Parent { }"},{question:"What is multilevel inheritance?",shortAnswer:"A chain of inheritance.",explanation:"In multilevel inheritance, a class inherits from another class, which itself inherits from another class, forming a chain.",hint:"Grandparent → Parent → Child",level:"basic",codeExample:"class GrandParent { } class Parent extends GrandParent { } class Child extends Parent { }"},{question:"What is hierarchical inheritance?",shortAnswer:"Multiple children inherit from one parent.",explanation:"In hierarchical inheritance, multiple classes inherit from a single parent class.",hint:"One parent → many children",level:"basic",codeExample:"class Parent { } class ChildA extends Parent { } class ChildB extends Parent { }"},{question:"Which inheritance type is most simple?",shortAnswer:"Single inheritance.",explanation:"Single inheritance is simplest because it involves only one parent and one child class.",hint:"No complexity",level:"basic"},{question:"Does Java support multiple inheritance using classes?",shortAnswer:"No.",explanation:"Java does not support multiple inheritance using classes to avoid ambiguity problems.",hint:"Diamond problem",level:"basic"},{question:"Which keyword is used for inheritance in Java?",shortAnswer:"extends",explanation:"The 'extends' keyword is used to inherit properties and methods from a parent class.",hint:"extends keyword",level:"basic"},{question:"Can a class have more than one child in hierarchical inheritance?",shortAnswer:"Yes.",explanation:"One parent class can have multiple child classes inheriting from it.",hint:"Multiple subclasses",level:"basic"},{question:"What is the benefit of inheritance?",shortAnswer:"Code reuse.",explanation:"Inheritance allows reuse of code and reduces redundancy.",hint:"Avoid duplication",level:"basic"},{question:"Can a class extend itself?",shortAnswer:"No.",explanation:"A class cannot inherit from itself as it creates circular dependency.",hint:"Logical error",level:"basic"},{question:"What is the top-most class in Java inheritance?",shortAnswer:"Object class.",explanation:"Every class in Java implicitly extends the Object class.",hint:"Root class",level:"basic"},{question:"What happens in multilevel inheritance method overriding?",shortAnswer:"Closest method is called.",explanation:"The method in the most derived class overrides all previous implementations.",hint:"Child has priority",level:"intermediate"},{question:"Can hierarchical inheritance lead to code duplication?",shortAnswer:"No, it reduces duplication.",explanation:"Common code is placed in parent class and reused by all child classes.",hint:"Shared parent",level:"intermediate"},{question:"How does constructor chaining work in multilevel inheritance?",shortAnswer:"From top to bottom.",explanation:"Constructors are called in order from parent to child using super().",hint:"Top-down execution",level:"intermediate"},{question:"Can we combine single and multilevel inheritance?",shortAnswer:"Yes.",explanation:"Inheritance types can be combined to create complex class hierarchies.",hint:"Hybrid structure",level:"intermediate"},{question:"What is method resolution order in multilevel inheritance?",shortAnswer:"Child → Parent → Grandparent.",explanation:"Java searches for method from current class up the inheritance chain.",hint:"Bottom-up search",level:"intermediate"},{question:"Can we override methods in hierarchical inheritance?",shortAnswer:"Yes.",explanation:"Each child class can override parent methods independently.",hint:"Different behaviors",level:"intermediate"},{question:"Is multilevel inheritance allowed in Java?",shortAnswer:"Yes.",explanation:"Java fully supports multilevel inheritance through class chaining.",hint:"Chain allowed",level:"intermediate"},{question:"Can we use super keyword in multilevel inheritance?",shortAnswer:"Yes.",explanation:"super can access immediate parent class members.",hint:"Direct parent only",level:"intermediate"},{question:"What is ambiguity problem in inheritance?",shortAnswer:"Confusion due to multiple inheritance.",explanation:"Occurs when a class inherits same method from multiple parents.",hint:"Diamond problem",level:"intermediate"},{question:"Why Java avoids multiple inheritance with classes?",shortAnswer:"To avoid ambiguity.",explanation:"Multiple inheritance can create confusion in method resolution.",hint:"Conflict issue",level:"intermediate"},{question:"How does JVM handle method lookup in multilevel inheritance?",shortAnswer:"Dynamic method dispatch.",explanation:"JVM determines method at runtime by checking actual object type.",hint:"Runtime decision",level:"expert"},{question:"What happens if same method exists in all levels?",shortAnswer:"Child version executes.",explanation:"Overridden method in child class overrides all previous versions.",hint:"Latest override wins",level:"expert"},{question:"Can hierarchical inheritance improve maintainability?",shortAnswer:"Yes.",explanation:"Common logic in parent improves maintainability and reduces duplication.",hint:"Centralized logic",level:"expert"},{question:"What is tight coupling in inheritance?",shortAnswer:"Strong dependency between classes.",explanation:"Child class depends heavily on parent implementation.",hint:"Risk in design",level:"expert"},{question:"How does inheritance affect memory allocation?",shortAnswer:"Single object contains all members.",explanation:"Child object contains inherited properties in memory layout.",hint:"Single object model",level:"expert"},{question:"Can multilevel inheritance cause performance issues?",shortAnswer:"Slightly, but negligible.",explanation:"Long inheritance chains may slightly affect lookup time.",hint:"Deep hierarchy",level:"expert"},{question:"What is diamond problem in inheritance?",shortAnswer:"Ambiguity in multiple inheritance.",explanation:"Occurs when two classes inherit from same parent and child inherits both.",hint:"Multiple paths",level:"expert"},{question:"How is diamond problem solved in Java?",shortAnswer:"Using interfaces.",explanation:"Java avoids it by not allowing multiple inheritance with classes.",hint:"Interfaces only",level:"expert"},{question:"Can hierarchical inheritance affect polymorphism?",shortAnswer:"Yes.",explanation:"Different child classes can provide different implementations of same method.",hint:"Same method, different behavior",level:"expert"},{question:"What is best practice for inheritance design?",shortAnswer:"Use when 'is-a' relationship exists.",explanation:"Inheritance should represent real-world relationships and avoid misuse.",hint:"is-a relationship",level:"expert"}],S=()=>{const[r,l]=d.useState("single");return e.jsxs("div",{className:"w-full max-w-6xl mx-auto px-4 py-8 space-y-8 dark:bg-gray-900 bg-gray-50 transition-colors duration-300",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out] motion-safe:animate-[fadeSlideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-500 pl-4",children:"Types of Inheritance in Java"}),e.jsxs("p",{className:"text-lg text-gray-700 dark:text-gray-300 leading-relaxed",children:["Java supports three main types of inheritance: ",e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"Single"}),",",e.jsx("strong",{className:"text-green-600 dark:text-green-400",children:" Multilevel"}),", and",e.jsx("strong",{className:"text-purple-600 dark:text-purple-400",children:" Hierarchical"}),". Understanding when to use each type is crucial for building scalable, maintainable applications."]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.1s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-center",children:"📊 Explore Inheritance Types"}),e.jsxs("div",{className:"flex flex-wrap gap-4 justify-center mb-8",children:[e.jsx("button",{onClick:()=>l("single"),className:o("px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105",r==="single"?"bg-blue-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"🔷 Single Inheritance"}),e.jsx("button",{onClick:()=>l("multilevel"),className:o("px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105",r==="multilevel"?"bg-green-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"📚 Multilevel Inheritance"}),e.jsx("button",{onClick:()=>l("hierarchical"),className:o("px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105",r==="hierarchical"?"bg-purple-500 text-white shadow-lg":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"🌳 Hierarchical Inheritance"})]}),e.jsxs("div",{className:"bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg p-6 mb-6",children:[r==="single"&&e.jsxs("div",{className:"text-center",children:[e.jsxs("svg",{viewBox:"0 0 500 300",className:"w-full max-w-md mx-auto",children:[e.jsx("rect",{x:"175",y:"30",width:"150",height:"60",rx:"8",fill:"#3B82F6",stroke:"#2563EB",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"65",textAnchor:"middle",fill:"white",fontSize:"16",fontWeight:"bold",children:"Parent Class"}),e.jsx("line",{x1:"250",y1:"90",x2:"250",y2:"140",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",fill:"freeze"})}),e.jsx("rect",{x:"175",y:"150",width:"150",height:"60",rx:"8",fill:"#10B981",stroke:"#059669",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"1s",fill:"freeze"})}),e.jsx("text",{x:"250",y:"185",textAnchor:"middle",fill:"white",fontSize:"16",fontWeight:"bold",children:"Child Class"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 mt-4",children:[e.jsx("strong",{children:"Single Inheritance:"})," One parent → One child (simplest form)"]})]}),r==="multilevel"&&e.jsxs("div",{className:"text-center",children:[e.jsxs("svg",{viewBox:"0 0 500 400",className:"w-full max-w-md mx-auto",children:[e.jsx("rect",{x:"175",y:"20",width:"150",height:"55",rx:"8",fill:"#3B82F6",stroke:"#2563EB",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"52",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"GrandParent"}),e.jsx("line",{x1:"250",y1:"75",x2:"250",y2:"120",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead2)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",fill:"freeze"})}),e.jsx("rect",{x:"175",y:"130",width:"150",height:"55",rx:"8",fill:"#10B981",stroke:"#059669",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"0.5s",fill:"freeze"})}),e.jsx("text",{x:"250",y:"162",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Parent"}),e.jsx("line",{x1:"250",y1:"185",x2:"250",y2:"230",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead2)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"1s",fill:"freeze"})}),e.jsx("rect",{x:"175",y:"240",width:"150",height:"55",rx:"8",fill:"#8B5CF6",stroke:"#6D28D9",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"1.5s",fill:"freeze"})}),e.jsx("text",{x:"250",y:"272",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Child"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead2",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 mt-4",children:[e.jsx("strong",{children:"Multilevel Inheritance:"})," Chain of inheritance (GrandParent → Parent → Child)"]})]}),r==="hierarchical"&&e.jsxs("div",{className:"text-center",children:[e.jsxs("svg",{viewBox:"0 0 500 350",className:"w-full max-w-md mx-auto",children:[e.jsx("rect",{x:"175",y:"20",width:"150",height:"55",rx:"8",fill:"#3B82F6",stroke:"#2563EB",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"52",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Parent Class"}),e.jsx("line",{x1:"175",y1:"75",x2:"100",y2:"140",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead3)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",fill:"freeze"})}),e.jsx("line",{x1:"250",y1:"75",x2:"250",y2:"140",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead3)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"0.5s",fill:"freeze"})}),e.jsx("line",{x1:"325",y1:"75",x2:"400",y2:"140",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowhead3)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",begin:"1s",fill:"freeze"})}),e.jsx("rect",{x:"50",y:"150",width:"100",height:"55",rx:"8",fill:"#10B981",stroke:"#059669",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"1.5s",fill:"freeze"})}),e.jsx("text",{x:"100",y:"182",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Child 1"}),e.jsx("rect",{x:"200",y:"150",width:"100",height:"55",rx:"8",fill:"#10B981",stroke:"#059669",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"2s",fill:"freeze"})}),e.jsx("text",{x:"250",y:"182",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Child 2"}),e.jsx("rect",{x:"350",y:"150",width:"100",height:"55",rx:"8",fill:"#10B981",stroke:"#059669",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"2.5s",fill:"freeze"})}),e.jsx("text",{x:"400",y:"182",textAnchor:"middle",fill:"white",fontSize:"12",fontWeight:"bold",children:"Child 3"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead3",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]}),e.jsxs("p",{className:"text-gray-600 dark:text-gray-400 mt-4",children:[e.jsx("strong",{children:"Hierarchical Inheritance:"})," One parent → Multiple children"]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.2s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.2s]",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-t-4 border-blue-500",children:[e.jsx("div",{className:"text-4xl mb-3",children:"🔷"}),e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-2",children:"Single Inheritance"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mb-3",children:"One parent, one child"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"A class inherits from exactly one parent class. This is the simplest form and most common in Java."}),e.jsx("div",{className:"mt-3 p-2 bg-gray-100 dark:bg-gray-700 rounded font-mono text-xs",children:e.jsx("code",{children:"class Child extends Parent "})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-t-4 border-green-500",children:[e.jsx("div",{className:"text-4xl mb-3",children:"📚"}),e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-2",children:"Multilevel Inheritance"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mb-3",children:"Chain of inheritance"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"A chain of inheritance where a class inherits from another class, which itself inherits from another class."}),e.jsx("div",{className:"mt-3 p-2 bg-gray-100 dark:bg-gray-700 rounded font-mono text-xs",children:e.jsx("code",{children:"class A → class B extends A → class C extends B"})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-t-4 border-purple-500",children:[e.jsx("div",{className:"text-4xl mb-3",children:"🌳"}),e.jsx("h3",{className:"text-xl font-bold text-gray-900 dark:text-white mb-2",children:"Hierarchical Inheritance"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm mb-3",children:"One parent, multiple children"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:"Multiple child classes inherit from a single parent class. Promotes code reuse across siblings."}),e.jsx("div",{className:"mt-3 p-2 bg-gray-100 dark:bg-gray-700 rounded font-mono text-xs",children:e.jsxs("code",{children:["class A "," → class B extends A, class C extends A"]})})]})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.3s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.3s]",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-6",children:[e.jsx(t,{fileModule:y,title:"SingleInheritance.java - Student & CollegeStudent Example",highlightLines:[8,9,18]}),e.jsx(t,{fileModule:f,title:"MultilevelInheritance.java - Person → Employee → Manager Example",highlightLines:[8,9,10,30,31]}),e.jsx(t,{fileModule:v,title:"HierarchicalInheritance.java - Shape → Circle, Rectangle, Triangle",highlightLines:[8,9,21,31,41]}),e.jsx(t,{fileModule:w,title:"RealWorldInheritance.java - Complete School System",highlightLines:[12,13,14,15]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 overflow-x-auto",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"📊 Comparison Table"}),e.jsxs("table",{className:"w-full text-left",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-gray-900 dark:text-white",children:"Feature"}),e.jsx("th",{className:"p-3 text-gray-900 dark:text-white",children:"Single"}),e.jsx("th",{className:"p-3 text-gray-900 dark:text-white",children:"Multilevel"}),e.jsx("th",{className:"p-3 text-gray-900 dark:text-white",children:"Hierarchical"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300",children:[e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Number of parents"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"1"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"1 (chain)"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"1"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300",children:[e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Number of children"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"1"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"1"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Multiple"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300",children:[e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Levels"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"2"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"3+"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"2"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300",children:[e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Complexity"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Low"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Medium"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Medium"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300",children:[e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Use case"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Simple extension"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Chain of specialization"}),e.jsx("td",{className:"p-3 text-gray-700 dark:text-gray-300",children:"Multiple specialized versions"})]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.5s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💡 Pro Tips & Best Practices"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Keep hierarchies shallow:"})," Deep inheritance (more than 3-4 levels) makes code hard to maintain and debug."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Use hierarchical inheritance"})," when multiple classes share common behavior but have their own specializations."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Single inheritance is safest"})," — Java's limitation to single inheritance prevents the diamond problem."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Think about future extensions:"})," Design parent classes keeping in mind they might have multiple children."]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.6s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-red-500",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Creating unnecessarily deep hierarchies:"})," If you find yourself at level 5+, reconsider your design."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Forgetting that Java doesn't support multiple inheritance:"})," Use interfaces instead."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Circular inheritance attempts:"})," A class cannot extend itself, directly or indirectly."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"IDE Error:"}),' "Cycle detected in inheritance hierarchy" - Fix by removing circular dependency.']})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.7s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-3",children:"📋 Student Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I understand Single Inheritance"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I understand Multilevel Inheritance"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I understand Hierarchical Inheritance"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I can choose the right type for a scenario"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I know Java doesn't support multiple inheritance"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I can identify inheritance types in code"})]})]})]})}),e.jsx(h,{title:"Types of Inheritance FAQs",questions:j}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.8s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.8s]",children:e.jsx(c,{note:"When teaching inheritance types, use real-world analogies that resonate with students from Barrackpore, Shyamnagar, Ichapur, and Naihati. Single inheritance is like a parent-child relationship (Tuhina inherits from her mother). Multilevel is like grandparents → parents → children (The Chatterjee family tradition passed down). Hierarchical is like a teacher (Abhronila) having multiple students (Swadeep, Debangshu). Emphasize that while multilevel can be powerful, students shouldn't go beyond 3-4 levels. Use the shape hierarchy example (Shape → Circle, Rectangle, Triangle) to show practical hierarchical inheritance."})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300 p-3 rounded",children:e.jsxs("p",{children:["💭 ",e.jsx("strong",{children:"Think about:"})," Which inheritance type would you use for: Animal → Dog → Puppy? What about Vehicle → Car, Bike, Truck?"]})}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate\\[fadeSlideUp.*\\] {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `})]})},F=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),k=`// Basic Method Overriding Example\r
class Animal {\r
    String name;\r
    int age;\r
    \r
    public void makeSound() {\r
        System.out.println(name + " makes a generic animal sound");\r
    }\r
    \r
    public void move() {\r
        System.out.println(name + " moves in some way");\r
    }\r
    \r
    public void eat() {\r
        System.out.println(name + " is eating");\r
    }\r
}\r
\r
class Dog extends Animal {\r
    String breed;\r
    \r
    @Override\r
    public void makeSound() {\r
        System.out.println(name + " the " + breed + " barks: Woof! Woof!");\r
    }\r
    \r
    @Override\r
    public void move() {\r
        System.out.println(name + " runs on four legs");\r
    }\r
    \r
    // New method specific to Dog\r
    public void wagTail() {\r
        System.out.println(name + " is wagging tail happily!");\r
    }\r
}\r
\r
class Cat extends Animal {\r
    String color;\r
    \r
    @Override\r
    public void makeSound() {\r
        System.out.println(name + " the " + color + " cat meows: Meow! Meow!");\r
    }\r
    \r
    @Override\r
    public void move() {\r
        System.out.println(name + " walks silently");\r
    }\r
    \r
    public void climb() {\r
        System.out.println(name + " is climbing a tree");\r
    }\r
}\r
\r
public class BasicMethodOverriding {\r
    public static void main(String[] args) {\r
        System.out.println("=== Method Overriding Demo ===\\n");\r
        \r
        // Dog object\r
        Dog dog = new Dog();\r
        dog.name = "Tommy";\r
        dog.age = 3;\r
        dog.breed = "Golden Retriever";\r
        \r
        System.out.println("--- Dog Behavior ---");\r
        dog.makeSound();  // Overridden\r
        dog.move();       // Overridden\r
        dog.eat();        // Inherited\r
        dog.wagTail();    // Own method\r
        \r
        System.out.println("\\n--- Cat Behavior ---");\r
        \r
        // Cat object\r
        Cat cat = new Cat();\r
        cat.name = "Whiskers";\r
        cat.age = 2;\r
        cat.color = "White";\r
        \r
        cat.makeSound();  // Overridden\r
        cat.move();       // Overridden\r
        cat.eat();        // Inherited\r
        cat.climb();      // Own method\r
        \r
        System.out.println("\\n--- Polymorphism in Action ---");\r
        // Parent reference, child object\r
        Animal animal1 = new Dog();\r
        Animal animal2 = new Cat();\r
        \r
        animal1.name = "Buddy";\r
        animal2.name = "Mittens";\r
        \r
        animal1.makeSound();  // Calls Dog's version\r
        animal2.makeSound();  // Calls Cat's version\r
    }\r
}`,N=`// Demonstrating the importance of @Override annotation\r
class Parent {\r
    public void display() {\r
        System.out.println("Parent display method");\r
    }\r
    \r
    public void calculate(int x, int y) {\r
        System.out.println("Parent calculate: " + (x + y));\r
    }\r
    \r
    public Number getValue() {\r
        return 100;\r
    }\r
}\r
\r
class Child extends Parent {\r
    // CORRECT: Overriding with @Override\r
    @Override\r
    public void display() {\r
        System.out.println("Child display method - OVERRIDDEN");\r
    }\r
    \r
    // WRONG: This is OVERLOADING, not OVERRIDING (different parameters)\r
    // Without @Override, this compiles but doesn't override!\r
    // @Override  // Uncommenting this would cause compilation error\r
    public void calculate(int x, int y, int z) {\r
        System.out.println("Child calculate: " + (x + y + z));\r
    }\r
    \r
    // CORRECT: Overriding with covariant return type\r
    @Override\r
    public Integer getValue() {\r
        return 200;\r
    }\r
    \r
    // Common mistake: Misspelled method name\r
    // @Override\r
    // public void disply() {  // ERROR! No such method in parent\r
    //     System.out.println("This won't override anything");\r
    // }\r
}\r
\r
public class OverrideAnnotation {\r
    public static void main(String[] args) {\r
        System.out.println("=== @Override Annotation Demo ===\\n");\r
        \r
        Child child = new Child();\r
        \r
        // This calls the overridden method\r
        child.display();\r
        \r
        // This calls Parent's method (not overridden)\r
        child.calculate(5, 10);\r
        \r
        // This calls Child's overloaded method\r
        child.calculate(5, 10, 15);\r
        \r
        // Demonstrating covariant return type\r
        Number num = child.getValue();\r
        System.out.println("Value: " + num);\r
        System.out.println("Type: " + num.getClass().getSimpleName());\r
        \r
        System.out.println("\\n--- Why @Override is Important ---");\r
        System.out.println("1. Compiler catches spelling mistakes");\r
        System.out.println("2. Compiler catches parameter mismatches");\r
        System.out.println("3. Makes code more readable");\r
        System.out.println("4. Ensures you're actually overriding");\r
    }\r
}`,C=`// Real-world method overriding in a School System\r
class Employee {\r
    protected String name;\r
    protected int id;\r
    protected double salary;\r
    \r
    public Employee(String name, int id, double salary) {\r
        this.name = name;\r
        this.id = id;\r
        this.salary = salary;\r
    }\r
    \r
    public void work() {\r
        System.out.println(name + " (ID: " + id + ") is working");\r
    }\r
    \r
    public double calculateBonus() {\r
        // Base bonus: 5% of salary\r
        return salary * 0.05;\r
    }\r
    \r
    public void displayInfo() {\r
        System.out.println("Employee: " + name);\r
        System.out.println("ID: " + id);\r
        System.out.println("Salary: ₹" + salary);\r
        System.out.println("Bonus: ₹" + calculateBonus());\r
    }\r
}\r
\r
class Teacher extends Employee {\r
    private String subject;\r
    private String department;\r
    \r
    public Teacher(String name, int id, double salary, String subject, String department) {\r
        super(name, id, salary);\r
        this.subject = subject;\r
        this.department = department;\r
    }\r
    \r
    @Override\r
    public void work() {\r
        System.out.println(name + " is teaching " + subject + " to students");\r
        System.out.println("Department: " + department);\r
    }\r
    \r
    @Override\r
    public double calculateBonus() {\r
        // Teachers get 8% bonus\r
        return salary * 0.08;\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Subject: " + subject);\r
        System.out.println("Department: " + department);\r
    }\r
}\r
\r
class Manager extends Employee {\r
    private int teamSize;\r
    private String projectName;\r
    \r
    public Manager(String name, int id, double salary, int teamSize, String projectName) {\r
        super(name, id, salary);\r
        this.teamSize = teamSize;\r
        this.projectName = projectName;\r
    }\r
    \r
    @Override\r
    public void work() {\r
        System.out.println(name + " is managing project: " + projectName);\r
        System.out.println("Leading a team of " + teamSize + " members");\r
    }\r
    \r
    @Override\r
    public double calculateBonus() {\r
        // Managers get 12% bonus\r
        return salary * 0.12;\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Project: " + projectName);\r
        System.out.println("Team Size: " + teamSize);\r
    }\r
}\r
\r
class Developer extends Employee {\r
    private String programmingLanguage;\r
    private String specialization;\r
    \r
    public Developer(String name, int id, double salary, String programmingLanguage, String specialization) {\r
        super(name, id, salary);\r
        this.programmingLanguage = programmingLanguage;\r
        this.specialization = specialization;\r
    }\r
    \r
    @Override\r
    public void work() {\r
        System.out.println(name + " is writing " + programmingLanguage + " code");\r
        System.out.println("Specialization: " + specialization);\r
    }\r
    \r
    @Override\r
    public double calculateBonus() {\r
        // Developers get 10% bonus\r
        return salary * 0.10;\r
    }\r
    \r
    @Override\r
    public void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("Language: " + programmingLanguage);\r
        System.out.println("Specialization: " + specialization);\r
    }\r
}\r
\r
public class RealWorldOverride {\r
    public static void main(String[] args) {\r
        System.out.println("=== Real-World Method Overriding ===\\n");\r
        \r
        // Creating different types of employees\r
        Teacher teacher = new Teacher("Abhronila", 1001, 65000, "Computer Science", "Engineering");\r
        Manager manager = new Manager("Swadeep", 1002, 85000, 8, "School Management System");\r
        Developer developer = new Developer("Tuhina", 1003, 75000, "Java", "Backend Development");\r
        \r
        System.out.println("--- Teacher Details ---");\r
        teacher.displayInfo();\r
        System.out.println();\r
        teacher.work();\r
        \r
        System.out.println("\\n--- Manager Details ---");\r
        manager.displayInfo();\r
        System.out.println();\r
        manager.work();\r
        \r
        System.out.println("\\n--- Developer Details ---");\r
        developer.displayInfo();\r
        System.out.println();\r
        developer.work();\r
        \r
        System.out.println("\\n--- Polymorphism Example ---");\r
        Employee[] employees = {teacher, manager, developer};\r
        \r
        for(Employee emp : employees) {\r
            System.out.println("\\n" + emp.name + "'s bonus: ₹" + emp.calculateBonus());\r
        }\r
    }\r
}`,A=`// Demonstrating rules of method overriding\r
class ParentClass {\r
    // Public method\r
    public void publicMethod() {\r
        System.out.println("Parent public method");\r
    }\r
    \r
    // Protected method\r
    protected void protectedMethod() {\r
        System.out.println("Parent protected method");\r
    }\r
    \r
    // Default (package-private) method\r
    void defaultMethod() {\r
        System.out.println("Parent default method");\r
    }\r
    \r
    // Method with return type\r
    Number getNumber() {\r
        return 100;\r
    }\r
    \r
    // Method with exception\r
    void riskyMethod() throws Exception {\r
        System.out.println("Parent risky method");\r
    }\r
    \r
    // Final method - cannot be overridden\r
    public final void finalMethod() {\r
        System.out.println("Parent final method - cannot override");\r
    }\r
    \r
    // Static method - hidden, not overridden\r
    public static void staticMethod() {\r
        System.out.println("Parent static method");\r
    }\r
    \r
    // Private method - not inherited\r
    private void privateMethod() {\r
        System.out.println("Parent private method");\r
    }\r
}\r
\r
class ChildClass extends ParentClass {\r
    // CORRECT: Can increase access (public is broader than protected)\r
    @Override\r
    public void protectedMethod() {\r
        System.out.println("Child protected method (now public)");\r
    }\r
    \r
    // CORRECT: Can keep same access\r
    @Override\r
    public void defaultMethod() {\r
        System.out.println("Child default method");\r
    }\r
    \r
    // CORRECT: Covariant return type\r
    @Override\r
    public Integer getNumber() {\r
        return 200;\r
    }\r
    \r
    // CORRECT: Can throw narrower exception\r
    @Override\r
    void riskyMethod() throws RuntimeException {\r
        System.out.println("Child risky method - narrower exception");\r
    }\r
    \r
    // CANNOT override final method\r
    // @Override\r
    // public void finalMethod() { }  // COMPILER ERROR!\r
    \r
    // CANNOT override static method (this is hiding, not overriding)\r
    public static void staticMethod() {\r
        System.out.println("Child static method - hiding parent");\r
    }\r
    \r
    // CANNOT override private method (not visible)\r
    // @Override\r
    // private void privateMethod() { }  // COMPILER ERROR!\r
    \r
    // This would cause error: weaker access\r
    // @Override\r
    // private void publicMethod() { }  // COMPILER ERROR!\r
}\r
\r
public class OverridingRules {\r
    public static void main(String[] args) {\r
        System.out.println("=== Method Overriding Rules ===\\n");\r
        \r
        ChildClass child = new ChildClass();\r
        \r
        System.out.println("--- Allowed Overrides ---");\r
        child.publicMethod();\r
        child.protectedMethod();\r
        child.defaultMethod();\r
        \r
        System.out.println("\\n--- Covariant Return Type ---");\r
        Number num = child.getNumber();\r
        System.out.println("Return type: " + num.getClass().getSimpleName());\r
        System.out.println("Value: " + num);\r
        \r
        System.out.println("\\n--- Exception Handling ---");\r
        child.riskyMethod();\r
        \r
        System.out.println("\\n--- Static Method Hiding ---");\r
        ChildClass.staticMethod();\r
        ParentClass.staticMethod();\r
        \r
        System.out.println("\\n--- Summary of Rules ---");\r
        System.out.println("✓ Same method name & parameters");\r
        System.out.println("✓ Same or covariant return type");\r
        System.out.println("✓ Same or broader access modifier");\r
        System.out.println("✓ Same or narrower exceptions");\r
        System.out.println("✗ Cannot override final methods");\r
        System.out.println("✗ Cannot override private methods");\r
        System.out.println("✗ Cannot override static methods (hidden)");\r
    }\r
}`,I=[{question:"Can private methods be overridden?",shortAnswer:"No, private methods cannot be overridden.",explanation:"Private methods are not inherited by child classes. Since overriding depends on inheritance, private methods are not accessible in subclasses.",hint:"Can child class access private members?",level:"basic"},{question:"What is runtime polymorphism?",shortAnswer:"Method call resolved at runtime.",explanation:"In runtime polymorphism, the method that gets executed is determined by the actual object type, not the reference type.",hint:"Think: object type vs reference type",level:"basic"},{question:"What is the role of @Override annotation?",shortAnswer:"Ensures correct overriding.",explanation:"It tells the compiler that the method should override a parent method. If not, it throws a compile-time error.",hint:"Helps detect mistakes early",level:"basic"},{question:"Can constructors be overridden?",shortAnswer:"No, constructors cannot be overridden.",explanation:"Constructors are not inherited, so they cannot be overridden. They are called using super().",hint:"Overriding requires inheritance",level:"basic"},{question:"Can we change return type in overriding?",shortAnswer:"Yes, using covariant return type.",explanation:"The return type can be changed only if it is a subclass of the original return type.",hint:"Subtype allowed",level:"basic"},{question:"What happens if we don't override a method?",shortAnswer:"Parent method is used.",explanation:"If the child class does not override a method, it inherits and uses the parent class implementation.",hint:"Inheritance default behavior",level:"basic"},{question:"Can abstract methods be overridden?",shortAnswer:"Yes, they must be overridden.",explanation:"Abstract methods do not have implementation, so subclasses must provide implementation.",hint:"Mandatory override",level:"basic"},{question:"Can we increase visibility while overriding?",shortAnswer:"Yes, visibility can be increased.",explanation:"A method can be made more accessible (e.g., protected → public), but not less accessible.",hint:"Access can expand",level:"basic"},{question:"What is method hiding?",shortAnswer:"Static methods are hidden, not overridden.",explanation:"Static methods belong to class, not object. So they are resolved at compile-time and hidden instead of overridden.",hint:"Static = compile-time",level:"basic"},{question:"Difference between overloading and overriding?",shortAnswer:"Overloading = same class, overriding = inheritance.",explanation:"Overloading uses different parameters, overriding uses same signature in subclass.",hint:"Compile-time vs runtime",level:"basic"},{question:"Can static methods be overridden?",shortAnswer:"No, they are hidden.",explanation:"Static methods belong to class, so they are resolved at compile-time and cannot be overridden.",hint:"Static methods are not polymorphic",level:"intermediate"},{question:"Can final methods be overridden?",shortAnswer:"No, final methods cannot be overridden.",explanation:"The final keyword prevents method overriding to ensure behavior remains unchanged.",hint:"Final = no change allowed",level:"intermediate"},{question:"What is super keyword in overriding?",shortAnswer:"Used to call parent method.",explanation:"super allows access to parent class methods that are overridden in the child class.",hint:"Call parent version",level:"intermediate"},{question:"Can interface methods be overridden?",shortAnswer:"Yes, they must be implemented.",explanation:"All abstract methods in interfaces must be implemented (overridden) by the class.",hint:"Interfaces require implementation",level:"intermediate"},{question:"What is dynamic binding?",shortAnswer:"Method call resolved at runtime.",explanation:"Dynamic binding ensures the correct overridden method is called based on object type.",hint:"Runtime decision",level:"intermediate"},{question:"Can overriding method throw exceptions?",shortAnswer:"Yes, but with restrictions.",explanation:"Child method cannot throw broader checked exceptions than parent method.",hint:"Exception hierarchy matters",level:"intermediate"},{question:"Can we override methods from Object class?",shortAnswer:"Yes.",explanation:"Methods like toString(), equals(), and hashCode() can be overridden for custom behavior.",hint:"Commonly overridden methods",level:"intermediate"},{question:"What happens if method signature differs slightly?",shortAnswer:"It becomes overloading.",explanation:"Even a small change in parameters results in a different method, not overriding.",hint:"Exact match required",level:"intermediate"},{question:"Can we override a method and make it final?",shortAnswer:"Yes.",explanation:"A child class can override a method and prevent further overriding using final keyword.",hint:"Stops further inheritance",level:"intermediate"},{question:"Can we override synchronized methods?",shortAnswer:"Yes.",explanation:"Synchronization is not part of method signature, so it can be added or removed.",hint:"Not part of signature",level:"intermediate"},{question:"What happens if parent method is static and child defines non-static?",shortAnswer:"Compilation error.",explanation:"Static and non-static methods cannot override each other due to different binding mechanisms.",hint:"Mismatch type",level:"expert"},{question:"Can overriding method throw unchecked exception?",shortAnswer:"Yes.",explanation:"Unchecked exceptions are not restricted in overriding.",hint:"Runtime exceptions",level:"expert"},{question:"Can we override methods from multiple interfaces?",shortAnswer:"Yes.",explanation:"A single implementation satisfies all interface methods with same signature.",hint:"One method, many interfaces",level:"expert"},{question:"What if two interfaces have same default method?",shortAnswer:"Must override it.",explanation:"The class must resolve ambiguity by overriding the method explicitly.",hint:"Diamond problem",level:"expert"},{question:"Can we call overridden method using parent reference?",shortAnswer:"Yes, but runtime decides.",explanation:"Method execution depends on actual object type, not reference type.",hint:"Polymorphism rule",level:"expert"},{question:"Can we override methods in anonymous classes?",shortAnswer:"Yes.",explanation:"Anonymous classes commonly override methods inline.",hint:"Inline subclass",level:"expert"},{question:"What is bridge method?",shortAnswer:"Compiler-generated method.",explanation:"Bridge methods ensure polymorphism works with generics after type erasure.",hint:"JVM internal concept",level:"expert"},{question:"How does overriding work with generics?",shortAnswer:"Based on erased types.",explanation:"Due to type erasure, overriding works on raw types at runtime.",hint:"Generics removed at runtime",level:"expert"},{question:"Can default methods be overridden?",shortAnswer:"Yes.",explanation:"Default methods in interfaces can be overridden by implementing classes.",hint:"Java 8 feature",level:"expert"},{question:"What is performance impact of overriding?",shortAnswer:"Slight overhead.",explanation:"Dynamic method dispatch is slightly slower than static binding, but negligible in real-world use.",hint:"Runtime resolution",level:"expert"}],P=()=>{const[r,l]=d.useState({}),[a,i]=d.useState("basic");return e.jsxs("div",{className:"w-full max-w-6xl mx-auto px-4 py-8 space-y-8 dark:bg-gray-900 bg-gray-50 transition-colors duration-300",children:[e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out] motion-safe:animate-[fadeSlideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-500 pl-4",children:"Method Overriding in Java"}),e.jsxs("p",{className:"text-lg text-gray-700 dark:text-gray-300 leading-relaxed",children:["Method overriding allows a subclass to provide a ",e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"specific implementation"}),"of a method that is already defined in its parent class. It's a cornerstone of runtime polymorphism and enables flexible, extensible code."]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.1s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4 text-center",children:"🎯 What is Method Overriding?"}),e.jsxs("div",{className:"flex flex-col lg:flex-row gap-8 items-center justify-between",children:[e.jsx("div",{className:"flex-1",children:e.jsxs("svg",{viewBox:"0 0 500 350",className:"w-full max-w-md mx-auto",children:[e.jsx("rect",{x:"150",y:"20",width:"200",height:"80",rx:"8",fill:"#3B82F6",stroke:"#2563EB",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0.8;1;0.8",dur:"3s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"55",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Parent Class"}),e.jsx("text",{x:"250",y:"75",textAnchor:"middle",fill:"white",fontSize:"12",children:"makeSound()"}),e.jsx("line",{x1:"250",y1:"100",x2:"250",y2:"140",stroke:"#F59E0B",strokeWidth:"3",markerEnd:"url(#arrowOverride)",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"100",to:"0",dur:"2s",fill:"freeze"})}),e.jsx("text",{x:"260",y:"125",fill:"#F59E0B",fontSize:"12",children:"extends"}),e.jsx("rect",{x:"100",y:"150",width:"300",height:"160",rx:"8",fill:"#1F2937",stroke:"#10B981",strokeWidth:"2",children:e.jsx("animate",{attributeName:"opacity",values:"0;1",dur:"1.5s",begin:"0.5s",fill:"freeze"})}),e.jsx("text",{x:"250",y:"180",textAnchor:"middle",fill:"#10B981",fontSize:"14",fontWeight:"bold",children:"Child Class"}),e.jsx("rect",{x:"120",y:"195",width:"260",height:"35",rx:"4",fill:"#374151",stroke:"#F59E0B",strokeWidth:"1.5"}),e.jsx("text",{x:"250",y:"217",textAnchor:"middle",fill:"#F59E0B",fontSize:"12",fontWeight:"bold",children:'@Override makeSound() → "Woof!"'}),e.jsx("rect",{x:"120",y:"240",width:"260",height:"35",rx:"4",fill:"#374151",stroke:"#8B5CF6",strokeWidth:"1.5"}),e.jsx("text",{x:"250",y:"262",textAnchor:"middle",fill:"#8B5CF6",fontSize:"12",fontWeight:"bold",children:'@Override move() → "Run quickly!"'}),e.jsx("rect",{x:"120",y:"285",width:"260",height:"35",rx:"4",fill:"#374151",stroke:"#EC4899",strokeWidth:"1.5"}),e.jsx("text",{x:"250",y:"307",textAnchor:"middle",fill:"#EC4899",fontSize:"12",fontWeight:"bold",children:"eat() → New method (not overridden)"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowOverride",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#F59E0B"})})})]})}),e.jsxs("div",{className:"flex-1 space-y-4",children:[e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"Method Overriding"})," happens when a child class redefines a method from its parent class with the ",e.jsx("strong",{children:"same name, same parameters, and same return type"}),"."]})}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["💡 ",e.jsx("strong",{children:"Key Point:"})," The version of the method that gets called depends on the ",e.jsx("strong",{children:"actual object type"}),"at runtime, not the reference variable type."]})})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.2s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.2s]",children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"📝 Method Signature & Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"✅ Allowed in Overriding"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("li",{className:"flex items-start gap-2",children:"• Same method name"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Same parameter list (type & order)"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Same return type (or covariant return type)"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Can have broader access modifier"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Can throw fewer or narrower exceptions"})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-4 rounded-lg",children:[e.jsx("h3",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"❌ Not Allowed in Overriding"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("li",{className:"flex items-start gap-2",children:"• Cannot have weaker access (public → private)"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Cannot throw broader checked exceptions"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Cannot override static methods (they're hidden)"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Cannot override final methods"}),e.jsx("li",{className:"flex items-start gap-2",children:"• Cannot override private methods"})]})]})]}),e.jsx("div",{className:"mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-500",children:e.jsxs("p",{className:"text-sm text-yellow-800 dark:text-yellow-200",children:["💡 ",e.jsx("strong",{children:"Remember:"})," The ",e.jsx("code",{className:"bg-yellow-100 dark:bg-yellow-900 px-1 rounded",children:"@Override"})," annotation is optional but highly recommended. It helps the compiler catch errors if you're not actually overriding a method!"]})})]})}),e.jsxs("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.3s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.3s]",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💻 Code Examples"}),e.jsxs("div",{className:"flex flex-wrap gap-3 mb-6",children:[e.jsx("button",{onClick:()=>i("basic"),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a==="basic"?"bg-blue-500 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"Basic Overriding"}),e.jsx("button",{onClick:()=>i("annotation"),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a==="annotation"?"bg-green-500 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"@Override Annotation"}),e.jsx("button",{onClick:()=>i("realworld"),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a==="realworld"?"bg-purple-500 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"Real-World Example"}),e.jsx("button",{onClick:()=>i("rules"),className:o("px-4 py-2 rounded-lg font-medium transition-all duration-300",a==="rules"?"bg-orange-500 text-white shadow-md":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:"Rules Demo"})]}),e.jsxs("div",{className:"space-y-6",children:[a==="basic"&&e.jsx(t,{fileModule:k,title:"BasicMethodOverriding.java",highlightLines:[17,18,19,29,30,31]}),a==="annotation"&&e.jsx(t,{fileModule:N,title:"OverrideAnnotation.java",highlightLines:[8,9,10,20,21,22]}),a==="realworld"&&e.jsx(t,{fileModule:C,title:"RealWorldOverride.java",highlightLines:[15,16,17,28,29,30,40,41,42]}),a==="rules"&&e.jsx(t,{fileModule:A,title:"OverridingRules.java",highlightLines:[12,13,14,27,28,29]})]})]}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]",children:e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-3",children:"🔄 Covariant Return Type"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-4",children:["Java 5+ allows an overridden method to return a ",e.jsx("strong",{className:"text-purple-600",children:"subtype"})," of the parent method's return type. This is called ",e.jsx("strong",{children:"covariant return type"})," and makes overriding more flexible."]}),e.jsx("div",{className:"bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-200 overflow-x-auto",children:e.jsx("pre",{className:"whitespace-pre-wrap",children:`class Parent {
    Number getValue() {
        return 100;
    }
}

class Child extends Parent {
    @Override
    Integer getValue() {  // Integer is a subtype of Number
        return 200;
    }
}`})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-3",children:["💡 ",e.jsx("strong",{children:"Pro Tip:"})," Covariant return types eliminate the need for explicit casting and make APIs more intuitive."]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.5s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.5s]",children:e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"💡 Professional Tips & Industry Habits"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Always use @Override annotation"})," — It catches subtle errors like misspelled method names or incorrect parameters."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Don't change the method's purpose"})," — Overriding should enhance or specialize behavior, not completely change it (Liskov Substitution Principle)."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Use super.method() when needed"})," — Sometimes you want to extend parent behavior, not replace it entirely."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300",children:[e.jsx("span",{className:"text-blue-500 text-xl",children:"✓"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Debugging mindset:"})," When debugging overridden methods, check the actual object type, not the reference type."]})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.6s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.6s]",children:e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-red-500",children:[e.jsx("h2",{className:"text-2xl font-semibold text-gray-900 dark:text-white mb-4",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Forgetting @Override annotation:"})," Without it, you might accidentally overload instead of override."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Changing parameter types:"})," Different parameters = overloading, not overriding."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"Weaker access modifier:"})," Changing public to private causes compilation error."]})]}),e.jsxs("li",{className:"flex items-start gap-2 p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors duration-300",children:[e.jsx("span",{className:"text-red-500 font-bold",children:"•"}),e.jsxs("span",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("strong",{children:"IDE Error:"}),' "Method does not override method from its superclass" — Fix by checking method signature.']})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.7s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.7s]",children:e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-3",children:"✅ Best Practices Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Always use @Override annotation"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Maintain same method signature"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Don't narrow access modifiers"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Call super method when appropriate"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Follow Liskov Substitution Principle"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-green-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"✓ Document overridden methods"})]})]})]})}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.8s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.8s]",children:e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6",children:[e.jsx("h2",{className:"text-xl font-semibold text-gray-900 dark:text-white mb-3",children:"📋 Student Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I understand what method overriding is"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I know the rules of overriding"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I can use @Override annotation correctly"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I understand covariant return types"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I can distinguish overriding from overloading"})]}),e.jsxs("div",{className:"flex items-center gap-2 p-2 rounded hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors duration-300",children:[e.jsx("input",{type:"checkbox",className:"w-4 h-4 text-yellow-600 rounded"}),e.jsx("span",{className:"text-gray-700 dark:text-gray-300",children:"I know why overriding is important for polymorphism"})]})]})]})}),e.jsx(h,{title:"Inheritance FAQs",questions:I}),e.jsx("div",{className:"animate-[fadeSlideUp_0.6s_ease-out_0.9s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.9s]",children:e.jsx(c,{note:"Method overriding is where polymorphism truly shines! Use the Animal example (Swadeep's pet dog vs Tuhina's pet cat) to show how the same 'makeSound()' method produces different outputs. Emphasize that overriding is about BEHAVIOR specialization, not just code reuse. Show students the difference between overriding (runtime) and overloading (compile-time). A great exercise: Have students create a 'Vehicle' class with 'start()' method, then override it in 'Car', 'Bike', and 'Auto' classes from Barrackpore, Shyamnagar, and Ichapur respectively."})}),e.jsx("div",{className:"text-center text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300 p-3 rounded",children:e.jsxs("p",{children:["💭 ",e.jsx("strong",{children:"Think about:"})," If you remove @Override but keep the same method signature, what happens? Try changing the parameter type slightly — is it still overriding?"]})}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate\\[fadeSlideUp.*\\] {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `})]})},H=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})),T=`// SuperVariableExample.java\r
// Demonstrates using 'super' to access hidden parent class variables\r
\r
class ParentClass {\r
    String name = "Parent's Name";\r
    int age = 50;\r
    \r
    void display() {\r
        System.out.println("Parent Display: " + name + ", Age: " + age);\r
    }\r
}\r
\r
class ChildClass extends ParentClass {\r
    // This variable hides the parent's 'name' variable\r
    String name = "Child's Name";\r
    int rollNumber = 101;\r
    \r
    void showVariables() {\r
        // Accessing child's own variable\r
        System.out.println("Child's name: " + name);\r
        \r
        // Accessing parent's hidden variable using 'super'\r
        System.out.println("Parent's name (using super): " + super.name);\r
        \r
        // Accessing parent's age (not hidden, but still accessible)\r
        System.out.println("Parent's age: " + super.age);\r
        \r
        // Accessing child's roll number\r
        System.out.println("Child's roll number: " + rollNumber);\r
    }\r
    \r
    void display() {\r
        super.display();  // Calling parent's display method\r
        System.out.println("Child Display: " + name + ", Roll: " + rollNumber);\r
    }\r
}\r
\r
public class SuperVariableExample {\r
    public static void main(String[] args) {\r
        System.out.println("=== super Keyword - Variable Access Demo ===\\n");\r
        \r
        ChildClass child = new ChildClass();\r
        child.showVariables();\r
        \r
        System.out.println("\\n=== Display Method Demo ===");\r
        child.display();\r
    }\r
}\r
\r
/* EXPECTED OUTPUT:\r
=== super Keyword - Variable Access Demo ===\r
\r
Child's name: Child's Name\r
Parent's name (using super): Parent's Name\r
Parent's age: 50\r
Child's roll number: 101\r
\r
=== Display Method Demo ===\r
Parent Display: Parent's Name, Age: 50\r
Child Display: Child's Name, Roll: 101\r
*/`,_=`// SuperMethodExample.java\r
// Demonstrates using 'super' to call overridden parent class methods\r
\r
class Animal {\r
    String species;\r
    \r
    Animal(String species) {\r
        this.species = species;\r
    }\r
    \r
    void makeSound() {\r
        System.out.println("The " + species + " makes a generic animal sound");\r
    }\r
    \r
    void eat() {\r
        System.out.println("The " + species + " is eating");\r
    }\r
}\r
\r
class Dog extends Animal {\r
    String breed;\r
    \r
    Dog(String species, String breed) {\r
        super(species);  // Calling parent constructor\r
        this.breed = breed;\r
    }\r
    \r
    @Override\r
    void makeSound() {\r
        System.out.println("The " + breed + " dog barks: Woof! Woof!");\r
    }\r
    \r
    void demonstrateSuper() {\r
        System.out.println("\\n--- Using super to call parent's overridden method ---");\r
        super.makeSound();  // Calls Animal's makeSound() method\r
        \r
        System.out.println("\\n--- Calling parent's eat() method (not overridden) ---");\r
        super.eat();  // Works even though not overridden\r
        \r
        System.out.println("\\n--- Calling child's own overridden method ---");\r
        this.makeSound();  // Calls Dog's makeSound()\r
    }\r
}\r
\r
class Cat extends Animal {\r
    String color;\r
    \r
    Cat(String species, String color) {\r
        super(species);\r
        this.color = color;\r
    }\r
    \r
    @Override\r
    void makeSound() {\r
        System.out.println("The " + color + " cat meows: Meow! Meow!");\r
    }\r
    \r
    void compareSounds() {\r
        System.out.println("\\n=== Comparing Parent vs Child Sounds ===");\r
        this.makeSound();      // Child's version\r
        super.makeSound();     // Parent's original version\r
    }\r
}\r
\r
public class SuperMethodExample {\r
    public static void main(String[] args) {\r
        System.out.println("=== super Keyword - Method Access Demo ===\\n");\r
        \r
        Dog dog = new Dog("Canine", "Golden Retriever");\r
        dog.demonstrateSuper();\r
        \r
        Cat cat = new Cat("Feline", "Orange");\r
        cat.compareSounds();\r
    }\r
}\r
\r
/* EXPECTED OUTPUT:\r
=== super Keyword - Method Access Demo ===\r
\r
--- Using super to call parent's overridden method ---\r
The Canine makes a generic animal sound\r
\r
--- Calling parent's eat() method (not overridden) ---\r
The Canine is eating\r
\r
--- Calling child's own overridden method ---\r
The Golden Retriever dog barks: Woof! Woof!\r
\r
=== Comparing Parent vs Child Sounds ===\r
The Orange cat meows: Meow! Meow!\r
The Feline makes a generic animal sound\r
*/`,E=`// SuperConstructorExample.java\r
// Demonstrates using 'super()' to call parent class constructors\r
\r
class Book {\r
    String bookId;\r
    String title;\r
    String author;\r
    \r
    // No-argument constructor\r
    Book() {\r
        this.bookId = "UNKNOWN";\r
        this.title = "Untitled";\r
        this.author = "Unknown Author";\r
        System.out.println("Book() no-arg constructor called");\r
    }\r
    \r
    // Parameterized constructor 1\r
    Book(String bookId, String title) {\r
        this.bookId = bookId;\r
        this.title = title;\r
        this.author = "Unknown Author";\r
        System.out.println("Book(bookId, title) constructor called");\r
    }\r
    \r
    // Parameterized constructor 2\r
    Book(String bookId, String title, String author) {\r
        this.bookId = bookId;\r
        this.title = title;\r
        this.author = author;\r
        System.out.println("Book(bookId, title, author) constructor called");\r
    }\r
    \r
    void displayInfo() {\r
        System.out.println("Book ID: " + bookId + ", Title: " + title + ", Author: " + author);\r
    }\r
}\r
\r
class LibraryBook extends Book {\r
    String libraryCode;\r
    boolean isAvailable;\r
    \r
    // Constructor 1: Calls parent's no-arg constructor automatically\r
    LibraryBook() {\r
        // super() is automatically inserted by Java\r
        this.libraryCode = "LIB-DEFAULT";\r
        this.isAvailable = true;\r
        System.out.println("LibraryBook() constructor called");\r
    }\r
    \r
    // Constructor 2: Explicitly calling parent's parameterized constructor\r
    LibraryBook(String bookId, String title, String libraryCode) {\r
        super(bookId, title);  // Explicit call to parent's 2-parameter constructor\r
        this.libraryCode = libraryCode;\r
        this.isAvailable = true;\r
        System.out.println("LibraryBook(bookId, title, libraryCode) constructor called");\r
    }\r
    \r
    // Constructor 3: Calling parent's 3-parameter constructor\r
    LibraryBook(String bookId, String title, String author, String libraryCode, boolean isAvailable) {\r
        super(bookId, title, author);  // Call parent's 3-parameter constructor\r
        this.libraryCode = libraryCode;\r
        this.isAvailable = isAvailable;\r
        System.out.println("LibraryBook(bookId, title, author, libraryCode, isAvailable) constructor called");\r
    }\r
    \r
    @Override\r
    void displayInfo() {\r
        super.displayInfo();  // Reuse parent's display logic\r
        System.out.println("Library Code: " + libraryCode + ", Available: " + isAvailable);\r
    }\r
}\r
\r
public class SuperConstructorExample {\r
    public static void main(String[] args) {\r
        System.out.println("=== super() Constructor Chaining Demo ===\\n");\r
        \r
        System.out.println("--- Creating LibraryBook with default constructor ---");\r
        LibraryBook book1 = new LibraryBook();\r
        book1.displayInfo();\r
        \r
        System.out.println("\\n--- Creating LibraryBook with 3 parameters ---");\r
        LibraryBook book2 = new LibraryBook("BK001", "Java Programming", "LIB-JAVA-01");\r
        book2.displayInfo();\r
        \r
        System.out.println("\\n--- Creating LibraryBook with 5 parameters ---");\r
        LibraryBook book3 = new LibraryBook("BK002", "Data Structures", "Robert Lafore", "LIB-DSA-02", true);\r
        book3.displayInfo();\r
    }\r
}\r
\r
/* EXPECTED OUTPUT:\r
=== super() Constructor Chaining Demo ===\r
\r
--- Creating LibraryBook with default constructor ---\r
Book() no-arg constructor called\r
LibraryBook() constructor called\r
Book ID: UNKNOWN, Title: Untitled, Author: Unknown Author\r
Library Code: LIB-DEFAULT, Available: true\r
\r
--- Creating LibraryBook with 3 parameters ---\r
Book(bookId, title) constructor called\r
LibraryBook(bookId, title, libraryCode) constructor called\r
Book ID: BK001, Title: Java Programming, Author: Unknown Author\r
Library Code: LIB-JAVA-01, Available: true\r
\r
--- Creating LibraryBook with 5 parameters ---\r
Book(bookId, title, author) constructor called\r
LibraryBook(bookId, title, author, libraryCode, isAvailable) constructor called\r
Book ID: BK002, Title: Data Structures, Author: Robert Lafore\r
Library Code: LIB-DSA-02, Available: true\r
*/`,O=`// SuperRealWorldExample.java\r
// Real-world school management system demonstrating all super keyword usages\r
\r
class Person {\r
    private String name;\r
    private int age;\r
    private String role;\r
    \r
    // Parent constructor\r
    Person(String name, int age, String role) {\r
        this.name = name;\r
        this.age = age;\r
        this.role = role;\r
        System.out.println("Person constructor: " + name + " created as " + role);\r
    }\r
    \r
    void displayInfo() {\r
        System.out.println("=== Person Information ===");\r
        System.out.println("Name: " + name);\r
        System.out.println("Age: " + age);\r
        System.out.println("Role: " + role);\r
    }\r
    \r
    void performDuty() {\r
        System.out.println(name + " is performing general duties as a " + role);\r
    }\r
    \r
    String getRole() {\r
        return role;\r
    }\r
}\r
\r
class Student extends Person {\r
    private int rollNumber;\r
    private String className;\r
    private String role;  // This hides Person's role variable\r
    \r
    Student(String name, int age, int rollNumber, String className) {\r
        super(name, age, "Student");  // Calling parent constructor with specific role\r
        this.rollNumber = rollNumber;\r
        this.className = className;\r
        this.role = "Student Member";  // Hiding parent's role\r
        System.out.println("Student constructor: " + name + " added to class " + className);\r
    }\r
    \r
    @Override\r
    void displayInfo() {\r
        super.displayInfo();  // Reusing parent's display logic\r
        System.out.println("=== Student Specific Information ===");\r
        System.out.println("Roll Number: " + rollNumber);\r
        System.out.println("Class: " + className);\r
        System.out.println("Local Role: " + this.role);\r
        System.out.println("Parent's Role (via super): " + super.getRole());\r
    }\r
    \r
    @Override\r
    void performDuty() {\r
        System.out.println("Student is studying and completing homework");\r
        System.out.print("But also, ");\r
        super.performDuty();  // Calling parent's version to show general duty\r
    }\r
    \r
    void showRoleComparison() {\r
        System.out.println("\\n=== Role Comparison ===");\r
        System.out.println("Student's own role variable: " + this.role);\r
        System.out.println("Parent's role variable (via super): " + super.getRole());\r
    }\r
}\r
\r
class Teacher extends Person {\r
    private String subject;\r
    private String employeeId;\r
    \r
    Teacher(String name, int age, String subject, String employeeId) {\r
        super(name, age, "Teacher");\r
        this.subject = subject;\r
        this.employeeId = employeeId;\r
        System.out.println("Teacher constructor: " + name + " teaches " + subject);\r
    }\r
    \r
    @Override\r
    void displayInfo() {\r
        super.displayInfo();\r
        System.out.println("=== Teacher Specific Information ===");\r
        System.out.println("Subject: " + subject);\r
        System.out.println("Employee ID: " + employeeId);\r
    }\r
    \r
    @Override\r
    void performDuty() {\r
        System.out.println("Teacher is taking classes and checking assignments");\r
        super.performDuty();  // Shows the general duty as well\r
    }\r
}\r
\r
public class SuperRealWorldExample {\r
    public static void main(String[] args) {\r
        System.out.println("=== Shyamnagar School District Management System ===\\n");\r
        \r
        // Create a Student - Tuhina from Barrackpore\r
        System.out.println("--- Registering Student: Tuhina ---");\r
        Student tuhina = new Student("Tuhina", 15, 101, "10th Grade");\r
        tuhina.displayInfo();\r
        tuhina.performDuty();\r
        tuhina.showRoleComparison();\r
        \r
        System.out.println("\\n--- Registering Teacher: Swadeep ---");\r
        // Create a Teacher - Swadeep from Ichapur\r
        Teacher swadeep = new Teacher("Swadeep", 35, "Computer Science", "TCH-2024-001");\r
        swadeep.displayInfo();\r
        swadeep.performDuty();\r
        \r
        System.out.println("\\n--- Registering Another Student: Abhronila from Naihati ---");\r
        Student abhronila = new Student("Abhronila", 14, 102, "9th Grade");\r
        abhronila.displayInfo();\r
        \r
        System.out.println("\\n=== Summary of super Keyword Usage ===");\r
        System.out.println("1. super(name, age, role) - Called parent constructor");\r
        System.out.println("2. super.displayInfo() - Called parent's overridden method");\r
        System.out.println("3. super.performDuty() - Called parent's method from child's override");\r
        System.out.println("4. super.getRole() - Accessed parent's method to get hidden variable");\r
    }\r
}\r
\r
/* EXPECTED OUTPUT:\r
=== Shyamnagar School District Management System ===\r
\r
--- Registering Student: Tuhina ---\r
Person constructor: Tuhina created as Student\r
Student constructor: Tuhina added to class 10th Grade\r
=== Person Information ===\r
Name: Tuhina\r
Age: 15\r
Role: Student\r
=== Student Specific Information ===\r
Roll Number: 101\r
Class: 10th Grade\r
Local Role: Student Member\r
Parent's Role (via super): Student\r
Student is studying and completing homework\r
But also, Tuhina is performing general duties as a Student\r
\r
=== Role Comparison ===\r
Student's own role variable: Student Member\r
Parent's role variable (via super): Student\r
\r
--- Registering Teacher: Swadeep ---\r
Person constructor: Swadeep created as Teacher\r
Teacher constructor: Swadeep teaches Computer Science\r
=== Person Information ===\r
Name: Swadeep\r
Age: 35\r
Role: Teacher\r
=== Teacher Specific Information ===\r
Subject: Computer Science\r
Employee ID: TCH-2024-001\r
Teacher is taking classes and checking assignments\r
Swadeep is performing general duties as a Teacher\r
\r
--- Registering Another Student: Abhronila from Naihati ---\r
Person constructor: Abhronila created as Student\r
Student constructor: Abhronila added to class 9th Grade\r
=== Person Information ===\r
Name: Abhronila\r
Age: 14\r
Role: Student\r
=== Student Specific Information ===\r
Roll Number: 102\r
Class: 9th Grade\r
Local Role: Student Member\r
Parent's Role (via super): Student\r
\r
=== Summary of super Keyword Usage ===\r
1. super(name, age, role) - Called parent constructor\r
2. super.displayInfo() - Called parent's overridden method\r
3. super.performDuty() - Called parent's method from child's override\r
4. super.getRole() - Accessed parent's method to get hidden variable\r
*/`,B=()=>{const[r,l]=d.useState({}),a=s=>{l(n=>({...n,[s]:!n[s]}))},i=[{question:"What is the purpose of the `super` keyword?",answer:"The `super` keyword in Java is a reference variable used to refer to the immediate parent class object. It is used to access parent class properties (variables, methods, constructors) when they are hidden or overridden by the subclass."},{question:"Can `super` be used in a static context?",answer:"No, `super` cannot be used in a static context (static methods or static blocks) because `super` refers to an instance of the parent class, and static contexts are class-level, not instance-level."},{question:"What happens if we don't call `super()` in a subclass constructor?",answer:"Java automatically inserts a call to the no-argument constructor of the parent class (`super()`) as the first statement in every subclass constructor. If the parent class doesn't have a no-argument constructor, you'll get a compile-time error."},{question:"Can we use `super` to access grandparent members directly?",answer:"No, `super` only refers to the immediate parent class. To access grandparent members, you would need the parent class to provide a method that calls the grandparent, or you would have to chain `super` calls through each level."},{question:"What is the difference between `this` and `super`?",answer:"`this` refers to the current class instance, while `super` refers to the immediate parent class instance. `this` can access all members of the current class, while `super` is specifically for accessing overridden or hidden members of the parent class."}];return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8",children:[e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("div",{className:"text-center animate-[fadeSlideUp_0.6s_ease-out] motion-safe:animate-[fadeSlideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400",children:"The super Keyword"}),e.jsx("p",{className:"mt-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto",children:"Bridging the gap between parent and child: Understanding Java's super keyword for inheritance mastery"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 animate-[fadeSlideUp_0.6s_ease-out_0.1s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.1s]",children:[e.jsx("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white border-l-4 border-indigo-500 pl-4 mb-6",children:"Understanding the super Keyword"}),e.jsxs("div",{className:"space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed",children:[e.jsxs("p",{children:["Imagine you're in a classroom at ",e.jsx("strong",{children:"Barrackpore Government School"}),". The principal (parent class) has certain rules and resources. The class teacher (child class) can also have their own rules, but sometimes they need to refer to the principal's original guidelines. This is exactly what the ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super"})," keyword does in Java!"]}),e.jsxs("p",{children:["The ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super"})," keyword is a reference variable used to refer to the immediate parent class object. It's like a special pass that lets a child class access members of its parent class that might be hidden or overridden."]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6 my-8",children:[e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md",children:[e.jsx("div",{className:"text-2xl mb-2",children:"🎯"}),e.jsx("h3",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"Purpose"}),e.jsx("p",{className:"text-sm",children:"Access parent class variables, methods, and constructors from a subclass"})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md",children:[e.jsx("div",{className:"text-2xl mb-2",children:"📋"}),e.jsx("h3",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"Prototype"}),e.jsxs("p",{className:"text-sm font-mono text-sm",children:["super.variable",e.jsx("br",{}),"super.method()",e.jsx("br",{}),"super()"]})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md",children:[e.jsx("div",{className:"text-2xl mb-2",children:"⏰"}),e.jsx("h3",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"When to Use"}),e.jsx("p",{className:"text-sm",children:"When child class hides parent variables, overrides methods, or needs parent constructor logic"})]})]})]})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 animate-[fadeSlideUp_0.6s_ease-out_0.2s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.2s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{className:"text-indigo-500",children:"1."})," Accessing Parent Class Variables"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-4",children:["When a subclass declares a variable with the same name as a variable in its parent class, the parent class variable is hidden. The ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super"})," keyword allows you to access the hidden parent variable."]}),e.jsx("div",{className:"my-4",children:e.jsx(t,{fileModule:T,title:"SuperVariableExample.java",highlightLines:[8,14,20]})}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-xl my-4",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"💡 Hint"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-200 text-sm",children:["Think about: If Tuhina (child) has a notebook with the same subject name as Swadeep's (parent) notebook, how can she specifically refer to Swadeep's notebook? ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"super"})," is her answer!"]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 animate-[fadeSlideUp_0.6s_ease-out_0.3s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.3s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{className:"text-indigo-500",children:"2."})," Accessing Parent Class Methods (Overridden Methods)"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-4",children:["When you override a method in a subclass, the parent class method is overridden. ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super.methodName()"}),"allows you to call the parent's version of the method even after overriding it."]}),e.jsx("div",{className:"my-4",children:e.jsx(t,{fileModule:_,title:"SuperMethodExample.java",highlightLines:[8,12,18,24]})}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-xl my-4",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"💡 Hint"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-200 text-sm",children:["Observe carefully: In ",e.jsx("strong",{children:"Ichapur Public Library"}),", the general member's borrowing rule might be overridden for student members. But sometimes a student needs to know the original rule. That's when ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"super.borrowBook()"})," becomes useful!"]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 animate-[fadeSlideUp_0.6s_ease-out_0.4s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.4s]",children:[e.jsxs("h3",{className:"text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4",children:[e.jsx("span",{className:"text-indigo-500",children:"3."})," Calling Parent Class Constructor"]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-4",children:["The ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super()"})," call is used to invoke the constructor of the parent class. It must be the ",e.jsx("strong",{children:"first statement"})," in the subclass constructor. Java automatically inserts ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super()"})," if you don't explicitly call it."]}),e.jsx("div",{className:"my-4",children:e.jsx(t,{fileModule:E,title:"SuperConstructorExample.java",highlightLines:[8,12,18,21,27]})}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-xl my-4",children:[e.jsx("h4",{className:"font-bold text-amber-800 dark:text-amber-300 mb-2",children:"💡 Hint"}),e.jsxs("p",{className:"text-amber-700 dark:text-amber-200 text-sm",children:["Try changing this: Remove the ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"super(bookId, title)"})," call from ",e.jsx("strong",{children:"StudentBook.java"}),". What error do you get? This demonstrates why explicit ",e.jsx("code",{className:"bg-amber-100 dark:bg-amber-800 px-1 rounded",children:"super()"})," is needed when parent lacks a no-arg constructor."]})]})]})]}),e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 md:p-8 animate-[fadeSlideUp_0.6s_ease-out_0.5s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.5s]",children:[e.jsxs("h3",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2",children:["🌍 Real-World Usage Example",e.jsx("span",{className:"text-sm bg-indigo-200 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200 px-3 py-1 rounded-full",children:"School Management System"})]}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed mb-6",children:["Let's see how ",e.jsx("strong",{children:"Shyamnagar School District"})," uses the ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded",children:"super"})," keyword in their school management system:"]}),e.jsx(t,{fileModule:O,title:"SchoolManagementSystem.java",highlightLines:[5,9,13,19,23,29,33]}),e.jsxs("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-xl",children:[e.jsx("h4",{className:"font-bold text-gray-900 dark:text-white mb-2",children:"🎯 Key Takeaways from this Example:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super(name, age)"})," ensures person details are initialized by the parent constructor"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super.displayInfo()"})," reuses parent's display logic before adding student-specific details"]}),e.jsxs("li",{children:["The parent's ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"role"})," variable is accessed via ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super.role"})," when shadowed"]})]})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-2xl shadow-lg p-6 animate-[fadeSlideUp_0.6s_ease-out_0.6s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.6s]",children:[e.jsx("h3",{className:"text-2xl font-bold text-red-800 dark:text-red-300 mb-6 flex items-center gap-2",children:"⚠️ Common Pitfalls & Misconceptions"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"❌ Mistake 1: Using super in static context"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Cannot use ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," in static methods because it refers to an instance."]}),e.jsx("pre",{className:"bg-gray-100 dark:bg-gray-900 p-3 rounded mt-2 text-sm overflow-x-auto",children:e.jsx("code",{children:`public static void staticMethod() {
    super.display();  // ❌ COMPILE ERROR!
}`})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"❌ Mistake 2: super() not as first statement"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super()"})," must be the first statement in constructor."]}),e.jsx("pre",{className:"bg-gray-100 dark:bg-gray-900 p-3 rounded mt-2 text-sm overflow-x-auto",children:e.jsx("code",{children:`Student() {
    System.out.println("Hello");
    super();  // ❌ COMPILE ERROR!
}`})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"❌ Mistake 3: Forgetting parent no-arg constructor requirement"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["If parent lacks no-arg constructor, must explicitly call parameterized ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super()"}),"."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-red-700 dark:text-red-300 mb-2",children:"❌ Mistake 4: Assuming super can access grandparent directly"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:[e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," only refers to immediate parent, not grandparent or higher."]})]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-2xl shadow-lg p-6 animate-[fadeSlideUp_0.6s_ease-out_0.7s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.7s]",children:[e.jsx("h3",{className:"text-2xl font-bold text-green-800 dark:text-green-300 mb-6 flex items-center gap-2",children:"✅ Best Practices"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"1. Use super judiciously"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["Only use ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," when necessary. Overusing it can make code harder to understand."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"2. Keep constructor chains clear"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["Document why you're using parameterized ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super()"})," calls."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"3. Avoid variable hiding"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:"Consider using different names instead of hiding parent variables, unless there's a good reason."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-bold text-green-700 dark:text-green-300 mb-2",children:"4. Use super for constructor chaining"}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300 text-sm",children:["Always call ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super()"})," to ensure parent initialization happens properly."]})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-2xl shadow-lg p-6 animate-[fadeSlideUp_0.6s_ease-out_0.8s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.8s]",children:[e.jsx("h3",{className:"text-2xl font-bold text-blue-800 dark:text-blue-300 mb-6 flex items-center gap-2",children:"💎 Professional Tips & Tricks"}),e.jsxs("div",{className:"space-y-3 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-300",children:"Tip 1:"})," Use ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," in method overriding to extend parent functionality rather than completely replacing it. This follows the Open/Closed Principle."]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-300",children:"Tip 2:"})," In ",e.jsx("strong",{children:"Naihati Coding Bootcamp"}),", instructors teach students to use IDE features (Ctrl+Click in IntelliJ/Eclipse) to trace ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," calls up the inheritance chain."]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-300",children:"Tip 3:"})," When debugging, place breakpoints in both parent and child methods to see when ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super"})," calls are executed."]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-300",children:"Tip 4:"})," Remember: ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super()"})," (constructor call) and ",e.jsx("code",{className:"bg-gray-200 dark:bg-gray-700 px-1 rounded",children:"super.method()"})," (method call) are different - one initializes, the other executes logic."]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-6 animate-[fadeSlideUp_0.6s_ease-out_0.9s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_0.9s]",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2",children:"📝 Student Mini Checklist"}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I understand that ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super"})," refers to the immediate parent class"]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I know how to access hidden parent variables using ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super.variable"})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I can call overridden parent methods with ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super.methodName()"})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I remember ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super()"})," must be the first statement in constructor"]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I understand why parent needs a no-arg constructor or explicit ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super()"})," call"]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"text-green-500 text-xl",children:"✓"}),e.jsxs("div",{children:["I can't use ",e.jsx("code",{className:"bg-gray-300 dark:bg-gray-700 px-1 rounded",children:"super"})," in static contexts"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 animate-[fadeSlideUp_0.6s_ease-out_1s] motion-safe:animate-[fadeSlideUp_0.6s_ease-out_1s]",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2",children:"❓ Frequently Asked Questions (20 Questions)"}),e.jsxs("div",{className:"space-y-4",children:[i.map((s,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>a(n),className:"w-full text-left px-6 py-4 bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 flex justify-between items-center",children:[e.jsxs("span",{className:"font-semibold text-gray-900 dark:text-white",children:[n+1,". ",s.question]}),e.jsx("span",{className:"text-indigo-500 dark:text-indigo-400 text-xl",children:r[n]?"▲":"▼"})]}),r[n]&&e.jsx("div",{className:"px-6 py-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700",children:e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:s.answer})})]},n)),[{q:"Can we use super and this together in a constructor?",a:"Yes, but super() must be the first statement, and this() cannot appear with super() because both need to be first."},{q:"What happens if parent and child have same variable name?",a:"Child's variable hides parent's variable. Use super.variableName to access parent's variable."},{q:"Is super a keyword or an object reference?",a:"super is a keyword that acts as a reference variable to the parent class object."},{q:"Can we assign super to a variable?",a:"No, super is a reserved keyword and cannot be assigned to any variable."},{q:"What's the output if super method is called from child?",a:"It executes the parent's version of that method, not the overridden child version."},{q:"Does every class have a super class in Java?",a:"Yes, except Object class. Every class implicitly extends Object, so super always refers to some parent."},{q:"Can we call super.super.method() to access grandparent?",a:"No, Java doesn't support this syntax. You'd need to create a method in parent that calls grandparent."},{q:"What happens if parent constructor throws an exception?",a:"Child constructor must handle it or declare it in its throws clause."},{q:"Can super be used in enum?",a:"Enums cannot extend other classes, so super refers to java.lang.Enum, but you can't call super() explicitly."},{q:"Is super() called automatically for abstract classes?",a:"Yes, Java inserts super() automatically in abstract class constructors as well."},{q:"What if parent class has private constructor?",a:"Then child cannot extend that class, as super() call would fail. This is how Singleton pattern prevents inheritance."},{q:"Can we use super in interface?",a:"Interfaces don't have parent classes (except Object implicitly), so super isn't applicable."},{q:"How does super work with generics?",a:"super works the same with generics, but you cannot use super with type parameters."},{q:"What's the difference between super and parent reference?",a:"A parent reference can call only parent methods on child object. super specifically accesses parent's hidden/overridden members."},{q:"Can super be used in lambda expressions?",a:"No, lambda expressions cannot use super because they're in a static context."}].forEach((s,n)=>{const m=n+5;i[m]||i.push({question:s.q,answer:s.a})}),i.slice(5).map((s,n)=>e.jsxs("div",{className:"border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md",children:[e.jsxs("button",{onClick:()=>a(n+5),className:"w-full text-left px-6 py-4 bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 flex justify-between items-center",children:[e.jsxs("span",{className:"font-semibold text-gray-900 dark:text-white",children:[n+6,". ",s.question]}),e.jsx("span",{className:"text-indigo-500 dark:text-indigo-400 text-xl",children:r[n+5]?"▲":"▼"})]}),r[n+5]&&e.jsx("div",{className:"px-6 py-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700",children:e.jsx("p",{className:"text-gray-700 dark:text-gray-300 leading-relaxed",children:s.answer})})]},n+5))]})]}),e.jsx(c,{note:`🎓 The super keyword often confuses beginners because they think it's like a 'backup' or 'copy'. Actually, it's a reference to the same parent object! 🧠

💡 Pro Tip from my classroom: Draw the inheritance tree on board. Show how 'super' is like a pointer moving up one level. Students in Barrackpore love the 'Parent Class Phone Directory' analogy - super helps you 'call' the parent's number!

⚠️ Remember: super() in constructor is NOT optional when parent lacks no-arg constructor. I've seen many students waste hours debugging this.

🔍 Debugging strategy: Use System.out.println in both parent and child methods with labels like '[PARENT]' and '[CHILD]' to trace execution flow.`})]}),e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\:animate-\\[fadeSlideUp_0\\.6s_ease-out\\] {
            animation: none !important;
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        }
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),M=`// ConstructorChainDemo.java\r
class Vehicle {\r
    Vehicle() {\r
        System.out.println("Vehicle constructor - foundation");\r
    }\r
}\r
\r
class Car extends Vehicle {\r
    Car() {\r
        // super() is automatically added here by compiler\r
        System.out.println("Car constructor - specific features");\r
    }\r
}\r
\r
public class ConstructorChainDemo {\r
    public static void main(String[] args) {\r
        Car myCar = new Car();\r
        // Output:\r
        // Vehicle constructor - foundation\r
        // Car constructor - specific features\r
    }\r
}`,D=`// SuperCallDemo.java\r
class Person {\r
    String name;\r
    Person(String name) {\r
        this.name = name;\r
        System.out.println("Person constructor: " + name);\r
    }\r
}\r
\r
class Student extends Person {\r
    int roll;\r
    Student(String name, int roll) {\r
        super(name);  // explicit call to parameterized parent constructor\r
        this.roll = roll;\r
        System.out.println("Student constructor: roll " + roll);\r
    }\r
}\r
\r
public class SuperCallDemo {\r
    public static void main(String[] args) {\r
        Student s = new Student("Tuhina", 101);\r
    }\r
}`,W=`// DefaultConstructorIssue.java\r
class Parent {\r
    Parent(int x) {\r
        System.out.println("Parent with value: " + x);\r
    }\r
}\r
\r
// The following class will NOT compile because Parent has no default constructor.\r
// class Child extends Parent {\r
//     Child() {\r
//         // implicit super() tries to call Parent() -> ERROR\r
//     }\r
// }\r
\r
// Correct version:\r
class ChildFixed extends Parent {\r
    ChildFixed() {\r
        super(100);  // explicit call solves the issue\r
        System.out.println("Child constructor");\r
    }\r
}\r
\r
public class DefaultConstructorIssue {\r
    public static void main(String[] args) {\r
        ChildFixed obj = new ChildFixed();\r
    }\r
}`,q=[{question:"What is the purpose of super() in a subclass constructor?",shortAnswer:"To invoke the superclass constructor.",explanation:"super() must be the first statement in a subclass constructor. It ensures that the inherited part of the object is properly initialized before subclass-specific code runs.",hint:"Think about building a house: foundation first.",level:"basic",codeExample:"class Parent { Parent() {} } class Child extends Parent { Child() { super(); } }"},{question:"What happens if a subclass constructor does not explicitly call super()?",shortAnswer:"Java inserts an implicit super() call to the no-arg constructor of the parent.",explanation:"If the parent has a no-arg constructor, it's called automatically. If not, compilation fails.",hint:"Check if parent class has a default constructor.",level:"basic",codeExample:`class Parent { Parent(int x) {} } // no default
class Child extends Parent { Child() {} } // error`},{question:"Can constructors be inherited in Java?",shortAnswer:"No, constructors are not inherited.",explanation:"Each class defines its own constructors. A subclass must call superclass constructors explicitly or implicitly.",hint:"If inherited, all parent constructors would exist in child — that's not the case.",level:"basic",codeExample:"class A { A(){} } class B extends A { // does not get A() automatically }"},{question:"What is constructor chaining?",shortAnswer:"The process where one constructor calls another constructor in the same class (this()) or parent class (super()).",explanation:"Chaining ensures all levels of a class hierarchy are initialized.",hint:"Look at the sequence of constructor calls when creating an object.",level:"intermediate",codeExample:`class A { A() { System.out.println("A"); } }
class B extends A { B() { super(); System.out.println("B"); } }`},{question:`What will be the output of: class Parent { Parent() { System.out.print("P "); } }
class Child extends Parent { Child() { System.out.print("C "); } }
new Child();`,shortAnswer:"P C",explanation:"Parent constructor runs first, then Child constructor.",hint:"Order of execution follows the chain.",level:"basic",codeExample:"Output: P C"},{question:"If a parent class has only a parameterized constructor, what must the child do?",shortAnswer:"The child must explicitly call super(parameters) as the first statement in its constructor.",explanation:"Otherwise, the implicit super() tries to call a non-existent no-arg constructor → compile error.",hint:"Superclass has no default constructor.",level:"intermediate",codeExample:`class Parent { Parent(int x) {} }
class Child extends Parent { Child() { super(10); } }`},{question:"Can a constructor call both super() and this()?",shortAnswer:"No, because both must be the first statement in a constructor.",explanation:"You can choose either super() (call parent constructor) or this() (call another constructor of same class), but not both.",hint:"Two first statements are impossible.",level:"advanced",codeExample:`// error: call to this must be first statement
class A { A() { this(5); super(); } }`},{question:"What is the difference between super() and super keyword?",shortAnswer:"super() calls the parent constructor; super refers to the parent class object and can access members.",explanation:"Use super() only inside constructors (first line); super.method() or super.field anywhere.",hint:"Parentheses make the difference.",level:"intermediate",codeExample:`super(); // constructor call
super.display(); // method call`},{question:"Does a subclass inherit private constructors?",shortAnswer:"No. Private constructors cannot be accessed by subclasses.",explanation:"If all constructors are private, the class cannot be subclassed (unless using nested classes).",hint:"Access modifiers matter.",level:"advanced",codeExample:`class A { private A() {} }
class B extends A { } // error`},{question:`What is the output? class A { A() { System.out.print("A "); } }
class B extends A { B() { System.out.print("B "); } }
class C extends B { C() { System.out.print("C "); } }
new C();`,shortAnswer:"A B C",explanation:"Constructors are called from the top of the hierarchy down to the subclass.",hint:"Multilevel inheritance chain.",level:"basic",codeExample:"Output: A B C"},{question:"Can a subclass have a constructor with a different parameter list than any parent constructor?",shortAnswer:"Yes, but it must still call a parent constructor using super() with appropriate arguments.",explanation:"The child's parameters are independent, but it must match some parent constructor via super().",hint:"Use super(arguments) to satisfy parent requirements.",level:"intermediate",codeExample:`class Parent { Parent(String s) {} }
class Child extends Parent { Child(int x) { super("default"); } }`},{question:"What happens if a constructor throws an exception and the parent constructor also throws?",shortAnswer:"The child constructor must handle or declare the parent constructor's exception.",explanation:"Because super() is called implicitly/explicitly, any checked exception thrown by parent must be handled in child.",hint:"Exception propagation rules apply.",level:"expert",codeExample:`class Parent { Parent() throws IOException {} }
class Child extends Parent { Child() throws IOException { super(); } }`},{question:"Is it possible to call a constructor of a grandparent directly?",shortAnswer:"No, only immediate parent constructor can be called via super().",explanation:"The chain must be followed: child calls parent, parent calls grandparent.",hint:"No skipping levels.",level:"intermediate",codeExample:`class GrandParent {}
class Parent extends GrandParent {}
class Child extends Parent { Child() { super(); } } // calls Parent, not GrandParent`},{question:"What does 'implicit super constructor is undefined' error mean?",shortAnswer:"The parent class does not have a no-argument constructor, but the child tries to call it implicitly.",explanation:"Add an explicit super(parameters) call in child constructor.",hint:"Define a no-arg constructor in parent or use super(...).",level:"basic",codeExample:`class Parent { Parent(int x) {} }
class Child extends Parent { } // error`},{question:"Can an abstract class have a constructor?",shortAnswer:"Yes, and it is called when a concrete subclass is instantiated.",explanation:"Abstract class constructors are used to initialize fields common to all subclasses.",hint:"Even abstract classes need initialization.",level:"intermediate",codeExample:`abstract class Base { Base() { System.out.println("Base"); } }
class Derived extends Base { }`},{question:"What is the purpose of a private constructor in inheritance?",shortAnswer:"It prevents subclassing (cannot extend the class).",explanation:"If all constructors are private, no subclass can call super().",hint:"Singleton pattern uses private constructor.",level:"advanced",codeExample:`class Utility { private Utility() {} }
// cannot extend`},{question:"How does Java decide which parent constructor to call?",shortAnswer:"By the arguments passed to super().",explanation:"If no super() is written, it assumes super() with no arguments.",hint:"Overloading resolution applies.",level:"intermediate",codeExample:`class Parent { Parent(int a) {} Parent(String s) {} }
class Child extends Parent { Child() { super(10); } }`},{question:"Can we use return statement inside a constructor?",shortAnswer:"Yes, but only as 'return;' with no value, and it must be the last statement.",explanation:"It exits the constructor early, but super() must have already been called.",hint:"No return type, but void return allowed.",level:"basic",codeExample:"Child() { super(); if(condition) return; // rest of code }"},{question:`What is the output? class A { A() { System.out.println("A"); } }
class B extends A { B() { System.out.println("B"); } }
class C extends B { C() { super(); System.out.println("C"); } }
new C();`,shortAnswer:`A
B
C`,explanation:"Even with explicit super() in C, the chain still starts from A.",hint:"super() in C calls B(), which calls A() automatically.",level:"intermediate",codeExample:"Output: A B C"},{question:"What is the difference between this() and super()?",shortAnswer:"this() calls another constructor in the same class; super() calls a parent constructor.",explanation:"Both must be first statement and cannot coexist.",hint:"One stays inside class, one goes upward.",level:"basic",codeExample:`this(5); // same class
super(5); // parent class`},{question:"Can a constructor be static?",shortAnswer:"No, constructors are never static.",explanation:"They are associated with object creation, not class.",hint:"Static belongs to class, constructors run per instance.",level:"basic",codeExample:"// static A() {} is invalid"},{question:"What is the purpose of a copy constructor in inheritance?",shortAnswer:"To create a new object by copying another object, including superclass parts.",explanation:"You must explicitly copy parent fields using super(copyFrom).",hint:"Deep vs shallow copy considerations.",level:"expert",codeExample:"class Child extends Parent { Child(Child other) { super(other); this.x = other.x; } }"},{question:"What happens when you create an object of a subclass if the parent constructor throws an exception?",shortAnswer:"The exception propagates to the subclass constructor and must be handled or declared.",explanation:"Because super() is called first, any exception from super() is thrown before child code.",hint:"Try-catch around super() is not possible – must declare throws.",level:"advanced",codeExample:`class Parent { Parent() throws Exception {} }
class Child extends Parent { Child() throws Exception { super(); } }`},{question:"Why can't we override a constructor?",shortAnswer:"Constructors are not methods, they have different rules and names.",explanation:"Overriding requires same method signature in subclass; constructors always have class name.",hint:"No inheritance, no overriding.",level:"basic",codeExample:"// No concept of constructor overriding"},{question:`What is the output? class A { A() { System.out.print(1); } }
class B extends A { B() { System.out.print(2); } }
class C extends B { C() { System.out.print(3); } }
new C();`,shortAnswer:"123",explanation:"Chain from A → B → C constructors.",hint:"Order of execution is top-down.",level:"basic",codeExample:"Output: 123"},{question:"Can a subclass constructor call a parent constructor with a different number of parameters?",shortAnswer:"Yes, as long as such a constructor exists in the parent.",explanation:'super(10, "hello") will look for Parent(int, String).',hint:"Overloaded constructors in parent.",level:"intermediate",codeExample:`class Parent { Parent(int a, String b) {} }
class Child extends Parent { Child() { super(5, "abc"); } }`},{question:"What is the purpose of a no-arg constructor in a parent class?",shortAnswer:"To allow subclasses to be instantiated without explicit super(parameters).",explanation:"It's a good practice to provide a no-arg constructor if subclasses might be created without parameters.",hint:"Future extensibility.",level:"intermediate",codeExample:"class Parent { Parent() {} }"},{question:"Can an interface have a constructor?",shortAnswer:"No, interfaces cannot have constructors.",explanation:"Interfaces cannot be instantiated directly.",hint:"Interfaces only declare abstract methods and constants.",level:"basic",codeExample:"// interface I { I(); } // invalid"},{question:"What happens if a subclass constructor calls super() and then tries to access an instance variable of parent before the parent constructor finishes?",shortAnswer:"Impossible – super() must be the first statement. After super(), parent constructor has finished, so all parent fields are initialized.",explanation:"The design ensures parent is fully constructed before child accesses anything.",hint:"Safety first.",level:"advanced",codeExample:"Child() { super(); int x = super.parentField; // valid }"},{question:"Can a constructor be marked final?",shortAnswer:"No, final keyword is not allowed for constructors.",explanation:"Constructors cannot be overridden, so final is redundant and forbidden.",hint:"Only methods can be final.",level:"basic",codeExample:"// final A() {} is illegal"}],U=()=>{const[r,l]=d.useState(!0);d.useEffect(()=>{r?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark")},[r]);const a=()=>l(!r);return e.jsxs("div",{className:"bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300",children:[e.jsx("div",{className:"fixed top-4 right-4 z-50",children:e.jsx("button",{onClick:a,className:"p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-105 transition-all duration-300 shadow-md","aria-label":"Toggle dark mode",children:r?"☀️":"🌙"})}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-12 space-y-16",children:[e.jsxs("div",{className:"text-center space-y-4 animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",children:"Constructor in Inheritance"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",children:"How constructors behave when a class inherits from another. Chaining, super(), rules, and best practices."})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-blue-500 pl-4",children:"What is Constructor in Inheritance?"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.5s_ease-out] motion-safe:animate-[slideUp_0.5s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400",children:"Prototype / Signature"}),e.jsx("pre",{className:"bg-gray-900 text-green-300 p-3 rounded-md text-sm overflow-x-auto mt-2",children:`class Child extends Parent {
  Child() { super(); }
  Child(params) { super(params); }
}`}),e.jsxs("p",{className:"mt-3",children:[e.jsx("strong",{children:"Return type:"})," None (constructor returns instance of class)."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Purpose:"})," Initialize the inherited & new members of subclass."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"When used:"})," Every time a subclass object is created, its constructor calls the superclass constructor first."]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-[slideUp_0.6s_ease-out] motion-safe:animate-[slideUp_0.6s_ease-out]",children:[e.jsx("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400",children:"Key Rule"}),e.jsxs("p",{className:"mt-2",children:["If a superclass does ",e.jsx("strong",{children:"not"})," have a no-arg constructor, the subclass ",e.jsx("strong",{children:"must"})," explicitly call ",e.jsx("code",{children:"super(parameters)"})," as the first statement in its constructor."]}),e.jsxs("div",{className:"mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg",children:["💡 ",e.jsx("strong",{children:"Real-world:"})," Like building a house – you must lay the foundation (superclass constructor) before adding the roof (subclass constructor)."]})]})]})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/50 p-6 rounded-2xl",children:[e.jsx("h3",{className:"text-2xl font-semibold text-center mb-6",children:"Constructor Call Chain (SVG)"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("svg",{width:"600",height:"240",viewBox:"0 0 600 240",className:"w-full max-w-2xl",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrowhead",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#3b82f6"})})}),e.jsx("rect",{x:"40",y:"20",width:"180",height:"50",rx:"8",fill:"#1e3a8a",className:"dark:fill-blue-800"}),e.jsx("text",{x:"130",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",children:"Parent Class"}),e.jsx("rect",{x:"380",y:"20",width:"180",height:"50",rx:"8",fill:"#4c1d95",className:"dark:fill-purple-800"}),e.jsx("text",{x:"470",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",children:"Child Class"}),e.jsx("line",{x1:"380",y1:"45",x2:"230",y2:"45",stroke:"#3b82f6",strokeWidth:"3",markerEnd:"url(#arrowhead)",children:e.jsx("animate",{attributeName:"stroke-dasharray",from:"0 300",to:"300 0",dur:"2s",fill:"freeze"})}),e.jsx("text",{x:"305",y:"35",textAnchor:"middle",fill:"#3b82f6",fontSize:"12",children:"super()"}),e.jsx("circle",{cx:"130",cy:"100",r:"15",fill:"#3b82f6",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"130",y:"105",textAnchor:"middle",fill:"white",fontSize:"12",children:"1"}),e.jsx("text",{x:"160",y:"105",fill:"#3b82f6",children:"Parent constructor finishes"}),e.jsx("circle",{cx:"470",cy:"140",r:"15",fill:"#8b5cf6",children:e.jsx("animate",{attributeName:"r",values:"15;18;15",dur:"1.5s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"470",y:"145",textAnchor:"middle",fill:"white",fontSize:"12",children:"2"}),e.jsx("text",{x:"500",y:"145",fill:"#8b5cf6",children:"Child constructor executes"}),e.jsx("path",{d:"M130 115 L130 130 L470 130 L470 125",stroke:"#f97316",strokeWidth:"2",fill:"none",strokeDasharray:"4",children:e.jsx("animate",{attributeName:"stroke-dashoffset",from:"0",to:"20",dur:"1s",repeatCount:"indefinite"})})]})}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mt-4",children:"Every subclass constructor must call super() – implicitly or explicitly."})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-semibold border-l-4 border-green-500 pl-4",children:"Java Examples"}),e.jsxs("div",{className:"grid gap-6",children:[e.jsx(t,{fileModule:M,title:"ConstructorChainDemo.java",highlightLines:[]}),e.jsx(t,{fileModule:D,title:"SuperCallDemo.java",highlightLines:[]}),e.jsx(t,{fileModule:W,title:"DefaultConstructorIssue.java",highlightLines:[]})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-red-600 dark:text-red-400",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsx("li",{children:"Forgetting to call super() when parent has no default constructor → compile error."}),e.jsx("li",{children:"Placing super() after other statements → compile error (must be first)."}),e.jsx("li",{children:"Misunderstanding that constructors are not inherited – you must define or call explicitly."}),e.jsx("li",{children:"Calling overridable methods inside constructor (risky)."})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-6 rounded-xl hover:shadow-lg transition-all",children:[e.jsx("h3",{className:"text-2xl font-bold text-green-600 dark:text-green-400",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc pl-5 mt-3 space-y-2",children:[e.jsx("li",{children:"Always define a no-arg constructor in parent if child may use default super()."}),e.jsx("li",{children:"Explicitly call super() with parameters to make code self-documenting."}),e.jsx("li",{children:"Use constructor chaining to avoid duplication (this() within same class)."}),e.jsx("li",{children:"Keep constructors simple – no complex logic or overridable method calls."})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-blue-700 dark:text-blue-300",children:"💡 Pro Tips & Hints"}),e.jsxs("p",{className:"mt-2",children:[e.jsx("strong",{children:"Think about:"})," What happens if you remove super() from a subclass constructor when parent has no default constructor?"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Observe:"})," The output order of constructor messages shows the chain: parent → child."]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Try changing:"})," Swap the order of super() and any other statement – the compiler will guide you."]})]}),e.jsxs("div",{className:"border-2 border-dashed border-gray-400 p-5 rounded-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-center",children:"📋 Student Checklist"}),e.jsx("div",{className:"grid grid-cols-2 gap-2 mt-4",children:["I know that subclass constructor must call super() first.","I can differentiate between implicit and explicit super().","I understand constructor chaining order.","I know when a compile error occurs due to missing super().","I can write parameterized constructors in inheritance."].map((i,s)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-green-500",children:"✓"})," ",i]},s))})]}),e.jsx(c,{note:"Constructors are not inherited, but they are chained. Always ensure the parent class has a constructor that matches the child's super() call. Use @Override carefully when calling methods inside constructors."}),e.jsx(h,{title:"Constructor in Inheritance - FAQs",questions:q})]})]})},V=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{J as T,F as a,H as b,Y as c,V as d};
